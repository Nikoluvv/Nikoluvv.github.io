const filters = document.querySelectorAll('.filters button');
const cards = document.querySelectorAll('.project-grid .project');
function selectGroup(group) {
  filters.forEach(button => button.setAttribute('aria-pressed', button.dataset.group === group));
  cards.forEach(card => {
    const category = ['opsagent','industrial-qa-lab','arenaai'].includes(card.id) ? 'ai' : 'tools';
    card.hidden = group !== 'all' && group !== category;
  });
}
filters.forEach(button => button.addEventListener('click', () => selectGroup(button.dataset.group)));
document.querySelectorAll('.orbit a').forEach(link => link.addEventListener('click', () => selectGroup('all')));
window.addEventListener('hashchange', () => {
  const match = [...cards].find(card => '#' + card.id === location.hash);
  if (match?.hidden) { selectGroup('all'); match.scrollIntoView(); }
});

// A shared clock keeps the six links separated as they drift.
const stage = document.querySelector('.orbit');
const signature = stage.querySelector('.core');
let collapsed = false;
const motion = matchMedia('(prefers-reduced-motion: reduce)');
const apps = [...stage.querySelectorAll('a')];
const control = document.createElement('button');
control.type = 'button';
control.className = 'orbit-control';
control.innerHTML = '<svg aria-hidden="true" viewBox="0 0 20 20"><path/></svg>';
stage.append(control);
const tracks = apps.map((link,index) => {
  const tile = document.createElement('span');
  tile.className = 'tile';
  tile.style.setProperty('--tint',['#3649d68c','#af33967d','#db691986','#18233980','#027e797d','#197efa82'][index]);
  tile.append(link.querySelector('img'));
  link.append(tile);
  link.style.left = link.style.top = '50%';
  const frames = Array.from({length:241},(_,step)=>{
    const t = step*Math.PI/120;
    const a = t + (index*60 - 9)*Math.PI/180;
    const x = 197*Math.cos(a) + 10*Math.sin(3*t+index);
    const y = 123*Math.sin(a) + 10*Math.cos(2*t+index*2);
    const depth = 1+.09*Math.sin(a)+.045*Math.cos(3*t+index);
    const tilt = 8*Math.sin(2*t+index*1.7);
    // Translate relative to the 13%-wide square, in a 520 x 360 stage.
    return {transform: 'translate3d('+x/0.676+'%,'+y/0.676+'%,0) perspective(480px) rotateY('+tilt+'deg) rotateX('+6*Math.cos(a)+'deg) rotateZ('+tilt*.6+'deg) scale('+depth+')'};
  });
  return link.animate(frames,{duration:96000,iterations:Infinity,easing:'linear'});
});

let paused=false, inView=true, timer, hiddenApp, previous;
function visibility(link,hide) {
  link.inert=hide;
  link.classList.toggle('away',hide);
}
function exchange() {
  const candidates=apps.filter(link=>link!==hiddenApp && link!==previous && !link.matches(':hover,:focus'));
  const next=candidates[Math.floor(Math.random()*candidates.length)];
  if (hiddenApp) visibility(hiddenApp,false);
  previous=hiddenApp;
  hiddenApp=next;
  visibility(next,true);
  timer=setTimeout(exchange,2600+Math.random()*1900);
}
function updateMotion(){
  const showAll=paused || motion.matches || apps.some(link=>link.matches(':focus-visible'));
  const stopped=collapsed || showAll || !inView || document.hidden;
  if(stopped){
    clearTimeout(timer);
    timer=null;
    if(!collapsed && showAll && hiddenApp){visibility(hiddenApp,false);hiddenApp=null}
  }else if(!timer) timer=setTimeout(exchange,hiddenApp?2800:1200);
  for(const track of tracks) stopped ? track.pause() : track.play();
  const en = document.documentElement.lang === 'en';
  signature.title = en
    ? (collapsed ? 'Show project icons' : 'Hide project icons')
    : (collapsed ? 'Mostra le icone dei progetti' : 'Nascondi le icone dei progetti');
  signature.setAttribute('aria-label',signature.title);
  control.title=document.documentElement.lang==='en'
    ? (paused?'Resume animation':'Pause animation')
    : (paused?'Riprendi animazione':'Pausa animazione');
  control.setAttribute('aria-label',control.title);
  control.querySelector('path').setAttribute('d',paused?'M5 3L17 10 5 17Z':'M5 4h3v12H5zm7 0h3v12h-3z');
}
// Each pen stroke reveals the original silhouette through its own mask.
const mainInk = signature.querySelector('svg');
const headerInk = mainInk.cloneNode(true);
headerInk.querySelectorAll('mask').forEach(mask => {
  const shape = headerInk.querySelector('[mask="url(#'+mask.id+')"]');
  mask.id = 'header-' + mask.id;
  shape.setAttribute('mask','url(#'+mask.id+')');
});
document.querySelector('.brand img').replaceWith(headerInk);
function signatureAnimator(ink) {
  const nibs = [...ink.querySelectorAll('mask path')];
  const timings = [[0,330],[245,380],[505,400],[835,270]];
  let gestures = [];
  function animateSignature(closing, initial=false) {
    gestures.forEach(animation=>animation.cancel());
    gestures=[];
    if (motion.matches) return;
    if (closing) {
      gestures.push(ink.animate([
        {transform:'scale(1)'},
        {transform:'scale(.96) rotate(-2deg)',offset:.42},
        {transform:'scale(1.09) rotate(1deg)',offset:.72},
        {transform:'scale(.99)',offset:.9},
        {transform:'scale(1)'}
      ],{duration:1070,easing:'ease-in-out'}));
      return;
    }
    const delay=initial?0:130;
    nibs.forEach((path,i)=>{
      const [start,duration]=timings[i];
      gestures.push(path.animate([
        {strokeDashoffset:'1.1'}, {strokeDashoffset:'0'}
      ],{delay:delay+start,duration,fill:'backwards',easing:'cubic-bezier(.36,.1,.25,1)'}));
    });
    gestures.push(ink.animate([
      {transform:'scale(.94) rotate(-3deg)'},
      {transform:'scale(1.025) rotate(.5deg)',offset:.76},
      {transform:'scale(1)'}
    ],{duration:delay+1170,easing:'ease-out'}));
  }

  motion.addEventListener('change',()=>gestures.forEach(animation=>animation.cancel()));
  animateSignature(false,true);
  return animateSignature;
}
const animateSignature = signatureAnimator(mainInk);
const animateHeader = signatureAnimator(headerInk);
headerInk.closest('.brand').addEventListener('click', () => animateHeader(false, true));
signature.addEventListener('click',()=>{
  collapsed = !collapsed;
  animateSignature(collapsed);
  signature.setAttribute('aria-expanded',String(!collapsed));
  stage.classList.toggle('collapsed',collapsed);
  control.inert = collapsed;
  if (!collapsed && hiddenApp) {
    visibility(hiddenApp,false);
    hiddenApp=null;
  }
  for(const link of apps) link.inert=collapsed;
  updateMotion();
});
control.addEventListener('click',()=>{paused=!paused;updateMotion()});
stage.addEventListener('focusin',updateMotion);
stage.addEventListener('focusout',()=>queueMicrotask(updateMotion));
new MutationObserver(updateMotion).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
new IntersectionObserver(([entry])=>{inView=entry.isIntersecting;updateMotion()}).observe(stage);
motion.addEventListener('change',updateMotion);
document.addEventListener('visibilitychange',updateMotion);
updateMotion();
