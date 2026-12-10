import assert from 'node:assert/strict';
import app from './index.js';

// Regression guard (2026-12-01): the header and the bottom dock stay fixed and
// every screen works only inside the frame between them; on the Assistant
// screen "New conversation" is on the left and Home is a compact ✕ on the right.
const response=await app.fetch(new Request('https://example.test/'),{});
const html=await response.text();
const frame=html.lastIndexOf('html body>main.page{flex:1 1 0%!important');
assert.ok(frame>0,'fixed app frame block present');
const tail=html.slice(frame);
assert.ok(tail.indexOf('</style>')>0&&html.indexOf('</body>',frame)>frame,'frame block is the last stylesheet before </body>');
assert.match(tail,/html body>main\.page\{flex:1 1 0%!important;min-height:0!important;overflow-y:auto!important[^}]*margin-bottom:var\(--pocket-dock-space/,'main page scrolls inside the frame and ends at the dock');
assert.match(tail,/html body>main\.page>\.view\.active\{[^}]*min-height:100%!important/,'every active screen fills the frame');
assert.match(tail,/#view-assistant\.active>#sharedChatShell\{flex:1 1 0%!important;height:auto!important;max-height:none!important/,'assistant conversation card fills the frame');
assert.match(tail,/#view-assistant \.assistant-actions\{grid-template-columns:minmax\(0,1fr\) auto!important/,'assistant actions: wide left button, compact right button');
assert.match(tail,/\.assistant-actions>#newChatBtn\{order:0!important;grid-column:1!important\}/,'New conversation is on the left');
assert.match(tail,/\.assistant-actions>\.back-btn\{order:1!important;grid-column:2!important[^}]*font-size:0!important/,'Home button moved right with hidden text');
assert.match(tail,/\.assistant-actions>\.back-btn::before\{content:'' \/ ''!important;position:absolute!important;left:50%[^}]*M5\.5 5\.5L18\.5 18\.5/,'Home button shows ✕');
assert.match(tail,/#view-conversations\.active>#historyList\{flex:1 1 0%!important/,'conversation history list fills the frame');
assert.match(tail,/setProperty\('--pocket-dock-space',value\)/,'dock space is measured at runtime');
assert.match(tail,/new ResizeObserver\(schedule\)\.observe\(dock\)/,'dock size changes are observed');
console.log('app frame layout ok');
