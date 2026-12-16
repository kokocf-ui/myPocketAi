import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFileSync} from 'node:fs';

const source=readFileSync('index.js','utf8');
const parserStart=source.indexOf('const POCKET_EXIT_ANSWERS=');
const parserEnd=source.indexOf('\nfunction pocketExitSay(',parserStart);
assert.ok(parserStart>=0&&parserEnd>parserStart,'Exit voice language tables and parser exist');
const parserContext={state:{language:'fr'},pocketSpeechLocale:lang=>({fr:'fr-FR',ro:'ro-RO',de:'de-DE'}[lang]||lang)};
vm.createContext(parserContext);
vm.runInContext(source.slice(parserStart,parserEnd)+
 ';globalThis.exitAnswers=POCKET_EXIT_ANSWERS;globalThis.exitChoice=pocketExitChoice;globalThis.exitQuestion=pocketExitQuestion;globalThis.exitLanguage=pocketExitLanguage;',parserContext);

const options=[...source.matchAll(/<option value="([a-z]{2})">/g)].map(match=>match[1]).sort();
assert.deepEqual(Object.keys(parserContext.exitAnswers).sort(),options,
 'Every language offered in Settings has localized voice answers');
assert.match(parserContext.exitQuestion(),/Fermer/);
assert.equal(parserContext.exitLanguage(),'fr-FR');
assert.equal(parserContext.exitChoice('Oui, fermez l’application.'),'close');
assert.equal(parserContext.exitChoice('Non, ne fermez pas l’application.'),'stay');
for(const [language,answers] of Object.entries(parserContext.exitAnswers)){
 parserContext.state.language=language;
 assert.equal(parserContext.exitChoice(answers.close[0]),'close',language+' affirmative voice response');
 assert.equal(parserContext.exitChoice(answers.stay[0]),'stay',language+' negative voice response');
 assert.ok(parserContext.exitQuestion().trim().length>0,language+' localized spoken question');
}
parserContext.state.language='fr';
assert.equal(parserContext.exitChoice('yes, close the app'),'close');
assert.equal(parserContext.exitChoice('da, închide aplicația'),'close');
assert.equal(parserContext.exitChoice('No, do not close the app'),'stay');
assert.equal(parserContext.exitChoice('Nu, nu închide aplicația'),'stay');
assert.equal(parserContext.exitChoice('peut-être'),null);
parserContext.state.language='de';
assert.equal(parserContext.exitLanguage(),'de-DE');
assert.equal(parserContext.exitChoice('Ja, App schließen'),'close');
assert.equal(parserContext.exitChoice('Schließe die App'),'close');
assert.equal(parserContext.exitChoice('Nein, bitte nicht schließen'),'stay');
assert.equal(parserContext.exitChoice('Nicht schließen'),'stay');

// Exercise the complete WebView callback dispatcher, exit prompt lifecycle and
// native navigation message—not just the localized phrase parser in isolation.
const flowStart=source.indexOf('let pocketExitOpen=false;');
const flowEnd=source.indexOf('\nfunction pocketBackInsideModule',flowStart);
const dispatchStart=source.indexOf('window.pocketAndroidVoiceResult=function(data){');
const dispatchEnd=source.indexOf('\nfunction speakText(',dispatchStart);
assert.ok(flowStart>=0&&flowEnd>flowStart,'Exit callback lifecycle exists');
assert.ok(dispatchStart>=0&&dispatchEnd>dispatchStart,'Android voice callback dispatcher exists');
const pendingExitTimers=new Map(),voiceBridgeMessages=[],navigationMessages=[];let nextExitTimer=0;
const flowContext={
 state:{language:'fr'},
 pocketSpeechLocale:lang=>({fr:'fr-FR',ro:'ro-RO',de:'de-DE'}[lang]||lang),
 window:{
  addEventListener(){},
  PocketAndroidVoice:{postMessage(message){voiceBridgeMessages.push(JSON.parse(message))}},
  PocketAndroidNavigation:{postMessage(message){navigationMessages.push(String(message))}},
  speechSynthesis:{cancel(){}}
 },
 document:{documentElement:{classList:{remove(){}}},querySelector(){return null}},
 avatarStatus:{textContent:''},avatarOverlay:{classList:{remove(){}}},voiceWave:{hidden:false},
 avatar3dSend(){},hideAvatar(){},learningLabel:(ro,en)=>en,dialogText:(ro,en)=>en,
 pocketNativeVoiceAvailable:()=>true,
 pocketNativeVoiceSend(payload){voiceBridgeMessages.push(payload);return true},
 setTimeout(callback,ms){const id=++nextExitTimer;pendingExitTimers.set(id,{callback,ms});return id},
 clearTimeout(id){pendingExitTimers.delete(id)}
};
for(const name of [
 'extraToolsVoiceHandleAndroid','educationTheoryHandleAndroid','languageVoiceHandleAndroid',
 'scienceVoiceHandleAndroid','computingVoiceHandleAndroid','examVoiceHandleAndroid',
 'practicalVoiceHandleAndroid','mathVoiceHandleAndroid','shopVoiceHandleAndroid',
 'agendaVoiceHandleAndroid','remindersVoiceHandleAndroid','notesVoiceHandleAndroid',
 'dailyVoiceHandleAndroid','budgetVoiceHandleAndroid','documentsVoiceHandleAndroid','tasksVoiceHandleAndroid'
])flowContext[name]=()=>false;
vm.createContext(flowContext);
vm.runInContext(source.slice(flowStart,flowEnd)+source.slice(dispatchStart,dispatchEnd)+`\n
 globalThis.openExitFlow=()=>{pocketClearExitTimer();pocketExitOpen=true;pocketExitListening=false;pocketExitRetryCount=0};
 globalThis.exitFlowIsOpen=()=>pocketExitOpen;
 globalThis.exitFlowIsListening=()=>pocketExitListening;
 globalThis.exitFlowHasDecision=()=>pocketExitDecisionTimer!==null;
`,flowContext);
const deliver=data=>flowContext.window.pocketAndroidVoiceResult(data);
function beginListening(language){
 flowContext.state.language=language;
 flowContext.openExitFlow();
 deliver({mode:'tts',status:'done'});
 deliver({mode:'exit',status:'listening'});
 const listen=voiceBridgeMessages.findLast(message=>message.action==='listen');
 assert.ok(listen,'TTS completion starts Android recognition');
 assert.equal(listen.mode,'exit');
 assert.equal(listen.language,language==='fr'?'fr-FR':language==='de'?'de-DE':'ro-RO');
}
function fireTimer(ms){
 const entry=[...pendingExitTimers.entries()].find(([,timer])=>timer.ms===ms);
 assert.ok(entry,'Expected exit timer '+ms+'ms to be pending');
 pendingExitTimers.delete(entry[0]);entry[1].callback();
}

