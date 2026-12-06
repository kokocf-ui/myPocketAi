// Validate a fully populated ground journey against the selected endpoints.
// Do not use summary labels, door_to_door_mapped, or operator pages as proof.
// Geographical tolerances do not guarantee platforms, bookings, or live service.
export function mixedCompleteGroundJourney(journey,origin,destination,{allowWalkOnly=false,fromRadius=120,toRadius=120}={}){
 const point=p=>{
  const lat=p?.latitude??p?.lat,lon=p?.longitude??p?.lon;
  if(lat==null||lon==null||!Number.isFinite(Number(lat))||!Number.isFinite(Number(lon))||Math.abs(Number(lat))>90||Math.abs(Number(lon))>180)return null;
  return {lat:Number(lat),lon:Number(lon)};
 };
 const distance=(a,b)=>{
  a=point(a);b=point(b);if(!a||!b)return Infinity;
  const r=Math.PI/180,dlat=(a.lat-b.lat)*r,dlon=(a.lon-b.lon)*r;
  const h=Math.sin(dlat/2)**2+Math.cos(a.lat*r)*Math.cos(b.lat*r)*Math.sin(dlon/2)**2;
  return 12742000*Math.atan2(Math.sqrt(h),Math.sqrt(Math.max(0,1-h)));
 };
 const legs=Array.isArray(journey?.legs)?journey.legs:[];
 if(!legs.length||legs.length>30||journey.route_only===true||['indicative','estimated','unavailable','unconfirmed'].includes(String(journey.schedule_status||'').toLowerCase()))return false;
 if(distance(legs[0].departurePoint,origin)>fromRadius||distance(legs.at(-1).arrivalPoint||legs.at(-1).arrivalLatLon,destination)>toRadius)return false;
 // Legacy private GTFS router identifies intermediate transfers by the
 // very same stop_id instead of coordinates. A matching published stop is
 // sufficient for continuity, but never overrides conflicting coordinates.
 const gtfsStops=journey.provider==='Romania GTFS static'&&journey.scheduled===true&&journey.real_time===false;
 let previous=null,vehicles=0;
 for(const leg of legs){
  const mode=String(leg?.mode||'').toLowerCase(),walking=/^(walking|walk|foot|pedestrian)$/.test(mode);
  const a=point(leg?.departurePoint),b=point(leg?.arrivalPoint||leg?.arrivalLatLon);
  const dep=Date.parse(leg?.departureTime||''),arr=Date.parse(leg?.arrivalTime||'');
  if(!mode||!Number.isFinite(dep)||!Number.isFinite(arr)||arr<dep||leg.unverifiedConnection===true||leg.localScheduleEstimated===true||leg.cancelled===true)return false;
  if((!a&&(walking||!gtfsStops||!leg.fromStopId))||(!b&&(walking||!gtfsStops||!leg.toStopId)))return false;
  if(previous){
   if(dep<previous.arr)return false;
   if(previous.point&&a){if(distance(previous.point,a)>120)return false;}
   else if(!gtfsStops||!previous.stopId||previous.stopId!==leg.fromStopId)return false;
  }
  if(walking){if(leg.verified!==true&&leg.geometryAvailable!==true)return false;}
  else{
   vehicles++;
   const from=String(leg.from||'').trim(),to=String(leg.to||'').trim();
   if(!from||!to||/^(?:gps|locatia mea|my location|transit|statie|station)$/i.test(from.normalize('NFD').replace(/[\u0300-\u036f]/g,'')))return false;
   // A city name alone is not a usable coach boarding location.
   if(/^(?:coach|minibus|bus)$/.test(mode)&&!leg.fromStopId&&!leg.departureStopId&&!/[ ,·/\-]/.test(from))return false;
  }
  previous={arr,point:b,stopId:leg.toStopId};
 }
 return vehicles>0||allowWalkOnly;
}
