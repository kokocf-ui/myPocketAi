import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import frontend from './index.js';
import backend from './backend.js';
import {parseOsmOpeningHours} from './place_opening_hours.mjs';
import {POCKET_LANGUAGES} from './language_first_install.mjs';

const src=readFileSync(new URL('./index.js',import.meta.url),'utf8');
assert.ok(src.includes("const u=new URL('/api/place-media',location.origin)"),'Place media must resolve against Android WebView origin');
assert.ok(!src.includes("new URL(CLIENT_CONFIG.apiUrl.split('/api/chat')[0]+'/api/place-media')"),'Broken relative URL is removed');
assert.ok(!src.includes('new URL(CLIENT_CONFIG.apiUrl);'),'All finance/news URL constructors need their origin');
assert.ok(src.includes('Promise.resolve().then(()=>loadPlaceMedia(place)).then(data=>'),'Place detail must render even if enrichment throws synchronously');

// Run the actual place-media function in isolation, using a verified origin.
const a=src.indexOf('const placeMediaRequests=new Map();');
const b=src.indexOf('function mountPlaceLogo(',a);
assert.ok(a>0&&b>a,'Place media implementation is present');
let mediaUrl='';
const loadPlaceMedia=new Function('fetch','location','AbortSignal',
 src.slice(a,b)+'\nreturn loadPlaceMedia;')(
 async url=>{mediaUrl=String(url);return Response.json({details:{opening_hours:'Mon-Fri'},photos:[{provider:'Wikimedia Commons'}]})},
 {origin:'https://lifewise-ai-v2.kokocf.workers.dev'},AbortSignal);
const place={name:'Test cafe',address:'High Street, Grays',type:'cafe',
 latitude:51.477,longitude:0.301,distance_meters:250};
const info=await loadPlaceMedia(place);
assert.equal(info.details.opening_hours,'Mon-Fri');
assert.equal(new URL(mediaUrl).origin,'https://lifewise-ai-v2.kokocf.workers.dev');
assert.equal(new URL(mediaUrl).pathname,'/api/place-media');
assert.equal(new URL(mediaUrl).searchParams.get('name'),'Test cafe');

// Unknown provider taxonomies must never be rendered verbatim in the selected UI language.
const categoryStart=src.indexOf('function localizedPlaceCategory(value){');
const categoryEnd=src.indexOf('function quickPlaceDisplayName(',categoryStart);
assert.ok(categoryStart>0&&categoryEnd>categoryStart,'Localized POI category formatter is present');
const categoryState={language:'fr'};
const categoryFormatter=new Function('state','quickUiText',src.slice(categoryStart,categoryEnd)+'\nreturn localizedPlaceCategory;')(
 categoryState,()=>({found:'lieux'}));
assert.equal(categoryFormatter('bačanie'),'lieu','Unknown non-French provider categories use a localized generic label');
assert.equal(categoryFormatter('parking'),'parking','Known POI categories retain their precise translation');
for(const language of POCKET_LANGUAGES){
 categoryState.language=language;
 const unknown=categoryFormatter('bačanie');
 assert.notEqual(unknown,'bačanie',`Unknown provider type is not leaked in ${language}`);
 if(language!=='en')assert.notEqual(unknown,'place',`Unknown provider type has a selected-language fallback in ${language}`);
}

// Test GET /api/place-media forwarding to the existing backend service.
let upstreamPath='';
const query='?name='+encodeURIComponent('Test cafe')+'&lat=51.477&lon=0.301';
const webResponse=await frontend.fetch(
 new Request('https://lifewise-ai-v2.kokocf.workers.dev/api/place-media'+query),
 {POCKET_API:{fetch:async request=>{
  upstreamPath=new URL(request.url).pathname;
  assert.equal(new URL(request.url).searchParams.get('name'),'Test cafe');
  return Response.json({logos:[],photos:[{provider:'Wikimedia Commons'}],details:{description:'Verified place details'}});
 }}});
