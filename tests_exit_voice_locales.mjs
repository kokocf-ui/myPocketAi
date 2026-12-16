import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFileSync} from 'node:fs';

const source=readFileSync('index.js','utf8');
const start=source.indexOf('const POCKET_EXIT_ANSWERS=');
const end=source.indexOf('\nfunction pocketExitSay(',start);
assert.ok(start>=0&&end>start,'Exit voice language tables and parser exist');
const context={state:{language:'fr'},pocketSpeechLocale:lang=>({fr:'fr-FR',ro:'ro-RO'}[lang]||lang)};
vm.createContext(context);
vm.runInContext(source.slice(start,end)+
 ';globalThis.exitAnswers=POCKET_EXIT_ANSWERS;globalThis.exitChoice=pocketExitChoice;globalThis.exitQuestion=pocketExitQuestion;globalThis.exitLanguage=pocketExitLanguage;',context);

const options=[...source.matchAll(/<option value="([a-z]{2})">/g)].map(match=>match[1]).sort();
assert.deepEqual(Object.keys(context.exitAnswers).sort(),options,
 'Every language offered in Settings has localized voice answers');

// The reported French flow: the French recognizer returns French words, and
// both affirmative and negative answers must drive the matching action.
assert.match(context.exitQuestion(),/Fermer/);
assert.equal(context.exitLanguage(),'fr-FR');
assert.equal(context.exitChoice('Oui, fermez l’application.'),'close');
assert.equal(context.exitChoice('Non, ne fermez pas l’application.'),'stay');

// Every supported language has a positive and negative spoken answer, with
// accents/punctuation normalized consistently with speech-recognizer output.
for(const [language,answers] of Object.entries(context.exitAnswers)){
 context.state.language=language;
 assert.equal(context.exitChoice(answers.close[0]),'close',language+' affirmative voice response');
 assert.equal(context.exitChoice(answers.stay[0]),'stay',language+' negative voice response');
 assert.ok(context.exitQuestion().trim().length>0,language+' localized spoken question');
}

// Existing Romanian/English replies remain valid independently of app locale;
// negative phrases take precedence over a quoted close command.
context.state.language='fr';
assert.equal(context.exitChoice('yes, close the app'),'close');
assert.equal(context.exitChoice('da, închide aplicația'),'close');
assert.equal(context.exitChoice('No, do not close the app'),'stay');
assert.equal(context.exitChoice('Nu, nu închide aplicația'),'stay');
assert.equal(context.exitChoice('peut-être'),null);

// Exercise the Android exit-mode callback lifecycle too; the locale/parser test
// alone would not catch a result being silently dropped after Android responds.
const flowStart=source.indexOf('let pocketExitOpen=false;');
const flowEnd=source.indexOf('\nfunction pocketBackInsideModule',flowStart);
assert.ok(flowStart>=0&&flowEnd>flowStart,'Exit callback lifecycle exists');
const pendingExitTimers=new Map(),exitBridgeMessages=[];let nextExitTimer=0;
const flowContext={
 state:{language:'fr'},
 pocketSpeechLocale:lang=>({fr:'fr-FR',ro:'ro-RO'}[lang]||lang),
 window:{addEventListener(){},PocketAndroidVoice:{postMessage(message){exitBridgeMessages.push(JSON.parse(message))}}},
 document:{},avatarStatus:{textContent:''},avatarOverlay:{classList:{remove(){}}},voiceWave:{hidden:false},
 avatar3dSend(){},hideAvatar(){},learningLabel:(ro,en)=>en,dialogText:(ro,en)=>en,pocketNativeVoiceAvailable:()=>true,
 pocketNativeVoiceSend(payload){exitBridgeMessages.push(payload);return true},
 setTimeout(callback,ms){const id=++nextExitTimer;pendingExitTimers.set(id,{callback,ms});return id},
 clearTimeout(id){pendingExitTimers.delete(id)}
};
vm.createContext(flowContext);
vm.runInContext(source.slice(flowStart,flowEnd)+`\n
 globalThis.exitConfirmCount=0;globalThis.exitStayCount=0;
 pocketExitConfirm=()=>{globalThis.exitConfirmCount++};
 pocketExitClose=()=>{globalThis.exitStayCount++};
 globalThis.openExitFlow=()=>{pocketExitOpen=true;pocketExitListening=true;pocketExitRetryCount=0};
 globalThis.exitFlowResult=pocketExitVoiceResult;
 globalThis.exitFlowIsListening=()=>pocketExitListening;
 globalThis.exitFlowHasDecision=()=>pocketExitDecisionTimer!==null;
`,flowContext);
flowContext.openExitFlow();
flowContext.exitFlowResult({mode:'exit',status:'recognized',text:'oui'});
assert.equal(flowContext.exitConfirmCount,1,'French final affirmative reaches the native close action');
flowContext.openExitFlow();
flowContext.exitFlowResult({mode:'exit',status:'recognized',text:'non'});
assert.equal(flowContext.exitStayCount,1,'French final negative cancels closing');
flowContext.openExitFlow();
flowContext.exitFlowResult({mode:'exit',status:'partial',text:'oui'});
assert.equal(flowContext.exitFlowHasDecision(),true,'A clear affirmative partial schedules the fast path');
flowContext.exitFlowResult({mode:'exit',status:'recognized',text:''});
assert.equal(flowContext.exitFlowHasDecision(),true,'An empty final result does not cancel a valid partial decision');
assert.equal(flowContext.exitFlowIsListening(),true,'Keep the partial decision armed until its timer resolves');
const decision=[...pendingExitTimers.entries()].find(([,timer])=>timer.ms===360);
assert.ok(decision,'Fast-path decision timer is pending');pendingExitTimers.delete(decision[0]);decision[1].callback();
assert.equal(flowContext.exitConfirmCount,2,'The partial affirmative still closes after an empty final callback');
flowContext.openExitFlow();
flowContext.exitFlowResult({mode:'exit',status:'recognized',text:'peut-être'});
assert.match(flowContext.avatarStatus.textContent,/peut-être/,'Unmatched transcripts are shown instead of silently ignored');
const retry=[...pendingExitTimers.entries()].find(([,timer])=>timer.ms===650);
assert.ok(retry,'Unmatched/no-speech responses schedule a bounded retry');pendingExitTimers.delete(retry[0]);retry[1].callback();
assert.equal(exitBridgeMessages.at(-1).mode,'exit','Retry starts the native recognizer in exit mode');

console.log('Exit voice locale and Android callback lifecycle tests passed.');
