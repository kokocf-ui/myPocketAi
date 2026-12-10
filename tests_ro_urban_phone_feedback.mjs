import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {test} from 'node:test';
import {webcrypto} from 'node:crypto';
import worker from './backend.js';
import {selectRomanianUrbanAlternatives as choose} from './ro_urban_alternatives.mjs';
import {pocketRouteManeuver,pocketManeuverSymbol} from './route_navigation_ui.mjs';
globalThis.crypto??=webcrypto;
const origin={latitude:47.05,longitude:21.92,city:'Oradea',country_code:'RO'},target={latitude:47.054,longitude:21.925,city:'Oradea',country_code:'RO'};
// Relative start (was a fixed date — a time bomb that expired once the clock
// passed it: the worker correctly answered departure_time_out_of_range).
const start=Math.ceil((Date.now()+3*3600000)/60000)*60000;
const t=n=>new Date(start+n*60000).toISOString();
const trip=(mode,n,line='1')=>({provider:'Romania GTFS static',scheduled:true,real_time:false,time_zone:'Europe/Bucharest',
 legs:[{mode,from:'Start',to:'Final',fromStopId:'A',toStopId:'B',departureTime:t(n),arrivalTime:t(n+15),lineNames:[line]}],
 startDateTime:t(n),arrivalDateTime:t(n+15),access:{...origin,stop_name:'Start'},egress:{...target,stop_name:'Final'}});
const fixtures=[trip('tram',1),trip('tram',20),trip('tram',25),trip('tram',30),trip('tram',35,'3'),trip('bus',40,'14')];
test('Mode, then corridor diversity; never fabricate a bus when none exists',()=>{
 assert.equal(choose(fixtures,4).length,4);
 assert.ok(choose(fixtures,4).some(j=>j.legs[0].mode==='bus'));
 assert.ok(choose(fixtures,4).some(j=>j.legs[0].lineNames[0]==='3'));
 assert.deepEqual(choose(fixtures,1),[fixtures[0]]);
 assert.ok(choose(fixtures.slice(0,5),4).every(j=>j.legs[0].mode==='tram'));
});
test('Worker retains sixth bus after walking feasibility rejects first tram, preserving real maneuvers',async()=>{
 const oldFetch=globalThis.fetch;let walks=0;
 globalThis.fetch=async url=>{
  const u=new URL(url);assert.equal(u.hostname,'api.geoapify.com');walks++;
  const coordinates=u.searchParams.get('waypoints').split('|').map(p=>p.split(',').map(Number)).map(([lat,lon])=>[lon,lat]);
  return Response.json({features:[{properties:{distance:50,time:60,legs:[{steps:[
   {distance:30,instruction:{text:'Mergi înainte.',type:'StartAt'}},
   {distance:20,instruction:{text:'Virează la dreapta.',type:'Right'}}
  ]}]},geometry:{type:'LineString',coordinates}}]});
 };
 try{
  const response=await worker.fetch(new Request('https://unit.test/api/chat',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({
   message:'Transport mixt din Centru spre Gară Oradea',language:'ro',history:[],module:'maps',mixed_journey:true,
   journey_origin:origin,transit_destination:target,transit_departure_at:t(0)
  })}),{RO_URBAN_API_TOKEN:'0123456789abcdef0123456789abcdef0123456789abcdef',
   RO_URBAN_VPC:{fetch:async(url,opts)=>{assert.equal(JSON.parse(opts.body).maxResults,6,'Fetch six provider candidates before feasibility, regardless of display limit');return Response.json({status:'success',journeys:fixtures})}},GEOAPIFY_API_KEY:'test',AI:{run:async()=>({response:'mock'})}});
  const data=await response.json();
  assert.equal(data.transit_available,true,JSON.stringify(data).slice(0,500));
  assert.equal(data.transit.length,4,'Refill feasible alternatives rather than collapse to one tram');
  assert.ok(data.transit.some(j=>j.legs.some(l=>l.mode==='bus')),'Sixth provider result survives enrichment and final limit');
  assert.ok(data.transit.every(j=>j.firstVehicleDepartureTime!==t(1)),'Uncatchable departure is still rejected');
  assert.equal(walks,2,'Per-search cache preserves Worker subrequest budget');
  const route={distanceMeters:50,steps:data.transit[0].legs[0].steps};
  const cue=pocketRouteManeuver(route,{totalMeters:50,alongMeters:0,away:0},10);
  assert.equal(cue.status,'turn');assert.equal(cue.text,'Virează la dreapta.');
  assert.equal(pocketManeuverSymbol(cue),'↱','Direction cue uses real provider maneuver');
 }finally{globalThis.fetch=oldFetch;}
});
test('Old coordinate-only API responses trigger instruction enrichment in selection and map',()=>{
 const page=readFileSync(new URL('./index.js',import.meta.url),'utf8');
 assert.match(page,/const preRoute=transitWalkLeg[^\n]+leg0\.steps\.some/);
 assert.match(page,/if\(verified&&!\(verified.steps\|\|\[\]\).some[\s\S]*?transitStreetPath/);
});