assert.equal(webResponse.status,200);
assert.equal(upstreamPath,'/api/place-media');
const forwarded=await webResponse.json();
assert.equal(forwarded.details.description,'Verified place details');
assert.equal(forwarded.photos[0].provider,'Wikimedia Commons','photo metadata must reach the frontend unchanged');

// Run the actual backend endpoint with synthetic OSM, Wikidata and Commons responses.
const makeCommonsPage=(filename)=>({title:'File:'+filename,imageinfo:[{
 mime:'image/jpeg',width:1200,height:800,
 thumburl:'https://upload.wikimedia.org/wikipedia/commons/thumb/a/ab/'+encodeURIComponent(filename)+'/960px-'+encodeURIComponent(filename),
 descriptionurl:'https://commons.wikimedia.org/wiki/File:'+encodeURIComponent(filename),
 extmetadata:{LicenseShortName:{value:'CC BY-SA 4.0'},LicenseUrl:{value:'https://creativecommons.org/licenses/by-sa/4.0/'},
  Artist:{value:'<a href="https://commons.wikimedia.org/">Branch Photographer</a>'}}
}]});
const originalFetch=globalThis.fetch;
const withFakeFetch=async(fake,callback)=>{globalThis.fetch=fake;try{return await callback()}finally{globalThis.fetch=originalFetch}};
const osmRequests=[];
const exactOsmFetch=async input=>{
 const url=new URL(typeof input==='string'?input:input.url||String(input));osmRequests.push(url.hostname);
 if(url.hostname==='overpass.kumi.systems')return Response.json({elements:[{
  type:'way',id:456,center:{lat:51.477,lon:0.301},tags:{name:'High Street Café',
   opening_hours:'Mo-Fr 09:00-18:00; Sa 10:00-14:00; Su off',
   wikimedia_commons:'File:High_Street_Cafe.jpg',wheelchair:'limited',
   'toilets:wheelchair':'yes',delivery:'yes',cuisine:'coffee_shop',website:'https://cafe.example'}}
 ]});
 if(url.hostname==='commons.wikimedia.org'){
  assert.equal(url.searchParams.get('titles'),'File:High Street Cafe.jpg');
  return Response.json({query:{pages:[makeCommonsPage('High_Street_Cafe.jpg')]}});
 }
 throw new Error('Unexpected place-media provider '+url.hostname);
};
await withFakeFetch(exactOsmFetch,async()=>{
 const response=await backend.fetch(new Request('https://unit.test/api/place-media?name=High%20Street%20Cafe&lat=51.477&lon=0.301'),{});
 assert.equal(response.status,200);
 const result=await response.json();
 assert.equal(result.photos.length,1,'exact selected OSM feature can supply a photo');
 assert.equal(result.photos[0].provider,'Wikimedia Commons');
 assert.equal(result.photos[0].license,'CC BY-SA 4.0');
 assert.equal(result.photos[0].author,'Branch Photographer');
 assert.equal(result.details.opening_hours_schedule.type,'weekly');
 assert.equal(result.details.amenities.find(x=>x.key==='wheelchair').value,'limited');
 assert.equal(result.details.amenities.find(x=>x.key==='wheelchair_toilets').value,'yes');
 assert.equal(result.details.osm_url,'https://www.openstreetmap.org/way/456');
 assert.ok(!osmRequests.includes('api.exa.ai'),'No search credits are spent when no street address is supplied');
});

// A nearby partial-name match must not be treated as the selected branch for details or photos.
await withFakeFetch(async input=>{
 const url=new URL(typeof input==='string'?input:input.url||String(input));
 if(url.hostname==='overpass.kumi.systems')return Response.json({elements:[{
  type:'node',id:457,lat:51.477,lon:0.301,tags:{name:'High Street Cafe Express',wikimedia_commons:'File:Wrong_Branch.jpg'}
 }]});
 throw new Error('A non-exact place must not trigger photo lookup: '+url.hostname);
},async()=>{
 const response=await backend.fetch(new Request('https://unit.test/api/place-media?name=High%20Street%20Cafe&lat=51.477&lon=0.301'),{});
 const result=await response.json();
 assert.deepEqual(result.photos,[]);
 assert.equal(result.details.opening_hours,undefined,'partial-name OSM match cannot supply branch details');
});

