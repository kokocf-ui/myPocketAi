import assert from 'node:assert/strict';
import {composeNationalAirportGroundConnection} from './mixed_ro_national_access.mjs';
import {readFileSync} from 'node:fs';

// Scenario from the 2026-11-29 device retest: Oradea door → Cluj airport
// (CLJ) for a 07:20 flight. Check-in 90 min ⇒ boarding deadline 05:50.
// The same-day train arrives too late; the REAL connection is the overnight
// departure on the PREVIOUS day. The composer must plan it.
const door={latitude:47.0553,longitude:21.9353,label:'Strada Nufărului 1, Oradea',city:'Oradea',country_code:'RO'};
const airport={latitude:46.7852,longitude:23.6872,label:'Aeroportul Internațional Avram Iancu Cluj',city:'Cluj-Napoca',country_code:'RO'};
const deadlineMs=Date.parse('2026-12-04T03:50:00.000Z'); // 05:50 Europe/Bucharest = 03:50Z
// The requested door time is flight-day morning; the overnight train leaves
// the previous evening — EARLIER than the requested departure. The 2026-11-30
// retest showed the old filter rejected exactly this connection.
const preferredMs=Date.parse('2026-12-04T07:27:00.000Z');
const earliestMs=preferredMs-24*3600000;

const verifiedUrbanLeg=(from,to,departureTime,arrivalTime)=>({
 mode:'transit',from,to,departureTime,arrivalTime,
 departurePoint:{lat:from.latitude,lon:from.longitude,latitude:from.latitude,longitude:from.longitude,label:from.label},
 arrivalPoint:{lat:to.latitude,lon:to.longitude,latitude:to.latitude,longitude:to.longitude,label:to.label},
 arrivalLatLon:{lat:to.latitude,lon:to.longitude},
 lineNames:[],operator:'Transport local',stops:[]
});
const overnightIntercity={
 startDateTime:'2026-12-03T19:05:00.000Z',arrivalDateTime:'2026-12-04T02:37:00.000Z',
 durationMinutes:452,time_zone:'Europe/Bucharest',
 legs:[{mode:'train',from:'Oradea',to:'Cluj Napoca',fromLocality:'Oradea',toLocality:'Cluj Napoca',
  departureTime:'2026-12-03T19:05:00.000Z',arrivalTime:'2026-12-04T02:37:00.000Z',
  lineNames:['R 4402'],operator:'CFR Călători'}]
};
const tooLateIntercity={
 startDateTime:'2026-12-04T03:10:00.000Z',arrivalDateTime:'2026-12-04T04:20:00.000Z',
 durationMinutes:70,time_zone:'Europe/Bucharest',
 legs:[{mode:'train',from:'Oradea',to:'Cluj Napoca',
  departureTime:'2026-12-04T03:10:00.000Z',arrivalTime:'2026-12-04T04:20:00.000Z',
  lineNames:['R 4406'],operator:'CFR Călători'}]
};

const deps={
 now:Date.parse('2026-12-01T10:00:00.000Z'),
 nationalSearch:async(env,query,opts)=>{
  assert.equal(query.origin,'Oradea');
  assert.equal(query.destination,'Cluj-Napoca');
  return {status:'ok',journeys:[tooLateIntercity,overnightIntercity]};
 },
 urbanConnect:async(env,from,to,opts)=>{
  assert.ok(opts.latestArrival&&Number.isFinite(Date.parse(opts.latestArrival)),'urban legs get a deadline');
  // A real planner returns a connection timed near the arrival deadline,
  // never a leg that departs the instant the search window opens.
  const dep=new Date(Date.parse(opts.latestArrival)-35*60000).toISOString();
  return [verifiedUrbanLeg(from,to,dep,opts.latestArrival)];
 },
 resolveStop:async(env,{rawName,locality,sourceStopRef})=>{
  const stations={'Oradea':{latitude:47.0554,longitude:21.9227,label:'Oradea'},
   'Cluj Napoca':{latitude:46.8269,longitude:23.6021,label:'Cluj Napoca'}};
  const key=String(rawName||'').replace(/\s+/g,' ').trim();
  return stations[key]||{latitude:47.05,longitude:21.93,label:key||locality||'stop'};
 },
 fetchImpl:async()=>{throw new Error('no network needed when cities are provided');}
};

const result=await composeNationalAirportGroundConnection({},{
 door,airport,earliestMs,deadlineMs,lang:'ro'
},deps);
assert.equal(result.status,'scheduled_connection_found');
assert.ok(result.journey,'a real overnight door connection is composed');
const legs=result.journey.legs;
assert.ok(legs.length>=3,'door stage + intercity + airport stage');
assert.ok(legs.every(l=>l.unverifiedConnection!==true),'every leg is verified — no unverified stage');
// The door stage starts at the door, before the intercity departure.
assert.equal(Date.parse(legs[0].departureTime)<Date.parse('2026-12-03T21:05:00.000Z'),true,'the door departure precedes the overnight train');
// The final leg ends at the airport, before the check-in deadline.
assert.equal(Date.parse(legs.at(-1).arrivalTime)<=deadlineMs,true,'arrival meets the check-in deadline');
assert.equal(result.journey.door_connection_verified,true);
assert.ok(result.journey.legs.some(l=>l.mode==='train'),'the intercity train is a real leg');
assert.equal(result.journey.legs.find(l=>l.mode==='train').departurePoint.latitude,47.0554,'The resolved boarding stop coordinates survive composition');
// The too-late same-day service is NOT the one used.
assert.ok(!result.journey.legs.some(l=>l.lineNames?.includes('R 4406')),'the same-day train arriving after check-in is rejected');
// The earlier-departure contract: leaving home BEFORE the requested time —
// here the previous evening — is accepted, never filtered out.
assert.equal(Date.parse(result.journey.startDateTime)<preferredMs,true,
 'the composed door departure precedes the requested door time (earlier departure is the point)');

