// Bottom-dock pages (Acasă, Istoric conversații, Comunicare, Setări), 2026-12-01.
// Same two-button rule as every module:
//  - former "← Acasă" becomes a compact ✕ on the RIGHT of the title row (original height,
//    original handler: back to the main screen);
//  - every "← Înapoi" (Cont, Conectare parteneri, Liste partajate, private chat) becomes a
//    compact ‹ on the LEFT (original height, original handler: one step back).
// Acasă: the six cards share the whole work area between the header and the dock (3 × 2).
// Istoric conversații: title + ✕ on one row, the saved list is one frame down to the dock,
//   each row shows the title, the date below it and a compact "Deschide" on the right;
//   "Șterge istoricul" spans the bottom of the frame.
// Comunicare: no explanatory paragraphs (privacy note, lead, positive confirmations); the
//   dashboard is one frame from the title row to the dock and scrolls only inside itself.
// Cont: only the colour of "Salvează modificările" changes (app blue instead of red).

const FRAME = ':not(#pocket-frame-a):not(#pocket-frame-b)';
const P = `html body main.page>`;
const HOME = `${P}#view-home.active${FRAME}`;
const CONV = `${P}#view-conversations.active${FRAME}`;
const COMM = `${P}#view-communication.active:not(.comm-chat-expanded)${FRAME}`;
const COMMX = `html body #view-communication${FRAME}`;
const SET = `${P}#view-settings.active${FRAME}`;
const ACC = `html body #pocketAccountDialog${FRAME}`;

const CLOSE = `flex:0 0 58px!important;width:58px!important;min-width:58px!important;max-width:58px!important;height:var(--pocket-orig-h,48px)!important;min-height:var(--pocket-orig-h,48px)!important;max-height:var(--pocket-orig-h,48px)!important;margin:0!important;padding:0!important;font-size:0!important;line-height:0!important;letter-spacing:0!important;display:inline-grid!important;place-items:center!important;box-sizing:border-box!important;align-self:center!important`;
const BACK = `flex:0 0 50px!important;width:50px!important;min-width:50px!important;max-width:50px!important;height:var(--pocket-orig-h,48px)!important;min-height:var(--pocket-orig-h,48px)!important;max-height:var(--pocket-orig-h,48px)!important;margin:0!important;padding:0!important;font-size:0!important;line-height:0!important;letter-spacing:0!important;display:inline-grid!important;place-items:center!important;box-sizing:border-box!important;align-self:center!important`;
const X_GLYPH = `{content:'✕' / '';font-size:24px;line-height:1;font-weight:900}`;
const BACK_GLYPH = `{content:'‹' / '';font-size:34px;line-height:1;font-weight:700;transform:translateY(-2px)}`;
const APP_BTN = `background:linear-gradient(150deg,#17608a,#0b3558 58%,#08243e)!important;background-color:#0b3558!important;border:1px solid rgba(87,214,246,.7)!important;color:#fff!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.12),0 4px 0 #06192b,0 8px 15px rgba(0,0,0,.35)!important;text-shadow:none!important`;

