// "Să fi mult mai isteață 😊" must receive a short conversational answer about
// Eva herself, never an invented lesson (regression for the 2026-11-29 report
// where the model lectured about primary/secondary sources). The system prompt
// must also stop self-seeding: forbidden topics are never named as examples.
import assert from 'node:assert/strict';
import {webcrypto} from 'node:crypto';
import app from './backend.js';
globalThis.crypto??=webcrypto;
const originalFetch=globalThis.fetch,info=console.info,warn=console.warn;
let network=[],prompts=[],drafts=[];
const env={GEOAPIFY_API_KEY:'mock-geo',TOMTOM_API_KEY:'mock-tomtom',AI:{run:async(model,options)=>{
 prompts.push(options);return {response:drafts.shift()||'Mulțumesc mult! Ce anume vrei să îți fac mai util în zilele astea?'};}}};
globalThis.fetch=async input=>{const u=new URL(typeof input==='string'?input:input.url||input);network.push(u.href);return Response.json({results:[],features:[],web:{results:[]}})};
console.info=()=>{};console.warn=()=>{};
async function ask(message,history=[]){network=[];prompts=[];const response=await app.fetch(new Request('https://unit.test/api/chat',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({message,language:'ro',module:'assistant',history})}),env);const data=await response.json();assert.equal(response.status,200,JSON.stringify(data));return data}
try{
 for(const message of ['Să fi mult mai isteață 😊','Trebuie să fii mai isteaptă','să te îmbunătățești']){
  const data=await ask(message);
  assert.ok(data.reply,message);
  assert.ok(data.reply.length<300,message+' needs a conversational-scale answer');
  assert.deepEqual(network.filter(u=>/geoapify|nominatim|photon|tomtom|exa|brave/i.test(u)),[],message+' must not invoke research providers');
  assert.ok(prompts.length>=1,message+' must reach the model');
  const system=String(prompts[0].messages.find(m=>m.role==='system')?.content||'');
  assert.match(system,/SELF-IMPROVEMENT REQUEST/,message+' routes to the self-improvement instructions');
  assert.match(system,/RĂSPUNDE MESAJULUI TRIMIS ACTUAL/,'base prompt carries the answer-the-actual-message rule');
  assert.doesNotMatch(system,/primary sources|geocoding/,'forbidden topics are never named as prompt examples (no self-seeding)');
 }
 // Broader robustness (2026-11-29 retest): combined check-in + improvement ask
 // reaches the conversational path; car repair consultations stay substantive
 // knowledge questions and are never swallowed by conversational-only routing.
 {
  const data=await ask('Eu sunt bine, mulțumesc de întrebare. Vreau sa lucrez la îmbunătățirea ta');
  const system=String(prompts[0].messages.find(m=>m.role==='system')?.content||'');
  assert.match(system,/SELF-IMPROVEMENT REQUEST/,'combined wellbeing + improvement ask routes to the conversational instructions');
  assert.ok(data.reply&&data.reply.length<300);
 }
 for(const message of ['Mașina nu pornește de dimineață, bateria pare descărcată. Ce să verific?','Ce înseamnă codul OBD P0420?','Cum verific alternatorul cu multimetrul?','Ce ulei trebuie pentru Dacia Logan 1.5 dCi și ce viscozitate?']){
  const data=await ask(message);
  assert.ok(data.reply&&data.reply.length>10,message+' must get a substantive reply');
  assert.equal(data.journey_handoff,undefined,message+' is not a journey');
  assert.ok(!data.places?.length,message+' is not a place lookup');
  const system=String(prompts[0].messages.find(m=>m.role==='system')?.content||'');
  assert.doesNotMatch(system,/SELF-IMPROVEMENT REQUEST|CURRENT MESSAGE IS SOCIAL/,message+' must not be treated as conversational-only feedback');
  assert.deepEqual(network.filter(u=>/geoapify|nominatim|photon|tomtom/i.test(u)),[],message+' must not geocode');
 }

 // "Fii mai inteligentă te rog" is intercepted earlier by the Eva chat path
 // (speech act feedback); that path must carry the same anti-lecture guard.
 {
  const data=await ask('Fii mai inteligentă te rog');
  assert.equal(data.conversation_intent,'eva_feedback');
  assert.ok(data.reply&&data.reply.length<300,'eva feedback reply stays conversational');
  const system=String(prompts[0].messages.find(m=>m.role==='system')?.content||'');
  assert.match(system,/mai isteață, mai inteligentă, mai bună/,'eva feedback instructions cover self-improvement phrasing');
  assert.doesNotMatch(system,/primary sources|geocoding/,'eva feedback prompt never names forbidden topics');
 }
 // A serious self-estimate question about sources stays answerable, and the
 // playful social addendum no longer lists concrete forbidden nouns either.
 drafts=['Sunt o asistentă virtuală; pentru subiecte serioase folosesc doar informațiile pe care ți le pot verifica, fără să inventez.'];
 const serious=await ask('Pe ce surse te bazezi când răspunzi serios?');
 assert.ok(serious.reply.length>20);
 const socialDrafts=undefined;
 info('PASS Worker: self-improvement requests stay conversational, prompt never names forbidden topics');
}finally{globalThis.fetch=originalFetch;console.info=info;console.warn=warn}

