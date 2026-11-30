// 2026-11-29 device feedback: the contact row must lose the burgundy outline,
// get narrower, and show an unread count at its right end. Android message
// notifications must show the SENDER's name (resolved locally on device —
// the FCM payload still carries only opaque IDs).
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import {ORACLE_COMMUNICATION_SCRIPT} from './oracle_communication_ui.mjs';
import {ORACLE_COMMUNICATION_STYLE as COMMUNICATION_LIVE_STYLE} from './oracle_communication_ui.mjs';

new vm.Script(ORACLE_COMMUNICATION_SCRIPT);
new vm.Script(readFileSync('index.js','utf8').length?ORACLE_COMMUNICATION_SCRIPT:'');

// 1. Thread row: standard petrol border (no burgundy ring), narrower padding.
assert.match(COMMUNICATION_LIVE_STYLE,/\.comm-contact-list>button\{[^}]*border:1px solid #42677d/s,'contact rows use the standard petrol border');
assert.match(COMMUNICATION_LIVE_STYLE,/\.comm-contact-list>button\{[^}]*align-self:flex-start[^}]*max-width:78%/s,'contact rows are compact pills, not full-width');
assert.match(COMMUNICATION_LIVE_STYLE,/\.comm-contact-list>button\{[^}]*min-height:0/s,'the 66px tall row override is defeated');
assert.doesNotMatch(COMMUNICATION_LIVE_STYLE,/comm-contact-list>button\{[^}]*#cc8799/,'no burgundy outline on contact rows');
assert.match(COMMUNICATION_LIVE_STYLE,/\.comm-contact-list>button\{[^}]*padding:8px 11px/s,'contact rows are narrower');
assert.match(COMMUNICATION_LIVE_STYLE,/\.comm-contact-list>button\{[^}]*display:flex![^}]*align-items:center/s,'row is a flex line so the badge can sit at the end');
assert.match(COMMUNICATION_LIVE_STYLE,/\.comm-unread-badge\{[^}]*margin-left|\.comm-unread-badge\{[^}]*flex:0 0 auto/s,'unread badge styles exist');
assert.match(COMMUNICATION_LIVE_STYLE,/\.comm-contact-list>button>span:first-child\{[^}]*flex:1/s,'contact name spans the free width so the badge lands on the right');

// 2. Unread tracking: delivery cluster counts unseen incoming per sender;
// opening the chat clears its badge; badges render into the row.
const media=readFileSync('communication_media_ui.mjs','utf8');
assert.match(media,/const threadUnread=new Map\(\),threadSeenIds=new Set\(\);/,'per-thread unread state exists');
assert.match(media,/if\(added\)\{threadUnread\.set\(friend,\(threadUnread\.get\(friend\)\|\|0\)\+added\);badgeDirty=true\}/,'new unseen envelopes increment their sender badge');
assert.match(media,/if\(badgeDirty\)renderContacts\(\);/,'badge changes re-render the thread list');
const main=readFileSync('oracle_communication_ui.mjs','utf8');
assert.match(main,/const pending=threadUnread\.get\(peer\.id\)\|\|0;\s*\\n\s*if\(pending>0\)conversation\.append\(el\('span',pending>99\?'99\+':String\(pending\),'comm-unread-badge'\)\);/,'thread rows render the unread count at the right end');
assert.match(main,/if\(threadUnread\.has\(peer\.id\)\)\{threadUnread\.delete\(peer\.id\);renderContacts\(\)\}/,'opening a conversation clears its badge');

// 3. Notification title uses the locally cached sender name; FCM stays ID-only.
const helper=readFileSync('android/app/src/main/java/ai/mypocket/mobile/CommunicationNotificationHelper.java','utf8');
assert.match(helper,/contactDisplayName\(context,targetId\)/,'notification resolves the sender name on device');
assert.match(helper,/if\(senderName!=null\)title=senderName;/,'message notifications carry the sender name as title');
assert.match(helper,/"message"\.equals\(kind\)/,'only private messages use the sender name (lists/invites keep the app title)');
assert.match(helper,/safe=Character\.isLetterOrDigit\(c\)\|\|" ,\.'-_"\.indexOf\(c\)>=0;/,'sender names are sanitized before display');
const activity=readFileSync('android/app/src/main/java/ai/mypocket/mobile/MainActivity.java','utf8');
assert.match(activity,/addWebMessageListener\(web,"PocketAndroidCommContacts"/,'frontend can cache contact names natively');
assert.match(activity,/payload\.length\(\)>24000/,'contact-name cache transfer is size-bounded');
assert.match(main,/PocketAndroidCommContacts\?\.postMessage/,'frontend sends the contact-name map to the native cache');
const service=readFileSync('android/app/src/main/java/ai/mypocket/mobile/PocketFirebaseMessagingService.java','utf8');
assert.doesNotMatch(service,/senderName|sender_name/,'FCM push still carries no sender names');
const fcm=readFileSync('oracle-communication/fcm-push.mjs','utf8');
assert.match(fcm,/data:\{kind,target,source:'mypocketai_oracle'\}/,'FCM data stays opaque IDs only');

// 4. Combined script still compiles with the new badge flow.
new vm.Script(ORACLE_COMMUNICATION_SCRIPT);
console.log('PASS thread badges (unread count at row end, no burgundy ring) + sender-name notifications resolved on device');
