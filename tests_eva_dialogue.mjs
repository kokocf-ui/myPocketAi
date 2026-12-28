import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFileSync} from 'node:fs';
import app from './index.js';
import {classifyEvaTurn,isEvaExitRequest,evaConversationHistory,evaDialogueSystem,cleanEvaReply} from './eva_dialogue.mjs';
import {POCKET_EXIT_COMMANDS} from './pocket_exit_intent.mjs';
import worker from './backend.js';

const conversation=[
 ['Bună, frumoaso! Cum te cheamă și ce fel de asistentă ești?','identity'],
 ['Eva, cred că ești cam obraznică. Mă contrazici dacă spun o prostie?','banter'],
 ['Și dacă mă supăr pe tine, cum mă împaci?','feedback'],
 ['Nu prea m-ai convins. Parcă vorbești dintr-o carte. Încearcă să fii mai naturală!','feedback'],
 ['Eva, despre ce te-am tachinat mai devreme?','feedback'],
 ['Mulțumesc, Eva!','courtesy'],
 ['Mulțumesc încă o dată! 😂','courtesy'],
 ['Salut!','greeting'],
 ['Salut Eva!','greeting'],
 ['Eva!','greeting'],
 ['Eva, ai un minut?','banter'],
 ['Eva, ce faci dacă te invit la o cafea?','banter'],
 ['Eva, iar faci pe deșteapta? 😂','banter'],
 ['Eva, știi la ce mă gândesc?','banter'],
 ['Ce faci?','banter'],
 ['Cum te simți?','banter'],
 ['Ai chef de o glumă?','banter'],
 ['Dar dacă te invit la o cafea?','banter'],
 ['Ții minte ce ți-am spus mai devreme?','feedback'],
 ['Ce mai zici?','banter'],
 ['Hai să vorbim puțin.','banter'],
 ['Spune-mi o glumă!','banter'],
 ['Dar tu?','banter'],
 ['Eva, ești proastă!','boundary'],
 ['Eva, vreau să închid aplicația.','device_control'],
 ['Închide aplicația','device_control']
];
for(const [value,act] of conversation){
 const kind=classifyEvaTurn(value,{module:'assistant'});
 assert.ok(kind,value+' should be conversational');
 assert.equal(kind.speech_act,act,value);
}
const tasks=[
 'Eva, vreau să merg la Victoria Underground cu mașina.',
 'Salut, Eva! Cum ajung la Victoria?',
 'Eva, caută restaurante lângă mine.',
 'Eva, arată-mi hotelurile din Londra.',
 'Eva, dă-mi 3 rețete de guacamole.',
 'Eva, ce este RAM?',
 'Eva, ce știi despre Marin Preda?',
 'Aldi','Victoria Underground','EVA Air','Unde este gara?',
 'Eva, găsește-mi o farmacie.',
 'Eva, poți să-mi arăți restaurante în jurul meu?',
 'Salut, unde este Aldi?',
 'Salut! Cum e vremea în Londra?',
 'Nu ne-am văzut de mult, cum mai ești? Spune-mi și ce este un haiku.',
 'Mulțumesc, dar explică-mi mai mult.',
 'Thanks, but tell me more.',
 'Ești pregătită să pleci?'
];
for(const value of tasks)assert.equal(classifyEvaTurn(value,{module:'assistant'}),null,
 'Actual tasks and bare place names must retain their original routing: '+value);
assert.equal(classifyEvaTurn('Eva, ești obraznică!',{module:'travel'}),null,
 'Do not intercept dedicated travel modules');
assert.equal(isEvaExitRequest('Eva, vreau să închid aplicația.'),true);
assert.equal(isEvaExitRequest('Eva, vreau să închid ușa.'),false);
assert.equal(isEvaExitRequest('Fermer l’application'),true);
assert.equal(isEvaExitRequest('Je veux quitter l’app'),true);
assert.equal(isEvaExitRequest('Fermer la conversation'),false);
for(const phrase of ['App schließen','Schließe die App','Bitte beende die Anwendung','Ich möchte die App schließen'])
 assert.equal(isEvaExitRequest(phrase),true,'German app-exit command: '+phrase);
