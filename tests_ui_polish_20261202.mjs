import assert from 'node:assert/strict';
import fs from 'node:fs';
import app from './index.js';
import {NAV_X_GLYPH,NAV_BACK_GLYPH,NAV_GLYPH_HOST} from './nav_glyph_css.mjs';
import {EDUCATION_STEP_NAV_STYLE} from './education_step_nav_ui.mjs';
import {CREATOR_IMAGE_AI_SCRIPT,CREATOR_IMAGE_AI_STYLE} from './creator_image_ai.mjs';

// Phone feedback 2026-12-02 (APK 1.0.166):
//  1. ✕ and ‹ were not centred on their buttons (the font glyph sat in a stretched grid row);
//  2. Education frames (e.g. Limbi străine · Alege limba) stopped ~112px above the dock;
//  3. Creare imagini: "Imagine nouă" / "Modifică fotografie" had different sizes and the
//     unselected "Imagine nouă" lost its 3D button look (flat grey).
const html=await (await app.fetch(new Request('https://example.test/'),{})).text();
assert.ok(Buffer.byteLength(html)<8_000_000,'offline HTML stays under 8,000,000 bytes');

// 1. Geometric signs, absolutely centred, independent of the phone font.
for(const [name,g] of [['✕',NAV_X_GLYPH],['‹',NAV_BACK_GLYPH]]){
 assert.match(g,/^content:'' \/ ''!important;position:absolute!important;left:50%!important;top:50%!important/,name+' is centred on the button');
 const size=Number(g.match(/width:(\d+)px/)[1]);
 assert.match(g,new RegExp(`height:${size}px!important;margin:-${size/2}px 0 0 -${size/2}px!important`),name+' square box centred by margins');
 assert.match(g,/transform:none!important/,name+' has no vertical nudge');
 assert.match(g,/background:currentColor!important;-webkit-mask:url\("data:image\/svg\+xml,/,name+' drawn as an SVG mask in the button colour');
}
assert.equal(NAV_GLYPH_HOST,'position:relative!important');
assert.ok(!/content:'[✕‹]' \/ ''/.test(html),'no font-glyph ✕/‹ left anywhere in the document');
const masks=html.split('M5.5 5.5L18.5 18.5').length-1, backs=html.split('M15.5 3.5L8 12L15.5 20.5').length-1;
assert.ok(masks>=12&&backs>=10,`all ✕ (${masks/2}) and ‹ (${backs/2}) rules use the geometric sign`);
for(const host of ['.pocket-dock-close','.pocket-dock-back','.pocket-step-back','.pocket-edu-close','.pocket-org-back','.pocket-org-close','.pocket-tools-back','.pocket-tools-close','.module-actions-row>.module-home-btn','.assistant-actions>.back-btn']){
 const esc=host.replace(/[.>]/g,m=>'\\'+m);
 assert.ok(new RegExp(esc+'(?::not\\(#pocket-frame-a\\):not\\(#pocket-frame-b\\))?\\{position:relative!important[;}]').test(html),host+' is the positioning box of its sign');
}

// 2. Education frames reach the dock.
const V='html body #view-module.pocket-edu-nav.active:not(#pocket-frame-a):not(#pocket-frame-b)';
const mc=EDUCATION_STEP_NAV_STYLE.slice(EDUCATION_STEP_NAV_STYLE.indexOf(V+'>#moduleContent{'));
assert.match(mc.slice(0,mc.indexOf('}')),/padding-bottom:0!important;scroll-padding-bottom:0!important/,'no legacy 112px dock padding inside Education');
assert.match(EDUCATION_STEP_NAV_STYLE,/>#moduleContent:not\(:has\(>\.education-grid\)\)>:is\(\.math-choice-panel,[^)]*\):last-child\{flex-grow:1!important;min-height:0!important;max-height:100%!important\}/,'the last frame grows to the dock and beats inline max-height calc(100dvh - 345px)');

// 3. Image tabs: same size, same 3D family, only the selected one is crimson.
assert.match(CREATOR_IMAGE_AI_SCRIPT,/button\.classList\.toggle\('primary-btn',on\);button\.classList\.toggle\('extra-work-primary',on\);/);
assert.match(CREATOR_IMAGE_AI_SCRIPT,/button\.classList\.toggle\('secondary-btn',!on\);button\.classList\.toggle\('extra-work-button',!on\);/,'unselected tab keeps the blue 3D button class');
assert.match(CREATOR_IMAGE_AI_STYLE,/#view-module \.eva-photo-tabs>button\{[^}]*height:56px!important;min-height:56px!important;max-height:56px!important/,'both tabs have the same height');
assert.match(CREATOR_IMAGE_AI_STYLE,/#view-module \.eva-photo-tabs>button\{[^}]*font-weight:800!important/,'both tabs use the same weight');
assert.ok(fs.readFileSync('creator_image_ai.mjs','utf8').includes("const newBtn=extraToolsBtn(extraToolsLocale('✨ Imagine nouă','✨ New image'),()=>show(false),true);"));
console.log('UI polish 2026-12-02 checks passed');
