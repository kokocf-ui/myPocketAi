import assert from 'node:assert/strict';
import worker from './backend.js';

// Quick-POI prompts intentionally contain "în apropierea mea". That phrase
// must not be mistaken for a request to describe the phone's own address.
const originalFetch=globalThis.fetch;
const seen=[];
globalThis.fetch=async input=>{
 const url=new URL(typeof input==='string'?input:input.url||String(input));
 seen.push(url);
 if(url.hostname==='api.geoapify.com'&&url.pathname==='/v2/places'){
  return Response.json({features:[{
   type:'Feature',
   geometry:{type:'Point',coordinates:[0.3007,51.4775]},
   properties:{
    place_id:'museum-test',name:'Grays Museum',lat:51.4775,lon:0.3007,
    categories:['entertainment.museum'],
    datasource:{raw:{tourism:'museum',name:'Grays Museum'}}
   }
  }]});
 }
 if(url.hostname==='photon.komoot.io')return Response.json({type:'FeatureCollection',features:[]});
 if(url.hostname==='nominatim.openstreetmap.org')throw new Error('POI searches must not reverse-geocode as self-location');
 throw new Error('Unexpected provider request: '+url.href);
};
try{
 const response=await worker.fetch(new Request('https://unit.test/api/chat',{
  method:'POST',headers:{'content-type':'application/json'},
  body:JSON.stringify({
   message:'Caută locuri din categoria selectată în apropierea mea.',
   language:'ro',module:'travel',history:[],location_requested:true,
   quick_place_search:true,place_category:'museum',
   location:{latitude:51.4775,longitude:0.3007,accuracy:16,updatedAt:Date.now()}
  })
 }),{GEOAPIFY_API_KEY:'test-key',AI:{run:async()=>{throw new Error('POI search must not invoke AI')}}});
 const result=await response.json();
 assert.equal(response.status,200);
 assert.equal(result.status,'success');
 assert.equal(result.search_ok,true,JSON.stringify(result));
 assert.equal(result.current_location,undefined,'A quick category search is not a self-location response');
 assert.ok(result.places.some(place=>place.name==='Grays Museum'),JSON.stringify(result.places));
 assert.doesNotMatch(result.reply,/Locație aproximativă|Precizie GPS/);
 assert.ok(seen.some(url=>url.hostname==='api.geoapify.com'));
 assert.ok(seen.some(url=>url.hostname==='photon.komoot.io'));

 // Genuine "where am I?" requests must still use the self-location path.
 seen.length=0;
 globalThis.fetch=async input=>{
  const url=new URL(typeof input==='string'?input:input.url||String(input));
  seen.push(url);
  if(url.hostname==='nominatim.openstreetmap.org'&&url.pathname==='/reverse'){
   return Response.json({address:{town:'Grays',country:'United Kingdom'}});
  }
  throw new Error('Unexpected self-location provider request: '+url.href);
 };
 const locationResponse=await worker.fetch(new Request('https://unit.test/api/chat',{
  method:'POST',headers:{'content-type':'application/json'},
  body:JSON.stringify({message:'Unde mă aflu?',language:'ro',module:'assistant',history:[],
   location_requested:true,location:{latitude:51.4775,longitude:0.3007,accuracy:1200,updatedAt:Date.now()}})
 }),{AI:{run:async()=>{throw new Error('Self-location must not invoke AI')}}});
 const location=await locationResponse.json();
 assert.equal(location.current_location,true);
 assert.match(location.reply,/Locație aproximativă: Grays, United Kingdom/);
 assert.ok(seen.some(url=>url.hostname==='nominatim.openstreetmap.org'));
}finally{globalThis.fetch=originalFetch}
console.log('PASS quick POI "near me" is searched as a category; explicit self-location remains intact.');
