import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {pathToFileURL} from 'node:url';
import path from 'node:path';
import {addRomanianWalkingAccess} from './ro_urban_walking.mjs';
import {mockOfflineUiTranslation} from './tests_browser_fixture_network.mjs';
import {chromium} from 'playwright-core';
const {default:app}=await import(process.env.POCKET_BUNDLE?pathToFileURL(path.resolve(process.env.POCKET_BUNDLE)).href:'./index.js');
let html=await(await app.fetch(new Request('https://test.local/'))).text();
const hook=String.raw`
window.__mixed={
 init(data){state.language='ro';pocketRevealMainApp();openModule('maps');state.lastTransitChoice={kind:'transit',mixedJourney:true,transitDirect:true,journeyOrigin:data.test_origin||{latitude:51.48,longitude:.29,label:'Locația mea GPS'},transitDestination:{latitude:47.05,longitude:21.92,label:'Adresa finală Oradea'}};document.getElementById('moduleQuickLayer').classList.add('open');document.getElementById('moduleQuickLayer').setAttribute('aria-hidden','false');renderMixedUnifiedResults(data,state.lastTransitChoice)},
 wizard(){
  oneFieldJourneyIncoming={selected_origin:{latitude:51.48,longitude:.29,label:'District label',city:'Grays',country_code:'GB'},
   selected_destination:{latitude:47.05,longitude:21.92,label:'Piața Unirii',city:'Oradea',country_code:'RO'}};
  runModuleSearch=async choice=>{window.__capturedMixedChoice=choice};
  showOneFieldJourney({kind:'transit',mixedJourney:true});
 },
 async select(){await selectTransitJourney(state.lastTransitResponse.transit,0)}
};`;
html=html.replace('function extraFunGames(){',hook+'\nfunction extraFunGames(){');
const at=m=>new Date(Date.now()+m*60000).toISOString();
const a={latitude:51.48,longitude:.29},via={latitude:48.85,longitude:2.35},d={latitude:47.05,longitude:21.92};
const data={international_journey:true,flight_search_status:'candidate_results_only',transit_available:true,transit:[{
 provider:'Fixture schedule',time_zone:'Europe/London',startDateTime:at(60),arrivalDateTime:at(600),durationMinutes:540,
 boarding_stop:{...a,label:'London station',departure_time:at(60)},
 legs:[{mode:'train',from:'London station',to:'Paris station',departurePoint:a,arrivalPoint:via,operator:'Eurostar',departureTime:at(60),arrivalTime:at(200)},
 {mode:'coach',from:'Paris coach terminal',to:'Oradea terminal',departurePoint:via,arrivalPoint:d,operator:'FlixBus',departureTime:at(260),arrivalTime:at(600)}]}],
 operator_options:[{mode:'coach',from:'London',to:'Oradea',operator:'FlixBus'}],
 flight_candidates:[{itinerary:{completeDoorToDoor:false}}]};
