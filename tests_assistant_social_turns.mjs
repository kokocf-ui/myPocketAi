// 2026-12-02: "Ok, nultumesc" got an encyclopedic text about the word "mulțumesc".
// Courtesy-only turns (any interface language, small typos) get one short reply, no research.
import assert from 'node:assert/strict';
import {classifySocialTurn,socialTurnReply,SOCIAL_TURN_LANGUAGES} from './assistant_social_turns.mjs';
import {LANGUAGE_GATE_LANGUAGES} from './assistant_language_gate.mjs';
import worker from './backend.js';

for(const [text,kind] of [['Ok, nultumesc','thanks'],['Mulțumesc mult pentru ajutor!','thanks'],['mersi frumos','thanks'],['Super, mersi','thanks'],
 ['Dziękuję bardzo','thanks'],['Köszönöm szépen','thanks'],['Teşekkür ederim','thanks'],['Dank je wel','thanks'],['Danke schön!','thanks'],['thank you so much eva','thanks'],
 ['ok','ack'],['Am înțeles','ack'],['Got it','ack'],
 ['Mulțumesc, dar explică-mi mai mult',null],['Mulțumesc?',null],['Turnul Eiffel',null],['Ok, caută hoteluri',null],['Mulțumesc pentru informațiile despre Paris',null],['Ce faci',null]])
 assert.equal(classifySocialTurn(text,'ro'),kind,text);
assert.equal(classifySocialTurn('Tak','pl'),'ack','Polish "tak" is yes');
assert.equal(classifySocialTurn('Tak','da'),'thanks','Danish "tak" is thanks');
for(const lang of LANGUAGE_GATE_LANGUAGES){assert.ok(SOCIAL_TURN_LANGUAGES.includes(lang),lang);for(const kind of ['thanks','ack'])assert.ok(socialTurnReply(kind,lang).length>2,lang+kind)}
assert.notEqual(socialTurnReply('thanks','ro',['Cu mare drag!'],0),'Cu mare drag!','varies from the latest reply');

let calls=0;const env={AI:{run:async()=>{calls++;return {response:'MODEL'}}}};
const ask=async(language,message,history=[])=>(await worker.fetch(new Request('https://x.test/api/chat',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({module:'assistant',language,message,history})}),env)).json();
let r=await ask('ro','Ok, nultumesc',[{role:'user',content:'Ce e un haiku?'},{role:'assistant',content:'Un haiku este o poezie scurtă japoneză.'}]);
assert.equal(r.conversational_reply,true);assert.ok(r.reply.length<60&&!/cuv[aâ]ntul|rezultate/i.test(r.reply),r.reply);
r=await ask('pl','Dziękuję bardzo');assert.match(r.reply,/przyjemno|Nie ma za co|Miło/);
r=await ask('hu','Köszönöm szépen');assert.match(r.reply,/Szívesen|segíthettem/);
assert.equal(calls,0,'courtesy turns never call the model or a translator');

const src=(await import('node:fs')).readFileSync(new URL('./backend.js',import.meta.url),'utf8');
assert.match(src,/BACKGROUND FOR THE ASSISTANT ONLY \(not written by the user\)/,'evidence separated from the user message');
assert.match(src,/«nultumesc» înseamnă «mulțumesc»/,'typo guidance in the Romanian prompt');
console.log('assistant social turns 2026-12-02 OK');