export const BOTTOM_NAV_STEP_STYLE = `
/* Shared: ✕ (main screen) and ‹ (one step back) keep the original button height. */
html body .pocket-dock-close${FRAME}{${CLOSE}}
html body .pocket-dock-close${FRAME}::before${X_GLYPH}
html body .pocket-dock-back${FRAME}{${BACK}}
html body .pocket-dock-back${FRAME}::before${BACK_GLYPH}

/* Acasă: the six cards fill the whole work area, three equal rows of two. */
${HOME}{display:flex!important;flex-direction:column!important;height:100%!important;max-height:none!important;min-height:0!important;overflow:hidden!important}
${HOME}>*{flex:0 0 auto!important}
${HOME}>.card-grid{flex:1 1 0%!important;min-height:0!important;height:auto!important;max-height:none!important;display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;grid-template-rows:repeat(3,minmax(104px,1fr))!important;grid-auto-rows:minmax(104px,1fr)!important;gap:12px!important;padding:12px 0 2px!important;margin:0!important;align-content:stretch!important;overflow-y:auto!important;overscroll-behavior:contain!important}
${HOME}>.card-grid>.feature-card{height:auto!important;min-height:0!important;max-height:none!important;margin:0!important;align-self:stretch!important;justify-content:center!important}
${HOME}>.card-grid>.feature-card .card-art{flex:0 1 auto!important;min-height:0!important}
html body main.page:has(>#view-home.active){overflow:hidden!important}

/* Istoric conversații: [title ✕]; one frame down to the dock; the clear button inside it. */
${CONV}{display:grid!important;grid-template-columns:minmax(0,1fr) auto!important;grid-template-rows:auto minmax(0,1fr) auto!important;column-gap:10px!important;row-gap:10px!important;height:100%!important;min-height:0!important;max-height:100%!important;overflow:hidden!important;align-items:center!important}
${CONV}>*{grid-column:1/-1!important;margin:0!important;min-width:0!important}
${CONV}>.section-lead{display:none!important}
${CONV}>.section-title{grid-column:1!important;grid-row:1!important;line-height:1.15!important;overflow-wrap:anywhere!important}
${CONV}>.pocket-dock-close{grid-column:2!important;grid-row:1!important}
${CONV}>#historyList{grid-row:2!important;align-self:stretch!important;height:auto!important;min-height:0!important;max-height:none!important;overflow-y:auto!important;overscroll-behavior:contain!important;display:flex!important;flex-direction:column!important;gap:8px!important;padding:10px!important;box-sizing:border-box!important;border:1px solid rgba(110,186,212,.55)!important;border-radius:18px!important;background:linear-gradient(165deg,rgba(16,42,61,.92),rgba(7,23,37,.92))!important}
${CONV}>#historyList>*{flex:0 0 auto!important;margin:0!important}
${CONV}>#historyList>.muted{padding:6px 4px!important}
${CONV}>#historyList>.list-row{display:grid!important;grid-template-columns:minmax(0,1fr) auto!important;align-items:center!important;gap:10px!important;min-height:0!important;padding:9px 10px 9px 12px!important;border-radius:14px!important;box-sizing:border-box!important}
${CONV}>#historyList>.list-row>span{min-width:0!important;display:flex!important;flex-direction:column!important;gap:2px!important;line-height:1.25!important}
${CONV}>#historyList>.list-row .pocket-history-title{font-weight:700!important;overflow:hidden!important;text-overflow:ellipsis!important;white-space:nowrap!important}
${CONV}>#historyList>.list-row .pocket-history-date{font-size:.82em!important;opacity:.78!important;white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important}
${CONV}>#historyList>.list-row>button{width:auto!important;min-width:0!important;min-height:40px!important;height:40px!important;margin:0!important;padding:0 14px!important;border-radius:13px!important;${APP_BTN}}
${CONV}>#clearHistoryBtn{grid-row:3!important;align-self:stretch!important;justify-self:stretch!important;width:100%!important;min-height:44px!important}
html body main.page:has(>#view-conversations.active){overflow:hidden!important}

/* Setări: [Setări  Cont  ✕] on one row. */
${SET}{display:grid!important;grid-template-columns:minmax(0,1fr) auto!important;column-gap:10px!important;row-gap:12px!important;align-items:center!important;align-content:start!important}
${SET}>*{grid-column:1/-1!important;min-width:0!important;margin-top:0!important;margin-bottom:0!important}
${SET}>.pocket-dock-close{grid-column:2!important;grid-row:1!important}
${SET}>.pocket-settings-top{grid-column:1!important;grid-row:1!important;display:flex!important;align-items:center!important;justify-content:space-between!important;gap:10px!important;margin:0!important}
${SET}>.pocket-settings-top>.section-title{margin:0!important;line-height:1.15!important}

/* Cont: ‹ on the left of the title; only the colour of Salvează modificările changes. */
${ACC} .pocket-account-head{display:flex!important;align-items:center!important;justify-content:flex-start!important;gap:10px!important}
${ACC} .pocket-account-head>h2{flex:1 1 auto!important;min-width:0!important;margin:0!important}
${ACC} .pocket-account-head>.pocket-dock-back{order:-1!important}
${ACC} #pocketAccountSave{${APP_BTN}}

/* Comunicare: [Comunicare ⚙ ✕]; one frame from the title row to the dock. */
${COMM}{display:flex!important;flex-direction:column!important;height:100%!important;min-height:0!important;max-height:100%!important;overflow:hidden!important}
${COMM}>*{flex:0 0 auto!important;min-width:0!important}
${COMM}>.comm-top{display:flex!important;align-items:center!important;gap:10px!important;margin:0 0 10px!important}
${COMM}>.comm-top>h2{flex:1 1 auto!important;order:0!important;margin:0!important;text-align:left!important}
${COMM}>.comm-top>#commSettingsToggle{order:1!important;flex:0 0 auto!important}
${COMM}>.comm-top>.pocket-dock-close{order:2!important}
${COMMX} #commLead,${COMMX} #commPrivacyNote,${COMMX} .comm-footnote,${COMMX} #commInlineFeedback[data-good="true"]{display:none!important}
${COMM}>.comm-dashboard{flex:1 1 0%!important;min-height:0!important;height:auto!important;max-height:none!important;overflow-y:auto!important;overscroll-behavior:contain!important;margin:0!important;padding:12px!important;gap:12px!important;box-sizing:border-box!important}
${COMM}>.comm-dashboard>*{flex:0 0 auto!important}
${COMM}>.comm-dashboard>.comm-panel[data-comm-panel="messages"]:not([hidden]){flex:1 1 auto!important;min-height:0!important;display:flex!important;flex-direction:column!important}
${COMM}>.comm-dashboard>.comm-panel[data-comm-panel="messages"] .comm-contact-list{flex:1 1 auto!important;max-height:none!important}
${COMM} .comm-settings-view{gap:12px!important;padding:12px!important}
${COMM} .comm-settings-heading{display:flex!important;align-items:center!important;gap:10px!important}
${COMM} .comm-settings-heading>h3{flex:1 1 auto!important;min-width:0!important;margin:0!important;text-align:left!important}
${COMM} .comm-settings-view button:not(.pocket-dock-back):not(.pocket-nav-return):not(:disabled){${APP_BTN}}
${COMMX} .comm-chat-header>.pocket-dock-back{order:-1!important}
html body main.page:has(>#view-communication.active:not(.comm-chat-expanded)){overflow:hidden!important}
`;

