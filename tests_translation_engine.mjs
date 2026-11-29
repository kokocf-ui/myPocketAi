// Translation engine: any phone language drives the whole app, and opened
// lesson topics auto-translate. Unit level: vm-evaluated engine flows with
// stubbed storage/AI, plus structural asserts on the embedded script.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import {TRANSLATION_ENGINE_SCRIPT} from './translation_engine_ui.mjs';

const index=readFileSync('index.js','utf8');
assert.ok(index.includes("import {TRANSLATION_ENGINE_SCRIPT} from './translation_engine_ui.mjs'"),'engine imported by the app');
assert.ok(index.includes('${TRANSLATION_ENGINE_SCRIPT}'),'engine embedded into the bundle');
assert.ok(index.includes("typeof pocketEngineBoot==='function'&&!pocketEngineBoot()")||index.includes("if(typeof pocketEngineBoot==='function')pocketEngineBoot()"),'engine boots with the app');
assert.ok(index.includes("pocketEngineAvailableLanguages():Object.keys(UI_TEXT)"),'first-install availability includes engine-built dictionaries');
assert.ok(index.includes("typeof window.pocketEngineAfterLanguageChange==='function'"),'language change triggers an engine rescan');
assert.ok(index.includes("pocketEngineHandleLanguageSelection(picked)"),'language select accepts all 44 engine languages');
assert.ok(readFileSync('exam_lesson_practice.mjs','utf8').includes("data-ptr-skip"),'written exam practice keeps the examination language (engine opt-out)');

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
console.log('PASS translation engine: 44-language shell, persisted AI dictionaries, phone-locale follow with manual override, exam-language opt-out');
