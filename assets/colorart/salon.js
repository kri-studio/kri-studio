/* ColorArt artwork. 10 drawing units = 1 mm at final size. */
const PrintKit=(function(){
const ink='#173e68',flame='#cd461d',paper='#fff6df',blue='#acceea',apricot='#ffbf94',dark='#123659';
const editions=[{stock:paper,rail:'#c8e1f4',rib:'#a8cae9'},{stock:'#ffdbbf',rail:'#fff2d6',rib:'#ffc397'},{stock:'#d8ebf9',rail:'#ffe2c6',rib:'#ffb788'}];
const esc=v=>String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const I=(k,x,y,w,h)=>'<image x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" preserveAspectRatio="xMidYMid meet" href="'+source[k]+'"/>';
const logo=(cx,y,w)=>I('signature',cx-w/2,y,w,w/3);
const mark=(cx,y,w)=>'<g transform="translate('+(cx-w/2)+' '+y+') scale('+w/100+')" fill="none" stroke="'+ink+'" stroke-width="7.5" stroke-linecap="round" stroke-linejoin="round"><path d="M7 56H40V76Q40 88 30 88H16Q7 88 7 76Z M9 47H38 M55 28H93V77Q93 88 81 88H66Q55 88 55 77Z M73 27V9M62 9H97"/></g>';
const L=(x,y,u,v,col=ink,w=2,props='')=>'<path d="M'+x+' '+y+' L'+u+' '+v+'" stroke="'+col+'" stroke-width="'+w+'" '+props+'/>';
const rect=(x,y,w,h,fill,props='')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+fill+'" '+props+'/>';
const group=(tf,v)=>'<g transform="'+tf+'">'+v+'</g>';
const txt=(x,y,label,size,face='Onest',color=ink,anchor='middle',letter=0,weight=400,extra='')=>'<text x="'+x+'" y="'+y+'" font-size="'+size+'" fill="'+color+'" text-anchor="'+anchor+'" font-family="'+face+', sans-serif" letter-spacing="'+letter+'" font-weight="'+weight+'" '+extra+'>'+esc(label)+'</text>';
const cap=(x,y,label,size=28,c=ink,al='middle',tracking=.145)=>txt(x,y,label.toUpperCase(),size,'Onest',c,al,tracking*size,560);
const headline=(x,y,label,size,al='middle',color=ink)=>txt(x,y,label,size,'Prata',color,al,-size*.045);
const citrus=(cx,cy,r,col=flame)=>group('translate('+cx+' '+cy+') scale('+(r/50)+')','<circle r="48" stroke="'+col+'" stroke-width="3" fill="none"/>'+Array.from({length:8},(_,i)=>'<path d="M3.3 1.6L41 1.6A41.1 41.1 0 0 1 30.1 28.1L2 2.8Z" transform="rotate('+(i*45-13)+')" fill="'+col+'"/>').join(''));
const edge=(x,y,w,h,r,c=ink,s=2)=>'<path d="M'+(x+r)+' '+y+'h'+(w-2*r)+'a'+r+' '+r+' 0 0 0 '+r+' '+r+'v'+(h-2*r)+'a'+r+' '+r+' 0 0 0 -'+r+' '+r+'h-'+(w-2*r)+'a'+r+' '+r+' 0 0 0 -'+r+' -'+r+'v-'+(h-2*r)+'a'+r+' '+r+' 0 0 0 '+r+' -'+r+'Z" fill="none" stroke="'+c+'" stroke-width="'+s+'"/>';
const rules=(w,h,d=36,c=ink)=>edge(d,d,w-d*2,h-d*2,d*.94,c,3)+edge(d+11,d+11,w-d*2-22,d*.93,c,1.35);
const crest=(x,y,scale=1,bg=paper)=>group('translate('+x+' '+y+') scale('+scale+')',
 '<ellipse rx="228" ry="322" stroke="'+ink+'" stroke-width="3.3" fill="'+bg+'"/><ellipse rx="217" ry="310" stroke="'+ink+'" stroke-width="1.5" fill="none"/>'+
 '<defs><path id="arcT" d="M-174 0A174 255 0 0 1 174 0"/><path id="arcB" d="M-179 0A179 268 0 0 0 179 0"/></defs>'+
 '<g text-anchor="middle" fill="'+ink+'" font-family="Onest" font-size="26" font-weight="570" letter-spacing="4"><text><textPath href="#arcT" startOffset="50%">СТУДИЯ КРАСОТЫ</textPath></text><text><textPath href="#arcB" startOffset="50%">МОСКВА</textPath></text></g>'+
 I('fruit',-183,-214,366,441)+'<path d="M-16 -224H16M-16 205H16" stroke="'+flame+'" stroke-width="2.6"/>');
const stripes=(x,y,w,h,back,rib,pitch=58)=>rect(x,y,w,h,back)+Array.from({length:Math.ceil(w/pitch)},(_,i)=>rect(x+i*pitch,y,Math.min(w-i*pitch,pitch*.45),h,rib)).join('');
const split=(x,h,pane)=>{
 const wave='M'+x+' -40'+Array.from({length:Math.ceil((h+90)/52)},()=> 'a26 26 0 0 0 0 52').join('');
 return '<defs><clipPath id="wavy"><path d="'+wave+'H-50V-40Z"/></clipPath></defs><g clip-path="url(#wavy)">'+pane+'</g><path d="'+wave+'" fill="none" stroke="'+ink+'" stroke-width="2.5"/>'};
const header=(x1,x2,y)=>cap(x1,y,'Студия красоты',27,ink,'start')+cap(x2,y,'Москва',27,ink,'end')+mark((x1+x2)/2,y-46,62);
const separator=(x1,x2,y,r=26)=>L(x1,y,(x1+x2)/2-r*1.65,y,flame)+citrus((x1+x2)/2,y,r)+L((x1+x2)/2+r*1.65,y,x2,y,flame);
let source={},styles='';function setup(res){source=res;styles=[['Onest','lat','100 900',''],['Onest','cyr','100 900','unicode-range:U+0301,U+0400-045F,U+0490-0491,U+04B0-04B1,U+2116;'],['Prata','pLat','400',''],['Prata','pCyr','400','unicode-range:U+0301,U+0400-045F,U+0490-0491,U+04B0-04B1,U+2116;']].map(([family,f,w,uni])=>'@font-face{font-family:'+family+';src:url('+res[f]+') format("woff2");font-weight:'+w+';'+uni+'}').join('')}
function doc(w,h,fill,body,bleed=0){
 const b=bleed*10;return '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="'+(w+2*b)+'" height="'+(h+2*b)+'" viewBox="'+[-b,-b,w+b*2,h+b*2].join(' ')+'"><defs><style>'+styles+'</style></defs>'+rect(-b,-b,w+b*2,h+b*2,fill)+body+'</svg>'}
function gift(back=false,type=0,who='Алисе',sum='5 000 ₽',b=0){
 const e=editions[type],w=1900,h=950;
 const name=String(who||'').trim(),sz=Math.min(60,442/Math.max(1,[...name].length*.75));
 if(!back)return doc(w,h,e.stock,
 split(603,h,stripes(-40,-40,648,h+80,e.rail,e.rib,62))+crest(290,475,1.06)+
 edge(650,43,1204,864,44,ink,3.2)+edge(662,55,1180,840,43,ink,1.5)+
 logo(1250,95,608)+
 separator(770,1732,350,24)+
 headline(1252,456,'Подарочный',90)+headline(1250,565,'сертификат',90)+
 cap(1010,658,'Кому',26)+cap(1500,658,'Номинал',26)+L(1275,646,1275,774,ink,1.6)+
 (name?headline(1010,746,name,sz):L(790,738,1225,738,ink,1.5))+
 headline(1500,748,sum,sum.length>8?58:70)+
 cap(1252,842,'Образец   ·   Не для оплаты',22,ink,'middle',.14),b);
 return doc(w,h,e.stock,rules(w,h,40)+
 logo(950,99,357)+cap(950,297,'Подарочный сертификат',31)+
 separator(181,1719,365,22)+
 cap(185,458,'От кого',25,ink,'start')+L(386,462,1715,462)+cap(185,565,'Пожелание',25,ink,'start')+L(435,569,1715,569)+L(185,673,1715,673)+
 cap(185,801,'Номер',25,ink,'start')+L(345,805,738,805)+mark(950,748,80)+cap(1170,801,'Дата',25,ink,'start')+L(1308,805,1715,805),b)
}
function asURI(content){return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(content)}
async function raster(svg,width,height){
 const i=new Image();await new Promise((ok,err)=>{i.onload=ok;i.onerror=err;i.src=asURI(svg)});await i.decode();await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));const cn=document.createElement('canvas');cn.width=width;cn.height=height;
 cn.getContext('2d').drawImage(i,0,0,width,height);return cn
}