export const BOTTOM_NAV_STEP_SCRIPT = String.raw`
(()=>{
 if(typeof window==='undefined'||typeof document==='undefined'||window.__pocketBottomNavStep)return;
 window.__pocketBottomNavStep=true;
 const want=(b,cls,on)=>{if(b&&b.classList.contains(cls)!==on)b.classList.toggle(cls,on)};
 const label=b=>String(b.getAttribute('aria-label')||b.textContent||'').trim();
 const keepHeight=b=>{
  if(!b||b.style.getPropertyValue('--pocket-orig-h'))return;
  const h=Math.round(b.getBoundingClientRect().height);
  if(h>=34&&h<=80)b.style.setProperty('--pocket-orig-h',h+'px');
 };
 const close=b=>{if(!b)return;keepHeight(b);want(b,'pocket-dock-close',true);if(!b.title)b.title=label(b).replace(/^[←⟵‹«\s]+/,'')};
 const back=b=>{if(!b)return;keepHeight(b);want(b,'pocket-dock-back',true);if(!b.title)b.title=label(b).replace(/^[←⟵‹«\s]+/,'')};
 const isBackLabel=b=>/^(?:←|⟵|‹|«)/.test(String(b.textContent||'').trim());
 function splitHistory(){
  const list=document.getElementById('historyList');
  if(!list)return;
  for(const span of list.querySelectorAll(':scope>.list-row>span:first-child')){
   if(span.querySelector('.pocket-history-title'))continue;
   const text=String(span.textContent||'');
   const cut=text.lastIndexOf(' · ');
   const title=document.createElement('span');title.className='pocket-history-title';
   const date=document.createElement('span');date.className='pocket-history-date';
   title.textContent=cut>0?text.slice(0,cut):text;
   date.textContent=cut>0?text.slice(cut+3):'';
   span.title=text;
   span.replaceChildren(title);
   if(date.textContent)span.append(date);
  }
 }
 function sync(){
  for(const id of ['view-settings','view-conversations','view-communication']){
   const view=document.getElementById(id);
   if(!view||!view.classList.contains('active'))continue;
   close(view.querySelector(':scope>[data-back],:scope>.comm-top>[data-back]'));
  }
  const comm=document.getElementById('view-communication');
  if(comm&&comm.classList.contains('active')){
   for(const b of comm.querySelectorAll('.comm-settings-heading>button,.comm-chat-header>button'))
    if(isBackLabel(b)&&b.offsetParent)back(b);
  }
  const account=document.getElementById('pocketAccountClose');
  if(account&&account.offsetParent)back(account);
  splitHistory();
 }
 let queued=false;
 const run=()=>{queued=false;try{sync()}catch(error){console.warn('dock pages nav',error)}};
 const schedule=()=>{if(!queued){queued=true;requestAnimationFrame(run)}};
 if('MutationObserver' in window)new MutationObserver(schedule).observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['class','hidden','open']});
 window.addEventListener('resize',schedule);
 schedule();
})();
`;
