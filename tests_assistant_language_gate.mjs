import assert from 'node:assert/strict';
import {webcrypto} from 'node:crypto';
import {detectAssistantLanguage,languageGateReply} from './assistant_language_gate.mjs';
import worker from './backend.js';
globalThis.crypto??=webcrypto;
for(const [text,language] of [['Salut! Ce faci?','ro'],['How are you?','en'],['Hola com estàs?','ca'],['please search for cars in London','en'],['BMW 2012 London',null],['ok',null],['Ce faci?','ro'],['Apartament de închiriat','ro'],['Apartament sau flat de închiriat în zona Grays, prezintă-le într-un tabel pdf','ro'],['Case de vânzare în zona Grays, prezintă-le într-un tabel pdf','ro'],['Translate to English: Ce faci?','en']])assert.equal(detectAssistantLanguage(text),language,text);
assert.match(languageGateReply('ca','ro'),/romanès.*Configuració.*romanès/i);
assert.match(languageGateReply('ro','en'),/engleză.*Setări.*engleză/i);
let calls=0;const env={AI:{run:async()=>{calls++;return {response:'Substantive test response'}}}};
async function request(data){const res=await worker.fetch(new Request('https://example.test/api/chat',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({module:'assistant',...data})}),env);return [res.status,await res.json()]}
for(const [language,message,detected,pattern] of [['ca','Salut! Ce faci?','ro',/romanès.*Configuració/i],['ro','How are you?','en',/engleză.*Setări/i],['en','Ce faci?','ro',/Romanian.*Settings/i]]){
 const [status,body]=await request({language,message});assert.equal(status,200);assert.equal(body.language_mismatch,true);assert.equal(body.detected_language,detected);assert.match(body.reply,pattern);assert.equal(calls,0,'no model or substantive answer');
 const [,check]=await request({language,message,language_check_only:true});assert.equal(check.language_mismatch,true);
}
for(const [language,message] of [['ro','Salut! Ce faci?'],['en','How are you?'],['en','BMW 2012 London'],['ro','Tradu în română: How are you?']]){
 const [status,body]=await request({language,message,language_check_only:true});assert.equal(status,200);assert.equal(body.language_mismatch,false,message);
}
const [,translation]=await request({module:'education_translate',language:'ca',message:'Translate this educational JSON accurately from Romanian to Catalan: {"a":"Salut"}'});assert.notEqual(translation.language_mismatch,true);
console.log('PASS assistant language gate: real endpoint, early block, checks and translation isolation');
