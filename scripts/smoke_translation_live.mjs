// Synthetic end-to-end check of the same-origin Android WebView API path.
// Does not send user data and does not claim to prove broad translation quality.
import assert from 'node:assert/strict';
import {languageGateReply} from '../assistant_language_gate.mjs';
import {assertLiveQuotaApproval} from './live_quota_approval.mjs';
assertLiveQuotaApproval();
const origin=process.env.POCKET_SMOKE_ORIGIN||'https://lifewise-ai-v2.kokocf.workers.dev';
async function post(body){
 const r=await fetch(origin+'/api/chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body),signal:AbortSignal.timeout(60000)});
 const data=await r.json();assert.equal(r.status,200,JSON.stringify({status:r.status,error:data.error}));
 assert.equal(data.status,'success');assert.equal(typeof data.reply,'string');return data;
}
const input={label:'Place details'};
const translated=await post({module:'assistant',education_translate:true,language:'ca',history:[],message:'Translate this educational JSON accurately from English into natural, fluent Catalan. Return ONLY a valid JSON object with exactly the SAME keys and array lengths. Input JSON: '+JSON.stringify(input)});
const text=translated.reply.replace(/^```(?:json)?\s*|\s*```$/gi,'');const json=JSON.parse(text);
assert.equal(typeof json.label,'string');assert.ok(json.label.trim()&&json.label!=='Place details','UI translation must not be an echo');
console.log('Translation API through frontend OK:',JSON.stringify(json));
const chat=await post({module:'assistant',language:'ca',history:[],message:'Ce faci?'});
assert.equal(chat.language_mismatch,true);assert.equal(chat.detected_language,'ro');assert.equal(chat.reply,languageGateReply('ca','ro'));assert.match(chat.reply,/Mesajul tău.*Configuració/u);
const second=await post({module:'assistant',language:'ro',message:'How are you?'});assert.equal(second.language_mismatch,true);assert.equal(second.detected_language,'en');assert.equal(second.reply,languageGateReply('ro','en'));assert.match(second.reply,/Your message.*Setări/u);
console.log('Live screenshot language gates OK:',chat.reply,second.reply);
