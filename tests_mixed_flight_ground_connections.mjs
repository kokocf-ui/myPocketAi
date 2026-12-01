import assert from 'node:assert/strict';
import {connectCandidateFlightToGround,localAirportInstant,compactJourney} from './mixed_flight_ground_connections.mjs';
const now=Date.parse('2026-11-18T00:10:00Z');
const origin={latitude:51.48,longitude:0.30,label:'Mill Lane, Grays'};
const destination={latitude:47.06,longitude:21.95,label:'Strada Nufărului 1, Oradea'};
const flight={legs:[{from:'LTN',to:'DEB',startLocal:'2026-11-20 06:05',
 endLocal:'2026-11-20 09:45',airline:'Example airline',flightNumber:'XY 123'}],
 fareObserved:{amount:88,currency:'GBP'}};
const make=(iata,latitude,longitude)=>({iata,name:iata+' airport',latitude,longitude});
const airportSearch=async (_env,place)=>({
 status:'candidates_only',airports:place===origin?[make('LTN',51.875,-0.368)]:[make('DEB',47.48,21.61)]
});
const zone=async (_env,place)=>place.iata==='LTN'?{
 name:'Europe/London',offsetSeconds:0}:{name:'Europe/Budapest',offsetSeconds:3600};
const access={
 status:'success',journeys:[{provider:'TransCAPI',
 startDateTime:'2026-11-20T02:00:00.000Z',
 arrivalDateTime:'2026-11-20T04:00:00.000Z',durationMinutes:120,
 legs:[{mode:'train',from:'Mill Lane',to:'Luton Airport',
 departurePoint:{lat:51.48,lon:0.30},arrivalPoint:{lat:51.875,lon:-0.368},
 departureTime:'2026-11-20T02:00:00.000Z',arrivalTime:'2026-11-20T04:00:00.000Z'}]}]};
const egress={
 status:'success',journeys:[{provider:'MOTIS',
 startDateTime:'2026-11-20T09:45:00.000Z',
 arrivalDateTime:'2026-11-20T12:30:00.000Z',durationMinutes:165,
 legs:[{mode:'coach',from:'Debrecen Airport',to:'Oradea, Nufărului 1',
 departurePoint:{lat:47.48,lon:21.61},arrivalPoint:{lat:47.06,lon:21.95},
 departureTime:'2026-11-20T09:45:00.000Z',arrivalTime:'2026-11-20T12:30:00.000Z'}]}]};
const args=[{}, {origin,destination,flight,
 requestedAt:'2026-11-20T00:00:00.000Z'}];
const mocks={now,discover:airportSearch,resolveZone:zone,
 planAccess:async ()=>access,planEgress:async()=>egress};
assert.equal(localAirportInstant('2026-11-20 06:05','Europe/London',0),
 '2026-11-20T06:05:00.000Z');
assert.equal(localAirportInstant('2026-11-20 09:45','Europe/Budapest',3600),
 '2026-11-20T08:45:00.000Z');
assert.equal(localAirportInstant('2026-07-01 09:45','Europe/Budapest',3600),null,
 'Reject a stale winter timezone offset in summer');
const full=await connectCandidateFlightToGround(...args,mocks);
assert.equal(full.status,'provisional_air_ground_itinerary');
assert.equal(full.completeDoorToDoor,true);
assert.equal(full.accessAnchoredToSelectedPoints,true);
assert.equal(full.egressAnchoredToSelectedPoints,true);
assert.equal(full.accessJourney.legs[0].arrivalPoint.lon,-0.368);
assert.equal(full.airportFrom.latitude,51.875);
assert.equal(full.flight.departureTime,'2026-11-20T06:05:00.000Z');
assert.equal(full.flight.arrivalTime,'2026-11-20T08:45:00.000Z');
assert.equal(full.accessJourney.legs[0].mode,'train');
assert.equal(full.egressJourney.legs[0].mode,'coach');
assert.equal(full.fareComplete,false,'Only the flight fare is observed');
assert.equal(full.bookingVerified,false,'A proposal is not a paid/confirmed booking');
// Air+ground must reject unverified/estimated or discontinuous legs even if
// provider summaries and first/last endpoint labels superficially match.
for(const mutate of [
 j=>j.legs[0].localScheduleEstimated=true,
 j=>j.legs[0].cancelled=true,
 j=>j.legs[0].arrivalTime='2026-11-20T04:20:00Z',
 j=>j.legs[0].arrivalPoint={lat:51.885,lon:-0.368},
 j=>j.legs[0].departureTime=null
]){
 const bad=structuredClone(access);mutate(bad.journeys[0]);
 const result=await connectCandidateFlightToGround(...args,{...mocks,planAccess:async()=>bad});
 assert.equal(result.completeDoorToDoor,false,'A summary or airport radius is not proof of a complete connection');
}
// Invalid first choices must not hide a later valid option from the same
// provider response. Selection still obeys the original boarding window.
{
 const invalidAccess=structuredClone(access.journeys[0]);
 invalidAccess.legs[0].localScheduleEstimated=true;
 invalidAccess.arrivalDateTime='2026-11-20T04:10:00Z';invalidAccess.legs[0].arrivalTime=invalidAccess.arrivalDateTime;
 const invalidEgress=structuredClone(egress.journeys[0]);
 invalidEgress.legs[0].localScheduleEstimated=true;
 invalidEgress.arrivalDateTime='2026-11-20T12:00:00Z';invalidEgress.legs[0].arrivalTime=invalidEgress.arrivalDateTime;
 const selected=await connectCandidateFlightToGround(...args,{...mocks,
  planAccess:async()=>({status:'success',journeys:[invalidAccess,access.journeys[0]]}),
  planEgress:async()=>({status:'success',journeys:[invalidEgress,egress.journeys[0]]})});
 assert.equal(selected.completeDoorToDoor,true);
 assert.equal(selected.accessJourney.arrivalDateTime,access.journeys[0].arrivalDateTime);
 assert.equal(selected.egressJourney.arrivalDateTime,egress.journeys[0].arrivalDateTime);
}
const noEgress=await connectCandidateFlightToGround(...args,
 {...mocks,planEgress:async()=>({status:'not_configured',journeys:[]})});
