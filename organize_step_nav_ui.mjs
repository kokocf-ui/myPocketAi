import {NAV_X_GLYPH,NAV_BACK_GLYPH,NAV_GLYPH_HOST} from './nav_glyph_css.mjs';
// Personal organisation ("Organizare personală") navigation, 2026-12-01.
// Same two-button rule as Maps, Hotels and Education:
//  - former "← Acasă" becomes a compact ✕ on the RIGHT and still exits to the main screen;
//  - the module's own "← Înapoi" becomes a compact ‹ on the LEFT and still runs its own
//    original handler (sub-section -> module -> Organisation landing).
// Dictation (Agenda "Spune o programare", Sarcini/Mementouri/Notițe/Planificare/Buget/
// Documente "Dictare", Cumpărături "Dictează produse"/"Comenzi vocale") becomes a round 🎙️
// button styled like the Personal Assistant's round controls, placed directly UNDER the ✕.
// The module's live voice status sits on the same line, to the left of the microphone.
// Buttons keep their original node, handler, text, aria state and classes; only the visual
// form changes (text hidden with font-size:0, glyph drawn by ::before), so the existing
// status code (aria-pressed / is-listening / "■ Oprește") keeps working.
// The double rows (Back + Dictation toolbars) disappear and every module panel stacks its
// content in one column, so nothing is stretched (e.g. Sarcini tiles) or overlapped.

const FRAME = ':not(#pocket-frame-a):not(#pocket-frame-b)';
const V = `html body #view-module.pocket-org-nav.active${FRAME}`;

