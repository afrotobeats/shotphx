'use strict';
const form=document.querySelector('#booking-form'),msg=document.querySelector('#book-message');
const date=form.elements.date;
const cairoDay=()=>new Intl.DateTimeFormat('en-CA',{timeZone:'Africa/Cairo'}).format(new Date());
date.min=cairoDay();
form.addEventListener('submit',async e=>{
  e.preventDefault();const btn=form.querySelector('button');btn.disabled=true;msg.classList.remove('bad');msg.textContent='بنسجّل طلب الحجز…';
  try{
    const payload=Object.fromEntries(new FormData(form));
    if(/github\.io$/.test(location.hostname)){
      const txt=['طلب حجز من موقع Shot PhotoGraphy','الاسم: '+payload.name,'الموبايل: '+payload.phone,'نوع التصوير: '+payload.service,'اليوم: '+payload.date,payload.notes?'ملاحظات: '+payload.notes:''].filter(Boolean).join('\n');
      location.href='https://wa.me/201032796565?text='+encodeURIComponent(txt);
      msg.textContent='فتحنا واتساب علشان تبعت الطلب. ده مش تأكيد للميعاد.';form.reset();btn.disabled=false;return;
    }
    const r=await fetch('https://shotphx.pages.dev/api/booking',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)});
    const v=await r.json();
    if(!r.ok)throw new Error(v.error);
    msg.textContent=`اتسجّل طلب الحجز برقم ${v.id}. ده مش تأكيد للميعاد.`;form.reset();
  }catch(e){msg.classList.add('bad');msg.textContent=e.message==='invalid'?'راجع رقم الموبايل والتاريخ وحاول تاني.':e.message==='slow'?'استنى شوية قبل ما تبعت طلب تاني.':'مش قادرين نسجّل الطلب دلوقتي. جرّب تاني.';}
  finally{btn.disabled=false;}
});

