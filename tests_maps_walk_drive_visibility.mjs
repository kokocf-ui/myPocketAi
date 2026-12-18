import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const source=readFileSync(new URL('./index.js',import.meta.url),'utf8');
const oneFieldSource=readFileSync(new URL('./one_field_journey_ui.mjs',import.meta.url),'utf8');
const twoFieldSource=readFileSync(new URL('./two_field_journey_ui.mjs',import.meta.url),'utf8');
const section=(begin,end)=>{
 const start=source.indexOf(begin);
 const finish=source.indexOf(end,start+begin.length);
 assert.ok(start>=0&&finish>start,'Missing route handler: '+begin);
 return source.slice(start,finish);
};

const landing=section('function openModuleLandingAction(choice){','\nfunction quickUiText()');
const poi=section('function offerPlaceTravelModes(place){','\nfunction selectedPlaceForRoute(');
const assistantMode=section('function openTransportModeFromAssistant(data){','\nfunction appendTravelConfirmation(');
const modalModes=section('function appendTravelModeChoices(data,host){','\n// v1.0.101');
const journey=section('function showJourneyMode(choice){','\nfunction showTransitDestination(');
const modePolicy=section('const ASSISTANT_WALK_DISTANCE_LIMIT_KM=5;','\nconst TRAVEL_CONFIRM_TEXT=');
const localityModes=section('function offerAssistantLocalityTravelMode(option){','\nfunction offerAssistantCarDestination(');
const transit=section('function showTransitDestination(choice){','\nconst TRANSIT_ACCESS_TEXT=');
const dispatcher=section('async function runModuleSearch(choice){','\nfunction returnToModuleLanding()');

