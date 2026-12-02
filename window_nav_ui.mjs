import {NAV_X_GLYPH,NAV_BACK_GLYPH,NAV_GLYPH_HOST} from './nav_glyph_css.mjs';
// Window navigation (2026-12-02): the same two-button rule for every pop-up window that is
// not already handled by the Education / Tools / Maps-Hotels navigation layers (full answer,
// choice panels, route map, photo review, figures, voice guide, language picker...).
//  - a header control that goes back one step ("Revenire", "Powrót", "Închide", "Zamknij"...)
//    becomes the compact burgundy ‹ on the LEFT;
//  - when the window has its own step-back control as well, its closing control becomes the
//    compact burgundy ✕ on the RIGHT.
// Detection works in every interface language (same word lists as the other layers) and by
// structure. Each button keeps its node, handler and accessible name; only the visual form
// changes (text hidden with font-size:0, glyph drawn by ::before), and the original button
// height is kept (--pocket-orig-h).

const F = ':not(#pocket-frame-a):not(#pocket-frame-b):not(#pocket-frame-c)';
const BURGUNDY = 'background:linear-gradient(145deg,#913653,#63213c)!important;background-color:#782844!important;border:1.5px solid #eab3c1!important;color:#fff!important;border-radius:17px!important;box-shadow:inset 0 2px 0 #ffffff20,0 4px 0 #331323,0 8px 15px #0006!important;text-shadow:none!important';
const BOX = 'flex:0 0 50px!important;width:50px!important;min-width:50px!important;max-width:50px!important;height:var(--pocket-orig-h,50px)!important;min-height:var(--pocket-orig-h,50px)!important;max-height:var(--pocket-orig-h,50px)!important;margin:0!important;padding:0!important;font-size:0!important;line-height:0!important;letter-spacing:0!important;overflow:hidden!important;box-sizing:border-box!important;display:inline-grid!important;place-items:center!important;align-self:center!important';

export const WINDOW_NAV_STYLE = `
html body button.pocket-win-back${F},html body button.pocket-win-x${F}{${BOX};${BURGUNDY};${NAV_GLYPH_HOST}}
html body button.pocket-win-back${F}{order:-1!important;margin-right:auto!important}
html body button.pocket-win-x${F}{order:99!important;margin-left:auto!important}
html body button.pocket-win-back${F}::before{${NAV_BACK_GLYPH}}
html body button.pocket-win-x${F}::before{${NAV_X_GLYPH}}
html body button.pocket-win-back${F}::after,html body button.pocket-win-x${F}::after{content:none!important;display:none!important}
html body button.pocket-win-back${F}:active,html body button.pocket-win-x${F}:active{transform:translateY(3px)!important;box-shadow:inset 0 1px 0 #ffffff1a,0 1px 0 #331323,0 3px 6px #0004!important}
html body button.pocket-win-back${F}:focus-visible,html body button.pocket-win-x${F}:focus-visible{outline:3px solid #ffd6e0!important;outline-offset:2px!important}
html body .pocket-win-head${F}{display:flex!important;flex-direction:row!important;flex-wrap:nowrap!important;align-items:center!important;justify-content:flex-start!important;gap:10px!important}
html body .pocket-win-head${F}>:is(h1,h2,h3,h4,strong,.title){flex:1 1 0!important;min-width:0!important;text-align:left!important;order:0!important}
html body .pocket-win-head${F}>.pocket-win-x{margin-left:0!important}
html body .pocket-win-head${F}>.pocket-win-back{margin-right:0!important}
/* A window whose only header control was a corner button (photo viewer). */
html body .pocket-win-corner${F}{position:absolute!important;top:10px!important;left:10px!important;z-index:5!important}
`;

