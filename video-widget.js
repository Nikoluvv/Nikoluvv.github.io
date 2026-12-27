(() => {
 const widget=document.querySelector('#video-widget'),video=document.querySelector('#duello-widget-video');
 if(!widget||!video)return;
 const slot=widget.parentElement,overlay=document.querySelector('#video-backdrop'),expand=document.querySelector('#video-expand'),openButton=document.querySelector('#video-open-button'),closeButton=document.querySelector('#video-close'),toolbar=widget.querySelector('.video-window-toolbar'),sound=document.querySelector('#video-sound'),soundLabel=document.querySelector('#video-sound-label');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const triggers=[expand,openButton];let active=false,closing=false,lastFocus=null,timer=null,background=[];
 video.controls=false;video.muted=true;triggers.forEach(b=>b.hidden=false);
 if(!reduced.matches){video.autoplay=true;video.play().catch(()=>{});}
 function updateSound(){const en=document.documentElement.lang==='en';sound.setAttribute('aria-pressed',String(!video.muted));soundLabel.textContent=video.muted?(en?'Enable audio':'Attiva audio'):(en?'Mute audio':'Disattiva audio')}
 video.addEventListener('volumechange',updateSound);
 function backgroundInert(on){
  if(on){background=[];let node=widget;while(node&&node!==document.body){const parent=node.parentElement;if(!parent)break;for(const sib of parent.children){if(sib===node||sib===overlay||sib===document.querySelector('#about-drawer')||['SCRIPT','STYLE','LINK'].includes(sib.tagName))continue;background.push([sib,sib.inert]);sib.inert=true}node=parent}}
  else {background.forEach(([e,v])=>e.inert=v);background=[]}
 }
 function open(e){
  if(active||closing||document.querySelector('#about-drawer')?.open)return;
  lastFocus=e.currentTarget; active=true;slot.style.minHeight=widget.getBoundingClientRect().height+'px';
  widget.classList.add('is-expanded');widget.setAttribute('role','dialog');widget.setAttribute('aria-modal','true');
  toolbar.hidden=false;closeButton.hidden=false;sound.hidden=false;triggers.forEach(b=>{b.hidden=true;b.setAttribute('aria-expanded','true')});
  video.controls=true;updateSound();
  overlay.hidden=false;document.body.classList.add('video-open');backgroundInert(true);
  if(reduced.matches)overlay.classList.add('is-open');else requestAnimationFrame(()=>{if(active&&!closing)overlay.classList.add('is-open')});
  closeButton.focus({preventScroll:true});
 }
 function finish(){
  clearTimeout(timer);
  widget.classList.remove('is-expanded','is-closing');widget.removeAttribute('role');widget.removeAttribute('aria-modal');slot.style.minHeight='';
  toolbar.hidden=true;sound.hidden=true;triggers.forEach(b=>{b.hidden=false;b.setAttribute('aria-expanded','false')});
  video.controls=false;video.muted=true;updateSound();overlay.hidden=true;overlay.classList.remove('is-open');
  active=false;closing=false;document.body.classList.remove('video-open');backgroundInert(false);
  if(lastFocus?.isConnected)lastFocus.focus({preventScroll:true});
 }
 function close(){if(!active||closing)return;closing=true;video.muted=true;overlay.classList.remove('is-open');if(reduced.matches)finish();else{widget.classList.add('is-closing');timer=setTimeout(finish,190)}}
 triggers.forEach(b=>b.addEventListener('click',open));closeButton.addEventListener('click',close);overlay.addEventListener('click',close);sound.addEventListener('click',()=>{if(active&&!closing){video.muted=!video.muted;updateSound()}});
 document.addEventListener('keydown',e=>{if(!active)return;if(e.key==='Escape'){e.preventDefault();e.stopPropagation();close();return}if(e.key!=='Tab')return;const items=[...widget.querySelectorAll('button:not([hidden]),video[controls],a[href]')].filter(e=>e.getClientRects().length&&e.tabIndex>=0);if(!items.length){e.preventDefault();return}const first=items[0],last=items[items.length-1],cur=document.activeElement;if(e.shiftKey&&(cur===first||!widget.contains(cur))){e.preventDefault();last.focus()}else if(!e.shiftKey&&(cur===last||!widget.contains(cur))){e.preventDefault();first.focus()}});
 document.addEventListener('focusin',e=>{if(active&&!closing&&!widget.contains(e.target))closeButton.focus({preventScroll:true})});
})();

