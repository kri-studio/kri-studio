'use strict';
const q=selector=>document.querySelector(selector),all=s=>[...document.querySelectorAll(s)];
const toggle=(yes)=>{q('nav').classList.toggle('open',yes);q('#mobile').setAttribute('aria-expanded',yes)}
q('#mobile').onclick=()=>toggle(!q('nav').classList.contains('open'));
document.addEventListener('click',e=>{if(!e.target.closest('#mobile'))toggle(false)});
const palette=[['Вишня','#6D0E21'],['Конфитюр','#8C1028'],['Пудра','#F8CDD1'],['Зефир','#FFF1F0'],['Сливки','#FFF8EE']];
let timer;
function notify(s){clearTimeout(timer);const el=q('#toast');el.textContent=s;el.classList.add('on');timer=setTimeout(()=>el.classList.remove('on'),2200)}
palette.forEach(([name,hex],i)=>{
 const btn=document.createElement('button');btn.innerHTML=name+'<span>'+hex+' ⧉</span>';btn.setAttribute('aria-label','Скопировать цвет '+name+' '+hex);
 btn.style.background=hex;if(i<2)btn.style.color='#fff8ee';btn.onclick=async()=>{try{await navigator.clipboard.writeText(hex);notify('Скопировано '+hex)}catch{notify(name+'   '+hex)}};q('.swatches').append(btn)
});
function card(){
 const msg=q('#wish').value,txt=q('#ink'),w=q('.parcelShot').clientWidth;
 q('#remain').textContent=msg.length+' / 48';txt.textContent=msg.trim();
 let fs=.041*w;txt.style.fontSize=fs+'px';
 while(txt.scrollHeight>w*.092&&fs>w*.011){fs-=.5;txt.style.fontSize=fs+'px'}

}
q('#wish').addEventListener('input',card);new ResizeObserver(card).observe(q('.parcelShot'));document.fonts.ready.then(card);
const cakes=['Вишнёвый вальс','Клубничный бал','Тёмная ночь','Лимонный сад'],taste=['Вишня и какао','Клубника и ваниль','Двойной шоколад','Лимон и маскарпоне'];
const titles=['Меню','Вишнёвый вальс','Клубничный бал','Тёмная ночь','Лимонный сад','Визитка','Визитка · оборот','Сертификат','Сертификат · оборот','Открытка','Этикетка','Наклейка'];

