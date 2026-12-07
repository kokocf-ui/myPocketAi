// Execute production Java policy on a JVM. No provider, AI, GPS or actual audio calls.
import assert from 'node:assert/strict';
import {readFileSync,mkdtempSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {execFileSync} from 'node:child_process';
const base='android/app/src/main/java/ai/mypocket/mobile/';
const service=readFileSync(base+'PocketNavigationService.java','utf8');
assert.match(service,/speechGate.ready\(now,speaking\)/,'Busy or pending TTS must not be interrupted by another GPS fix');
assert.match(service,/onDone\(String id\)\{speechGate.finished\(id\)/);
assert.match(service,/speechGate.reserve\(id,now\)/);
assert.match(service,/speech\.speak\(text,TextToSpeech\.QUEUE_ADD/,'Normal guidance never flushes an unfinished instruction');
assert.doesNotMatch(service,/QUEUE_FLUSH/);
assert.match(service,/cue!=null&&say\(cue\.text\)\)drivingVoice\.accepted\(cue\)/,'Only accepted speech consumes its maneuver');
assert.match(service,/fix\.hasSpeed\(\)\?fix\.getSpeed\(\):Double\.NaN/);
assert.doesNotMatch(service,/activeLeg=index;announced.clear/,'GPS leg switching cannot reset delivered instructions');
assert.match(service,/if\(!navigationMode.equals\("drive"\)\)say/,'No long destination/route-length recital blocks the first driving turn');
assert.match(service,/drivingVoice.guidance\(/,'Startup is part of actual GPS guidance, not a disconnected helper');
assert.match(service,/lastGuidanceFix=new Location\(fix\)/);
assert.match(service,/startupRetryAttempts>=12/,'TTS startup retry is bounded');
assert.match(service,/startupHandler.postDelayed\(startupRetry,1000\)/,'Stationary GPS is retried locally if TTS initializes after the first fix');
assert.match(service,/Math.abs\(System.currentTimeMillis\(\)-fix.getTime\(\)\)>30000/,'Retry never makes old GPS fresh');
// The bridge must not chop off a roundabout exit appearing after character 180.
const frontend=readFileSync('index.js','utf8');
const start=frontend.indexOf('function pocketNativeRouteCommand('),end=frontend.indexOf('// Compact translucent turn cue',start);
const messages=[];
const send=new Function('window','state','validMapRoute','dialogText',frontend.slice(start,end)+';return pocketNativeRouteCommand;')(
 {PocketAndroidRouteGuidance:{postMessage:m=>messages.push(JSON.parse(m))}},{language:'ro'},()=>true,(ro,en)=>ro);
const longClue='În sensul giratoriu, '+('continuă pe direcția indicată, '.repeat(7))+'apoi luați a 3-a ieșire.';
assert.ok(longClue.indexOf('3-a')>180);
assert.equal(send('start',{profile:'drive',coordinates:[[0,51],[.01,51]],steps:[{text:longClue,distanceMeters:100}]}),true);
assert.equal(messages[0].walkingLegs[0].steps[0].text,longClue,'Native compactor receives the exit number, not a sliced sentence');
const dir=mkdtempSync(join(tmpdir(),'pocket-voice-'));
const java=process.env.JAVA||'java';
try{
 const sources=[base+'DrivingVoicePolicy.java',base+'NavigationSpeechGate.java','android/voice-tests/DrivingVoicePolicyTest.java'];
 if(process.env.POCKET_JAVA_COMPILER_JAR)execFileSync(java,['-jar',process.env.POCKET_JAVA_COMPILER_JAR,'-11','-proc:none','-d',dir,...sources],{stdio:'inherit'});
 else execFileSync(process.env.JAVAC||'javac',['-encoding','UTF-8','-d',dir,...sources],{stdio:'inherit'});
 execFileSync(java,['-cp',dir,'ai.mypocket.mobile.DrivingVoicePolicyTest'],{stdio:'inherit'});
}finally{rmSync(dir,{recursive:true,force:true})}
