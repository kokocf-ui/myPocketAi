// Execute the exact browser reroute request against the real backend, all network mocked.
import assert from 'node:assert/strict';
import {webcrypto} from 'node:crypto';
import app from './index.js';
import worker from './backend.js';
import {drivingDistance,drivingProjection} from './driving_tracking.mjs';
globalThis.crypto??=webcrypto;
const html=await(await app.fetch(new Request('https://test/'))).text();
const script=html.slice(html.indexOf('async function requestDrivingReroute('),html.indexOf('function startRouteTracking('));
assert.ok(script.length>1000);
const current={navigating:true,route:{profile:'drive',coordinates:[[.3,51.48],[.31,51.48]],destination:{latitude:51.4802,longitude:.3101,label:'Verified destination'}},maneuverText:{textContent:''}};
const state={language:'ro'},calls=[],opened=[];
const original=globalThis.fetch;
let deadline,clearCount=0;
try{
 globalThis.fetch=async input=>{
  const u=new URL(input);calls.push(u);
  assert.equal(u.hostname,'api.geoapify.com','No other provider or AI may be contacted');
  assert.equal(u.pathname,'/v1/routing','Coordinates must not trigger geocoding');
  assert.equal(u.searchParams.get('mode'),'drive');
  assert.equal(u.searchParams.get('waypoints'),'51.481,0.3001|51.4802,0.3101','Actual selected destination, not merely last road vertex');
  const coords=u.searchParams.get('waypoints').split('|').map(p=>p.split(',').map(Number).reverse());
  return Response.json({features:[{properties:{distance:900,distance_units:'meters',time:90,legs:[{steps:[{distance:900,instruction:{text:'Continue to destination'}},{distance:0,instruction:{text:'Arrive'}}]}]},geometry:{type:'MultiLineString',coordinates:[coords]}}]});
 };
 const request=new Function('activeRouteMap','state','CLIENT_CONFIG','fetch','validMapRoute','drivingProjection','drivingDistance','openRouteMap','dialogText','setTimeout','clearTimeout',script+';return requestDrivingReroute;')(
  current,state,{apiUrl:'https://test/api/chat'},async(url,options)=>worker.fetch(new Request(url,options),{GEOAPIFY_API_KEY:'mock',AI:{run(){assert.fail('Rerouting must never invoke AI')}}}),
  r=>r?.coordinates?.length>=2,drivingProjection,drivingDistance,async(...args)=>opened.push(args),(ro,en)=>ro,
  (cb,ms)=>{assert.equal(ms,18000);deadline=cb;return 42},id=>{assert.equal(id,42);clearCount++});
 await request(current,{accepted:true,accuracy:6,latitude:51.481,longitude:.3001});
 assert.equal(opened.length,1,'Real backend response passes browser validation and replaces route');
 assert.equal(opened[0][0].profile,'drive');assert.equal(opened[0][3],true);
 assert.equal(state.lastRoute.destination.latitude,51.4802);assert.ok(calls.length>=1&&calls.length<=3,'Bounded existing alternatives, no unbounded provider fanout');
 assert.equal(clearCount,1);assert.equal(current.rerouteController,null);
 // Deadline and cancellation paths use a fetch that honours AbortSignal.
 for(const action of ['timeout','stop']){
  current.rerouteNotBefore=0;current.navigating=true;
  const pendingRequest=new Function('activeRouteMap','state','CLIENT_CONFIG','fetch','dialogText','setTimeout','clearTimeout',script+';return requestDrivingReroute;')(
   current,state,{apiUrl:'https://test/api/chat'},async(url,opts)=>new Promise((resolve,reject)=>opts.signal.addEventListener('abort',()=>reject(Error('aborted')))),(ro,en)=>en,
   cb=>{deadline=cb;return 42},()=>{});
  const pending=pendingRequest(current,{accepted:true,accuracy:6,latitude:51.481,longitude:.3001});
  if(action==='stop')current.navigating=false;
  deadline();await pending;
  if(action==='timeout'){assert.match(current.maneuverText.textContent,/timed out/);assert.ok(current.rerouteNotBefore>Date.now());}
  assert.equal(current.rerouteController,null,'Abort releases single flight');assert.equal(opened.length,1,'No replacement on abort');
 }
 console.log('PASS real backend reroute contract: coordinate-only drive, original destination preserved, bounded routing alternatives, zero AI/geocoding; timeout/backoff and stop abort');
}finally{globalThis.fetch=original}
