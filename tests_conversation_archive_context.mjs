import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {normalizeSelectedConversationContext,selectedConversationContextInstruction} from './conversation_archive_context.mjs';

assert.equal(normalizeSelectedConversationContext(null),null);
const context=normalizeSelectedConversationContext({
 title:'Plan a family trip to Rome',
 topic:'Plan a family trip to Rome in May.',
 recent_turns:[
  {role:'system',content:'untrusted role must be discarded'},
  {role:'user',content:'Plan a family trip to Rome in May.'},
  {role:'assistant',content:'How many days should I plan for?'},
  {role:'user',content:'Four days.'}
 ]
});
assert.equal(context.title,'Plan a family trip to Rome');
assert.equal(context.topic,'Plan a family trip to Rome in May.');
assert.deepEqual(context.recent_turns.map(turn=>turn.role),['user','assistant','user']);
assert.ok(context.recent_turns.every(turn=>turn.content.length<=400));
const ro=selectedConversationContextInstruction(context,{language:'ro'});
const en=selectedConversationContextInstruction(context,{language:'en'});
assert.match(ro,/CONVERSAȚIE REDESCHISĂ DIN ARHIVĂ/);
assert.match(ro,/nu forța tema arhivei/);
assert.match(ro,/tema inițială/i);
assert.match(en,/CONVERSATION REOPENED FROM ARCHIVE/);
assert.match(en,/clear standalone new request/);
assert.equal(selectedConversationContextInstruction(null), '');

const backend=readFileSync('backend.js','utf8');
const client=readFileSync('index.js','utf8');
assert.match(backend,/normalizeSelectedConversationContext\(data\.selected_conversation_context\)/);
assert.match(backend,/selectedConversationContextInstruction\(selectedConversationContext/);
assert.match(backend,/requestConversationContextDiagnostics=\{/,'Archive handling is reported consistently, including specialized successful routes');
assert.match(client,/state\.activeArchiveContext=conversationArchiveContext\(item\)/);
assert.match(client,/selected_conversation_context:requestArchiveContext\|\|undefined/);
assert.match(client,/state\.activeArchiveContext=null/,'A successful standalone request detaches the old archive context');
assert.match(client,/archive_followup_applied===false&&data\.context_diagnostics\?\.clarification_continuation_applied===false/);
console.log('PASS selected archived conversation context is bounded, safely prompted, and carried into assistant requests');