assert.equal(noEgress.completeDoorToDoor,false);
assert.equal(noEgress.accessJourney.legs.length,1);
assert.equal(noEgress.egressStatus,'not_configured');
const tooLate=await connectCandidateFlightToGround(...args,{
 ...mocks,planAccess:async()=>({status:'success',journeys:[{
  ...access.journeys[0],arrivalDateTime:'2026-11-20T05:45:00.000Z',
  legs:[{...access.journeys[0].legs[0],arrivalTime:'2026-11-20T05:45:00.000Z'}]}]})
});
assert.equal(tooLate.completeDoorToDoor,false,'A connection missing the boarding window never completes the itinerary');
assert.equal(tooLate.accessStatus,'informational_connection_outside_deadline');
assert.equal(tooLate.accessJourney.legs.length,1,'The real connection is still shown informationally');
assert.equal((await connectCandidateFlightToGround({}, {origin,destination,
 flight:{legs:[{from:'LTN',to:'DEB'},{from:'DEB',to:'CLJ'}]}},mocks)).status,
 'invalid_or_unconnected_flight','Do not splice multi-leg flights without transfer evidence');

const flightRomania={legs:[{from:'STN',to:'CLJ',
 startLocal:'2026-11-20 06:15',endLocal:'2026-11-20 10:55',
 airline:'Example direct airline'}]};
const airportRomania=(env,pt)=>({
 airports:pt===origin?[{...make('STN',51.885,0.235),country_code:'GB'}]:
  [{...make('CLJ',46.786,23.684),country_code:'RO'}]
});
let regionalRequested=null;
const regionalResult=await connectCandidateFlightToGround({},{
 origin,destination:{...destination,country_code:'RO'},
 flight:flightRomania,requestedAt:'2026-11-20T02:00:00.000Z'
},{
 now,discover:airportRomania,
 resolveZone:async(_env,airport)=>airport.iata==='STN'?
  {name:'Europe/London',offsetSeconds:0}:
  {name:'Europe/Bucharest',offsetSeconds:7200},
 planAccess:async()=>({status:'success',journeys:[]}),
 planEgress:async()=>({status:'not_configured',journeys:[]}),
 planRegional:async(_env,query)=>{
  regionalRequested=query;
  return {status:'intercity_part_only',fromCity:'Cluj-Napoca',toCity:'Oradea',
   journey:{startDateTime:'2026-11-20T11:00:00Z',
    arrivalDateTime:'2026-11-20T15:00:00Z',durationMinutes:240,
    legs:[{mode:'coach',from:'Cluj-Napoca',to:'Oradea',
     departureTime:'2026-11-20T11:00:00Z',
     arrivalTime:'2026-11-20T15:00:00Z',operator:'Mock operator'}]}}
 }
});
assert.equal(regionalResult.completeDoorToDoor,false,
 'Even a national bus does not fill the missing airport and street transfer legs');
assert.equal(regionalResult.regionalOnwardStatus,'intercity_part_only');
assert.equal(regionalResult.regionalOnwardJourney.legs[0].mode,'coach');
assert.equal(regionalRequested.airport.iata,'CLJ');
assert.equal(regionalRequested.destination.country_code,'RO');
assert.equal(regionalRequested.after,'2026-11-20T09:40:00.000Z',
 'National onward search starts at a safe post-landing buffer');