assert.match(source,/#view-module\.module-landing #moduleChatHost/,'Landing deliberately hides chat; transitions must remove that class');
assert.ok(section('function returnToNavigationSource(){','function showNavigationReturn(){').includes("document.getElementById('returnToSearchSource')?.remove()"),'Back is removed when restoring the original source');
assert.ok(section('function renderModuleLandingChoices(){','function updateQuickLayerGeometry(){').includes("document.getElementById('returnToSearchSource')?.remove()"),'Landing does not retain obsolete route Back button');
assert.match(landing,/kind==='walking'\)showWalkingQuickDestination\(choice\)/,'Walking shortcut asks only for the destination');
const shortWalk=section('function showWalkingQuickDestination(choice){','\nfunction showTransitDestination(choice){');
assert.match(shortWalk,/Unde vrei să ajungi\?/,'Destination prompt is explicit');
assert.match(shortWalk,/pendingTravelMode='walk'/,'Existing walk planner preserved');
assert.match(shortWalk,/routeActionsText\(\)\.prompt\+destination/,'Destination is sent to pedestrian router');
assert.match(landing,/kind==='transit'\)showPreciseJourney\(\{\.\.\.choice,journeyMode:'transit'\}\)/,'Public transport starts the same picker');
assert.match(poi,/switchConversationModule\('maps'\);enterModuleRouteConversation\(\)/,'POI walk and drive show chat');
assert.match(assistantMode,/return twoFieldJourneyHandoffFromAssistant\(/,
 'Assistant route selection hands off to the verified De la/Către planner');
assert.match(modalModes,/switchConversationModule\('maps'\);enterModuleRouteConversation\(\)/,'Inline mode choice shows chat');
assert.match(journey,/showTwoFieldJourney\(choice\);return/,'A-to-B entry retains the dedicated De la/Către journey planner');
assert.match(journey,/assistantRouteModeOptions\(null\)/,'Unknown-distance route choices use the safe mode policy');
assert.doesNotMatch(journey,/journeyMode:'transit'/,'The route-mode selector does not expose public transport');
assert.match(transit,/rememberNavigationSource\(\);enterModuleRouteConversation\(\)/,'Typed driving shows chat');
assert.match(dispatcher,/if\(choice\.kind==='walking'\)\{rememberNavigationSource\(\);enterModuleRouteConversation\(\)/,'Legacy walking entry also shows chat');

const routeModeOptions=new Function('distanceKm','state','TRAVEL_MODE_TEXT',
 modePolicy+'\nreturn assistantRouteModeOptions(distanceKm);');
const labels={ro:['Cum vrei să ajungi?','Pietonal','Transport public','Mașină'],
 en:['How would you like to travel?','Walk','Public transport','Drive']};
const options=(distance,language='ro')=>routeModeOptions(distance,{language},labels);
assert.deepEqual(options(4.9),[{id:'walk',label:'Pietonal'},{id:'drive',label:'Mașină'}],
 'Walk is offered inside the 5 km threshold, with no public-transport route choice');
assert.deepEqual(options(5),[{id:'walk',label:'Pietonal'},{id:'drive',label:'Mașină'}],
 'The verified 5 km limit itself remains walkable');
for(const distance of [5.01,6,null,undefined,NaN])
 assert.deepEqual(options(distance),[{id:'drive',label:'Mașină'}],
  'Long or unknown distances must not invite a walking route ('+distance+')');
assert.match(poi,/assistantRouteModeOptions\(distance\)/,'Place results use the shared safe mode policy');
assert.doesNotMatch(poi,/\['transit'|mode==='transit'|t\[2\]/,
 'Place route choices do not expose the unresolved public-transport option');
assert.match(assistantMode,/assistantRouteModeOptions\(distance\)/,'Assistant route mode screen uses the shared policy');
assert.match(modalModes,/assistantRouteModeOptions\(distance\)/,'Inline route mode choices use the shared policy');
assert.match(localityModes,/const distance=distanceToDestinationKm\(place\);[\s\S]*?assistantRouteModeOptions\(distance\)/,
 'Mapped tourist sights offer walking only when the selected point is within range');
assert.match(localityModes,/const distance=distanceToDestinationKm\(option\);[\s\S]*?assistantRouteModeOptions\(distance\)/,
 'Town profiles use the verified locality distance before offering a walk');
assert.doesNotMatch(localityModes,/\['transit'|mode==='transit'|labels\[2\]/,
 'Locality and tourist-sight route selectors hide public transport');
assert.ok(source.includes("if(!['walk','drive'].includes(mode)||"),
 'A stale or injected transit click cannot start from a locality card');
const oneFieldModes=oneFieldSource.slice(oneFieldSource.indexOf('const showModes=()=>{'),
 oneFieldSource.indexOf('const choose=async(item)=>{'));
assert.match(oneFieldModes,/makeModeCard\('drive',text\.drive,carArt\)/);
assert.doesNotMatch(oneFieldModes,/makeModeCard\('(walk|transit)'/,
 'The single-field route selector only renders the car option when distance is unknown');
const twoFieldModes=twoFieldSource.slice(twoFieldSource.indexOf("const cards=document.createElement('div');"),
 twoFieldSource.indexOf('actionsWrap.append(back,departure,destinationChip,cards)'));
assert.match(twoFieldModes,/cards\.append\(makeModeCard\('drive',carArt\)\)/);
assert.doesNotMatch(twoFieldModes,/makeModeCard\('(walk|transit)'/,
 'The From/To route selector hides both walking and public transport until supported');
const twoFieldModeHandler=twoFieldSource.slice(twoFieldSource.indexOf('const runMode=async mode=>'),
 twoFieldSource.indexOf('const resetJourneyScroll',twoFieldSource.indexOf('const runMode=async mode=>')));
assert.match(twoFieldModeHandler,/if\(mode!=='drive'\)return/,
 'Stale walk/transit clicks cannot start a two-field route');

const routeFn=section('function enterModuleRouteConversation(){','\nfunction showNavigationReturnInPanel(');
let viewRemoved=[],layerRemoved=[],hidden=null,returned=0;
const fakeNodes={
 'view-module':{classList:{remove:c=>viewRemoved.push(c)}},
 moduleQuickLayer:{classList:{remove:c=>layerRemoved.push(c)},setAttribute:(k,v)=>{if(k==='aria-hidden')hidden=v}}
};
const startRoute=new Function('state','$','showNavigationReturn',routeFn+'\nreturn enterModuleRouteConversation;')(
 {currentView:'module',currentModule:'maps'},id=>fakeNodes[id],()=>returned++);
startRoute();
assert.deepEqual(viewRemoved,['module-landing'],'Routing must reveal chat');
assert.deepEqual(layerRemoved,['open']);
assert.equal(hidden,'true');
assert.equal(returned,1);
const noAction=new Function('state','$','showNavigationReturn',routeFn+'\nreturn enterModuleRouteConversation;')(
 {currentView:'assistant',currentModule:null},()=>{throw Error('Should not touch UI')},()=>{throw Error('Should not show return')});
noAction();

const backFn=section('function showNavigationReturn(){','\nfunction enterModuleRouteConversation()');
const controls=[],backHost={append:b=>controls.push(b)};
const fakeDocument={getElementById:()=>null,createElement:()=>({style:{},onclick:null}),};
const back=new Function('state','$','document','dialogText','returnToNavigationSource',backFn+'\nreturn showNavigationReturn;')(
 {navigationReturnContext:{view:'module',module:'travel'}},
 id=>{assert.equal(id,'view-module');return {querySelector:selector=>{assert.equal(selector,'.module-actions-row');return backHost}};},
 fakeDocument,(ro)=>ro,()=>returned++);
back();
assert.equal(controls.length,1,'Return stays next to Home, not in the title row');
assert.match(controls[0].className,/pocket-nav-return/,'Return keeps burgundy navigation palette');
assert.equal(controls[0].id,'returnToSearchSource');
controls[0].onclick();
assert.equal(returned,2);
console.log('PASS: Route Return aligns next to Home and pedestrian route selection stays intact');
