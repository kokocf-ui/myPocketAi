import {mockOfflineUiTranslation} from './tests_browser_fixture_network.mjs';
// Real destination UI with verified synthetic endpoints; external requests blocked.
import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {chromium} from 'playwright-core';
import {pathToFileURL} from 'node:url';
import {resolve} from 'node:path';
const {default:app}=await import(process.env.POCKET_BUNDLE?pathToFileURL(resolve(process.env.POCKET_BUNDLE)).href:'./index.js');
let html=await(await app.fetch(new Request('https://test/'))).text();
html=html.replace('function extraFunGames(){',String.raw`
window.__drivingSelector={open(language){state.language=language;pocketRevealMainApp();openModule('maps');
 twoFieldJourneyIncoming={selected_origin:{latitude:47.0684,longitude:21.9378,label:'Verified departure'},selected_destination:{latitude:47.0462,longitude:21.9195,label:'Verified destination'}};
 openModuleLandingAction((MODULE_QUICK_CHOICES.maps||[]).find(choice=>choice.mixedJourney));
 submitMessage=async()=>{window.__submittedRoad={profile:state.pendingTravelMode,destination:state.pendingRouteDestination,context:state.routeSearchContext}};
}};
function extraFunGames(){`);
const server=createServer((req,res)=>{res.setHeader('content-type','text/html;charset=utf-8');res.end(html)});
await new Promise(ok=>server.listen(0,'127.0.0.1',ok));
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH,headless:true,args:['--no-sandbox']});
try{
 for(const width of [360,393,430]){
  const page=await browser.newPage({viewport:{width,height:817},isMobile:true,hasTouch:true}),errors=[],posts=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.route('**/*',r=>{if(r.request().method()==='POST')posts.push(r.request().url());return r.request().url().startsWith('http://127.0.0.1:')?r.continue():r.abort()});
  await mockOfflineUiTranslation(page);
  await page.goto('http://127.0.0.1:'+server.address().port+'/?nativeLaunch=1');
  for(const language of ['ro','en']){
   await page.evaluate(l=>window.__drivingSelector.open(l),language);
   const actions=page.locator('.journey-two-field-actions');
   assert.equal(await actions.locator('.journey-mode-illustrated').count(),1,'Only the requested car card remains visible');
   assert.equal(await actions.locator('.journey-two-field-mode-transit').count(),0);
   assert.match(await actions.locator('.journey-origin-confirmation').textContent(),/Verified departure/);
   assert.match(await actions.locator('.journey-destination-confirmation').textContent(),/Verified destination/);
   const car=actions.locator('.journey-two-field-mode-drive'),box=await car.boundingBox();assert.ok(box.x>=0&&box.x+box.width<=width+1);
   await car.click();
   const submitted=await page.evaluate(()=>window.__submittedRoad);
   assert.equal(submitted.profile,'drive');assert.equal(submitted.context.origin.latitude,47.0684);assert.equal(submitted.destination.longitude,21.9195);
  }
  assert.deepEqual(posts,[],'Opening/selecting verified endpoints needs no live provider request');
  assert.deepEqual(errors,[]);await page.close();
 }
 console.log('PASS actual two-field destination selector: car only, preserved verified departure/destination, RO/EN at three phone widths, no live requests');
}finally{await browser.close();await new Promise(ok=>server.close(ok))}