export const ORGANIZE_STEP_NAV_STYLE = `
/* Organisation header: [‹ step back] [title ⓘ] [✕ main screen] / [voice status 🎙️]. */
${V}{--pocket-org-row-h:clamp(50px,7dvh,60px);display:grid!important;grid-template-columns:auto minmax(0,1fr) auto!important;grid-template-rows:auto minmax(0,1fr)!important;grid-auto-rows:auto!important;column-gap:10px!important;row-gap:8px!important;align-content:stretch!important;align-items:center!important;height:100%!important;max-height:100%!important;min-height:0!important;overflow:hidden!important;padding-bottom:0!important}
${V}.pocket-org-has-mic{grid-template-rows:auto auto minmax(0,1fr)!important}
${V}>*{grid-column:1/-1!important;min-width:0!important}
${V}>.module-actions-row{display:contents!important}
${V}>.module-heading-row{grid-column:1/3!important;grid-row:1!important;display:flex!important;align-items:center!important;justify-content:flex-start!important;gap:8px!important;width:auto!important;max-width:none!important;min-height:var(--pocket-org-row-h)!important;margin:0!important;padding:0!important;align-self:center!important}
${V}:has(>.module-actions-row>.pocket-org-back)>.module-heading-row{grid-column:2/3!important}
${V}>.module-heading-row>.section-title{flex:0 1 auto!important;min-width:0!important;margin:0!important;text-align:left!important;font-size:clamp(17px,4.6vw,23px)!important;line-height:1.15!important;overflow-wrap:anywhere!important}
${V}>.module-heading-row>:not(.section-title){flex:0 0 auto!important}
${V}>.module-actions-row>.pocket-org-back{grid-column:1!important;grid-row:1!important;order:0!important;flex:0 0 50px!important;width:50px!important;min-width:50px!important;max-width:50px!important;height:var(--pocket-org-row-h)!important;min-height:var(--pocket-org-row-h)!important;max-height:var(--pocket-org-row-h)!important;padding:0!important;margin:0!important;font-size:0!important;line-height:0!important;letter-spacing:0!important;display:inline-flex!important;justify-content:center!important;align-items:center!important;align-self:center!important;justify-self:start!important;white-space:nowrap!important;overflow:hidden!important}
${V}>.module-actions-row>.pocket-org-back{${NAV_GLYPH_HOST}}
${V}>.module-actions-row>.pocket-org-back::before{${NAV_BACK_GLYPH}}
${V}>.module-actions-row>.pocket-org-close{grid-column:3!important;grid-row:1!important;order:0!important;flex:none!important;width:58px!important;min-width:58px!important;max-width:58px!important;height:var(--pocket-org-row-h)!important;min-height:var(--pocket-org-row-h)!important;max-height:var(--pocket-org-row-h)!important;padding:0!important;margin:0!important;font-size:0!important;line-height:0!important;letter-spacing:0!important;display:inline-flex!important;justify-content:center!important;align-items:center!important;align-self:center!important;justify-self:end!important;white-space:nowrap!important;overflow:hidden!important}
${V}>.module-actions-row>.pocket-org-close{${NAV_GLYPH_HOST}}
${V}>.module-actions-row>.pocket-org-close::before{${NAV_X_GLYPH}}
${V}>.module-actions-row>:not(.pocket-org-back):not(.pocket-org-close):not(.pocket-org-voice){grid-column:1/-1!important}
${V}>.module-actions-row>#returnToSearchSource{display:none!important}
/* Voice line under the header: live status on the left, round 🎙️ centred under ✕. */
${V}>.module-actions-row>.pocket-org-voice{grid-column:1/-1!important;grid-row:2!important;display:flex!important;align-items:center!important;justify-content:flex-end!important;gap:10px!important;min-width:0!important;min-height:44px!important;margin:0!important;padding:0 7px 0 2px!important;box-sizing:border-box!important}
${V}>.module-actions-row>.pocket-org-voice>.pocket-org-status{flex:1 1 auto!important;min-width:0!important;min-height:0!important;margin:0!important;padding:0!important;text-align:right!important;font-size:clamp(12px,3.2vw,14px)!important;line-height:1.25!important;color:#a5e9fa!important;opacity:.9!important;overflow:hidden!important;display:-webkit-box!important;-webkit-line-clamp:2!important;-webkit-box-orient:vertical!important;overflow-wrap:anywhere!important}
${V}>.module-actions-row>.pocket-org-voice>.pocket-org-status:empty::before{content:attr(data-pocket-hint);color:#b9dbe5;opacity:.85}
${V}>.module-actions-row>.pocket-org-voice>.pocket-org-mic{flex:0 0 44px!important;width:44px!important;min-width:44px!important;max-width:44px!important;height:44px!important;min-height:44px!important;max-height:44px!important;margin:0!important;padding:0!important;position:static!important;inset:auto!important;transform:none!important;border-radius:15px!important;border:1px solid rgba(87,214,246,.7)!important;background:linear-gradient(150deg,#17608a,#0b3558 58%,#08243e)!important;color:#eef7ff!important;box-shadow:inset 0 2px 0 rgba(255,255,255,.24),inset 0 -3px 0 rgba(0,0,0,.36),0 3px 0 #020b15,0 6px 10px rgba(0,0,0,.34)!important;font-size:0!important;line-height:0!important;letter-spacing:0!important;display:inline-flex!important;justify-content:center!important;align-items:center!important;white-space:nowrap!important;overflow:hidden!important;text-indent:0!important}
${V}>.module-actions-row>.pocket-org-voice>.pocket-org-mic::before{content:'🎙️';font-size:19px;line-height:1}
${V}>.module-actions-row>.pocket-org-voice>.pocket-org-mic:is([aria-pressed="true"],.is-listening,.pocket-org-mic-live){background:linear-gradient(150deg,#1b8f9c,#126e79 58%,#0b4a57)!important;border-color:#5ff0ff!important;box-shadow:0 0 0 3px rgba(69,232,228,.28),0 0 18px rgba(69,232,228,.55),inset 0 2px 0 rgba(255,255,255,.24)!important}
${V}>.module-actions-row>.pocket-org-voice>.pocket-org-mic.pocket-org-mic-live::before{content:'■';font-size:18px}
${V}>.module-actions-row>.pocket-org-voice>.pocket-org-mic:active{transform:translateY(2px)!important}
/* Content fills the rest of the frame and scrolls inside it. */
${V}>#moduleContent{grid-row:2!important;align-self:stretch!important;height:100%!important;min-height:0!important;max-height:100%!important;overflow-y:auto!important;overflow-x:hidden!important;overscroll-behavior:contain!important;margin-top:0!important;padding-top:0!important}
${V}.pocket-org-has-mic>#moduleContent{grid-row:3!important}
${V}.organize-choose>#moduleContent>.education-grid{margin-top:0!important;align-content:start!important}
/* Old toolbars emptied by the header: no double rows. */
${V} #moduleContent :is(.organize-voice-controls,.tasks-toolbar,.agenda-voice-controls,.education-toolbar):not(:has(>:not(.pocket-org-slot))){display:none!important}
${V} #moduleContent .shop-navigation{display:flex!important;gap:8px!important}
${V} #moduleContent .shop-navigation>.shop-active-toggle{flex:1 1 auto!important;width:auto!important;max-width:none!important}
/* Panels stack in one column: no fixed grid rows left behind by moved controls. */
${V} #moduleContent>.organize-panel{display:flex!important;flex-direction:column!important;gap:clamp(6px,1.1dvh,10px)!important;height:100%!important;min-height:0!important;max-height:100%!important;overflow:hidden!important;margin:0!important}
${V} #moduleContent>.organize-panel>*{flex:0 0 auto!important;min-height:0!important}
${V} #moduleContent>.organize-panel>.adaptive-workspace__scroll{flex:1 1 auto!important;min-height:0!important;overflow-y:auto!important;overflow-x:hidden!important;overscroll-behavior:contain!important}
${V} #moduleContent>.organize-panel>.pocket-org-slot{display:none!important}
/* Sarcini: compact tiles from the top instead of four stretched blocks. */
${V} #moduleContent>.tasks-panel{overflow-y:auto!important}
${V} #moduleContent>.tasks-panel>.tasks-tiles{flex:0 0 auto!important;grid-auto-rows:minmax(112px,auto)!important;align-content:start!important;height:auto!important}
${V} #moduleContent>.tasks-panel>.tasks-tiles>.tasks-tile{height:auto!important;min-height:112px!important;max-height:none!important}
/* One-line fields stay one line: no stretched inputs (e.g. Buget "Sumă" was 150px tall). */
${V} #moduleContent .budget-entry-form>*{flex:0 0 auto!important}
${V} #moduleContent :is(input:not([type="checkbox"]):not([type="radio"]):not([type="range"]),select){max-height:3.6rem!important}
html body main.page:has(>#view-module.pocket-org-nav.active){overflow:hidden!important}
`;

