import assert from 'node:assert/strict';
import worker from './backend.js';
import {classifyEvaTurn} from './eva_dialogue.mjs';
import {classifySocialTurn,classifyEvaSocialTurn} from './assistant_social_turns.mjs';
import {ASSISTANT_QUALITY_EVAL_CASES} from './assistant_quality_eval.mjs';

for(const testCase of ASSISTANT_QUALITY_EVAL_CASES){
  assert.equal(classifyEvaSocialTurn(testCase.message),testCase.socialKind,testCase.id+' social intent');
  if(testCase.thanksKind!==undefined)
    assert.equal(classifySocialTurn(testCase.message,testCase.language),testCase.thanksKind,testCase.id+' courtesy intent');
  if(testCase.taskNotIntercepted)
    assert.equal(classifyEvaTurn(testCase.message,{module:'assistant',language:testCase.language}),null,
      testCase.id+' must continue through normal task routing');
}

let aiCalls=0,providerCalls=0;
const originalFetch=globalThis.fetch,originalInfo=console.info;
globalThis.fetch=async()=>{providerCalls++;throw Error('No provider calls expected in the offline social evaluation')};
console.info=()=>{};
try{
  for(const testCase of ASSISTANT_QUALITY_EVAL_CASES.filter(value=>value.socialKind)){
    const body={message:testCase.message,module:'assistant',language:testCase.language};
    if(testCase.preferredName)body.user_profile={preferred_name:testCase.preferredName,age:34,sex:'male'};
    const response=await worker.fetch(new Request('https://quality-eval.test/api/chat',{
      method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(body)
    }),{AI:{run:async()=>{aiCalls++;return {response:'MODEL SHOULD NOT BE CALLED'}}}});
    const data=await response.json();
    assert.equal(response.status,200,testCase.id+' HTTP status: '+JSON.stringify(data));
    assert.equal(data.status,'success',testCase.id+' response status');
    assert.equal(data.conversation_intent,testCase.intent,testCase.id+' response intent');
    assert.ok(data.reply.includes(testCase.expectedReply),testCase.id+' reply: '+data.reply);
    assert.ok(data.reply.length<=testCase.maxChars,testCase.id+' reply length: '+data.reply.length);
    if(testCase.socialKind==='greeting')
      assert.doesNotMatch(data.reply,/mă simt|mulțumesc că ai întrebat|i'm doing well|thanks for asking/iu,
        testCase.id+' plain greeting must not answer an unasked wellbeing question');
  }
}finally{
  globalThis.fetch=originalFetch;console.info=originalInfo;
}
assert.equal(aiCalls,0,'Deterministic greetings and check-ins must not invoke AI');
assert.equal(providerCalls,0,'Social replies must not invoke external providers');
console.log(`PASS assistant offline quality eval: ${ASSISTANT_QUALITY_EVAL_CASES.length} intent cases, no social AI/provider calls`);