return {setup,doc,gift,asURI,raster}})();
'use strict';
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s));
const logoURL='/assets/colorart/brand.png';document.documentElement.style.setProperty('--bottles','url('+logoURL+')');
const services=[
 ['Маникюр',1500,'mani','Классический или аппаратный маникюр. Подберём форму, покрытие и дизайн.'],
 ['Брови и ресницы',1200,'eye','Архитектура и окрашивание бровей, ламинирование ресниц.'],
 ['Уход за лицом',2500,'face','Чистка, массаж лица или уходовая программа по типу кожи.'],
 ['SPA и тело',3000,'spa','Массаж, обёртывание или комплексный уход на косметике ColorArt.'],
 ['Педикюр',2000,'pedi','Обработка стоп и ногтей, покрытие и дополнительный SPA-уход.']
];
const shades=[
 ['Молочный шёлк','#fff4eb','#ffffff'],['Чайная роза','#d29a9b','#e2a8ad'],['Облако','#91bee9','#a4deff'],['Лаванда','#beaedc','#dbbeff'],['Абрикосовый нюд','#f3ac84','#ffcca6'],['Красный шёлк','#bc2833','#dc2739'],['Вишня','#691f38','#852242']
];
const money=n=>new Intl.NumberFormat('ru-RU').format(n)+' ₽',icon=id=>'<svg class="ic" aria-hidden="true"><use href="#'+id+'"/></svg>';
const rail=$('#rail'),opts=$('#options'),modal=$('#book'),view=$('#view'),album=$('#album'),motion=matchMedia('(prefers-reduced-motion: reduce)'),picked=new Set();
let zone=0,density=0,service=0,shade=0,day=0,hour=0,stage=0,custom=false;
const amountText=()=>picked.size?'от '+money([...picked].reduce((s,i)=>s+services[i][1],0)):'';
function updateSelection(){
 for(const host of [rail,opts]) Array.from(host.children).forEach((el,i)=>{
 const b=host===rail?el.querySelector('.pick'):el,on=picked.has(i);
 b.setAttribute('aria-pressed',String(on));b.querySelector('use').setAttribute('href',on?'#check':'#plus');
 if(host===rail)b.setAttribute('aria-label',(on?'Убрать из визита. ':'Добавить к визиту. ')+services[i][0])
 });
 $('#total').textContent=picked.size?'Выбрано — '+picked.size+'   /   '+amountText():'';
 $('#dialogPrice').textContent=amountText()||'Выберите услугу';
 $('#schedule').disabled=!picked.size;
 $('#visit span').textContent=picked.size?'Выбрать время':'Записаться';
 $('#bookColor').firstChild.textContent=picked.has(0)?'Выбрать оттенок ':'Добавить маникюр ';
}
function flip(i){if(picked.has(i))picked.delete(i);else picked.add(i);updateSelection()}
function showJob(n){
 service=(n+5)%5;
 const [name,price,pic,description]=services[service];
 $('#jobNo').textContent='0'+(service+1)+' / 05';
 $('.print i').className='quad '+pic;
 $('.job h2').textContent=name;$('#description').textContent=description;
 $('#fee').textContent='от '+money(price);
 $('#addJob').textContent=picked.has(service)?'Убрать из визита':'Добавить к визиту';
 $('.toneLink').hidden=service!==0;
 $$('.contact button').forEach((b,i)=>b.setAttribute('aria-pressed',i===service));
 if(!motion.matches&&album.open) $('.print i').animate([{opacity:.55,transform:'scale(.98)'},{opacity:1,transform:'none'}],{duration:260,easing:'ease-out'})
}
function openJob(i){showJob(i);album.showModal();album.scrollTop=0}
$('#prev').onclick=()=>showJob(service-1);$('#next').onclick=()=>showJob(service+1);
album.onkeydown=e=>{if(['ArrowRight','ArrowLeft'].includes(e.key))showJob(service+(e.key==='ArrowRight'?1:-1))};
$('#returnMenu').onclick=()=>album.close();
$('#addJob').onclick=()=>{flip(service);album.close()};
let sx,sy;
$('.print').addEventListener('touchstart',e=>{sx=e.touches[0].clientX;sy=e.touches[0].clientY},{passive:true});
$('.print').addEventListener('touchend',e=>{const x=e.changedTouches[0].clientX-sx,y=e.changedTouches[0].clientY-sy;if(Math.abs(x)>Math.max(42,Math.abs(y)*1.5))showJob(service+(x<0?1:-1))},{passive:true});
const printPreview=i=>{$('.proof i').className='quad '+services[i][2];$('.proof span').textContent=services[i][0]};
services.forEach(([name,price,pic,desc],i)=>{
 const btn=document.createElement('div');btn.className='direction';
 btn.innerHTML='<button class="viewJob" aria-haspopup="dialog"><strong>'+name+'</strong><span class="dots"></span><span class="pr">от '+money(price)+'</span></button><button class="pick">'+icon('plus')+'</button>';
 btn.children[0].onclick=()=>openJob(i);btn.children[1].onclick=()=>flip(i);
 btn.onpointerenter=()=>printPreview(i);btn.addEventListener('focusin',()=>printPreview(i));rail.append(btn);
 const photo=document.createElement('button');photo.className='quad '+pic;photo.setAttribute('aria-label',name);photo.onclick=()=>showJob(i);$('.contact').append(photo);
 const item=document.createElement('button');item.className='opt';
 item.innerHTML='<span class="quad '+pic+'"></span><span><strong>'+name+'</strong><small>'+desc+'</small><em>от '+money(price)+'</em></span>'+icon('plus');
 item.onclick=()=>flip(i);opts.append(item);
});
updateSelection();
$$('[data-open]').forEach(btn=>btn.onclick=()=>{
 const id=btn.dataset.open;
 if(album.open)album.close();
 if(id==='album')return openJob(0);
 const d=document.getElementById(id);d.showModal();if(id==='gifts')preparePrint();d.scrollTop=0
});
function setDensity(i){
 density=i;$$('#density button').forEach((b,k)=>b.setAttribute('aria-pressed',k===density));
 $('#varnish').style.opacity=density?0.47:1;
 $('#varnish').style.color=shade===0&&density?'#f9b9af':shades[shade][2]
}
$$('#density button').forEach((b,i)=>b.onclick=()=>{setShade(shade);setDensity(i)});
function setShade(i,fromUser=true){
 shade=i;if(fromUser)custom=true;
 $('#shade').textContent=shades[i][0];$('#shadeIndex').textContent=(i+1)+' / '+shades.length;
 $('#varnish').style.color=i===0&&density?'#f9b9af':shades[i][2];
 $('#shine').style.opacity=i===0?0:1;
 $('#swatches').querySelectorAll('button').forEach((el,k)=>el.setAttribute('aria-pressed',k===i));
 $('#colors2').querySelectorAll('button').forEach((el,k)=>el.setAttribute('aria-pressed',custom&&k===i));
 $('#currentTone').textContent=custom?'Оттенок «'+shades[i][0]+'»':'Выберите оттенок, если нужно покрытие';
 $('#nailImg').alt='Маникюр в оттенке «'+shades[i][0]+'»'
}
for(const key of ['#swatches','#colors2']){
 const host=$(key);
 shades.forEach(([name,hex],i)=>{const b=document.createElement('button');b.className='swatch';b.style.setProperty('--chip',hex);
 b.setAttribute('aria-label',name);b.title=name;b.onclick=()=>{if(key==='#colors2'&&custom&&i===shade){custom=false;setShade(0,false)}else setShade(i)};host.append(b)})
}
$('#colors2').insertAdjacentHTML('beforeend','<small id="currentTone" aria-live="polite"></small>');
setShade(4,false);
$('#bookColor').onclick=()=>{setShade(shade);$('#palette').close();choose(0)};
$('#zoom').onclick=()=>{view.querySelector('img').src=$('.spacepic img').src;view.showModal()};
for(const d of $$("dialog")){
 d.querySelector('.close').onclick=()=>d.close();
 d.addEventListener('click',e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientY<r.top||e.clientX>r.right||e.clientY>r.bottom)d.close()}})
}
const stamp=new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Moscow'}).format(new Date());
const days=Array.from({length:8},(_,n)=>{const dt=new Date(stamp+'T12:00:00Z');dt.setUTCDate(dt.getUTCDate()+n+1);return dt});
const hours=['10:00','12:00','14:00','16:00','18:00'];
const formatDay=(d,style)=>d.toLocaleDateString('ru-RU',{timeZone:'UTC',...style});
function fillChoices(where,labels,handler){
 labels.forEach((s,i)=>{let b=document.createElement('button');b.innerHTML=s;b.setAttribute('aria-pressed',i===0);
 b.onclick=()=>{Array.from($(where).children).forEach((n,j)=>n.setAttribute('aria-pressed',i===j));handler(i)};$(where).append(b)})
}
fillChoices('#dates',days.map(d=>'<span>'+formatDay(d,{weekday:'short'})+'</span>'+formatDay(d,{day:'numeric',month:'short'})),i=>day=i);
fillChoices('#times',hours,i=>hour=i);
function showStage(n){
 stage=n;
 $('#modalTitle').textContent=['','Ваш визит','Дата и время','Ваш запрос'][n];
 for(let k=1;k<=3;k++)$('#stage'+k).hidden=n!==k;
 $('#back').hidden=n===1;$('#back span').textContent=n===3?'Изменить пожелания':'Все услуги';
 $('#demo').hidden=n!==1;
 if(!modal.open)modal.showModal();
 modal.scrollTop=0;$('#modalTitle').tabIndex=-1;$('#modalTitle').focus({preventScroll:true})
}

