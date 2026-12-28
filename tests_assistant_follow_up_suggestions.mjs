import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import worker from './backend.js';
import {
  ASSISTANT_FOLLOW_UP_MARKER,
  extractAssistantFollowUpSuggestions,
  sanitizeAssistantFollowUpSuggestions
} from './assistant_follow_up_suggestions.mjs';

const rawAnswer=`Panourile solare fotovoltaice transformă lumina în energie electrică.\n\n${ASSISTANT_FOLLOW_UP_MARKER}\n- Cum alegi puterea potrivită pentru locuință?\n- Ce baterie se potrivește sistemului?\n- Cum estimezi producția pe acoperiș?`;
const extracted=extractAssistantFollowUpSuggestions(rawAnswer);
assert.equal(extracted.reply,'Panourile solare fotovoltaice transformă lumina în energie electrică.');
assert.deepEqual(extracted.suggestions,[
  'Cum alegi puterea potrivită pentru locuință?',
  'Ce baterie se potrivește sistemului?',
  'Cum estimezi producția pe acoperiș?'
]);
assert.deepEqual(sanitizeAssistantFollowUpSuggestions([
  'Sugestie repetată pentru panoul solar?',
  'Sugestie repetată pentru panoul solar?',
  'https://example.test/fake',
  '<b>HTML nepermis</b>',
  'A doua idee, despre baterii?',
  'A treia idee, despre montaj?'
]),['Sugestie repetată pentru panoul solar?','A doua idee, despre baterii?','A treia idee, despre montaj?']);
const incomplete=extractAssistantFollowUpSuggestions('Răspuns complet.\n'+ASSISTANT_FOLLOW_UP_MARKER+'\n- O singură sugestie disponibilă?');
assert.equal(incomplete.reply,'Răspuns complet.');
assert.deepEqual(incomplete.suggestions,[],'Do not show a broken one-chip suggestion section');
assert.deepEqual(extractAssistantFollowUpSuggestions('Răspuns fără sugestii.'),{reply:'Răspuns fără sugestii.',suggestions:[]});

// The worker extracts the model's private tagged suggestions, returns them as
// structured data, and never makes provider calls to invent related facts.
let modelCalls=0,providerCalls=0,systemPrompt='';
const savedFetch=globalThis.fetch,savedInfo=console.info;
globalThis.fetch=async()=>{providerCalls++;throw Error('No provider calls expected')};
console.info=()=>{};
let response;
try{
  response=await worker.fetch(new Request('https://follow-up.test/api/chat',{
    method:'POST',headers:{'content-type':'application/json'},
    body:JSON.stringify({
      module:'assistant',language:'ro',enable_related_suggestions:true,
      message:'Scrie o explicație scurtă despre panourile solare.'
    })
  }),{AI:{run:async(_model,options)=>{
    modelCalls++;
    systemPrompt=options.messages[0].content;
    return {response:rawAnswer};
  }}});
}finally{globalThis.fetch=savedFetch;console.info=savedInfo}
const body=await response.json();
assert.equal(response.status,200,JSON.stringify(body));
assert.equal(body.status,'success');
assert.equal(body.reply,extracted.reply,'The tagged block is not shown in the answer text');
assert.deepEqual(body.follow_up_suggestions,extracted.suggestions);
assert.match(systemPrompt,/RELATED NEXT-STEP SUGGESTIONS/);
assert.equal(modelCalls,1,'Generate related prompts within the answer call, without an extra AI request');
assert.equal(providerCalls,0,'Related suggestions do not trigger an unrequested web/provider search');

// UI regression: render as accessible buttons, submit the selected prompt, and
// retain suggestions in locally saved/reopened conversations.
const source=readFileSync(new URL('./index.js',import.meta.url),'utf8');
assert.ok(source.includes("enable_related_suggestions:state.currentView==='assistant'"));
assert.ok(source.includes('followUpSuggestions:m.followUpSuggestions'));
assert.ok(source.includes('if(followUps.length)'));
assert.ok(source.includes("button.className='assistant-followup-chip'"));
assert.ok(source.includes('submitMessage()});'));
assert.ok(source.includes('if(followUps.length>=2)turn.followUpSuggestions=followUps'));

const start=source.indexOf('function assistantFollowUpValues(');
const end=source.indexOf('function resetChat()',start);
assert.ok(start>=0&&end>start,'the chat bubble renderer is present');
const uiCode=source.slice(start,end).replace(/\\\\/g,String.fromCharCode(92));
class FakeElement{
  constructor(){this.children=[];this.style={};this.listeners={};this.attributes={};this.textContent='';this.className='';this.scrollHeight=24;}
  append(...items){this.children.push(...items)}
  addEventListener(type,callback){this.listeners[type]=callback}
  setAttribute(name,value){this.attributes[name]=value}
  querySelector(){return null}
}
const document={createElement:()=>new FakeElement()};
const messagesEl=new FakeElement();
const state={messages:[],language:'ro',busy:false,currentView:'assistant'};
const inputEl={value:'',style:{},scrollHeight:36};
const sent=[];
const renderer=new Function('document','messagesEl','state','inputEl','requestAnimationFrame','prepareAnswerReader','appendAnswerText','learningLabel','submitMessage',
  uiCode+'\nreturn {assistantFollowUpValues,addBubble};')(
    document,messagesEl,state,inputEl,callback=>callback(),()=>{},(host,text)=>{host.textContent=text},(_ro,en)=>en,()=>sent.push(inputEl.value)
  );
const bubble=renderer.addBubble(extracted.reply,'assistant',false,{followUpSuggestions:extracted.suggestions});
assert.equal(bubble.children[1].className,'assistant-followups');
const chips=bubble.children[1].children[1].children;
assert.equal(chips.length,3);
assert.equal(chips[0].textContent,extracted.suggestions[0]);
chips[1].listeners.click();
assert.equal(inputEl.value,extracted.suggestions[1]);
assert.deepEqual(sent,[extracted.suggestions[1]],'tapping a chip submits the contextual follow-up');
state.busy=true;chips[2].listeners.click();
assert.deepEqual(sent,[extracted.suggestions[1]],'a stale suggestion cannot submit during another request');

console.log('PASS assistant related follow-ups: grounded prompt contract, separate answer field, tappable chips and local-history persistence');
