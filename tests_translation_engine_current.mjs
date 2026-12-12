import assert from 'node:assert/strict';
import vm from 'node:vm';
import {webcrypto} from 'node:crypto';
import frontend from './index.js';
import backend from './backend.js';
import {TRANSLATION_ENGINE_SCRIPT} from './translation_engine_ui.mjs';

globalThis.crypto ??= webcrypto;
const html=await (await frontend.fetch(new Request('https://example.test/'))).text();
const versionMatch=html.match(/Versiunea interfeței (1\.0\.\d+)/);
assert.ok(versionMatch,'the Romanian UI version label is present');
const {readFileSync:readVersionSource}=await import('node:fs');
const appVersion=(readVersionSource(new URL('./index.js',import.meta.url),'utf8').match(/version:\s*"(1\.0\.\d+)"/)||[])[1];
assert.equal(versionMatch[1],appVersion,'the version label matches APP.version');
const script=[...html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)].map(m=>m[1]).find(s=>s.includes('function pocketEngineBoot'));
assert.ok(script);new vm.Script(script);

let nodes=[],observerCallback,interval,requestCount=0,resolveTranslation;
const status={textContent:''};
const makeNode=(text,options={})=>({nodeValue:text,isConnected:true,parentElement:{isConnected:true,getClientRects:()=>options.hidden?[]:[1],closest:()=>options.private?{}:null}});
const label=makeNode('Choose level'),privateText=makeNode('Choose level',{private:true}),personal=makeNode('John Smith, 12 Oxford Street'),hidden=makeNode('Place details',{hidden:true});
nodes=[label,privateText,personal,hidden];
const requests=[];let catalogRequests=0;
const context={window:{},state:{language:'ca'},console,NodeFilter:{SHOW_TEXT:4},
 document:{body:{},visibilityState:'visible',getElementById:()=>status,querySelectorAll:()=>[],createTreeWalker:()=>{let i=-1;return {nextNode(){return ++i<nodes.length},get currentNode(){return nodes[i]}}}},
 MutationObserver:class{constructor(cb){observerCallback=cb}observe(){}disconnect(){}},
 setTimeout:()=>1,clearTimeout(){},setInterval:(fn,ms)=>{assert.equal(ms,15000);interval=fn;return 1},clearInterval(){},
 fetch:async(url)=>{assert.equal(url,'/education/ui-label-catalog-v1.json');catalogRequests++;return {ok:true,json:async()=>({version:1,labels:['Choose level','Place details']})}},
 learningLabel:(ro,en)=>en,eduGetCachedString:()=>'',
 eduTranslateMaterial:async(payload,identity,source,opts)=>{requestCount++;requests.push({payload,identity,source,opts});return await new Promise(r=>{resolveTranslation=r})}};
