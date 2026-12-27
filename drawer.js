(() => {
 const dialog=document.querySelector('#about-drawer');
 if(!dialog)return;
 const openers=[...document.querySelectorAll('[data-about-open]')];
 const closeButton=dialog.querySelector('[data-about-close]');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let lastFocus=null,closing=false,timer=null,avatarFlight=null;
 const pixelTarget=dialog.querySelector('.drawer-pixel-avatar');
 function cancelAvatarZoom(){
  if(!avatarFlight)return;
  const flight=avatarFlight;avatarFlight=null;
  flight.motion?.cancel();try{flight.proxy?.hidePopover?.()}catch{}
  flight.proxy?.remove();pixelTarget?.classList.remove('drawer-pixel-zoom-target');
 }
 function bloomAvatar(sourceRect){
  cancelAvatarZoom();
  if(reduced.matches||!sourceRect||!pixelTarget||!sourceRect.width||!pixelTarget.animate)return;
  // The dialog slides horizontally. Subtract its current transform to measure the actual final slot.
  const raw=pixelTarget.getBoundingClientRect(),matrix=getComputedStyle(dialog).transform;
  let shiftX=0,shiftY=0;try{if(matrix!=='none'){const d=new DOMMatrixReadOnly(matrix);shiftX=d.m41;shiftY=d.m42}}catch{}
  const to={left:raw.left-shiftX,top:raw.top-shiftY,width:raw.width,height:raw.height};
  const proxy=document.createElement('div');proxy.className='drawer-avatar-flight';proxy.setAttribute('popover','manual');proxy.setAttribute('aria-hidden','true');
  const img=pixelTarget.cloneNode(true);img.className='drawer-avatar-flight-image';proxy.append(img);dialog.append(proxy);
  Object.assign(proxy.style,{left:sourceRect.left+'px',top:sourceRect.top+'px',width:sourceRect.width+'px',height:sourceRect.height+'px'});
  // A non-interactive top-layer copy flies over the backdrop into the real identity slot, not a separate modal or page.
  try{
   if(typeof proxy.showPopover!=='function')throw new Error('Popover unavailable');
   proxy.showPopover();pixelTarget.classList.add('drawer-pixel-zoom-target');
   const dx=to.left+to.width/2-sourceRect.left-sourceRect.width/2,dy=to.top+to.height/2-sourceRect.top-sourceRect.height/2;
   const sx=to.width/sourceRect.width,sy=to.height/sourceRect.height;
   const motion=proxy.animate([{transform:'translate(0px,0px) scale(1)',opacity:1},{transform:'translate('+dx+'px,'+dy+'px) scale('+sx+','+sy+')',opacity:1}],{duration:355,easing:'cubic-bezier(.16,.84,.22,1)',fill:'both'});
   avatarFlight={proxy,motion};motion.onfinish=()=>{if(avatarFlight?.motion===motion){avatarFlight=null;try{proxy.hidePopover()}catch{}proxy.remove();pixelTarget.classList.remove('drawer-pixel-zoom-target')}};
  }catch{
   proxy.remove();pixelTarget.classList.remove('drawer-pixel-zoom-target');
   pixelTarget.animate([{transform:'scale(.68)',opacity:.45},{transform:'none',opacity:1}],{duration:280,easing:'cubic-bezier(.16,.84,.22,1)'});
  }
 }
 function open(e){
  if(dialog.open||document.body.classList.contains("video-open"))return;
  lastFocus=e.currentTarget;const source=lastFocus.querySelector?.('.pm-pixel-avatar'),sourceRect=source?.getBoundingClientRect();
  closing=false;
  dialog.showModal();
  document.body.classList.add('drawer-open');
  openers.forEach(b=>b.setAttribute('aria-expanded','true'));
  dialog.scrollTop=0;bloomAvatar(sourceRect);
  if(reduced.matches)dialog.classList.add('is-open');else requestAnimationFrame(()=>{if(dialog.open&&!closing)dialog.classList.add('is-open')});
  closeButton.focus({preventScroll:true});
 }
 function finish(){
  clearTimeout(timer);
  if(dialog.open)dialog.close();
 }
 function close(){
  if(!dialog.open||closing)return;
  closing=true;cancelAvatarZoom();
  dialog.classList.remove('is-open');
  if(reduced.matches)finish();else timer=setTimeout(finish,300);
 }
 dialog.addEventListener('scroll',()=>{if(dialog.scrollTop>0)cancelAvatarZoom()},{passive:true});window.addEventListener('resize',cancelAvatarZoom,{passive:true});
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
  clearTimeout(timer);closing=false;cancelAvatarZoom();
  dialog.classList.remove('is-open');
  document.body.classList.remove('drawer-open');
  openers.forEach(b=>b.setAttribute('aria-expanded','false'));
  if(lastFocus?.isConnected)lastFocus.focus({preventScroll:true});
 });
})();

