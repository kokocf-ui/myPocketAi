// National Romanian ground access to/from an airport for a mixed air
// journey. The urban local planner only covers short distances (0.5–48 km),
// so an Oradea→Cluj airport access at 07:20 used to end as an unverified
// stage — the user then saw air variants with "no connection at all".
// 2026-11-29 retest requirement: either show a REAL door connection
// (including a previous-day/overnight departure, check-in time included),
// or hide the air variant entirely — never an unverified guess.
import {planRomanianNationalJourney,bucharestTravelDate} from './ro_national_transit.mjs';
import {planRomanianAirportOrUrbanConnection,resolveRomanianIntercityStop} from './ro_door_to_door.mjs';

const fold=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
const point=p=>p&&p.latitude!=null&&p.longitude!=null&&Number.isFinite(Number(p.latitude))&&Number.isFinite(Number(p.longitude));
const toLatLon=p=>point(p)?{latitude:Number(p.latitude),longitude:Number(p.longitude)}:null;

// Airport city labels are used as the Bilo city pair endpoint. A Geoapify
// reverse lookup at the airport feature decides the city — never a guess
// from the IATA code alone.
async function reverseCityOfPoint(env,pt,fetchImpl){
 if(!point(pt))return null;
 try{
  const u=new URL('https://api.geoapify.com/v1/geocode/reverse');
  u.searchParams.set('lat',String(pt.latitude));u.searchParams.set('lon',String(pt.longitude));
  u.searchParams.set('type','city');u.searchParams.set('lang','ro');
  if(env?.GEOAPIFY_API_KEY)u.searchParams.set('apiKey',String(env.GEOAPIFY_API_KEY));
  const r=await fetchImpl(u.toString(),{signal:AbortSignal.timeout(5500)});
  if(!r.ok)return null;
  const result=await r.json();
  const props=(result.features||[])[0]?.properties||{};
  return String(props.city||props.town||props.village||'').trim()||null;
 }catch{return null;}
}

// Verified legs only: an unverified stage inside the access composition
// means the air variant stays hidden (strict door-connection policy).
const verifiedLegs=legs=>Array.isArray(legs)&&legs.every(l=>l&&l.unverifiedConnection!==true&&l.localScheduleEstimated!==true)?legs:null;
const strictlyVerified=legs=>Array.isArray(legs)&&legs.length>0&&
 legs.every(l=>l&&l.unverifiedConnection!==true);

async function resolveStopPoint(env,leg,cityHint,deps){
 const resolve=deps.resolveStop||resolveRomanianIntercityStop;
 const pt=await resolve(env,{
  rawName:leg.from,locality:leg.fromLocality||cityHint,cityHint:cityHint||'',
  mode:leg.mode,railReplacement:leg.railReplacement===true,
  sourceStopRef:leg.fromSourceStopRef,fetchImpl:deps.fetchImpl,inflight:deps.inflight
 });
 return pt&&point(pt)?pt:null;
}
async function resolveArrivalPoint(env,leg,cityHint,deps){
 const resolve=deps.resolveStop||resolveRomanianIntercityStop;
 const pt=await resolve(env,{
  rawName:leg.to,locality:leg.toLocality||cityHint,cityHint:cityHint||'',
  mode:leg.mode,railReplacement:leg.railReplacement===true,
  sourceStopRef:leg.toSourceStopRef,fetchImpl:deps.fetchImpl,inflight:deps.inflight
 });
 return pt&&point(pt)?pt:null;
}

/**
 * Compose one fully verified ground connection between a door point and an
 * airport, using the Romanian national operator search for the intercity
 * part and the verified urban airport planner for both city sides.
 * The intercity search covers the deadline day AND the previous day, so an
 * early flight is reachable with an overnight departure when that is the
 * only real connection. Check-in time is already subtracted by the caller
 * (boardingCutoff = flight departure − 90/55 min) via `deadlineMs`.
 */
