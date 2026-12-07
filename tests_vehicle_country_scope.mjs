import assert from 'node:assert/strict';
import {vehicleDiscoveryQuery,matchingVehicleListings} from './vehicle_listing_evidence.mjs';
import {pistonTradersQuery} from './pistontraders_vehicle_source.mjs';
const request='Caută BMW seria 5, 2012-2017, de vânzare în Germania, prezintă-le într-un tabel pdf';
assert.match(vehicleDiscoveryQuery(request),/germania/i,'non-UK country must reach the search provider');
assert.equal(pistonTradersQuery(request),null,'UK-only source must not be used for Germany');
const row=(id,country)=>({url:'https://dealer.example/cars/'+id,title:'BMW 5 Series 520d',brand:'BMW',model:'520d',year:null,modelYear:2014,price:7000,currency:'EUR',country});
const codes={germany:'DE',de:'DE',gb:'GB','united kingdom':'GB'};
const filtered=matchingVehicleListings(request,[{vehicleListings:[row('germany','Germany'),row('britain','GB'),row('unknown','')]}],{requestedCountry:'DE',countryCodeForName:s=>codes[String(s).toLowerCase()]||''});
assert.deepEqual(filtered.map(x=>[x.url.split('/').at(-1),x.countryUnconfirmed]),[['germany',false],['unknown',true]]);
assert.equal(matchingVehicleListings(request.replace('2012-2017','fabricație 2012-2017'),[{vehicleListings:[row('germany','Germany')]}],{requestedCountry:'DE'}).length,0);
const globalRows=matchingVehicleListings('BMW seria 5 2012-2017 de vânzare',[{vehicleListings:[row('germany','Germany'),row('britain','GB'),row('unknown','')]}],{countryCodeForName:s=>codes[String(s).toLowerCase()]||''});
assert.equal(globalRows.length,3,'a request with no country must not default to UK');
assert.ok(globalRows.every(x=>!x.countryUnconfirmed));
const {default:worker}=await import('./backend.js');
const {webcrypto}=await import('node:crypto');globalThis.crypto??=webcrypto;
const good='https://dealer.example/cars/germany',wrong='https://dealer.example/cars/britain';
const data=country=>({'@type':'Car',name:'BMW 5 Series 520d',brand:{name:'BMW'},model:'520d',url:country==='Germany'?good:wrong,dateVehicleFirstRegistered:'2014-04-15',offers:{'@type':'Offer',price:7000,priceCurrency:'EUR',seller:{name:'Dealer',address:{addressCountry:country}}}});
let queries=[],tavilyQueries=[],ukApiCalls=0;
const old=globalThis.fetch;
globalThis.fetch=async(input,opts={})=>{
 const url=typeof input==='string'?input:input.url;
 if(url.startsWith('https://www.pistontraders.co.uk/')){ukApiCalls++;throw Error('UK source used for Germany')}
 if(url==='https://api.exa.ai/search'){queries.push(JSON.parse(opts.body).query);return Response.json({results:[good,wrong].map(url=>({url,title:'BMW 5 Series 2014 for sale',highlights:['BMW 5 Series']}))})}
 if(url==='https://api.tavily.com/search'){tavilyQueries.push(JSON.parse(opts.body).query);return Response.json({results:[]})}
 if(url==='https://dealer.example/robots.txt')return new Response('User-agent: *\nAllow: /');
 if(url===good||url===wrong)return new Response(`<script type="application/ld+json">${JSON.stringify(data(url===good?'Germany':'United Kingdom'))}</script>`,{headers:{'content-type':'text/html'}});
 throw Error('Unexpected request: '+url);
};
try{
 const res=await worker.fetch(new Request('https://example.test/api/chat',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({module:'assistant',language:'ro',message:request})}),{EXA_API_KEY:'fixture',TAVILY_API_KEY:'fixture',AI:{run:async()=>{throw Error('no model')}}});
 const body=await res.json();assert.equal(res.status,200);assert.equal(body.vehicle_listing_count,1,JSON.stringify(body));assert.equal(ukApiCalls,0);assert.equal(queries.length,2);assert.ok(queries.every(q=>/germania/i.test(q)));assert.ok(queries.some(q=>/Gebrauchtwagen kaufen/.test(q)));assert.ok(queries.some(q=>!/Gebrauchtwagen kaufen/.test(q)),'keep a separate original discovery path');assert.equal(body.sources[0].url,good);assert.equal(body.web_search_diagnostics.searchCountry,'DE');
 assert.ok(tavilyQueries.length>=1,'the main query runs; amplified depth queries may add more');assert.ok(tavilyQueries.some(q=>/Gebrauchtwagen kaufen/.test(q)&&/2012/.test(q)&&/2017/.test(q)),'German query with the year window reaches Tavily (order-independent)');
 assert.match(body.reply,/Nespecificat \(prima înmatriculare 2014\)/);
 // Same Romanian request with an English interface still takes the sourced path.
 const english=await worker.fetch(new Request('https://example.test/api/chat',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({module:'assistant',language:'en',message:request})}),{EXA_API_KEY:'fixture',TAVILY_API_KEY:'fixture',AI:{run:async()=>{throw Error('no model')}}});
 const result=await english.json();assert.equal(result.language,'en');assert.equal(result.vehicle_listing_count,1);assert.match(result.reply,/Not stated \(first registration 2014\)/);assert.equal(result.sources[0].url,good);
}finally{globalThis.fetch=old}
console.log('PASS non-UK vehicle search: explicit country preserved, UK-only source not used, structured foreign country excluded');
