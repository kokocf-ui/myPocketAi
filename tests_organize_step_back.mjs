import assert from 'node:assert/strict';
import fs from 'node:fs';
import app from './index.js';
import {ORGANIZE_STEP_NAV_STYLE,ORGANIZE_STEP_NAV_SCRIPT} from './organize_step_nav_ui.mjs';

// Regression guard (2026-12-01): Personal organisation ("Organizare personală") uses the
// same two-button rule as Maps, Hotels and Education in all 8 modules and their sections:
//  - former "← Acasă" = ✕ on the right of the header, exits to the main screen;
//  - the module's own "← Înapoi" = ‹ on the left, one step back with its original handler
//    (section -> module -> Organisation landing);
//  - Dictation = a round 🎙️ button like the Assistant's, directly under ✕, live status on
//    its left; the old double rows (Back + Dictation) are gone, nothing is stretched.
const html=await (await app.fetch(new Request('https://example.test/'),{})).text();
assert.ok(Buffer.byteLength(html)<8_000_000,'offline HTML stays under 8,000,000 bytes');

const frame=html.indexOf('html body>main.page{flex:1 1 0%!important');
const edu=html.indexOf('html body #view-module.pocket-edu-nav.active:not(#pocket-frame-a):not(#pocket-frame-b){');
const style=html.indexOf('html body #view-module.pocket-org-nav.active:not(#pocket-frame-a):not(#pocket-frame-b){');
assert.ok(frame>0&&edu>frame&&style>edu,'organisation rules come after the fixed-frame and Education rules');
assert.equal(html.split('window.__pocketOrgStepNav=true').length,2,'organisation navigation script injected exactly once');
assert.ok(html.indexOf('window.__pocketOrgStepNav=true')>html.indexOf('window.__pocketEduStepNav=true'),'script runs after the Education one');
new Function(ORGANIZE_STEP_NAV_SCRIPT); // syntax

