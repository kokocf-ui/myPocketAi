import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFileSync} from 'node:fs';

const ui=readFileSync('index.js','utf8');
assert.match(ui,/message:choice\.kind==='places'\?localizedQuickPlaceSearchPrompt\(\):choice\.prompt,language:state\.language/,
 'Quick searches send the app-selected language and matching localized prompt');
const promptStart=ui.indexOf('const QUICK_PLACE_SEARCH_PROMPTS=');
const start=ui.indexOf('async function fetchQuickPlaceResponse(');
assert.ok(promptStart>=0&&start>promptStart,'Localized quick-place prompts are present');
const end=ui.indexOf('\nasync function runModuleSearch(',start);
assert.ok(start>=0&&end>start,'Quick search fetch function is present');

const calls=[];
let replies=[];
const context={
 state:{language:'fr'},
 CLIENT_CONFIG:{apiUrl:'/api/chat'}, 
 dialogText:(ro,en)=>en,
 fetch:async(url,options)=>{
  calls.push({url,options,body:JSON.parse(options.body)});
  const next=replies.shift();
  if(next instanceof Error)throw next;
  return Response.json(next.body,{status:next.status||200});
 },
 setTimeout,clearTimeout,
 AbortSignal,DOMException,
};
vm.createContext(context);
const promptEnd=ui.indexOf('\nfunction setModuleLayerMode',promptStart);
assert.ok(promptEnd>promptStart,'Localized prompt helper has a bounded declaration');
vm.runInContext(ui.slice(promptStart,promptEnd)+';globalThis.localizedQuickPlaceSearchPrompt=localizedQuickPlaceSearchPrompt;globalThis.quickPlacePrompts=QUICK_PLACE_SEARCH_PROMPTS;',context);
assert.match(context.localizedQuickPlaceSearchPrompt(),/catégorie sélectionnée/);
context.state.language='ro';
assert.match(context.localizedQuickPlaceSearchPrompt(),/categoria selectată/);
context.state.language='az';
assert.match(context.localizedQuickPlaceSearchPrompt(),/Seçilmiş kateqoriyaya/);
const offeredLanguages=[...ui.matchAll(/<option value="([a-z]{2})">/g)].map(match=>match[1]);
assert.deepEqual([...Object.keys(context.quickPlacePrompts)].sort(),offeredLanguages.sort(),
 'Every language offered by Settings has a localized quick-place search prompt');
vm.runInContext(ui.slice(start,end)+';globalThis.fetchQuickPlaceResponse=fetchQuickPlaceResponse;',context);

const errorPayload={status:'error',error_code:'backend_non_json_response',retryable:true,diagnostic_id:'diag-test-123',backend_http_status:500};
const successPayload={status:'success',places:[{name:'Corner shop'}],search_ok:true};
const request={message:'Găsește băcănii în apropierea mea.',language:'ro',module:'travel',quick_place_search:true,search_diagnostic_id:'qs-test-123'};

// First response is the proxy's normalized non-JSON upstream error. The same
// idempotent quick-search request is retried, so transient failures recover
// without restarting the app.
calls.length=0;
replies=[{body:errorPayload,status:502},{body:successPayload}];
const recovered=await context.fetchQuickPlaceResponse(request,{message:request.message},null,true);
assert.equal(recovered.status,'success');
assert.equal(calls.length,2);
assert.deepEqual(calls.map(call=>call.body.language),['ro','ro']);
assert.deepEqual(calls.map(call=>call.body.place_category),[undefined,undefined]);
assert.deepEqual(calls.map(call=>call.body.search_diagnostic_id),['qs-test-123','qs-test-123']);

// The transport helper forwards the selected UI locale rather than replacing
// it with Romanian for a French quick search.
calls.length=0;
replies=[{body:successPayload}];
const frenchRequest={message:'Recherchez les lieux de la catégorie sélectionnée près de moi.',language:'fr',module:'travel',quick_place_search:true,place_category:'corner_shop'};
await context.fetchQuickPlaceResponse(frenchRequest,{message:frenchRequest.message,place_category:'corner_shop'},null,true);
assert.equal(calls.length,1);
assert.equal(calls[0].body.language,'fr');
assert.match(calls[0].body.message,/catégorie sélectionnée/);
assert.equal(calls[0].body.place_category,'corner_shop');

// Persistent upstream failures remain visible, but are bounded to one retry.
calls.length=0;
replies=[{body:errorPayload,status:502},{body:errorPayload,status:502}];
await assert.rejects(context.fetchQuickPlaceResponse(request,{message:request.message},null,true),error=>{
 assert.equal(error.code,'backend_non_json_response');
 assert.equal(error.retryable,true);
 assert.equal(error.diagnosticId,'qs-test-123');
 assert.equal(error.upstreamDiagnosticId,'diag-test-123');
 assert.equal(error.backendHttpStatus,500);
 return true;
});
assert.equal(calls.length,2);

// A non-retryable backend/client error is not retried.
calls.length=0;
replies=[{body:{status:'error',error_code:'client_required'},status:403}];
await assert.rejects(context.fetchQuickPlaceResponse(request,{message:request.message},null,true),error=>{
 assert.equal(error.code,'client_required');
 return true;
});
assert.equal(calls.length,1);

// Internal diagnostics stay in the developer console, not the customer-facing
// screen; persistent transient errors offer an explicit retry action.
assert.match(ui,/const retryable=error\?\.retryable===true\|\|temporary\|\|expired\|\|mixedInterrupted/);
assert.match(ui,/if\(retryable&&choice\.kind==='places'\)\{/,'Explicit retry action is scoped to POI searches');
assert.match(ui,/retry\.textContent=dialogText\('Încearcă din nou','Try again'\)/);
assert.match(ui,/diagnosticId:String\(error\?\.diagnosticId\|\|''\)\.slice\(0,80\)/);
assert.doesNotMatch(ui,/function appendQuickSearchDiagnostic\(report\)/,'Search diagnostics are not rendered in the customer-facing screen');
assert.match(ui,/search_diagnostic_id:choice\.kind==='places'\?searchDiagnosticId:undefined/,'Only local-place searches send the client diagnostic ID to backend for server logs');
assert.match(ui,/data\.search_ok!==true/,'Generic replies without a verified local-search outcome are rejected');
assert.match(ui,/PLACE_SEARCH_UNVERIFIED/);
assert.doesNotMatch(ui,/Diagnostic căutare|Copiază diagnosticul/,'No diagnostic panel or copy button appears in the app UI');
assert.doesNotMatch(ui,/\+\(error\?\.code\?' · '\+String\(error\.code\)/,
 'backend error codes and request IDs are not rendered in the mobile UI');
console.log('Quick-search retry regression tests passed.');
