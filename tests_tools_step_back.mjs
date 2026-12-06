import assert from 'node:assert/strict';
import fs from 'node:fs';
import app from './index.js';
import {TOOLS_STEP_NAV_STYLE,TOOLS_STEP_NAV_SCRIPT} from './tools_step_nav_ui.mjs';

// Regression guard (2026-12-01): "Mai multe instrumente" uses the same two-button rule:
//  - former "← Acasă" = ✕ on the right, exits to the main screen; the landing has only ✕;
//  - the tool's own "← Înapoi" = ‹ on the left, one step back with its original handler;
//  - no voice-command ⓘ (it belongs to Organisation and used to stay behind);
//  - work screens are one frame from the header to the dock, compact group cards, and the
//    Divertisment windows (jokes, Sudoku, Integrame) stay inside that frame with ‹.
const html=await (await app.fetch(new Request('https://example.test/'),{})).text();
assert.ok(Buffer.byteLength(html)<8_000_000,'offline HTML stays under 8,000,000 bytes');
const org=html.indexOf('html body #view-module.pocket-org-nav.active:not(#pocket-frame-a):not(#pocket-frame-b){');
const style=html.indexOf('html body #view-module.pocket-tools-nav.active:not(#pocket-frame-a):not(#pocket-frame-b){');
assert.ok(org>0&&style>org,'tools rules come after the Organisation rules');
assert.equal(html.split('window.__pocketToolsStepNav=true').length,2,'tools navigation script injected exactly once');
assert.ok(html.indexOf('window.__pocketToolsStepNav=true')>html.indexOf('window.__pocketOrgStepNav=true'),'script runs after the Organisation one');
new Function(TOOLS_STEP_NAV_SCRIPT);

const css=TOOLS_STEP_NAV_STYLE;
const V='html body #view-module.pocket-tools-nav.active:not(#pocket-frame-a):not(#pocket-frame-b)';
const M='html body .extra-fun-modal.pocket-tools-framed:not(#pocket-frame-a):not(#pocket-frame-b)';
const rule=selector=>{const i=css.indexOf(selector+'{');assert.ok(i>=0,'missing rule '+selector);return css.slice(i,css.indexOf('}',i));};
assert.match(rule(V),/grid-template-columns:auto minmax\(0,1fr\) auto!important/,'header is [‹][title][✕]');
assert.match(rule(V),/--pocket-tools-row-h:clamp\(50px,7dvh,60px\)/,'original Acasă/Înapoi height');
assert.match(rule(V+'>.module-actions-row>.pocket-tools-close'),/grid-column:3!important;grid-row:1!important[^}]*height:var\(--pocket-tools-row-h\)!important[^}]*font-size:0!important/,'✕ right, original height');
assert.match(css,/\.pocket-tools-close::before\{content:'' \/ ''!important;position:absolute!important;left:50%[^}]*M5\.5 5\.5L18\.5 18\.5/,'Home shows ✕');
assert.match(rule(V+'>.module-actions-row>.pocket-tools-back'),/grid-column:1!important;grid-row:1!important[^}]*height:var\(--pocket-tools-row-h\)!important/,'‹ left, same height');
assert.match(css,/\.pocket-tools-back::before\{content:'' \/ ''!important;position:absolute!important;left:50%[^}]*M15\.5 3\.5L8 12/,'Back shows ‹');
assert.match(rule(V+'.extra-tools-v2-main>.module-actions-row>.extra-work-nav-back'),/display:none!important/,'landing: only ✕');
assert.match(css,/>\.module-heading-row>\.pocket-voice-info\{display:none!important\}/,'no voice ⓘ in More tools');
assert.match(rule(V+'>#moduleContent'),/grid-row:2!important[^}]*overflow-y:auto!important/,'content scrolls only inside the frame');
const panel=rule(V+' #moduleContent>.extra-tools-workspace-panel');
assert.match(panel,/height:100%!important[^}]*overflow:hidden!important[^}]*border:1px solid/,'work screen = one frame down to the dock');
assert.match(rule(V+' #moduleContent>.extra-tools-workspace-panel>.extra-tools-workarea'),/overflow-y:auto!important[^}]*display:flex!important;flex-direction:column!important/,'frame content scrolls inside');
assert.match(rule(V+' .extra-tools-workarea>.extra-work-label:has(>textarea)'),/flex:1 1 auto!important;min-height:9\.5rem!important/,'main text box adapts so the actions stay on screen');
assert.match(rule(V+' .extra-tools-v2-grid:has(>.extra-tools-v2-card)'),/grid-template-columns:repeat\(2,minmax\(0,1fr\)\)!important/,'group cards two per row');
assert.match(rule(V+' .extra-tools-v2-grid:not(:has(>.extra-tools-v2-card))'),/flex-direction:column!important/,'Divertisment panels stay one column');
assert.match(rule(V+' .extra-tools-v2-grid>.extra-tools-v2-card .extra-tools-v2-artwork svg'),/width:58px!important;height:58px!important/,'compact card artwork');
assert.match(rule(V+'.my-documents-active'),/padding-left:12px!important;padding-right:12px!important/,'Documentele mele keeps side margins');
const modal=rule(M);
assert.match(modal,/top:var\(--pocket-header-space,84px\)!important;bottom:var\(--pocket-dock-space,92px\)!important/,'windows between header and dock');
assert.match(rule(M+' .extra-fun-dialog-head>.pocket-tools-back'),/order:-1!important[^}]*height:var\(--pocket-orig-h,48px\)!important/,'window close = ‹ on the left, original height');
assert.match(rule(M+' .extra-fun-sudoku'),/calc\(100dvh - var\(--pocket-header-space,84px\) - var\(--pocket-dock-space,92px\) - 290px\)/,'Sudoku fits the frame');

const js=TOOLS_STEP_NAV_SCRIPT;
assert.ok(!/cloneNode|\.onclick\s*=|addEventListener\('click'/.test(js),'original buttons keep their handlers');
assert.match(js,/!view\.classList\.contains\('extra-tools-chat'\)/,'shared chat screens untouched');
assert.match(js,/const keyboard=height<fullHeight\*\.75;/,'keyboard open: windows keep their own geometry');
assert.match(js,/extra-work-nav-back/,'tool Back recognised');
assert.match(js,/pocket-docs-back/,'Documentele mele Back recognised');

const source=fs.readFileSync(new URL('./index.js',import.meta.url),'utf8');
assert.ok(source.includes("function openModule(key){document.querySelectorAll('#view-module .module-heading-row>.pocket-voice-info').forEach(node=>node.remove());"),'stale ⓘ cleared on every module change');
assert.ok(source.includes("'extra-tools-v2','extra-tools-v2-main','my-documents-active'"),'landing marker reset with the screen');
const six=fs.readFileSync(new URL('./extra_tools_six_nav.mjs',import.meta.url),'utf8');
assert.ok(six.includes("root.classList.remove('extra-tools-v2','extra-tools-v2-main');"),'group screens drop the landing marker');
assert.ok(six.includes("$('view-module').classList.add('extra-tools-v2-main');"),'landing marked');
console.log('tools step back OK');