const engine=vm.runInNewContext(TRANSLATION_ENGINE_SCRIPT+';({boot:pocketEngineBoot,scan:pocketEngineTranslateRoot,changed:pocketEngineAfterLanguageChange,memory:POCKET_ENGINE_MEMORY})',context);
assert.equal(engine.boot(),true);assert.equal(status.textContent,'Motor de traducció actiu');assert.equal(typeof interval,'function');assert.equal(typeof observerCallback,'function');assert.equal(engine.boot(),true);
await new Promise(r=>setImmediate(r));
assert.equal(catalogRequests,1,'the initial selected-language scan starts during engine boot');
assert.equal(requestCount,1,'visible app labels begin translation before a later mutation or heartbeat');
let pending=engine.scan();await new Promise(r=>setImmediate(r));assert.equal(catalogRequests,1);assert.equal(requestCount,1);assert.deepEqual(Object.values(requests[0].payload),['Choose level']);assert.equal(requests[0].opts.targetLanguage,'ca');
resolveTranslation({s0:'Tria el nivell'});await pending;assert.equal(label.nodeValue,'Tria el nivell');assert.equal(privateText.nodeValue,'Choose level');assert.equal(personal.nodeValue,'John Smith, 12 Oxford Street');assert.equal(hidden.nodeValue,'Place details');
context.state.language='de';engine.changed();assert.equal(label.nodeValue,'Choose level','language change restores original before retranslation');
pending=engine.scan();await new Promise(r=>setImmediate(r));context.state.language='fr';resolveTranslation({s0:'Stufe wählen'});await pending;assert.equal(label.nodeValue,'Choose level','late response must not replace a different language');
pending=engine.scan();await new Promise(r=>setImmediate(r));label.nodeValue='Changed by app';resolveTranslation({s0:'Choisir le niveau'});await pending;assert.equal(label.nodeValue,'Changed by app','late response must not overwrite updated content');
let modelMessages;
const response=await backend.fetch(new Request('https://example.test/api/chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({message:'Ce faci?',language:'ca',module:'assistant',history:[]})}),{AI:{run:async(_model,opts)=>{modelMessages=opts.messages;return {response:'Estic bé. Pots canviar l’idioma a Configuració.'}}}});
assert.equal(response.status,200);const mismatch=await response.json();assert.equal(mismatch.language_mismatch,true);assert.match(mismatch.reply,/română.*Configuració/i);assert.equal(modelMessages,undefined);
console.log('PASS current engine wiring, privacy, status, heartbeat, stale replies and Catalan Eva policy');

// The catalogue is generated from app source literals, not a manually
// translated list; unrelated personal text cannot be sent to the service.
const {readFileSync}=await import('node:fs');
const catalogue=JSON.parse(readFileSync('public/education/ui-label-catalog-v1.json','utf8'));
assert.equal(catalogue.version,1);
for(const source of ['Choose level','Place details','Hoteluri','Farmacii','Workspace'])assert.ok(catalogue.labels.includes(source),source);
assert.ok(!catalogue.labels.includes('Private address 12 Oxford Street'));

// Oversized single-array entries must fail closed instead of recursing forever;
// supported string splits keep their separators and protected placeholders.
const {EDUCATION_COUNTRY_UI_SCRIPT}=await import('./education_country_ui.mjs');
const split=vm.runInNewContext(EDUCATION_COUNTRY_UI_SCRIPT+';({split:eduSplitTranslationPayload,merge:eduMergeTranslationParts})',{state:{language:'ca'},window:{},document:{},localStorage:{getItem:()=>null,setItem:()=>{}},console});
const big='A sentence. '.repeat(1700)+'__EDU_KEEP_ABC__';
const pieces=split.split({text:big});assert.ok(pieces.length>1);assert.equal(split.merge(pieces).text,big);
assert.equal(split.split({items:['x'.repeat(17000)]}),null);
assert.equal(split.split({nested:{one:'x'.repeat(17000)}}),null);
console.log('PASS generated catalogue and bounded oversized payload handling');
const staticResponse=await frontend.fetch(new Request('https://example.test/education/ui-label-catalog-v1.json'),{
 ASSETS:{fetch:()=>new Response('catalogue-from-frontend')},
 EDUCATION_PACKS:{fetch:()=>{throw Error('catalogue must not be served by the education service')}}
});
assert.equal(await staticResponse.text(),'catalogue-from-frontend');
assert.equal((await frontend.fetch(new Request('https://example.test/education/ui-label-catalog-v1.json',{method:'POST'}),{})).status,405);
let translationPrompt='';
const material=await backend.fetch(new Request('https://example.test/api/chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({module:'assistant',education_translate:true,language:'ca',history:[],message:'Translate this educational JSON accurately from English into natural, fluent Catalan. Input JSON: {"label":"Place details"}'})}),{AI:{run:async(_model,opts)=>{translationPrompt=opts.messages[0].content;return {response:'{"label":"Detalls del lloc"}'}}}});
assert.equal(material.status,200);assert.match(translationPrompt,/grammatically correct Catalan/);assert.doesNotMatch(translationPrompt,/\+targetName\+/);
const structured=await backend.fetch(new Request('https://example.test/api/chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({module:'assistant',education_translate:true,language:'ca',history:[],message:'Translate this educational JSON accurately from English into Catalan. Input JSON: {"label":"Place details"}'})}),{AI:{run:async()=>({response:{label:'Detalls del lloc'}})}});
assert.equal(structured.status,200);assert.deepEqual(JSON.parse((await structured.json()).reply),{label:'Detalls del lloc'});
const invalid=await backend.fetch(new Request('https://example.test/api/chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({module:'assistant',education_translate:true,language:'ca',history:[],message:'Translate this educational JSON accurately from English into Catalan. Input JSON: {"label":"Place details"}'})}),{AI:{run:async()=>({response:'not JSON'})}});
assert.equal(invalid.status,503,'malformed model output must not be reported as successful translation');