// P18 is eligible only for the selected place QID, never the brand QID.
await withFakeFetch(async input=>{
 const url=new URL(typeof input==='string'?input:input.url||String(input));
 if(url.hostname==='www.wikidata.org')return Response.json({entities:{Q123:{claims:{P18:[{mainsnak:{datavalue:{value:'Place_View.jpg'}}}]}}}});
 if(url.hostname==='commons.wikimedia.org')return Response.json({query:{pages:[makeCommonsPage('Place_View.jpg')]}});
 throw new Error('Unexpected selected-place Wikidata provider '+url.hostname);
},async()=>{
 const response=await backend.fetch(new Request('https://unit.test/api/place-media?wikidata=Q123'),{});
 const result=await response.json();assert.equal(result.photos.length,1);
 assert.equal(result.photos[0].title,'Place_View');
});
await withFakeFetch(async input=>{
 const url=new URL(typeof input==='string'?input:input.url||String(input));
 if(url.hostname==='www.wikidata.org')return Response.json({entities:{Q777:{claims:{
  P18:[{mainsnak:{datavalue:{value:'Brand_Store.jpg'}}}],
  P154:[{mainsnak:{datavalue:{value:'Brand_Logo.svg'}}}],
  P856:[{mainsnak:{datavalue:{value:'https://brand.example'}}}]
 }}}});
 throw new Error('Brand identity must not be queried as a place photo: '+url.hostname);
},async()=>{
 const response=await backend.fetch(new Request('https://unit.test/api/place-media?brand_wikidata=Q777'),{});
 const result=await response.json();assert.deepEqual(result.photos,[]);
 assert.equal(result.logos.length,1,'brand logo remains separate from location photography');
 assert.equal(result.website,'','corporate website is not promoted as a branch website');
});

// Address-matched web enrichment includes clickable source links and field evidence.
await withFakeFetch(async input=>{
 const url=new URL(typeof input==='string'?input:input.url||String(input));
 if(url.hostname==='overpass.kumi.systems')return Response.json({elements:[]});
 if(url.hostname==='api.exa.ai')return Response.json({results:[{
  title:'High Street Cafe — opening times',url:'https://cafe.example/contact',
  highlights:['High Street, Grays · Opening hours: Mon-Fri 08:00-18:00']
 }]});
 throw new Error('Unexpected address research provider '+url.hostname);
},async()=>{
 const request=new Request('https://unit.test/api/place-media?name=High%20Street%20Cafe&lat=51.477&lon=0.301&address=High%20Street%2C%20Grays');
 const response=await backend.fetch(request,{EXA_API_KEY:'unit-test'});
 const result=await response.json();
 assert.equal(result.sources[0].title,'High Street Cafe — opening times');
 assert.equal(result.sources[0].url,'https://cafe.example/contact');
 assert.match(result.details.opening_hours,/Mon-Fri 08:00-18:00/);
 assert.equal(result.evidence[0].field,'opening_hours');
});

// Exercise the actual detail renderer with a synchronous media failure.
// The card and Alege traseul button must still exist after the failed request.
class Node {
 constructor(tag='div'){this.tag=tag;this.children=[];this.dataset={};this.style={cssText:''};
  this.className='';this.textContent='';this.isConnected=true;this.listeners={};
  this.classList={add(){},remove(){}};}
 set innerHTML(v){this.children=[]}
 get innerHTML(){return ''}
 append(...nodes){this.children.push(...nodes)}
 replaceChildren(...nodes){this.children=[...nodes]}
 setAttribute(){}
 addEventListener(name,cb){this.listeners[name]=cb}
 querySelector(){return null}
}
const body=new Node(),title=new Node(),sheet=new Node();
const elements={moduleLayerBody:body,moduleLayerTitle:title};
const document={createElement:tag=>new Node(tag),createTextNode:text=>String(text),
 querySelector:q=>q==='.module-quick-sheet'?sheet:null};
