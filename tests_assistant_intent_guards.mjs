// Intent guards around the assistant:
// - research/document/product requests are never hijacked into the journey
//   planner (the "BMW PDF for sale in the UK" case), while real addresses and
//   navigation requests still work;
// - content-free replies ("With nothing") never inherit a stale research
//   topic: they are conversation-only turns;
// - learningLabel serves engine-translated strings from the per-language
//   cache, so legacy render paths follow the app language.
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {assistantBareDestinationQuery,assistantJourneyHandoff} from './assistant_bare_destination.mjs';
import {isConversationOnlyTurn,contextualResearchQuery} from './conversation_context.mjs';
import {TRANSLATION_ENGINE_SCRIPT} from './translation_engine_ui.mjs';

const bmw='Salvează într-un fișier PDF BMW seria 5 din 2012 până în 2016, care sunt de vânzare în Anglia';
assert.equal(assistantBareDestinationQuery(bmw),null,'document/sale research is not a bare destination');
assert.equal(assistantJourneyHandoff(bmw),null,'document/sale research does not open the journey planner');
assert.equal(assistantJourneyHandoff('Caută mașini BMW de vânzare în Anglia și fă-mi un PDF'),null,'vehicle research never becomes navigation');
assert.equal(assistantBareDestinationQuery('Strada Libertății 12, Oradea'),'Strada Libertății 12, Oradea','real addresses still navigate');
assert.ok(assistantJourneyHandoff('Cum ajung la Strada Libertății 12, Oradea'),'real navigation requests still work');
assert.equal(assistantBareDestinationQuery('25 Oxford Street, London W1D 2DW'),'25 Oxford Street, London W1D 2DW','international addresses still work');

assert.equal(isConversationOnlyTurn('With nothing'),true,'content-free English reply is conversational');
assert.equal(isConversationOnlyTurn('Cu nimic'),true,'content-free Romanian reply is conversational');
assert.equal(isConversationOnlyTurn('Ok'),true,'acknowledgment is conversational');
assert.equal(isConversationOnlyTurn('Mulțumesc frumos!'),true,'polite close is conversational');
assert.equal(isConversationOnlyTurn('Caută știri despre Ucraina'),false,'research requests are not conversational-only');
assert.equal(isConversationOnlyTurn('Care este capitala Franței?'),false,'factual questions are not conversational-only');
const stale=contextualResearchQuery('With nothing',[
 {role:'user',content:'Ce sunt sursele primare în istorie?'},
 {role:'assistant',content:'Sursele primare sunt documente contemporane.'}]);
assert.equal(stale.context_applied,false,'a content-free reply never inherits a stale research topic');
const older=[{role:'user',content:'Ce sunt sursele primare în istorie?'},{role:'assistant',content:'Sunt documente contemporane.'},{role:'user',content:'Salut! Ce faci?'},{role:'assistant',content:'Sunt aici. Cum te pot ajuta?'}];
assert.equal(contextualResearchQuery('De ce?',older).context_applied,false,'small talk prevents stale history from resurfacing');
assert.equal(contextualResearchQuery('De ce?',older.slice(0,2)).context_applied,true,'a direct factual follow-up retains context');


// learningLabel bridge: legacy code pulls engine-translated strings from the
// per-language cache exposed on window.pocketEngineString.
{
 const store={'pocket-edu-str-v1-ca':JSON.stringify({'Alege capitolul':'Tria el capítol'})};
 const sandbox={window:{},state:{language:'ca'},
  localStorage:{getItem:k=>store[k]||null,setItem:(k,v)=>{store[k]=String(v)},removeItem:k=>{delete store[k]}},
  navigator:{language:'ca-ES',userAgent:'Mozilla/5.0 (Linux; Android 13; SM-S901B) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/120.0.0.0 Mobile Safari/537.36'},document:{body:{},addEventListener(){},getElementById:()=>null,createElement:()=>({})},
  MutationObserver:class{observe(){} disconnect(){}},setInterval:()=>1,clearInterval(){},
  UI_TEXT:{en:{homeTitle:'How can I help?',settings:'Settings',cards:[['a','b'],['c','d'],['e','f'],['g','h'],['i','j'],['k','l']],send:'Send message',settingsLanguage:'x',chooseDomain:'x',quickTitle:'x',clearHistory:'x'}},
  pocketFirstInstallAutoLanguage:true,pocketLanguageFromLocale:l=>String(l||'').split('-')[0],
  eduTranslateMaterial:async()=>null,eduGetCachedString:(src,lang)=>lang==='ca'&&src==='Alege capitolul'?'Tria el capítol':'',
  eduSetCachedStrings:()=>{},applyUiLanguage:()=>{},syncLanguageMenu:()=>{},Promise,setTimeout,clearTimeout,console,
  Object,JSON,Array,String,Number,Boolean,RegExp,Date,Map,Set,WeakSet};
 vm.createContext(sandbox);
 vm.runInContext(TRANSLATION_ENGINE_SCRIPT+`;try{pocketEngineBoot()}catch(e){}`,sandbox);
 assert.equal(typeof sandbox.window.pocketEngineString,'function','engine exposes the string bridge');
 assert.equal(sandbox.window.pocketEngineString('Alege capitolul','ca'),'Tria el capítol','bridge serves engine-cached strings');
}
console.log('PASS assistant intent guards: navigation never hijacks research, trivial replies never inherit stale topics, learningLabel serves the engine cache');