export async function composeNationalAirportGroundConnection(env,{
 door,airport,earliestMs,deadlineMs,lang='ro',maxCandidates=4,direction='access'
}={},deps={}){
 if(!point(door)||!point(airport))return {status:'points_unavailable',journey:null};
 // The caller supplies the already relaxed earliest time. Never begin
 // before that bound, or before now, and always respect the check-in deadline.
 if(!Number.isFinite(deadlineMs)||deadlineMs<=(Number.isFinite(deps.now)?deps.now:Date.now()))
  return {status:'window_invalid',journey:null};
 const fetchImpl=deps.fetchImpl||fetch;
 const nationalSearch=deps.nationalSearch||planRomanianNationalJourney;
 const urbanConnect=deps.urbanConnect||planRomanianAirportOrUrbanConnection;
 const inflight=deps.inflight=new Map();
 const doorCity=String(deps.doorCity||door.city||'').trim()||
  await reverseCityOfPoint(env,toLatLon(door),fetchImpl);
 const airportCity=String(deps.airportCity||airport.city||'').trim()||
  await reverseCityOfPoint(env,toLatLon(airport),fetchImpl);
 if(!doorCity||!airportCity)return {status:'city_unavailable',journey:null,doorCity,airportCity};
 if(fold(doorCity)===fold(airportCity))
  return {status:'local_range_applicable',journey:null,doorCity,airportCity};
 // The deadline day AND always the previous day: a real overnight departure
 // (train/coach the evening before) is the connection the 2026-11-29 retest
 // demands for early flights, regardless of how far ahead the request is.
 const isEgress=direction==='egress';
 const startPoint=isEgress?airport:door,endPoint=isEgress?door:airport;
 const startCity=isEgress?airportCity:doorCity,endCity=isEgress?doorCity:airportCity;
 const deadlineDate=bucharestTravelDate(new Date(deadlineMs).toISOString());
 const previousDate=bucharestTravelDate(new Date(deadlineMs-24*3600000).toISOString());
 const dates=previousDate!==deadlineDate?[deadlineDate,previousDate]:[deadlineDate];
 const searches=await Promise.allSettled(dates.map(date=>
  nationalSearch(env,{origin:startCity,destination:endCity},{date,vehicle:'all',limit:12})));
 const candidates=[];
 const seen=new Set();
 // The earlier-departure contract: the traveler explicitly accepts leaving
 // home EARLIER than requested — even the previous evening — so the only
 // hard constraints are "not in the past" and "at the airport by check-in".
 const nowMs=Number.isFinite(deps.now)?deps.now:Date.now();
 const earliest=Math.max(nowMs-120000,Number.isFinite(earliestMs)?earliestMs:nowMs-120000);
 for(const result of searches){
  if(result.status!=='fulfilled')continue;
  for(const journey of Array.isArray(result.value?.journeys)?result.value.journeys:[]){
   const arrival=Date.parse(journey?.arrivalDateTime),departure=Date.parse(journey?.startDateTime);
   if(!Number.isFinite(arrival)||!Number.isFinite(departure))continue;
   if(arrival>deadlineMs||departure<earliest)continue;
   const key=fold(journey.startDateTime)+'|'+fold(journey.arrivalDateTime);
   if(seen.has(key))continue;
   seen.add(key);candidates.push(journey);
  }
 }
 // Prefer the arrival closest to the boarding cutoff: the least waiting.
 candidates.sort((a,b)=>isEgress?Date.parse(a.arrivalDateTime)-Date.parse(b.arrivalDateTime):Date.parse(b.arrivalDateTime)-Date.parse(a.arrivalDateTime));
 for(const journey of candidates.slice(0,maxCandidates)){
  const intercity=verifiedLegs(journey.legs);
  if(!strictlyVerified(intercity))continue;
  const firstLeg=intercity[0],lastLeg=intercity.at(-1);
  const boardingPt=await resolveStopPoint(env,firstLeg,startCity,deps);
  if(!boardingPt)continue;
  const alightingPt=await resolveArrivalPoint(env,lastLeg,endCity,deps);
  if(!alightingPt)continue;
  const intercityDeparture=Date.parse(firstLeg.departureTime);
  const intercityArrival=Date.parse(lastLeg.arrivalTime);
  if(!Number.isFinite(intercityDeparture)||!Number.isFinite(intercityArrival))continue;
  // Door → departure stop, verified urban planning only. The door leg may
  // start as early as "now" — the earlier-departure contract never anchors
  // it to the requested door time.
  const pre=await urbanConnect(env,startPoint,boardingPt,{
   departureAt:new Date(earliest).toISOString(),
   latestArrival:new Date(intercityDeparture-5*60000).toISOString(),lang,fetchImpl});
  if(!strictlyVerified(verifiedLegs(pre)))continue;
  // Arrival stop → airport, verified urban planning only.
  const post=await urbanConnect(env,alightingPt,endPoint,{
   departureAt:new Date(intercityArrival+4*60000).toISOString(),
   latestArrival:new Date(deadlineMs).toISOString(),lang,fetchImpl});
  if(!strictlyVerified(verifiedLegs(post)))continue;
  const anchoredInterCity=intercity.map(l=>({
   ...l,
   ...(l===firstLeg?{
    departurePoint:{lat:boardingPt.latitude,lon:boardingPt.longitude,
     latitude:boardingPt.latitude,longitude:boardingPt.longitude,label:String(l.from||'')}}:{}),
   ...(l===lastLeg?{
    arrivalPoint:{lat:alightingPt.latitude,lon:alightingPt.longitude,
     latitude:alightingPt.latitude,longitude:alightingPt.longitude,label:String(l.to||'')},
    arrivalLatLon:{lat:alightingPt.latitude,lon:alightingPt.longitude}}:{})
  }));
  const legs=[...pre,...anchoredInterCity,...post];
  const startDateTime=legs[0]?.departureTime||journey.startDateTime;
  const arrivalDateTime=legs.at(-1)?.arrivalTime||journey.arrivalDateTime;
  const durationMinutes=Math.round((Date.parse(arrivalDateTime)-Date.parse(startDateTime))/60000);
  if(!(durationMinutes>=15&&durationMinutes<=48*60)||Date.parse(startDateTime)<earliest||Date.parse(arrivalDateTime)>deadlineMs)continue;
  return {status:'scheduled_connection_found',journey:{
   startDateTime,arrivalDateTime,durationMinutes,legs,
   time_zone:'Europe/Bucharest',
   provider:'operator național + urban verificat',
   source:'Bilo/Autogari.RO + urban verified (RO national access)',
   fareLocal:journey.fareLocal||null,
   scheduled:true,real_time:false,door_connection_verified:true}};
 }
 return {status:'no_verified_connection',journey:null,doorCity,airportCity};
}