assert.equal(isEvaExitRequest('Schließ das Fenster'),false);
for(const [language,phrases] of Object.entries(POCKET_EXIT_COMMANDS)){
 for(const phrase of phrases){
  assert.equal(isEvaExitRequest(phrase),true,language+' backend exit intent: '+phrase);
  assert.deepEqual(classifyEvaTurn(phrase,{module:'assistant'}),{kind:'exit',speech_act:'device_control'},
   language+' backend classifies a local exit command');
 }
}
for(const phrase of ['Close the chat','Fermer la conversation','Schließ das Fenster','Tell me how to close an app','Da','Oui'])
 assert.equal(isEvaExitRequest(phrase),false,'Do not mistake unrelated text for an app exit: '+phrase);
assert.deepEqual(classifyEvaTurn('Fermer l’application',{module:'assistant'}),{kind:'exit',speech_act:'device_control'});
assert.deepEqual(classifyEvaTurn('Schließe die App',{module:'assistant'}),{kind:'exit',speech_act:'device_control'});
assert.match(evaDialogueSystem('ro','boundary'),/ironie isteață/);
assert.match(evaDialogueSystem('ro','feedback'),/în loc să explici teoria/);
const romanianDialogueSystem=evaDialogueSystem('ro','greeting');
assert.match(romanianDialogueSystem,/mulțumesc că ai întrebat/);
assert.match(romanianDialogueSystem,/îți mulțumesc pentru întrebare/i);
assert.match(romanianDialogueSystem,/nu folosi forma „mulțumindu-te”/);

// The Romanian wellbeing greeting must use the local, natural wording rather
// than trusting a generated gerund construction from the model.
const savedFetch=globalThis.fetch;
let unexpectedFetches=0,wellbeingModelCalls=0;
globalThis.fetch=async()=>{unexpectedFetches++;throw Error('No network expected for conversational greeting')};
let wellbeingResponse;
try{
 wellbeingResponse=await worker.fetch(new Request('https://test.example/api/chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({
  message:'Nu ne-am văzut de mult, cum mai ești?',module:'assistant',language:'ro',
  user_profile:{preferred_name:'Costi',age:34,sex:'male'}
 })}),{AI:{run:async()=>{
  wellbeingModelCalls++;
  return {response:'Salut, Costi! Sunt pregătită să vorbim. Mă simt bine, mulțumindu-te pentru întrebare.'};
 }}});
}finally{globalThis.fetch=savedFetch}
const wellbeingData=await wellbeingResponse.json();
assert.equal(wellbeingResponse.status,200,JSON.stringify(wellbeingData));
assert.equal(wellbeingData.reply,'Salut, Costi! Sunt aici și gata să vorbim, mulțumesc că ai întrebat. Mă bucur să reluăm conversația. Tu cum mai ești? 😊');
assert.doesNotMatch(wellbeingData.reply,/mulțumindu-te/u);
assert.equal(Object.hasOwn(wellbeingData,'ai_generated'),false,'Internal generation metadata stays hidden');
assert.equal(wellbeingModelCalls,0,'The phrasing should not depend on variable model output');
assert.equal(unexpectedFetches,0,'A social wellbeing greeting must not contact external providers');

// A plain greeting must not be mistaken for the explicit wellbeing question.
let greetingModelCalls=0,greetingNetworkCalls=0,greetingResponse;
const greetingFetch=globalThis.fetch;
globalThis.fetch=async()=>{greetingNetworkCalls++;throw Error('No network expected for a simple greeting')};
try{
 greetingResponse=await worker.fetch(new Request('https://test.example/api/chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({
  message:'Salut!',module:'assistant',language:'ro'
 })}),{AI:{run:async()=>{
  greetingModelCalls++;
  return {response:'Mă simt bine, mulțumesc că ai întrebat.'};
 }}});
}finally{globalThis.fetch=greetingFetch}
const greetingData=await greetingResponse.json();
assert.equal(greetingResponse.status,200,JSON.stringify(greetingData));
assert.equal(greetingData.reply,'Salut! Cu ce te pot ajuta azi?');
assert.equal(greetingData.conversation_intent,'eva_greeting');
assert.equal(Object.hasOwn(greetingData,'ai_generated'),false,'Internal generation metadata stays hidden');
assert.doesNotMatch(greetingData.reply,/mă simt|mulțumesc că ai întrebat/iu);
assert.equal(greetingModelCalls,0,'A standalone greeting should not depend on model output');
assert.equal(greetingNetworkCalls,0,'A standalone greeting must not contact external providers');

