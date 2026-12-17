let singleton;
export function viewer(){
 if(singleton)return singleton;
 const dialog=document.getElementById('photo-dialog');
 if(!dialog)throw Error('Photo viewer is missing');
 const image=dialog.querySelector('#zoom-photo'),caption=dialog.querySelector('#photo-caption'),count=dialog.querySelector('#photo-index');
 const next=dialog.querySelector('#next-photo'),prev=dialog.querySelector('#prev-photo'),done=dialog.querySelector('#close-photo');
 const save=dialog.querySelector('#save-photo'),status=dialog.querySelector('#photo-load'),stage=dialog.querySelector('.photo-stage');
 const zoomIn=dialog.querySelector('#zoom-in'),zoomOut=dialog.querySelector('#zoom-out'),zoomFit=dialog.querySelector('#zoom-fit'),zoomLevel=dialog.querySelector('#zoom-level');
 const play=dialog.querySelector('#play-photos');
 const key=`shot-${crypto.randomUUID()}`,MAX=5;
 let collection=[],i=0,openedFrom=null,saved=null,sourceVersion=0,closing=false;
 let scale=1,tx=0,ty=0,pointers=new Map(),gesture=null,pinched=false;
 const preloaded=new Map();let playTimer=0,playing=false;const INTERVAL=3600;
 function apply(){
  image.style.transform=`translate3d(${tx}px,${ty}px,0) scale(${scale})`;
  stage.classList.toggle('is-zoomed',scale>1.001);
  zoomLevel.textContent=scale>1.001?`${Math.round(scale*100)}%`:'';
  zoomOut.disabled=scale<=1.001;zoomIn.disabled=scale>=MAX-0.001;
 }
 function bounds(){
  const sw=stage.clientWidth,sh=stage.clientHeight;
  return {mx:Math.max(0,(image.clientWidth*scale-sw)/2),my:Math.max(0,(image.clientHeight*scale-sh)/2)};
 }
 function clampPan(){
  const {mx,my}=bounds();
  tx=Math.min(mx,Math.max(-mx,tx));ty=Math.min(my,Math.max(-my,ty));
 }
 function resetZoom(){scale=1;tx=0;ty=0;apply();}
 function zoomAt(value,cx,cy){
  const want=Math.min(MAX,Math.max(1,value));
  if(Math.abs(want-scale)<0.001)return;
  const rect=stage.getBoundingClientRect();
  const px=cx-rect.left-rect.width/2,py=cy-rect.top-rect.height/2;
  const k=want/scale;
  tx=px-(px-tx)*k;ty=py-(py-ty)*k;scale=want;clampPan();apply();
 }
 const centerZoom=f=>{const r=stage.getBoundingClientRect();zoomAt(scale*f,r.left+r.width/2,r.top+r.height/2);};
 function preload(index){
  for(const j of [index+1,index-1,index+2]){
   const photo=collection[j];if(!photo?.full||preloaded.has(photo.full))continue;
   const img=new Image();img.decoding='async';img.src=photo.full;
   img.decode?.().catch(()=>{});preloaded.set(photo.full,img);
  }
 }
 function setPlaying(on){
  const want=!!on&&dialog.open&&collection.length>1;
  playing=want;clearInterval(playTimer);playTimer=0;
  if(play){play.setAttribute('aria-pressed',String(playing));play.textContent=playing?'⏸ إيقاف':'▶ العرض';}
  if(!playing)return;
  playTimer=setInterval(()=>{
   if(!dialog.open||!playing){setPlaying(false);return;}
   if(i+1>=collection.length){setPlaying(false);return;}
   move(1,true);
  },INTERVAL);
 }
 function draw(){
  const photo=collection[i];if(!photo)return;
  ++sourceVersion;const current=sourceVersion;resetZoom();gesture=null;pointers.clear();
  caption.textContent=photo.label||'صورة';count.textContent=`${i+1} / ${collection.length}`;
  image.alt=photo.label||'صورة';image.removeAttribute('src');image.hidden=true;status.textContent='بنفتح الصورة…';
  if(photo.download){save.href=photo.download;save.hidden=false;}else{save.hidden=true;save.removeAttribute('href');}
  prev.disabled=i===0;next.disabled=i+1===collection.length;
  image.src=photo.full;
  image.decode().then(()=>{if(sourceVersion===current&&dialog.open){image.hidden=false;status.textContent='';apply();}}).catch(()=>{if(sourceVersion===current&&dialog.open)status.textContent='الصورة مش متاحة دلوقتي.';});
  preload(i);
 }
 const move=(delta,auto=false)=>{if(i+delta<0||i+delta>=collection.length||!dialog.open)return;if(!auto)setPlaying(false);i+=delta;draw();};
 function announce(){window.dispatchEvent(new Event('shot-viewer-change'));}
 function shut(){
  if(!dialog.open)return;
  setPlaying(false);saved={collection,i,openedFrom};sourceVersion++;pointers.clear();gesture=null;dialog.close();document.body.classList.remove('photo-viewer-open');
  image.removeAttribute('src');image.hidden=true;status.textContent='';resetZoom();
  if(openedFrom?.isConnected)openedFrom.focus({preventScroll:true});announce();
 }
 function close(){
  if(!dialog.open||closing)return;
  if(history.state?.shotPhotoViewer===key){closing=true;shut();history.back();setTimeout(()=>{closing=false;},1200);}
  else shut();
 }
 function show(items,index,from,restore=false){
  if(closing||!items.length||!items[index])return;
  if(!restore&&!dialog.open&&history.state?.shotPhotoViewer!==key)history.pushState({...history.state,shotPhotoViewer:key},'',location.href);
  collection=items;i=index;openedFrom=from||document.activeElement;
  if(!dialog.open){dialog.showModal();document.body.classList.add('photo-viewer-open');done.focus({preventScroll:true});announce();}
  draw();
 }
 window.addEventListener('popstate',e=>{
  closing=false;
  if(e.state?.shotPhotoViewer!==key){shut();return;}
  if(!dialog.open&&saved?.openedFrom?.isConnected)show(saved.collection,saved.i,saved.openedFrom,true);
 });
 done.addEventListener('click',close);next.addEventListener('click',()=>move(1));prev.addEventListener('click',()=>move(-1));
 play?.addEventListener('click',()=>setPlaying(!playing));
 zoomIn.addEventListener('click',()=>centerZoom(1.6));zoomOut.addEventListener('click',()=>centerZoom(1/1.6));zoomFit.addEventListener('click',resetZoom);
 dialog.addEventListener('cancel',e=>{e.preventDefault();close();});
 document.addEventListener('keydown',e=>{
  if(!dialog.open)return;
  if(e.key==='ArrowLeft'){e.preventDefault();move(1);}
  if(e.key==='ArrowRight'){e.preventDefault();move(-1);}
  if(e.key==='+'||e.key==='='){e.preventDefault();centerZoom(1.6);}
  if(e.key==='-'||e.key==='_'){e.preventDefault();centerZoom(1/1.6);}
  if(e.key==='0'){e.preventDefault();resetZoom();}
 });
 const newest=()=>[...pointers.entries()].sort((a,b)=>b[1].t-a[1].t).slice(0,2).map(e=>e[1]);
 const distance=()=>{const[a,b]=newest();return a&&b?Math.hypot(a.x-b.x,a.y-b.y):0;};
 const middle=()=>{const[a,b]=newest();return a&&b?{x:(a.x+b.x)/2,y:(a.y+b.y)/2}:{x:0,y:0};};
 const prune=()=>{const cut=Date.now()-5000;for(const[k,v]of pointers)if(v.t<cut)pointers.delete(k);};
 stage.addEventListener('pointerdown',e=>{
  if(e.pointerType==='mouse'&&e.button!==0)return;
  setPlaying(false);
  prune();stage.setPointerCapture?.(e.pointerId);
  pointers.set(e.pointerId,{x:e.clientX,y:e.clientY,t:Date.now()});
  if(pointers.size===2){pinched=true;gesture={type:'pinch',dist:distance(),scale};stage.classList.add('is-pinching');}
  else if(pointers.size===1){gesture={type:'drag',x:e.clientX,y:e.clientY,tx,ty,moved:false};}
 });
 stage.addEventListener('pointermove',e=>{
  if(!pointers.has(e.pointerId))return;
  pointers.set(e.pointerId,{x:e.clientX,y:e.clientY,t:Date.now()});
  if(pointers.size>=2&&gesture?.type!=='drag'){gesture={type:'pinch',dist:gesture?.dist||distance(),scale:gesture?.scale??scale};stage.classList.add('is-pinching');}
  if(pointers.size>=2&&gesture?.type==='pinch'){
   const d=distance();if(gesture.dist>0){const m=middle();zoomAt(gesture.scale*d/gesture.dist,m.x,m.y);}
   return;
  }
  if(gesture?.type==='drag'&&scale>1.001){
   tx=gesture.tx+(e.clientX-gesture.x);ty=gesture.ty+(e.clientY-gesture.y);
   if(Math.abs(e.clientX-gesture.x)>4||Math.abs(e.clientY-gesture.y)>4)gesture.moved=true;
   stage.classList.add('is-panning');clampPan();apply();
  }
 });
 let lastToggle=0;
 function toggleZoomAt(x,y){
  lastToggle=Date.now();stage.classList.remove('is-panning');
  if(scale>1.001)resetZoom();else zoomAt(Math.min(MAX,Math.max(2,stage.clientWidth?Math.min(2.4,MAX):2)),x,y);
 }
 let lastTap=null;
 function finish(e){
  if(!pointers.has(e.pointerId))return;
  pointers.delete(e.pointerId);
  stage.classList.remove('is-panning');
  if(pointers.size===0){
   const g=gesture;gesture=null;stage.classList.remove('is-pinching');
   const tapped=g?.type==='drag'&&!g.moved&&!pinched&&e.pointerType!=='mouse';
   if(tapped){
    const now=Date.now(),prev=lastTap;
    if(prev&&now-prev.time<340&&Math.hypot(e.clientX-prev.x,e.clientY-prev.y)<36){lastTap=null;toggleZoomAt(e.clientX,e.clientY);}
    else lastTap={time:now,x:e.clientX,y:e.clientY};
   }
   if(g?.type==='drag'&&!g.moved&&scale<=1.001&&!pinched){
    const dx=e.clientX-g.x,dy=e.clientY-g.y;
    if(Math.abs(dx)>42&&Math.abs(dx)>Math.abs(dy)*1.3)move(dx<0?1:-1);
   }
   if(pinched&&scale<=1.02){resetZoom();pinched=false;}
   setTimeout(()=>{pinched=false;},80);
  }
 }
 stage.addEventListener('dblclick',e=>{e.preventDefault();if(Date.now()-lastToggle<700)return;toggleZoomAt(e.clientX,e.clientY);});
 stage.addEventListener('pointerup',finish);
 stage.addEventListener('pointercancel',finish);
 singleton={open:show,close};return singleton;
}
