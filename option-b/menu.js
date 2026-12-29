const menu = document.querySelector('.mast button');
const menus = document.querySelectorAll('header details');
menu.onclick=()=>menu.setAttribute('aria-expanded',menu.getAttribute('aria-expanded')==='false');
document.addEventListener('click',e=>menus.forEach(m=>{if(!m.contains(e.target))m.open=false}));
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'){
 const opened=document.querySelector('header details[open]');
 if(opened){opened.open=false;opened.querySelector('summary').focus()}
 else if(menu.getAttribute('aria-expanded')==='true'){menu.click();menu.focus()}
 }
});

(() => {
  const video = document.querySelector('#campus-loop');
  if (!video) return;
  const toggle = video.parentElement.querySelector('button');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const sync = () => {
    toggle.textContent = video.paused ? '▶' : '❚❚';
    toggle.title = video.paused ? 'Play campus video' : 'Pause campus video';
    toggle.setAttribute('aria-label', toggle.title);
  };
  const play = () => video.play().catch(sync);
  video.muted = true;
  video.addEventListener('play', sync);
  video.addEventListener('pause', sync);
  video.addEventListener('error', () => { video.hidden = toggle.hidden = true; });
  toggle.addEventListener('click', () => video.paused ? play() : video.pause());
  motion.addEventListener('change', () => { if (motion.matches) video.pause(); });
  sync();
  toggle.hidden = Boolean(video.error);
  if (!motion.matches && !video.error) play();
})();
