const PLUGIN='https://www.facebook.com/plugins/video.php';
document.addEventListener('click',(e)=>{
  if(e.target.closest('.video-fb')) return;
  const card=e.target.closest('.video-card');
  if(!card) return;
  const url=card.getAttribute('data-video');
  if(!url) return;
  const w=Math.min(900,Math.round(card.getBoundingClientRect().width||800));
  const src=`${PLUGIN}?href=${encodeURIComponent(url)}&show_text=false&autoplay=true&width=${w}`;
  card.innerHTML=`<iframe src="${src}" width="${w}" height="${Math.round(w*9/16)}" style="border:0;overflow:hidden" scrolling="no" frameborder="0" allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share" allowfullscreen title="فيديو من أعمال أحمد فريد"></iframe>`;
});
