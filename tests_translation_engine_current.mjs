import assert from 'node:assert/strict';
import vm from 'node:vm';
import {webcrypto} from 'node:crypto';
import frontend from './index.js';
import backend from './backend.js';
import {TRANSLATION_ENGINE_SCRIPT} from './translation_engine_ui.mjs';

globalThis.crypto ??= webcrypto;
const html=await (await frontend.fetch(new Request('https://example.test/'))).text();
assert.ok(html.includes('Versiunea interfeței 1.0.152'));
const script=[...html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)].map(m=>m[1]).find(s=>s.includes('function pocketEngineBoot'));
assert.ok(script);new vm.Script(script);

let nodes=[],observerCallback,interval,requestCount=0,resolveTranslation;
const status={textContent:''};
const makeNode=(text,options={})=>({nodeValue:text,isConnected:true,parentElement:{isConnected:true,getClientRects:()=>options.hidden?[]:[1],closest:()=>options.private?{}:null}});
const label=makeNode('Choose level'),privateText=makeNode('Choose level',{private:true}),personal=makeNode('John Smith, 12 Oxford Street'),hidden=makeNode('Place details',{hidden:true});
nodes=[label,privateText,personal,hidden];
const requests=[];
const context={window:{},state:{language:'ca'},console,NodeFilter:{SHOW_TEXT:4},
 document:{body:{},visibilityState:'visible',getElementById:()=>status,createTreeWalker:()=>{let i=-1;return {nextNode(){return ++i<nodes.length},get currentNode(){return nodes[i]}}}},
 MutationObserver:class{constructor(cb){observerCallback=cb}observe(){}disconnect(){}},
 setTimeout:()=>1,clearTimeout(){},setInterval:(fn,ms)=>{assert.equal(ms,15000);interval=fn;return 1},clearInterval(){},
 learningLabel:(ro,en)=>en,eduGetCachedString:()=>'',
 eduTranslateMaterial:async(payload,identity,source,opts)=>{requestCount++;requests.push({payload,identity,source,opts});return await new Promise(r=>{resolveTranslation=r})}};
const engine=vm.runInNewContext(TRANSLATION_ENGINE_SCRIPT+';({boot:pocketEngineBoot,scan:pocketEngineTranslateRoot,changed:pocketEngineAfterLanguageChange,memory:POCKET_ENGINE_MEMORY})',context);
assert.equal(engine.boot(),true);assert.equal(status.textContent,'Motor de traducció actiu');assert.equal(typeof interval,'function');assert.equal(typeof observerCallback,'function');assert.equal(engine.boot(),true);
let pending=engine.scan();await Promise.resolve();assert.equal(requestCount,1);assert.deepEqual(Object.values(requests[0].payload),['Choose level']);assert.equal(requests[0].opts.targetLanguage,'ca');
resolveTranslation({s0:'Tria el nivell'});await pending;assert.equal(label.nodeValue,'Tria el nivell');assert.equal(privateText.nodeValue,'Choose level');assert.equal(personal.nodeValue,'John Smith, 12 Oxford Street');assert.equal(hidden.nodeValue,'Place details');
context.state.language='de';engine.changed();assert.equal(label.nodeValue,'Choose level','language change restores original before retranslation');
pending=engine.scan();await Promise.resolve();context.state.language='fr';resolveTranslation({s0:'Stufe wählen'});await pending;assert.equal(label.nodeValue,'Choose level','late response must not replace a different language');
pending=engine.scan();await Promise.resolve();label.nodeValue='Changed by app';resolveTranslation({s0:'Choisir le niveau'});await pending;assert.equal(label.nodeValue,'Changed by app','late response must not overwrite updated content');
let modelMessages;
const response=await backend.fetch(new Request('https://example.test/api/chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({message:'Ce faci?',language:'ca',module:'assistant',history:[]})}),{AI:{run:async(_model,opts)=>{modelMessages=opts.messages;return {response:'Estic bé. Pots canviar l’idioma a Configuració.'}}}});
assert.equal(response.status,200);assert.match(modelMessages[0].content,/LANGUAGE POLICY/);assert.match(modelMessages[0].content,/Catalan \(ca\)/);assert.match(modelMessages[0].content,/Settings/);
console.log('PASS current engine wiring, privacy, status, heartbeat, stale replies and Catalan Eva policy');