// Render the first photo immediately. Request only the next slide, after the current one has been visible for a while.
(() => {
 const holder=document.querySelector('.hero-photo'); const toggle=holder?.querySelector('.hero-toggle');
 let current=holder?.querySelector('.hero-slide');
 if(!holder||!toggle||!current)return;
 const frames=[
  {src:'img/work/full/f2-733295478820561.webp',blur:'img/work/full/f2-733295478820561.webp',alt:'لقطة من تصوير أفراح من أعمال أحمد فريد',label:'تصوير أفراح'},
  {src:'img/work/full/f2-519449820205129.webp',blur:'img/work/full/f2-519449820205129.webp',alt:'صورة طبيعة من أعمال أحمد فريد',label:'صور متنوعة'},
  {src:'img/work/full/f2-440647628066922.webp',blur:'img/work/full/f2-440647628066922.webp',alt:'بورتريه من أعمال أحمد فريد',label:'بورتريه'},
  {src:'img/work/full/fb-1930484990365461.webp',blur:'img/work/full/fb-1930484990365461.webp',alt:'لقطة من تصوير أفراح من أعمال أحمد فريد',label:'تصوير أفراح'},
  {src:'img/work/prod-hi/f2-1527263976090370.webp',blur:'img/work/prod-hi/f2-1527263976090370.webp',alt:'صورة منتجات من أعمال أحمد فريد',label:'تصوير منتجات'},
  {src:'img/work/full/f2-632072482276195.webp',blur:'img/work/full/f2-632072482276195.webp',alt:'لقطة من تصوير مناسبات من أعمال أحمد فريد',label:'تصوير مناسبات'},
  {src:'img/work/full/f2-873242664825841.webp',blur:'img/work/full/f2-873242664825841.webp',alt:'لقطة من تصوير أفراح من أعمال أحمد فريد',label:'تصوير أفراح'},
  {src:'img/work/full/fb-1800665333347428.webp',blur:'img/work/full/fb-1800665333347428.webp',alt:'بورتريه من أعمال أحمد فريد',label:'بورتريه'},
  {src:'img/work/prod-hi/_DSC4469.webp',blur:'img/work/prod-hi/_DSC4469.webp',alt:'صورة منتجات من أعمال أحمد فريد',label:'تصوير منتجات'},
  {src:'img/work/full/fb-2007717195975573.webp',blur:'img/work/full/fb-2007717195975573.webp',alt:'بورتريه من أعمال أحمد فريد',label:'بورتريه'},
  {src:'img/work/full/f2-4013742098706396.webp',blur:'img/work/full/f2-4013742098706396.webp',alt:'لقطة من تصوير أفراح من أعمال أحمد فريد',label:'تصوير أفراح'},
  {src:'img/work/full/f2-440644431400575.webp',blur:'img/work/full/f2-440644431400575.webp',alt:'بورتريه من أعمال أحمد فريد',label:'بورتريه'},
  {src:'img/work/full/fb-3287227601357853.webp',blur:'img/work/full/fb-3287227601357853.webp',alt:'لقطة من تصوير أفراح من أعمال أحمد فريد',label:'تصوير أفراح'},
  {src:'img/work/full/f2-519449826871795.webp',blur:'img/work/full/f2-519449826871795.webp',alt:'صورة طبيعة من أعمال أحمد فريد',label:'صور متنوعة'},
  {src:'img/work/full/f2-4369628079784461.webp',blur:'img/work/full/f2-4369628079784461.webp',alt:'لقطة من تصوير أفراح من أعمال أحمد فريد',label:'تصوير أفراح'},
  {src:'img/work/prod-hi/_DSC4085.webp',blur:'img/work/prod-hi/_DSC4085.webp',alt:'صورة منتجات من أعمال أحمد فريد',label:'تصوير منتجات'},
  {src:'img/work/full/fb-1887910884622872.webp',blur:'img/work/full/fb-1887910884622872.webp',alt:'لقطة من تصوير مناسبات من أعمال أحمد فريد',label:'تصوير مناسبات'},
  {src:'img/work/full/f2-4314711611942775.webp',blur:'img/work/full/f2-4314711611942775.webp',alt:'لقطة من تصوير أفراح من أعمال أحمد فريد',label:'تصوير أفراح'},
  {src:'img/work/full/f2-1372005928282843.webp',blur:'img/work/full/f2-1372005928282843.webp',alt:'بورتريه من أعمال أحمد فريد',label:'بورتريه'},
  {src:'img/work/full/f2-675486357934807.webp',blur:'img/work/full/f2-675486357934807.webp',alt:'لقطة من تصوير أفراح من أعمال أحمد فريد',label:'تصوير أفراح'},
  {src:'img/work/full/fb-655752093223140.webp',blur:'img/work/full/fb-655752093223140.webp',alt:'لقطة من تصوير مناسبات من أعمال أحمد فريد',label:'تصوير مناسبات'},
  {src:'img/work/full/f2-779246697558772.webp',blur:'img/work/full/f2-779246697558772.webp',alt:'لقطة من تصوير أفراح من أعمال أحمد فريد',label:'تصوير أفراح'},
  {src:'img/work/prod-hi/_DSC4094.webp',blur:'img/work/prod-hi/_DSC4094.webp',alt:'صورة منتجات من أعمال أحمد فريد',label:'تصوير منتجات'},
  {src:'img/work/full/f2-4013741378706468.webp',blur:'img/work/full/f2-4013741378706468.webp',alt:'لقطة من تصوير أفراح من أعمال أحمد فريد',label:'تصوير أفراح'},
  {src:'img/work/full/fb-1930486923698601.webp',blur:'img/work/full/fb-1930486923698601.webp',alt:'بورتريه من أعمال أحمد فريد',label:'بورتريه'},
  {src:'img/work/full/fb-4832930866787511.webp',blur:'img/work/full/fb-4832930866787511.webp',alt:'لقطة من تصوير أفراح من أعمال أحمد فريد',label:'تصوير أفراح'},
  {src:'img/work/full/fb-2023538821060077.webp',blur:'img/work/full/fb-2023538821060077.webp',alt:'بورتريه من أعمال أحمد فريد',label:'بورتريه'},
  {src:'img/work/full/f2-647743827375727.webp',blur:'img/work/full/f2-647743827375727.webp',alt:'لقطة من تصوير أفراح من أعمال أحمد فريد',label:'تصوير أفراح'},
  {src:'img/work/full/f2-519197896878561.webp',blur:'img/work/full/f2-519197896878561.webp',alt:'بورتريه من أعمال أحمد فريد',label:'بورتريه'},
  {src:'img/work/full/f2-618517593631684.webp',blur:'img/work/full/f2-618517593631684.webp',alt:'لقطة من تصوير أفراح من أعمال أحمد فريد',label:'تصوير أفراح'},
  {src:'img/work/full/f2-4832943380119593.webp',blur:'img/work/full/f2-4832943380119593.webp',alt:'بورتريه من أعمال أحمد فريد',label:'بورتريه'},
  {src:'img/work/full/f2-519449836871794.webp',blur:'img/work/full/f2-519449836871794.webp',alt:'صورة طبيعة من أعمال أحمد فريد',label:'صور متنوعة'},
  {src:'img/work/full/f2-4008070759273530.webp',blur:'img/work/full/f2-4008070759273530.webp',alt:'لقطة من تصوير أفراح من أعمال أحمد فريد',label:'تصوير أفراح'},
  {src:'img/work/full/fb-2925428200871130.webp',blur:'img/work/full/fb-2925428200871130.webp',alt:'بورتريه من أعمال أحمد فريد',label:'بورتريه'},
  {src:'img/work/prod-hi/f2-1527264039423697.webp',blur:'img/work/prod-hi/f2-1527264039423697.webp',alt:'صورة منتجات من أعمال أحمد فريد',label:'تصوير منتجات'},
  {src:'img/work/full/f2-455383289945116.webp',blur:'img/work/full/f2-455383289945116.webp',alt:'بورتريه من أعمال أحمد فريد',label:'بورتريه'},
  {src:'img/work/full/f2-4038606502886622.webp',blur:'img/work/full/f2-4038606502886622.webp',alt:'لقطة من تصوير أفراح من أعمال أحمد فريد',label:'تصوير أفراح'},
  {src:'img/work/full/f2-737788621704580.webp',blur:'img/work/full/f2-737788621704580.webp',alt:'لقطة من تصوير مناسبات من أعمال أحمد فريد',label:'تصوير مناسبات'},
  {src:'img/work/full/f2-4416838031730132.webp',blur:'img/work/full/f2-4416838031730132.webp',alt:'لقطة من تصوير أفراح من أعمال أحمد فريد',label:'تصوير أفراح'},
  {src:'img/work/full/f2-677634591034890.webp',blur:'img/work/full/f2-677634591034890.webp',alt:'بورتريه من أعمال أحمد فريد',label:'بورتريه'},
  {src:'img/work/full/f2-4416837158396886.webp',blur:'img/work/full/f2-4416837158396886.webp',alt:'لقطة من تصوير أفراح من أعمال أحمد فريد',label:'تصوير أفراح'},
  {src:'img/work/full/f2-632075625609214.webp',blur:'img/work/full/f2-632075625609214.webp',alt:'بورتريه من أعمال أحمد فريد',label:'بورتريه'},
  {src:'img/work/full/fb-515928777223900.webp',blur:'img/work/full/fb-515928777223900.webp',alt:'لقطة من تصوير أفراح من أعمال أحمد فريد',label:'تصوير أفراح'},
  {src:'img/work/prod-hi/f2-1527264102757024.webp',blur:'img/work/prod-hi/f2-1527264102757024.webp',alt:'صورة منتجات من أعمال أحمد فريد',label:'تصوير منتجات'},
  {src:'img/work/full/f2-3407584832655462.webp',blur:'img/work/full/f2-3407584832655462.webp',alt:'لقطة من تصوير أفراح من أعمال أحمد فريد',label:'تصوير أفراح'},
  {src:'img/work/full/f2-3750080098405932.webp',blur:'img/work/full/f2-3750080098405932.webp',alt:'بورتريه من أعمال أحمد فريد',label:'بورتريه'},
  {src:'img/work/full/fb-3392995184114427.webp',blur:'img/work/full/fb-3392995184114427.webp',alt:'لقطة من تصوير أفراح من أعمال أحمد فريد',label:'تصوير أفراح'},
  {src:'img/work/full/f2-3653661971381079.webp',blur:'img/work/full/f2-3653661971381079.webp',alt:'بورتريه من أعمال أحمد فريد',label:'بورتريه'},
  {src:'img/work/full/fb-1397460899070679.webp',blur:'img/work/full/fb-1397460899070679.webp',alt:'لقطة من تصوير أفراح من أعمال أحمد فريد',label:'تصوير أفراح'},
  {src:'img/work/full/f2-632073965609380.webp',blur:'img/work/full/f2-632073965609380.webp',alt:'لقطة من تصوير مناسبات من أعمال أحمد فريد',label:'تصوير مناسبات'},
  {src:'img/work/full/f2-4333603313386938.webp',blur:'img/work/full/f2-4333603313386938.webp',alt:'لقطة من تصوير أفراح من أعمال أحمد فريد',label:'تصوير أفراح'},
  {src:'img/work/full/fb-1756417181105577.webp',blur:'img/work/full/fb-1756417181105577.webp',alt:'بورتريه من أعمال أحمد فريد',label:'بورتريه'},
  {src:'img/work/full/f2-733851088765000.webp',blur:'img/work/full/f2-733851088765000.webp',alt:'لقطة من تصوير أفراح من أعمال أحمد فريد',label:'تصوير أفراح'},
  {src:'img/work/full/f2-455384189945026.webp',blur:'img/work/full/f2-455384189945026.webp',alt:'بورتريه من أعمال أحمد فريد',label:'بورتريه'},
  {src:'img/work/full/f2-4013749705372302.webp',blur:'img/work/full/f2-4013749705372302.webp',alt:'لقطة من تصوير أفراح من أعمال أحمد فريد',label:'تصوير أفراح'},
  {src:'img/work/prod-hi/f2-1456436983173070.webp',blur:'img/work/prod-hi/f2-1456436983173070.webp',alt:'صورة منتجات من أعمال أحمد فريد',label:'تصوير منتجات'},
  {src:'img/work/full/fb-3272063956207551.webp',blur:'img/work/full/fb-3272063956207551.webp',alt:'لقطة من تصوير أفراح من أعمال أحمد فريد',label:'تصوير أفراح'},
  {src:'img/work/full/f2-519449803538464.webp',blur:'img/work/full/f2-519449803538464.webp',alt:'صورة طبيعة من أعمال أحمد فريد',label:'صور متنوعة'},
  {src:'img/work/full/f2-658880736262036.webp',blur:'img/work/full/f2-658880736262036.webp',alt:'لقطة من تصوير أفراح من أعمال أحمد فريد',label:'تصوير أفراح'},
  {src:'img/work/full/f2-4851340851613179.webp',blur:'img/work/full/f2-4851340851613179.webp',alt:'بورتريه من أعمال أحمد فريد',label:'بورتريه'},
  {src:'img/work/full/f2-774516224698486.webp',blur:'img/work/full/f2-774516224698486.webp',alt:'لقطة من تصوير أفراح من أعمال أحمد فريد',label:'تصوير أفراح'},
  {src:'img/work/full/f2-678242284307454.webp',blur:'img/work/full/f2-678242284307454.webp',alt:'بورتريه من أعمال أحمد فريد',label:'بورتريه'},
  {src:'img/work/full/f2-701623845321058.webp',blur:'img/work/full/f2-701623845321058.webp',alt:'لقطة من تصوير أفراح من أعمال أحمد فريد',label:'تصوير أفراح'},
  {src:'img/work/full/f2-1372938914856211.webp',blur:'img/work/full/f2-1372938914856211.webp',alt:'لقطة من تصوير مناسبات من أعمال أحمد فريد',label:'تصوير مناسبات'},
  {src:'img/work/full/f2-3742456149168327.webp',blur:'img/work/full/f2-3742456149168327.webp',alt:'لقطة من تصوير أفراح من أعمال أحمد فريد',label:'تصوير أفراح'},
  {src:'img/work/prod-hi/f2-1527264136090354.webp',blur:'img/work/prod-hi/f2-1527264136090354.webp',alt:'صورة منتجات من أعمال أحمد فريد',label:'تصوير منتجات'},
  {src:'img/work/full/f2-4180460342034570.webp',blur:'img/work/full/f2-4180460342034570.webp',alt:'لقطة من تصوير أفراح من أعمال أحمد فريد',label:'تصوير أفراح'},
  {src:'img/work/full/f2-3653663798047563.webp',blur:'img/work/full/f2-3653663798047563.webp',alt:'بورتريه من أعمال أحمد فريد',label:'بورتريه'},
  {src:'img/work/full/fb-1558645804216050.webp',blur:'img/work/full/fb-1558645804216050.webp',alt:'لقطة من تصوير أفراح من أعمال أحمد فريد',label:'تصوير أفراح'},
  {src:'img/work/full/fb-575015237963493.webp',blur:'img/work/full/fb-575015237963493.webp',alt:'بورتريه من أعمال أحمد فريد',label:'بورتريه'},
  {src:'img/work/full/f2-749454233871352.webp',blur:'img/work/full/f2-749454233871352.webp',alt:'لقطة من تصوير أفراح من أعمال أحمد فريد',label:'تصوير أفراح'},
  {src:'img/work/full/f2-1244965080986929.webp',blur:'img/work/full/f2-1244965080986929.webp',alt:'لقطة من تصوير أفراح من أعمال أحمد فريد',label:'تصوير أفراح'},
 ];
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let timer=0,position=0,inView=true,paused=false,transitioning=false;
 const canPlay=()=>!paused&&!reduced.matches&&!document.hidden&&inView&&!document.body.classList.contains('photo-viewer-open');
 function plan(){clearTimeout(timer);if(canPlay()&&!transitioning)timer=setTimeout(swap,1050);}
 async function swap(){
  if(!canPlay())return;
  transitioning=true;
  const startedAt=performance.now();
  const next=(position+1)%frames.length,data=frames[next],target=new Image();
  target.className='hero-slide is-next';target.decoding='async';target.fetchPriority='low';target.alt=data.alt;target.setAttribute('aria-hidden','true');target.src=data.src;
  try{await target.decode();}
  catch{transitioning=false;plan();return;}
  if(!canPlay()){transitioning=false;plan();return;}
  holder.insertBefore(target,holder.firstChild);
  requestAnimationFrame(()=>requestAnimationFrame(()=>target.classList.add('is-visible')));
  let finished=false;
  const settle=()=>{
   if(finished)return;finished=true;
   current.remove();target.className='hero-slide is-current';target.removeAttribute('aria-hidden');current=target;position=next;transitioning=false;
   holder.querySelector('.hero-frame').textContent=`FRAME / ${String(position+1).padStart(3,'0')}`;
   holder.querySelector('.hero-label').textContent=data.label;const blur=holder.querySelector('.hero-blur');if(blur&&data.blur&&blur.getAttribute('src')!==data.blur)blur.setAttribute('src',data.blur);clearTimeout(timer);timer=setTimeout(swap,Math.max(60,1050-(performance.now()-startedAt)));
  };
  target.addEventListener('transitionend',settle,{once:true});setTimeout(settle,1200);
 }
 function sync(){toggle.hidden=reduced.matches;toggle.textContent=paused?'شغّل العرض':'إيقاف العرض';toggle.setAttribute('aria-pressed',String(paused));plan();}
 toggle.addEventListener('click',()=>{paused=!paused;sync();});
 reduced.addEventListener('change',sync);document.addEventListener('visibilitychange',plan);window.addEventListener('shot-viewer-change',plan);
 if('IntersectionObserver' in window)new IntersectionObserver(([entry])=>{inView=entry.isIntersecting&&entry.intersectionRatio>=.16;plan();},{threshold:[0,.16]}).observe(holder);
 sync();
})();

