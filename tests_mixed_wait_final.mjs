import assert from 'node:assert/strict';
import vm from 'node:vm';
import frontend from './index.js';
const html=await(await frontend.fetch(new Request('https://test.example/'))).text();
const start=html.indexOf('async function runModuleSearch(choice){'),end=html.indexOf('function returnToModuleLanding(){',start);
assert.ok(start>0&&end>start);
let release,progress,shown=[],statuses=[];
const state={language:'ro',currentModule:'maps',moduleSearchGeneration:0,moduleSearchBusy:false};
const choice={kind:'transit',title:'Transport mixt',prompt:'Transport mixt',transitDirect:true,mixedJourney:true,
 journeyOrigin:{latitude:47,longitude:22},transitDestination:{latitude:44,longitude:26}};
const sandbox={state,AbortController,Promise,setTimeout,clearTimeout,console:{error(){}},
 cancelTransitAccess(){},setModuleLayerMode(){},localizedQuickChoiceTitle:()=>'',moduleSearching:()=>statuses.push('searching'),
 needsLocation:()=>true,dialogText:(ro,en)=>ro,renderMixedUnifiedResults:data=>shown.push(data),
 scheduleMixedAutoRefresh(){},moduleStatus:text=>statuses.push(text),
 fetchQuickPlaceResponse:(_body,_q,_signal,_retry,onProgress)=>{progress=onProgress;return new Promise(ok=>{release=ok})}};
const run=vm.runInNewContext(html.slice(start,end)+';runModuleSearch',sandbox);
let task=run(choice);
assert.equal(statuses.at(-1),'searching');
progress({transit:[{id:'partial'}],status:'success'});
assert.equal(shown.length,0,'A partial event cannot populate the results');
release({status:'success',reply:'final',transit:[{id:'final'}]});await task;
assert.equal(shown.length,1);assert.equal(shown[0].transit[0].id,'final');
task=run(choice);progress({operator_options:[{id:'partial'}]});
release({status:'success',reply:'partial',mixed_search_incomplete:true,operator_options:[{id:'partial'}]});await task;
assert.equal(shown.length,1,'An interrupted stream cannot display partial results');
assert.match(statuses.at(-1),/întreruptă/);
task=run(choice);progress({transit:[{id:'stale'}]});state.moduleSearchGeneration++;
release({status:'success',reply:'late',transit:[{id:'late'}]});await task;
assert.equal(shown.length,1,'A cancelled/obsolete search cannot overwrite the current screen');
console.log('PASS actual generated mixed-search client: loading until final, interrupted result and stale completion suppressed');