console.log('PASS source-backed air+ground: timezone/DST, transfer safety, missing legs and no invented total fares');

// A change of plane does not invalidate the known departure/arrival addresses.
// Route the OUTER ends but do not silently certify the intermediate air change.
const multiFlight={legs:[
 {...flight.legs[0],to:'FRA',endLocal:'2026-11-20 08:20'},
 {from:'FRA',to:'DEB',startLocal:'2026-11-20 08:55',endLocal:'2026-11-20 09:45'}
]};
let accessTargets=[],egressStarts=[];
const multi=await connectCandidateFlightToGround({}, {origin,destination,flight:multiFlight,
 requestedAt:'2026-11-20T00:00:00.000Z'}, {...mocks,
 planAccess:async(e,from,to)=>{accessTargets.push(to.iata);return access},
 planEgress:async(e,from,to,lang,when)=>{egressStarts.push([from.iata,when]);return egress}
});
assert.ok(accessTargets.length>0);assert.ok(accessTargets.every(x=>x==='LTN'));
assert.deepEqual(egressStarts,[['DEB','2026-11-20T09:30:00.000Z']]);
assert.equal(multi.flight.to,'DEB','Final airport, not first connection airport');
assert.equal(multi.airportTo.iata,'DEB');
assert.equal(multi.accessJourney.legs[0].mode,'train');
assert.equal(multi.egressJourney.legs[0].mode,'coach');
assert.equal(multi.groundConnectionsVerified,true);
assert.equal(multi.completeDoorToDoor,false,'Both outer links are not proof of the air transfer');
assert.equal(multi.airTransfersVerified,false);
assert.equal(multi.airTransferStatus,'intermediate_air_transfer_unverified');
assert.ok(multi.accessSearch.attemptedAt.length>0);
assert.equal(multi.egressSearch.status,'success');
console.log('PASS connecting flights still search exact first/last airports; intermediate air transfer stays explicitly unverified');

assert.deepEqual(compactJourney({legs:[{mode:'bus',stopCount:4},{mode:'bus',stopCount:'4'},{mode:'walking',stopCount:2}]}).legs.map(l=>l.stopCount),[4,null,null],'Keep only already validated stop counts in mixed journey details');
// Preferred door time may be relaxed by up to one day, but the actual access
// and check-in window still have to fit and may not start in the past.
const overnightAccess={...access.journeys[0],startDateTime:'2026-11-19T22:00:00Z',arrivalDateTime:'2026-11-20T04:00:00Z',legs:[{...access.journeys[0].legs[0],departureTime:'2026-11-19T22:00:00Z'}]};
let accessQueries=[];
const overnight=await connectCandidateFlightToGround({}, {origin,destination,flight,requestedAt:'2026-11-20T08:00:00Z'},
 {...mocks,planAccess:async(_e,_o,_t,_n,options)=>{accessQueries.push(options.departureAt);return {status:'success',journeys:[overnightAccess]}}});
assert.equal(overnight.completeDoorToDoor,true,'A real previous-day connection before the preferred time is accepted');
assert.ok(accessQueries.every(t=>Date.parse(t)>=Date.parse('2026-11-19T08:00:00Z')));
const tooEarly={...overnightAccess,startDateTime:'2026-11-19T07:00:00Z'};
const rejectedEarly=await connectCandidateFlightToGround({}, {origin,destination,flight,requestedAt:'2026-11-20T08:00:00Z'},
 {...mocks,planAccess:async()=>({status:'success',journeys:[tooEarly]})});
assert.equal(rejectedEarly.completeDoorToDoor,false,'Do not accept a route before the relaxed bound');

// Exercise the actual connector-to-national fallback contract; a swallowed
// undefined language variable previously prevented BOTH national planners.
{
 const calls=[];
 const fallback=await connectCandidateFlightToGround(...args,{
  ...mocks,planAccess:async()=>({status:'unavailable',journeys:[]}),
  planEgress:async()=>({status:'unavailable',journeys:[]}),
  planNationalAccess:async(_,q)=>{calls.push(['access',q]);return {status:'scheduled_connection_found',journey:access.journeys[0]}},
  planNationalEgress:async(_,q)=>{calls.push(['egress',q]);return {status:'scheduled_connection_found',journey:egress.journeys[0]}}
 });
 assert.equal(fallback.completeDoorToDoor,true);
 assert.deepEqual(calls.map(([name])=>name),['access','egress']);
 assert.ok(calls.every(([,query])=>query.lang==='ro'));
 assert.equal(calls[0][1].deadlineMs,Date.parse('2026-11-20T04:35:00Z'));
}
