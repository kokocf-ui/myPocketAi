// Header framing: fixed nav buttons (Înapoi / X) appear only inside working-window
// frames, never on the home/main interface. Back navigates via view history.
import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {chromium} from 'playwright-core';
import {readFileSync} from 'node:fs';
const {default:app}=await import('./index.js');
let html=await(await app.fetch(new Request('https://test/'))).text();
html=html.replace('</head>','<link rel="stylesheet" href="/__leaflet.css"><script src="/__leaflet.js"></script><script src="/__rotate.js"></script></head>');
html=html.replace('function extraFunGames(){',String.raw`
let __fix;
Object.defineProperty(navigator,'geolocation',{value:{watchPosition(ok){__fix=ok;return 1},clearWatch(){__fix=null}}});
loadRouteMapLibrary=async()=>({...window.L,map:(...args)=>window.L.map(...args)});
loadRouteRotationLibrary=async()=>true;
window.__hdr={
 reveal(){pocketRevealMainApp()},
 openModule(key){openModule(key)},
 showView(name){showView(name)},
 openRoute(route){return openRouteMap(route,null,[route])},
 closeRoute(){closeRouteMap(false)},
 openReader(text){openAnswerReader(text,null)},
 closeReader(){closeAnswerReader(false)},
 renderPlaces(places){renderModulePlaces(places)},
 renderDetails(place){renderModulePlaceDetails(place)},
 setSearch(category,results){state.moduleSearchCategory=category;state.moduleSearchResults=results},
 openQuick(){$('moduleQuickLayer').classList.add('open');$('moduleQuickLayer').setAttribute('aria-hidden','false')},
 setLang(l){state.language=l},
 navVisible(){
  const back=document.querySelector('[data-nav-back]'),home=document.querySelector('[data-nav-home]');
  const bs=back?window.getComputedStyle(back):null,hs=home?window.getComputedStyle(home):null;
  return {back:bs?bs.display!=='none'&&back.getBoundingClientRect().height>0:false,home:hs?hs.display!=='none'&&home.getBoundingClientRect().height>0:false};
 },
 framed(){return document.body.classList.contains('header-framed')},
 detail(){return document.body.classList.contains('header-detail')},
 module(){return state.currentModule}
};
function extraFunGames(){`);
const route={profile:'walk',coordinates:[[.3,51.48],[.31,51.48]],distanceMeters:700,durationSeconds:600,destination:{latitude:51.48,longitude:.31,label:'Test destination'},steps:[{text:'Mergi înainte.',distanceMeters:100}]};
const assets={
 '/__leaflet.js':['application/javascript',readFileSync('node_modules/leaflet/dist/leaflet.js')],
 '/__leaflet.css':['text/css',readFileSync('node_modules/leaflet/dist/leaflet.css')],
 '/__rotate.js':['application/javascript',readFileSync('node_modules/@tomickigrzegorz/leaflet-rotate/dist/leaflet-rotate.umd.min.js')]
};
const server=createServer((req,res)=>{const asset=assets[req.url];res.setHeader('content-type',asset?.[0]||'text/html;charset=utf-8');res.end(asset?.[1]||html)});
await new Promise(ok=>server.listen(0,'127.0.0.1',ok));
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH,headless:true,args:['--no-sandbox']});
try{
 const page=await browser.newPage({viewport:{width:393,height:817},isMobile:true,hasTouch:true});
 const errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 await page.route('**/*',r=>{if(r.request().url().includes('tile.openstreetmap.org'))return r.fulfill({contentType:'image/svg+xml',body:'<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256"><rect width="256" height="256" fill="#aacdde"/></svg>'});if(r.request().method()==='POST')return r.fulfill({status:503,body:'{}'});return r.request().url().startsWith('http://127.0.0.1:')?r.continue():r.abort()});
 await page.goto('http://127.0.0.1:'+server.address().port+'/?nativeLaunch=1');
 await page.waitForFunction(()=>window.__pocketToolsReady===true);
 await page.evaluate(()=>window.__hdr.setLang('ro'));

 // 1. Home: NO nav buttons.
 let v=await page.evaluate(()=>window.__hdr.navVisible());
 assert.equal(v.back,false,'Home header: back button hidden');
 assert.equal(v.home,false,'Home header: home button hidden');
 assert.equal(await page.evaluate(()=>window.__hdr.framed()),false,'Home body not framed');

 // 2. Open a module (working window): buttons appear.
 await page.evaluate(()=>{window.__hdr.reveal();window.__hdr.openModule('maps')});
 await page.waitForFunction(()=>window.__hdr.framed());
 v=await page.evaluate(()=>window.__hdr.navVisible());
 assert.equal(v.back,true,'Module window: back button visible');
 assert.equal(v.home,true,'Module window: home button visible');

 // 3. Back button navigates via view history (module -> home).
 await page.click('[data-nav-back]');
 await page.waitForFunction(()=>document.getElementById('view-home').classList.contains('active'));
 assert.equal((await page.evaluate(()=>window.__hdr.navVisible())).back,false,'After back to home: back hidden again');

 // 4. Assistant window: buttons appear.
 await page.evaluate(()=>window.__hdr.showView('assistant'));
 await page.waitForFunction(()=>window.__hdr.framed());
 v=await page.evaluate(()=>window.__hdr.navVisible());
 assert.equal(v.back,true,'Assistant window: back visible');
 assert.equal(v.home,true,'Assistant window: home visible');

 // 5. X returns to home and preserves the option (module stays chosen).
 await page.click('[data-nav-home]');
 await page.waitForFunction(()=>document.getElementById('view-home').classList.contains('active'));
 assert.equal((await page.evaluate(()=>window.__hdr.navVisible())).home,false,'After X to home: home hidden');
 assert.equal(await page.evaluate(()=>window.__hdr.module()),'maps','Chosen option preserved after X');

 // 6. Quick-layer results (Hoteluri/Hărți working frame): buttons visible, back visible.
 await page.evaluate(()=>{window.__hdr.reveal();window.__hdr.openModule('travel');window.__hdr.openQuick();const places=[{name:'Test hotel',type:'hotel',distance_meters:100}];window.__hdr.setSearch({title:'Hoteluri',kind:'places'},places);window.__hdr.renderPlaces(places)});
 await page.waitForFunction(()=>window.__hdr.framed());
 v=await page.evaluate(()=>window.__hdr.navVisible());
 assert.equal(v.back,true,'Quick results: back visible');
 assert.equal(v.home,true,'Quick results: home visible');

 // 7. Detail view: back button disappears, home (X) stays, bottom "Înapoi la rezultate" present.
 await page.evaluate(()=>window.__hdr.renderDetails({name:'Test hotel',type:'hotel',distance_meters:100}));
 await page.waitForFunction(()=>window.__hdr.detail());
 v=await page.evaluate(()=>window.__hdr.navVisible());
 assert.equal(v.back,false,'Detail view: back button hidden');
 assert.equal(v.home,true,'Detail view: home button still visible');
 const backResults=await page.evaluate(()=>{const b=[...document.querySelectorAll('.module-quick-sheet button')].find(b=>b.textContent.includes('Înapoi la rezultate'));return b?window.getComputedStyle(b).display!=='none':false});
 assert.equal(backResults,true,'Detail view: bottom Înapoi la rezultate present');

 // 8. Route-map window: buttons visible.
 await page.evaluate(()=>{window.__hdr.closeRoute();window.__hdr.showView('home');window.__hdr.openModule('maps')});
 await page.evaluate(r=>window.__hdr.openRoute(r),route);
 await page.waitForFunction(()=>window.__hdr.framed());
 v=await page.evaluate(()=>window.__hdr.navVisible());
 assert.equal(v.back,true,'Route-map window: back visible');
 assert.equal(v.home,true,'Route-map window: home visible');

 // 9. Answer reader window: buttons visible.
 await page.evaluate(()=>window.__hdr.closeRoute());
 await page.evaluate(()=>window.__hdr.openReader('Test answer text'));
 await page.waitForFunction(()=>document.querySelector('.answer-reader')!==null);
 await page.waitForFunction(()=>window.__hdr.framed());
 v=await page.evaluate(()=>window.__hdr.navVisible());
 assert.equal(v.back,true,'Answer-reader window: back visible');
 assert.equal(v.home,true,'Answer-reader window: home visible');

 // 10. Close answer reader: back in the module working window, buttons stay framed.
 await page.evaluate(()=>window.__hdr.closeReader());
 await page.waitForFunction(()=>!document.querySelector('.answer-reader'));
 assert.equal((await page.evaluate(()=>window.__hdr.navVisible())).back,true,'After closing reader in module: back still framed');
 // Then go home: buttons disappear.
 await page.evaluate(()=>window.__hdr.showView('home'));
 await page.waitForFunction(()=>!window.__hdr.framed());
 assert.equal((await page.evaluate(()=>window.__hdr.navVisible())).back,false,'After home: back hidden');

 assert.deepEqual(errors,[],'No page errors');
 console.log('header_framing: ALL ASSERTIONS PASS');
}finally{
 await browser.close();
 server.close();
}
