import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFileSync} from 'node:fs';
import app from './index.js';

const response=await app.fetch(new Request('https://memory-ui.test/'));
const html=await response.text();
for(const id of ['pocketAssistantMemoryPanel','pocketAssistantMemoryEnabled',
 'pocketAssistantMemoryDescription','pocketAssistantMemoryStatus','pocketAssistantMemoryForget',
 'pocketAssistantMemoryItems','pocketAssistantMemoryProposals',
 'pocketAssistantMemorySavedTitle','pocketAssistantMemoryProposalTitle',
 'pocketAssistantMemoryAdd','pocketAssistantMemoryAddHint','pocketAssistantMemoryAddEditor','pocketSettingsNav']){
 assert.ok(html.includes('id="'+id+'"'),'Missing assistant-memory control '+id);
}
assert.match(html,/dezactivată inițial/i,'Memory is opt-in by default');
assert.match(html,/fiecare propunere trebuie aprobată separat/i,'Every proposal needs its own explicit approval');
assert.match(html,/Nu se salvează conversațiile complete/,'The UI explains that raw chat history is not copied into memory');
assert.match(html,/valorile structurate aprobate sunt trimise/i,'The UI discloses that only approved structured facts are sent with assistant requests');
assert.match(html,/only approved structured values are sent/i,'The English privacy description makes the same disclosure');
assert.match(html,/assistant_memory_proposal/,'The UI receives structured proposals rather than saved updates');
assert.match(html,/memoryApi\.setEnabled\(false\)/,'Turning memory off removes local memory and proposals');
assert.match(html,/assistant_memory:state\.currentView==='assistant'/,'Memory is included only for the main assistant conversation');
assert.match(html,/mypocketai\.assistant-memory\.v1/,'The feature has a dedicated local-storage namespace');
const source=readFileSync('index.js','utf8');
assert.match(source,/data\?\.assistant_memory_proposal\)\{const memoryApi=window\.pocketAssistantMemory/,
 'Responses are queued as proposals, never applied automatically');
assert.doesNotMatch(source,/applyServerUpdate/,'No response path automatically overwrites approved memories');
assert.match(source,/memoryApi\.approveProposal\(item\.id\)/,'Each proposal has an individual approve control');
assert.match(source,/memoryApi\.removeProposal\(item\.id\)/,'Pending proposals can be rejected');
assert.match(source,/memoryApi\.editProposal\(item\.id,change\)/,'Pending proposals can be edited before approval');
assert.match(source,/memoryApi\.setResidenceCountry\(control\.value\)/,'Saved residence can be edited individually');
assert.match(source,/memoryApi\.removeItem\(item\.key\)/,'Saved memories can be deleted individually');
assert.match(source,/memoryApi\.clear\(\)/,'All saved memories and proposals can be cleared together');
assert.match(source,/className='assistant-memory-back'[\s\S]*?heading\.append\(close,title\)/,'Memories dialog uses a top-left Back control');
assert.ok(source.includes("topLayer?.matches?.('#pocketAssistantMemoriesDialog,#pocketAccountDialog')"),'Android Back closes Memories and Account dialogs before navigating away');
assert.match(source,/assistant-memory-back\{[^}]*background:#8b283c/,'Memories Back control matches the burgundy account-dialog button');
assert.match(source,/function openAssistantMemoryAddEditor\(\)/,'The settings panel offers a visible manual add flow');
assert.match(source,/memoryApi\.setResidenceCountry\(countrySelect\?\.value\)/,'Manual residence memory is explicitly saved locally');
assert.match(source,/memoryApi\.setPreference\(key,true\)/,'Manual supported preferences are explicitly saved locally');
assert.match(source,/function openAssistantMemoryApprovalPrompt\(\)/,'A new proposal opens a direct approval dialog');
assert.match(source,/queueAssistantMemoryApprovalPrompts\(newIds\)/,'New proposals are prompted immediately instead of only showing a short toast');
assert.match(source,/Aprobă și salvează/,'The dialog has a clear individual approval action');
assert.match(source,/Mai târziu/,'The user can defer without approving or rejecting a proposal');
const script=html.match(/<script>([\s\S]*?)<\/script>/)?.[1];
assert.ok(script,'Rendered app includes its script');
new vm.Script(script,{filename:'assistant-memory-index.js'});
console.log('PASS opt-in settings, per-proposal approval/edit/rejection, individual memory controls, local-only payload and response wiring');
