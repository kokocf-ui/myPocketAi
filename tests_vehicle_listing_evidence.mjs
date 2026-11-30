import assert from 'node:assert/strict';
import {extractVehicleListings,matchingVehicleListings,vehicleListingsReply} from './vehicle_listing_evidence.mjs';
const source=(id,year,price,overrides={})=>{
 const url=`https://classified.example/cars/${id}`;
 const data={'@type':'Car',name:`BMW 5 Series 520d ${year}`,brand:{name:'BMW'},model:'520d',url,productionDate:String(year),mileageFromOdometer:{value:85000,unitText:'miles'},fuelType:'Diesel',vehicleTransmission:'Automatic',offers:{'@type':'Offer',price,priceCurrency:'GBP',seller:{name:'Example seller',telephone:'+44 1234 567890',email:'sales@example.test',address:{streetAddress:'12 Test Road',addressLocality:'Leeds',postalCode:'LS1 1AA',addressCountry:'GB'}}},...overrides};
 return {url,html:`<html><script type="application/ld+json">${JSON.stringify(data)}</script></html>`};
};
const s1=source('123',2014,7000),s2=source('456',2012,9000),s3=source('789',2012,6000);
let listings=[s1,s2,s3].map(s=>({vehicleListings:extractVehicleListings(s.html,s.url)}));
let rows=matchingVehicleListings('BMW seria 5 de vânzare în Anglia din 2012 până în 2015',listings);
assert.deepEqual(rows.map(r=>[r.year,r.price]),[[2012,6000],[2012,9000],[2014,7000]]);
assert.match(vehicleListingsReply(rows,'ro'),/Example seller.*12 Test Road.*\+44 1234 567890.*sales@example.test/);
assert.equal(extractVehicleListings(s1.html,'https://classified.example/search').length,0,'A category page is not an individual listing');
assert.equal(extractVehicleListings(source('sold',2013,5000,{offers:{'@type':'Offer',price:5000,priceCurrency:'GBP',availability:'https://schema.org/OutOfStock'}}).html,'https://classified.example/cars/sold').length,0);
assert.equal(matchingVehicleListings('BMW seria 5 de vânzare în Anglia 2012 2015',[{vehicleListings:extractVehicleListings(source('other',2013,4000,{name:'BMW 3 Series 330d',model:'330d'}).html,'https://classified.example/cars/other')}]).length,0);
const modelOnly=extractVehicleListings(source('model-year',2014,7000,{productionDate:undefined,vehicleModelDate:'2014'}).html,'https://classified.example/cars/model-year');
assert.equal(modelOnly[0].year,null,'Model year alone is not a manufacturing date');
assert.match(vehicleListingsReply(modelOnly,'ro'),/Nespecificat \(an model 2014\)/);
const missing=source('missing',2013,8000,{offers:{'@type':'Offer',price:8000,priceCurrency:'GBP',seller:{name:'Seller',address:{addressCountry:'GB'}}}});
assert.match(vehicleListingsReply(extractVehicleListings(missing.html,missing.url),'ro'),/Nespecificat/);
const unlocated=source('unknown',2013,8000,{offers:{'@type':'Offer',price:8000,priceCurrency:'GBP',seller:{name:'Seller'}}});
assert.equal(matchingVehicleListings('BMW seria 5 de vânzare în Anglia 2012 2015',[{vehicleListings:extractVehicleListings(unlocated.html,unlocated.url)}]).length,0,'GBP is not proof of UK location');
assert.match(vehicleListingsReply([], 'ro'),/Nu am putut verifica/);
console.log('PASS vehicle listing evidence prototype: deterministic order, contact provenance, exclusions and honest empty result');
// Actual Worker: search results are only leads; individual page schema is the
// only accepted source for a row and the model must not fabricate details.
const {default:worker}=await import('./backend.js');
const {webcrypto}=await import('node:crypto');globalThis.crypto??=webcrypto;
let modelCalls=0,searchCalls=0;const original=globalThis.fetch;
globalThis.fetch=async input=>{
 const url=typeof input==='string'?input:input.url;
 if(url==='https://api.exa.ai/search'){searchCalls++;return Response.json({results:[s1,s2,s3].map(s=>({url:s.url,title:'Individual BMW vehicle for sale',highlights:['BMW 5 Series UK']}))})}
 const page=[s1,s2,s3].find(s=>s.url===url);if(page)return new Response(page.html,{headers:{'content-type':'text/html'}});
 throw Error('Unexpected external call');
};
try{
 const response=await worker.fetch(new Request('https://example.test/api/chat',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({module:'assistant',language:'ro',message:'Caută BMW seria 5 de vânzare în Anglia între 2012 și 2015 și fă un PDF.'})}),{EXA_API_KEY:'fixture',AI:{run:async()=>{modelCalls++;return {response:'Invented'}}}});
 const body=await response.json();assert.equal(response.status,200);assert.equal(body.vehicle_listing_count,3,JSON.stringify(body));
 assert.equal(modelCalls,0);assert.ok(searchCalls>=1);assert.ok(body.reply.indexOf('GBP 6000')<body.reply.indexOf('GBP 9000'));
 assert.match(body.reply,/\+44 1234 567890/);assert.doesNotMatch(body.reply,/Invented/);
}finally{globalThis.fetch=original}
console.log('PASS actual Worker uses classified discovery and directly sourced individual facts');