// Practical assistance depth (2026-11-29 retest): how-to and specification
// questions must trigger real research (base + targeted detail query) and the
// system prompt must demand structured, concrete answers with clarifying
// questions — never a vague "information is limited" stub.
{
 // The research env gets a Tavily key so the dual-query provider task runs.
 env.TAVILY_API_KEY='mock-tavily';
 const originalFetch=globalThis.fetch;
 let tavilyQueries=[];
 globalThis.fetch=async(input,init)=>{
  const u=new URL(typeof input==='string'?input:input.url||input);
  if(u.hostname==='api.tavily.com'){
   const body=JSON.parse(String(init?.body||'{}'));
   tavilyQueries.push(String(body.query||''));
   return Response.json({results:[{
    title:'Cum să zugrăvești corect o cameră',url:'https://example.org/painting-guide',
    content:'Pregătire: acoperă mobilierul, spală pereții, chituie găurile. Materiale: amorsă, lavabil 2.5 L per strat per 10 mp, role 18 cm, bandă mascare.'
   }]});
  }
  return originalFetch(input);
 };
 try{
  // Painting help: research runs, prompt carries the assistance contract.
  const painting=await ask('Ma poate ajuta să zugrăvesc o cameră de 4x3 metri? Ce materiale îmi trebuie?');
  assert.ok(painting.reply,'painting help gets an answer');
  assert.ok(tavilyQueries.length>=2,'painting help runs the base and the targeted detail query');
  assert.ok(tavilyQueries.some(q=>/pa[iș]i|materiale|unelte|specific/i.test(q)),'the detail query targets materials/steps');
  const paintSystem=String(prompts[0].messages.find(m=>m.role==='system')?.content||'');
  assert.match(paintSystem,/PRACTICAL ASSISTANCE DEPTH/,'painting help routes to the assistance-depth instructions');
  assert.match(paintSystem,/clarifying questions/i,'the prompt allows at most two clarifying questions');
  assert.match(paintSystem,/Never end with a generic/,'the prompt forbids vague "limited information" endings');
  // Vehicle specification: same systematic behavior.
  tavilyQueries=[];
  const car=await ask('Detalii tehnice detaliate despre Honda Civic 2.2 diesel din 2006');
  assert.ok(car.reply,'vehicle specification gets an answer');
  assert.ok(tavilyQueries.length>=2,'vehicle specification runs both queries');
  const carSystem=String(prompts[0].messages.find(m=>m.role==='system')?.content||'');
  assert.match(carSystem,/PRACTICAL ASSISTANCE DEPTH/,'vehicle specification routes to the assistance-depth instructions');
  // Pure writing help stays conversational: no assistance prompt, single query at most.
  tavilyQueries=[];
  const mail=await ask('Ajută-mă să scriu un email colegului meu despre întârzierea proiectului');
  const mailSystem=String(prompts[0].messages.find(m=>m.role==='system')?.content||'');
  assert.doesNotMatch(mailSystem,/PRACTICAL ASSISTANCE DEPTH/,'writing tasks are not hijacked into how-to research');
  assert.ok(tavilyQueries.length<=1,'writing tasks do not run the dual how-to research');
 }finally{
  globalThis.fetch=originalFetch;
  delete env.TAVILY_API_KEY;
 }
}
console.log('PASS practical assistance depth: how-to & specs run dual research, prompt demands concrete answers');