// If the dialogue model fails, show a short, honest local message instead of
// returning HTTP 503 that the mobile client would replace with a generic error.
let unavailableModelCalls=0,unavailableNetworkCalls=0,unavailableResponse;
const unavailableFetch=globalThis.fetch;
globalThis.fetch=async()=>{unavailableNetworkCalls++;throw Error('No network expected for model-outage fallback')};
try{
 unavailableResponse=await worker.fetch(new Request('https://test.example/api/chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({
  message:'Eva, ai un minut?',module:'assistant',language:'ro'
 })}),{AI:{run:async()=>{unavailableModelCalls++;throw Error('simulated_provider_outage')}}});
}finally{globalThis.fetch=unavailableFetch}
const unavailableData=await unavailableResponse.json();
assert.equal(unavailableResponse.status,200,JSON.stringify(unavailableData));
assert.equal(unavailableData.status,'success');
assert.equal(unavailableData.conversation_intent,'eva_banter');
assert.equal(unavailableData.conversation_fallback,'ai_unavailable');
assert.match(unavailableData.reply,/temporar|câteva momente/u);
assert.equal(unavailableModelCalls,1,'Do not retry or switch providers for this local social fallback');
assert.equal(unavailableNetworkCalls,0,'A dialogue fallback must not start web research');

const history=[
 {role:'user',content:'Eva, cred că ești cam obraznică.'},
 {role:'assistant',content:'Măcar nu te las să te plictisești.'},
 {role:'user',content:'Și dacă mă supăr pe tine, cum mă împaci?'},
 {role:'assistant',content:'Cu o glumă bună și un răspuns mai atent.'},
 {role:'user',content:'Eva, despre ce te-am tachinat mai devreme?'}
];
const relevant=evaConversationHistory(history,history.at(-1).content,'feedback');
assert.ok(relevant.some(x=>x.content.includes('obraznică')),'Retain meaningful past user speech');
assert.equal(relevant.some(x=>x.content===history.at(-1).content),false,'Do not echo current message in history');
assert.equal(evaConversationHistory(history,'Mulțumesc, Eva!','greeting').length,0);
const verbose='M-am încurcat puțin. Am încercat să răspund prea lung. M-am încurcat puțin. Am încercat să răspund prea lung.';
const cleaned=cleanEvaReply(verbose);
assert.equal((cleaned.match(/M-am încurcat puțin/g)||[]).length,1);
assert.equal((cleaned.match(/Am încercat să răspund prea lung/g)||[]).length,1);
assert.ok(cleanEvaReply('O explicație foarte lungă. '.repeat(60)).length<=480);

const backend=readFileSync('backend.js','utf8');
const gate=backend.indexOf('const evaTurn=creativeEntryIntent.requested?null:classifyEvaTurn(message');
const recipe=backend.indexOf('const culinaryRequest=parseCulinaryRequest(taskRequestMessage)');
const namePlace=backend.indexOf('const localNameQuery=');
assert.ok(gate>0&&gate<recipe&&gate<namePlace,'Eva gate precedes recipe/location heuristics');
assert.match(backend,/requires_exit_confirmation:true/);
assert.match(backend,/web_search_status:'not_needed',location_received:false/);
assert.match(backend,/max_tokens:190,temperature:0\.62/);
assert.match(backend,/Sunt Eva, asistenta virtuală din myPocket AI/);

