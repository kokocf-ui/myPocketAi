import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFileSync} from 'node:fs';
import app from './index.js';

const source=readFileSync('index.js','utf8');
const parserStart=source.indexOf('const POCKET_EXIT_ANSWERS=');
const parserEnd=source.indexOf('\nfunction pocketExitSay(',parserStart);
assert.ok(parserStart>=0&&parserEnd>parserStart,'Exit voice language tables and parser exist');
const parserContext={state:{language:'fr'},pocketSpeechLocale:lang=>({fr:'fr-FR',ro:'ro-RO',en:'en-GB',de:'de-DE'}[lang]||lang)};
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

// Run the actual shipped local text-command router against the phrase shown in
// the handset screenshot. This verifies interpretation opens the prompt before
// any network/busy handling can swallow it.
const renderedHtml=await(await app.fetch(new Request('https://exit-route.test/'))).text();
const renderedScript=renderedHtml.match(/<script>([\s\S]*?)<\/script>/)?.[1];
assert.ok(renderedScript,'Rendered app script is available');
const normalizeStart=renderedScript.indexOf('function evaClientNormalize(value){');
const normalizeEnd=renderedScript.indexOf('\nfunction isEvaConversationClient(value){',normalizeStart);
const routeRuntimeStart=renderedScript.indexOf('function pocketRouteExitCommand(message){');
const routeRuntimeEnd=renderedScript.indexOf('\nasync function submitMessage',routeRuntimeStart);
assert.ok(normalizeStart>=0&&normalizeEnd>normalizeStart&&routeRuntimeStart>=0&&routeRuntimeEnd>routeRuntimeStart,
 'Rendered app contains command interpretation and exit routing');
const routeContext={
 state:{currentView:'assistant',messages:[]},inputEl:{value:'Închide aplicația'},
 bubbles:[],statuses:[],exitPrompts:0,
 addBubble(text,role){routeContext.bubbles.push({text,role})},saveActiveHistory(){},
 setStatus(text){routeContext.statuses.push(text)},dialogText:(ro)=>ro,
 pocketExitPrompt(){routeContext.exitPrompts++}
};
vm.createContext(routeContext);
vm.runInContext('let pocketExitOpen=false;'+renderedScript.slice(normalizeStart,normalizeEnd)+
 renderedScript.slice(routeRuntimeStart,routeRuntimeEnd)+
 ';globalThis.routeExit=pocketRouteExitCommand;',routeContext);
assert.equal(routeContext.routeExit('Închide aplicația'),true,'Romanian close text is recognized locally');
assert.equal(routeContext.bubbles[0]?.text,'Închide aplicația','The command reaches the shared assistant UI');
assert.equal(routeContext.exitPrompts,1,'The command opens the explicit yes/no exit prompt');
assert.equal(routeContext.inputEl.value,'','The close phrase is consumed locally, not sent to the assistant backend');
routeContext.state.currentView='module';
assert.equal(routeContext.routeExit('Close the app'),false,'Other modules do not accidentally trigger app exit');
assert.equal(routeContext.exitPrompts,1,'Only assistant/home close requests open the exit prompt');
const renderedSubmitStart=renderedScript.indexOf('async function submitMessage({fromVoice=false}={}){');
const renderedRouteCall=renderedScript.indexOf('if(pocketRouteExitCommand(message))return;',renderedSubmitStart);
const renderedBusyGuard=renderedScript.indexOf('if(state.busy)return;',renderedSubmitStart);
assert.ok(renderedRouteCall>=renderedSubmitStart&&renderedBusyGuard>renderedRouteCall,
 'Typed and recognized voice exit commands are routed before busy/network checks');

