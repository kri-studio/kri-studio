'use strict';
const $=q=>document.querySelector(q), all=q=>[...document.querySelectorAll(q)];
const journey=$('#journey'), view=$('.viewport'), intro=$('#intro'), ui=$('#movie-ui');
const player=$('#autoplay'), slider=$('#seek'), film=$('#film'), ink=film.getContext('2d',{alpha:false});
const mast=$('#mast'), menu=$('#sections'), lightbox=$('#zoom'), reduce=matchMedia('(prefers-reduced-motion: reduce)');
const clamp=n=>Math.min(1,Math.max(0,n)), mix=(a,b,f)=>a+(b-a)*f, smooth=f=>f*f*(3-2*f);
const chapters=[
  [0,0,'Ворота','Ворота'],
  [.245,155,'Фасад','Главный фасад'],
  [.494,232,'Гостиная','Гостиная'],
  [.714,267,'Бассейн','У бассейна'],
  [1,312,'С высоты','Над соснами']
];
// Match the cover to frame 134. The full tour starts from the gate at frame 0.
const start=.19;
const route=[[0,0],[.077,59],[.19,134],[.245,155],[.32,193],[.436,217],[.494,232],[.599,245],[.65,256],[.714,267],[.844,286],[.976,312],[1,312]];
let full=false,clock=0;
const letters=$('#letters');
// Each VDF1 packet stores consecutive original images with little-endian offsets.
// Keeping only a few compressed packets limits memory while scrubbing in either direction.
const firstFrames=[0,7,15,24,34,47,60,73,84,95,106,118,130,142,154,167,180,193,206,219,232,245,253,266,279,292,305];
const packets=new Map(),pending=new Map(),unavailable=new Set();
function groupFor(n){
 let i=firstFrames.length-1;
 while(i>0&&n<firstFrames[i])i--;
 return i
}
async function packet(i){
 if(packets.has(i)){
  const value=packets.get(i);
  packets.delete(i);packets.set(i,value);
  return value
 }
 if(pending.has(i))return pending.get(i).promise;
 if(location.protocol==='file:'||unavailable.has(i))return null;
 const controller=new AbortController();
 const timeout=setTimeout(()=>controller.abort(),9000);
 const start=firstFrames[i];
 const promise=fetch('film/part-'+start+'.bin',{signal:controller.signal}).then(response=>{
  if(!response.ok)throw Error('Missing frame packet');
  return response.arrayBuffer()
 }).then(bytes=>{
  const data=new DataView(bytes);
  const count=(firstFrames[i+1]??313)-start;
  if(data.getUint32(0)!==0x56444631||data.getUint16(4,true)!==start||
     data.getUint16(6,true)!==count||data.getUint32(8+count*4,true)!==bytes.byteLength)
    throw Error('Invalid frame packet');
  packets.set(i,data);
  if(packets.size>4)packets.delete(packets.keys().next().value);
  return data
 }).catch(()=>{
  if(pending.get(i)?.controller===controller)unavailable.add(i);
  return null
 }).finally(()=>{
  clearTimeout(timeout);
  if(pending.get(i)?.controller===controller)pending.delete(i)
 });
 pending.set(i,{controller,promise});
 return promise
}
async function frameImage(n){
 const im=new Image();im.decoding='async';
 const i=groupFor(n), data=await packet(i);
 if(Math.abs(wanted-n)>18)return null;
 if(data){
  let url;
  try{
   const index=8+(n-firstFrames[i])*4;
   const from=data.getUint32(index,true), to=data.getUint32(index+4,true);
   const mime=data.getUint16(from)===0xffd8?'image/jpeg':'image/webp';
   url=URL.createObjectURL(new Blob([new Uint8Array(data.buffer,from,to-from)],{type:mime}));
   im.src=url;await im.decode();return im
  }catch{ /* A broken image can still use the corresponding source JPEG. */ }
  finally{if(url)URL.revokeObjectURL(url)}
 }
 im.src='frames/frame_'+String(n).padStart(4,'0')+'.jpg';
 await im.decode();return im
}
let opening=0,run=0,W=0,H=0,wanted=-1,shown=-1,active=-1,playing=false,anim=0,last=0;
let position=0,layoutRequest=0,renderRequest=0,currentLevel=-1;
const stops=chapters.map(([at,,name])=>{
 const b=document.createElement('button');b.textContent=name;b.onclick=()=>jump(at);$('#stops').append(b);return b
});
const pool=new Map(),fetching=new Set(),failed=new Set();
let queue=[];
function paint(n){
 const im=pool.get(n);if(!im||!im.naturalWidth)return;
 const scale=Math.max(film.width/im.naturalWidth,film.height/im.naturalHeight);
 const dx=im.naturalWidth*scale,dy=im.naturalHeight*scale;
 ink.drawImage(im,(film.width-dx)*.5,(film.height-dy)*.5,dx,dy);
 shown=n;film.dataset.frame=String(n);
 film.classList.toggle('ready',currentLevel>=.998);
}
function pump(){
 while(fetching.size<3&&queue.length){
  const n=queue.shift();
  if(fetching.has(n)||pool.has(n)||failed.has(n))continue;
  fetching.add(n);
  frameImage(n).then(im=>{
    if(!im||Math.abs(wanted-n)>18)return;
    pool.set(n,im);
    if(wanted===n||(Math.abs(n-wanted)<Math.abs(shown-wanted)&&Math.abs(n-wanted)<4))paint(n)
  }).catch(()=>{failed.add(n)}).finally(()=>{fetching.delete(n);pump()});
 }
}
function requestFrame(n){
 if(wanted===n){if(n===shown&&currentLevel>=.998)film.classList.add('ready');return}
 const dir=n<wanted?-1:1;
 wanted=n;
 const current=groupFor(n);
 for(const [i,entry] of pending){
  if(Math.abs(i-current)>1){pending.delete(i);entry.controller.abort()}
 }
 if(pool.has(n))paint(n);
 for(const key of pool.keys())if(key!==shown&&key!==0&&Math.abs(n-key)>(W<700?8:13))pool.delete(key);
 queue=[n];
 if((!reduce.matches&&currentLevel>=.45)||playing){
  const adjacent=current+dir;
  if(packets.has(current)&&adjacent>=0&&adjacent<firstFrames.length&&pending.size<2&&
     (dir>0?firstFrames[adjacent]-n:n-firstFrames[current])<=6)packet(adjacent);
  for(let i=1;i<=(W<700?6:9);i++){
   queue.push(n+i*dir);if(i<=2)queue.push(n-i*dir);
  }
 }
 queue=queue.filter(n=>n>=0&&n<=312);
 pump()
}
function updateLabels(chapter){
 if(active===chapter)return;
 active=chapter;
 $('#caption').textContent=chapters[active][3];
 $('#shot').textContent='0'+(active+1)+' / 05';
 stops.forEach((el,k)=>el.setAttribute('aria-current',String(k===active)));
 slider.setAttribute('aria-valuetext',chapters[active][3]);
 $('#spoken').textContent=chapters[active][3];
}
function seek(p){
 const chapter=p>=.945?4:p>=.646?3:p>=.443?2:p>=.139?1:0;
 let i=1;while(i<route.length-1&&p>route[i][0])i++;
 const [a,l]=route[i-1],[b,r]=route[i];
 const n=(reduce.matches&&!playing)?chapters[chapter][1]:Math.round(mix(l,r,(p-a)/(b-a)));
 requestFrame(n);updateLabels(chapter);
 journey.style.setProperty('--bar',(100*p)+'%');slider.value=String(Math.round(p*1000));
 if(!playing)player.setAttribute('aria-label',p>=.976?'Смотреть заново':'Смотреть тур');
}
const prop=(key,val)=>journey.style.setProperty('--'+key,String(val));
function place(progress){
 if(currentLevel===progress)return;
 currentLevel=progress;
 const t=reduce.matches?Number(progress>=.55):smooth(progress);
 prop('opacity',1-smooth(clamp(progress*2.7)));
 intro.inert=t>.263;ui.inert=progress<.998;
 ui.style.opacity=String(clamp((t-.85)/.15));
 document.body.classList.toggle('inside',t>.96);
 if(t<.998)film.classList.remove('ready');
 if(letters){
   prop('travel',t*290+'px');
   prop('letters',1-smooth(clamp((t-.08)*1.5)));
 }
}
function render(){
 renderRequest=0;
 const sy=window.scrollY, base=clamp(sy/opening);
 place(base);
 const away=sy>=opening+run+H-mast.offsetHeight-Math.min(H*.31,200);
 mast.classList.toggle('paper',sy>=opening+run+H-mast.offsetHeight-2);
 const inSpecs=sy+mast.offsetHeight>=$('#specs').offsetTop&&sy+mast.offsetHeight<$('#company').offsetTop;
 mast.classList.toggle('cream',inSpecs);
 ui.classList.toggle('scroll-away',away);
 if(sy<opening-1){
   full=false;position=start;
   if(base>.12&&wanted!==134)seek(start);
   return
 }
 const offset=full?0:start;
 position=mix(offset,1,clamp((sy-opening)/run));
 if(sy<=opening+run+H)seek(position);
}
function drawSoon(){if(!renderRequest)renderRequest=requestAnimationFrame(render)}
function measure(){
 layoutRequest=0;
 W=view.clientWidth;H=view.clientHeight;
 const total=Math.max(1,journey.offsetHeight-H);
 opening=Math.max(1,$('#scene').offsetTop);run=Math.max(1,total-opening);
 const scale=Math.min(devicePixelRatio||1,1920/W,1600/H);
 film.width=Math.round(W*scale);film.height=Math.round(H*scale);
 if(letters){
   const ratio=Math.max(W/1920,H/1080);
   const upper=Math.max(98,540-(H/2-34)/ratio);
   const size=Math.max(.265,Math.min(.982,(W/ratio)*.91/948,Math.max(145,380-upper)/248));
   const y=Math.max(upper,Math.min(352-225*size,540-H/ratio*.29));
   letters.style.transform='translate('+(960-474*size)+'px,'+y+'px) translateY(var(--travel)) scale('+size+')';
 }
 currentLevel=-1;
 if(shown>=0)paint(shown);
 render()
}
function pause(){
 playing=false;last=0;cancelAnimationFrame(anim);player.classList.remove('on');
 player.setAttribute('aria-label',position>=.976?'Смотреть заново':'Смотреть тур')
}
function goTo(p){
 const offset=full?0:start;
 scrollTo(0,Math.round(opening+clamp((p-offset)/(1-offset))*run));render()
}
function jump(p){
 pause();if(p<start)full=true;
 goTo(clamp(p))
}
function advance(t){
 if(!playing)return;
 const delta=last?Math.min(68,t-last):0;last=t;
 if(Math.abs(shown-wanted)<=3||failed.has(wanted)||shown===-1)clock=Math.min(1,clock+delta/18500);
 goTo(clock);
 if(clock>=1){pause();return}
 anim=requestAnimationFrame(advance)
}
function play(fromStart=false){
 if(playing&&!fromStart){pause();return}
 if(menu.open)menu.close();
 pause();
 const fromIntro=!fromStart&&scrollY<opening;
 if(fromStart||scrollY>=opening+run-6){full=true;clock=0}
 else if(fromIntro){full=false;clock=start}
 else clock=position;
 last=0;playing=true;player.classList.add('on');player.setAttribute('aria-label','Пауза');
 function begin(){
   goTo(clock);player.focus({preventScroll:true});anim=requestAnimationFrame(advance)
 }
 if(fromIntro&&!reduce.matches){
   const origin=scrollY,beginAt=performance.now();
   function unveil(now){
     if(!playing)return;
     const f=clamp((now-beginAt)/1000);
     scrollTo(0,mix(origin,opening,f));render();
     if(f>=1)begin();else anim=requestAnimationFrame(unveil)
   }
   anim=requestAnimationFrame(unveil)
 }else begin()
}
$('[data-walk]').onclick=()=>play();
all('[data-route]').forEach(b=>b.onclick=()=>play(true));
player.onclick=()=>play();
$('#rewind').onclick=()=>play(true);
slider.oninput=()=>jump(+slider.value/1000);
slider.onkeydown=e=>{
 if(!reduce.matches||!e.key.startsWith('Arrow'))return;
 const inc=(e.key==='ArrowRight'||e.key==='ArrowUp')?1:-1;
 e.preventDefault();jump(chapters[Math.max(0,Math.min(4,active+inc))][0])
};
function sceneEntry(){jump(0);player.focus({preventScroll:true})}
addEventListener('scroll',drawSoon,{passive:true});
addEventListener('resize',()=>{if(!layoutRequest)layoutRequest=requestAnimationFrame(measure)});
for(const type of ['wheel','touchmove'])addEventListener(type,()=>pause(),{passive:true});
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()});
reduce.addEventListener('change',()=>{pause();measure()});
const scenes=['film/0.webp','frames/frame_0155.jpg','img/living.webp','frames/frame_0267.jpg','img/aerial.webp'];
const menuFrame=$('.flyout-pic img');
all('#sections nav > *').forEach((item,i)=>{
 const preview=()=>{if(menuFrame.getAttribute('src')!==scenes[i])menuFrame.src=scenes[i]};
 item.addEventListener('focus',preview);
 item.addEventListener('pointerenter',preview)
});
$('.burger').onclick=()=>{pause();menuFrame.src=scenes[3];menu.showModal();$('.burger').setAttribute('aria-expanded','true')};
menu.onclose=()=>$('.burger').setAttribute('aria-expanded','false');
all('[data-close]').forEach(el=>el.onclick=()=>el.closest('dialog').close());
all('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{
 pause();if(menu.open)menu.close();
 if(a.hash==='#top'){e.preventDefault();scrollTo(0,0);if(location.hash)location.hash='top';render()}
 if(a.hash==='#scene'){e.preventDefault();sceneEntry()}
}));
const parts=[[$('#partTitle').textContent,$('#partText').textContent],['Панорамные окна','Окна от пола до потолка открывают вид на сад. Глубокий свес крыши затеняет верхний этаж в полдень.'],['Вечерний свет','Бра у гаража подсвечивают фактуру камня. От подъездной дорожки к двери ведёт ряд светящихся ступеней.']];
let part=0;
function detail(n){
 part=(n+parts.length)%parts.length;
 $('#partIndex').textContent='0'+(part+1)+' / 03';$('#partTitle').textContent=parts[part][0];$('#partText').textContent=parts[part][1];
 all('.lens img').forEach((el,i)=>{el.classList.toggle('current',i===part);el.setAttribute('aria-hidden',String(i!==part))});
 all('.pin').forEach((el,i)=>el.setAttribute('aria-pressed',String(i===part)))
}
all('.pin').forEach((el,i)=>el.onclick=()=>detail(i));
$('#prevPart').onclick=()=>detail(part-1);$('#nextPart').onclick=()=>detail(part+1);
const tabs=all('.room-tabs button');
const descriptions=[$('#roomCopy').textContent,'Кровать развёрнута к окну. Между спальней и сосновым лесом остаётся только стеклянная дверь на террасу.','Ванна стоит у арочного окна с видом на лес. Светлый камень пола продолжается на стенах.'];
let room=0;
function select(n){
 room=(n+tabs.length)%tabs.length;
 const pick=tabs[room],image=pick.querySelector('img');
 tabs.forEach((button,k)=>button.setAttribute('aria-pressed',String(k===room)));
 $('#roomIndex').textContent='0'+(room+1)+' / 03';$('#roomCopy').textContent=descriptions[room];
 $('#zoomTitle').textContent=pick.getAttribute('aria-label');
 if(lightbox.open||!$('#zoomPhoto').hasAttribute('src')){
   $('#zoomPhoto').src=image.src;$('#zoomPhoto').alt=image.alt
 }
}
function expand(){
 pause();lightbox.showModal();select(room)
}
tabs.forEach((b,k)=>b.onclick=()=>k===room?expand():select(k));
$('#full').onclick=expand;
all('[data-change]').forEach(b=>b.onclick=()=>select(room+Number(b.dataset.change)));
function swipe(node,change){
 let x=0,y=0;
 node.addEventListener('touchstart',e=>{x=e.touches[0].clientX;y=e.touches[0].clientY},{passive:true});
 node.addEventListener('touchend',e=>{const t=e.changedTouches[0];if(Math.abs(x-t.clientX)>46&&Math.abs(y-t.clientY)<40)change(Math.sign(x-t.clientX))},{passive:true});
}
swipe($('.room-tabs'),d=>select(room+d));swipe($('#zoomPhoto'),d=>select(room+d));swipe($('.lens'),d=>detail(part+d));
addEventListener('keydown',e=>{
 if(e.altKey||e.ctrlKey||e.metaKey||menu.open||e.target===slider)return;
 const step=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;
 if(lightbox.open){if(step)select(room+step);return}
 if(step&&e.target.closest('#gallery')){e.preventDefault();select(room+step);if(e.target.closest('.room-tabs'))tabs[room].focus({preventScroll:true});return}
 if(step&&e.target.closest('#object')){e.preventDefault();detail(part+step);if(e.target.matches('.pin'))all('.pin')[part].focus({preventScroll:true});return}
 if(step&&scrollY>=opening-1&&scrollY<=opening+run+1){e.preventDefault();jump(chapters[Math.max(0,Math.min(4,active+step))][0]);return}
 if(['PageUp','PageDown','ArrowUp','ArrowDown','End','Home'].includes(e.key))pause();
 if(e.key===' '&&!e.target.closest('button,a')&&scrollY<=opening+run){e.preventDefault();play()}
});
measure();addEventListener('pageshow',measure);