const html=await(await app.fetch(new Request('https://eva-dialogue.test/'))).text();
assert.match(html,/id="pocketUnifiedTitle">myPocket AI<\/strong>/,'The application retains its myPocket AI brand');
const script=html.match(/<script>([\s\S]*?)<\/script>/)?.[1];
assert.ok(script,'Frontend must render the inline script');
new vm.Script(script,{filename:'eva-frontend-boot.js'});
const exitIntentStart=script.indexOf('const POCKET_EXIT_COMMANDS=');
const exitIntentEnd=script.indexOf('const POCKET_LANGUAGES=',exitIntentStart);
const first=script.indexOf('function evaClientNormalize(value){');
const last=script.indexOf('function isCasualConversationReply(value){',first);
assert.ok(exitIntentStart>=0&&exitIntentEnd>exitIntentStart&&first>=0&&last>first);
const ctx=vm.createContext({});
vm.runInContext(script.slice(exitIntentStart,exitIntentEnd)+script.slice(first,last),ctx);
for(const text of [
 'Bună, frumoaso! Cum te cheamă și ce fel de asistentă ești?',
 'Eva, cred că ești cam obraznică.',
 'Și dacă mă supăr pe tine, cum mă împaci?',
 'Nu prea m-ai convins. Parcă vorbești dintr-o carte.',
 'Mulțumesc încă o dată!',
 'Eva, vreau să închid aplicația.',
 'Eva, ai un minut?',
 'Eva!',
 'Eva, ce faci dacă te invit la o cafea?',
 'Eva, iar faci pe deșteapta? 😂',
 'Eva, știi la ce mă gândesc?',
 'Ce faci?',
 'Cum te simți?',
 'Ai chef de o glumă?',
 'Dar dacă te invit la o cafea?',
 'Ții minte ce ți-am spus mai devreme?',
 'Ce mai zici?',
 'Hai să vorbim puțin.',
 'Spune-mi o glumă!',
 'Dar tu?'
])assert.equal(vm.runInContext('isEvaConversationClient('+JSON.stringify(text)+')',ctx),true,text);
for(const text of ['Aldi','Eva, vreau să merg la Victoria Underground',
 'Salut Eva, cum ajung la Victoria?','Eva, caută restaurante în Grays',
 'Eva, poți să-mi arăți restaurante în jurul meu?', 'Salut, unde este Aldi?', 'Cum ajung la Victoria Underground?', 'Ce este RAM?', 'Vreau să merg la Londra cu mașina.', 'Caută restaurante în apropiere.'])
 assert.equal(vm.runInContext('isEvaConversationClient('+JSON.stringify(text)+')',ctx),false,text);
for(const phrase of [
 'Închide aplicația','Vreau să închid aplicația','Eva, vreau să închid aplicația.',
 'Close app','Close the app','I want to close the app','Quit the app',
 'Fermer l’application','Ferme l’application','Je veux fermer l’application','Je voudrais quitter l’application',
 'App schließen','Schließe die App','Bitte beende die Anwendung','Ich möchte die App schließen'
])assert.equal(vm.runInContext('isEvaExitCommandClient('+JSON.stringify(phrase)+')',ctx),true,
 'Recognize a spoken app-exit command: '+phrase);
for(const [language,phrases] of Object.entries(POCKET_EXIT_COMMANDS))
 for(const phrase of phrases)
  assert.equal(vm.runInContext('isEvaExitCommandClient('+JSON.stringify(phrase)+')',ctx),true,
   language+' rendered browser recognizes '+phrase);
for(const phrase of ['Close the chat','Fermer la conversation','Schließ das Fenster','App öffnen','Da','Oui','Tell me how to close an app'])
 assert.equal(vm.runInContext('isEvaExitCommandClient('+JSON.stringify(phrase)+')',ctx),false,
  'Do not interpret unrelated speech as an app-exit command: '+phrase);
assert.ok(script.indexOf('if(pocketRouteExitCommand(message))return;')<script.indexOf('language_check_only:true'),
 'Handle explicit local exit commands before remote language validation');
// Only an explicit recall request reads a short excerpt from archived chat.
const recallFrom=script.indexOf('function pocketHistoryNormalize(s){');
const recallTo=script.indexOf('function archiveCurrentConversation(){',recallFrom);
assert.ok(recallFrom>0&&recallTo>recallFrom,'Bounded archived-chat recall helper exists');
const recallCtx=vm.createContext({state:{currentView:'assistant',history:[
 {messages:[
  {role:'user',text:'Eva, iar faci pe deșteapta?'},
  {role:'assistant',text:'Păi, de ce nu? Sunt pregătită să surprind!'},
  {role:'user',text:'Eva, ce faci dacă te invit la o cafea?'}
 ]}
]}});
vm.runInContext(script.slice(recallFrom,recallTo),recallCtx);
assert.equal(vm.runInContext("pocketRecallPreviousChat('Ce faci?').length",recallCtx),0,'Do not load prior chats for ordinary dialogue');
assert.ok(vm.runInContext("pocketRecallPreviousChat('Ții minte despre ce am glumit mai devreme?').length",recallCtx)>0,
 'Explicit recall includes recent archived banter');
assert.equal(vm.runInContext("pocketRecallPreviousChat('Ții minte despre ce am glumit mai devreme?')[0].content",recallCtx),
 'Eva, iar faci pe deșteapta?');
