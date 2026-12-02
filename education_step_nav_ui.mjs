import {NAV_X_GLYPH,NAV_BACK_GLYPH,NAV_GLYPH_HOST} from './nav_glyph_css.mjs';
// Education ("Învățare și educație") navigation, 2026-12-01.
// Same two-button rule as Maps and Hotels:
//  - former "← Acasă" becomes a compact ✕ on the RIGHT and still exits to the main screen;
//  - every step-back control ("← Înapoi", "← Revenire", "Back"…) becomes a compact ‹ on
//    the LEFT and still runs its own original handler (one screen / one window back).
// Buttons keep their original node, handler, text and aria name; only the visual form changes
// (text hidden with font-size:0, glyph drawn by ::before), so translations keep working.
// Page navigation ("← Anterior" paired with "Următor →") is not screen navigation: unchanged.
// Every open Education window (dialog) is confined to the fixed frame between the app
// header and the bottom dock, like the other screens.

const FRAME = ':not(#pocket-frame-a):not(#pocket-frame-b)';
const V = `html body #view-module.pocket-edu-nav.active${FRAME}`;
const D = `html body dialog[open].pocket-edu-dialog${FRAME}`;

export const EDUCATION_STEP_NAV_STYLE = `
/* Education header: [‹ step back] [title] [✕ main screen]; content scrolls inside the frame. */
${V}{display:grid!important;grid-template-columns:auto minmax(0,1fr) auto!important;grid-template-rows:auto minmax(0,1fr)!important;grid-auto-rows:auto!important;column-gap:10px!important;row-gap:8px!important;align-content:stretch!important;align-items:center!important;height:100%!important;max-height:100%!important;min-height:0!important;overflow:hidden!important;padding-bottom:0!important}
${V}>*{grid-column:1/-1!important;min-width:0!important}
${V}>.module-actions-row{display:contents!important}
${V}>.module-heading-row{grid-column:1/3!important;grid-row:1!important;display:flex!important;align-items:center!important;justify-content:flex-start!important;width:auto!important;max-width:none!important;min-height:50px!important;margin:0!important;padding:0!important;align-self:center!important}
${V}:has(>.module-actions-row>.pocket-edu-back)>.module-heading-row{grid-column:2/3!important}
${V}>.module-heading-row>.section-title{margin:0!important;text-align:left!important;font-size:clamp(17px,4.6vw,23px)!important;line-height:1.15!important;overflow-wrap:anywhere!important}
${V}>.module-heading-row>:not(.section-title){flex:0 0 auto!important}
${V}{--pocket-edu-row-h:clamp(50px,7dvh,60px)}
${V}>.module-actions-row>.pocket-edu-back{grid-column:1!important;grid-row:1!important;height:var(--pocket-edu-row-h)!important;min-height:var(--pocket-edu-row-h)!important;max-height:var(--pocket-edu-row-h)!important}
${V}>.module-actions-row>.pocket-edu-close{grid-column:3!important;grid-row:1!important;flex:none!important;width:58px!important;min-width:58px!important;max-width:58px!important;height:var(--pocket-edu-row-h)!important;min-height:var(--pocket-edu-row-h)!important;max-height:var(--pocket-edu-row-h)!important;padding:0!important;margin:0!important;font-size:0!important;line-height:0!important;letter-spacing:0!important;display:inline-flex!important;justify-content:center!important;align-items:center!important;align-self:center!important;justify-self:end!important;white-space:nowrap!important;overflow:hidden!important}
${V}>.module-actions-row>.pocket-edu-close{${NAV_GLYPH_HOST}}
${V}>.module-actions-row>.pocket-edu-close::before{${NAV_X_GLYPH}}
${V}>.module-actions-row>:not(.pocket-edu-back):not(.pocket-edu-close){grid-column:1/-1!important}
${V}>.module-actions-row>#returnToSearchSource{display:none!important}
${V}>#moduleContent{grid-row:2!important;align-self:stretch!important;height:100%!important;min-height:0!important;max-height:100%!important;padding-bottom:0!important;scroll-padding-bottom:0!important;overflow-y:auto!important;overflow-x:hidden!important;overscroll-behavior:contain!important;margin-top:0!important}
${V}>#moduleContent>.education-toolbar.pocket-back-extracted:empty{display:none!important}
/* 2026-12-02: the last frame of every Education screen reaches the dock (no short frames). */
${V}>#moduleContent:not(:has(>.education-grid)){display:flex!important;flex-direction:column!important}
${V}>#moduleContent:not(:has(>.education-grid))>:is(.math-choice-panel,.science-choice-panel,.lit-panel,.hg-panel,.exam-panel,.education-panel,.practical-panel,.computing-panel):last-child{flex-grow:1!important;min-height:0!important;max-height:100%!important}
${V}.learning-choose>#moduleContent>.education-grid{margin-top:0!important}
/* Choices start right under their heading; the panel itself fills the frame. */
${V}>#moduleContent .lit-panel>.lit-options{margin-top:4px!important;margin-bottom:0!important;align-content:start!important}
html body main.page:has(>#view-module.pocket-edu-nav.active){overflow:hidden!important}
/* Step back keeps the height the original button had. */
html body .pocket-step-back.pocket-edu-back${FRAME}{height:var(--pocket-orig-h,50px)!important;min-height:var(--pocket-orig-h,50px)!important;max-height:var(--pocket-orig-h,50px)!important;width:50px!important;min-width:50px!important;max-width:50px!important;flex:0 0 50px!important}
/* Education windows stay inside the fixed frame between the header and the dock. */
${D}{position:fixed!important;inset:auto!important;top:var(--pocket-header-space,84px)!important;bottom:calc(var(--pocket-dock-space,92px) + 6px)!important;left:8px!important;right:8px!important;width:auto!important;max-width:min(800px,calc(100vw - 16px))!important;height:auto!important;min-height:0!important;max-height:none!important;margin:0 auto!important;box-sizing:border-box!important;overflow-x:hidden!important;overflow-y:auto!important;overscroll-behavior:contain!important}
${D}::backdrop{background:rgba(3,12,20,.42)!important}
html body .pocket-edu-dialog-head${FRAME}{display:flex!important;flex-wrap:nowrap!important;align-items:center!important;justify-content:flex-start!important;gap:10px!important}
html body .pocket-edu-dialog-head${FRAME}>:is(h1,h2,h3,h4,strong,.title){flex:1 1 0%!important;min-width:0!important;text-align:left!important;margin:0!important}
html body .pocket-edu-dialog-head${FRAME}>.pocket-edu-back{order:-1!important;margin:0!important}
html body .pocket-edu-dialog-head${FRAME}>.pocket-edu-back~:not(:is(h1,h2,h3,h4,strong,.title)):last-child{margin-left:auto!important}
`;

