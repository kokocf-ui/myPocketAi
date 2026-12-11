import assert from 'node:assert/strict';
import app from './index.js';

// Regression guard (2026-12-01): in Hoteluri (travel) and Hărți (maps) the
// former "Acasă" is a ✕ on the right of the module header, and every
// "Înapoi / Revenire / Anterior" is a minimalist ‹ on the left that goes back
// exactly one screen (route map → route choice → "Cum dorești să ajungi?" →
// details → results → module landing). Detalii locație keeps only the bottom
// "Înapoi la rezultate".
const html=await (await app.fetch(new Request('https://example.test/'),{})).text();
const fn=(start,end)=>{const i=html.indexOf(start);assert.ok(i>=0,'missing '+start);const j=html.indexOf(end,i+start.length);return html.slice(i,j>i?j:i+6000);};

assert.match(fn('function showView(','\nfunction '),/classList\.toggle\('pocket-xnav'[^)]*\['maps','travel'\]/,'maps & travel use the ✕/‹ module header');
const back=fn('function returnToNavigationSource(){','function showNavigationReturn(){');
assert.match(back,/const options=arguments\[0\]\|\|\{\}/,'returnToNavigationSource accepts step options');
assert.match(back,/toModeChoice/,'step back can stop at mode choice');
assert.match(back,/offerPlaceTravelModes\(source\.details\)/,'place routes step back to "Cum dorești să ajungi?"');
assert.match(back,/source\.choice\?\.kind==='walking'[\s\S]*openModuleLandingAction\(source\.choice\)/,'walking route steps back to its destination field');
const ret=fn('function showNavigationReturn(){','\nfunction enterModuleRouteConversation');
assert.match(ret,/pocket-step-back/,'header return is the ‹ step-back');
assert.match(ret,/returnToNavigationSource\(\{toModeChoice:true\}\)/,'header return goes back one step');
assert.match(html,/class="back-btn pocket-step-back" id="moduleLayerBack"/,'quick-sheet back is the ‹ step-back');
assert.ok(html.includes('route-header-action pocket-step-back'),'route choice / route map back is the ‹ step-back');
assert.match(html,/module-results-back pocket-step-back/,'results back is the ‹ step-back');

const css=html.slice(html.indexOf('html body.pocket-navigation-fullscreen>main.page{'));
assert.match(css,/\.pocket-step-back:not\(#pocket-frame-a\):not\(#pocket-frame-b\)\{[^}]*height:50px!important[^}]*font-size:0!important/,'‹ keeps the original 50px button height, text hidden');
assert.match(css,/\.pocket-step-back:not\(#pocket-frame-a\):not\(#pocket-frame-b\)::before\{content:'' \/ ''!important;position:absolute!important;left:50%[^}]*M15\.5 3\.5L8 12/,'step-back shows ‹');
assert.match(css,/details-mode[^{]*#moduleLayerBack[^{]*\{display:none!important/,'Detalii locație has no top Înapoi');
assert.match(css,/#view-module\.pocket-xnav\.active[^{]*\.module-home-btn\{grid-column:3!important[^}]*height:50px!important/,'✕ sits on the right with the original height');
assert.match(css,/\.module-home-btn::before\{content:'' \/ ''!important;position:absolute!important;left:50%[^}]*M5\.5 5\.5L18\.5 18\.5/,'Home shows ✕');
assert.match(css,/#view-module\.pocket-xnav\.active:is\(\.module-landing,\.route-searching,\.route-results-active\)/,'landing, loading and results stay inside the frame');
console.log('maps/travel step-back ok');
