import {NAV_X_GLYPH,NAV_BACK_GLYPH,NAV_GLYPH_HOST} from './nav_glyph_css.mjs';
// "Mai multe instrumente" (More tools) navigation and framing, 2026-12-01.
// Same two-button rule as Maps, Hotels, Education and Organisation:
//  - former "← Acasă" becomes a compact ✕ on the RIGHT and still exits to the main screen;
//  - the tool's own "← Înapoi" becomes a compact ‹ on the LEFT and still runs its own handler
//    (tool -> group -> More tools). The landing page has only ✕ (its Back was a second Home).
// Every work screen is one framed panel between the header and the bottom dock: the content
// scrolls inside the frame, the main text box grows/shrinks so the action buttons stay on
// the same phone screen, and the group cards are compact (2 per row) instead of 183px blocks.
// Divertisment windows (Colecția de bancuri, Sudoku, Integrame) stay inside the same frame;
// their header close becomes ‹ on the left (one step back, original handler). With the
// keyboard open they keep their own keyboard-aware geometry.
// The voice-command ⓘ belongs to Organisation only; openModule() clears a stale one.

const FRAME = ':not(#pocket-frame-a):not(#pocket-frame-b)';
const V = `html body #view-module.pocket-tools-nav.active${FRAME}`;
const M = `html body .extra-fun-modal.pocket-tools-framed${FRAME}`;

