import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const frontend=readFileSync(new URL('./index.js',import.meta.url),'utf8');
const backend=readFileSync(new URL('./backend.js',import.meta.url),'utf8');
const normalizeGeoName=value=>String(value||'').normalize('NFKD').replace(/\p{M}/gu,'').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim();
const section=(source,startText,endText)=>{
 const start=source.indexOf(startText),end=source.indexOf(endText,start);
 assert.ok(start>=0&&end>start,`Expected source section ${startText}`);
 return source.slice(start,end);
};

// A country-only destination must expose the city row after the country is
// locked; city-only resolution failures must leave an editable verified search.
const picker=section(frontend,'function renderStructuredAddressPicker(','\nfunction transitSearchSelectors()');
assert.match(picker,/fields\.city\.input\.disabled=false;fields\.city\.search\.disabled=false;[\s\S]*?syncStageRows\(\);/,
 'Selecting a country must unhide the now-enabled city selector');
assert.match(picker,/else if\(prefillCity&&cityOnly\)[\s\S]*?fields\.city\.input\.disabled=fields\.city\.search\.disabled=false;[\s\S]*?fields\.city\.row\.hidden=false;/,
 'An unresolved city must remain editable instead of becoming a dead end');

// Cities should have route/hotel actions even without a centroid; attractions
// with verified coordinates route to the selected POI itself.
const travel=section(frontend,'function offerAssistantLocalityTravelMode(','\nfunction offerAssistantCarDestination(');
assert.match(travel,/kind==='attraction'\|\|kind==='sight'/);
assert.match(travel,/startAssistantLocalityRoute\(\{\.\.\.place,label:String\(option\.entity_title/,
 'Selected attractions should route to their own verified coordinates');
const car=section(frontend,'function offerAssistantCarDestination(','\nfunction offerAssistantScopeAccommodation(');
assert.match(car,/dialogText\("Centrul localității","Town centre"\)/,
 'Car destination flow must include the locality centre');
assert.match(car,/startAssistantLocalityRoute\(\{\.\.\.place,approximation:'locality'\},'drive'\)/,
 'Town-centre choice must start the car route at the verified locality point');
const card=section(frontend,'function openEncyclopediaCard(','\nfunction showAccommodationNotice(');
assert.match(card,/if\(coords\|\|placeKind==='city'\)/,
 'Cities without coordinates must still offer the verified route flow');
assert.match(card,/offerAssistantPlaceAccommodation\(selected\)/,
 'City and mapped-attraction cards must offer hotel search');
assert.match(card,/cities\.slice\(0,7\)\.forEach\(\(p,i\)=>addPlace\(s,p,i,'city'\)\)/,
 'Major localities must use the city-specific actions');
assert.match(card,/if\(article\.country_facts\)\{/,
 'Country metadata must also render on locality and region profiles');
assert.match(card,/article\.parent_country\|\|article\.country_name\|\|f\.english_name/,
 'Locality facts must be labelled with the parent country');
assert.match(card,/article\.administrative_region\|\|selected\.entity_region/,
 'Locality profiles must retain their administrative region context');
assert.match(card,/article\.attractions_sources/,
 'Mixed tourist lists must expose all underlying sources rather than attributing every item to one provider');
assert.match(card,/boundaryScope\[lang\]\|\|boundaryScope\.en/,
 'Verified locality-boundary attractions must be labelled as locality-scoped');
assert.match(card,/capitalSourceNote\[lang\]/,
 'A capital name without a verified localized label must disclose its source language');
assert.ok(backend.includes(String.raw`const cityArticle=/\b(?:oraș|oras|municipiu`),
 'A city page that mentions its county must not be classified as a county profile');
assert.doesNotMatch(backend,/fallbackLandmarks/,
 'Country tourist lists must not come from hard-coded unsupported landmark entries');
assert.doesNotMatch(card,/if\(isCountry&&article\.country_facts\)/,
 'Country facts must not be hidden on city pages');

// Selected geographic articles must be checked against localized country names
// for every supported ISO code, not just the original Romania/Italy special cases.
const countryProofSource=section(backend,'function geographicProofHasCountry(','\n// Cached ISO country reference data');
const countryProofLoader=new Function('countryNameCodes','normalizeGeoName',
 `${countryProofSource}\nreturn geographicProofHasCountry;`);
const proofMap=new Map([['netherlands','NL'],['the netherlands','NL'],['nederland','NL'],['nl','NL'],['germany','DE']]);
const countryProof=countryProofLoader(proofMap,normalizeGeoName);
assert.equal(countryProof('Amsterdam is the capital of the Netherlands.','NL'),true,
 'Netherlands city profiles should pass the selected-country identity check');
assert.equal(countryProof('Amsterdam is in Germany.','NL'),false,
 'A city article from a different country must remain rejected');
assert.equal(countryProof('Amsterdam is an online travel resource.','NL'),false,
 'Two-letter ISO codes must not be accepted as country-name evidence inside other words');
assert.match(backend,/geographicProofHasCountry\(proof,geographicSelection\.code\)/,
 'The selected city article resolver must use the generic ISO country proof');
assert.match(backend,/const countrySuffixName=normalizeGeoName\(parts\[1\]\);[\s\S]*?const countrySuffix=parts\.length===2&&countryNameCodes\.has\(countrySuffixName\)&&countrySuffixName!=='georgia'[\s\S]*?countrySuffixName\.length>2/,
 'City, country queries should recognize full country names such as the Netherlands while avoiding state abbreviations and the Georgia country/state ambiguity');
assert.match(backend,/knownTopic\|\|geographicSelection\?\.type==='city'\|\|countrySuffix/,
 'A city and country query should resolve coordinates for the requested town');
const geographicTitles=section(backend,'const geographicTitles=','\n      let article=null;');
assert.match(geographicTitles,/geographicSelection\.name\]:/,
 'Locality profiles must fall back to the city article title when the region-qualified title is absent');

// Test the production capital geocoder/POI fallback with deterministic provider
// responses. Wrong-country homonyms and invalid coordinates are never accepted.
const helpers=section(backend,'async function getVerifiedCapitalPoint(','\nfunction geoQueryParts(');
const loadHelpers=(fetchImpl)=>new Function('fetch','URL','AbortSignal','normalizeGeoName',
 `${helpers}\nreturn {getVerifiedCapitalPoint,getCapitalSights};`)(fetchImpl,URL,AbortSignal,normalizeGeoName);
const calls=[];
const fetchImpl=async input=>{
 const url=new URL(typeof input==='string'?input:input.url||String(input));calls.push(url);
 if(url.hostname==='api.geoapify.com'&&url.pathname==='/v1/geocode/search')return Response.json({features:[
  {properties:{name:'Amsterdam',city:'Amsterdam',country_code:'nl',result_type:'city',lat:52.3676,lon:4.9041}}
 ]});
 if(url.hostname==='api.geoapify.com'&&url.pathname==='/v2/places')return Response.json({features:[
  {properties:{name:'Canal Museum',city:'Amsterdam',country_code:'nl',lat:52.37,lon:4.90}},
  {properties:{name:'Foreign homonym',city:'Brussels',country_code:'be',lat:50.85,lon:4.35}},
  {properties:{name:'Bad coordinates',city:'Amsterdam',country_code:'nl',lat:null,lon:4.9}}
 ]});
 throw Error('Unexpected provider '+url.hostname+url.pathname);
};
const {getVerifiedCapitalPoint,getCapitalSights}=loadHelpers(fetchImpl);
const facts={country_code:'NL',capital:'Amsterdam',english_name:'Netherlands'};
const capital=await getVerifiedCapitalPoint(facts,'test-key');
assert.deepEqual([capital.name,capital.latitude,capital.longitude],['Amsterdam',52.3676,4.9041]);
assert.equal(calls[0].searchParams.get('type'),'city');
assert.equal(calls[0].searchParams.get('text'),'Amsterdam, NL');
const sights=await getCapitalSights(facts,'test-key',capital);
assert.deepEqual(sights.map(x=>x.name),['Canal Museum']);
assert.match(calls.at(-1).searchParams.get('filter'),/^circle:4\.9041,52\.3676,17000$/);
const wrongCountry=loadHelpers(async()=>Response.json({features:[
 {properties:{name:'Amsterdam',city:'Amsterdam',country_code:'US',result_type:'city',lat:40.7,lon:-74}}
]}));
assert.equal(await wrongCountry.getVerifiedCapitalPoint(facts,'test-key'),null,
 'Capital map coordinates must match the requested country');

assert.match(backend,/geographicSelection\?\.code\|\|countryNameCodes/,
 'Selected city country identity must be retained for parent-country facts');
assert.match(backend,/getCapitalSights\(facts,env\.GEOAPIFY_API_KEY,capitalPointAttempted\?capitalPoint:undefined\)/,
 'A transparent capital-area fallback must be called when country-wide sights are empty');
assert.match(backend,/article\.attractions_scope='capital'/,
 'Capital-area fallback must not be presented as nationwide coverage');

console.log('PASS geographic profiles: visible locality picker, verified city/sight route + hotel actions, parent-country facts and capital fallback');
