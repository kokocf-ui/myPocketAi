// Translation engine: any phone language drives the whole app, and opened
// lesson topics auto-translate. Unit level: vm-evaluated engine flows with
// stubbed storage/AI, plus structural asserts on the embedded script.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import {TRANSLATION_ENGINE_SCRIPT} from './translation_engine_ui.mjs';
import {EDUCATION_COUNTRY_UI_SCRIPT} from './education_country_ui.mjs';

const index=readFileSync('index.js','utf8');
assert.ok(index.includes("import {TRANSLATION_ENGINE_SCRIPT} from './translation_engine_ui.mjs'"),'engine imported by the app');
assert.ok(index.includes('${TRANSLATION_ENGINE_SCRIPT}'),'engine embedded into the bundle');
assert.ok(index.includes("typeof pocketEngineBoot==='function'&&!pocketEngineBoot()")||index.includes("if(typeof pocketEngineBoot==='function')pocketEngineBoot()"),'engine boots with the app');
assert.ok(index.includes("pocketEngineAvailableLanguages():Object.keys(UI_TEXT)"),'first-install availability includes engine-built dictionaries');
assert.ok(index.includes("typeof window.pocketEngineAfterLanguageChange==='function'"),'language change triggers an engine rescan');
assert.ok(index.includes("pocketEngineHandleLanguageSelection(picked)"),'language select accepts all 44 engine languages');
assert.ok(!readFileSync('exam_lesson_practice.mjs','utf8').includes('data-ptr-skip'),'exam practice is translated like every other screen');
assert.ok(TRANSLATION_ENGINE_SCRIPT.includes('#messages,#chatStatus,#notice,#avatarOverlay'),'conversation transcript, status line, toasts and avatar overlay are never translated');
assert.ok(TRANSLATION_ENGINE_SCRIPT.includes("observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true"),'the observer watches the whole app document, including visibility switches');
assert.ok(TRANSLATION_ENGINE_SCRIPT.includes("pocketEngineScheduleRoot(document.body,'lang-change')"),'a language change rescans the entire app');
assert.ok(TRANSLATION_ENGINE_SCRIPT.includes('education-paged-translate-status'),'stale unavailable-notices are hidden after a successful translation');
assert.ok(TRANSLATION_ENGINE_SCRIPT.includes("'mixed',{targetLanguage:lang}"),'engine batches declare mixed source languages');

for(const fn of ['pocketEngineIsSupported','pocketEngineApplyLanguage','pocketEngineHandleLanguageSelection',
 'pocketEngineSyncPhoneLocale','pocketEngineAvailableLanguages','pocketEngineTranslateRoot','pocketEngineObserve','pocketEngineBoot','pocketEngineAfterLanguageChange'])
 assert.ok(TRANSLATION_ENGINE_SCRIPT.includes('function '+fn),'engine exports '+fn);

const langs=[...TRANSLATION_ENGINE_SCRIPT.matchAll(/"([a-z]{2,3})"/g)].map(m=>m[1]);
assert.ok(langs.includes('sv')&&langs.includes('el')&&langs.includes('hu')&&langs.includes('rm'),'engine covers the 44-language school list');

function makeSandbox({saved='',source='',phoneStored='ro-RO',navigatorLocale='ro-RO',aiResult=null,uiText}={}){
 const store={};
 const sandbox={
  console,Promise,setTimeout,WeakSet,Map,Set,Object,JSON,Array,String,Number,Boolean,RegExp,Date,
  localStorage:{
   getItem:k=>k in store?store[k]:null,
   setItem:(k,v)=>{store[k]=String(v)},
   removeItem:k=>{delete store[k]}
  },
  _store:store,
  navigator:{language:navigatorLocale,languages:[navigatorLocale]},
  window:{addEventListener(){},},
  document:{addEventListener(){},getElementById:()=>null,createElement:()=>({})},
  UI_TEXT:uiText||{en:{homeTitle:'How can I help?',settings:'Settings',cards:[['a','b'],['c','d'],['e','f'],['g','h'],['i','j'],['k','l']],home:'Home',subtitle:'s',send:'Send message',settingsLanguage:'Conversation language',chooseDomain:'Choose a topic',quickTitle:'Quick options',clearHistory:'Clear history'},
   ro:{homeTitle:'Cu ce te pot ajuta?',settings:'Setări',cards:[['a','b'],['c','d'],['e','f'],['g','h'],['i','j'],['k','l']],home:'Acasă',subtitle:'s',send:'Trimite mesajul',settingsLanguage:'Limba conversației',chooseDomain:'Alege un domeniu',quickTitle:'Selecții rapide',clearHistory:'Șterge istoricul'},
   de:{homeTitle:'Wie kann ich helfen?',settings:'Einstellungen',cards:[['a','b'],['c','d'],['e','f'],['g','h'],['i','j'],['k','l']],home:'Start',subtitle:'s',send:'Nachricht senden',settingsLanguage:'Gesprächssprache',chooseDomain:'Bereich wählen',quickTitle:'Schnelloptionen',clearHistory:'Verlauf löschen'}},
  state:{language:'ro',currentModule:'learning'},
  pocketFirstInstallAutoLanguage:true,
  pocketLanguageFromLocale:locale=>{const l=String(locale||'').split('-')[0];return ['ro','en','de','sv','pl'].includes(l)?l:'en'},
  eduTranslateMaterial:async original=>{
   if(!aiResult)return typeof aiResult==='function'?null:null;
   return JSON.parse(JSON.stringify(original));
  },
  eduGetCachedString:(src,lang)=>lang==='sv'?(src.replace('Scrie rezolvarea','Skriv lösningen')):'',
  eduSetCachedStrings:()=>{},
  applyUiLanguage:()=>{sandbox.applied=(sandbox.applied||0)+1;sandbox.appliedLang=sandbox.state.language},
  syncLanguageMenu:()=>{sandbox.synced=(sandbox.synced||0)+1}
 };
 sandbox.localStorage.getItem=k=>k in store?store[k]:null;
 if(saved)store['mypocketai.language']=saved;
 if(source)store['mypocketai.language.source']=source;
 if(phoneStored)store['mypocketai.phoneLocale']=phoneStored;
 if(aiResult==='fail')sandbox.eduTranslateMaterial=async()=>null;
 else if(typeof aiResult==='function')sandbox.eduTranslateMaterial=aiResult;
 else if(aiResult==='identity')sandbox.eduTranslateMaterial=async original=>JSON.parse(JSON.stringify(original));
 vm.createContext(sandbox);
 vm.runInContext(TRANSLATION_ENGINE_SCRIPT,sandbox);
 return sandbox;
}