export const TOOLS_STEP_NAV_STYLE = `
/* More tools header: [‹ step back] [title 💾 🖨] [✕ main screen]; content framed below. */
${V}{--pocket-tools-row-h:clamp(50px,7dvh,60px);display:grid!important;grid-template-columns:auto minmax(0,1fr) auto!important;grid-template-rows:auto minmax(0,1fr)!important;grid-auto-rows:auto!important;column-gap:10px!important;row-gap:8px!important;align-content:stretch!important;align-items:center!important;height:100%!important;max-height:100%!important;min-height:0!important;overflow:hidden!important;padding-bottom:0!important}
${V}>*{grid-column:1/-1!important;min-width:0!important}
/* Documentele mele used the full screen width: same 12px side margins as the other screens. */
${V}.my-documents-active{padding-left:12px!important;padding-right:12px!important;padding-top:6px!important;box-sizing:border-box!important;width:100%!important}
${V}.my-documents-active>.module-heading-row>.section-title{text-align:left!important}
${V}>.module-actions-row{display:contents!important}
${V}>.module-heading-row{grid-column:1/3!important;grid-row:1!important;display:flex!important;align-items:center!important;justify-content:flex-start!important;gap:8px!important;width:auto!important;max-width:none!important;min-height:var(--pocket-tools-row-h)!important;margin:0!important;padding:0!important;align-self:center!important}
${V}:has(>.module-actions-row>.pocket-tools-back)>.module-heading-row{grid-column:2/3!important}
${V}>.module-heading-row>.section-title{flex:1 1 auto!important;min-width:0!important;margin:0!important;text-align:left!important;font-size:clamp(17px,4.6vw,23px)!important;line-height:1.15!important;overflow-wrap:anywhere!important}
${V}>.module-heading-row>:not(.section-title){flex:0 0 auto!important;margin:0!important}
${V}>.module-heading-row>.extra-work-head:empty,${V}>.module-heading-row>.pocket-voice-info{display:none!important}
${V}>.module-actions-row>.pocket-tools-back{grid-column:1!important;grid-row:1!important;order:0!important;flex:0 0 50px!important;width:50px!important;min-width:50px!important;max-width:50px!important;height:var(--pocket-tools-row-h)!important;min-height:var(--pocket-tools-row-h)!important;max-height:var(--pocket-tools-row-h)!important;padding:0!important;margin:0!important;font-size:0!important;line-height:0!important;letter-spacing:0!important;display:inline-flex!important;justify-content:center!important;align-items:center!important;align-self:center!important;justify-self:start!important;white-space:nowrap!important;overflow:hidden!important}
${V}>.module-actions-row>.pocket-tools-back{${NAV_GLYPH_HOST}}
${V}>.module-actions-row>.pocket-tools-back::before{${NAV_BACK_GLYPH}}
${V}>.module-actions-row>.pocket-tools-close{grid-column:3!important;grid-row:1!important;order:0!important;flex:none!important;width:58px!important;min-width:58px!important;max-width:58px!important;height:var(--pocket-tools-row-h)!important;min-height:var(--pocket-tools-row-h)!important;max-height:var(--pocket-tools-row-h)!important;padding:0!important;margin:0!important;font-size:0!important;line-height:0!important;letter-spacing:0!important;display:inline-flex!important;justify-content:center!important;align-items:center!important;align-self:center!important;justify-self:end!important;white-space:nowrap!important;overflow:hidden!important}
${V}>.module-actions-row>.pocket-tools-close{${NAV_GLYPH_HOST}}
${V}>.module-actions-row>.pocket-tools-close::before{${NAV_X_GLYPH}}
${V}>.module-actions-row>:not(.pocket-tools-back):not(.pocket-tools-close){grid-column:1/-1!important}
${V}>.module-actions-row>#returnToSearchSource{display:none!important}
/* The landing page has only ✕ (its Back only repeated Home). */
${V}.extra-tools-v2-main>.module-actions-row>.extra-work-nav-back{display:none!important}
${V}>#moduleContent{grid-row:2!important;align-self:stretch!important;height:100%!important;min-height:0!important;max-height:100%!important;overflow-y:auto!important;overflow-x:hidden!important;overscroll-behavior:contain!important;margin:0!important;padding:0!important;display:flex!important;flex-direction:column!important}
${V}>#moduleContent>*{flex:0 0 auto!important;margin-left:0!important;margin-right:0!important;max-width:none!important}
/* Group cards: compact, two per row, all on one screen. */
${V} #moduleContent>.extra-tools-v2-choices{flex:1 1 auto!important;height:auto!important;max-height:none!important;padding:2px 0 6px!important;margin:0!important;overflow:visible!important;align-items:stretch!important}
${V} .extra-tools-v2-grid:not(:has(>.extra-tools-v2-card)){display:flex!important;flex-direction:column!important;gap:10px!important;width:100%!important;max-width:none!important;margin:0!important;padding:0!important}
${V} .extra-tools-v2-grid:has(>.extra-tools-v2-card){display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:10px!important;width:100%!important;max-width:none!important;margin:0!important;padding:0!important;align-content:start!important}
${V} .extra-tools-v2-grid>.extra-tools-v2-card{width:auto!important;max-width:none!important;height:auto!important;min-height:132px!important;margin:0!important;padding:12px 8px!important;gap:6px!important;display:flex!important;flex-direction:column!important;align-items:center!important;justify-content:center!important;text-align:center!important}
${V} .extra-tools-v2-grid>.extra-tools-v2-card:last-child:nth-child(odd){grid-column:1/-1!important}
${V} .extra-tools-v2-grid>.extra-tools-v2-card .extra-tools-v2-artwork{margin:0!important;line-height:0!important}
${V} .extra-tools-v2-grid>.extra-tools-v2-card .extra-tools-v2-artwork svg{width:58px!important;height:58px!important}
${V} .extra-tools-v2-grid>.extra-tools-v2-card strong{font-size:clamp(14px,3.9vw,17px)!important;line-height:1.2!important;margin:0!important}
${V} .extra-tools-v2-grid>.extra-tools-v2-card small{font-size:clamp(11px,3vw,13px)!important;line-height:1.25!important;margin:0!important}
/* Work screens: one frame from the header to the dock; content scrolls inside it. */
${V} #moduleContent>.extra-tools-workspace-panel{flex:1 1 auto!important;height:100%!important;max-height:100%!important;min-height:0!important;margin:0!important;padding:0!important;box-sizing:border-box!important;display:flex!important;flex-direction:column!important;overflow:hidden!important;border:1px solid rgba(110,186,212,.55)!important;border-radius:18px!important;background:linear-gradient(180deg,rgba(19,50,72,.94),rgba(11,33,50,.94))!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.06),0 6px 16px rgba(0,0,0,.28)!important}
${V} #moduleContent>.extra-tools-workspace-panel>.extra-tools-workarea{flex:1 1 auto!important;min-height:0!important;max-height:none!important;height:auto!important;width:auto!important;margin:0!important;padding:12px!important;box-sizing:border-box!important;overflow-y:auto!important;overflow-x:hidden!important;overscroll-behavior:contain!important;display:flex!important;flex-direction:column!important;gap:10px!important}
${V} .extra-tools-workarea>*{flex:0 0 auto!important;margin-top:0!important;margin-bottom:0!important}
${V} .extra-tools-workarea>.extra-work-label:has(>textarea){flex:1 1 auto!important;min-height:9.5rem!important;display:flex!important;flex-direction:column!important}
${V} .extra-tools-workarea>.extra-work-label>textarea{flex:1 1 0%!important;height:auto!important;min-height:6rem!important;max-height:none!important;resize:none!important}
${V} .extra-tools-workarea>.extra-creator-project-examples{display:flex!important;flex-wrap:wrap!important;gap:8px!important}
${V} .extra-tools-workarea>.extra-creator-project-examples>button{flex:1 1 140px!important;margin:0!important;min-height:42px!important}
${V} .extra-tools-workarea>.extra-work-actions{margin:0!important}
${V} .extra-tools-workarea>.extra-creator-project-examples>button{font-size:clamp(13px,3.6vw,15px)!important;line-height:1.2!important}
/* Image tools: one scroll (the frame), compact spacing between fields. */
${V} .extra-tools-workarea>.eva-photo-panel{overflow:visible!important;max-height:none!important;height:auto!important;flex:0 0 auto!important;gap:10px!important}
${V} .extra-tools-workarea>.eva-photo-panel>*{margin-top:0!important;margin-bottom:0!important;flex:0 0 auto!important}
${V} .extra-tools-workarea>.eva-photo-panel textarea{height:5.5rem!important;min-height:4.5rem!important;flex:0 0 auto!important}
/* Divertisment pages start at the top of the frame (no vertical centring gap). */
${V} #moduleContent>.extra-fun-workspace,${V} #moduleContent .extra-fun-workspace{margin:0 auto!important;padding:0 0 6px!important;width:100%!important}
${V} .extra-fun-workspace>.extra-fun-panel{margin:0!important}
html body main.page:has(>#view-module.pocket-tools-nav.active){overflow:hidden!important}
/* Divertisment windows: inside the frame between the header and the dock. */
${M}{position:fixed!important;top:var(--pocket-header-space,84px)!important;bottom:var(--pocket-dock-space,92px)!important;height:auto!important;max-height:none!important;left:0!important;right:0!important;padding:0 8px 6px!important;box-sizing:border-box!important}
${M}>.extra-fun-dialog{height:100%!important;max-height:100%!important;min-height:0!important;margin:0 auto!important;box-sizing:border-box!important}
${M} .extra-fun-dialog-head{display:flex!important;align-items:center!important;justify-content:flex-start!important;gap:10px!important}
${M} .extra-fun-dialog-head>h2{flex:1 1 auto!important;min-width:0!important;margin:0!important;text-align:left!important}
${M} .extra-fun-dialog-head>.pocket-tools-back{order:-1!important;flex:0 0 50px!important;width:50px!important;min-width:50px!important;max-width:50px!important;height:var(--pocket-orig-h,48px)!important;min-height:var(--pocket-orig-h,48px)!important;max-height:var(--pocket-orig-h,48px)!important;padding:0!important;margin:0!important;font-size:0!important;line-height:0!important;display:inline-flex!important;justify-content:center!important;align-items:center!important;overflow:hidden!important}
${M} .extra-fun-dialog-head>.pocket-tools-back{${NAV_GLYPH_HOST}}
${M} .extra-fun-dialog-head>.pocket-tools-back::before{${NAV_BACK_GLYPH}}
/* 2026-12-02: same burgundy ‹ as every other window (it was teal in Sudoku/Integrame/Bancuri). */
html body .extra-fun-modal${FRAME}:not(#pocket-frame-c) .extra-fun-dialog-head>.pocket-tools-back{background:linear-gradient(145deg,#913653,#63213c)!important;background-color:#782844!important;border:1.5px solid #eab3c1!important;color:#fff!important;border-radius:17px!important;box-shadow:inset 0 2px 0 #ffffff20,0 4px 0 #331323,0 8px 15px #0006!important;text-shadow:none!important}
${M} .extra-fun-sudoku{width:min(100%,340px,max(216px,calc(100dvh - var(--pocket-header-space,84px) - var(--pocket-dock-space,92px) - 290px)))!important}
${M} .extra-fun-generated-grid{width:min(100%,380px,max(290px,calc(100dvh - var(--pocket-header-space,84px) - var(--pocket-dock-space,92px) - 240px)))!important}
`;

