import assert from 'node:assert/strict';
import {resolveClarificationContinuation,clarificationContinuationInstruction} from './conversation_clarification.mjs';

const historyRo=[
 {role:'user',content:'Vreau să organizez o excursie la Roma pentru familia mea.'},
 {role:'assistant',content:'Te pot ajuta cu planul. În ce perioadă vrei să mergi?'}
];
const resolved=resolveClarificationContinuation('În luna mai.',historyRo);
assert.equal(resolved?.goal,historyRo[0].content,'Preserve the initial goal');
assert.equal(resolved?.answer,'În luna mai.','Keep the clarification answer');
assert.equal(resolved?.reason,'answer_to_recent_clarification');
assert.equal(resolveClarificationContinuation('În luna mai.',[...historyRo,{role:'user',content:'În luna mai.'}])?.goal,historyRo[0].content,'The current turn may also be present in the supplied history');
assert.match(clarificationContinuationInstruction(resolved,{language:'ro'}),/Păstrează scopul inițial/);
assert.match(clarificationContinuationInstruction(resolved,{language:'en'}),/Preserve the original goal/);

const historyEn=[
 {role:'user',content:'Help me choose a laptop for university, mostly writing and research.'},
 {role:'assistant',content:'What is your approximate budget?'}
];
assert.equal(resolveClarificationContinuation('About £700',historyEn)?.goal,historyEn[0].content);
assert.equal(resolveClarificationContinuation('Thanks',historyEn),null,'Courtesy does not masquerade as an answer');
assert.equal(resolveClarificationContinuation('Nothing',[{role:'user',content:'Hello.'},{role:'assistant',content:'What can I do for you?'}]),null,'A greeting does not become an original task that triggers continuity');
assert.equal(resolveClarificationContinuation('Mulțumesc.',historyRo),null,'Accented Romanian courtesy is normalized safely');
assert.equal(resolveClarificationContinuation('Can you compare two specific models for me?',historyEn),null,'A complete new question is not attached to the pending clarification');
assert.equal(resolveClarificationContinuation('În luna mai.',[{role:'user',content:historyRo[0].content}]),null,'No prior clarification means no inferred continuation');
assert.equal(resolveClarificationContinuation('În luna mai.',[
 ...historyRo,{role:'user',content:'De fapt, caută hoteluri în Paris.'}
]),null,'A newer user turn closes the prior clarification state');

const multipleClarifications=[
 {role:'user',content:'Plan a family trip to Rome.'},
 {role:'assistant',content:'Which month are you planning to go?'},
 {role:'user',content:'May.'},
 {role:'assistant',content:'How many days should I plan for?'}
];
const multiResolved=resolveClarificationContinuation('Four days.',multipleClarifications);
assert.equal(multiResolved?.goal,'Plan a family trip to Rome.','A chain of clarifications still anchors to the first user goal');
assert.deepEqual(multiResolved?.priorAnswers,['May.'],'Earlier clarification answers remain available as constraints');

const binaryClarification=[
 {role:'user',content:'Help me plan a weekend trip with my family.'},
 {role:'assistant',content:'Do you already have a destination in mind?'},
 {role:'user',content:'Yes.'},
 {role:'assistant',content:'Which city should I plan around?'}
];
assert.equal(resolveClarificationContinuation('Rome',binaryClarification)?.goal,
 'Help me plan a weekend trip with my family.','A brief yes/no answer can bridge consecutive clarifications');
assert.equal(resolveClarificationContinuation('Yes.',[
 {role:'user',content:'Help me plan a weekend trip with my family.'},
 {role:'assistant',content:'Do you already have a destination in mind?'}
])?.goal,'Help me plan a weekend trip with my family.','A bare confirmation answers a binary clarification');
assert.equal(resolveClarificationContinuation('Yes.',historyEn),null,'A bare confirmation is not attached to an unrelated open-ended question');
assert.equal(resolveClarificationContinuation('Yes.',[
 {role:'user',content:'What is two plus two?'},
 {role:'assistant',content:'Would you like me to explain the arithmetic?'}
]),null,'A generic offer to explain is not mistaken for a missing task detail');

const imperativeClarification=[
 {role:'user',content:'I need a plan for a small birthday dinner.'},
 {role:'assistant',content:'Please choose a cuisine and tell me how many guests are coming.'}
];
assert.equal(resolveClarificationContinuation('Italian, six guests.',imperativeClarification)?.goal,
 'I need a plan for a small birthday dinner.','Imperative clarification prompts are recognized without a question mark');
console.log('PASS clarification continuation preserves the original goal and binds only concise answers to the immediately preceding assistant question');