const work=document.querySelector('#work');
work?.addEventListener('click',async e=>{
 const button=e.target.closest('button.portfolio-photo');if(!button)return;
 const section=button.closest('.category');
 const group=[...section.querySelectorAll('button.portfolio-photo')];
 const photos=group.map(btn=>({full:btn.dataset.image,label:btn.querySelector('img')?.alt||'صورة'}));
 const {viewer}=await import('./photo-viewer.js?v=20261216e');viewer().open(photos,group.indexOf(button),button);
});

// Justified rows: every row is a flush band of whole photos, no cropping, no gaps.
(() => {
 const boxes=[...document.querySelectorAll('.tiles:not(.cover)')];
 if(!boxes.length)return;
 const target=()=>matchMedia('(max-width:580px)').matches?150:232;
 const ratio=f=>{const img=f.querySelector('img');const w=Number(img.getAttribute('width'))||img.naturalWidth||3,h=Number(img.getAttribute('height'))||img.naturalHeight||2;return w/h;};
 function layout(box){
  const width=box.clientWidth;if(!width)return;
  const style=getComputedStyle(box);const gap=parseFloat(style.columnGap||style.gap)||12;
  const items=[...box.children].filter(el=>el.tagName==='FIGURE');
  if(!items.length)return;
  const heights=[];let i=0;
  while(i<items.length){
   let sum=0,count=0;
   while(i+count<items.length){
    const next=ratio(items[i+count]);
    const height=(width-gap*count)/(sum+next);
    if(height<target()&&count>0)break;
    sum+=next;count++;
   }
   heights.push((width-gap*(count-1))/sum);
   i+=count;
  }
  const lastIndex=heights.length-1;
  if(heights[lastIndex]>target()*2.2)heights[lastIndex]=target();
  let index=0;
  heights.forEach(height=>{
   let count=0,sum=0;
   while(index+count<items.length){
    const next=ratio(items[index+count]);
    const h=(width-gap*count)/(sum+next);
    if(h<target()&&count>0)break;
    sum+=next;count++;
   }
   for(let k=0;k<count;k++){const figure=items[index+k];figure.style.width=`${(ratio(figure)*height).toFixed(2)}px`;}
   index+=count;
  });
 }
 const run=()=>boxes.forEach(layout);
 run();addEventListener('load',run);
 let timer;addEventListener('resize',()=>{clearTimeout(timer);timer=setTimeout(run,140);});
 document.querySelectorAll('details.more-photos').forEach(d=>d.addEventListener('toggle',()=>{if(!d.open)return;requestAnimationFrame(()=>requestAnimationFrame(run));setTimeout(run,140);setTimeout(run,400);}));
})();
