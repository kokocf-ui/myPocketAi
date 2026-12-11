import {readFileSync} from 'node:fs';
import {prioritizeRomanianEnrichment} from './ro_door_to_door.mjs';
import assert from 'node:assert/strict';
import {completeRomanianUrbanAccessLeg,addRomanianWalkingAccess} from './ro_urban_walking.mjs';
import {mixedCompleteGroundJourney as complete} from './mixed_complete_journey.mjs';
import {transportRequestSignal,transportRequestSignals} from './transit_deadline.mjs';
import {discoverAirportCandidates} from './mixed_airport_discovery.mjs';
import {searchMixedIndicativeOptions} from './mixed_indicative_search.mjs';
// Matches the legacy deployed GTFS contract, not an idealized all-coordinate fixture.
const origin={latitude:47.04,longitude:21.95,label:'Public synthetic origin'};
const a={latitude:47.043,longitude:21.952,stop_name:'Boarding stop'};
const b={latitude:47.061,longitude:21.947,stop_name:'Alighting stop'};
const destination={latitude:47.063,longitude:21.946,label:'Public synthetic destination'};
const t=n=>new Date(Date.parse('2026-12-07T08:00:00Z')+n*60000).toISOString();
const vehicle={mode:'bus',from:'Boarding stop',to:'Alighting stop',fromStopId:'a',toStopId:'b',departureTime:t(20),arrivalTime:t(40)};
const fixture={provider:'Romania GTFS static',scheduled:true,real_time:false,
 startDateTime:t(15),arrivalDateTime:t(40),durationMinutes:25,access:a,egress:b,legs:[vehicle]};
const route=async url=>{
 const u=new URL(url),coords=u.searchParams.get('waypoints').split('|').map(v=>v.split(',').map(Number)).map(([lat,lon])=>[lon,lat]);
 return Response.json({features:[{properties:{distance:500,time:300},geometry:{type:'LineString',coordinates:coords}}]});
};
const enriched=await addRomanianWalkingAccess({GEOAPIFY_API_KEY:'test'},fixture,origin,destination,{fetchImpl:route});
assert.equal(complete(enriched,origin,destination),true,'Urban result reaches actual strict UI validator');
assert.equal(enriched.legs.length,3);
assert.equal(enriched.legs[1].departureTime,t(20),'Never move provider departure');
assert.equal(fixture.legs.length,1,'Never mutate provider fixture');
assert.equal(completeRomanianUrbanAccessLeg(enriched,origin),enriched,'Idempotent');
const legacy={...enriched,legs:enriched.legs.slice(1)};
assert.equal(complete(legacy,origin,destination),false,'Reproduces dropped urban result');
assert.equal(complete(completeRomanianUrbanAccessLeg(legacy,origin),origin,destination),true,'New APK also handles old backend');
for(const change of [j=>j.walkToFirstStop.verified=false,j=>j.walkToFirstStop.coordinates=[[0,0],[0,0]],j=>j.walkToFirstStop.durationMinutes=null]){
 const invalid=structuredClone(legacy);change(invalid);
 assert.equal(complete(completeRomanianUrbanAccessLeg(invalid,origin),origin,destination),false,'Unverified walking never promoted');
}
const transfer=structuredClone(enriched);
transfer.legs.splice(1,1,
 {...enriched.legs[1],to:'Transfer stop',toStopId:'shared-stop',arrivalLatLon:undefined,arrivalPoint:undefined,arrivalTime:t(28)},
 {...enriched.legs[1],from:'Transfer stop',fromStopId:'shared-stop',departurePoint:undefined,departureTime:t(32)});
assert.equal(complete(transfer,origin,destination),true,'Same source stop ID verifies legacy GTFS transfer');
for(const change of [j=>j.legs[2].fromStopId='different-stop',j=>j.legs[2].departureTime=t(25),j=>j.provider='Other provider',
 j=>{j.legs[1].arrivalPoint={latitude:45,longitude:22};j.legs[2].departurePoint={latitude:47,longitude:22};}]){
 const invalid=structuredClone(transfer);change(invalid);assert.equal(complete(invalid,origin,destination),false);
}
const any=AbortSignal.any;
try{
 AbortSignal.any=undefined;
 const parent=new AbortController(),timeout=new AbortController();
 const joined=transportRequestSignals(parent.signal,timeout.signal);timeout.abort();assert.equal(joined.aborted,true);
 const cancelled=new AbortController();cancelled.abort();assert.equal(transportRequestSignal(cancelled.signal,500).aborted,true);
 const p=new AbortController(),combined=transportRequestSignal(p.signal,500);p.abort();assert.equal(combined.aborted,true);
 const result=await discoverAirportCandidates({GEOAPIFY_API_KEY:'test'},origin,{signal:new AbortController().signal,fetcher:async()=>Response.json({features:[]})});
 assert.equal(result.status,'candidates_only','Airport discovery works without AbortSignal.any');
}finally{AbortSignal.any=any;}
let flightCalls=0;
const local=await searchMixedIndicativeOptions({}, {origin,destination}, {
 discoverAir:async()=>{flightCalls++;return {}},searchSurface:async()=>({})});
assert.equal(local.flight_search_status,'not_applicable_local');assert.equal(flightCalls,0,'Local trip consumes no flight credits');
console.log('PASS transport incident: real legacy GTFS shape, access/egress, transfers, chronology, nonmutation, old backend compatibility, portable aborts and local flight status');

const candidates=[10,20,30,40].map(durationMinutes=>({durationMinutes,legs:[{mode:'bus'}]}));
candidates.push({durationMinutes:100,legs:[{mode:'train'}]});
const priority=prioritizeRomanianEnrichment(candidates,3);
assert.deepEqual(priority.map(x=>x.origIdx),[0,4,1],'A slower train is enriched before a second coach');
assert.equal(priority.length,3,'Budget is not expanded');

const config=readFileSync(new URL('./wrangler-backend.toml',import.meta.url),'utf8');
assert.ok(!/^\[limits\]/m.test(config),'Do not switch the Free Worker to paid custom limits');
const backendSource=readFileSync(new URL('./backend.js',import.meta.url),'utf8');
assert.ok(backendSource.includes('maxCalls:8'));
assert.ok(backendSource.includes('maxProviderCalls:hubCandidates.length?6:2'));
