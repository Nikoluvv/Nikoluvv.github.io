(() => {
 const root=document.documentElement;
 const media=matchMedia('(prefers-color-scheme: dark)');
 const read=k=>{try{return localStorage.getItem(k)}catch{return null}};
 const write=(k,v)=>{try{localStorage.setItem(k,v)}catch{}};
 const qp=new URLSearchParams(location.search);
 const valid=(v,set)=>set.includes(v)?v:null;
 let lang=valid(qp.get('lang'),['it','en'])||valid(read('nc-portfolio-language'),['it','en'])||'it';
 let preferred=valid(qp.get('theme'),['light','dark'])||valid(read('nc-portfolio-theme'),['light','dark']);
 let theme=preferred||(media.matches?'dark':'light');
 root.lang=lang;root.dataset.theme=theme;
 function onReady(){
 const text=[...document.querySelectorAll('[data-en]')].map(e=>[e,e.textContent,e.dataset.en]);
 const alts=[...document.querySelectorAll('[data-alt-en], [data-alt]')].map(e=>[e,e.alt,e.dataset.altEn??e.dataset.alt]);
 const labels=[...document.querySelectorAll('[data-label-en], [data-label]')].map(e=>[e,e.getAttribute('aria-label'),e.dataset.labelEn??e.dataset.label]);
 const themeBtn=document.querySelector('#theme'), langBtn=document.querySelector('#lang');
 const routePattern=/^(index|arenaai|devpulse|senseport|duello|opsagent|supportpilot|industrial-qa-lab)\.html(?:\?[^#]*)?(?:#.*)?$/i;
 const routes=[...document.querySelectorAll('a[href]')].flatMap(a=>{
   const href=a.getAttribute('href');
   if (!routePattern.test(href)) return [];
   const route=href.split(/[?#]/)[0], hash=href.includes('#')?'#'+href.split('#')[1]:'';
   return [[a,route,hash]];
 });
 function apply(rememberURL=false, translate=true){
  const en=lang==='en',dark=theme==='dark';
  root.lang=lang;root.dataset.theme=theme;
  if(translate) text.forEach(([e,it,eng])=>e.textContent=en?eng:it);
  if(translate) alts.forEach(([e,it,eng])=>e.alt=en?eng:it);
  if(translate) labels.forEach(([e,it,eng])=>e.setAttribute('aria-label',en?eng:it));
  langBtn.textContent=en?'IT':'EN';langBtn.lang=en?'it':'en';langBtn.setAttribute('aria-label',en?'Passa in italiano':'Switch to English');
  themeBtn.setAttribute('aria-pressed',String(dark));
  const msg=en?(dark?'Switch to light mode':'Switch to dark mode'):(dark?'Attiva modalità chiara':'Attiva modalità scura');
  themeBtn.setAttribute('aria-label',msg);themeBtn.title=msg;
  document.querySelector('meta[name=theme-color]')?.setAttribute('content',dark?'#000000':'#ffffff');
  routes.forEach(([a,r,h])=>a.href=r+'?lang='+lang+(preferred?'&theme='+theme:'')+h);
  if(rememberURL)try{const u=new URL(location.href);u.searchParams.set('lang',lang);if(preferred)u.searchParams.set('theme',theme);else u.searchParams.delete('theme');history.replaceState(null,'',u.href)}catch{}
 }
 langBtn.addEventListener('click',()=>{lang=lang==='it'?'en':'it';write('nc-portfolio-language',lang);apply(true)});
 const reduced = matchMedia('(prefers-reduced-motion: reduce)');
 let activeTransition, fallbackTimer, pendingToggle = false;
 function changeTheme(){
  theme = theme === 'dark' ? 'light' : 'dark';
  preferred = theme;
  write('nc-portfolio-theme', theme);
  apply(true, false);
 }
 themeBtn.addEventListener('click', () => {
  if (activeTransition) {
   pendingToggle = !pendingToggle;
   activeTransition.skipTransition();
   return;
  }
  if (reduced.matches || document.hidden) return changeTheme();
  if (!document.startViewTransition) {
   root.classList.add('theme-fade');
   changeTheme();
   clearTimeout(fallbackTimer);
   fallbackTimer = setTimeout(() => root.classList.remove('theme-fade'), 400);
   return;
  }
  const rect = themeBtn.getBoundingClientRect();
  const x = rect.left + rect.width / 2;
  const y = rect.top + rect.height / 2;
  const radius = Math.hypot(Math.max(x, innerWidth-x), Math.max(y, innerHeight-y));
  root.style.setProperty('--reveal-origin', x+'px '+y+'px');
  root.style.setProperty('--reveal-size', Math.ceil(radius)+'px');
  root.classList.add('theme-reveal');
  const transition = document.startViewTransition(changeTheme);
  activeTransition = transition;
  transition.finished.finally(() => {
   if (activeTransition !== transition) return;
   activeTransition = null;
   root.classList.remove('theme-reveal');
   root.style.removeProperty('--reveal-origin');
   root.style.removeProperty('--reveal-size');
   if (pendingToggle) {
    pendingToggle = false;
    changeTheme();
   }
  });
 });
 const systemChange=()=>{if(!preferred){theme=media.matches?'dark':'light';apply(false)}};
 media.addEventListener?.('change',systemChange);
 if(valid(qp.get('theme'),['dark','light']))write('nc-portfolio-theme',preferred);
 if(valid(qp.get('lang'),['it','en']))write('nc-portfolio-language',lang);
 apply(false);
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',onReady,{once:true});else onReady();
})();
