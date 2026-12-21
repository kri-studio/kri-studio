const PAL = [
  {
    "card": "#344BEB",
    "type": "#FFFAEB",
    "line": "#D7F974",
    "tag": "#D7F974",
    "mark": "#151A48",
    "spot": "В парк",
    "code": "01",
    "dog": "Боня"
  },
  {
    "card": "#FF623E",
    "type": "#151A48",
    "line": "#FFFAEB",
    "tag": "#344BEB",
    "mark": "#FFFAEB",
    "spot": "До луны",
    "code": "02",
    "dog": "Космо"
  },
  {
    "card": "#D7F974",
    "type": "#151A48",
    "line": "#344BEB",
    "tag": "#FF623E",
    "mark": "#151A48",
    "spot": "За булкой",
    "code": "03",
    "dog": "Плюша"
  }
];
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],price=n=>new Intl.NumberFormat('ru-RU').format(n)+' ₽';
const groups=['Всё','Амуниция','Аксессуары','Лакомства'],colors=['Синий','Мандарин','Лайм'],flavors=['Утка','Индейка','Говядина'];
const items=[
 {k:'collar',title:'Ошейник',subtitle:'Можно добавить имя',group:1,detail:'На стропе петляет маршрут прогулки. Можно добавить контрастную нашивку с кличкой.',opts:['S','M','L'],label:'Размер',cost:1690,custom:true},
 {k:'leash',title:'Поводок',subtitle:'Две длины',group:1,detail:'Петли, волны и ушастая буква P на стропе. Выбери длину для своего маршрута.',opts:['2 м','3 м'],label:'Длина',cost:1990},
 {k:'tag',title:'Адресник',subtitle:'С кличкой · 32 мм',group:2,detail:'С одной стороны знак Pawly, с другой — кличка и телефон. Для примерки достаточно имени.',cost:990,custom:true},
 {k:'bags',title:'Диспенсер',subtitle:'Для пакетов',group:2,detail:'Капсула с рифлёной крышкой. Пристегни её к поводку или к сумке, чтобы пакеты всегда были под рукой.',cost:790},
 {k:'snack',title:'Лакомства',subtitle:'Три вкуса · 80 г',group:3,detail:'Мягкие кусочки в ярком пакете. Для команды «ко мне» и просто за красивые глаза.',cost:390}];
function choices(p){return p.k==='snack'?flavors:p.k==='tag'?['Лайм','Синий','Мандарин']:colors}
const pics=(p,i)=>'/assets/pawly/shop/'+p.k+i+'.webp',unit=r=>items[r.p].cost+(items[r.p].k==='leash'&&r.s===1?300:0);
let filter=0,cur=0,v=0,size=0,proof=false,basket=[],key='kri.pawly.demo.v1';
const goods=$('#product'),bag=$('#cart'),pet=$('#pet');
const safe=s=>s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function paint(){
 $('.tabs').innerHTML=groups.map((g,i)=>'<button data-group="'+i+'" aria-pressed="'+(i===filter)+'">'+g+'</button>').join('');
 $('.shelf').innerHTML=items.map((p,i)=>!filter||filter===p.group?'<button class="item" data-id="'+i+'"><span class="pic"><img loading="lazy" src="'+pics(p,[0,1,0,2,1][i])+'" alt=""></span><b>'+p.title+'</b><em>'+p.subtitle+'</em><span class="price">'+(i===1?'от ':'')+price(p.cost)+'</span></button>':'').join('');
}
$('.tabs').onclick=e=>{if(e.target.dataset.group===undefined)return;filter=+e.target.dataset.group;paint();all('.tabs button')[filter].focus({preventScroll:true})};
$('.shelf').onclick=e=>{let b=e.target.closest('button');if(b)openItem(+b.dataset.id)};
all('[data-try]').forEach(b=>b.onclick=()=>openItem(2,true));
function openItem(i,show=false){
 cur=i;const p=items[i];v=[0,1,0,2,1][i];size=0;proof=show;
 $('#product-name').textContent=p.title;$('#desc').textContent=p.detail;
 $('#option-title').textContent=p.k==='snack'?'Вкус':'Цвет';
 $('.variants').innerHTML=choices(p).map((c,j)=>'<button type="button" data-color="'+j+'"><span class="swatch" style="background:'+PAL[j][p.k==='tag'?'tag':'card']+'"></span>'+c+'</button>').join('');
 $('#sizes').hidden=!p.opts;
 if(p.opts){$('#size-title').textContent=p.label;$('.sizes').innerHTML=p.opts.map((c,j)=>'<button type="button" data-size="'+j+'">'+c+'</button>').join('')}
 $('#custom').hidden=!p.custom;$('#switch').hidden=!p.custom;
 pet.required=p.k==='tag';pet.value='';pet.setCustomValidity('');pet.disabled=!p.custom;
 $('#custom label').textContent=p.k==='tag'?'Кличка на адреснике':'Кличка на нашивке';
 $('#hint').textContent=p.k==='tag'?'До 12 знаков. Номер телефона в макете скрыт.':'До 12 знаков. Оставь поле пустым для ошейника без нашивки.';
 goods.showModal();goods.scrollTop=0;render();
}
function fit(){
 let name=pet.value.trim()||'Кличка';
 if(cur===2){
 let el=$('#pname');el.textContent=name;el.setAttribute('font-size',108);el.setAttribute('letter-spacing',0);let r=Math.min(1,514/Math.max(1,el.getComputedTextLength()));el.setAttribute('font-size',108*r);
 }else if(cur===0){
 let el=$('#embroidery');el.textContent=name;el.style.fontSize='44px';
 const w=$('#seam').getBoundingClientRect().width-24,a=el.getBoundingClientRect().width;
 el.style.fontSize=44*Math.max(.2,Math.min(1,w/Math.max(1,a)))+'px';
 }}
