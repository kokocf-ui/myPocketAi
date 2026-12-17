// Real Worker orchestration with mocked model/providers. Never a live quality claim.
import assert from 'node:assert/strict';
import {webcrypto} from 'node:crypto';
import app from './backend.js';
globalThis.crypto??=webcrypto;
const originalFetch=globalThis.fetch,info=console.info,warn=console.warn;
let network=[],prompts=[],drafts=[],providerQueries=[];
const env={GEOAPIFY_API_KEY:'mock-geo',TOMTOM_API_KEY:'mock-tomtom',AI:{run:async(model,options)=>{
 prompts.push(options);return {response:drafts.shift()||'Putem privi ideea din două unghiuri: ce vrei să obții și ce te împiedică acum. Alege un exemplu concret, apoi separăm împreună pașii care depind de tine de lucrurile care cer informații în plus.'};
}}};
globalThis.fetch=async (input,init={})=>{const u=new URL(typeof input==='string'?input:input.url||input);network.push(u.href);if(u.hostname==='api.exa.ai'){try{providerQueries.push(String(JSON.parse(init.body||'{}').query||''))}catch{}}return Response.json({results:[],features:[],web:{results:[]}})};
console.info=()=>{};console.warn=()=>{};
async function ask(message,history=[],selectedConversationContext){network=[];prompts=[];const response=await app.fetch(new Request('https://unit.test/api/chat',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({message,language:'ro',module:'assistant',history,selected_conversation_context:selectedConversationContext,location:{latitude:51.5,longitude:-.1},coordinates:{latitude:51.5,longitude:-.1},location_requested:true,route_context:{destination:{label:'Victoria Station',latitude:51.49,longitude:-.14}},place_context:{category:'restaurant',query:'Londra'}})}),env);const data=await response.json();assert.equal(response.status,200,JSON.stringify(data));return data}
try{
 for(const message of ['Haz de necaz','Neuroplasticitate','Răbdare și curaj','Am o idee','Caută idei pentru un cadou','Explică-mi cum aleg un restaurant bun','Nu caut un restaurant lângă mine, vorbeam despre o glumă','Traseu profesional','De la teorie la practică','Ce înseamnă adresa IP?']){
  const data=await ask(message);assert.equal(data.journey_handoff,undefined,message);assert.ok(data.reply);assert.ok(!data.places?.length,message);
  assert.deepEqual(network.filter(u=>/geoapify|nominatim|photon|tomtom|transportapi|tfl\.gov/.test(u)),[],message+' must not invoke a geographic provider');
 }
 const same='Sunt aici să te ascult și să te ajut să găsești o variantă potrivită pentru tine, pas cu pas, fără să ne grăbim.';
 drafts=[same,'Hai s-o luăm concret: ce ți-a rămas în minte din ziua de azi? Pornim de acolo, nu dintr-un răspuns de manual.'];
 const result=await ask('Fii mai naturală, nu te repeta.',[{role:'user',content:'Am avut o zi grea și vreau să povestim.'},{role:'assistant',content:same}]);
 assert.equal(prompts.length,2,'One bounded retry when model repeats the last answer');assert.match(result.reply,/ce ți-a rămas/);assert.ok(prompts[1].messages.some(x=>x.content.includes('zi grea')),'Keep the relevant conversational subject when varying a reply');
 assert.deepEqual(network,[],'Conversational variation never searches providers');
 prompts=[];drafts=['Iată o schiță de itinerar pentru luna mai, cu zile relaxate și timp pentru familie.'];
 await ask('În luna mai.',[
  {role:'user',content:'Vreau să organizez o excursie la Roma pentru familia mea.'},
  {role:'assistant',content:'Te pot ajuta cu planul. În ce perioadă vrei să mergi?'}
 ]);
 const continuationPrompt=prompts[0]?.messages?.[0]?.content||'';
 assert.match(continuationPrompt,/CONTINUAREA CLARIFICĂRII/,'The model is told this turn answers a clarification');
 assert.match(continuationPrompt,/excursie la Roma/,'The original request goal is carried forward');
 assert.match(continuationPrompt,/luna mai/,'The clarification answer is carried forward');
 assert.match(continuationPrompt,/o orientare utilă ori opțiuni concrete/,'If more detail is needed, still give useful interim guidance');
 prompts=[];providerQueries=[];env.EXA_API_KEY='mock-exa';drafts=['Iată un plan orientativ pentru patru zile în Roma, potrivit unei familii.'];
 const chainResult=await ask('Four days.',[
  {role:'user',content:'Plan a family trip to Rome.'},
  {role:'assistant',content:'Which month are you planning to go?'},
  {role:'user',content:'May.'},
  {role:'assistant',content:'How many days should I plan for?'}
 ]);
 const chainedPrompt=prompts[0]?.messages?.[0]?.content||'';
 assert.equal(chainResult.context_diagnostics?.clarification_continuation_applied,true,'The Worker reports that it applied the clarification continuation');
 assert.equal(chainResult.context_diagnostics?.research_context_applied,true,'Search routing receives the original goal and the clarification answer');
 assert.match(chainedPrompt,/family trip to Rome/,'A second clarification still carries the root request');
 assert.match(chainedPrompt,/May\./,'Earlier clarification answers stay available as constraints');
 assert.match(chainedPrompt,/Four days/,'The latest answer is attached to the continuation');
 assert.ok(providerQueries.some(query=>/family trip to Rome/i.test(query)&&/May/i.test(query)&&/Four days/i.test(query)),'Follow-up research query includes the original goal and every resolved constraint');
 prompts=[];providerQueries=[];drafts=['Pentru traseul din Highlands, ia încălțăminte potrivită, haine impermeabile și o hartă offline.'];
 const archivedTopic='Plan a family hiking trip in the Scottish Highlands.';
 const archivedContext={title:archivedTopic,topic:archivedTopic,recent_turns:[
  {role:'user',content:archivedTopic},
  {role:'assistant',content:'Which month and how many days?'},
  {role:'user',content:'May, for four days.'},
  {role:'assistant',content:'Check the forecast and trail conditions before leaving.'}
 ]};
 const archiveReply=await ask('And what equipment should I pack for it?',[],archivedContext);
 const archivePrompt=prompts[0]?.messages?.find(item=>item.role==='system')?.content||'';
 assert.equal(archiveReply.context_diagnostics?.selected_archive_context_applied,true,'A reopened archive is recognized in the Worker response');
 assert.equal(archiveReply.context_diagnostics?.archive_followup_applied,true,'A referential follow-up is attached to the archived topic');
 assert.match(archivePrompt,/CONVERSATION REOPENED FROM ARCHIVE|CONVERSAȚIE REDESCHISĂ DIN ARHIVĂ/);
 assert.match(archivePrompt,/Scottish Highlands/,'The initial archived topic is supplied as context');
 assert.match(archivePrompt,/May, for four days/,'Relevant recent archived turns are supplied too');
 assert.ok(providerQueries.some(query=>/Scottish Highlands/i.test(query)&&/equipment/i.test(query)),'Follow-up research retains the archived topic');
 prompts=[];providerQueries=[];drafts=['Iată un plan de patru zile în mai, cu trasee potrivite pentru familie.'];
 const archivedClarification=await ask('Four days.',[
  {role:'user',content:archivedTopic},
  {role:'assistant',content:'Which month are you planning to go?'},
  {role:'user',content:'May.'},
  {role:'assistant',content:'How many days should I plan for?'}
 ],archivedContext);
 const archivedClarificationPrompt=prompts[0]?.messages?.[0]?.content||'';
 assert.equal(archivedClarification.context_diagnostics?.selected_archive_context_applied,true);
 assert.equal(archivedClarification.context_diagnostics?.clarification_continuation_applied,true,'A concise answer to the archived assistant question resumes its original goal');
 assert.match(archivedClarificationPrompt,/family hiking trip in the Scottish Highlands/i);
 assert.match(archivedClarificationPrompt,/May\./);
 assert.match(archivedClarificationPrompt,/Four days/);
 prompts=[];providerQueries=[];
 const standaloneArchiveReply=await ask('Care este capitala Portugaliei?',[],archivedContext);
 assert.equal(standaloneArchiveReply.context_diagnostics?.selected_archive_context_applied,true);
 assert.equal(standaloneArchiveReply.context_diagnostics?.archive_followup_applied,false,'A standalone request is not attached to the archive');
 assert.equal(standaloneArchiveReply.context_diagnostics?.clarification_continuation_applied,false);
 assert.equal(providerQueries.length,0,'A stable standalone capital question does not trigger archive research');
 assert.ok(prompts[0]?.messages?.some(item=>item.role==='user'&&/capitala Portugaliei/i.test(item.content)),'The new autonomous request remains the actual user task');
 delete env.EXA_API_KEY;
 assert.match(chainedPrompt,/CLEAR, CONTINUOUS DIALOGUE|DIALOG CLAR ȘI CONTINUU/,'The general ambiguity policy is included in the model prompt');
 info('PASS Worker: no geocoding for non-spatial requests; conversational repair, multi-turn clarifications, and reopened archive follow-ups preserve the right context (AI/providers mocked).');
}finally{globalThis.fetch=originalFetch;console.info=info;console.warn=warn}