export const TOOLS_STEP_NAV_SCRIPT = String.raw`
(()=>{
 if(typeof window==='undefined'||typeof document==='undefined'||window.__pocketToolsStepNav)return;
 window.__pocketToolsStepNav=true;
 const label=b=>String(b.getAttribute('aria-label')||b.textContent||'').trim();
 const isHome=b=>b.hasAttribute('data-back')||b.classList.contains('module-home-btn');
 const isBack=b=>Boolean(b&&b.tagName==='BUTTON'&&!isHome(b)&&b.id!=='returnToSearchSource'&&
  (b.classList.contains('extra-work-nav-back')||b.classList.contains('pocket-docs-back')||b.classList.contains('pocket-inline-back')||/^(?:←|⟵|‹|«)/.test(label(b))));
 const want=(b,cls,on)=>{if(b.classList.contains(cls)!==on)b.classList.toggle(cls,on)};
 const isTools=view=>Boolean(view&&view.classList.contains('active')&&!view.classList.contains('extra-tools-chat')&&
  (view.classList.contains('extra-tools-active')||view.classList.contains('extra-tools-choose')||view.classList.contains('my-documents-active')));
 const keepHeight=b=>{
  if(b.style.getPropertyValue('--pocket-orig-h'))return;
  const h=Math.round(b.getBoundingClientRect().height);
  if(h>=34&&h<=80)b.style.setProperty('--pocket-orig-h',h+'px');
 };
 let fullHeight=0;
 function syncView(){
  const view=document.getElementById('view-module');
  if(!view)return false;
  const tools=isTools(view);
  want(view,'pocket-tools-nav',tools);
  const row=view.querySelector(':scope>.module-actions-row');
  if(!row)return tools;
  const home=row.querySelector(':scope>.module-home-btn');
  if(!tools){
   for(const b of row.querySelectorAll(':scope>.pocket-tools-back,:scope>.pocket-tools-close'))b.classList.remove('pocket-tools-back','pocket-tools-close');
   return false;
  }
  if(home)want(home,'pocket-tools-close',true);
  const backs=[...row.children].filter(isBack);
  const back=backs.find(b=>b.classList.contains('extra-work-nav-back')||b.classList.contains('pocket-docs-back'))||backs[0]||null;
  for(const b of row.querySelectorAll(':scope>.pocket-tools-back'))if(b!==back)b.classList.remove('pocket-tools-back');
  if(back){keepHeight(back);want(back,'pocket-tools-back',true);if(!back.title)back.title=label(back).replace(/^[←⟵‹«\s]+/,'')}
  return tools;
 }
 function syncWindows(tools){
  const viewport=window.visualViewport;
  const height=viewport?.height||window.innerHeight;
  fullHeight=Math.max(fullHeight,window.innerHeight,height);
  const keyboard=height<fullHeight*.75;
  const root=getComputedStyle(document.documentElement);
  const header=parseFloat(root.getPropertyValue('--pocket-header-space'))||0;
  const dock=parseFloat(root.getPropertyValue('--pocket-dock-space'))||0;
  const roomy=height-header-dock>=360;
  for(const modal of document.querySelectorAll('.extra-fun-modal')){
   want(modal,'pocket-tools-framed',Boolean(tools&&!keyboard&&header>0&&roomy));
   const close=modal.querySelector('.extra-fun-dialog-head>.extra-fun-close');
   if(close&&tools){keepHeight(close);want(close,'pocket-tools-back',true)}
  }
 }
 let queued=false;
 const run=()=>{queued=false;try{syncWindows(syncView())}catch(error){console.warn('tools nav',error)}};
 const schedule=()=>{if(!queued){queued=true;requestAnimationFrame(run)}};
 if('MutationObserver' in window)new MutationObserver(schedule).observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['class']});
 window.addEventListener('resize',schedule);
 window.visualViewport?.addEventListener('resize',schedule);
 schedule();
})();
`;