const archivalCtx=vm.createContext({state:{currentView:'assistant',history:[
 {id:300,date:'12 Nov 2026',messages:[{role:'user',text:'Un hotel în Manchester lângă centru'},{role:'assistant',text:'Recomandarea era să verificăm prețul actual.'}]},
 {id:200,date:'11 Nov 2026',messages:[{role:'user',text:'Am discutat despre transportul Oradea Cluj cu autocare.'},{role:'assistant',text:'Trebuie verificate orarele actuale.'}]}
]}});
vm.runInContext(script.slice(recallFrom,recallTo),archivalCtx);
const archivedSearch=vm.runInContext("pocketRecallPreviousChat('Caută în conversațiile noastre Oradea Cluj')",archivalCtx);
assert.equal(archivedSearch.length,2,'Select matching user + Eva exchange');
assert.match(archivedSearch[0].content,/Oradea/);
const manchesterCtx=vm.createContext({state:{currentView:'assistant',history:[
 {id:400,date:'12 Nov 2026',messages:[
  {role:'user',text:'Eva, pentru excursia mea la Manchester prefer să călătoresc cu trenul și să caut un hotel aproape de centru.'},
  {role:'assistant',text:'Sunt încântată să te ajut cu planificarea excursiei tale la Manchester!'}
 ]}
]}});
vm.runInContext(script.slice(recallFrom,recallTo),manchesterCtx);
const manchesterSearch=vm.runInContext("pocketRecallPreviousChat('Eva, caută în conversațiile noastre cum prefer să călătoresc la Manchester și în ce zonă vreau hotelul.')",manchesterCtx);
assert.ok(manchesterSearch.some(x=>x.content.includes('prefer să călătoresc cu trenul')&&x.content.includes('aproape de centru')),
 'Recover precise travel and hotel preferences from a saved chat');
const pastHotel=vm.runInContext("pocketRecallPreviousChat('Ce recomandări mi-ai dat anterior despre Manchester?')",manchesterCtx);
assert.ok(pastHotel.some(x=>x.content.includes('Manchester')),
 'Natural past recommendations must search archived local conversations');
const pastHotelMade=vm.runInContext("pocketRecallPreviousChat('Ce recomandări mi-ai făcut anterior despre Manchester?')",manchesterCtx);
assert.ok(pastHotelMade.some(x=>x.content.includes('trenul')&&x.content.includes('aproape de centru')),
 "Actual user phrasing retrieves preferences from saved conversations");
const localReply=vm.runInContext("pocketLocalHistoryReply(pocketRecallPreviousChat('Ce recomandări mi-ai făcut anterior despre Manchester?'))",manchesterCtx);
assert.match(localReply,/Am verificat conversația curentă|I checked the current conversation/,
 'Local answer has verifiable archive provenance');
assert.match(localReply,/trenul/);
assert.match(script,/const matches=pocketRecallPreviousChat\(message\);/,
 'Archive lookup must happen before backend/GPS routing');
assert.match(script,/const reply=pocketLocalHistoryReply\(matches\);/,
 'Matching archived evidence is answered locally, not reclassified by AI');
const followupCtx=vm.createContext({state:{currentView:'assistant',language:'ro',
 history:[{id:400,messages:[{role:'user',text:'Manchester: prefer trenul și un hotel aproape de centru.'}]}],
 messages:[{role:'user',text:'Ce recomandări mi-ai făcut anterior despre Manchester?'},
           {role:'assistant',text:'Nu am găsit.'}]
}});
vm.runInContext(script.slice(recallFrom,recallTo),followupCtx);
assert.match(vm.runInContext("pocketLocalHistoryReply(pocketRecallPreviousChat('Discuția este în istoric, verifică'))",followupCtx),/Manchester/,
 'Follow-up correction inherits the prior search topic without guessing');

assert.equal(vm.runInContext("pocketRecallPreviousChat('Uită-te în istoricul conversațiilor').length",manchesterCtx),0,
 'Topic-free history request does not upload unrelated archive messages');
assert.equal(vm.runInContext("pocketRecallPreviousChat('Ce faci?').length",manchesterCtx),0,
 'No automatic disclosure to ordinary chat');

// Recall must include an open, not-yet-archived conversation.
const openCtx=vm.createContext({state:{currentView:'assistant',language:'ro',
 history:[],messages:[
  {role:'user',text:'În Manchester prefer să călătoresc cu trenul şi să stau lângă centru.'},
  {role:'assistant',text:'Am reținut că preferi trenul și zona centrală.'}
 ]}});
