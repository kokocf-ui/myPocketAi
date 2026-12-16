import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=path=>readFileSync(new URL(path,import.meta.url),'utf8');
const main=read('android/app/src/main/java/ai/mypocket/mobile/MainActivity.java');
const page=read('index.js');
const enter=read('android/app/src/main/assets/avatar-enter.js');
const avatar=read('android/app/src/main/java/ai/mypocket/mobile/AvatarLaunchActivity.java');
const names=[...main.matchAll(/WebViewCompat\.addWebMessageListener\(web,\s*"([^"]+)"/g)]
 .map(match=>match[1]);
assert.equal(new Set(names).size,names.length,
 'Duplicate native WebView JavaScript bridge names crash the MainActivity immediately after Eva greeting');
assert.ok(names.includes('PocketAndroidNavigation'),'Existing exit interface remains registered');
assert.ok(names.includes('PocketAndroidRouteGuidance'),'GPS navigation uses its own native interface');
assert.ok(page.includes('const bridge=window.PocketAndroidNavigation;'),'App exit checks that the Android navigation bridge exists');
assert.ok(page.includes("bridge.postMessage('exit')"),'Voice and buttons send the app-close request through the native bridge');
assert.ok(main.includes('if("exit".equals(message.getData())){'),'Native app-close message reaches the finalization handler');
assert.ok(main.includes('window.pocketAndroidNativeExitAcknowledged && window.pocketAndroidNativeExitAcknowledged();'),
 'Native lifecycle acknowledgement is returned to the WebView before the prompt hides');
const exitBridgeStart=main.indexOf('WebViewCompat.addWebMessageListener(web,"PocketAndroidNavigation"');
const exitBridgeEnd=main.indexOf('// The launcher is a separate WebView.',exitBridgeStart);
assert.ok(exitBridgeStart>=0&&exitBridgeEnd>exitBridgeStart,'Native navigation bridge has a bounded exit handler');
const exitBridge=main.slice(exitBridgeStart,exitBridgeEnd);
assert.ok(exitBridge.includes('view.evaluateJavascript(')&&exitBridge.includes('finishAndRemoveTask();')&&
 exitBridge.includes('Removing app task after exit confirmation')&&
 exitBridge.indexOf('view.evaluateJavascript(')<exitBridge.indexOf('finishAndRemoveTask();')&&
 !exitBridge.includes('postDelayed('),
 'Native app-task removal follows the affirmative request immediately, without waiting for a WebView callback');
assert.ok(main.includes('getTaskId()+", isTaskRoot="+isTaskRoot()'),
 'Exit diagnostics identify the task being removed');
assert.ok(main.includes('&nativeApkVersion="+Uri.encode(BuildConfig.VERSION_NAME)')&&
 main.includes('&nativeTestBuild="+BuildConfig.TOOLS_UI_PREVIEW'),
 'The package version and test channel are also passed on the first page load');
assert.ok(page.includes("window.__pocketNativePreviewBuild===true?'TEST APK':'APK'")&&
 page.includes("label.textContent='Android '+channel+' package version · '+version;"),
 'The in-app Settings label distinguishes the test APK package version from the UI version');
const begin=page.indexOf('async function openTransitJourneyMap(selected,resume=null){');
const end=page.indexOf('async function selectTransitJourney(options,index){',begin);
assert.ok(begin>=0&&end>begin);
const map=page.slice(begin,end);
assert.ok(map.includes("window.PocketAndroidRouteGuidance.postMessage(encoded)")&&map.includes("const request={action:'start'"),'Start goes to route guidance bridge with saved journey context');
assert.ok(!map.includes('window.PocketAndroidNavigation'),'Map never uses reserved app-exit bridge');
assert.match(avatar,/startActivity\(intent\)/,'Eva launches the app after the greeting');
assert.match(enter,/lipLimitTimer=setTimeout/,'Single-word mouth has a terminal limit');
assert.match(enter,/version!==spokenSequence/,'Late callback cannot restart intro lips');
assert.match(enter,/clearTimeout\(lipLimitTimer\)/,'Speech end cancels fallback mouth timer');
console.log('PASS: unique Android bridges, app exit and GPS both retained, lip-sync terminal guard');