const state={busy:false,moduleSearchResults:[place],moduleSearchReturnMode:'list',lastQuickPlace:null};
let routed=null;
const start=src.indexOf('function renderModulePlaceDetails(place){');
const end=src.indexOf('const QUICK_SEARCH_ENGLISH=',start);
assert.ok(start>0&&end>start);
const renderDetails=new Function('state','document','$','quickUiText','detailLabels',
 'quickPlaceDisplayName','mountPlaceLogo','dialogText','loadPlaceMedia','appendPlaceWebsite',
 'localizedPlaceCategory','formatDistance','offerPlaceTravelModes','renderModulePlaces',
 src.slice(start,end)+'\nreturn renderModulePlaceDetails;')(
 state,document,id=>elements[id],()=>({location:'Locație',category:'Categorie',distance:'Distanță',
 placeDetails:'Detalii locație',backResults:'Înapoi la rezultate'}),
 ()=>({address:'Adresă',phone:'Telefon',website:'Website',price:'Preț',rooms:'Camere'}),
 p=>p.name,()=>{},(ro)=>ro,
 ()=>{throw new TypeError('Media service unavailable')},
 ()=>{},x=>x,x=>x,
 p=>{routed=p},()=>{});
renderDetails(place);
assert.equal(title.textContent,'Detalii locație');
const card=body.children.find(c=>c.className==='module-place-details');
assert.ok(card,'Details card must be visible even when media service fails');
const header=card.children.find(c=>c.className==='place-detail-header');
const actions=header.children.find(c=>c.className==='place-detail-actions');
const go=actions.children.find(c=>c.className.includes('place-detail-route'));
assert.ok(go,'Alege traseul button must remain visible');
go.onclick();
assert.equal(routed,place,'Selected place is handed off to routing');
await new Promise(resolve=>setTimeout(resolve,0));
assert.ok(body.children.includes(card),'Failed media enrichment must not blank out selected place');

// Successful details show a verified photo with credit/licence and a readable week table.
const successBody=new Node(),successTitle=new Node(),successSheet=new Node();
const successElements={moduleLayerBody:successBody,moduleLayerTitle:successTitle};
const successState={busy:false,language:'ro',moduleSearchResults:[place],moduleSearchReturnMode:'list',lastQuickPlace:null};
const photo={provider:'Wikimedia Commons',is_ai_generated:false,title:'High Street Cafe',
 url:'https://upload.wikimedia.org/wikipedia/commons/thumb/a/ab/High_Street_Cafe.jpg/960px-High_Street_Cafe.jpg',
 source:'https://commons.wikimedia.org/wiki/File:High_Street_Cafe.jpg',author:'Branch Photographer',
 license:'CC BY-SA 4.0',license_url:'https://creativecommons.org/licenses/by-sa/4.0/'};
const renderWithPhoto=new Function('state','document','$','quickUiText','detailLabels',
 'quickPlaceDisplayName','mountPlaceLogo','dialogText','loadPlaceMedia','appendPlaceWebsite',
 'localizedPlaceCategory','formatDistance','offerPlaceTravelModes','renderModulePlaces',
 src.slice(start,end)+'\nreturn renderModulePlaceDetails;')(
 successState,{...document,querySelector:q=>q==='.module-quick-sheet'?successSheet:null},id=>successElements[id],
 ()=>({location:'Locație',category:'Categorie',distance:'Distanță',placeDetails:'Detalii locație',backResults:'Înapoi la rezultate'}),
 ()=>({address:'Adresă',phone:'Telefon',website:'Website',price:'Preț',rooms:'Camere'}),
 p=>p.name,()=>{},ro=>ro,
 async()=>({photos:[photo],website:'',
  sources:[{title:'High Street Cafe — opening times',url:'https://cafe.example/contact'}],
  evidence:[{field:'opening_hours',url:'https://cafe.example/contact'}],details:{
  opening_hours:'Mo-Fr 09:00-18:00; Sa 10:00-14:00; Su off',
  opening_hours_schedule:parseOsmOpeningHours('Mo-Fr 09:00-18:00; Sa 10:00-14:00; Su off'),
  amenities:[{key:'wheelchair',value:'limited'},{key:'delivery',value:'yes'}],
  cuisine:'coffee_shop',email:'hello@example.org',osm_url:'https://www.openstreetmap.org/way/456'
 }}),()=>{},x=>x,x=>x,()=>{},()=>{});