// An access route before the caller's already relaxed bound is never accepted.
{
 const tooEarly=await composeNationalAirportGroundConnection({}, {door,airport,
  earliestMs:Date.parse('2026-12-03T20:00:00Z'),deadlineMs,lang:'ro'},deps);
 assert.equal(tooEarly.journey,null);
}

// Same-day-only data ⇒ no verified connection ⇒ the variant must be hidden.
{
 const sameDayOnly={
  ...deps,
  nationalSearch:async()=>({status:'ok',journeys:[tooLateIntercity]})
 };
 const strict=await composeNationalAirportGroundConnection({},{
  door,airport,earliestMs,deadlineMs,lang:'ro'
 },sameDayOnly);
 assert.equal(strict.status,'no_verified_connection');
 assert.equal(strict.journey,null,'nothing is invented when no real connection meets check-in');
}

// Same city pair is delegated to the local urban planner range.
{
 const local=await composeNationalAirportGroundConnection({},{
  door:{...door,city:'Cluj-Napoca'},airport,earliestMs,deadlineMs,lang:'ro'
 },deps);
 assert.equal(local.status,'local_range_applicable');
}

// Strict air policy plumbing: EVERY publication (progressive stream
// included) is filtered, the hidden count reaches the UI, and the renderer
// re-applies the filter so a mid-stream message cannot resurrect variants.
{
 const src=readFileSync(new URL('./mixed_indicative_search.mjs',import.meta.url),'utf8');
 assert.match(src,/const strictAir=strictAirDoorConnection===true/,'the policy is opt-in per wiring');
 assert.match(src,/const visibleFlights=list=>strictAir\?list\.filter\(doorVisible\):list/,
  'one filter guards every publication');
 assert.match(src,/flight_candidates:visibleFlights\(\[\.\.\.flights\]\)/,
  'progressive enrichment publishes only visible flights');
 assert.match(src,/flight_candidates:shownFlights,flight_details_prepared:ready/,
  'the final response ALWAYS emits flight_candidates so it overrides the streamed set');
 assert.match(src,/strict_air_door_connection:strictAir/,'streamed updates carry the policy flag');
 const backend=readFileSync(new URL('./backend.js',import.meta.url),'utf8');
 assert.match(backend,/strictAirDoorConnection:true/,'the Romanian mixed flow enables the strict policy');
 assert.match(backend,/composeNationalAirportGroundConnection/,'the national composer is wired');
 const index=readFileSync(new URL('./index.js',import.meta.url),'utf8');
 assert.match(index,/mixed-air-strict-note/,'the UI explains why incomplete flights are absent');
 assert.match(index,/it\?\.completeDoorToDoor!==true/,'renderer independently checks complete air connections');
}
console.log('PASS National RO airport access: overnight door connection, check-in deadline met, strict hiding');

// Rotation lock (2026-11-29 retest): rotating the phone recreated the
// activity and dropped the user back to the main interface.
{
 const manifest=readFileSync(new URL('./android/app/src/main/AndroidManifest.xml',import.meta.url),'utf8');
 const mainActivity=manifest.match(/<activity android:name="\.MainActivity"[^>]*>/)?.[0]||'';
 const avatarActivity=manifest.match(/<activity android:name="\.AvatarLaunchActivity"[\s\S]*?>/)?.[0]||'';
 assert.match(mainActivity,/android:screenOrientation="portrait"/,'MainActivity is portrait-locked');
 assert.match(avatarActivity,/android:screenOrientation="portrait"/,'AvatarLaunchActivity is portrait-locked');
}
console.log('PASS Rotation lock: both activities portrait-locked, no activity recreation on rotate');

// Never "verify" a journey by dropping a bad stage from its middle.
{
 const unsafe={...overnightIntercity,legs:[{...overnightIntercity.legs[0],unverifiedConnection:true},overnightIntercity.legs[0]]};
 const checked=await composeNationalAirportGroundConnection({}, {door,airport,earliestMs,deadlineMs,lang:'ro'},
  {...deps,nationalSearch:async()=>({journeys:[unsafe]})});
 assert.equal(checked.journey,null);
}
// Onward airport access runs in the opposite geographic direction.
{
 const reverse={...overnightIntercity,legs:[{...overnightIntercity.legs[0],from:'Cluj Napoca',to:'Oradea',fromLocality:'Cluj-Napoca',toLocality:'Oradea'}]};
 const checked=await composeNationalAirportGroundConnection({}, {door,airport,earliestMs,deadlineMs,lang:'ro',direction:'egress'},
  {...deps,nationalSearch:async(_,q)=>{assert.equal(q.origin,'Cluj-Napoca');assert.equal(q.destination,'Oradea');return {journeys:[reverse]}}});
 assert.equal(checked.status,'scheduled_connection_found');
 assert.equal(checked.journey.legs[0].departurePoint.latitude,airport.latitude);
 assert.equal(checked.journey.legs.at(-1).arrivalPoint.latitude,door.latitude);
}

{
 const estimated={...overnightIntercity,legs:[{...overnightIntercity.legs[0],localScheduleEstimated:true}]};
 const checked=await composeNationalAirportGroundConnection({}, {door,airport,earliestMs,deadlineMs,lang:'ro'},
  {...deps,nationalSearch:async()=>({journeys:[estimated]})});
 assert.equal(checked.journey,null,'Headway-estimated journeys are not promoted to verified connections');
}
