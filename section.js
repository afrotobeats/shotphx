'use strict';
const work=document.querySelector('main');
work?.addEventListener('click',async e=>{
 const button=e.target.closest('button.portfolio-photo');if(!button)return;
 const section=button.closest('.category')||button.closest('.prod-group')||document;
 const group=[...section.querySelectorAll('button.portfolio-photo')];
 const photos=group.map(btn=>({full:btn.dataset.image,label:btn.querySelector('img')?.alt||'صورة'}));
 const {viewer}=await import('./photo-viewer.js?v=20261216e');viewer().open(photos,group.indexOf(button),button);
});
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
