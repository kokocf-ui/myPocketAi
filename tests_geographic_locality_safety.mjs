import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {webcrypto} from 'node:crypto';
import worker from './backend.js';

globalThis.crypto??=webcrypto;
const backend=readFileSync(new URL('./backend.js',import.meta.url),'utf8');
const section=(source,startText,endText)=>{
 const start=source.indexOf(startText),end=source.indexOf(endText,start+startText.length);
 assert.ok(start>=0&&end>start,`Expected source section ${startText}`);
 return source.slice(start,end);
};

// Explicit sightseeing requests must be separated from ungrounded general chat.
const extractSource=section(backend,'function extractLocalTourismTarget(','\nconst countryNameCodes=');
const extractTarget=new Function(`${extractSource}\nreturn extractLocalTourismTarget;`)();
for(const [request,target] of [
 ['Ce obiective turistice sunt în Oradea?','Oradea'],
 ['Obiective turistice în Ștei','Ștei'],
 ['Atracții turistice în Beiuș','Beiuș'],
 ['Ce să vizitez în Beiuș?','Beiuș'],
 ['Tourist attractions in Oradea','Oradea'],
 ['Sehenswürdigkeiten in Oradea','Oradea']
])assert.deepEqual(extractTarget(request),{target},request);
assert.equal(extractTarget('Ce istorie are Oradea?'),null,'Ordinary historical questions are not silently converted to tourism searches');
assert.doesNotMatch(backend,/fallbackLandmarks/,'Country sightseeing must not be filled from hard-coded, unverified landmark lists');

// The display capital is resolved from Wikidata only when its English label
// matches the ISO-source capital; otherwise the source name remains explicit.
const capitalSection=section(backend,'const localizedCapitalCache=new Map();','\n// Cached ISO country reference data');
const normalizeGeoName=value=>String(value||'').normalize('NFKD').replace(/\p{M}/gu,'').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim();
const loadLocalizedCapital=fetchImpl=>new Function('fetch','URL','AbortSignal','normalizeGeoName',
 `${capitalSection}\nreturn getLocalizedCountryCapital;`)(fetchImpl,URL,AbortSignal,normalizeGeoName);
const localizedCapital=loadLocalizedCapital(async input=>{
 const url=new URL(typeof input==='string'?input:input.url||String(input));
 assert.equal(url.hostname,'query.wikidata.org');
 assert.match(url.searchParams.get('query'),/wdt:P297 "RO"/);
 assert.match(url.searchParams.get('query'),/LANG\(\?localLabel\)="ro"/);
 return Response.json({results:{bindings:[
  {capital:{value:'http://www.wikidata.org/entity/Q19689'},englishLabel:{value:'Bucharest'},localLabel:{value:'București'}},
  {capital:{value:'http://www.wikidata.org/entity/Q1861'},englishLabel:{value:'Pretoria'},localLabel:{value:'Pretoria'}}
 ]}});
});
assert.deepEqual(await localizedCapital('RO','ro','Bucharest'),{name:'București',language:'ro'});
const unmatchedCapital=loadLocalizedCapital(async()=>Response.json({results:{bindings:[
 {englishLabel:{value:'Cluj-Napoca'},localLabel:{value:'Kolozsvár'}}
]}}));
assert.deepEqual(await unmatchedCapital('RO','ro','Bucharest'),{name:'Bucharest',language:'en'},
 'A different P36 entity must not replace the source capital');

