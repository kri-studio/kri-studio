(()=>{
'use strict';
const imgs=["/assets/colorart/01-Gift.webp","/assets/colorart/02-Gift-back.webp","/assets/colorart/03-Envelope.webp","/assets/colorart/04-Seal.webp","/assets/colorart/05-Card.webp","/assets/colorart/06-Card-back.webp","/assets/colorart/07-Visit.webp","/assets/colorart/08-Visit-back.webp","/assets/colorart/09-Menu.webp","/assets/colorart/10-Letterhead.webp","/assets/colorart/11-Folder.webp","/assets/colorart/12-Folder-back.webp","/assets/colorart/13-Gift-apricot.webp","/assets/colorart/14-Gift-blue.webp"];
const $=s=>document.getElementById('ca-project').querySelector(s),all=s=>[...document.getElementById('ca-project').querySelectorAll(s)];
const sets=[
 ['Сертификат','190 × 95 мм',0,1,'Сертификат помещается в конверт E65. Для подарка подойдёт плотная матовая бумага с лёгкой фактурой. Оборот оставляем без ламинации, чтобы писать ручкой.'],
 ['Конверт','E65 · 220 × 110 мм',2,null,'Абрикосовый конверт под сертификат. Полосы идут по длинным краям. На обороте клапан можно закрыть круглой наклейкой. Показана лицевая сторона готового конверта.'],
 ['Наклейка','Круг · Ø 45 мм',3,null,'На небольшой наклейке оставили иллюстрацию и короткую подпись. Одинаковая наклейка подходит для подарочного конверта и коробки с уходом.'],
 ['Визитка','90 × 50 мм',4,5,'Голубая полоска помогает отличить визитку от карточки записи. На обороте есть место для имени мастера, телефона и профиля в соцсетях.'],
 ['Запись','90 × 50 мм',6,7,'У даты и времени одна строка, под длинное название процедуры отведена целая строка. Карточка помещается в отделение для банковских карт.'],
 ['Меню услуг','А5 · 148 × 210 мм',8,null,'Пять направлений, справа — начальные цены. Для стойки подойдёт плотный матовый лист. Цены перенесены из демонстрационного сайта.'],
 ['Бланк','А4 · 210 × 297 мм',9,null,'Логотип и поля для даты и номера собраны вверху. В середине оставили чистое поле для письма. Полоска по нижнему краю помогает найти бланк в папке.'],
 ['Папка','220 × 310 мм · Внешние стороны',10,11,'Лицевая сторона повторяет полоску визитки. На задней стороне — тональный рисунок апельсиновых долек. Здесь показаны две стороны обложки для документов А4.']
];
let idx=0,back=false,variant=0;
function show(){
 const [name,dim,front,rear,info]=sets[idx];let n=back?rear:(!idx?[0,12,13][variant]:front);
 const im=$('#paper img');im.src=imgs[n];im.alt=name+(back?' · оборот':'');im.className=idx===2?'round':'';
 $('#paper').className=[8,9,10,11].includes(n)?'tall':idx===2?'disk':'';
 $('#sheetTitle').textContent=im.alt;$('#size').textContent=dim;$('#sheetInfo').textContent=info;
 $('#variants').hidden=idx!==0;$('#flip').hidden=rear===null;
 $('#flip').textContent=back?'Лицевая сторона ↻':'Показать оборот ↻';
 all('#variants button').forEach((el,k)=>el.setAttribute('aria-pressed',k===variant));all('.tabs button').forEach((el,k)=>el.setAttribute('aria-pressed',k===idx));
}
sets.forEach(([title],k)=>{let b=document.createElement('button');b.textContent=title;b.onclick=()=>{idx=k;back=false;show()};$('.tabs').append(b)});
all('#variants button').forEach((el,k)=>el.onclick=()=>{variant=k;back=false;show()});
$('#flip').onclick=()=>{back=!back;show()};show();
const z=$('#zoom');
all('[data-detail]').forEach(btn=>btn.onclick=()=>{const im=btn.querySelector('img'),t=z.querySelector('img');t.src=im.src;t.alt=im.alt;t.className=im.className;z.showModal()});
$('#enlarge').onclick=()=>$('#paper').click();z.onclick=()=>z.close();


const facade = $('#outside');
if (facade) {
  const tabs = [...facade.querySelectorAll('.sign-switch button')];
  const captions = facade.querySelectorAll('.sign-copy > div');
  const next = facade.querySelector('.view-next');
  let active = 0;
  function showSign(index) {
    active = index;
    tabs.forEach((tab, k) => {
      tab.setAttribute('aria-pressed', String(k === active));
      document.getElementById(tab.getAttribute('aria-controls')).hidden = k !== active;
      captions[k].hidden = k !== active;
    });
    facade.querySelector('.frame-icons small').textContent = active ? '02 / 02' : '01 / 02';
    next.querySelector('span').textContent = active ? 'Дневной вид' : 'Вечерний вид';
  }
  tabs.forEach((tab, k) => tab.addEventListener('click', () => showSign(k)));
  next.addEventListener('click', () => showSign(1 - active));
}
})();
