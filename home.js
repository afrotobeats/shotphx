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
  {src:'img/work/full/f2-5155327067881221.webp',blur:'img/work/hero/blur-f2-5155327067881221.webp',alt:'لقطة من تصوير أفراح من أعمال أحمد فريد',label:'تصوير أفراح'},
  {src:'img/work/full/f2-5155327061214555.webp',blur:'img/work/hero/blur-f2-5155327061214555.webp',alt:'لقطة من تصوير أفراح من أعمال أحمد فريد',label:'تصوير أفراح'},
  {src:'img/work/full/f2-5155326947881233.webp',blur:'img/work/hero/blur-f2-5155326947881233.webp',alt:'لقطة من تصوير أفراح من أعمال أحمد فريد',label:'تصوير أفراح'},
  {src:'img/work/full/f2-5155326937881234.webp',blur:'img/work/hero/blur-f2-5155326937881234.webp',alt:'لقطة من تصوير أفراح من أعمال أحمد فريد',label:'تصوير أفراح'},
  {src:'img/work/full/f2-5155326774547917.webp',blur:'img/work/hero/blur-f2-5155326774547917.webp',alt:'لقطة من تصوير أفراح من أعمال أحمد فريد',label:'تصوير أفراح'},
  {src:'img/work/full/f2-5155326741214587.webp',blur:'img/work/hero/blur-f2-5155326741214587.webp',alt:'لقطة من تصوير أفراح من أعمال أحمد فريد',label:'تصوير أفراح'},
  {src:'img/work/full/f2-4851341694946428.webp',blur:'img/work/hero/blur-f2-4851341694946428.webp',alt:'بورتريه من أعمال أحمد فريد',label:'بورتريه'},
  {src:'img/work/full/f2-4851341478279783.webp',blur:'img/work/hero/blur-f2-4851341478279783.webp',alt:'بورتريه من أعمال أحمد فريد',label:'بورتريه'},
  {src:'img/work/full/f2-4851341351613129.webp',blur:'img/work/hero/blur-f2-4851341351613129.webp',alt:'بورتريه من أعمال أحمد فريد',label:'بورتريه'},
  {src:'img/work/full/f2-4851341254946472.webp',blur:'img/work/hero/blur-f2-4851341254946472.webp',alt:'بورتريه من أعمال أحمد فريد',label:'بورتريه'},
  {src:'img/work/full/f2-4851341168279814.webp',blur:'img/work/hero/blur-f2-4851341168279814.webp',alt:'بورتريه من أعمال أحمد فريد',label:'بورتريه'},
  {src:'img/work/prod-hi/f2-1527264136090354.webp',blur:'img/work/hero/blur-f2-1527264136090354.webp',alt:'صورة منتجات من أعمال أحمد فريد',label:'تصوير منتجات'},
  {src:'img/work/prod-hi/f2-1527264102757024.webp',blur:'img/work/hero/blur-f2-1527264102757024.webp',alt:'صورة منتجات من أعمال أحمد فريد',label:'تصوير منتجات'},
  {src:'img/work/prod-hi/f2-1527264039423697.webp',blur:'img/work/hero/blur-f2-1527264039423697.webp',alt:'صورة منتجات من أعمال أحمد فريد',label:'تصوير منتجات'},
  {src:'img/work/full/f2-1372938941522875.webp',blur:'img/work/hero/blur-f2-1372938941522875.webp',alt:'لقطة من تصوير مناسبات من أعمال أحمد فريد',label:'تصوير مناسبات'},
  {src:'img/work/full/f2-1372938938189542.webp',blur:'img/work/hero/blur-f2-1372938938189542.webp',alt:'لقطة من تصوير مناسبات من أعمال أحمد فريد',label:'تصوير مناسبات'},
  {src:'img/work/full/f2-1372938934856209.webp',blur:'img/work/hero/blur-f2-1372938934856209.webp',alt:'لقطة من تصوير مناسبات من أعمال أحمد فريد',label:'تصوير مناسبات'},
  {src:'img/work/full/f2-1372938931522876.webp',blur:'img/work/hero/blur-f2-1372938931522876.webp',alt:'لقطة من تصوير مناسبات من أعمال أحمد فريد',label:'تصوير مناسبات'}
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
