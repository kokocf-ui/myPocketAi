// Geoapify verified walking first/last mile for a Romanian urban GTFS trip.
// Never derive walking minutes from straight-line distance and claim verification.
function validPoint(v){
 return v&&v.latitude!==null&&v.longitude!==null &&
 Number.isFinite(Number(v.latitude))&&Number.isFinite(Number(v.longitude)) &&
 Math.abs(+v.latitude)<=90&&Math.abs(+v.longitude)<=180;
}
async function walk(env,from,to,fetchImpl,language){
 if(!validPoint(from)||!validPoint(to))return null;
 const key=String(env?.GEOAPIFY_API_KEY||'');
 if(!key)return null;
 const endpoint=new URL('https://api.geoapify.com/v1/routing');
 endpoint.searchParams.set('waypoints',from.latitude+','+from.longitude+'|'+to.latitude+','+to.longitude);
 endpoint.searchParams.set('mode','walk');
 endpoint.searchParams.set('type','short');
 endpoint.searchParams.set('lang',/^[a-z]{2}$/.test(String(language))?language:'en');
 endpoint.searchParams.set('apiKey',key);
 try{
  const res=await fetchImpl(endpoint.toString(),{signal:AbortSignal.timeout(6000)});
  if(!res.ok)return null;
  const route=(await res.json())?.features?.[0],p=route?.properties||{};
  if(!Number.isFinite(Number(p.distance))||!Number.isFinite(Number(p.time))||
    Number(p.distance)<0||Number(p.time)<0)return null;
  const coordinates=route?.geometry?.type==='LineString'?route.geometry.coordinates:
    route?.geometry?.type==='MultiLineString'?route.geometry.coordinates.flat():null;
  if(!Array.isArray(coordinates)||coordinates.length<2)return null;
  const trimmed=coordinates.slice(0,2500).filter(c=>Array.isArray(c)&&
    Number.isFinite(c[0])&&Number.isFinite(c[1]));
  if(trimmed.length<2)return null;
  const metersBetween=(a,b)=>{
   const rad=Math.PI/180,lat1=a.latitude*rad,lat2=b.latitude*rad;
   const dLat=lat2-lat1,dLon=(b.longitude-a.longitude)*rad;
   const h=Math.sin(dLat/2)**2+Math.cos(lat1)*Math.cos(lat2)*Math.sin(dLon/2)**2;
   return 6371000*2*Math.atan2(Math.sqrt(h),Math.sqrt(Math.max(0,1-h)));
  };
  const start={latitude:trimmed[0][1],longitude:trimmed[0][0]};
  const end={latitude:trimmed.at(-1)[1],longitude:trimmed.at(-1)[0]};
  if(metersBetween(start,from)>150||metersBetween(end,to)>150)return null;
  const direct=metersBetween(from,to);
  if(+p.distance+100<direct)return null;
  // Keep provider maneuvers with the verified path. Geometry alone is not
  // sufficient for spoken turn-by-turn guidance or the direction indicator.
  const steps=(Array.isArray(p.legs)?p.legs:[]).flatMap(l=>Array.isArray(l.steps)?l.steps:[])
   .map(step=>({text:typeof step.instruction?.text==='string'?step.instruction.text.trim().slice(0,1200):'',
    distanceMeters:Number.isFinite(step.distance)&&step.distance>=0?step.distance:null,
    maneuverType:typeof step.instruction?.type==='string'?step.instruction.type.slice(0,80):'',
    streets:Array.isArray(step.instruction?.streets)?step.instruction.streets.filter(s=>typeof s==='string').slice(0,8):[]
   })).filter(s=>s.text).slice(0,500).map((s,i)=>({...s,number:i+1}));
  return {verified:true,distanceMeters:Math.round(+p.distance),
   durationMinutes:Math.max(1,Math.ceil(+p.time/60)),coordinates:trimmed,steps};
 }catch{return null}
}
export async function addRomanianWalkingAccess(env,journey,origin,destination,options={}){
 const j=journey&&typeof journey==='object'?{...journey}:null;
 if(!j)return null;
 const get=options.fetchImpl||fetch;
 const a=j.access,e=j.egress;
 // Cache only within this search; share in-flight identical stop walks.
 const cached=(from,to)=>{
  const key=JSON.stringify([from?.latitude,from?.longitude,to?.latitude,to?.longitude,options.language]);
  if(!options.cache)return walk(env,from,to,get,options.language);
  if(!options.cache.has(key))options.cache.set(key,walk(env,from,to,get,options.language));
  return options.cache.get(key);
 };
 const [access,egress]=await Promise.all([cached(origin,a),cached(e,destination)]);
 j.walkToFirstStop=access;
 j.walkFromLastStop=egress;
 j.boarding_stop={label:String(a?.stop_name||''),latitude:Number(a?.latitude),longitude:Number(a?.longitude),departure_time:j.legs?.[0]?.departureTime};
 j.firstVehicleDepartureTime=j.legs?.[0]?.departureTime;
 j.transferCount=Math.max(0,(j.legs?.length||1)-1);
 j.accessWalkVerified=Boolean(access);
 j.accessWalkDistanceMeters=access?.distanceMeters??null;
 j.safetyMarginMinutes=5;
 if(j.legs?.length){
  j.legs=j.legs.map(l=>({...l}));
  if(a?.latitude!=null&&a?.longitude!=null)
   j.legs[0].departurePoint={lat:Number(a.latitude),lon:Number(a.longitude)};
  if(e?.latitude!=null&&e?.longitude!=null)
   j.legs[j.legs.length-1].arrivalLatLon={lat:Number(e.latitude),lon:Number(e.longitude)};
 }
 j.walkingAccessVerified=Boolean(access);
 j.walkingEgressVerified=Boolean(egress);
 j.walkToFirstStopMinutes=access?.durationMinutes??null;
 j.walkFromLastStopMinutes=egress?.durationMinutes??null;
 if(access&&egress){
  j.arrivalAtDestinationTime=new Date(Date.parse(j.arrivalDateTime)+egress.durationMinutes*60000).toISOString();
  const firstLegDeparture=Date.parse(j.legs?.[0]?.departureTime);
  if(Number.isFinite(firstLegDeparture))j.durationToDestinationMinutes=
    Math.ceil((Date.parse(j.arrivalDateTime)-firstLegDeparture)/60000)+
    access.durationMinutes+egress.durationMinutes;
  if(validPoint(destination)&&j.legs?.length){
   const originalArrival=j.arrivalDateTime;
   const finalArrival=j.arrivalAtDestinationTime;
   j.legs.push({mode:'walking',from:String(e.stop_name||'Stație'),
    to:String(destination?.label||'Destinație'),
    departurePoint:e?.latitude!=null&&e?.longitude!=null?{lat:Number(e.latitude),lon:Number(e.longitude)}:undefined,
    arrivalLatLon:{lat:Number(destination.latitude),lon:Number(destination.longitude)},
    departureTime:originalArrival,arrivalTime:finalArrival,
    distanceMeters:egress.distanceMeters,durationMinutes:egress.durationMinutes,
    coordinates:egress.coordinates,steps:egress.steps,geometryAvailable:true,lineNames:[]});
   j.arrivalDateTime=finalArrival;
   if(Number.isFinite(firstLegDeparture)){
    j.startDateTime=new Date(firstLegDeparture-access.durationMinutes*60000).toISOString();
    j.durationMinutes=j.durationToDestinationMinutes;
   }
  }
 }
 return completeRomanianUrbanAccessLeg(j,origin);
}
// Compatibility for already-deployed GTFS responses: access was verified and
// timed, but previously lived only in summary fields, outside `legs`.
// Never synthesize a route from a straight line or move a vehicle departure.
export function completeRomanianUrbanAccessLeg(journey,origin){
 const first=journey?.legs?.[0],w=journey?.walkToFirstStop;
 if(!first||/^(?:walk|walking|foot|pedestrian)$/i.test(String(first.mode||''))||
    w?.verified!==true||!Array.isArray(w.coordinates)||w.coordinates.length<2)return journey;
 const p=v=>{
  const lat=v?.latitude??v?.lat,lon=v?.longitude??v?.lon;
  return lat!=null&&lon!=null&&Number.isFinite(+lat)&&Number.isFinite(+lon)&&Math.abs(+lat)<=90&&Math.abs(+lon)<=180
   ?{latitude:+lat,longitude:+lon}:null;
 };
 const from=p(origin),stop=p(first.departurePoint||journey.access||journey.boarding_stop);
 const near=(a,b)=>{
  if(!a||!b)return false;
  const r=Math.PI/180,h=Math.sin((a.latitude-b.latitude)*r/2)**2+
   Math.cos(a.latitude*r)*Math.cos(b.latitude*r)*Math.sin((a.longitude-b.longitude)*r/2)**2;
  return 12742000*Math.atan2(Math.sqrt(h),Math.sqrt(Math.max(0,1-h)))<=150;
 };
 const coord=c=>Array.isArray(c)?p({latitude:c[1],longitude:c[0]}):null;
 const minutes=Number(w.durationMinutes),departure=Date.parse(first.departureTime||'');
 if(!from||!stop||!Number.isFinite(minutes)||minutes<=0||!Number.isFinite(departure)||
    !near(coord(w.coordinates[0]),from)||!near(coord(w.coordinates.at(-1)),stop))return journey;
 const start=new Date(departure-minutes*60000).toISOString();
 const leg={mode:'walking',from:String(origin?.label||'GPS'),to:String(first.from||journey.access?.stop_name||''),
  departurePoint:from,arrivalPoint:stop,departureTime:start,arrivalTime:first.departureTime,
  durationMinutes:minutes,distanceMeters:w.distanceMeters,coordinates:w.coordinates,steps:Array.isArray(w.steps)?w.steps:[],
  verified:true,geometryAvailable:true,lineNames:[]};
 const end=Date.parse(journey.arrivalDateTime||'');
 return {...journey,legs:[leg,...journey.legs],startDateTime:start,
  ...(Number.isFinite(end)?{durationMinutes:Math.ceil((end-Date.parse(start))/60000)}:{})};
}