export const EDUCATION_STEP_NAV_SCRIPT = String.raw`
(()=>{
 if(typeof window==='undefined'||typeof document==='undefined'||window.__pocketEduStepNav)return;
 window.__pocketEduStepNav=true;
 const EDU_DIALOG='.education-theory-dialog,.edu-workspace-dialog,.education-scope-dialog,.foreign-practice-dialog,.foreign-resource-dialog,.hg-map-dialog,.math-figure-dialog,.math-photo-review-dialog,.math-result-dialog,.pocket-select-modal,.long-choice-dialog';
 const slots=new WeakMap(); // moved Back -> placeholder at its original place
 const visible=el=>{if(!el||!el.isConnected)return false;const r=el.getBoundingClientRect();if(!r.width||!r.height)return false;const cs=getComputedStyle(el);return cs.display!=='none'&&cs.visibility!=='hidden'};
 const label=b=>String(b.getAttribute('aria-label')||b.textContent||'').trim();
 const isHome=b=>b.hasAttribute('data-back')||b.classList.contains('module-home-btn');
 // Page navigation (← Anterior … Următor →) is not a step back between screens.
 const isPager=b=>{
  if(/(?:^|[\s-])(?:education-page-step|[\w-]*pager[\w-]*|[\w-]*pagination[\w-]*|foreign-card-navigation)(?:$|\s)/.test(b.className||''))return true;
  const box=b.parentElement;
  if(!box||box.tagName==='DIALOG')return false;
  return [...box.children].some(other=>other!==b&&other.tagName==='BUTTON'&&
   /→\s*$/.test(String(other.textContent||'').trim()));
 };
 const isBack=b=>{
  if(!b||b.tagName!=='BUTTON'||isHome(b)||b.id==='returnToSearchSource')return false;
  if(b.classList.contains('pocket-edu-back'))return true;
  const text=label(b);
  const looks=b.classList.contains('pocket-nav-return')||/^(?:←|⟵|‹|«)/.test(text);
  return looks&&!isPager(b);
 };
 const fold=value=>String(value||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^\p{L}\s]/gu,'').trim();
 const CLOSE=/^(?:inchide|close|fermer|schliessen|schlieen|chiudi|cerrar|fechar|pechar|tanca|zamknij|sluiten|luk|lukk|stang|sulje|zavrit|zavriet|zatvori|zapri|bezar|kapat|закрыть|закрити|затвори|затвары|κλεισιμο|κλεισε)$/u;
 const isClose=b=>Boolean(b&&b.tagName==='BUTTON'&&!isHome(b)&&!b.closest('.bottom-nav')&&CLOSE.test(fold(b.getAttribute('aria-label')||b.textContent)));
 const prep=(b,...classes)=>{
  if(!b.style.getPropertyValue('--pocket-orig-h')){
   const h=Math.round(b.getBoundingClientRect().height);
   if(h>=34&&h<=80)b.style.setProperty('--pocket-orig-h',h+'px');
  }
  for(const c of classes)if(!b.classList.contains(c))b.classList.add(c);
  if(!b.title)b.title=label(b).replace(/^[←⟵‹«\s]+/,'');
  // Windows that style their own buttons inline (with !important) still get the compact ‹.
  if(classes.includes('pocket-step-back')&&/!important/.test(b.getAttribute('style')||'')){
   const h=b.style.getPropertyValue('--pocket-orig-h')||'50px';
   const fix={'font-size':'0','line-height':'0','letter-spacing':'0','padding':'0','width':'50px','min-width':'50px','max-width':'50px','height':h,'min-height':h,'max-height':h,'flex':'0 0 50px'};
   for(const [key,value] of Object.entries(fix)){
    if(b.style.getPropertyValue(key)!==value||b.style.getPropertyPriority(key)!=='important')b.style.setProperty(key,value,'important');
   }
  }
 };
 const restore=b=>{
  const slot=slots.get(b);
  if(slot&&slot.isConnected){slot.replaceWith(b);b.classList.remove('pocket-edu-moved','pocket-step-back','pocket-edu-back')}
  else b.remove();
  slots.delete(b);
 };
 const isEducation=view=>Boolean(view&&view.classList.contains('active')&&
  (view.classList.contains('learning-active')||view.classList.contains('learning-choose')));
 function syncView(){
  const view=document.getElementById('view-module');
  if(!view)return false;
  const edu=isEducation(view);
  if(view.classList.contains('pocket-edu-nav')!==edu)view.classList.toggle('pocket-edu-nav',edu);
  const row=view.querySelector(':scope>.module-actions-row');
  if(!row)return edu;
  if(!edu){
   for(const b of [...row.querySelectorAll(':scope>.pocket-edu-moved')])restore(b);
   return false;
  }
  const home=row.querySelector(':scope>.module-home-btn');
  if(home)prep(home,'pocket-edu-close');
  for(const b of [...row.querySelectorAll(':scope>.pocket-edu-moved')]){
   if(!slots.get(b)||!slots.get(b).isConnected)restore(b);
  }
  const own=[...row.children].filter(b=>isBack(b)&&!b.classList.contains('pocket-edu-moved'));
  if(own.length){
   for(const b of [...row.querySelectorAll(':scope>.pocket-edu-moved')])restore(b);
   own.forEach(b=>prep(b,'pocket-step-back','pocket-edu-back'));
   return true;
  }
  if(row.querySelector(':scope>.pocket-edu-moved'))return true;
  // A Back left at the top of the content (not extracted by older code) joins the header.
  const content=view.querySelector(':scope>#moduleContent');
  if(!content)return true;
  const top=content.getBoundingClientRect().top;
  const candidate=[...content.querySelectorAll('button')].find(b=>isBack(b)&&visible(b)&&
   b.getBoundingClientRect().top-top<110&&!b.closest('dialog'));
  if(candidate){
   const slot=document.createElement('span');slot.hidden=true;slot.className='pocket-edu-back-slot';
   prep(candidate,'pocket-step-back','pocket-edu-back','pocket-edu-moved');
   candidate.replaceWith(slot);slots.set(candidate,slot);row.append(candidate);
  }
  return true;
 }
 // Custom (non-<dialog>) modal windows, e.g. Literature dictionary / quick grammar, use
 // inline !important geometry, so the frame is applied inline as well.
 const frameOverlay=o=>{
  const want={top:'var(--pocket-header-space,84px)',bottom:'var(--pocket-dock-space,92px)'};
  for(const [key,value] of Object.entries(want)){
   if(o.style.getPropertyValue(key)!==value||o.style.getPropertyPriority(key)!=='important')o.style.setProperty(key,value,'important');
  }
  for(const child of o.children){
   if(child.style.getPropertyValue('max-height')!=='100%')child.style.setProperty('max-height','100%','important');
  }
 };
 function syncDialogs(edu){
  const overlays=edu?[...document.querySelectorAll('[role="dialog"][aria-modal="true"]:not(dialog)')].filter(o=>
   getComputedStyle(o).position==='fixed'&&visible(o)&&!o.closest('#view-module,.bottom-nav,.app-header')):[];
  for(const o of overlays){
   if(!o.classList.contains('pocket-edu-overlay'))o.classList.add('pocket-edu-overlay');
   frameOverlay(o);
  }
  for(const d of [...document.querySelectorAll('dialog[open]'),...overlays]){
   if(d.tagName==='DIALOG'){
    if(!edu&&!d.matches(EDU_DIALOG))continue;
    if(!d.classList.contains('pocket-edu-dialog'))d.classList.add('pocket-edu-dialog');
   }
   const box=d.tagName==='DIALOG'?d:(d.firstElementChild||d);
   const top=box.getBoundingClientRect().top;
   const head=[...d.querySelectorAll('button')].filter(b=>visible(b)&&b.getBoundingClientRect().top-top<120);
   // In Education content windows a header "Închide" also returns one step: same ‹.
   const back=head.find(isBack)||(d.matches(EDU_DIALOG)||d.classList.contains('pocket-edu-overlay')?head.find(isClose):null);
   if(!back)continue;
   prep(back,'pocket-step-back','pocket-edu-back');
   const row=back.parentElement;
   if(row&&row!==d&&!row.classList.contains('pocket-edu-dialog-head'))row.classList.add('pocket-edu-dialog-head');
  }
 }
 let queued=false;
 const run=()=>{queued=false;try{syncDialogs(syncView())}catch(error){console.warn('education nav',error)}};
 const schedule=()=>{if(!queued){queued=true;requestAnimationFrame(run)}};
 if('MutationObserver' in window)new MutationObserver(schedule).observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['class','open']});
 window.addEventListener('resize',schedule);
 schedule();
})();
`;