export const WINDOW_NAV_SCRIPT = String.raw`
(()=>{
 if(typeof window==='undefined'||typeof document==='undefined'||window.__pocketWindowNav)return;
 window.__pocketWindowNav=true;
 const fold=v=>String(v||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^\p{L}\s]/gu,' ').replace(/\s+/g,' ').trim();
 const CLOSE=/^(?:inchide|close|fermer|schliessen|schließen|schlieen|chiudi|cerrar|fechar|pechar|tanca|tancar|zamknij|sluiten|luk|lukk|stang|sulje|zavrit|zavriet|zatvori|zapri|bezar|kapat|aizvert|uzdaryti|sulge|loka|dun|aghlaq|mbyll|itxi|закрыть|закрити|затвори|затвары|закрий|κλεισιμο|κλεισε|փակել|დახურვა)(?: (?:harta|the map|map|la carte|karte|mapa|mappa|kaart|карту|mape|mappa|mapu|harita))?$/u;
 const BACK=/^(?:inapoi|revenire|anterior|back|previous|return|go back|retour|precedent|zuruck|vorherige|indietro|precedente|torna|volver|atras|voltar|terug|vorige|назад|вернуться|предыдущ\p{L}*|powrot|wstecz|poprzedni\p{L}*|wroc|cofnij|vissza|elozo|geri|onceki|повернутися|попередн\p{L}*|обратно|предишн\p{L}*|nazad|natrag|prethodn\p{L}*|nazaj|zpet|predchozi|spat|πισω|επιστροφη|προηγουμεν\p{L}*|tillbaka|foregaende|tilbake|tilbage|forrige|takaisin|edellinen|tagasi|eelmine|atpakal|atgal|siar|lura|kthehu|mbrapa|enrere|tornar|atzera|itzuli|zereck|вярнуцца|հետ|უკან|til baka)$/u;
 const label=b=>String(b.getAttribute('aria-label')||b.textContent||b.title||'').trim();
 const glyph=b=>String(b.textContent||'').trim();
 const isClose=b=>/^(?:×|✕|✖|x)$/i.test(glyph(b))||/^(?:×|✕|✖)\s/.test(glyph(b))||CLOSE.test(fold(label(b)))||CLOSE.test(fold(glyph(b)));
 const isBack=b=>{
  const t=glyph(b);
  if(/^(?:←|⟵|‹|«|❮)/.test(t))return !/→\s*$/.test(t);
  return BACK.test(fold(label(b)))||BACK.test(fold(t));
 };
 const DONE='pocket-win-back,pocket-win-x,pocket-step-back,pocket-edu-back,pocket-edu-close,pocket-tools-back,pocket-tools-close,pocket-dock-back,pocket-dock-close,pocket-org-back,pocket-org-close'.split(',');
 const handled=b=>DONE.some(c=>b.classList.contains(c));
 const visible=el=>{const r=el.getBoundingClientRect();return r.width>0&&r.height>0&&getComputedStyle(el).visibility!=='hidden'};
 const OWNED='#view-module,#moduleQuickLayer,.bottom-nav,.app-header,.extra-fun-modal,.pocket-edu-dialog,.pocket-edu-overlay,.exit-buttons,.avatar-overlay';
 const windows=()=>[...document.querySelectorAll('dialog[open],section.answer-reader,#pocketStandaloneChoices,.route-map-window,[role="dialog"][aria-modal="true"]')]
  .filter(w=>!w.closest(OWNED)&&!w.matches(OWNED)&&visible(w));
 const keepHeight=b=>{
  if(b.style.getPropertyValue('--pocket-orig-h'))return;
  const h=Math.round(b.getBoundingClientRect().height);
  b.style.setProperty('--pocket-orig-h',(h>=34&&h<=64?h:50)+'px');
 };
 const inlineFix=b=>{
  if(!/!important/.test(b.getAttribute('style')||''))return;
  const h=b.style.getPropertyValue('--pocket-orig-h')||'50px';
  const fix={'font-size':'0','line-height':'0','padding':'0','width':'50px','min-width':'50px','max-width':'50px','height':h,'min-height':h,'max-height':h,'flex':'0 0 50px'};
  for(const [k,v] of Object.entries(fix))if(b.style.getPropertyValue(k)!==v||b.style.getPropertyPriority(k)!=='important')b.style.setProperty(k,v,'important');
 };
 const apply=(b,cls,head)=>{
  keepHeight(b);
  const name=label(b).replace(/^[←⟵‹«❮×✕✖\s]+/u,'')||b.title||'';
  // The accessible name stays exactly as the app wrote it (the hidden text or aria-label).
  if(name&&!b.title)b.title=name;
  b.classList.add(cls);inlineFix(b);
  if(head&&head!==b.closest('dialog,section,[role="dialog"]')&&!head.classList.contains('pocket-win-head')){
   const d=getComputedStyle(head).display;
   if(d!=='grid'&&d!=='inline-grid')head.classList.add('pocket-win-head');
  }
  if(!head)b.classList.add('pocket-win-corner');
 };
 function syncWindow(w){
  const top=w.getBoundingClientRect().top;
  const buttons=[...w.querySelectorAll('button')].filter(b=>!b.closest('.bottom-nav')&&visible(b)&&b.getBoundingClientRect().top-top<130);
  const rows=new Map();
  for(const b of buttons){
   const row=b.parentElement;if(!row)continue;
   const hasHeading=Boolean(row.querySelector(':scope>:is(h1,h2,h3,h4,strong,.title)'));
   const isCorner=row===w&&w.firstElementChild===b;
   if(!hasHeading&&!isCorner)continue;
   if(row.querySelectorAll(':scope>button').length>3)continue;
   if(!rows.has(row))rows.set(row,[]);rows.get(row).push(b);
  }
  for(const [row,list] of rows){
   const backs=list.filter(b=>!handled(b)&&isBack(b)),closes=list.filter(b=>!handled(b)&&!backs.includes(b)&&isClose(b));
   const hasBack=list.some(b=>b.classList.contains('pocket-win-back')||b.classList.contains('pocket-step-back'))||backs.length>0;
   const head=row===w?null:row;
   if(backs[0])apply(backs[0],'pocket-win-back',head);
   if(closes[0])apply(closes[0],hasBack?'pocket-win-x':'pocket-win-back',head);
  }
 }
 let queued=false;
 const run=()=>{queued=false;try{windows().forEach(syncWindow)}catch(error){console.warn('window nav',error)}};
 const schedule=()=>{if(!queued){queued=true;requestAnimationFrame(run)}};
 if('MutationObserver' in window)new MutationObserver(schedule).observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['open','class']});
 window.addEventListener('resize',schedule);
 schedule();
})();
`;
