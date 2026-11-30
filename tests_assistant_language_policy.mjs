// Assistant language policy: the conversation (text and voice) stays in the
// selected app language for every one of the 44 supported languages, whatever
// language the user types. Translation requests are honoured but framed in the
// app language; foreign-language input gets a Settings hint in the app
// language. Also locks the translation prompts to fluent, human-quality
// output (never auto-caption style) and the voice locales to the full map.
import assert from 'node:assert/strict';
import {webcrypto} from 'node:crypto';
import {readFileSync} from 'node:fs';
import worker from './backend.js';
import {EDUCATION_COUNTRY_UI_SCRIPT} from './education_country_ui.mjs';

globalThis.crypto??=webcrypto;
const info=console.info,warn=console.warn;console.info=()=>{};console.warn=()=>{};

async function systemFor(data){
 const seen=[];
 const env={AI:{run:async(model,args)=>{seen.push(args);return {response:data.education_translate?'{"q":"Un exemple breu"}':'OK'}}},
  POCKET_EVA_SMART_ROUTER_ENABLED:'0',POCKET_EVA_CREATIVE_QUALITY_ENABLED:'0'};
 const response=await worker.fetch(new Request('https://unit.test/api/chat',{
  method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(data)}),env);
 const body=await response.json();
 const system=seen[0]?.messages?.find(m=>m.role==='system')?.content||'';
 return {body,system};
}

// 1. Catalan app language: the policy names Catalan, never Romanian or English.
{
 const {body,system}=await systemFor({module:'assistant',language:'ca',
  message:'Explica breument un fet important de la història de Catalunya.'});
 assert.equal(body.status,'success',JSON.stringify(body).slice(0,300));
 assert.ok(system.includes('Catalan'),'system prompt names the app language');
 assert.ok(system.includes('LANGUAGE POLICY'),'universal language policy present');
 assert.ok(system.includes("Settings"),'foreign-language input asks the user to change the app language in Settings');
 assert.ok(system.includes('explicit translation requests'),'translation-request exception present');
 assert.ok(system.includes('keep the entire answer in Catalan.'),'lock sentence parameterized to the app language');
 assert.ok(!system.includes('keep the entire answer in English.'),'no hardcoded English lock for Catalan');
 assert.ok(!system.includes('scrie întregul răspuns numai în română'),'no Romanian-only lock for Catalan');
 assert.ok(system.includes('Never mirror the user'),'the assistant never mirrors the user language');
}
// 2. Romanian app language keeps the hand-tuned Romanian prompt plus the policy.
{
 const {system}=await systemFor({module:'assistant',language:'ro',
  message:'Ce pasaje celebrates există în istoria României? Răspunde pe scurt.'});
 assert.ok(system.includes('numai în română'),'Romanian keeps its native lock');
 assert.ok(system.includes('LANGUAGE POLICY')&&system.includes('Romanian'),'policy names Romanian');
}
// 3. English app language keeps the English lock plus the policy.
{
 const {system}=await systemFor({module:'assistant',language:'en',
  message:'Tell me briefly about a famous Romanian historical figure.'});
 assert.ok(system.includes('keep the entire answer in English.'),'English lock intact');
 assert.ok(system.includes('LANGUAGE POLICY')&&system.includes('"English')||system.includes('English (code en)'),'policy names English');
}
// 4. Education translation: fluent, human-quality output — never caption style.
{
 const payload=JSON.stringify({q:'Un exemplu scurt pentru traducere.'});
 const {body,system}=await systemFor({module:'assistant',education_translate:true,language:'ca',
  message:'Translate this educational JSON accurately from Romanian into natural, fluent Catalan. Input JSON: '+payload});
 assert.equal(body.status,'success',JSON.stringify(body).slice(0,300));
 assert.ok(system.includes('Catalan'),'translation system prompt names the target language');
 assert.ok(system.includes('grammatically correct'),'grammar requirement present');
 assert.ok(system.includes('never word-for-word'),'anti-literal requirement present');
 assert.ok(system.includes('automatic captions'),'caption-style output explicitly rejected');
}
// 5. The client-side lesson/education translation prompt carries the same rules.
{
 const script=EDUCATION_COUNTRY_UI_SCRIPT;
 assert.ok(script.includes('never word-for-word'),'client prompt forbids literal translation');
 assert.ok(script.includes('automatic captions'),'client prompt rejects caption-style output');
 assert.ok(script.includes('grammatically correct'),'client prompt demands grammar');
}
// 6. Voice: reply speech and dictation locales follow the app language for all
// 44 languages (unified on pocketSpeechLocale + the full BCP-47 map).
{
 const main=readFileSync('index.js','utf8');
 assert.ok(main.includes('function pocketExitLanguage(){return pocketSpeechLocale(state.language)}'),'exit-prompt speech uses the unified locale map');
 assert.ok(main.includes('function shopVoiceLanguage(){\n return pocketSpeechLocale(state.language);\n}'),'module dictation uses the unified locale map');
 const i=main.indexOf('const POCKET_BCP47_LOCALES=');
 const slice=main.slice(i,main.indexOf('}',i));
 for(const loc of ["ca:'ca-ES'","rm:'rm-CH'","sv:'sv-SE'","hu:'hu-HU'","el:'el-GR'"])
  assert.ok(slice.includes(loc),'BCP-47 map covers '+loc);
 assert.ok(main.includes("utterance.lang=pocketSpeechLocale(state.language)")||main.includes('utterance.lang=pocketSpeechLocale(state.language)'),'voice replies speak the app language');
}
console.info=info;console.warn=warn;
console.info('PASS assistant language policy: 44-language conversation lock, translation exception, Settings hint, fluent non-caption translation prompts, full voice locale map');