// Exercise the complete WebView callback dispatcher, exit prompt lifecycle and
// native navigation message—not just the localized phrase parser in isolation.
const flowStart=source.indexOf('let pocketExitOpen=false;');
const flowEnd=source.indexOf('\nfunction pocketBackInsideModule',flowStart);
const dispatchStart=source.indexOf('window.pocketAndroidVoiceResult=function(data){');
const dispatchEnd=source.indexOf('\nfunction speakText(',dispatchStart);
assert.ok(flowStart>=0&&flowEnd>flowStart,'Exit callback lifecycle exists');
assert.ok(dispatchStart>=0&&dispatchEnd>dispatchStart,'Android voice callback dispatcher exists');
const pendingExitTimers=new Map(),voiceBridgeMessages=[],navigationMessages=[];let nextExitTimer=0,autoAckNativeExit=true;
function mockNode(){return {
 children:[],className:'',textContent:'',attributes:{},
 classList:{add(){},remove(){}},
 append(...nodes){this.children.push(...nodes)},
 addEventListener(){},
 setAttribute(name,value){this.attributes[name]=value},
 removeAttribute(name){delete this.attributes[name]},
 querySelector(selector){const className=selector.startsWith('.')?selector.slice(1):'';return this.children.find(node=>node.className.split(' ').includes(className))||null}
}}
const overlay=mockNode();
const voiceButtons={voiceBtn:mockNode(),dictationBtn:mockNode()};
let exitPromptSpeechStops=0;
const flowContext={
 state:{language:'fr',currentView:'assistant',voiceMode:true,dictationMode:true},
 pocketSpeechLocale:lang=>({fr:'fr-FR',ro:'ro-RO',en:'en-GB',de:'de-DE'}[lang]||lang),
 window:{
  addEventListener(){},
  PocketAndroidVoice:{postMessage(message){voiceBridgeMessages.push(JSON.parse(message))}},
  PocketAndroidNavigation:{postMessage(message){
   navigationMessages.push(String(message));
   if(message==='exit'&&autoAckNativeExit)flowContext.window.pocketAndroidNativeExitAcknowledged?.();
  }},
  speechSynthesis:{cancel(){}}
 },
 document:{
  documentElement:{classList:{add(){},remove(){}}},
  querySelector(){return null},
  createElement(){return mockNode()}
 },
 avatarStatus:{textContent:''},avatarOverlay:overlay,voiceWave:{hidden:false},
 avatar3dSend(){},hideAvatar(){},showAvatar(){},
 $(id){return voiceButtons[id]||null},
 setPressed(button,value){button.setAttribute('aria-pressed',String(Boolean(value)))},
 stopSpeech(){exitPromptSpeechStops++},
 learningLabel:(ro,en)=>{
  const localized={ro:{Stay:'Rămân',Close:'Închide'},fr:{Stay:'Rester',Close:'Fermer'},
   en:{Stay:'Stay',Close:'Close'},de:{Stay:'Bleiben',Close:'Schließen'}};
  return localized[flowContext.state.language]?.[en]||flowContext.state.language+':'+en;
 },dialogText:(ro,en)=>en,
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
 globalThis.exitFlowAwaitingNativeFinish=()=>pocketExitAwaitingNativeFinish;
 globalThis.openExitPrompt=pocketExitPrompt;
 globalThis.closeExitPrompt=pocketExitClose;
 globalThis.confirmExitFlow=pocketExitConfirm;
 globalThis.getExitButtons=()=>avatarOverlay.querySelector('.exit-buttons');
 globalThis.getExitButtonLabels=()=>{
  const buttons=getExitButtons();
  return [buttons?.querySelector('.secondary-btn')?.textContent||'',buttons?.querySelector('.primary-btn')?.textContent||''];
 };
`,flowContext);
const assistantVoiceSubmissions=[];
flowContext.inputEl={value:''};
flowContext.setStatus=()=>{};
flowContext.submitMessage=options=>assistantVoiceSubmissions.push({text:flowContext.inputEl.value,fromVoice:options?.fromVoice===true});
const deliver=data=>flowContext.window.pocketAndroidVoiceResult(data);
function beginListening(language){
 flowContext.state.language=language;
 flowContext.openExitFlow();
 deliver({mode:'tts',status:'done'});
 deliver({mode:'exit',status:'listening'});
 const listen=voiceBridgeMessages.findLast(message=>message.action==='listen');
 assert.ok(listen,'TTS completion starts Android recognition');
 assert.equal(listen.mode,'exit');
 assert.equal(listen.language,language==='fr'?'fr-FR':language==='de'?'de-DE':language==='en'?'en-GB':'ro-RO');
}
function fireTimer(ms){
 const entry=[...pendingExitTimers.entries()].find(([,timer])=>timer.ms===ms);
 assert.ok(entry,'Expected exit timer '+ms+'ms to be pending');
 pendingExitTimers.delete(entry[0]);entry[1].callback();
}

beginListening('fr');
deliver({mode:'exit',status:'recognized',text:'oui'});
assert.equal(navigationMessages.at(-1),'exit','French spoken confirmation reaches the Android task-removal bridge');
assert.equal(flowContext.exitFlowIsOpen(),false,'Successful confirmation closes the prompt');
assert.equal(voiceBridgeMessages.at(-1).action,'stop','Closing the prompt stops native listening');

autoAckNativeExit=false;
beginListening('en');
deliver({mode:'exit',status:'recognized',text:'yes'});
assert.equal(navigationMessages.at(-1),'exit','English answer reaches the native navigation bridge');
assert.equal(flowContext.exitFlowIsOpen(),true,'Do not hide the prompt before native Android acknowledges finish');
assert.equal(flowContext.exitFlowAwaitingNativeFinish(),true,'Wait for an explicit native lifecycle acknowledgement');
assert.equal(flowContext.avatarStatus.textContent,'en:Closing app…','Show a pending-close status until the Activity acknowledges');
fireTimer(1800);
assert.equal(flowContext.exitFlowIsOpen(),true,'A missing native callback leaves the prompt visible');
assert.equal(flowContext.avatarStatus.textContent,'en:Android did not confirm the close. Try again or use the Android system button.',
 'Report the failed native handoff instead of silently hiding the Assistant');
assert.equal(flowContext.exitFlowAwaitingNativeFinish(),false,'Timeout allows an explicit retry');
autoAckNativeExit=true;
assert.equal(flowContext.confirmExitFlow(),true,'A subsequent close attempt is accepted');
assert.equal(flowContext.exitFlowIsOpen(),false,'Only a native acknowledgement hides the prompt');
autoAckNativeExit=true;
beginListening('ro');
deliver({mode:'exit',status:'recognized',text:'da'});
assert.equal(navigationMessages.at(-1),'exit','Romanian spoken confirmation reaches the native exit bridge');
assert.equal(flowContext.exitFlowIsOpen(),false,'Romanian confirmation closes only after native acknowledgement');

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
assert.match(flowContext.avatarStatus.textContent,/Android did not confirm the close/i,'Show the native handoff failure instead of silently hiding the assistant');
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

flowContext.closeExitPrompt();
flowContext.state.currentView='assistant';flowContext.state.language='fr';flowContext.state.voiceMode=true;
deliver({mode:'voice',status:'recognized',text:'Fermer l’application'});
assert.equal(assistantVoiceSubmissions.at(-1)?.text,'Fermer l’application',
 'A direct spoken close command reaches the Assistant submit handler');
assert.equal(assistantVoiceSubmissions.at(-1)?.fromVoice,true,
 'The Assistant receives Android-recognized speech with its voice-route flag');

// Exercise repeated prompt openings with the same DOM buttons after language
// changes. This catches the stale-label bug visible in the supplied screenshots.
flowContext.closeExitPrompt();
let reusedButtons=null;
for(const [language,stayLabel,closeLabel] of [
 ['ro','Rămân','Închide'],['fr','Rester','Fermer'],['en','Stay','Close'],['de','Bleiben','Schließen']
]){
 flowContext.state.language=language;
 flowContext.state.voiceMode=true;flowContext.state.dictationMode=true;
 const speechStopsBefore=exitPromptSpeechStops;
 flowContext.openExitPrompt();
 const buttons=flowContext.getExitButtons();
 assert.ok(buttons,'Exit controls are created for '+language);
 if(reusedButtons)assert.strictEqual(buttons,reusedButtons,'Exit buttons are reused between locale changes');
 reusedButtons=buttons;
 assert.equal(flowContext.getExitButtonLabels()[0],stayLabel,language+' refreshes the Stay control label');
 assert.equal(flowContext.getExitButtonLabels()[1],closeLabel,language+' refreshes the Close control label');
 assert.equal(flowContext.state.voiceMode,false,'Exit prompt takes ownership from Assistant voice mode');
 assert.equal(flowContext.state.dictationMode,false,'Exit prompt takes ownership from dictation mode');
 assert.ok(exitPromptSpeechStops>speechStopsBefore,'Existing speech is stopped before exit recognition starts');
 flowContext.closeExitPrompt();
}

// The native Back route and the direct Assistant close command both open the
// same confirmation prompt; confirmation itself uses the same native exit path.
const routeStart=source.indexOf('function pocketRouteExitCommand(message){');
const routeEnd=source.indexOf('\nasync function submitMessage',routeStart);
assert.ok(routeStart>=0&&routeEnd>routeStart,'A shared local exit-command route exists');
const exitRoute=source.slice(routeStart,routeEnd);
assert.ok(exitRoute.includes("!['home','assistant'].includes(state.currentView)||!isEvaExitCommandClient(message)")&&
 exitRoute.includes('pocketExitPrompt();return true;'),
 'Parsed close commands enter the same affirmative/negative prompt without going to the Assistant backend');
const submitStart=source.indexOf('async function submitMessage({fromVoice=false}={}){');
const routeCall=source.indexOf('if(pocketRouteExitCommand(message))return;',submitStart);
const busyGuard=source.indexOf('if(state.busy)return;',submitStart);
assert.ok(routeCall>=submitStart&&busyGuard>routeCall,
 'Typed and recognized voice exit commands are handled before a busy request can block them');
const backStart=source.indexOf('window.pocketAndroidBack=function(){');
const backEnd=source.indexOf('\nconst LEARNING_SUBJECTS=',backStart);
assert.ok(backStart>=0&&backEnd>backStart,'Android Back handler exists');
const backHandler=source.slice(backStart,backEnd);
assert.match(backHandler,/if\(state\.currentView!=='home'\)\{showView\('home'\);return\}/,
 'Android Back navigates home before presenting the exit prompt');
assert.ok(backHandler.trimEnd().endsWith("pocketExitPrompt();\n};"),
 'Android Back at home enters the shared exit prompt');
const nativeMain=readFileSync('android/app/src/main/java/ai/mypocket/mobile/MainActivity.java','utf8');
assert.ok(nativeMain.includes('window.pocketAndroidBack && window.pocketAndroidBack();'),
 'The Android system Back button delegates into the JavaScript navigation flow');
assert.ok(nativeMain.includes('if("exit".equals(message.getData())){')&&
 nativeMain.includes('window.pocketAndroidNativeExitAcknowledged && window.pocketAndroidNativeExitAcknowledged();')&&
 nativeMain.includes('Removing app task after exit confirmation')&&nativeMain.includes('finishAndRemoveTask();'),
 'All affirmative routes receive best-effort page acknowledgement and remove the complete Android app task immediately');

console.log('Exit voice tests passed: localized prompt reuse, voice lifecycle, Android callback dispatch, retry lifecycle and native close bridge.');
