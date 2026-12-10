import assert from 'node:assert/strict';
import app from './index.js';
import {BOTTOM_NAV_STEP_STYLE,BOTTOM_NAV_STEP_SCRIPT} from './bottom_nav_step_ui.mjs';

// Regression guard (2026-12-01): the four bottom-dock pages follow the two-button rule.
//  - Setări / Istoric conversații / Comunicare: former "← Acasă" = ✕ on the right of the
//    title row, original height and handler (no cloning, no onclick replacement);
//  - Cont, Conectare parteneri, Liste partajate, private chat: "← Înapoi" = ‹ on the left;
//  - Cont: only the colour of "Salvează modificările" changes (app blue, not red);
//  - Comunicare: no explanatory paragraphs, one frame from the title row to the dock;
//  - Conversații is renamed "Istoric conversații" (page title only; the dock keeps "Conversații");
//  - Acasă: the six cards share the whole work area in three equal rows.
const html=await (await app.fetch(new Request('https://example.test/'),{})).text();
assert.ok(Buffer.byteLength(html)<8_000_000,'offline HTML stays under 8,000,000 bytes');
const tools=html.indexOf('html body #view-module.pocket-tools-nav.active:not(#pocket-frame-a):not(#pocket-frame-b){');
const style=html.indexOf('html body .pocket-dock-close:not(#pocket-frame-a):not(#pocket-frame-b){');
assert.ok(tools>0&&style>tools,'dock-page rules come after the tools rules');
assert.ok(style<html.indexOf('</style>',style),'dock-page rules are inside a stylesheet');
assert.equal(html.split('window.__pocketBottomNavStep=true').length,2,'dock-page script injected exactly once');
assert.ok(html.indexOf('window.__pocketBottomNavStep=true')>html.indexOf('window.__pocketToolsStepNav=true'),'script runs after the tools one');
new Function(BOTTOM_NAV_STEP_SCRIPT);

const css=BOTTOM_NAV_STEP_STYLE;
const F=':not(#pocket-frame-a):not(#pocket-frame-b)';
const rule=selector=>{const i=css.indexOf(selector+'{');assert.ok(i>=0,'missing rule '+selector);return css.slice(i,css.indexOf('}',i));};
assert.match(rule('html body .pocket-dock-close'+F),/width:58px!important[^}]*height:var\(--pocket-orig-h,48px\)[^}]*font-size:0!important/,'✕ compact, original height');
assert.match(css,/\.pocket-dock-close:not\(#pocket-frame-a\):not\(#pocket-frame-b\)::before\{content:'' \/ ''!important;position:absolute!important;left:50%[^}]*M5\.5 5\.5L18\.5 18\.5/,'Acasă shows ✕');
assert.match(rule('html body .pocket-dock-back'+F),/width:50px!important[^}]*height:var\(--pocket-orig-h,48px\)[^}]*font-size:0!important/,'‹ compact, original height');
assert.match(css,/\.pocket-dock-back:not\(#pocket-frame-a\):not\(#pocket-frame-b\)::before\{content:'' \/ ''!important;position:absolute!important;left:50%[^}]*M15\.5 3\.5L8 12/,'Înapoi shows ‹');

const HOME='html body main.page>#view-home.active'+F;
assert.match(rule(HOME),/height:100%!important;max-height:none!important/,'home fills the frame');
assert.match(rule(HOME+'>.card-grid'),/flex:1 1 0%[^}]*grid-template-columns:repeat\(2,minmax\(0,1fr\)\)[^}]*grid-template-rows:repeat\(3,minmax\(104px,1fr\)\)/,'six cards: 3 equal rows of 2 over the whole area');

const CONV='html body main.page>#view-conversations.active'+F;
assert.match(rule(CONV),/grid-template-columns:minmax\(0,1fr\) auto[^}]*grid-template-rows:auto minmax\(0,1fr\) auto[^}]*height:100%/,'history: [title ✕] / frame / clear');
assert.match(rule(CONV+'>.pocket-dock-close'),/grid-column:2!important;grid-row:1!important/,'history ✕ on the right of the title');
assert.match(rule(CONV+'>.section-lead'),/display:none/,'no explanatory lead on the history page');
assert.match(rule(CONV+'>#historyList'),/grid-row:2!important[^}]*overflow-y:auto/,'history list is the scrolling frame');
assert.match(rule(CONV+'>#clearHistoryBtn'),/grid-row:3!important[^}]*width:100%/,'clear button spans the bottom');
assert.match(html,/<h2 class="section-title">Istoric conversații<\/h2>/,'page renamed Istoric conversații');
assert.match(html,/historyTitle:'Istoric conversații'/,'Romanian title survives language refresh');
assert.match(html,/querySelector\('h2'\)\.textContent=d\.historyTitle\|\|d\.conversations/,'refresh uses the page title');
assert.match(html,/home:'Acasă',conversations:'Conversații'/,'dock label stays short');

const SET='html body main.page>#view-settings.active'+F;
assert.match(rule(SET+'>.pocket-dock-close'),/grid-column:2!important;grid-row:1!important/,'settings ✕ on the right of the title row');
assert.match(rule(SET+'>.pocket-settings-top'),/grid-column:1!important;grid-row:1!important/,'Setări + Cont share the row');
const ACC='html body #pocketAccountDialog'+F;
assert.match(rule(ACC+' .pocket-account-head>.pocket-dock-back'),/order:-1/,'Cont ‹ on the left');
const save=rule(ACC+' #pocketAccountSave');
assert.match(save,/background:linear-gradient\(150deg,#17608a,#0b3558 58%,#08243e\)!important/,'Salvează modificările uses the app blue');
assert.doesNotMatch(save,/(?:width|height|padding|font-size|margin):/,'only the colour of Salvează modificările changes');

const COMM='html body main.page>#view-communication.active:not(.comm-chat-expanded)'+F;
const COMMX='html body #view-communication'+F;
assert.match(css,new RegExp(COMMX.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+' #commLead,[^{]*#commPrivacyNote,[^{]*\\.comm-footnote,[^{]*#commInlineFeedback\\[data-good="true"\\]\\{display:none!important\\}'),'no explanatory communication text');
assert.match(rule(COMM),/flex-direction:column[^}]*height:100%[^}]*overflow:hidden/,'communication fits the frame');
assert.match(rule(COMM+'>.comm-dashboard'),/flex:1 1 0%[^}]*overflow-y:auto/,'dashboard is one frame to the dock');
assert.match(rule(COMM+'>.comm-top>.pocket-dock-close'),/order:2/,'communication ✕ right, after ⚙');
assert.match(css,/\.comm-chat-header>\.pocket-dock-back\{order:-1/,'chat ‹ on the left');

const js=BOTTOM_NAV_STEP_SCRIPT;
assert.doesNotMatch(js,/cloneNode|\.onclick\s*=|replaceWith\(/,'original handlers are kept');
assert.match(js,/:scope>\[data-back\],:scope>\.comm-top>\[data-back\]/,'only the former Acasă buttons become ✕');
assert.match(js,/getElementById\('pocketAccountClose'\)/,'Cont Înapoi becomes ‹');
assert.match(js,/\.comm-settings-heading>button,\.comm-chat-header>button/,'communication Înapoi buttons become ‹');
assert.match(js,/pocket-history-title[\s\S]*pocket-history-date/,'history rows: title above date');
console.log('bottom nav step ok');
