import assert from 'node:assert/strict';
import {test} from 'node:test';
import {addRomanianWalkingAccess} from './ro_urban_walking.mjs';

const a={latitude:47.05,longitude:21.92},b={latitude:47.055,longitude:21.922};
const base={
 time_zone:'Europe/Bucharest',scheduled:true,real_time:false,durationMinutes:15,
 startDateTime:'2026-11-12T08:00:00Z',arrivalDateTime:'2026-11-12T08:15:00Z',
 legs:[{mode:'tram',from:'Start',to:'Gara',departureTime:'2026-11-12T08:00:00Z',arrivalTime:'2026-11-12T08:15:00Z'}],
 access:{stop_name:'Start',latitude:47.0502,longitude:21.9201},
 egress:{stop_name:'Gara',latitude:47.0548,longitude:21.922}
};
test('Verified street walk provides boarding stop and final mile, avoiding inferred routes',async()=>{
 let count=0;
 const out=await addRomanianWalkingAccess({GEOAPIFY_API_KEY:'test-key'},base,a,b,{
  fetchImpl:async(url)=>{
   const u=new URL(url);assert.equal(u.pathname,'/v1/routing');
   assert.equal(u.searchParams.get('mode'),'walk');
   count++;
   const coordinates=u.searchParams.get('waypoints').split('|').map(pair=>pair.split(',').map(Number)).map(([lat,lon])=>[lon,lat]);
   return Response.json({features:[{properties:{distance:330,time:350},geometry:{type:'LineString',coordinates}}]});
  }
 });
 assert.equal(count,2);
 assert.equal(out.accessWalkVerified,true);
 assert.equal(out.walkingAccessVerified,true);
 assert.equal(out.walkingEgressVerified,true);
 assert.equal(out.walkToFirstStopMinutes,6);
 assert.equal(out.walkFromLastStopMinutes,6);
 assert.equal(out.legs.length,3);
 assert.equal(out.legs[0].mode,'walking');
 assert.equal(out.arrivalAtDestinationTime,'2026-11-12T08:21:00.000Z');
 assert.equal(out.durationToDestinationMinutes,27);
 assert.equal(out.durationMinutes,27);
 assert.equal(out.startDateTime,'2026-11-12T07:54:00.000Z');
 assert.equal(out.boarding_stop.label,'Start');
 assert.equal(out.legs[1].arrivalLatLon.lat,47.0548);
 assert.equal(base.legs.length,1,'Never modify the provider result');
});
test('Missing walking provider never fakes access times',async()=>{
 const out=await addRomanianWalkingAccess({},base,a,b);
 assert.equal(out.accessWalkVerified,false);
 assert.equal(out.walkingAccessVerified,false);
 assert.equal(out.legs.length,1);
 assert.equal(out.boarding_stop.latitude,47.0502);
 assert.equal(out.walkToFirstStopMinutes,null);
});
test('Bad or geometry-free walking results are not considered verified',async()=>{
 const out=await addRomanianWalkingAccess({GEOAPIFY_API_KEY:'key'},base,a,b,{fetchImpl:async()=>Response.json({features:[{properties:{distance:100,time:90},geometry:{type:'LineString',coordinates:[]}}]})});
 assert.equal(out.walkingAccessVerified,false);
 assert.equal(out.walkingEgressVerified,false);
});
test('Provider maneuvers survive first/last mile and identical paths share in-flight lookups',async()=>{
 let calls=0;const cache=new Map();
 const options={language:'ro',cache,fetchImpl:async url=>{
  calls++;const u=new URL(url);assert.equal(u.searchParams.get('lang'),'ro');
  const coordinates=u.searchParams.get('waypoints').split('|').map(pair=>pair.split(',').map(Number)).map(([lat,lon])=>[lon,lat]);
  return Response.json({features:[{properties:{distance:330,time:350,legs:[{steps:[
   {distance:200,instruction:{text:'Mergi înainte.',type:'StartAt',streets:['Strada A']}},
   {distance:130,instruction:{text:'Virează la dreapta.',type:'Right'}}
  ]}]},geometry:{type:'LineString',coordinates}}]});
 }};
 const results=await Promise.all(Array.from({length:6},()=>addRomanianWalkingAccess({GEOAPIFY_API_KEY:'test'},base,a,b,options)));
 assert.equal(calls,2,'Repeated timetable departures do not consume 12 walking subrequests');
 for(const j of results){
  assert.equal(j.legs[0].steps[1].text,'Virează la dreapta.');
  assert.equal(j.legs.at(-1).steps[1].maneuverType,'Right');
  assert.equal(j.legs[0].steps[0].distanceMeters,200);
 }
});