const css=ORGANIZE_STEP_NAV_STYLE;
const V='html body #view-module.pocket-org-nav.active:not(#pocket-frame-a):not(#pocket-frame-b)';
const rule=selector=>{const i=css.indexOf(selector+'{');assert.ok(i>=0,'missing rule '+selector);return css.slice(i,css.indexOf('}',i));};
assert.match(rule(V),/grid-template-columns:auto minmax\(0,1fr\) auto!important/,'header is [‹][title][✕]');
assert.match(rule(V),/--pocket-org-row-h:clamp\(50px,7dvh,60px\)/,'row height = original Acasă/Înapoi height');
assert.match(rule(V+'.pocket-org-has-mic'),/grid-template-rows:auto auto minmax\(0,1fr\)!important/,'voice line sits between header and content');
const close=rule(V+'>.module-actions-row>.pocket-org-close');
assert.match(close,/grid-column:3!important;grid-row:1!important/,'✕ on the right of the header');
assert.match(close,/height:var\(--pocket-org-row-h\)!important[^}]*font-size:0!important/,'✕ keeps the original height, text hidden');
assert.match(css,/\.pocket-org-close::before\{content:'' \/ ''!important;position:absolute!important;left:50%[^}]*M5\.5 5\.5L18\.5 18\.5/,'Home shows ✕');
const back=rule(V+'>.module-actions-row>.pocket-org-back');
assert.match(back,/grid-column:1!important;grid-row:1!important/,'‹ on the left of the header');
assert.match(back,/height:var\(--pocket-org-row-h\)!important/,'‹ has the same height as ✕');
assert.match(css,/\.pocket-org-back::before\{content:'' \/ ''!important;position:absolute!important;left:50%[^}]*M15\.5 3\.5L8 12/,'Back shows ‹');
assert.match(rule(V+':has(>.module-actions-row>.pocket-org-back)>.module-heading-row'),/grid-column:2\/3!important/,'title between ‹ and ✕');
assert.match(rule(V+'>.module-heading-row'),/grid-column:1\/3!important/,'landing: title left, only ✕ on the right');
// Round microphone under ✕, Assistant style.
const bar=rule(V+'>.module-actions-row>.pocket-org-voice');
assert.match(bar,/grid-row:2!important[^}]*justify-content:flex-end!important/,'voice line under the header, aligned right');
assert.match(bar,/padding:0 7px 0 2px!important/,'44px mic centred under the 58px ✕');
const mic=rule(V+'>.module-actions-row>.pocket-org-voice>.pocket-org-mic');
assert.match(mic,/width:44px!important[^}]*height:44px!important/,'round control size');
assert.match(mic,/border-radius:15px!important/,'Assistant round-control radius');
assert.match(mic,/linear-gradient\(150deg,#17608a,#0b3558 58%,#08243e\)/,'Assistant round-control gradient');
assert.match(css,/\.pocket-org-mic::before\{content:'🎙️'/,'microphone glyph');
assert.match(css,/\.pocket-org-mic:is\(\[aria-pressed="true"\],\.is-listening,\.pocket-org-mic-live\)\{/,'listening state stays visible');
assert.match(css,/\.pocket-org-status:empty::before\{content:attr\(data-pocket-hint\)/,'idle hint = original dictation label');
// Content: framed, one column, no double rows, nothing stretched.
assert.match(rule(V+'>#moduleContent'),/grid-row:2!important[^}]*overflow-y:auto!important/,'content scrolls only inside the frame');
assert.match(rule(V+'.pocket-org-has-mic>#moduleContent'),/grid-row:3!important/,'content below the voice line');
assert.match(css,/:is\(\.organize-voice-controls,\.tasks-toolbar,\.agenda-voice-controls,\.education-toolbar\):not\(:has\(>:not\(\.pocket-org-slot\)\)\)\{display:none!important\}/,'emptied toolbars disappear');
assert.match(rule(V+' #moduleContent>.organize-panel'),/display:flex!important;flex-direction:column!important/,'panels stack in one column');
assert.match(rule(V+' #moduleContent>.tasks-panel>.tasks-tiles'),/flex:0 0 auto!important[^}]*align-content:start!important/,'Sarcini tiles are not stretched');
assert.match(rule(V+' #moduleContent .budget-entry-form>*'),/flex:0 0 auto!important/,'Buget "Sumă" is one line, not a 150px box');

// Script: original nodes and handlers are moved, never cloned or rebound.
const js=ORGANIZE_STEP_NAV_SCRIPT;
for(const s of ['.agenda-microphone','.tasks-dictation','.organize-voice-controls>.primary-btn','.shop-voice-button'])assert.ok(js.includes(s),'microphone handled: '+s);
for(const s of ['.agenda-speech-state','.tasks-voice-status','.organize-voice-status','.shop-voice-status'])assert.ok(js.includes(s),'status handled: '+s);
for(const s of ['.tasks-toolbar','.organize-voice-controls','.shop-navigation','.agenda-voice-controls'])assert.ok(js.includes(s),'back host handled: '+s);
assert.ok(!/cloneNode|\.onclick\s*=|addEventListener\('click'/.test(js),'original buttons keep their own click handlers');
assert.match(js,/view\.classList\.contains\('organize-active'\)\|\|view\.classList\.contains\('organize-choose'\)/,'only in Organisation');
assert.match(js,/if\(!org\)\{\s*moved\.forEach\(putBack\)/,'leaving Organisation restores every moved node');
assert.match(js,/if\(!slot\|\|!slot\.isConnected\)putBack\(node\)/,'re-rendered screens drop stale moved buttons');

// Status code finds the microphone wherever it is placed.
const source=fs.readFileSync(new URL('./index.js',import.meta.url),'utf8');
assert.ok(source.includes("const mic=document.querySelector('.tasks-dictation');"),'Sarcini listening state follows the moved microphone');
assert.ok(!source.includes("document.querySelector('.tasks-toolbar .tasks-dictation')"),'no toolbar-bound microphone lookup');
assert.ok(source.includes("const mic=document.querySelector('.agenda-microphone');"),'Agenda status lookup is document-wide');
assert.ok(source.includes("const mic=document.querySelector('.shop-voice-button');"),'Shopping status lookup is document-wide');
console.log('organize step back OK');
