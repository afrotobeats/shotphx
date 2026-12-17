'use strict';
const work=document.querySelector('main');
work?.addEventListener('click',async e=>{
 const button=e.target.closest('button.portfolio-photo');if(!button)return;
 const section=button.closest('.category')||button.closest('.prod-group')||document;
 const group=[...section.querySelectorAll('button.portfolio-photo')];
 const photos=group.map(btn=>({full:btn.dataset.image,label:btn.querySelector('img')?.alt||'صورة'}));
 const {viewer}=await import('./photo-viewer.js?v=20261216e');viewer().open(photos,group.indexOf(button),button);
});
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
})();

// colour group index: a tile opens its collection
document.addEventListener('click', (e) => {
  const tile = e.target.closest('.group-tile');
  if (!tile) return;
  const target = document.getElementById(tile.dataset.target);
  if (!target) return;
  target.open = true;
  target.scrollIntoView({ behavior: 'smooth', block: 'start' });
});

// close a collection and go back to the tile index
document.addEventListener('click', (e) => {
  const btn = e.target.closest('.group-close');
  if (!btn) return;
  const target = document.getElementById(btn.dataset.target);
  if (!target) return;
  target.open = false;
  const grid = document.querySelector('.group-index');
  if (grid) grid.scrollIntoView({ behavior: 'smooth', block: 'start' });
});