function render(){
 let p=items[cur],a=PAL[v];all('[data-color]').forEach((el,j)=>el.setAttribute('aria-pressed',j===v));all('[data-size]').forEach((el,j)=>el.setAttribute('aria-pressed',j===size));
 $('#photo').src=pics(p,v);$('#photo').alt=p.title+' · '+choices(p)[v];$('#photo').hidden=proof;
 $('#proof').hidden=!proof;$('.tag').toggleAttribute('hidden',cur!==2);$('.tag').style.display=cur===2?'block':'none';$('#patch').hidden=cur!==0;
 $('#proof').style.cssText='--stage:'+a.card+';--tag:'+a.tag+';--art:'+a.mark+';--label:'+a.line+';--thread:'+(v===2?'#FFFAEB':'#151A48');
 $('#switch').textContent=proof?(cur===2?'Посмотреть лицевую сторону':'Показать ошейник'):(cur===2?'Примерить имя':'Показать нашивку');
 $('#add').textContent='В корзину  ·  '+price(unit({p:cur,s:size}));if(proof)fit();
}
$('.variants').onclick=e=>{let b=e.target.closest('button');if(b){v=+b.dataset.color;render()}};
$('.sizes').onclick=e=>{let b=e.target.closest('button');if(b){size=+b.dataset.size;render()}};
$('#switch').onclick=()=>{proof=!proof;render()};pet.oninput=()=>{pet.setCustomValidity('');proof=true;render()};
window.addEventListener('resize',()=>{if(goods.open&&proof)fit()});document.fonts.ready.then(()=>{if(goods.open&&proof)fit()});
function remember(){let n=basket.reduce((t,r)=>t+r.n,0);$('#count').textContent=n;$('#bag').setAttribute('aria-label','Открыть корзину, товаров '+n);try{localStorage.setItem(key,JSON.stringify(basket))}catch{}}
function valid(r){return r&&Number.isInteger(r.p)&&items[r.p]&&Number.isInteger(r.v)&&r.v>=0&&r.v<=2&&Number.isInteger(r.s)&&(items[r.p].opts?.[r.s]||r.s===0)&&Number.isInteger(r.n)&&r.n>0&&r.n<=99&&typeof r.name==='string'&&r.name.length<=12}
try{let saved=JSON.parse(localStorage.getItem(key));if(Array.isArray(saved))basket=saved.filter(valid)}catch{}
const spec=r=>[choices(items[r.p])[r.v],items[r.p].opts?.[r.s],r.name].filter(Boolean).join(' · ');
const total=()=>basket.reduce((s,r)=>s+unit(r)*r.n,0);
function drawBag(){
 $('#lines').innerHTML=basket.map((r,j)=>'<section data-row="'+j+'"><img alt="" src="'+pics(items[r.p],r.v)+'"><div><b>'+items[r.p].title+'</b><small>'+safe(spec(r))+'</small><div class="qty"><button data-d="-1" aria-label="Уменьшить количество">−</button>'+r.n+'<button data-d="1" aria-label="Увеличить количество" '+(r.n>=99?'disabled':'')+'>+</button><button class="remove" data-d="-100">Убрать</button></div></div><strong class="lineprice">'+price(r.n*unit(r))+'</strong></section>').join('')||'<p>Пока пусто. Загляни в каталог и выбери, что взять на прогулку.</p>';
 $('#sum').textContent=price(total());$('.summary').hidden=$('#download').hidden=!basket.length;remember()
}
function openBag(){drawBag();bag.showModal();bag.scrollTop=0}
$('#details').onsubmit=e=>{
 e.preventDefault();let name=pet.value.trim();
 if(cur===2&&!name){pet.setCustomValidity('Впиши кличку');pet.reportValidity();return}
 let hit=basket.find(r=>r.p===cur&&r.v===v&&r.s===size&&r.name===name&&r.n<99);
 if(hit)hit.n++;else basket.push({p:cur,v,s:size,name,n:1});
 goods.close();openBag()
};
$('#bag').onclick=openBag;$('#more').onclick=()=>{bag.close();$('#goods').scrollIntoView()};
$('#lines').onclick=e=>{let b=e.target.closest('[data-d]');if(!b)return;let j=+b.closest('section').dataset.row;let r=basket[j];r.n+=+b.dataset.d;if(r.n<=0)basket.splice(j,1);drawBag();let next=$('[data-row="'+j+'"] [data-d="'+b.dataset.d+'"]');(next||$('#more')).focus({preventScroll:true})};
all('dialog').forEach(el=>{el.querySelector('.close').onclick=()=>el.close();el.addEventListener('click',e=>{if(e.target===el){let r=el.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)el.close()}})});
$('#download').onclick=()=>{
 let out=['Pawly  /  Ещё кружок?','Моя подборка','',...basket.map(r=>items[r.p].title+' • '+spec(r)+' • '+r.n+' шт. — '+price(r.n*unit(r))),'','Итого '+price(total()),'Демонстрационная подборка. Цены условные, заказ не оформлен.'].join('\r\n');
 let a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff',out],{type:'text/plain;charset=utf-8'}));a.download='Pawly-list.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)};
paint();remember();
if(location.hash==='#tag') openItem(2,true);
