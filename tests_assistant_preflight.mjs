import assert from 'node:assert/strict';
import vm from 'node:vm';
import frontend from './index.js';
const html=await(await frontend.fetch(new Request('https://example.test/'))).text();
const start=html.indexOf('// Validate conversational requests before client-side content shortcuts.');
const end=html.indexOf("if(state.currentView==='assistant'){const route=assistantJourneyHandoff(message);",start);
assert.ok(start>0&&end>start);
const source=html.slice(start,end);
async function run(response){
 const bubbles=[],state={busy:false,currentView:'assistant',language:'ca',messages:[],voiceMode:false};
 const inputEl={value:'Salut! Ce faci?',disabled:false},sendBtn={disabled:false};
 const fetch=async(_url,opts)=>{const request=JSON.parse(opts.body);assert.equal(request.language_check_only,true);assert.equal(request.message,'Salut! Ce faci?');return response};
 const context={state,inputEl,sendBtn,CLIENT_CONFIG:{apiUrl:'/api/chat'},fetch,addBubble:(m,r)=>bubbles.push([r,m]),saveActiveHistory(){},speakText(){},setStatus(m){context.status=m},dialogText:(a,b)=>b};
 const fn=vm.runInNewContext(`(async function(message,fromVoice){${source}\nreturn 'proceeded'})`,context);
 const result=await fn('Salut! Ce faci?',false);return {result,state,bubbles,inputEl,sendBtn,context};
}
let a=await run({ok:true,json:async()=>({status:'success',language_mismatch:true,reply:'El teu missatge és en romanès. Ves a Configuració.'})});
assert.equal(a.result,undefined);assert.equal(a.bubbles.length,2);assert.equal(a.state.messages.length,2);assert.match(a.bubbles[1][1],/Configuració/);assert.equal(a.state.busy,false);
a=await run({ok:true,json:async()=>({status:'success',language_mismatch:false})});assert.equal(a.result,'proceeded');assert.equal(a.bubbles.length,0);
a=await run({ok:false,json:async()=>({status:'unavailable'})});assert.equal(a.result,undefined);assert.equal(a.bubbles.length,0);assert.equal(a.state.busy,false);assert.equal(a.inputEl.value,'Salut! Ce faci?');assert.match(a.context.status,/unavailable/i);
console.log('PASS generated frontend preflight: mismatch blocks shortcuts; failures do not fall through');
