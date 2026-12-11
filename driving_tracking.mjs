// Local geometry and GPS policy. No model, routing service or network calls here.
export function drivingDistance(a,b){
 const lat=(a.latitude+b.latitude)*Math.PI/360;
 return Math.hypot((a.latitude-b.latitude)*111320,(a.longitude-b.longitude)*111320*Math.cos(lat));
}
export function drivingProjection(route,fix,previous=null){
 const sx=111320*Math.max(.01,Math.cos(fix.latitude*Math.PI/180)),sy=111320;
 let total=0;const candidates=[];
 for(let i=1;i<(route.coordinates||[]).length;i++){
  const a=route.coordinates[i-1],b=route.coordinates[i],dx=(b[0]-a[0])*sx,dy=(b[1]-a[1])*sy,len=Math.hypot(dx,dy);
  const x=(fix.longitude-a[0])*sx,y=(fix.latitude-a[1])*sy,t=len?Math.max(0,Math.min(1,(x*dx+y*dy)/(len*len))):0;
  candidates.push({away:Math.hypot(x-t*dx,y-t*dy),alongMeters:total+t*len,latitude:a[1]+t*(b[1]-a[1]),longitude:a[0]+t*(b[0]-a[0]),segment:i-1,bearing:(Math.atan2(dx,dy)*180/Math.PI+360)%360});total+=len;
 }
 candidates.sort((a,b)=>a.away-b.away);let best=candidates[0];if(!best)return null;
 // At loops/parallel lanes prefer plausible progress only among similarly near segments.
 if(previous?.projection&&fix.timestamp-previous.timestamp<=15000){
  const limit=Math.max(100,drivingDistance(fix,previous)*2+60);
  const nearby=candidates.filter(p=>p.away<=best.away+6&&Math.abs(p.alongMeters-previous.projection.alongMeters)<=limit);
  if(nearby.length)best=nearby.sort((a,b)=>Math.abs(a.alongMeters-previous.projection.alongMeters)-Math.abs(b.alongMeters-previous.projection.alongMeters))[0];
 }
 return {...best,totalMeters:total,remaining:total?Math.max(0,1-best.alongMeters/total)*(route.distanceMeters||total):0};
}
export function drivingFix(route,position,previous=null,now=Date.now()){
 const c=position?.coords,timestamp=position?.timestamp;
 if(!c||![c.latitude,c.longitude,c.accuracy,timestamp].every(Number.isFinite)||Math.abs(c.latitude)>90||Math.abs(c.longitude)>180||c.accuracy<0||c.accuracy>35||now-timestamp>15000||timestamp>now+2000)return {accepted:false,reason:'gps'};
 const raw={latitude:c.latitude,longitude:c.longitude,accuracy:c.accuracy,timestamp};
 if(previous){
  const dt=(timestamp-previous.timestamp)/1000;
  if(dt<=0)return {accepted:false,reason:'old'};
  if(dt<=30&&drivingDistance(raw,previous)>Math.max(120,dt*65+c.accuracy+previous.accuracy))return {accepted:false,reason:'jump'};
 }
 const projection=drivingProjection(route,raw,previous);if(!projection)return {accepted:false,reason:'route'};
 const snapped=projection.away<=Math.min(25,c.accuracy+8);
 const heading=Number.isFinite(c.heading)&&c.heading>=0&&c.heading<360&&c.speed>=1?c.heading:snapped?projection.bearing:null;
 return {accepted:true,...raw,projection,snapped,heading,display:snapped?[projection.latitude,projection.longitude]:[c.latitude,c.longitude]};
}
export function drivingOffRoute(memory,fix,now=Date.now()){
 if(!fix.accepted||fix.accuracy>25){memory.offRouteCount=0;memory.offRouteSince=null;return false;}
 if(fix.projection.away<=Math.max(45,fix.accuracy*2)){memory.offRouteCount=0;memory.offRouteSince=null;return false;}
 memory.offRouteCount=(memory.offRouteCount||0)+1;
 if(memory.offRouteSince==null)memory.offRouteSince=now;
 return memory.offRouteCount>=3&&now-memory.offRouteSince>=6000&&!memory.rerouteController&&now>=(memory.rerouteNotBefore||0);
}
export const DRIVING_TRACKING_SCRIPT=[drivingDistance,drivingProjection,drivingFix,drivingOffRoute].map(fn=>'var '+fn.name+'='+fn.toString()+';').join('\n');
