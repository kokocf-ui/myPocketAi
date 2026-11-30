import assert from 'node:assert/strict';
import {pistonTradersQuery,pistonTradersRows,searchPistonTraders} from './pistontraders_vehicle_source.mjs';
import {matchingVehicleListings,vehicleListingsReply} from './vehicle_listing_evidence.mjs';
const q='Caută BMW seria 5, fabricație 2012-2017, de vânzare în UK, prezintă-le într-un tabel pdf';
const u=new URL(pistonTradersQuery(q));assert.equal(u.searchParams.get('make'),'BMW');assert.equal(u.searchParams.get('model'),'5-Series');assert.equal(u.searchParams.get('year_min'),'2012');assert.equal(u.searchParams.get('year_max'),'2017');
for(const request of ['BMW seria 5 2012-2017 de vânzare', 'BMW seria 5 2012 și 2017 de vânzare în UK','BMW seria 5 2012-2017 de vânzare în UK Londra','BMW seria 5 2012-2017 de vânzare în UK sub 5000 GBP','BMW seria 5 2012-2017 de vânzare în UK diesel'])assert.equal(pistonTradersQuery(request),null,request);
const car={year:2014,make:'BMW',model:'5 SERIES 520D',price:7500,mileage:85000,fuel_type:'diesel',transmission:'automatic',dealer:'exampledealer.co.uk',loc:'Leeds',url:'https://www.pistontraders.co.uk/cars/detail/12345/bmw-5',sold:false};
const payload={ok:true,results:{cars:[car,{...car,url:'https://www.pistontraders.co.uk/cars/detail/23456/sold',sold:true},{...car,url:'https://www.pistontraders.co.uk/cars/search/'},{...car,url:'http://unsafe.test/car/123'},{...car,url:'https://127.0.0.1/cars/123'}]}};
const rows=pistonTradersRows(payload);assert.equal(rows.length,1);assert.equal(rows[0].year,null);assert.equal(rows[0].advertisedYear,2014);assert.equal(rows[0].currency,'GBP');assert.equal(rows[0].phone,'');
assert.equal(matchingVehicleListings(q,[{vehicleListings:rows}]).length,0);
assert.equal(matchingVehicleListings(q.replace('fabricație ',' '),[{vehicleListings:rows}]).length,1);
assert.match(vehicleListingsReply(rows,'ro'),/PistonTraders/);assert.match(vehicleListingsReply(rows,'ro'),/an în anunț, fabricație neconfirmată/);
const old=globalThis.fetch;
try{
 let calls=0;
 globalThis.fetch=async (url,opts)=>{assert.equal(String(url),pistonTradersQuery(q));assert.equal(opts.redirect,'manual');calls++;return Response.json(payload)};
 assert.equal((await searchPistonTraders(q)).length,1);assert.equal(calls,1);
 globalThis.fetch=async()=>new Response(null,{status:302,headers:{location:'https://untrusted.example/'}});
 await assert.rejects(searchPistonTraders(q),/HTTP 302/);
 globalThis.fetch=async()=>new Response('x'.repeat(5000001));
 await assert.rejects(searchPistonTraders(q),/too large/);
}finally{globalThis.fetch=old}
console.log('PASS PistonTraders adapter: explicit UK BMW series and range, bounded public API, advertised year and conservative filtering');

// Actual Worker: blend one API-indexed listing with another provider's
// independently fetched listing, preserving one table and source attribution.
const {default:worker}=await import('./backend.js');
const {webcrypto}=await import('node:crypto');globalThis.crypto??=webcrypto;
const dealerUrl='https://dealer.example/cars/bmw-520d-2015';
const schema={'@type':'Car',name:'BMW 5 Series 520d',brand:{name:'BMW'},model:'520d',url:dealerUrl,vehicleModelDate:'2015',offers:{'@type':'Offer',price:6000,priceCurrency:'GBP',seller:{name:'Other dealer',address:{addressCountry:'GB'}}}};
let pageReads=0,apiReads=0;
globalThis.fetch=async (input,opts={})=>{
 const url=typeof input==='string'?input:input.url;
 if(url.startsWith('https://www.pistontraders.co.uk/api/v1/vehicles/')){apiReads++;return Response.json({ok:true,results:{cars:Array.from({length:12},(_,i)=>({...car,url:`https://www.pistontraders.co.uk/cars/detail/${12345+i}/bmw-5`}))}})}
 if(url==='https://api.exa.ai/search')return Response.json({results:[{url:dealerUrl,title:'BMW 5 Series 2015 for sale',highlights:['BMW 5 Series UK']} ]});
 if(url==='https://dealer.example/robots.txt')return new Response('User-agent: *\nAllow: /');
 if(url===dealerUrl){pageReads++;return new Response(`<script type="application/ld+json">${JSON.stringify(schema)}</script>`,{headers:{'content-type':'text/html'}})}
 throw Error('Unexpected network '+url);
};
try{
 const res=await worker.fetch(new Request('https://example.test/api/chat',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({module:'assistant',language:'ro',message:q.replace('fabricație ',' ')})}),{EXA_API_KEY:'fixture',AI:{run:async()=>{throw Error('model must not be called')}}});
 const body=await res.json();assert.equal(res.status,200);assert.equal(body.vehicle_listing_count,13,JSON.stringify(body));assert.equal(apiReads,1);assert.equal(pageReads,1,'indexed rows must not exhaust the independent page-fetch budget');
 assert.equal(body.vehicle_listing_evidence,'mixed_index_and_individual_pages');assert.match(body.reply,/PistonTraders/);assert.match(body.reply,/Other dealer/);assert.match(body.reply,/exampledealer.co.uk/);assert.equal(body.sources.length,13);
 assert.equal(body.reply.split('\n').filter(x=>x.startsWith('| ---')).length,1,'one shared table');
 const strict=await worker.fetch(new Request('https://example.test/api/chat',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({module:'assistant',language:'ro',message:q})}),{EXA_API_KEY:'fixture',AI:{run:async()=>{throw Error('model must not be called')}}});
 const strictBody=await strict.json();assert.equal(strictBody.vehicle_listing_count,0,JSON.stringify(strictBody));assert.doesNotMatch(strictBody.reply,/GBP 7500|GBP 6000/);assert.equal(strictBody.sources.length,0);assert.match(strictBody.reply,/prima înmatriculare nu confirmă anul fabricației/);
}finally{globalThis.fetch=old}
console.log('PASS Worker mixed API and original page offers in one table');
