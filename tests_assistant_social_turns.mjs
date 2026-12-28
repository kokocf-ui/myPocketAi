// 2026-12-02: "Ok, nultumesc" got an encyclopedic text about the word "mulțumesc".
// Courtesy-only turns (any interface language, small typos) get one short reply, no research.
import assert from 'node:assert/strict';
import {classifySocialTurn,socialTurnReply,SOCIAL_TURN_LANGUAGES,classifyEvaSocialTurn,evaSocialReply,EVA_SOCIAL_COPY_LANGUAGES} from './assistant_social_turns.mjs';
import {LANGUAGE_GATE_LANGUAGES} from './assistant_language_gate.mjs';
import worker from './backend.js';

for(const [text,kind] of [['Ok, nultumesc','thanks'],['Mulțumesc mult pentru ajutor!','thanks'],['mersi frumos','thanks'],['Super, mersi','thanks'],
 ['Dziękuję bardzo','thanks'],['Köszönöm szépen','thanks'],['Teşekkür ederim','thanks'],['Dank je wel','thanks'],['Danke schön!','thanks'],['thank you so much eva','thanks'],
 ['ok','ack'],['Am înțeles','ack'],['Got it','ack'],
 ['Mulțumesc, dar explică-mi mai mult',null],['Mulțumesc?',null],['Turnul Eiffel',null],['Ok, caută hoteluri',null],['Mulțumesc pentru informațiile despre Paris',null],['Ce faci',null]])
 assert.equal(classifySocialTurn(text,'ro'),kind,text);
assert.equal(classifySocialTurn('Tak','pl'),'ack','Polish "tak" is yes');
assert.equal(classifySocialTurn('Tak','da'),'thanks','Danish "tak" is thanks');
const evaSocialCases=[
 ['Salut!','greeting'],['Salut, Costi!','greeting'],['Hello there!','greeting'],['Bonjour!','greeting'],
 ['Guten Morgen!','greeting'],['Ciao!','greeting'],['¡Hola!','greeting'],['Olá!','greeting'],['Hoi!','greeting'],
 ['Привет!','greeting'],['Cześć!','greeting'],
 ['Cum te simți?','wellbeing'],['Salut, Costi! Cum te simți?','wellbeing'],['Nu ne-am văzut de mult, cum mai ești?','wellbeing'],['Nu ne-am văzut de mult timp! Ce mai faci?','wellbeing'],['How are you feeling today?','wellbeing'],
 ["How's your day going?",'wellbeing'],['Comment tu te sens aujourd’hui ?','wellbeing'],['Wie fühlst du dich heute?','wellbeing'],
 ['Come stai?','wellbeing'],['¿Cómo estás?','wellbeing'],['Hoe voel je je?','wellbeing'],['Как дела?','wellbeing'],['Jak się czujesz?','wellbeing'],
 ['Salut! Spune-mi o glumă.',null],["Hi, what's the weather in London?",null],
 ['Bonjour, cherche des restaurants',null],['Thanks, but tell me more',null]
];
for(const [text,kind] of evaSocialCases)assert.equal(classifyEvaSocialTurn(text),kind,text);
assert.equal(evaSocialReply('greeting','ro'),'Salut! Cu ce te pot ajuta azi?');
assert.doesNotMatch(evaSocialReply('greeting','ro'),/mă simt|mulțumesc că ai întrebat/iu);
assert.equal(evaSocialReply('wellbeing','ro',[],'Costi'),'Salut, Costi! Sunt aici și gata să vorbim, mulțumesc că ai întrebat. Mă bucur să reluăm conversația. Tu cum mai ești? 😊');
assert.notEqual(evaSocialReply('greeting','ro',['Salut! Cu ce te pot ajuta azi?']),'Salut! Cu ce te pot ajuta azi?');
for(const lang of LANGUAGE_GATE_LANGUAGES){assert.ok(SOCIAL_TURN_LANGUAGES.includes(lang),lang);for(const kind of ['thanks','ack'])assert.ok(socialTurnReply(kind,lang).length>2,lang+kind)}
for(const lang of EVA_SOCIAL_COPY_LANGUAGES){assert.ok(evaSocialReply('greeting',lang).length>3,lang+' greeting');assert.ok(evaSocialReply('wellbeing',lang).length>3,lang+' wellbeing')}
assert.notEqual(socialTurnReply('thanks','ro',['Cu mare drag!'],0),'Cu mare drag!','varies from the latest reply');

let calls=0;const env={AI:{run:async()=>{calls++;return {response:'MODEL'}}}};
const ask=async(language,message,history=[])=>(await worker.fetch(new Request('https://x.test/api/chat',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({module:'assistant',language,message,history})}),env)).json();
let r=await ask('ro','Ok, nultumesc',[{role:'user',content:'Ce e un haiku?'},{role:'assistant',content:'Un haiku este o poezie scurtă japoneză.'}]);
assert.equal(r.conversational_reply,true);assert.ok(r.reply.length<60&&!/cuv[aâ]ntul|rezultate/i.test(r.reply),r.reply);
r=await ask('pl','Dziękuję bardzo');assert.match(r.reply,/przyjemno|Nie ma za co|Miło/);
r=await ask('hu','Köszönöm szépen');assert.match(r.reply,/Szívesen|segíthettem/);
r=await ask('ro','Mulțumesc, Eva!');assert.equal(r.conversation_intent,'assistant_thanks');
assert.equal(calls,0,'courtesy turns never call the model or a translator');

const src=(await import('node:fs')).readFileSync(new URL('./backend.js',import.meta.url),'utf8');
assert.match(src,/BACKGROUND FOR THE ASSISTANT ONLY \(not written by the user\)/,'evidence separated from the user message');
assert.match(src,/«nultumesc» înseamnă «mulțumesc»/,'typo guidance in the Romanian prompt');
console.log('assistant social turns 2026-12-02 OK');
