// Manual public synthetic requests only. Never accepts GPS, secrets or user text.
import {completeRomanianUrbanAccessLeg} from '../ro_urban_walking.mjs';
import {mixedCompleteGroundJourney} from '../mixed_complete_journey.mjs';
const api='https://lifewise-ai-v2.kokocf.workers.dev';
const point=(latitude,longitude,country_code,label)=>({latitude,longitude,country_code,label});
const oradea=point(47.043244,21.95854,'RO','Public synthetic Oradea coach endpoint');
const end=point(47.0612,21.9473,'RO','Public synthetic Oradea final endpoint');
const cases={
 local:[oradea,end,false],mixed_local:[oradea,end,true],
 rail:[point(46.7712,23.6236,'RO','Cluj-Napoca'),point(45.6579,25.6012,'RO','Brașov'),false],
 international:[point(51.475,0.325,'GB','Grays, UK'),end,true]
};
const annotate=(title,value)=>console.log('::notice title='+title+'::'+JSON.stringify(value).replace(/%/g,'%25').replace(/\r/g,'%0D').replace(/\n/g,'%0A'));
const requested=(process.env.TRANSPORT_CASES||'local,mixed_local,rail').split(',');
if(requested.some(x=>!Object.hasOwn(cases,x)))throw Error('Unknown synthetic case');
const coord=p=>p&&(p.latitude??p.lat)!=null&&(p.longitude??p.lon)!=null;
for(const name of requested){
 const [from,to,mixed]=cases[name];
 // Tomorrow's daytime, well inside the 60-day planning window.
 const departureAt=new Date(Date.now()+86400000);departureAt.setUTCHours(10,0,0,0);
 const payload={message:'Transport public',language:'ro',module:'travel',history:[],
  mixed_journey:mixed,mixed_composition:mixed,journey_origin:from,location:from,location_requested:true,
  transit_destination:to,transit_query:to.label,transit_departure_at:departureAt.toISOString(),
  transit_preference:'all',transit_count:4};
 try{
  const r=await fetch(api+'/api/chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload),signal:AbortSignal.timeout(85000)});
  const b=await r.json(),journeys=b.transit||[];
  const modes=list=>Object.fromEntries(['tram','rail','road','air'].map(kind=>[kind,list.filter(j=>(j.legs||[]).some(l=>
   (kind==='tram'?/^(?:tram|light_rail)$/:kind==='rail'?/^(?:train|rail)$/:kind==='road'?/^(?:bus|coach|minibus)$/:/^(?:flight|airplane|plane)$/).test(String(l.mode||'')))).length]));
  annotate('transport-'+name,{http:r.status,version:b.version,reason:b.reason,provider_status:b.provider_status,
   transit:journeys.length,received_modes:modes(journeys),complete_modes:modes(journeys.filter(j=>mixedCompleteGroundJourney(j,from,to))),complete:journeys.filter(j=>mixedCompleteGroundJourney(j,from,to)).length,
   compatible:journeys.map(j=>completeRomanianUrbanAccessLeg(j,from)).filter(j=>mixedCompleteGroundJourney(j,from,to)).length,
   legs:journeys.slice(0,4).map(j=>({accessVerified:j.walkingAccessVerified,egressVerified:j.walkingEgressVerified,
    legs:j.legs?.map(l=>({mode:l.mode,from:coord(l.departurePoint),to:coord(l.arrivalPoint||l.arrivalLatLon),
     instructions:Array.isArray(l.steps)?l.steps.filter(s=>s.text).length:0,times:!!l.departureTime&&!!l.arrivalTime,verified:l.verified,geometry:l.geometryAvailable}))})),
   flight_status:b.flight_search_status,flight_error:b.flight_search_error,airports:b.flight_airport_discovery_status,flight_dates:b.flight_dates_checked,flight_candidates:b.flight_candidates?.length,
   complete_air:b.flight_candidates?.filter(f=>f.itinerary?.completeDoorToDoor).length,
   air_connections:b.flight_candidates?.map(f=>({status:f.itinerary?.status,access:f.itinerary?.accessStatus,egress:f.itinerary?.egressStatus,
    complete:f.itinerary?.completeDoorToDoor})) ,
   operator_status:b.operator_discovery_status,operator_errors:b.operator_source_errors,
   operators:b.operator_options?.length,connections:b.ground_connections?.length,
   scheduled_surface:b.scheduled_surface_options?.length});
 }catch(e){annotate('transport-'+name,{error:e.name});process.exitCode=1;}
}