beginListening('fr');
deliver({mode:'exit',status:'recognized',text:'oui'});
assert.equal(navigationMessages.at(-1),'exit','French spoken confirmation reaches Android Activity.finish() bridge');
assert.equal(flowContext.exitFlowIsOpen(),false,'Successful confirmation closes the prompt');
assert.equal(voiceBridgeMessages.at(-1).action,'stop','Closing the prompt stops native listening');

const exitsBeforeNo=navigationMessages.length;
beginListening('fr');
deliver({mode:'exit',status:'recognized',text:'non'});
assert.equal(navigationMessages.length,exitsBeforeNo,'A negative answer never sends the native exit action');
assert.equal(flowContext.exitFlowIsOpen(),false,'Negative answer only dismisses the prompt');

beginListening('fr');
deliver({mode:'exit',status:'partial',text:'oui'});
assert.equal(flowContext.exitFlowHasDecision(),true,'A clear affirmative partial schedules the fast path');
deliver({mode:'exit',status:'recognized',text:''});
assert.equal(flowContext.exitFlowHasDecision(),true,'An empty final result does not cancel a valid partial decision');
assert.equal(flowContext.exitFlowIsListening(),true,'Keep the partial decision armed until its timer resolves');
fireTimer(360);
assert.equal(navigationMessages.length,exitsBeforeNo+1,'Partial affirmative survives a blank final callback and reaches native exit');

beginListening('de');
deliver({mode:'exit',status:'recognized',text:'App schließen'});
assert.equal(navigationMessages.length,exitsBeforeNo+2,'German ß transcript is normalized and reaches native exit');

const navigationBridge=flowContext.window.PocketAndroidNavigation;
beginListening('fr');
flowContext.window.PocketAndroidNavigation=null;
deliver({mode:'exit',status:'recognized',text:'oui'});
assert.equal(navigationMessages.length,exitsBeforeNo+2,'Missing native bridge never pretends to have closed the app');
assert.equal(flowContext.exitFlowIsOpen(),true,'Keep the exit prompt visible if the native bridge is unavailable');
assert.match(flowContext.avatarStatus.textContent,/Android could not close the app/i,'Show the native handoff failure instead of silently hiding the assistant');
flowContext.window.PocketAndroidNavigation=navigationBridge;

beginListening('fr');
deliver({mode:'exit',status:'recognized',text:'peut-être'});
assert.match(flowContext.avatarStatus.textContent,/peut-être/,'Unmatched transcripts are shown instead of silently ignored');
fireTimer(650);
assert.equal(voiceBridgeMessages.findLast(message=>message.action==='listen').language,'fr-FR','Bounded retry restarts recognition in the selected locale');
deliver({mode:'exit',status:'recognized',text:'peut-être'});fireTimer(650);
deliver({mode:'exit',status:'recognized',text:'peut-être'});
assert.equal([...pendingExitTimers.values()].some(timer=>timer.ms===650),false,'Unmatched speech retries only twice');
assert.equal(flowContext.exitFlowIsOpen(),true,'No-match leaves the explicit exit controls visible');

console.log('Exit voice tests passed: locales, Android callback dispatch, retry lifecycle and native close bridge.');