const atlas={"g1":["book-1",1380,976,0,1380,1964],"g2":["book-1",1380,976,988,1380,1964],"g3":["book-3",1380,976,0,1380,1964],"g4":["book-3",1380,976,988,1380,1964],"g5":["book-5",1380,976,0,1380,1964],"g6":["book-5",1380,976,988,1380,1964],"g7":["book-7",1380,976,0,1380,1964],"g8":["book-7",1380,976,988,1380,1964],"g9":["book-9",1380,976,0,1380,1964],"g10":["book-9",1380,976,988,1380,1964],"g11":["book-11",1380,976,0,1380,1964],"g12":["book-11",1380,976,988,1380,1964],"g13":["book-13",1380,976,0,1380,1964],"g14":["book-13",1380,976,988,1380,1964],"g15":["book-15",1380,976,0,1380,1964],"g16":["book-15",1380,976,988,1380,1964],"p1":["menu",1032,1460,0,1032,1460],"p2":["prices",475,317,0,475,1868],"p3":["prices",475,317,332,475,1868],"p4":["prices",475,317,664,475,1868],"p5":["prices",475,317,996,475,1868],"p6":["prices",475,264,1328,475,1868],"p7":["prices",475,264,1604,475,1868],"p8":["gift",950,475,0,950,2604],"p9":["gift",950,475,488,950,2604],"p10":["gift",781,554,976,950,2604],"p11":["gift",554,781,1544,950,2604],"p12":["gift",264,264,2340,950,2604],"w1":["work",608,860,0,608,4348],"w2":["work",608,860,872,608,4348],"w3":["work",608,860,1744,608,4348],"r1":["work",608,860,2616,608,4348],"r2":["work",608,860,3488,608,4348],"t1":["wrap-1",913,1290,0,913,2596],"t2":["wrap-1",913,1290,1304,913,2596],"t3":["wrap-2",1100,779,0,1100,2636],"t4":["wrap-2",645,913,792,1100,2636],"t5":["wrap-2",645,913,1720,1100,2636],"cake-1-post":["feed-1",605,756,0,605,3700],"slice-1-story":["feed-1",605,1076,768,605,3700],"slice-1-post":["feed-1",605,756,1856,605,3700],"cake-1-story":["feed-1",605,1076,2624,605,3700],"cake-2-post":["feed-2",605,756,0,605,3700],"slice-2-story":["feed-2",605,1076,768,605,3700],"slice-2-post":["feed-2",605,756,1856,605,3700],"cake-2-story":["feed-2",605,1076,2624,605,3700],"cake-3-post":["feed-3",605,756,0,605,3700],"slice-3-story":["feed-3",605,1076,768,605,3700],"slice-3-post":["feed-3",605,756,1856,605,3700],"cake-3-story":["feed-3",605,1076,2624,605,3700],"cake-4-post":["feed-4",605,756,0,605,3700],"slice-4-story":["feed-4",605,1076,768,605,3700],"slice-4-post":["feed-4",605,756,1856,605,3700],"cake-4-story":["feed-4",605,1076,2624,605,3700]}
const paths={site:'/cherie/assets/box.webp',sign:'media/sign.webp',apron:'media/apron.webp',logo:'media/logo.webp',cherries:'media/cherries.webp',seal:'media/seal.webp'}
const book=['Chérie','Вишни на двоих','Подпись и знаки','Охранное поле','Палитра','Типографика','Орнамент','Вывеска и фартук','Собрать подарок','Меню','Полиграфия','Публикации','Витрина','Общение с гостем','Документы','Перед печатью']
const group=(key,list,start=1)=>list.map((title,i)=>[key+(i+start),title])
const sets={
 guide:group('g',book),
 print:group('p',titles),
 wrap:group('t',['Бумага с вишнями','Бумага в полоску','Бумажные ленты','Наклейки','Подвесные бирки']),
 work:group('w',['Бланк заказа','Лист сборки для кондитера','План выдачи на день']),
 recipe:group('r',['Карта рецептуры','Карта выпуска партии']),
 signs:[['logo','Логотип'],['cherries','Фирменный знак'],['seal','Круглая печать']],
 street:[['sign','Вывеска над полосатой маркизой'],['apron','Фартук кондитера']],
 note:[['site','Подарочная коробка'],['p10','Макет открытки']]
}
let pos=0,slides=[],ix=0,viewer=q('dialog')
function imageFor(key,title,lazy=false){
 const el=document.createElement('span'),im=document.createElement('img');el.className='imageFrame';el.dataset.preview=key
 const [file,w,h,y,tw,th]=atlas[key]||[null,...({sign:[1122,1402],apron:[1122,1402],site:[1024,1280],cherries:[813,845],seal:[1,1],logo:[2302,927]})[key]]
 el.style.aspectRatio=w+'/'+h;im.alt=title;im.decoding='async'
 if(lazy)im.loading='lazy'
 if(file){
 im.src='media/'+file+'.webp';im.style.width=100*tw/w+'%';im.style.height=100*th/h+'%';im.style.top=-100*y/h+'%'
 }else im.src=paths[key]
 im.draggable=false
 el.append(im);return el
}
all('[data-image]').forEach(el=>el.append(imageFor(el.dataset.image,el.dataset.title,true)))
function rotate(step){
 pos=(pos+4+step)%4
 q('#count').textContent='0'+(pos+1)+' / 04';q('#cake').textContent=cakes[pos]
 sets.feed=[]
 for(let i=0;i<4;i++){const n=(pos+i)%4;sets.feed.push(['cake-'+(n+1)+'-post',cakes[n]+' · пост'],['slice-'+(n+1)+'-story',taste[n]+' · сторис'],['slice-'+(n+1)+'-post',taste[n]+' · пост'],['cake-'+(n+1)+'-story',cakes[n]+' · сторис'])}
 all('.feed button').forEach((el,i)=>{
 const preview=imageFor(...sets.feed[i],true);el.replaceChildren(preview)
 if(step&&!matchMedia('(prefers-reduced-motion: reduce)').matches)preview.animate([{transform:'translateX('+step*12+'px)',opacity:.5},{transform:'none',opacity:1}],{duration:280})
 })
}
rotate(0);all('[data-dir]').forEach(el=>el.onclick=()=>rotate(+el.dataset.dir))
function sizeSlide(){
 const box=q('#enlarge'),frame=box.firstElementChild
 if(!frame||!viewer.open)return
 const [w,h]=frame.style.aspectRatio.split('/').map(Number),ratio=w/h
 const wFit=Math.floor(Math.min(box.clientWidth,box.clientHeight*ratio));frame.style.width=(box.classList.contains('big')?Math.max(wFit*1.6,Math.min(1260,wFit*3.5)):wFit)+'px'
 const word=frame.querySelector('.wish');if(word){
 let fs=.041*frame.clientWidth;word.style.fontSize=fs+'px'
 while(word.scrollHeight>frame.clientWidth*.092&&fs>4){fs-=.5;word.style.fontSize=fs+'px'}
 }
}
new ResizeObserver(sizeSlide).observe(q('#enlarge'))
function zoom(active){
 const box=q('#enlarge')
 box.classList.toggle('big',active);q('#zoom').textContent=active?'Уменьшить':'Увеличить';q('#zoom').setAttribute('aria-pressed',String(active));sizeSlide()
 box.scrollTo(0,0)
}
q('#zoom').onclick=()=>zoom(!q('#enlarge').classList.contains('big'))
q('#enlarge').onclick=e=>{if(e.target.closest('.imageFrame'))q('#zoom').click()}
function slide(step){
 ix=(ix+slides.length+step)%slides.length
 const [key,title]=slides[ix],large=imageFor(key,title)
 if(key==='site'){const word=document.createElement('span');word.className='wish';word.textContent=q('#wish').value.trim();large.append(word)}
 if(['logo','cherries','seal'].includes(key))large.classList.add('sampleLogo')
 q('#enlarge').replaceChildren(large);zoom(false)
 q('#legend').textContent=title+'   ·   '+(ix+1)+' / '+slides.length
 sizeSlide()
}
all('[data-set]').forEach(el=>el.addEventListener('click',()=>{
 slides=sets[el.dataset.set];ix=Number(el.dataset.start||0);viewer.showModal();slide(0)
}))
q('.prev').onclick=()=>slide(-1);q('.next').onclick=()=>slide(1)
q('#close').onclick=()=>viewer.close()
q('.view').onclick=e=>{if(e.target===q('.view')||e.target===q('#enlarge'))viewer.close()}
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false);if(viewer.open&&['ArrowLeft','ArrowRight'].includes(e.key))slide(e.key==='ArrowRight'?1:-1)})
let startX=null;viewer.addEventListener('touchstart',e=>{startX=e.touches.length===1?e.touches[0].clientX:null},{passive:true});viewer.addEventListener('touchend',e=>{if(q('#enlarge').classList.contains('big')||startX===null||window.visualViewport?.scale>1)return;const delta=startX-e.changedTouches[0].clientX;if(Math.abs(delta)>65)slide(Math.sign(delta))},{passive:true})