function schedule(){
 if(!picked.size)return showStage(1);
 $('#chosen').innerHTML='<p>'+[...picked].map(i=>services[i][0]).join(' · ')+'</p><div class="price">'+amountText()+'</div>';
 $('#colors2').hidden=!picked.has(0);showStage(2);
}
function choose(i){picked.add(i);updateSelection();schedule()}
$('#schedule').onclick=schedule;
$$('[data-book]').forEach(btn=>btn.onclick=()=>btn.id==='visit'&&picked.size?schedule():showStage(1));
$('#back').onclick=()=>showStage(stage-1);
$('#review').onclick=()=>{
 const procedureLines=[...picked].map(i=>services[i][0]+' · от '+money(services[i][1])).join('\n');
 $('#recap').textContent='Здравствуйте! Хочу записаться в ColorArt.\n\n'+procedureLines+(picked.has(0)&&custom?'\nМаникюр в оттенке «'+shades[shade][0]+'», '+(density?'полупрозрачное':'плотное')+' покрытие':'')+(picked.size>1?'\nВсего '+amountText():'')+'\n'+formatDay(days[day],{day:'numeric',month:'long'})+', '+hours[hour]+' мск\n\nПодскажите, свободно ли это время и сколько будет стоить визит?';
 $('#copyStatus').textContent='';showStage(3)
};
$('#copy').onclick=async()=>{
 const node=$('#recap');let ok=false;
 try{await navigator.clipboard.writeText(node.textContent);ok=true}catch{
 const sel=getSelection(),r=document.createRange();r.selectNodeContents(node);sel.removeAllRanges();sel.addRange(r);
 try{ok=document.execCommand('copy')}catch{}if(ok)sel.removeAllRanges()}
 $('#copyStatus').textContent=ok?'Текст скопирован':'Текст выделен. Скопируйте его с помощью меню браузера.'
};
let printReady=false,printLoading=false;
async function preparePrint(){
 if(printReady||printLoading)return;printLoading=true;msg.textContent='Готовим макет…';
 const data={fruit:'citrus.webp',signature:'wordmark.webp',cyr:'onest-cyr.woff2',lat:'onest-lat.woff2',pLat:'font13.woff2',pCyr:'font12.woff2'};
 try{await Promise.all(Object.keys(data).map(async key=>{const r=await fetch('/assets/colorart/'+data[key]);if(!r.ok)throw Error('Missing artwork');const blob=new Blob([await r.arrayBuffer()],{type:data[key].endsWith('woff2')?'font/woff2':'image/webp'});data[key]=await new Promise((ok,fail)=>{const reader=new FileReader();reader.onload=()=>ok(reader.result);reader.onerror=fail;reader.readAsDataURL(blob)})}));
 PrintKit.setup(data);printReady=true;refreshProof();$('#saveGift').disabled=false;
 }catch{msg.textContent='Не удалось загрузить макет. Закройте окно и откройте сертификат ещё раз.'}finally{printLoading=false}
}
let type=0,reverse=false;
const giftIn=$('#to'),amount=$('#rub'),msg=$('#giftmsg'),detail=$('#detailPaper');
const artProof=(side,edition=type,name=giftIn.value.trim(),price=+amount.value)=>PrintKit.gift(side,edition,name,price?money(price):'—');
function showProof(){
 const img=reverse?$('#backProof'):$('#frontProof');
 $('#frontProof').hidden=reverse;$('#backProof').hidden=!reverse;
 const label=reverse?'Лицевая сторона':'Показать оборот';
 $('#flip span').textContent=label;$('#flipDetail').textContent=label;
 if(detail.open)detail.querySelector('img').src=img.src
}
function refreshProof(){
 if(!printReady)return;
 amount.value=amount.value.replace(/\D/g,'');reverse=false;
 $('#frontProof').src=PrintKit.asURI(artProof(false));
 $('#backProof').src=PrintKit.asURI(artProof(true));
 $('#frontProof').alt='Сертификат ColorArt. '+giftIn.value.trim()+'. '+(+amount.value?money(+amount.value):'');
 msg.textContent='Образец на двух страницах. Оплата не подключена.';showProof()
}
giftIn.oninput=amount.oninput=refreshProof;refreshProof();
$('#zoomPaper').onclick=$('.expandGift').onclick=()=>{if(!printReady)return;detail.showModal();showProof()};
$('#flip').onclick=$('#flipDetail').onclick=()=>{
 reverse=!reverse;showProof();
 if(!motion.matches)(detail.open?detail.querySelector('img'):$('#zoomPaper')).animate([{transform:'perspective(700px) rotateY(-82deg)',opacity:.55},{transform:'perspective(700px) rotateY(0)',opacity:1}],{duration:320,easing:'cubic-bezier(.16,1,.3,1)'})
};
$$('#giftstyle button').forEach((btn,i)=>btn.onclick=()=>{
 type=i;$$('#giftstyle button').forEach((it,k)=>it.setAttribute('aria-pressed',k===type));refreshProof()
});
async function makePDF(images){
 const data=[],pos=[0],bytes=new TextEncoder();let total=0;
 const push=x=>{const a=typeof x==='string'?bytes.encode(x):x;data.push(a);total+=a.length};
 const obj=(n,body)=>{pos[n]=total;push(n+' 0 obj\n'+body+'\nendobj\n')};
 push('%PDF-1.4\n');obj(1,'<< /Type /Catalog /Pages 2 0 R >>');obj(2,'<< /Type /Pages /Kids [3 0 R 6 0 R] /Count 2 >>');
 for(let i=0;i<2;i++){
  const n=3+i*3,cv=await PrintKit.raster(images[i],2280,1140),blob=await new Promise(r=>cv.toBlob(r,'image/jpeg',.98)),pic=new Uint8Array(await blob.arrayBuffer());
  obj(n,'<< /Type /Page /Parent 2 0 R /MediaBox [0 0 538.58268 269.29134] /Resources << /XObject << /F '+(n+2)+' 0 R >> >> /Contents '+(n+1)+' 0 R >>');
  const op='q\n538.58268 0 0 269.29134 0 0 cm\n/F Do\nQ\n';obj(n+1,'<< /Length '+op.length+' >>\nstream\n'+op+'endstream');
  pos[n+2]=total;push((n+2)+' 0 obj\n<< /Type /XObject /Subtype /Image /ColorSpace /DeviceRGB /Width 2280 /Height 1140 /BitsPerComponent 8 /Filter /DCTDecode /Length '+pic.length+' >>\nstream\n');push(pic);push('\nendstream\nendobj\n')
 }
 const start=total;push('xref\n0 9\n0000000000 65535 f \n');for(let i=1;i<=8;i++)push(String(pos[i]).padStart(10,'0')+' 00000 n \n');
 push('trailer\n<< /Root 1 0 R /Size 9 >>\nstartxref\n'+start+'\n%%EOF\n');return new Blob(data,{type:'application/pdf'})
}
$('#saveGift').onclick=async function(){
 if(!+amount.value){msg.textContent='Введите сумму больше нуля.';amount.focus();return}
 try{
 this.disabled=true;msg.textContent='Готовим две стороны…';
 const file=await makePDF([artProof(false),artProof(true)]),a=document.createElement('a');a.download='ColorArt-gift.pdf';a.href=URL.createObjectURL(file);a.click();setTimeout(()=>URL.revokeObjectURL(a.href),60000);
 msg.textContent='PDF готов. Используйте его как образец.'
 }catch{msg.textContent='Не удалось создать PDF. Попробуйте ещё раз.'}finally{this.disabled=false}
};
const rooms=[
 ['У стойки','Здесь можно выбрать подарок, посмотреть палитру лаков и обсудить детали визита.','10% 66%'],
 ['У зеркал','Оформляем брови и ресницы при мягкой подсветке. У каждого мастера отдельное зеркало.','67% 55%'],
 ['Место для паузы','В промежутке между процедурами можно отдохнуть на диване у окна.','98% 90%']
];
function setZone(i){
 zone=(i+3)%3;
 $$('.hot').forEach((btn,k)=>btn.setAttribute('aria-pressed',k===zone));
 $('.roomdetail').style.backgroundPosition=rooms[zone][2];
 $('.roomcopy h3').textContent=rooms[zone][0];$('.roomcopy p').textContent=rooms[zone][1];
 if(!motion.matches)$('.roomcopy').animate([{opacity:0,transform:'translateY(7px)'},{opacity:1,transform:'none'}],{duration:250,easing:'ease-out'})
}
$$('.hot').forEach((btn,i)=>btn.onclick=()=>setZone(i));
$('#placeNext').onclick=()=>setZone(zone+1);$('#placePrev').onclick=()=>setZone(zone-1);setZone(0);
const tray=$('.photo img');
function matchPhoto(){if(tray.currentSrc)tray.parentNode.style.setProperty('--shot','url("'+tray.currentSrc+'")')}
tray.addEventListener('load',matchPhoto);matchPhoto();

function openGiftLink(){if(location.hash==='#gifts'&&!$('#gifts').open){$('#gifts').showModal();preparePrint()}}
window.addEventListener('hashchange',openGiftLink);openGiftLink();
