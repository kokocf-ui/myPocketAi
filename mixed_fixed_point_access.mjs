import {beforeTransitAbort} from './transit_deadline.mjs';
// Reuse the SAME coordinate-to-coordinate public transport planner used for
// ordinary street addresses. A dated flight changes the ARRIVAL DEADLINE;
// it does not require a different, airport-specific route search engine.
const point=p=>p&&p.latitude!=null&&p.longitude!=null&&
 Number.isFinite(Number(p.latitude))&&Number.isFinite(Number(p.longitude))&&
 Math.abs(Number(p.latitude))<=90&&Math.abs(Number(p.longitude))<=180;
const stamp=s=>typeof s==='string'&&Number.isFinite(Date.parse(s))?Date.parse(s):null;

export function selectFixedPointConnection(journeys,{
 earliestDeparture,latestArrival,preferJourney=null
}={}){
 const early=stamp(earliestDeparture),late=stamp(latestArrival);
 if(early===null||late===null||late<=early)return null;
 return (Array.isArray(journeys)?journeys:[]).filter(j=>{
  const a=stamp(j?.startDateTime),b=stamp(j?.arrivalDateTime);
  return a!==null&&b!==null&&a>=early-120000&&b<=late&&b>=a&&
   Array.isArray(j.legs)&&j.legs.length>0;
 }).sort((a,b)=>(typeof preferJourney==='function'?Number(Boolean(preferJourney(b)))-Number(Boolean(preferJourney(a))):0)||Date.parse(b.arrivalDateTime)-Date.parse(a.arrivalDateTime)||
   Date.parse(b.startDateTime)-Date.parse(a.startDateTime))[0]||null;
}

/** A local transport journey to an exact coordinate (airport, station, terminal).
 * Search near the boarding deadline, not 6 hours before the flight where a
 * provider's first four results are too early to make the connection.
 *
 * The operator/terminal identity must already be known; the coordinates are
 * not guessed from a city name. Searches run at initial offer generation,
 * never when the user opens the selected card.
 */
export async function planFixedPointBoardingAccess(env,{
 origin,boardingPoint,earliestDeparture,latestArrival,limit=4
}={},{
 planner,now=Date.now(),signal=null,preferJourney=null
}={}){
 if(!point(origin)||!point(boardingPoint))return {
  status:'fixed_point_unverified',journey:null,attemptedAt:[]
 };
 // The itineraries shown are informational: an impossible boarding window
 // must not erase the ground stage, so the window relaxes to a search from
 // now instead of rejecting the leg outright.
 const earliestInput=stamp(earliestDeparture);let deadline=stamp(latestArrival);
 if(earliestInput===null||deadline===null||deadline<=earliestInput+300000||deadline<now-120000){
  deadline=Math.max(Number.isFinite(deadline)?deadline:0,now+45*60000);
 }
 const earliest=earliestInput===null?now-120000:earliestInput;
 if(typeof planner!=='function')return {
  status:'local_transport_not_configured',journey:null,attemptedAt:[]
 };
 // Near-by provider searches are more useful than a midnight search for a
 // 06:00 flight. Each one remains bounded to four source-backed options.
 const rad=Math.PI/180,dLat=(+boardingPoint.latitude-+origin.latitude)*rad,dLon=(+boardingPoint.longitude-+origin.longitude)*rad;
 const h=Math.sin(dLat/2)**2+Math.cos(+origin.latitude*rad)*Math.cos(+boardingPoint.latitude*rad)*Math.sin(dLon/2)**2;
 const distKm=12742*Math.atan2(Math.sqrt(h),Math.sqrt(Math.max(0,1-h)));
 // Long corridors (≥150 km) reach the boarding deadline with a previous-day
 // departure: probe up to 14 hours before the deadline so overnight trains
 // and coaches are searched, not just same-day hops (2026-11-29 retest).
 const offsets=distKm>=150&&deadline-earliest>=12*3600000
  ?[deadline-14*3600000,deadline-10*3600000,deadline-6.5*3600000,deadline-4*3600000,deadline-2*3600000]
  :distKm>=85&&deadline-earliest>=6*3600000
  ?[deadline-6.5*3600000,deadline-4*3600000,deadline-2*3600000]
  :[deadline-4*3600000,deadline-2*3600000];
 let candidates=offsets
  .map(v=>Math.max(earliest,now-120000,v))
  .filter((v,i,all)=>v<deadline-300000&&all.indexOf(v)===i);
 // Informational contract: even a collapsed window gets one probe from the
 // earliest reachable moment, so the ground stage is searched, never skipped.
 if(!candidates.length)candidates=[Math.max(earliest,now-120000)];
 const attemptedAt=candidates.map(ms=>new Date(ms).toISOString());
 const samples=await Promise.allSettled(attemptedAt.map(departureAt=>
  signal?beforeTransitAbort(()=>planner(env,origin,boardingPoint,limit,{departureAt,signal}),signal,
   {status:'search_timeout',journeys:[]},{status:'provider_unavailable',journeys:[]}):planner(env,origin,boardingPoint,limit,{departureAt})));
 const journeys=samples.flatMap(r=>r.status==='fulfilled'&&Array.isArray(r.value?.journeys)?
  r.value.journeys:[]);
 const chosen=selectFixedPointConnection(journeys,{
  earliestDeparture:new Date(earliest).toISOString(),
  latestArrival:new Date(deadline).toISOString(),preferJourney
 });
 const statuses=samples.map(r=>r.status==='fulfilled'?r.value?.status:'provider_unavailable');
 const checkedSchedule=journeys.length>0||statuses.every(s=>['success','no_usable_journeys','no_journeys_returned'].includes(s));
 // A real operator connection that misses the boarding cutoff is still shown:
 // the criterion informs the traveler, it never blocks the itinerary.
 let informationalPick=null;
 if(!chosen&&journeys.length){
  informationalPick=journeys.filter(j=>j&&Array.isArray(j.legs)&&j.legs.length&&
   Number.isFinite(Date.parse(j?.startDateTime))&&Number.isFinite(Date.parse(j?.arrivalDateTime)))
   .sort((a,b)=>Date.parse(a.arrivalDateTime)-Date.parse(b.arrivalDateTime))[0]||null;
 }
 return {status:chosen?'scheduled_connection_found':signal?.aborted?'search_timeout':
  statuses.includes('not_configured')?'local_transport_not_configured':
  checkedSchedule?(informationalPick?'informational_connection_outside_deadline':'no_connection_before_boarding'):
  String(statuses.find(s=>s&&s!=='success')||'local_provider_unavailable'),
  journey:chosen||informationalPick,attemptedAt,providerStatuses:statuses};
}
