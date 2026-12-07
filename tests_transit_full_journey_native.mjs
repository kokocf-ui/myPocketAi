import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const root=new URL('.',import.meta.url);
const read=p=>readFileSync(new URL(p,root),'utf8');
const page=read('index.js');
const national=read('national_public_transport_ui.mjs');
const manifest=read('android/app/src/main/AndroidManifest.xml');
const native=read('android/app/src/main/java/ai/mypocket/mobile/PocketNavigationService.java');
const activity=read('android/app/src/main/java/ai/mypocket/mobile/MainActivity.java');

const between=(start,end)=>{
 const a=page.indexOf(start),b=page.indexOf(end,a+start.length);
 assert.ok(a>=0&&b>a,'Could not locate '+start);
 return page.slice(a,b);
};
const cards=between('function appendTransitCards(host,options){','function appendTransitOverview(host,text){');
assert.match(cards,/transit-choice-compact/,'Only short options before selection');
assert.match(cards,/state\.lastTransitResponse\?\.transit_destination_point/,'Use exact confirmed target');
assert.doesNotMatch(cards,/routeLine|bufferNotice|arrival-eta/,'No long transfer paragraphs in choice cards');
const selection=between('async function selectTransitJourney(options,index){','function appendSelectedTransit(host,route){');
assert.match(selection,/if\(directMap\)\{[\s\S]*void openTransitJourneyMap\(selected\)/,'Public selection immediately opens the map/details shell');
assert.match(selection,/openTransitJourneyMap\(selected\);[\s\S]*const verifyAccess=async/,'The map shell precedes walking/GPS verification');
assert.match(selection,/selected\.error=message;selected\.timeUnverified=true;journey\.accessWalkVerified=walkVerified;updateDetails\(\)/,'Walking failure preserves selected itinerary and its details');
assert.match(selection,/journey\.legs\?\.\[0\]\?\.unverifiedConnection===true[\s\S]*?selected\.timeUnverified=true;updateDetails\(\);return/,'An unverified door stage must not trigger a synthetic zero-distance walk to itself');
const map=between('async function openTransitJourneyMap(selected,resume=null){','async function selectTransitJourney(options,index){');
for(const str of ['transitCoordinate','transitStreetPath','loadRouteMapLibrary','transit-full-journey-map',
 'walkRoutes','📌','fitBounds','transit-full-journey-details']){
 assert.ok(map.includes(str),'Map needs '+str);
}
assert.match(map,/dashArray:/,'Unverified vehicle geometry is clearly schematic');
assert.match(map,/window\.PocketAndroidRouteGuidance\.postMessage/,'Opt-in native control from active map');
assert.ok(national.includes('The parent quick-layer header already provides Back.'));
assert.ok(!national.includes('actions.append(back);'));
assert.match(national,/const saved=choice\?\.transitDestination/,'Back keeps destination');
assert.match(national,/stationName=query\.split\(','\)\[0\]/,'Exact named railway station retry');
assert.match(manifest,/android:name="\.PocketNavigationService"/);
assert.match(manifest,/android:foregroundServiceType="location"/);
assert.match(manifest,/android\.permission\.FOREGROUND_SERVICE_LOCATION/);
assert.match(activity,/WebViewCompat\.addWebMessageListener\(web,"PocketAndroidRouteGuidance"/);
assert.match(activity,/Collections\.singleton\("https:\/\/"\+APP_HOST\)/,'Restricted to trusted origin');
assert.match(native,/startForeground\(NOTIFICATION_ID,notification\(\),ServiceInfo\.FOREGROUND_SERVICE_TYPE_LOCATION\)/);
assert.match(native,/locations\.requestLocationUpdates/);
assert.match(native,/DrivingVoicePolicy.Cue cue=drivingVoice.guidance/,'Driving: speed-aware short/roundabout speech policy, not repeated fixed-distance bands');
assert.match(native,/m.text,m.type,language,fix.getAccuracy\(\)<=15,distanceClause/,'Driving final warning requires accurate GPS');
assert.match(native,/remaining>70&&remaining<=500/,'Walking early warning unchanged');
assert.match(native,/remaining>=0&&remaining<=20&&fix\.getAccuracy\(\)<=15/,'Walking close warning requires accurate GPS');
assert.match(native,/ACTION_STOP/,'Explicit stop');
console.log('PASS: compact transit choices, direct map, separate transfer paths, native background navigation');