vm.runInContext(script.slice(recallFrom,recallTo),openCtx);
const currentResult=vm.runInContext("pocketRecallPreviousChat('Ce recomandări mi-ai făcut anterior despre Manchester?')",openCtx);
assert.ok(currentResult.some(x=>x.content.includes('Manchester')&&x.source==='active'),
 'The currently open conversation must be included in local recall');
assert.match(vm.runInContext("pocketLocalHistoryReply(pocketRecallPreviousChat('Caută în istoricul nostru despre Dublin'))",openCtx),
 /nu am găsit o potrivire/i,'An absent local match must not turn into an invented answer');
assert.equal(vm.runInContext("pocketRecallPreviousChat('Caută hoteluri în Manchester').length",openCtx),0,
 'Normal destination/hotel research must never read personal archives');

// A real app restart must restore the last active conversation on device.
const persistenceFrom=script.indexOf("const HISTORY_KEY='mypocketai.history.v1';");
const persistenceTo=script.indexOf('function archiveCurrentConversation(){',persistenceFrom);
assert.ok(persistenceFrom>0&&persistenceTo>persistenceFrom,'Persistent local history block exists');
const sourceHelperFrom=script.indexOf('function assistantSourceText(');
const sourceHelperTo=script.indexOf('function assistantResponseSourceCopy()',sourceHelperFrom);
assert.ok(sourceHelperFrom>0&&sourceHelperTo>sourceHelperFrom,'External source metadata validator exists');
const storage=new Map();
const storageCtx=vm.createContext({
 state:{currentView:'assistant',language:'ro',messages:[
  {role:'user',text:'Manchester: doresc un hotel aproape de centru și merg cu trenul.'},
  {role:'assistant',text:'Am înțeles.',sources:[{title:'Manchester guide',url:'https://example.org/manchester',publishedDate:'2026-12-28',evidence_excerpt:'A short source excerpt.'}]}
 ],history:[]},
 URL,
 localStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v),removeItem:k=>storage.delete(k)},
 window:{addEventListener:()=>{}},
 document:{addEventListener:()=>{}}
});
vm.runInContext(script.slice(sourceHelperFrom,sourceHelperTo)+script.slice(persistenceFrom,persistenceTo),storageCtx);
vm.runInContext('saveActiveHistory()',storageCtx);
assert.ok(storage.has('mypocketai.history.active.v1'),'The active exchange is written to on-device storage');
assert.equal(JSON.parse(storage.get('mypocketai.history.active.v1')).messages[1].sources[0].url,'https://example.org/manchester','Source links are retained in local chat history');
vm.runInContext('state.messages=[];loadHistory()',storageCtx);
assert.equal(vm.runInContext('state.history[0].messages[1].sources[0].url',storageCtx),'https://example.org/manchester','Restored chats keep tappable source metadata');
assert.ok(vm.runInContext("pocketRecallPreviousChat('Ce recomandări mi-ai făcut anterior despre Manchester?')",storageCtx)
 .some(x=>x.content.includes('aproape de centru')&&x.source==='saved'),
 'Recovered active chat is searchable as archived device history');
assert.equal(storage.has('mypocketai.history.active.v1'),false,
 'A recovered snapshot is consumed to avoid duplicate startup restoration');

assert.equal(archivedSearch[0].conversation_id,'200','Retain archive source id');
assert.equal(vm.runInContext("pocketRecallPreviousChat('Caută trenuri în Oradea')",archivalCtx).length,0,
 'Ordinary research never uploads archived text');
assert.match(script,/const recentLimit=priorChat\.length\?/,
 'Archived recall reserves context slots instead of being truncated by current turns');

assert.match(script,/function showView\(name\)\{document\.getElementById\('pocketStandaloneChoices'\)\?\.remove\(\)/,
 'Navigating Home or Settings closes standalone weather choices');
assert.match(script,/state\.assistantStructuredDestination=false;closeLongChoice\(\);cancelTransitAccess/,
 'Navigation also clears stale modal routing state');
assert.match(script,/if\(pocketRouteExitCommand\(message\)\)return;/,
 'Assistant routes typed and voice exit requests through the local confirmation flow');
assert.match(script,/if\(!\['home','assistant'\]\.includes\(state\.currentView\)\)return false;/,
 'Exit panel must open from the Assistant screen too');
console.log('PASS Eva E1 dialogue routing, no GPS for banter, anti-repeat, and native exit from chat');
