const menu=document.querySelector('.menu'),nav=document.querySelector('.links');
menu.addEventListener('click',()=>{let open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.textContent=open?'Close':'Menu'});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.textContent='Menu';menu.focus()}});
document.querySelectorAll('[data-year]').forEach(n=>n.textContent=new Date().getFullYear());

// Gentle reveal for content below the fold (skipped when reduced motion is preferred)
if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
  document.documentElement.classList.add('js');
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});
  document.querySelectorAll('main section:not(:first-child) .wrap > *:not(.rows), .rows article').forEach((el,i)=>{
    if(el.getBoundingClientRect().top>innerHeight){el.classList.add('reveal');if(el.matches('.rows article'))el.style.transitionDelay=(Array.from(el.parentNode.children).indexOf(el)*90)+'ms';io.observe(el)}
  });
}

// Live timecode on the home hero frame
const tc=document.querySelector('.frame .tc');
if(tc){const t0=performance.now(),p=n=>String(n).padStart(2,'0');const tick=()=>{const s=(performance.now()-t0)/1000;tc.textContent=`${p(Math.floor(s/3600))}:${p(Math.floor(s/60)%60)}:${p(Math.floor(s)%60)}:${p(Math.floor(s*30)%30)}`;requestAnimationFrame(tick)};tick()}

// PMG logo animation in the hero viewfinder: plays once when it is on screen and holds on the full logo. A click plays it
// again, or for the first time for visitors whose device asks for less motion (they start with the still logo).
const frame=document.querySelector('.frame');
if(frame){
  const v=frame.querySelector('video'),still=()=>frame.classList.remove('play'),play=()=>v.play().catch(still);
  v.addEventListener('error',still);
  if(frame.matches('.play')){
    // On a phone the viewfinder starts below the buttons: wait until it is on screen.
    if('IntersectionObserver' in window){const see=new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting)){see.disconnect();play()}},{threshold:.6});see.observe(frame)}else play();
  }
  frame.addEventListener('click',()=>{if(v.ended||!frame.matches('.play')){frame.classList.add('play');v.currentTime=0;play()}});
}
