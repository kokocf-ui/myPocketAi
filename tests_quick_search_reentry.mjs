import assert from 'node:assert/strict';
import vm from 'node:vm';
import worker from './index.js';

// Exercise the actual generated quick-search client through two completed
// searches and a failed second request followed by the visible retry action.
const html=await(await worker.fetch(new Request('https://test.example/'))).text();
const start=html.indexOf('async function runModuleSearch(choice){');
const end=html.indexOf('function returnToModuleLanding(){',start);
assert.ok(start>0&&end>start,'Actual generated quick-search runner is present');

const state={language:'ro',currentModule:'maps',moduleSearchGeneration:0,moduleSearchBusy:false,
 moduleSearchResults:[],moduleSearchReply:'',moduleSearchCategory:null,mixedSearchAbort:null};
const requests=[],rendered=[],statuses=[],retryButtons=[],diagnostics=[];
const responses=[
 {status:'success',places:[{id:'map-1',name:'Maps result'}],search_ok:true},
 {status:'success',places:[{id:'hotel-1',name:'Hotel result'}],search_ok:true},
 Object.assign(new Error('temporary upstream response'),{code:'backend_non_json_response',retryable:true}),
 {status:'success',places:[{id:'hotel-2',name:'Hotel result after retry'}],search_ok:true}
];
const sandbox={
 state,AbortController,Promise,console:{error(){}},
 newQuickSearchDiagnosticId:()=>`qs-test-${state.moduleSearchGeneration+1}`,
 appendQuickSearchDiagnostic:report=>diagnostics.push(report),
 setTimeout:()=>({}),clearTimeout:()=>{},
 cancelTransitAccess(){},setModuleLayerMode(){},localizedQuickChoiceTitle:choice=>choice.title,
 moduleSearching(){},needsLocation:()=>false,getCurrentCoordinates:async()=>({latitude:51.5,longitude:-0.1}),
 dialogText:(ro)=>ro,localizedQuickPlaceSearchPrompt:()=> 'Caută categoria selectată în apropierea mea.',
 fetchQuickPlaceResponse:async(body,query,signal,retry)=>{
  requests.push({module:body.module,category:body.place_category,signal,retry});
  const response=responses.shift();if(response instanceof Error)throw response;return response;
 },
 renderModulePlaces:places=>rendered.push(places.map(place=>place.id)),
 moduleStatus:text=>statuses.push(text),
 document:{createElement:tag=>({tag,addEventListener(type,listener){this.listener=listener},style:{}})},
 $(id){return id==='moduleLayerBody'?{append(button){retryButtons.push(button)}}:null}
};
vm.createContext(sandbox);
const run=vm.runInContext(html.slice(start,end)+';runModuleSearch',sandbox);
const mapsChoice={kind:'places',title:'Muzee',prompt:'Găsește muzee în apropierea mea.',placeCategory:'museum'};
const hotelChoice={kind:'places',title:'Hoteluri',prompt:'Găsește hoteluri în apropierea mea.',placeCategory:'hotel'};

await run(mapsChoice);
assert.equal(state.moduleSearchBusy,false,'First successful search releases the busy lock');
assert.deepEqual(rendered.at(-1),['map-1']);
assert.equal(diagnostics.length,1,'Successful local search exposes a diagnostic record');
assert.equal(diagnostics[0].category,'museum');

state.currentModule='travel';
await run(hotelChoice);
assert.equal(state.moduleSearchBusy,false,'Second sequential search releases the busy lock');
assert.deepEqual(rendered.at(-1),['hotel-1']);
assert.equal(requests.length,2,'Maps and Hotels each issue an independent request');

await run(hotelChoice);
assert.equal(state.moduleSearchBusy,false,'A failed second request must not leave quick search locked');
assert.equal(retryButtons.length,1,'Transient POI failure offers an explicit retry');
assert.equal(typeof retryButtons[0].listener,'function');
await retryButtons[0].listener();
assert.equal(state.moduleSearchBusy,false,'Retry also releases the busy lock');
assert.deepEqual(rendered.at(-1),['hotel-2']);
assert.equal(requests.length,4,'A retry starts a fresh request after the previous failure');

// A successful HTTP response containing only a generic AI reply is not a POI result.
responses.unshift({status:'success',places:[],search_ok:false,reply:'Try generic map websites',search_error_code:'PLACE_CATEGORY_UNRECOGNIZED',search_diagnostic_id:'qs-unverified'});
await run(mapsChoice);
assert.equal(state.moduleSearchBusy,false);
assert.match(statuses.at(-1),/Răspunsul general a fost ignorat/);
assert.deepEqual(rendered.at(-1),['hotel-2'],'An unverified generic answer is never rendered as a location result');
assert.equal(diagnostics.at(-1).id,'qs-unverified');

// The same cancellation helper used when leaving the quick-search layer must
// abort the active provider request and release the lock so another search can start.
const cancelStart=html.indexOf('function cancelModuleSearch(){');
const cancelEnd=html.indexOf('\nfunction openModule(',cancelStart);
assert.ok(cancelStart>=0&&cancelEnd>cancelStart,'Shared quick-search cancellation helper is present');
const controller=new AbortController();
state.moduleSearchAbort=controller;state.moduleSearchBusy=true;
vm.runInContext(html.slice(cancelStart,cancelEnd),sandbox);
sandbox.cancelModuleSearch();
assert.equal(controller.signal.aborted,true,'Leaving a pending search aborts its network request');
assert.equal(state.moduleSearchAbort,null);
assert.equal(state.moduleSearchBusy,false,'Cancellation cannot leave Maps or Hotels stuck as busy');
assert.equal(state.moduleSearchGeneration,6,'Cancellation invalidates any late result from the prior request');

let activeSignal;
sandbox.fetchQuickPlaceResponse=(_body,_query,signal)=>{
 activeSignal=signal;
 return new Promise((_,reject)=>signal.addEventListener('abort',()=>reject(new DOMException('Search cancelled','AbortError')),{once:true}));
};
state.currentModule='maps';
const staleSearch=run(mapsChoice);
await new Promise(resolve=>setImmediate(resolve));
assert.equal(state.moduleSearchBusy,true,'A pending Maps search holds the busy lock');
sandbox.cancelModuleSearch();
assert.equal(activeSignal.aborted,true,'Back/navigation aborts the actual in-flight POI request');
state.currentModule='travel';
sandbox.fetchQuickPlaceResponse=async()=>({status:'success',places:[{id:'hotel-after-cancel',name:'Hotel'}],search_ok:true});
await run(hotelChoice);
await staleSearch;
assert.equal(state.moduleSearchBusy,false,'A new Hotels search works after cancelling the old Maps request');
assert.deepEqual(rendered.at(-1),['hotel-after-cancel']);
assert.equal(state.moduleSearchGeneration,9,'Late cancellation cannot supersede the fresh search');
console.log('PASS consecutive Maps/Hotels quick searches, retry recovery, and re-entry after aborting a stale request');
