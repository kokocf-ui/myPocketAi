import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFileSync} from 'node:fs';
import app from './index.js';
import {POCKET_EXIT_COMMANDS,normalizePocketExitCommand} from './pocket_exit_intent.mjs';

const source=readFileSync('index.js','utf8');
const parserStart=source.indexOf('const POCKET_EXIT_ANSWERS=');
const parserEnd=source.indexOf('function pocketExitSay(',parserStart);
assert.ok(parserStart>=0&&parserEnd>parserStart,'Exit voice language tables and parser exist');
const speechLocaleObject=source.match(/const POCKET_BCP47_LOCALES=Object\.freeze\((\{[^}]+\})\);/)?.[1];
assert.ok(speechLocaleObject,'The app declares locale tags for Android speech recognition');
const speechLocales=Object.fromEntries([...speechLocaleObject.matchAll(/([a-z]{2}):'([^']+)'/g)].map(match=>[match[1],match[2]]));
const parserContext={state:{language:'fr'},normalizePocketExitCommand,
 pocketSpeechLocale:lang=>speechLocales[lang]||lang};
vm.createContext(parserContext);
vm.runInContext(source.slice(parserStart,parserEnd)+
 ';globalThis.exitAnswers=POCKET_EXIT_ANSWERS;globalThis.exitChoice=pocketExitChoice;globalThis.exitQuestion=pocketExitQuestion;globalThis.exitLanguage=pocketExitLanguage;globalThis.exitButtonText=pocketExitButtonText;',parserContext);

const options=[...source.matchAll(/<option value="([a-z]{2})">/g)].map(match=>match[1]).sort();
assert.deepEqual(Object.keys(parserContext.exitAnswers).sort(),options,
 'Every language offered in Settings has localized voice answers');
assert.deepEqual(Object.keys(POCKET_EXIT_COMMANDS).sort(),options,
 'Every Settings language has an explicit local close-command vocabulary');
assert.deepEqual(Object.keys(speechLocales).sort(),options,
 'Android speech recognition has a locale tag for every Settings language');
assert.match(parserContext.exitQuestion(),/Fermer/);
assert.equal(parserContext.exitLanguage(),'fr-FR');
assert.equal(parserContext.exitChoice('Oui, fermez l’application.'),'close');
assert.equal(parserContext.exitChoice('Non, ne fermez pas l’application.'),'stay');
for(const [language,answers] of Object.entries(parserContext.exitAnswers)){
 parserContext.state.language=language;
 for(const phrase of answers.close)
  assert.equal(parserContext.exitChoice(phrase),'close',language+' affirmative voice response: '+phrase);
 for(const phrase of answers.stay)
  assert.equal(parserContext.exitChoice(phrase),'stay',language+' negative voice response: '+phrase);
 assert.equal(parserContext.exitButtonText('stay'),answers.stay[0],language+' localized negative button');
 assert.equal(parserContext.exitButtonText('close'),answers.close[0],language+' localized affirmative button');
 assert.ok(parserContext.exitQuestion().trim().length>0,language+' localized spoken question');
 assert.equal(parserContext.exitLanguage(),speechLocales[language],language+' Android speech locale');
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
parserContext.state.language='tr';
assert.equal(parserContext.exitChoice('Evet'),'close','Turkish affirmative with locale-specific casing');
assert.equal(parserContext.exitChoice('Hayır'),'stay','Turkish dotless ı negative is normalized correctly');

// Run the actual shipped local text-command router against the phrase shown in
// the handset screenshot. This verifies interpretation opens the prompt before
// any network/busy handling can swallow it.
const renderedHtml=await(await app.fetch(new Request('https://exit-route.test/'))).text();
const renderedScript=renderedHtml.match(/<script>([\s\S]*?)<\/script>/)?.[1];
assert.ok(renderedScript,'Rendered app script is available');
const exitIntentStart=renderedScript.indexOf('const POCKET_EXIT_COMMANDS=');
const exitIntentEnd=renderedScript.indexOf('const POCKET_LANGUAGES=',exitIntentStart);
const normalizeStart=renderedScript.indexOf('function evaClientNormalize(value){');
const normalizeEnd=renderedScript.indexOf('\nfunction isEvaConversationClient(value){',normalizeStart);
const routeRuntimeStart=renderedScript.indexOf('function pocketRouteExitCommand(message){');
const routeRuntimeEnd=renderedScript.indexOf('\nasync function submitMessage',routeRuntimeStart);
const renderedSubmitStart=renderedScript.indexOf('async function submitMessage({fromVoice=false}={}){');
const renderedRouteCall=renderedScript.indexOf('if(pocketRouteExitCommand(message))return;',renderedSubmitStart);
const renderedBusyGuard=renderedScript.indexOf('if(state.busy)return;',renderedSubmitStart);
assert.ok(exitIntentStart>=0&&exitIntentEnd>exitIntentStart&&normalizeStart>=0&&normalizeEnd>normalizeStart&&
 routeRuntimeStart>=0&&routeRuntimeEnd>routeRuntimeStart&&renderedSubmitStart>=0&&
 renderedRouteCall>=renderedSubmitStart&&renderedBusyGuard>renderedRouteCall,
 'Rendered app contains shared multilingual exit intent and routes before busy/network checks');
const submitPrelude=renderedScript.slice(renderedSubmitStart,renderedBusyGuard+'if(state.busy)return;'.length)+'\n}';
const routeContext={
 state:{language:'ro',currentView:'assistant',messages:[]},inputEl:{value:''},
 bubbles:[],statuses:[],exitPrompts:0,
 addBubble(text,role){routeContext.bubbles.push({text,role})},saveActiveHistory(){},
 setStatus(text){routeContext.statuses.push(text)},dialogText:(ro)=>ro,
 pocketExitPrompt(){routeContext.exitPrompts++}
};
vm.createContext(routeContext);
vm.runInContext('let pocketExitOpen=false;'+renderedScript.slice(exitIntentStart,exitIntentEnd)+
 renderedScript.slice(normalizeStart,normalizeEnd)+renderedScript.slice(routeRuntimeStart,routeRuntimeEnd)+submitPrelude+
 ';globalThis.routeExit=pocketRouteExitCommand;globalThis.submitExit=submitMessage;globalThis.isExitCommand=isEvaExitCommandClient;globalThis.exitCommands=POCKET_EXIT_COMMANDS;',routeContext);
assert.deepEqual(Object.keys(routeContext.exitCommands).sort(),options,'The actual rendered client embeds all Settings command languages');
for(const language of options){
 routeContext.state.language=language;routeContext.state.currentView='assistant';
 const commands=routeContext.exitCommands[language];
 assert.ok(commands?.length,language+' has direct close commands');
 for(const phrase of commands)
  assert.equal(routeContext.isExitCommand(phrase),true,language+' local command recognized: '+phrase);
 const command=commands[0];routeContext.inputEl.value=command;routeContext.state.busy=true;
 await routeContext.submitExit({fromVoice:language==='en'});
 assert.equal(routeContext.exitPrompts,options.indexOf(language)+1,language+' typed/spoken command opens the local prompt even while a request is marked busy');
 assert.equal(routeContext.bubbles.at(-1)?.text,command,language+' command reaches the shared assistant UI');
 assert.equal(routeContext.inputEl.value,'',language+' exit command is consumed locally before backend submission');
}
routeContext.state.language='hy';
assert.equal(routeContext.isExitCommand('Eva, please close the app.'),true,'An English close phrase also works when another Settings language is selected');
assert.equal(routeContext.isExitCommand('close the chat'),false,'Conversation close is not an app-exit command');
assert.equal(routeContext.isExitCommand('Schließ das Fenster'),false,'Closing another window is not an app-exit command');
routeContext.state.currentView='module';
assert.equal(routeContext.routeExit('Close the app'),false,'Other modules do not accidentally trigger app exit');
assert.equal(routeContext.exitPrompts,options.length,'Only Assistant/Home close requests open the exit prompt');
assert.ok(renderedRouteCall>=renderedSubmitStart&&renderedBusyGuard>renderedRouteCall,
 'Typed and recognized voice exit commands are routed before busy/network checks');
assert.ok(renderedScript.includes('if(data.requires_exit_confirmation===true){')&&
 renderedScript.includes("setStatus(dialogText('Confirmă închiderea aplicației.','Confirm closing the app.'));pocketExitPrompt()"),
 'A backend exit intent is also converted into the same local confirmation flow, not a dead-end reply');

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
 state:{language:'fr',currentView:'assistant',voiceMode:true,dictationMode:true,messages:[]},
 inputEl:{value:''},bubbles:[],statuses:[],
 addBubble(text,role){flowContext.bubbles.push({text,role})},saveActiveHistory(){},
 setStatus(text){flowContext.statuses.push(text)},
 pocketSpeechLocale:lang=>speechLocales[lang]||lang,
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
vm.runInContext(renderedScript.slice(exitIntentStart,exitIntentEnd)+source.slice(flowStart,flowEnd)+
 renderedScript.slice(normalizeStart,normalizeEnd)+renderedScript.slice(routeRuntimeStart,routeRuntimeEnd)+submitPrelude+
 source.slice(dispatchStart,dispatchEnd)+`\n
 globalThis.routeExit=pocketRouteExitCommand;
 globalThis.isExitCommand=isEvaExitCommandClient;
 globalThis.exitCommands=POCKET_EXIT_COMMANDS;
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
flowContext.actualSubmitMessage=flowContext.submitMessage;
flowContext.submitMessage=options=>{
 const text=flowContext.inputEl.value;
 assistantVoiceSubmissions.push({text,fromVoice:options?.fromVoice===true});
 return flowContext.actualSubmitMessage(options);
};
const deliver=data=>flowContext.window.pocketAndroidVoiceResult(data);
function beginListening(language){
 flowContext.state.language=language;
 flowContext.openExitFlow();
 deliver({mode:'tts',status:'done'});
 deliver({mode:'exit',status:'listening'});
 const listen=voiceBridgeMessages.findLast(message=>message.action==='listen');
 assert.ok(listen,'TTS completion starts Android recognition');
 assert.equal(listen.mode,'exit');
 assert.equal(listen.language,speechLocales[language],language+' Android recognition uses the selected Settings locale');
}
function fireTimer(ms){
 const entry=[...pendingExitTimers.entries()].find(([,timer])=>timer.ms===ms);
 assert.ok(entry,'Expected exit timer '+ms+'ms to be pending');
 pendingExitTimers.delete(entry[0]);entry[1].callback();
}
function startSpokenExitCommand(language,command){
 flowContext.state.language=language;flowContext.state.currentView='assistant';
 flowContext.state.voiceMode=true;flowContext.state.dictationMode=false;flowContext.state.busy=true;flowContext.state.messages=[];
 const bridgeStart=voiceBridgeMessages.length;
 deliver({mode:'voice',status:'recognized',text:command});
 assert.deepEqual(assistantVoiceSubmissions.at(-1),{text:command,fromVoice:true},language+' Android transcript reaches submitMessage as voice input');
 assert.equal(flowContext.exitFlowIsOpen(),true,language+' spoken close command opens the real confirmation prompt');
 const spoken=voiceBridgeMessages.slice(bridgeStart).findLast(message=>message.action==='speak');
 parserContext.state.language=language;
 assert.ok(spoken,language+' localized confirmation question is spoken');
 assert.equal(spoken.language,speechLocales[language],language+' question TTS uses the Settings locale');
 assert.equal(spoken.text,parserContext.exitQuestion(),language+' spoken question matches the localized prompt');
 deliver({mode:'tts',status:'done'});deliver({mode:'exit',status:'listening'});
 const listen=voiceBridgeMessages.findLast(message=>message.action==='listen');
 assert.ok(listen,language+' prompt starts native voice confirmation');
 assert.equal(listen.language,speechLocales[language],language+' confirmation recognition uses the Settings locale');
}

// End-to-end typed/spoken intent -> local prompt -> localized yes/no -> Android
// navigation bridge. A positive answer removes the task; a negative never does.
for(const language of options){
 const command=POCKET_EXIT_COMMANDS[language][0];
 const answers=parserContext.exitAnswers[language];
 const closeCount=navigationMessages.length;
 startSpokenExitCommand(language,command);
 deliver({mode:'exit',status:'recognized',text:answers.close[0]});
 assert.equal(navigationMessages.length,closeCount+1,language+' affirmative voice answer reaches native task removal');
 assert.equal(navigationMessages.at(-1),'exit',language+' affirmative action is the native exit command');
 assert.equal(flowContext.exitFlowIsOpen(),false,language+' native acknowledgement closes the confirmation prompt');
 assert.equal(voiceBridgeMessages.at(-1).action,'stop',language+' successful exit stops Android recognition');
 const noCount=navigationMessages.length;
 startSpokenExitCommand(language,command);
 deliver({mode:'exit',status:'recognized',text:answers.stay[0]});
 assert.equal(navigationMessages.length,noCount,language+' negative answer never requests task removal');
 assert.equal(flowContext.exitFlowIsOpen(),false,language+' negative answer dismisses the prompt and stays in the app');
}

autoAckNativeExit=true;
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
assert.equal(flowContext.exitFlowIsOpen(),true,'The recognized Assistant transcript immediately opens local exit confirmation');
flowContext.closeExitPrompt();

// Exercise repeated prompt openings and locale-specific yes/no controls using
// the same DOM buttons after every Settings language change.
let reusedButtons=null;
for(const language of options){
 flowContext.state.language=language;
 flowContext.state.voiceMode=true;flowContext.state.dictationMode=true;
 const speechStopsBefore=exitPromptSpeechStops;
 flowContext.openExitPrompt();
 const buttons=flowContext.getExitButtons();
 assert.ok(buttons,'Exit controls are created for '+language);
 if(reusedButtons)assert.strictEqual(buttons,reusedButtons,'Exit buttons are reused between locale changes');
 reusedButtons=buttons;
 const answers=parserContext.exitAnswers[language];
 assert.deepEqual(Array.from(flowContext.getExitButtonLabels()),[answers.stay[0],answers.close[0]],
  language+' refreshes both yes/no buttons in the selected language');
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
