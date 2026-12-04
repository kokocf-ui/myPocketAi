import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFileSync} from 'node:fs';
import frontend from './index.js';

const html=await(await frontend.fetch(new Request('https://first-install-consent.test/'))).text();
const boot=html.match(/<script>([\s\S]*?)<\/script>/)?.[1];
assert.ok(boot,'Frontend boot source');
new vm.Script(boot,{filename:'first-install-consent.js'});
const launcher=readFileSync('android/app/src/main/java/ai/mypocket/mobile/AvatarLaunchActivity.java','utf8');
const main=readFileSync('android/app/src/main/java/ai/mypocket/mobile/MainActivity.java','utf8');
const mist=readFileSync('android/app/src/main/assets/avatar-enter.js','utf8');
const lit=readFileSync('literature_task_ui.mjs','utf8');

assert.match(launcher,/first_setup_complete_v1/,'Information screen is shown only on fresh installations');
assert.match(launcher,/info\.lastUpdateTime>info\.firstInstallTime/,'Existing installations skip first-launch information');
assert.match(launcher,/showFirstInstallationPanel\(\)/,'One native informational onboarding screen');
assert.match(launcher,/onboardingString\(/,'First-launch information is localized');
assert.match(launcher,/Mai departe/,'Localized Next button is available');
assert.match(launcher,/beginSystemPermissions\(\);/,'Next proceeds to Android location permission');
assert.match(launcher,/ONBOARDING_NOTIFICATIONS_REQUEST/,'Dedicated notification permission request is chained');
assert.match(launcher,/requestPermissions\(new String\[\]\{Manifest\.permission\.POST_NOTIFICATIONS\}/,'Android asks for notifications at setup on Android 13+');
assert.match(launcher,/if\(requestCode==ONBOARDING_PERMISSIONS_REQUEST\)requestNotificationPermission\(\)/,'Notification follows location callback');
assert.match(launcher,/else if\(requestCode==ONBOARDING_NOTIFICATIONS_REQUEST\)requestMicrophonePermission\(\)/,'Microphone follows notifications');
assert.match(launcher,/else if\(requestCode==ONBOARDING_MICROPHONE_REQUEST\)startAvatarEntrance\(\)/,'Avatar starts after microphone response');
assert.doesNotMatch(launcher,/new android\.widget\.CheckBox/,'No app-defined permission checkboxes');
assert.match(launcher,/requestPermissions\(new String\[\]\{Manifest\.permission\.RECORD_AUDIO/,'Native microphone request is part of first-run onboarding');
assert.match(launcher,/Dictare și conversații vocale/,'Microphone purpose is explained before Android prompt');
assert.doesNotMatch(main,/ensureAgendaNotificationPermission/,'Agenda no longer launches a duplicate notification request');
assert.match(main,/if\("open"\.equals\(action\)\)return;/,'Agenda open only acknowledges the event');
assert.match(main,/if\(!"sync"\.equals\(action\)\)return;/,'Background reminder sync does not prompt');
assert.doesNotMatch(main,/firstSetupCameraAllowed|allowCameraOnExplicitRequest/,'No app-specific camera permission question');
assert.match(main,/chooser\.putExtra\(Intent\.EXTRA_INITIAL_INTENTS,new Intent\[\]\{capture\}\)/,'Native camera option remains');
assert.match(boot,/first_setup_language/,'Initial native regional language used on first install');
// The mist ring is calibrated to the avatar's head: 44% of the screen
// height matches the face center on portrait phones (measured 2026-11-29,
// documented in avatar-enter.js). Assert the calibrated constant so a
// chest-level regression cannot slip in.
assert.match(mist,/const cx=width\*\.5,cy=height\*\.44/,'Mist ring stays calibrated to the face center');
assert.match(lit,/eduOpenPrint\('save',material,close\)/,'Reader Save closes after successful export');
assert.match(lit,/eduOpenPrint\('print',material,close\)/,'Reader Print closes after successful save and handoff');
console.log('PASS: first-run localized info + Android location/notifications/microphone + camera + avatar');
