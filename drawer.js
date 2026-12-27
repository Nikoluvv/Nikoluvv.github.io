(() => {
 const dialog=document.querySelector('#about-drawer');
 if(!dialog)return;
 const openers=[...document.querySelectorAll('[data-about-open]')];
 const closeButton=dialog.querySelector('[data-about-close]');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let lastFocus=null,closing=false,timer=null;
 function open(e){
  if(dialog.open||document.body.classList.contains("video-open"))return;
  lastFocus=e.currentTarget;
  closing=false;
  dialog.showModal();
  document.body.classList.add('drawer-open');
  openers.forEach(b=>b.setAttribute('aria-expanded','true'));
  dialog.scrollTop=0;
  if(reduced.matches)dialog.classList.add('is-open');else requestAnimationFrame(()=>{if(dialog.open&&!closing)dialog.classList.add('is-open')});
  closeButton.focus({preventScroll:true});
 }
 function finish(){
  clearTimeout(timer);
  if(dialog.open)dialog.close();
 }
 function close(){
  if(!dialog.open||closing)return;
  closing=true;
  dialog.classList.remove('is-open');
  if(reduced.matches)finish();else timer=setTimeout(finish,300);
 }
 openers.forEach(b=>b.addEventListener('click',open));
 closeButton.addEventListener('click',close);
 dialog.addEventListener('cancel',e=>{e.preventDefault();close()});
 dialog.addEventListener('click',e=>{
  if(e.target!==dialog)return;
  const r=dialog.getBoundingClientRect();
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)close();
 });
 dialog.addEventListener('keydown',e=>{
  if(e.key!=='Tab')return;
  const items=[...dialog.querySelectorAll('a[href],button:not([disabled]),[tabindex]:not([tabindex="-1"])')].filter(x=>x.getClientRects().length);
  if(!items.length){e.preventDefault();return}
  const first=items[0],last=items[items.length-1],active=document.activeElement;
  if(e.shiftKey&&(active===first||!dialog.contains(active))){e.preventDefault();last.focus()}
  else if(!e.shiftKey&&(active===last||!dialog.contains(active))){e.preventDefault();first.focus()}
 });
 dialog.addEventListener('close',()=>{
  clearTimeout(timer);closing=false;
  dialog.classList.remove('is-open');
  document.body.classList.remove('drawer-open');
  openers.forEach(b=>b.setAttribute('aria-expanded','false'));
  if(lastFocus?.isConnected)lastFocus.focus({preventScroll:true});
 });
})();