renderWithPhoto(place);
await new Promise(resolve=>setTimeout(resolve,0));
const successCard=successBody.children.find(c=>c.className==='module-place-details');
const descendants=node=>[node,...node.children.filter(child=>child instanceof Node).flatMap(descendants)];
const rendered=descendants(successCard);
const figure=rendered.find(node=>node.className==='place-detail-photo');
assert.ok(figure,'verified location photo is shown in the details card');
const image=figure.children.find(node=>node.tag==='img');
assert.equal(image.src,photo.url);assert.equal(image.alt,'Test cafe');
const caption=descendants(figure).find(node=>node.tag==='figcaption');
assert.ok(descendants(caption).some(node=>String(node.textContent).includes('Branch Photographer')));
assert.ok(descendants(caption).some(node=>String(node.href||'').includes('creativecommons.org')),'licence link is visible');
const hours=rendered.find(node=>node.dataset.placeField==='opening_hours');
assert.equal(hours.children.filter(node=>node.className==='place-opening-hours-row').length,7);
assert.ok(rendered.some(node=>node.dataset.placeField==='amenity_wheelchair'));
assert.ok(rendered.some(node=>node.dataset.placeField==='email'));
assert.ok(rendered.some(node=>node.href==='https://www.openstreetmap.org/copyright'),'OpenStreetMap attribution is visible');
const sourceDetails=rendered.find(node=>node.tag==='details');
assert.ok(descendants(sourceDetails).some(node=>node.href==='https://cafe.example/contact'&&node.textContent==='High Street Cafe — opening times'),
 'address-matched web sources are directly inspectable');

// Corporate logos are never rendered as a location photo.
const logoOnlyBody=new Node(),logoOnlyTitle=new Node(),logoOnlySheet=new Node();
const logoOnlyElements={moduleLayerBody:logoOnlyBody,moduleLayerTitle:logoOnlyTitle};
const renderLogoOnly=new Function('state','document','$','quickUiText','detailLabels',
 'quickPlaceDisplayName','mountPlaceLogo','dialogText','loadPlaceMedia','appendPlaceWebsite',
 'localizedPlaceCategory','formatDistance','offerPlaceTravelModes','renderModulePlaces',
 src.slice(start,end)+'\nreturn renderModulePlaceDetails;')(
 {...successState,moduleSearchResults:[place]},
 {...document,querySelector:q=>q==='.module-quick-sheet'?logoOnlySheet:null},id=>logoOnlyElements[id],
 ()=>({location:'Locație',category:'Categorie',distance:'Distanță',placeDetails:'Detalii locație',backResults:'Înapoi la rezultate'}),
 ()=>({address:'Adresă',phone:'Telefon',website:'Website',price:'Preț',rooms:'Camere'}),
 p=>p.name,()=>{},ro=>ro,async()=>({logos:[photo.url],photos:[],details:{}}),()=>{},x=>x,x=>x,()=>{},()=>{});
renderLogoOnly(place);await new Promise(resolve=>setTimeout(resolve,0));
assert.ok(!descendants(logoOnlyBody).some(node=>node.className==='place-detail-photo'));

console.log('PASS selected-place photo provenance/licence, structured weekly hours, OSM amenities and failure-safe rendering');