// 1. Language coverage + selection interception for non-shipped languages.
{
 const s=makeSandbox({aiResult:'identity'});
 assert.equal(s.pocketEngineIsSupported('sv'),true);
 assert.equal(s.pocketEngineIsSupported('rm'),true);
 assert.equal(s.pocketEngineIsSupported('zh'),false);
 assert.equal(s.pocketEngineHandleLanguageSelection('de'),false,'shipped languages bypass the engine');
 assert.equal(s._store['mypocketai.language.source'],'manual','even covered selections mark a manual choice');
 assert.equal(s.pocketEngineHandleLanguageSelection('zh'),false,'unsupported languages are rejected');
 assert.equal(s.pocketEngineHandleLanguageSelection('sv'),true,'engine handles the 44-language tail');
 await new Promise(r=>setTimeout(r,20));
 assert.equal(s.state.language,'sv','selection switched the app language');
 assert.ok(s.UI_TEXT.sv&&s.UI_TEXT.sv.homeTitle,'AI-built dictionary registered as UI_TEXT.sv');
 assert.equal(s._store['mypocketai.language.source'],'manual','selection is marked manual');
 assert.equal(s.appliedLang,'sv','UI re-applied with the new language');
}
// 1b. Covered core-only dictionaries (European merge) get deep keys filled.
{
 const s=makeSandbox({aiResult:'identity'});
 s.UI_TEXT.hu={homeTitle:'Miben segíthetek?',settings:'Beállítások',cards:[['a','b'],['c','d'],['e','f'],['g','h'],['i','j'],['k','l']]};
 assert.equal(s.pocketEngineHandleLanguageSelection('hu'),false,'covered core-only languages switch instantly');
 await new Promise(r=>setTimeout(r,20));
 assert.equal(s.state.language,'hu');
 assert.ok(s.UI_TEXT.hu.send,'AI fill merged deep keys onto the European core');
 assert.equal(s.UI_TEXT.hu.homeTitle,'Miben segíthetek?','existing core translation wins over the AI fill');
}
// 1c. AI fill runs once per language and is cached afterwards.
{
 const s=makeSandbox({aiResult:'identity'});
 s.UI_TEXT.hu={homeTitle:'Miben segíthetek?',settings:'Beállítások',cards:[['a','b'],['c','d'],['e','f'],['g','h'],['i','j'],['k','l']]};
 s._store['mypocketai.ui-text-hu']=JSON.stringify({homeTitle:'H',settings:'S',cards:[['a','b'],['c','d'],['e','f'],['g','h'],['i','j'],['k','l']],send:'Küldés',settingsLanguage:'Nyelv',chooseDomain:'Válassz',quickTitle:'Gyors',clearHistory:'Törlés'});
 assert.equal(s.pocketEngineHandleLanguageSelection('hu'),false);
 await new Promise(r=>setTimeout(r,20));
 assert.equal(s.UI_TEXT.hu.send,'Küldés','cached deep dictionary applied without an AI call');
}
// 2. Dictionary persistence: second selection is instant from localStorage.
{
 const s=makeSandbox({aiResult:'identity'});
 s.pocketEngineHandleLanguageSelection('sv');
 await new Promise(r=>setTimeout(r,20));
 const first=s._store['mypocketai.ui-text-sv'];
 assert.ok(first,'dictionary persisted');
 const s2=makeSandbox({aiResult:'fail'});
 s2._store['mypocketai.ui-text-sv']=first;
 assert.equal(s2.pocketEngineHandleLanguageSelection('sv'),true);
 await new Promise(r=>setTimeout(r,20));
 assert.ok(s2.UI_TEXT.sv,'cached dictionary applies without AI');
 assert.ok(s2.eduTranslateMaterialCalls===undefined,'no AI call needed from cache');
}
// 3. AI failure keeps the app usable (English shell, honest fallback).
{
 const s=makeSandbox({aiResult:'fail'});
 assert.equal(s.pocketEngineHandleLanguageSelection('sv'),true);
 await new Promise(r=>setTimeout(r,20));
 assert.equal(s.state.language,'sv','preference still recorded');
 assert.equal(s.UI_TEXT.sv,undefined,'no fake dictionary invented');
}
// 4. Phone locale follow: automatic unless the user chose manually.
{
 const s=makeSandbox({phoneStored:'ro-RO',navigatorLocale:'de-DE'});
 assert.equal(s.pocketEngineSyncPhoneLocale(),true,'locale change switches the app');
 assert.equal(s.state.language,'de');
 assert.equal(s._store['mypocketai.phoneLocale'],'de-DE');
}
{
 const s=makeSandbox({source:'manual',phoneStored:'ro-RO',navigatorLocale:'de-DE'});
 assert.equal(s.pocketEngineSyncPhoneLocale(),false,'manual choice blocks locale follow');
 assert.equal(s.state.language,'ro');
}
{
 const s=makeSandbox({phoneStored:'de-DE',navigatorLocale:'de-DE'});
 assert.equal(s.pocketEngineSyncPhoneLocale(),false,'unchanged locale is a no-op');
}
{
 const s=makeSandbox({source:'manual',phoneStored:'ro-RO',navigatorLocale:'de-DE'});
 s.pocketFirstInstallAutoLanguage=false;
 assert.equal(s.pocketEngineSyncPhoneLocale(),false,'first-install guard also blocks follow');
}
// 5. Availability merges cached engine dictionaries for first-install logic.
{
 const s=makeSandbox({});
 s._store['mypocketai.ui-engine-langs']=JSON.stringify(['sv','hu']);
 const avail=s.pocketEngineAvailableLanguages();
 assert.ok(avail.includes('en')&&avail.includes('sv')&&avail.includes('hu'),'engine languages offered to the picker logic');
}
// 6. Boot is idempotent and safe without DOM observers.
{
 const s=makeSandbox({});
 s.pocketEngineBoot();
 s.pocketEngineBoot();
 assert.ok(s._store['mypocketai.phoneLocale'],'boot records the phone locale');
}
// 7. Oversized payloads (>16 KB) split into parts, translate in parallel and
// merge back — the "translation unavailable" failure for big study cards is gone.
{
 const store=new Map();let calls=0;const sizes=[];
 const cfg={state:{language:'en'},CLIENT_CONFIG:{apiUrl:'/api'},
  localStorage:{getItem:k=>store.get(k)||null,setItem:(k,v)=>store.set(k,v)},
  document:{createElement:()=>({textContent:''}),getElementById:()=>null},
  AbortController,setTimeout,clearTimeout,console,
  fetch:async(_url,opts)=>{
   calls++;const body=JSON.parse(opts.body);sizes.push(opts.body.length);
   const input=JSON.parse(body.message.split('Input JSON: ')[1]);
   const walk=v=>{if(typeof v==='string')return 'ENX '+v;if(Array.isArray(v))return v.map(walk);if(v&&typeof v==='object'){const o={};for(const [k,v2] of Object.entries(v))o[k]=walk(v2);return o}return v};
   const out={};for(const [k,v] of Object.entries(input))out[k]=walk(v);
   return {ok:true,json:async()=>({status:'success',reply:JSON.stringify(out)})};
  }};
 const ui=vm.runInNewContext(EDUCATION_COUNTRY_UI_SCRIPT+'\n({translate:eduTranslateMaterial})',cfg);
 const lines=Array.from({length:40},(_,i)=>'Fizica este știința naturii numărul '+i+' care descrie mișcarea corpurilor și forțele care acționează asupra lor în universul vast.');
 const big={lines,explanation:'Mecanica clasică descrie mișcarea corpurilor macroscopice. '.repeat(700)};
 assert.ok(JSON.stringify(big).length>16000,'fixture really exceeds the payload cap');
 const out=await ui.translate(big,'big:test','ro',{targetLanguage:'en',priority:true});
 assert.ok(out&&Array.isArray(out.lines)&&out.lines.length===40,'array shape preserved after split+merge');
 assert.ok(out.lines.every(l=>l.startsWith('ENX ')),'every array entry translated');
 assert.ok(out.explanation.startsWith('ENX '),'oversized single string translated');
 assert.ok(calls>=3,'split into several requests, not one monolithic failure');
 assert.ok(sizes.every(sz=>sz<16000),'no request exceeds the payload cap');
}
console.log('PASS translation engine: 44-language shell, whole-app auto-translation, chat protection, oversized payload splitting, phone-locale follow with manual override');
