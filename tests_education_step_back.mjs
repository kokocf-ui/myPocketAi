import assert from 'node:assert/strict';
import fs from 'node:fs';
import app from './index.js';
import {EDUCATION_STEP_NAV_STYLE,EDUCATION_STEP_NAV_SCRIPT} from './education_step_nav_ui.mjs';

// Regression guard (2026-12-01): Education ("Învățare și educație") uses the same
// two-button rule as Maps and Hotels, in every screen and every window:
//  - former "← Acasă" = ✕ on the right of the header, exits to the main screen;
//  - "← Înapoi" / "← Revenire" (and a window-header "Închide") = ‹ on the left,
//    one screen / one window back, with its original handler;
//  - page navigation "← Anterior … Următor →" stays as it is;
//  - screens and windows stay inside the fixed frame between header and dock.
const html=await (await app.fetch(new Request('https://example.test/'),{})).text();
assert.ok(Buffer.byteLength(html)<8_000_000,'offline HTML stays under 8,000,000 bytes');

// Injected once, after the fixed-frame rules, so it wins over older education styles.
const frame=html.indexOf('html body>main.page{flex:1 1 0%!important');
const style=html.indexOf('html body #view-module.pocket-edu-nav.active:not(#pocket-frame-a):not(#pocket-frame-b){');
assert.ok(frame>0&&style>frame,'education rules come after the fixed-frame rules');
assert.equal(html.split('window.__pocketEduStepNav=true').length,2,'education navigation script injected exactly once');
assert.ok(html.indexOf('window.__pocketEduStepNav=true')>html.indexOf('function pocketMeasureDock'),'script runs after the frame measurement');
new Function(EDUCATION_STEP_NAV_SCRIPT); // syntax

const css=EDUCATION_STEP_NAV_STYLE;
const V='html body #view-module.pocket-edu-nav.active:not(#pocket-frame-a):not(#pocket-frame-b)';
const rule=selector=>{const i=css.indexOf(selector+'{');assert.ok(i>=0,'missing rule '+selector);return css.slice(i,css.indexOf('}',i));};
assert.match(rule(V),/grid-template-columns:auto minmax\(0,1fr\) auto!important/,'header is [‹][title][✕]');
assert.match(rule(V),/padding-bottom:0!important/,'no legacy dock padding inside the frame');
assert.match(rule(V+'>.module-actions-row>.pocket-edu-close'),/grid-column:3!important[^}]*height:var\(--pocket-edu-row-h\)!important[^}]*font-size:0!important/,'✕ on the right, original row height, text hidden');
assert.match(css,/\.pocket-edu-close::before\{content:'' \/ ''!important;position:absolute!important;left:50%[^}]*M5\.5 5\.5L18\.5 18\.5/,'Home shows ✕');
assert.match(rule(V+'>.module-actions-row>.pocket-edu-back'),/grid-column:1!important[^}]*height:var\(--pocket-edu-row-h\)!important/,'‹ on the left with the same height as ✕');
assert.match(css,/--pocket-edu-row-h:clamp\(50px,7dvh,60px\)/,'row height = original paired Acasă/Înapoi height');
assert.match(rule(V+'>.module-actions-row>#returnToSearchSource'),/display:none!important/,'no stray navigation "Revenire" in Education');
assert.match(rule(V+'>#moduleContent'),/grid-row:2!important[^}]*overflow-y:auto!important/,'content scrolls only inside the frame');
assert.match(rule('html body .pocket-step-back.pocket-edu-back:not(#pocket-frame-a):not(#pocket-frame-b)'),/height:var\(--pocket-orig-h,50px\)!important/,'window ‹ keeps the original button height');
const dialog=rule('html body dialog[open].pocket-edu-dialog:not(#pocket-frame-a):not(#pocket-frame-b)');
assert.match(dialog,/top:var\(--pocket-header-space,84px\)!important/,'windows start under the header');
assert.match(dialog,/bottom:calc\(var\(--pocket-dock-space,92px\) \+ 6px\)!important/,'windows end above the dock');
assert.match(css,/\.pocket-edu-dialog-head[^{]*>\.pocket-edu-back\{order:-1!important/,'window ‹ is on the left of its header');

const js=EDUCATION_STEP_NAV_SCRIPT;
assert.match(js,/learning-active[\s\S]*learning-choose/,'applies to the Education landing and every subject screen');
assert.match(js,/education-page-step/,'page navigation is excluded');
assert.match(js,/\/→\\s\*\$\/\.test/,'a Back paired with "… →" is treated as page navigation');
assert.match(js,/candidate\.replaceWith\(slot\)[\s\S]*row\.append\(candidate\)/,'a Back left in the content joins the header (same node, same handler)');
assert.match(js,/slot\.isConnected/,'a moved Back disappears with its screen');
assert.match(js,/\[role="dialog"\]\[aria-modal="true"\]:not\(dialog\)/,'custom modal windows (Literature dictionary/grammar) are covered');
assert.match(js,/'--pocket-header-space,84px'|var\(--pocket-header-space,84px\)/,'custom windows are framed inline');
assert.match(js,/inchide\|close/,'window-header "Închide" also becomes ‹ in Education windows');
for(const cls of ['education-theory-dialog','edu-workspace-dialog','foreign-practice-dialog','foreign-resource-dialog','math-result-dialog','pocket-select-modal'])
 assert.ok(js.includes('.'+cls),'Education window covered: '+cls);
assert.doesNotMatch(js,/textContent\s*=/,'buttons keep their text (translations keep working)');

// Fereastra de lucru sizes itself inline; without the keyboard it uses the frame.
const work=fs.readFileSync(new URL('./education_lesson_workspace.mjs',import.meta.url),'utf8');
assert.match(work,/const framed=!keyboard&&headerSpace>0/,'workspace window stays between header and dock');
assert.match(work,/framed\?offset\+headerSpace:offset\+8/,'with the keyboard open it still uses the whole visible area');
console.log('education step-back ok');
