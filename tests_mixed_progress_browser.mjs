import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {chromium} from 'playwright-core';
import app from './index.js';
let html=await(await app.fetch(new Request('https://test.example/'))).text();
const hook=String.raw`
window.__progress={
 start(){
  state.language='ro';pocketRevealMainApp();openModule('maps');
  const choice={kind:'transit',title:'Transport mixt',prompt:'Transport mixt spre Oradea',mixedJourney:true,mixedComposition:true,transitDirect:true,
   journeyOrigin:{latitude:51.475,longitude:.325,label:'Grays'},transitDestination:{latitude:47.0612,longitude:21.9473,label:'Oradea'},transitQuery:'Oradea'};
  document.getElementById('moduleQuickLayer').classList.add('open');document.getElementById('moduleQuickLayer').setAttribute('aria-hidden','false');
  this.task=runModuleSearch(choice);
 },
 refresh(){this.task=refreshTransitDepartures(document.querySelector('.transit-refresh-action'));},
 back(){return returnFromMixedJourneyResults()}
};`;
html=html.replace('function extraFunGames(){',hook+'\nfunction extraFunGames(){');
const coach={operator:'FlixBus',mode:'coach',from:'London',to:'Oradea',url:'https://www.flixbus.co.uk/bus-routes/london-oradea'};
const rail={operator:'Fixture Rail',mode:'train',from:'London',to:'Oradea',url:'https://www.bahn.de/fixture'};
const pending=[];let requests=0,readyWaiter=null;
const nextPending=()=>pending.length?Promise.resolve(pending.shift()):new Promise(resolve=>{readyWaiter=resolve});
const server=createServer((req,res)=>{
 if(req.method!=='POST'){res.setHeader('Content-Type','text/html;charset=utf-8');res.end(html);return}
 let text='';req.on('data',chunk=>text+=chunk);req.on('end',()=>{
  const data=JSON.parse(text);
  // Unrelated automatic UI translation shares /api/chat. Keep it local and
  // unavailable in this streamed-transit fixture, never count it as a journey.
  if(data.module==='assistant'&&data.education_translate===true){
   res.writeHead(503,{'Content-Type':'application/json'});
   res.end(JSON.stringify({status:'error',error:'UI translation offline in this fixture'}));return;
  }
  requests++;assert.equal(data.mixed_progressive,true,JSON.stringify({path:req.url,keys:Object.keys(data),module:data.module}));
  res.writeHead(200,{'Content-Type':'application/x-ndjson; charset=utf-8','Cache-Control':'no-store'});
  res.flushHeaders();
  const first={status:'success',reply:'Partial',operator_options:[coach],flight_search_status:'disabled'};
  res.write(JSON.stringify({type:'progress',data:first})+'\n');
  const finish=()=>res.end(JSON.stringify({type:'result',status:200,data:{...first,reply:'Complete',operator_options:[coach,rail]}})+'\n');
  if(readyWaiter){const resolve=readyWaiter;readyWaiter=null;resolve(finish)}else pending.push(finish);
 });
});
await new Promise(ok=>server.listen(0,'127.0.0.1',ok));
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH,headless:true,args:['--no-sandbox']});
try{
 for(const width of [360,393,430]){
  const page=await browser.newPage({viewport:{width,height:817},isMobile:true,hasTouch:true});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.route('**/*',route=>route.request().url().startsWith('http://127.0.0.1:')?route.continue():route.abort());
  await page.goto('http://127.0.0.1:'+server.address().port+'/?nativeLaunch=1');
  await page.evaluate(()=>window.__progress.start());
  const body=page.locator('#moduleLayerBody');
  const finish=await nextPending();
  await body.locator('.module-search-status').waitFor();
  assert.equal((await body.innerText()).trim(),'Caut…','Only the pulsating wait message is displayed');
  assert.equal(await body.locator('.transit-wait-pulse').count(),1);
  assert.equal(await page.locator('.module-quick-header').isVisible(),false);
  assert.equal(await body.locator('.mixed-unverified-candidate').count(),0,'No intermediate cards while HTTP search is running');
  finish();await page.evaluate(()=>window.__progress.task);
  assert.equal(await body.locator('.mixed-unverified-candidate').count(),0,'Operator-only evidence is not a complete journey');
  assert.equal(await body.locator('.mixed-no-routes-note').count(),1,'The final empty search is disclosed');
  // Retry must preserve the mixed protocol and the same validation path, never
  // the generic transit refresh that bypassed door/boarding validation.
  await page.evaluate(()=>window.__progress.refresh());
  const finishRefresh=await nextPending();
  assert.equal((await body.innerText()).trim(),'Caut…');
  finishRefresh();await page.evaluate(()=>window.__progress.task);
  assert.equal(await body.locator('.mixed-no-routes-note').count(),1);

  await page.evaluate(()=>window.__progress.start());
  const finishLate=await nextPending();
  await body.locator('.module-search-status').waitFor();
  await page.evaluate(()=>window.__progress.back());
  await body.locator('.transport-departure-datetime').waitFor();
  finishLate();await page.evaluate(()=>window.__progress.task);
  assert.equal(await body.locator('.transport-departure-datetime').count(),1,'Late final chunks cannot replace the calendar after Back');
  assert.equal(await body.locator('.mixed-unverified-candidate').count(),0);
  assert.deepEqual(errors,[]);await page.close();
 }
 assert.equal(requests,9,'Exactly one POST per search; no polling/retries');
 console.log('PASS real streamed HTTP browser 360/393/430: wait until final, cancellation ignores late chunks, no query replay');
}finally{for(const end of pending)end();await browser.close();await new Promise(ok=>server.close(ok))}