// Worker integration: Oradea, Ștei and Beiuș use exact geocoded settlements and
// mapped, settlement-scoped attractions. No model-generated tourism claims.
const originalFetch=globalThis.fetch,info=console.info,warn=console.warn;
const aiReplies=[];let aiCalls=0;const requests=[];
const settlements={
 Oradea:{name:'Oradea',city:'Oradea',country:'Romania',country_code:'ro',state:'Bihor',result_type:'city',lat:47.0722,lon:21.9211,place_id:'oradea-boundary-id-123456789'},
 Stei:{name:'Ștei',city:'Ștei',country:'Romania',country_code:'ro',state:'Bihor',result_type:'town',lat:46.5333,lon:22.4667,place_id:'stei-boundary-id-123456789'},
 Beius:{name:'Beiuș',city:'Beiuș',country:'Romania',country_code:'ro',state:'Bihor',result_type:'town',lat:46.6667,lon:22.35,place_id:'beius-boundary-id-123456789'}
};
const keyFor=value=>String(value||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z]/g,'');
const feature=properties=>({type:'Feature',properties,geometry:{type:'Point',coordinates:[properties.lon,properties.lat]}});
const countryRows=Array.from({length:151},(_,i)=>({cca2:'X'+String(i).padStart(1,'0')}));
countryRows[0]={cca2:'RO',currencies:{RON:{name:'Romanian leu',symbol:'lei'}},languages:{ron:'Romanian'},capital:['Bucharest'],name:{common:'Romania'},area:238397,timezones:['UTC+02:00']};
const sights={Oradea:'Oradea Art Museum',Stei:'Ștei Local History Museum',Beius:'Beiuș Museum'};
globalThis.fetch=async(input)=>{
 const url=new URL(typeof input==='string'?input:input.url||String(input));requests.push(url);
 if(url.hostname==='raw.githubusercontent.com'&&url.pathname.endsWith('/countries.json'))return Response.json(countryRows);
 if(url.hostname==='query.wikidata.org')return Response.json({results:{bindings:[
  {capital:{value:'http://www.wikidata.org/entity/Q19689'},englishLabel:{value:'Bucharest'},localLabel:{value:'București'}}
 ]}});
 if(url.hostname.endsWith('wikipedia.org')&&url.pathname.includes('/api/rest_v1/page/summary/')){
  const slug=decodeURIComponent(url.pathname.split('/').at(-1)),key=keyFor(slug);
  if(key==='unverifiedtown')return Response.json({title:'Unverified Town',description:'city in Romania',
   extract:'Unverified Town is a mapped-looking place in Romania, but its exact locality could not be verified.',
   coordinates:{lat:47.1,lon:21.9},wikibase_item:'Q999999',content_urls:{desktop:{page:'https://ro.wikipedia.org/wiki/Unverified_Town'}}});
  const name=key==='oradea'?'Oradea':key==='stei'?'Stei':key==='beius'?'Beius':null,entry=name?settlements[name]:null;
  if(!entry)return new Response('not found',{status:404});
  const title=entry.city;
  return Response.json({title,description:'municipiu în județul Bihor, România',
   extract:title+' este o localitate din județul Bihor, România. Pagina aceasta oferă informații enciclopedice verificate.',
   coordinates:{lat:entry.lat,lon:entry.lon},wikibase_item:'Q'+(100000+Object.keys(settlements).indexOf(key==='oradea'?'Oradea':key==='stei'?'Stei':'Beius')),
   content_urls:{desktop:{page:'https://ro.wikipedia.org/wiki/'+encodeURIComponent(title)}}});
 }
 if(url.hostname==='api.geoapify.com'&&url.pathname==='/v1/geocode/search'){
  const text=url.searchParams.get('text')||'';const normalized=keyFor(text.split(',')[0]);
  const name=normalized==='oradea'?'Oradea':normalized==='stei'?'Stei':normalized==='beius'?'Beius':null;
  return Response.json({features:name?[feature(settlements[name])]:[]});
 }
 if(url.hostname==='api.geoapify.com'&&url.pathname==='/v2/places'){
  const id=(url.searchParams.get('filter')||'').replace(/^place:/,'');
  const name=Object.keys(settlements).find(city=>settlements[city].place_id===id);
  assert.ok(name,'Locality attractions should be requested through the verified settlement boundary');
  const p=settlements[name],validName=sights[name];
  return Response.json({features:[
   feature({name:validName,city:p.city,country_code:'ro',lat:p.lat+.001,lon:p.lon+.001,formatted:validName+', '+p.city+', Romania'}),
   feature({name:'Neighbouring town attraction',city:'Tinca',country_code:'ro',lat:p.lat+.003,lon:p.lon+.003,formatted:'Tinca, Romania'}),
   feature({name:'Foreign homonym',city:p.city,country_code:'hu',lat:p.lat+.002,lon:p.lon+.002,formatted:'Hungary'}),
   feature({name:'Invalid coordinates',city:p.city,country_code:'ro',lat:null,lon:p.lon})
  ]});
 }
 throw new Error('Unexpected outbound request '+url.hostname+url.pathname);
};
console.info=()=>{};console.warn=()=>{};
const env={GEOAPIFY_API_KEY:'mock-geo',AI:{run:async()=>{aiCalls++;return {response:aiReplies.shift()||'UNVERIFIED_MODEL_REPLY'}}}};
const ask=async message=>{
 const response=await worker.fetch(new Request('https://unit.test/api/chat',{method:'POST',headers:{'content-type':'application/json'},
  body:JSON.stringify({message,language:'ro',module:'assistant',history:[]})}),env);
 assert.equal(response.status,200,message);
 return response.json();
};
try{
 for(const [message,city] of [
  ['Ce obiective turistice sunt în Oradea?','Oradea'],
  ['Obiective turistice în Ștei','Stei'],
  ['Atracții turistice în Beiuș','Beius']
 ]){
  const data=await ask(message),entry=settlements[city];
  assert.ok(data.encyclopedia,'Tourism response is a structured locality card: '+message);
  assert.equal(data.encyclopedia.title,entry.city,message);
  assert.deepEqual(data.encyclopedia.attractions.map(place=>place.name),[sights[city]],message+' exposes only in-boundary mapped POIs');
  assert.equal(data.encyclopedia.attractions_scope,'locality_boundary',message+' declares the verified scope');
  assert.equal(data.encyclopedia.attractions_source,'https://www.openstreetmap.org/',message+' identifies the map source');
  assert.equal(data.encyclopedia.is_region,false,message+' is not misclassified as its parent county from a description that mentions Bihor');
  assert.equal(data.encyclopedia.can_route,true,message+' retains the verified locality route action');
  assert.equal(data.encyclopedia.country_facts.capital,'București',message+' shows the Romanian capital name');
  assert.equal(data.encyclopedia.country_facts.capital_language,'ro');
  const placesUrl=requests.filter(url=>url.hostname==='api.geoapify.com'&&url.pathname==='/v2/places').at(-1);
  assert.equal(placesUrl.searchParams.get('filter'),'place:'+entry.place_id,message+' scopes POIs to the selected locality boundary');
 }
 assert.equal(aiCalls,0,'Tourism questions never fall through to unsupported model-generated place claims');
 const unknown=await ask('Obiective turistice în Localitate Neverificată');
 assert.equal(unknown.source_unavailable,true);
 assert.match(unknown.reply,/nu voi inventa obiective turistice/i);
 const unverifiedWiki=await ask('Obiective turistice în Unverified Town');
 assert.equal(unverifiedWiki.needs_location_clarification,true,
  'A Wikipedia homonym cannot bypass a failed exact locality lookup');
 assert.equal(unverifiedWiki.encyclopedia,undefined);
 assert.equal(requests.some(url=>url.hostname.endsWith('wikipedia.org')&&url.pathname.endsWith('/Unverified_Town')),false,
  'The lookup must stop before presenting an unverified locality article as the requested destination');
 assert.equal(aiCalls,0,'An unresolved locality gets a cautious clarification, not a fabricated list');
}finally{globalThis.fetch=originalFetch;console.info=info;console.warn=warn}
console.log('PASS locality tourism safety: Oradea, Ștei and Beiuș use boundary-verified POIs; Romanian capital localization and no-unsupported fallback verified.');