export const ORGANIZE_STEP_NAV_SCRIPT = String.raw`
(()=>{
 if(typeof window==='undefined'||typeof document==='undefined'||window.__pocketOrgStepNav)return;
 window.__pocketOrgStepNav=true;
 const BACK_HOSTS='.tasks-toolbar,.organize-voice-controls,.shop-navigation,.agenda-voice-controls,.education-toolbar';
 const MIC='.agenda-microphone,.tasks-dictation,.organize-voice-controls>.primary-btn,.shop-voice-button';
 const STATUS='.agenda-speech-state,.tasks-voice-status,.organize-voice-status,.shop-voice-status';
 const slots=new WeakMap(); // moved node -> hidden placeholder at its original place
 const visible=el=>{if(!el||!el.isConnected)return false;const r=el.getBoundingClientRect();return Boolean(r.width&&r.height)};
 const label=b=>String(b.getAttribute('aria-label')||b.textContent||'').trim();
 const isHome=b=>b.hasAttribute('data-back')||b.classList.contains('module-home-btn');
 const isBack=b=>Boolean(b&&b.tagName==='BUTTON'&&!isHome(b)&&b.id!=='returnToSearchSource'&&
  (b.classList.contains('pocket-org-back')||/^(?:←|⟵|‹|«)/.test(label(b))));
 const want=(b,cls,on)=>{if(b.classList.contains(cls)!==on)b.classList.toggle(cls,on)};
 const isOrganize=view=>Boolean(view&&view.classList.contains('active')&&
  (view.classList.contains('organize-active')||view.classList.contains('organize-choose')));
 const moveInto=(node,parent)=>{
  if(node.parentElement===parent)return;
  if(!slots.has(node)){
   const slot=document.createElement('span');slot.hidden=true;slot.className='pocket-org-slot';
   node.replaceWith(slot);slots.set(node,slot);
  }
  parent.append(node);
 };
 const putBack=node=>{
  const slot=slots.get(node);slots.delete(node);
  node.classList.remove('pocket-org-back','pocket-org-mic','pocket-org-status','pocket-org-mic-live','pocket-org-moved');
  node.removeAttribute('data-pocket-hint');
  if(slot&&slot.isConnected)slot.replaceWith(node);else node.remove();
 };
 const prepBack=b=>{
  if(!b.style.getPropertyValue('--pocket-orig-h')){
   const h=Math.round(b.getBoundingClientRect().height);
   if(h>=34&&h<=80)b.style.setProperty('--pocket-orig-h',h+'px');
  }
  want(b,'pocket-org-back',true);
  if(!b.title)b.title=label(b).replace(/^[←⟵‹«\s]+/,'');
 };
 function sync(){
  const view=document.getElementById('view-module');
  if(!view)return;
  const org=isOrganize(view);
  want(view,'pocket-org-nav',org);
  const row=view.querySelector(':scope>.module-actions-row');
  if(!row)return;
  let bar=row.querySelector(':scope>.pocket-org-voice');
  const moved=[...row.querySelectorAll(':scope>.pocket-org-moved,:scope>.pocket-org-voice>.pocket-org-moved')];
  if(!org){
   moved.forEach(putBack);
   if(bar)bar.remove();
   for(const b of row.querySelectorAll(':scope>.pocket-org-back,:scope>.pocket-org-close'))b.classList.remove('pocket-org-back','pocket-org-close');
   want(view,'pocket-org-has-mic',false);
   return;
  }
  // Anything moved from a screen that has since been re-rendered goes away with it.
  for(const node of moved){const slot=slots.get(node);if(!slot||!slot.isConnected)putBack(node)}
  const home=row.querySelector(':scope>.module-home-btn');
  if(home)want(home,'pocket-org-close',true);
  const content=view.querySelector(':scope>#moduleContent');
  // Step back: one already in the header (e.g. Agenda), otherwise the module toolbar's own.
  let back=[...row.children].find(b=>b.tagName==='BUTTON'&&isBack(b));
  if(!back&&content){
   back=[...content.querySelectorAll(BACK_HOSTS)].map(host=>[...host.children].find(b=>isBack(b)&&visible(b))).find(Boolean);
   if(back){moveInto(back,row);want(back,'pocket-org-moved',true)}
  }
  for(const b of [...row.children])if(b!==back&&b.classList.contains('pocket-org-back')){
   if(b.classList.contains('pocket-org-moved'))putBack(b);else b.classList.remove('pocket-org-back');
  }
  if(back)prepBack(back);
  // Dictation: round 🎙️ directly under ✕, live status on its left.
  let mic=bar&&bar.querySelector(':scope>.pocket-org-mic');
  if(!mic&&content)mic=[...content.querySelectorAll(MIC)].find(visible)||null;
  if(mic){
   if(!bar){bar=document.createElement('div');bar.className='pocket-org-voice';row.append(bar)}
   const panel=slots.get(mic)?null:mic.closest('.organize-panel');
   let status=bar.querySelector(':scope>.pocket-org-status');
   if(!status&&content)status=(panel||content).querySelector(STATUS);
   if(status){
    if(status.parentElement!==bar){moveInto(status,bar);want(status,'pocket-org-moved',true)}
    want(status,'pocket-org-status',true);
    if(bar.firstElementChild!==status)bar.insertBefore(status,bar.firstElementChild);
   }
   if(mic.parentElement!==bar){moveInto(mic,bar);want(mic,'pocket-org-moved',true)}
   want(mic,'pocket-org-mic',true);
   if(bar.lastElementChild!==mic)bar.append(mic);
   const text=String(mic.textContent||'').trim();
   want(mic,'pocket-org-mic-live',/^■/.test(text));
   const name=text.replace(/^[^\p{L}\p{N}]+/u,'').trim();
   if(name&&mic.getAttribute('aria-label')!==name)mic.setAttribute('aria-label',name);
   if(name&&mic.title!==name)mic.title=name;
   if(status&&status.getAttribute('data-pocket-hint')!==name)status.setAttribute('data-pocket-hint',name);
  }else if(bar){
   [...bar.children].forEach(putBack);bar.remove();
  }
  want(view,'pocket-org-has-mic',Boolean(mic));
 }
 let queued=false;
 const run=()=>{queued=false;try{sync()}catch(error){console.warn('organize nav',error)}};
 const schedule=()=>{if(!queued){queued=true;requestAnimationFrame(run)}};
 if('MutationObserver' in window)new MutationObserver(schedule).observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['class']});
 window.addEventListener('resize',schedule);
 schedule();
})();
`;
