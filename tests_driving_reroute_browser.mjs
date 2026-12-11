// Real UI and real Leaflet/rotation renderer, local synthetic tiles + controlled GPS/native.
// Not a physical background GPS test.
import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {chromium} from 'playwright-core';
import {pathToFileURL} from 'node:url';
import {resolve} from 'node:path';
import {readFileSync} from 'node:fs';
const {default:app}=await import(process.env.POCKET_BUNDLE?pathToFileURL(resolve(process.env.POCKET_BUNDLE)).href:'./index.js');
let html=await(await app.fetch(new Request('https://test/'))).text();
html=html.replace('</head>','<link rel="stylesheet" href="/__leaflet.css"><script src="/__leaflet.js"></script><script src="/__rotate.js"></script></head>');
html=html.replace('function extraFunGames(){',String.raw`
let __fix,__error;const __commands=[];let __gpsClock=0;const __realNow=Date.now.bind(Date);Date.now=()=>__realNow()+__gpsClock;
Object.defineProperty(navigator,'geolocation',{value:{watchPosition(ok,err){__fix=ok;__error=err;return 1},clearWatch(){__fix=null}}});
let __actualMap;
loadRouteMapLibrary=async()=>({...window.L,map:(...args)=>{__actualMap=window.L.map(...args);return __actualMap}});
loadRouteRotationLibrary=async()=>true;
window.PocketAndroidRouteGuidance={postMessage:message=>__commands.push(JSON.parse(message))};
window.__nav={async open(route){state.language='ro';pocketRevealMainApp();openModule('maps');state.lastRoute=route;state.lastRouteOptions=[route];await openRouteMap(route,null,[route])},
 fix(lon,accuracy=6,lat=51.48,age=0){__gpsClock+=10000;__fix?.({timestamp:Date.now()-age,coords:{latitude:lat,longitude:lon,accuracy,heading:90,speed:1}})},
 size(){const el=__actualMap.getContainer(),size=__actualMap.getSize();return {width:el.clientWidth,height:el.clientHeight,cachedWidth:size.x,cachedHeight:size.y,tiles:el.querySelectorAll('.leaflet-tile-loaded').length}},
 inspect(){return {bearing:__actualMap.getBearing?.()||0,marker:activeRouteMap?.lastFix,route:activeRouteMap?.route,projection:activeRouteMap?.lastDrivingFix?.projection}},rotate(){__actualMap.setBearing?.(180)},fail(){__error?.({code:2})},commands(){return __commands},close(){closeRouteMap(false)},
 async transit(journey,route){state.lastTransitChoice={kind:'transit',nationalPublicTransport:true};state.lastTransitResponse={transit_destination_point:journey.legs.at(-1).arrivalPoint};
 const selected={journey,options:[journey],loading:false,error:'',timeUnverified:false,accessRoute:route};state.selectedTransitJourney=selected;await openTransitJourneyMap(selected)}
};
function extraFunGames(){`);
const route={profile:'walk',coordinates:[[.3,51.48],[.31,51.48]],distanceMeters:700,durationSeconds:600,destination:{latitude:51.48,longitude:.31,label:'Test destination'},steps:[{text:'Mergi înainte.',distanceMeters:100},{text:'Virează la dreapta.',distanceMeters:200},{text:'Virează la stânga.',distanceMeters:400},{text:'Ai ajuns.',distanceMeters:0}]};
const assets={
 '/__leaflet.js':['application/javascript',readFileSync('node_modules/leaflet/dist/leaflet.js')],
 '/__leaflet.css':['text/css',readFileSync('node_modules/leaflet/dist/leaflet.css')],
 '/__rotate.js':['application/javascript',readFileSync('node_modules/@tomickigrzegorz/leaflet-rotate/dist/leaflet-rotate.umd.min.js')]
};
const server=createServer((req,res)=>{const asset=assets[req.url];res.setHeader('content-type',asset?.[0]||'text/html;charset=utf-8');res.end(asset?.[1]||html)});await new Promise(ok=>server.listen(0,'127.0.0.1',ok));
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH,headless:true,args:['--no-sandbox']});
try{
 const page=await browser.newPage({viewport:{width:393,height:817},isMobile:true,hasTouch:true}),errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 let mode='success',requests=[],releaseHeld=null;
 await page.route('**/*',async r=>{
  const req=r.request();
  if(req.url().includes('tile.openstreetmap.org'))return r.fulfill({contentType:'image/svg+xml',body:'<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256"><rect width="256" height="256" fill="#aacdde"/></svg>'});
  if(req.method()==='POST'){
   const body=req.postDataJSON();if(!body.route_start)return r.fulfill({status:503,body:'{}'});
   requests.push(body);const thisMode=mode;
   if(thisMode==='hold')await new Promise(ok=>releaseHeld=ok);
   if(thisMode==='failure')return r.fulfill({status:503,body:'{}'});
   const start=body.route_origin,end=body.route_destination;
   const next={...route,profile:'drive',coordinates:[[start.longitude,start.latitude],[end.longitude,end.latitude]],destination:end};
   if(thisMode==='wrong')next.coordinates[1]=[10,20];
   return r.fulfill({contentType:'application/json',body:JSON.stringify({status:'success',route:next})}).catch(()=>{});
  }
  return req.url().startsWith('http://127.0.0.1:')?r.continue():r.abort();
 });
 await page.goto('http://127.0.0.1:'+server.address().port+'/?nativeLaunch=1');
 const start=async()=>{await page.evaluate(r=>window.__nav.open(r),{...route,profile:'drive'});await page.locator('.route-eva-tracking').click();await page.evaluate(()=>window.__nav.fix(.3001))};
 const depart=async()=>{for(let i=0;i<3;i++)await page.evaluate(()=>window.__nav.fix(.3001,6,51.481))};
 await start();
 await page.evaluate(()=>window.__nav.fix(.3002,6,51.48008));
 let state=await page.evaluate(()=>window.__nav.inspect());assert.equal(state.marker[0],51.48);assert.equal(state.bearing,0,'Driving map stays north-up');
 const last=state.marker;
 await page.evaluate(()=>window.__nav.fix(.3003,100,51.49));assert.deepEqual((await page.evaluate(()=>window.__nav.inspect())).marker,last,'Poor GPS cannot move the displayed position into a field');
 await page.evaluate(()=>window.__nav.fix(.3003,6,52));assert.deepEqual((await page.evaluate(()=>window.__nav.inspect())).marker,last,'Impossible GPS jump cannot move marker or trigger routing');
 assert.equal(requests.length,0);
 await depart();await page.waitForFunction(()=>window.__nav.inspect().route.coordinates[0][1]===51.481);
 assert.equal(requests.length,1,'Confirmed deviation makes one routing request');
 assert.equal(requests[0].route_profile,'drive');assert.equal(requests[0].route_destination.longitude,.31);assert.deepEqual(requests[0].history,[]);assert.equal(requests[0].route_origin.latitude,51.481);
 assert.equal((await page.evaluate(()=>window.__nav.commands().filter(c=>c.action==='start').at(-1))).navigationContext.route.coordinates[0][1],51.481,'Native voice/background session gets replacement route too');
 await page.locator('.route-eva-tracking').click();assert.equal(await page.locator('.route-unified-preview.navigating').count(),0,'Stop uses recalculated route, not an obsolete closure');
 for(const failure of ['failure','wrong']){
  mode=failure;await start();const before=requests.length;await depart();await page.waitForFunction(()=>document.querySelector('.route-next-maneuver-text')?.textContent.includes('indisponibilă'));
  assert.equal(requests.length,before+1);assert.equal((await page.evaluate(()=>window.__nav.inspect())).route.coordinates[0][1],51.48,'Failed or wrong-destination response cannot replace the verified route');
  for(let i=0;i<3;i++)await page.evaluate(()=>window.__nav.fix(.3001,6,51.481));assert.equal(requests.length,before+1,'No request flood during failure cooldown');
 }
 mode='hold';await start();const before=requests.length;await depart();await page.waitForFunction(()=>document.querySelector('.route-next-maneuver-text')?.textContent.includes('Recalculez'));
 assert.equal(requests.length,before+1);for(let i=0;i<3;i++)await page.evaluate(()=>window.__nav.fix(.3001,6,51.481));assert.equal(requests.length,before+1,'Single flight even after cooldown elapsed');
 await page.locator('.route-eva-tracking').click();releaseHeld?.();await page.waitForTimeout(150);
 assert.equal(await page.locator('.route-unified-preview.navigating').count(),0,'Late provider response cannot restart stopped navigation');
 assert.equal((await page.evaluate(()=>window.__nav.inspect())).bearing,0);
 assert.deepEqual(errors,[]);await page.close();
 console.log('PASS real Leaflet driving phone regression: north-up, poor/jumping GPS stationary marker, small-offset road matching, 3-fix reroute, updated native session, failure/wrong destination, cooldown, single-flight, stop/late response');
}finally{await browser.close();await new Promise(ok=>server.close(ok))}