const localOrigin={latitude:47.04,longitude:21.95,label:'Public synthetic departure'},localDestination={latitude:47.05,longitude:21.92,label:'Adresa finală Oradea'};
const localTrip=await addRomanianWalkingAccess({GEOAPIFY_API_KEY:'fixture'},{
 provider:'Romania GTFS static',scheduled:true,real_time:false,startDateTime:at(60),arrivalDateTime:at(90),
 access:{latitude:47.043,longitude:21.952,stop_name:'Boarding stop'},egress:{latitude:47.052,longitude:21.921,stop_name:'Alighting stop'},
 legs:[{mode:'bus',from:'Boarding stop',to:'Alighting stop',fromStopId:'a',toStopId:'b',departureTime:at(60),arrivalTime:at(90)}]
},localOrigin,localDestination,{fetchImpl:async url=>{
 const coords=new URL(url).searchParams.get('waypoints').split('|').map(v=>v.split(',').map(Number)).map(([lat,lon])=>[lon,lat]);
 return Response.json({features:[{properties:{distance:500,time:300},geometry:{type:'LineString',coordinates:coords}}]});
}});
const localData={test_origin:localOrigin,transit:[{...localTrip,legs:localTrip.legs.slice(1)}],flight_search_status:'not_applicable_local'};
const server=createServer((req,res)=>{
 if(req.method==='POST'){res.writeHead(503,{'content-type':'application/json'});res.end(JSON.stringify({status:'error'}));return}
 res.setHeader('content-type','text/html;charset=utf-8');res.end(html);
});await new Promise(ok=>server.listen(0,'127.0.0.1',ok));
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH,headless:true,args:['--no-sandbox']});
try{
 for(const width of [360,393,430]){
  const page=await browser.newPage({viewport:{width,height:817},isMobile:true,hasTouch:true}),errors=[];let external=0;
  page.on('pageerror',e=>errors.push(e.message));
  await page.route('**/*',route=>{if(route.request().url().startsWith('http://127.0.0.1:'))return route.continue();external++;return route.abort()});
  await mockOfflineUiTranslation(page);
  await page.goto('http://127.0.0.1:'+server.address().port+'/?nativeLaunch=1');await page.evaluate(d=>window.__mixed.init(d),data);
  const body=page.locator('#moduleLayerBody');
  assert.equal(await body.locator('.transit-journey-choice').count(),1,'Only the complete endpoint-anchored fixture is shown');
  assert.equal(await body.locator('.mixed-unverified-candidate').count(),0,'Operator-only and flight-only evidence are hidden');
  await page.evaluate(d=>window.__mixed.init(d),{...data,transit:[]});
  assert.equal(await body.locator('.transit-journey-choice').count(),0);
  assert.equal(await body.locator('.mixed-no-routes-note').count(),1);
  await page.evaluate(d=>window.__mixed.init(d),{...data,transit:[{...data.transit[0],legs:[{...data.transit[0].legs[0],unverifiedConnection:true},data.transit[0].legs[1]]}]});
  assert.equal(await body.locator('.transit-journey-choice').count(),0,'An unverified first stage is not presented as a journey');
  await page.evaluate(d=>window.__mixed.init(d),localData);
  const localChoices=await body.locator('.transit-journey-choice').count();
  if(localChoices!==1){
   console.error('LOCAL_DATA_DIAG:',JSON.stringify(await page.evaluate(d=>{
    const origin=state.lastTransitChoice?.journeyOrigin,destination=state.lastTransitChoice?.transitDestination;
    const raw=d?.transit?.[0],restored=raw?completeRomanianUrbanAccessLeg(raw,origin):null;
    const elig=restored?mixedCompleteGroundJourney(restored,origin,destination):false;
    const feas=restored?feasibleTransitChoices([restored]).length:0;
    return {errors:window.__diagErrors||[],width:window.innerWidth,origin,destination,hasRaw:Boolean(raw),restoredLegs:restored?.legs?.length,elig,feas,bodyHtml:document.getElementById('moduleLayerBody')?.innerHTML?.slice(0,500),view:state.currentView,module:state.currentModule,quickOpen:document.getElementById('moduleQuickLayer')?.classList.contains('open')};
   },localData)),'PAGEERRORS:',JSON.stringify(errors));
  }
  assert.equal(localChoices,1,'Legacy urban result survives the real browser renderer');
  assert.equal(await body.locator('.mixed-no-routes-note').count(),0);
  assert.equal(await body.locator('.mixed-flight-search-disclosure').count(),0,'No false globally-disabled flight warning on local trips');
  const beforeWizard=external;
  await page.evaluate(()=>window.__mixed.wizard());
  assert.equal(await body.getByRole('button',{name:'Transport mixt',exact:true}).count(),0,'Mixed entry is intentionally paused, not merely visually disabled');
  assert.equal(await body.getByRole('button',{name:'Mașină',exact:true}).count(),1,'Car planning remains available');
  assert.equal(await page.evaluate(()=>window.__capturedMixedChoice),undefined,'No mixed request during destination confirmation');
  assert.equal(external,beforeWizard,'Paused mixed UI cannot trigger a provider request');
  assert.deepEqual(errors,[]);await page.close();
 }
 console.log('PASS production mobile 360/393/430: complete door-to-door fixtures only, incomplete alternatives withheld, mixed wizard paused/car kept; underlying renderer preserved');
}finally{await browser.close();await new Promise(ok=>server.close(ok))}
