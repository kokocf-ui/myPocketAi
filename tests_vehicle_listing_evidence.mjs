import assert from 'node:assert/strict';
import {extractVehicleListings,matchingVehicleListings,vehicleListingsReply,vehicleDiscoveryQuery,vehicleDiscoveryQueries,vehicleTavilyQuery,vehicleEmptySearchDetails,vehicleDetailLinks} from './vehicle_listing_evidence.mjs';
const source=(id,year,price,overrides={})=>{
 const url=`https://classified.example/cars/${id}`;
 const data={'@type':'Car',name:`BMW 5 Series 520d ${year}`,brand:{name:'BMW'},model:'520d',url,productionDate:String(year),mileageFromOdometer:{value:85000,unitText:'miles'},fuelType:'Diesel',vehicleTransmission:'Automatic',offers:{'@type':'Offer',price,priceCurrency:'GBP',seller:{name:'Example seller',telephone:'+44 1234 567890',email:'sales@example.test',address:{streetAddress:'12 Test Road',addressLocality:'Leeds',postalCode:'LS1 1AA',addressCountry:'GB'}}},...overrides};
 return {url,html:`<html><script type="application/ld+json">${JSON.stringify(data)}</script></html>`};
};
const s1=source('123',2014,7000),s2=source('456',2012,9000),s3=source('789',2012,6000);
let listings=[s1,s2,s3].map(s=>({vehicleListings:extractVehicleListings(s.html,s.url)}));
let rows=matchingVehicleListings('BMW seria 5 de vânzare în Anglia din 2012 până în 2015',listings);
assert.deepEqual(rows.map(r=>[r.year,r.price]),[[2012,6000],[2014,7000],[2012,9000]],'USER RULE 2026-12-07: rows are indexed by price ascending');
assert.match(vehicleListingsReply(rows,'ro'),/Example seller.*12 Test Road.*\+44 1234 567890.*sales@example.test/);
assert.equal(extractVehicleListings(s1.html,'https://classified.example/search').length,0,'A category page is not an individual listing');
{
 const url='https://kfz-wolfram.qualitaetshaendler.de/fahrzeugdetail/?fahrzeug_id=1';
 const item={'@type':'Car',url,name:'BMW 520',dateVehicleFirstRegistered:'2015-04-01',offers:{'@type':'Offer',price:11.69,priceCurrency:'EUR'}};
 assert.equal(extractVehicleListings(`<script type="application/ld+json">${JSON.stringify(item)}</script>`,url).length,0,'known unreliable structured price must not be published');
}
assert.equal(extractVehicleListings(source('sold',2013,5000,{offers:{'@type':'Offer',price:5000,priceCurrency:'GBP',availability:'https://schema.org/OutOfStock'}}).html,'https://classified.example/cars/sold').length,0);
assert.equal(matchingVehicleListings('BMW seria 5 de vânzare în Anglia 2012 2015',[{vehicleListings:extractVehicleListings(source('other',2013,4000,{name:'BMW 3 Series 330d',model:'330d'}).html,'https://classified.example/cars/other')}]).length,0);
const modelOnly=extractVehicleListings(source('model-year',2014,7000,{productionDate:undefined,vehicleModelDate:'2014'}).html,'https://classified.example/cars/model-year');
assert.equal(modelOnly[0].year,null,'Model year alone is not a manufacturing date');
assert.match(vehicleListingsReply(modelOnly,'ro'),/2014/);
// Missing fields on a confirmed individual vehicle page become candidates for
// verification rather than silent exclusions; concrete contradictions remain out.
{
 const url='https://classified.example/cars/vehicle-12345678';
 const page=extractVehicleListings('<html><h1>BMW 5 Series 520d for sale</h1><p>Contact the dealer for details</p></html>',url);
 assert.equal(page.length,1);assert.equal(page[0].price,null);
 const request='BMW seria 5 2014 diesel automatic de vânzare în UK sub £10,000';
 const candidates=matchingVehicleListings(request,[{vehicleListings:page}],{requestedCountry:'GB'});
 assert.equal(candidates.length,1);assert.deepEqual(new Set(candidates[0].verificationReasons),new Set(['price','year','fuel','transmission','location']));
 const reply=vehicleListingsReply(candidates,'ro');assert.match(reply,/Nespecificat/);assert.match(reply,/De confirmat:/);assert.doesNotMatch(reply,/NaN/);
 const manufactured=matchingVehicleListings('BMW seria 5 fabricație 2014 de vânzare',[{vehicleListings:[{...modelOnly[0],url:'https://classified.example/cars/model-year',advertisedYear:null}]}]);
 assert.equal(manufactured.length,1);assert.ok(manufactured[0].verificationReasons.includes('year'));
 assert.match(vehicleListingsReply(manufactured,'ro'),/an model 2014; fabricația neconfirmată/);
 const wrong=source('wrong-price',2014,15000);assert.equal(matchingVehicleListings('BMW seria 5 2014 de vânzare sub £10,000',[{vehicleListings:extractVehicleListings(wrong.html,wrong.url)}]).length,0,'known over-budget cars remain excluded');
}
// Registration data is useful in many European ads, but never proves manufacture.
{
 const make=value=>source('registration',2015,11000,{productionDate:undefined,vehicleModelDate:undefined,dateVehicleFirstRegistered:value,offers:{'@type':'Offer',price:11000,priceCurrency:'EUR',seller:{address:{addressCountry:'DE'}}}});
 for(const date of ['2015','2015-04','2015-04-30','04/2015']){
  const page=make(date),record=extractVehicleListings(page.html,page.url)[0];
  assert.equal(record.year,null);assert.equal(record.registrationYear,2015);
  const matches=matchingVehicleListings('BMW seria 5 2012-2017 de vânzare în Germania',[{vehicleListings:[record]}],{requestedCountry:'DE'});
  assert.equal(matches.length,1);assert.match(vehicleListingsReply(matches,'ro'),/2015/);
  assert.match(vehicleListingsReply(matches,'en'),/2015/);
  assert.equal(matchingVehicleListings('BMW seria 5 2016-2017 de vânzare',[{vehicleListings:[record]}]).length,0);
 }
 for(const date of ['2015-13-01','2015-02-30','2015-00','13/2015','01/02/2015','2015-04-01Tbad','']){
  const page=make(date),record=extractVehicleListings(page.html,page.url)[0];assert.equal(record.registrationYear,null,date);
  assert.equal(matchingVehicleListings('BMW seria 5 2012-2017 de vânzare',[{vehicleListings:[record]}]).length,1,'advert title independently supplies year: '+date);
 }
 const product=make('2015-04-01');
 product.html=product.html.replace('"@type":"Car"','"@type":"Product"');
 assert.equal(extractVehicleListings(product.html,product.url)[0].registrationYear,2015);
}
const missing=source('missing',2013,8000,{offers:{'@type':'Offer',price:8000,priceCurrency:'GBP',seller:{name:'Seller',address:{addressCountry:'GB'}}}});
assert.match(vehicleListingsReply(extractVehicleListings(missing.html,missing.url),'ro'),/Nespecificat/);
const unlocated=source('unknown',2013,8000,{offers:{'@type':'Offer',price:8000,priceCurrency:'GBP',seller:{name:'Seller'}}});
const unconfirmed=matchingVehicleListings('BMW seria 5 de vânzare în Anglia între 2012 și 2015',[{vehicleListings:extractVehicleListings(unlocated.html,unlocated.url)}]);
assert.equal(unconfirmed.length,1);assert.equal(unconfirmed[0].countryUnconfirmed,true);
assert.match(vehicleListingsReply(unconfirmed,'ro'),/locația UK nu este confirmată/,'GBP is not proof of UK location');
const foreign=source('foreign',2013,8000,{offers:{'@type':'Offer',price:8000,priceCurrency:'GBP',seller:{address:{addressCountry:'FR'}}}});
assert.equal(matchingVehicleListings('BMW seria 5 de vânzare în UK între 2012 și 2015',[{vehicleListings:extractVehicleListings(foreign.html,foreign.url)}]).length,0);
assert.equal(vehicleDiscoveryQuery('Caută BMW seria 5, fabricație 2012 și 2015, de vânzare în UK și prezintă-mi o listă pregătită pentru descărcare'),'bmw 5 Series 2012 2015 used car for sale classified advertisement UK');
const split=vehicleDiscoveryQueries('Caută BMW seria 5, fabricație 2012 și 2015, de vânzare în UK','original');
assert.equal(split.length,2);assert.match(split[0],/2012/);assert.doesNotMatch(split[0],/2015/);
assert.match(split[1],/2015/);assert.doesNotMatch(split[1],/2012/);
assert.deepEqual(vehicleDiscoveryQueries('BMW seria 5 între 2012 și 2015','original'),[vehicleDiscoveryQuery('BMW seria 5 între 2012 și 2015',{yearOverride:2012}),vehicleDiscoveryQuery('BMW seria 5 între 2012 și 2015',{yearOverride:2015})]);
const hyphen='Caută BMW seria 5, fabricație 2012-2015 vîndute în UK, și afișează-mi o listă pdf';
assert.deepEqual(vehicleDiscoveryQueries(hyphen,'original'),[vehicleDiscoveryQuery(hyphen,{yearOverride:2012}),vehicleDiscoveryQuery(hyphen,{yearOverride:2015})]);
assert.deepEqual(matchingVehicleListings(hyphen,listings).map(r=>r.year),[2012,2014,2012],'hyphenated years are inclusive range (rows indexed by price ascending)');
const exactYears=matchingVehicleListings('Caută BMW seria 5, fabricație 2012 și 2015, de vânzare în UK',listings);
assert.deepEqual(exactYears.map(r=>r.year),[2012,2012],'A list of years is not silently broadened to a range');
assert.match(vehicleEmptySearchDetails('ro','error',null,[]),/nu pot deduce că nu există/);
const explain=vehicleEmptySearchDetails('ro','success',{sourceCount:3,pagesFetched:0},[{url:'https://classified.example/search'}]);
assert.match(explain,/3 surse; 0 pagini/);assert.doesNotMatch(explain,/https:/);
assert.match(vehicleListingsReply([], 'ro'),/Nu am putut verifica/);
console.log('PASS vehicle listing evidence prototype: deterministic order, contact provenance, exclusions and honest empty result');
// Actual Worker: search results are only leads; individual page schema is the
// only accepted source for a row and the model must not fabricate details.
const {default:worker}=await import('./backend.js');
const {webcrypto}=await import('node:crypto');globalThis.crypto??=webcrypto;
let modelCalls=0,searchCalls=0,searchQueries=[];const original=globalThis.fetch;
globalThis.fetch=async (input,opts)=>{
 const url=typeof input==='string'?input:input.url;
 if(url==='https://classified.example/robots.txt')return new Response('User-agent: *\nAllow: /');
 if(url==='https://api.exa.ai/search'){searchCalls++;searchQueries.push(JSON.parse(opts.body).query);return Response.json({results:[s1,s2,s3].map(s=>({url:s.url,title:'Individual BMW vehicle for sale',highlights:['BMW 5 Series UK']}))})}
 const page=[s1,s2,s3].find(s=>s.url===url);if(page)return new Response(page.html,{headers:{'content-type':'text/html'}});
 throw Error('Unexpected external call');
};
try{
 const response=await worker.fetch(new Request('https://example.test/api/chat',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({module:'assistant',language:'ro',message:'Caută BMW seria 5 de vânzare în Anglia între 2012 și 2015 și fă un PDF.'})}),{EXA_API_KEY:'fixture',AI:{run:async()=>{modelCalls++;return {response:'Invented'}}}});
 const body=await response.json();assert.equal(response.status,200);assert.equal(body.vehicle_listing_count,3,JSON.stringify(body));
 assert.equal(modelCalls,0);assert.ok(searchCalls>=1);assert.ok(searchQueries.some(q=>q.includes('5 Series 2012 used car')));assert.ok(searchQueries.some(q=>q.includes('5 Series 2015 used car')));assert.ok(body.reply.indexOf('£6,000')>=0&&body.reply.indexOf('£6,000')<body.reply.indexOf('£9,000'),'device capture 2026-12-08: prices are £-formatted and price-ordered');
 assert.match(body.reply,/\+44 1234 567890/);assert.doesNotMatch(body.reply,/Invented/);
}finally{globalThis.fetch=original}
console.log('PASS actual Worker uses classified discovery and directly sourced individual facts');
// Actual Worker regression: an individually linked page confirms this BMW, but
// omits requested price/year/fuel/transmission/location fields. It is shown with
// explicit verification labels, not dropped or counted as fully matched.
{
 const detail='https://classified.example/cars/vehicle-12345678';let aiCalls=0,pageReads=0;const prior=globalThis.fetch;
 globalThis.fetch=async(input,opts={})=>{
  const u=typeof input==='string'?input:input.url;
  if(u==='https://api.exa.ai/search')return Response.json({results:[{url:detail,title:'BMW 5 Series 520d for sale',highlights:['BMW 5 Series individual vehicle for sale']} ]});
  if(u==='https://classified.example/robots.txt')return new Response('User-agent: *\nAllow: /');
  if(u.startsWith('https://www.pistontraders.co.uk/api/'))return Response.json({vehicles:[]});
  if(u===detail){pageReads++;return new Response('<html><h1>BMW 5 Series 520d for sale</h1><p>Contact the dealer for details</p></html>',{headers:{'content-type':'text/html'}})}
  throw Error('unexpected fetch '+u);
 };
 try{
  const response=await worker.fetch(new Request('https://example.test/api/chat',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({module:'assistant',language:'ro',message:'Caută BMW seria 5 2014 diesel automatic de vânzare în UK sub £10,000'})}),{EXA_API_KEY:'fixture',AI:{run:async()=>{aiCalls++;return {response:'Invented'}}}});
  const data=await response.json();assert.equal(response.status,200);assert.equal(data.vehicle_listing_count,1,JSON.stringify(data));
  assert.equal(data.vehicle_listing_confirmed_count,0);assert.equal(data.vehicle_listing_candidate_count,1);
  assert.equal(data.vehicle_filter_summary.needs_verification,1);
  assert.deepEqual(data.vehicle_filter_summary.reasons,{price:1,fuel:1,transmission:1,year:1,location:1});
  assert.equal(pageReads,1);assert.equal(aiCalls,0);
  assert.match(data.reply,/Nespecificat/);assert.match(data.reply,/De confirmat:/);assert.doesNotMatch(data.reply,/NaN/);
  assert.ok(data.sources.some(source=>source.url===detail));
 }finally{globalThis.fetch=prior}
}

// Search can return quickly because providers and page reads finish (or fail)
// quickly. A blocked listing must be reported, not converted into "no cars".
{
 let count=0;const old=globalThis.fetch;
 globalThis.fetch=async (input)=>{
  const url=typeof input==='string'?input:input.url;
  if(url==='https://classified.example/robots.txt')return new Response('User-agent: *\nAllow: /');
  if(url==='https://api.exa.ai/search'){count++;return Response.json({results:[{url:'https://classified.example/cars/123',title:'BMW listing',highlights:['BMW 5 Series']}]})}
  if(url==='https://classified.example/cars/123')return new Response('Rate limited',{status:429,headers:{'content-type':'text/html'}});
  throw Error('unexpected call');
 };
 try{
  const response=await worker.fetch(new Request('https://example.test/api/chat',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({module:'assistant',language:'ro',message:'Caută BMW seria 5, fabricație 2012 și 2015, de vânzare în UK și prezintă-mi o listă pregătită pentru descărcare'})}),{EXA_API_KEY:'fixture',AI:{run:async()=>{throw Error('no model needed')}}});
  const body=await response.json();
  assert.equal(body.vehicle_listing_count,0,JSON.stringify(body));
  assert.match(body.reply,/1 surse; 0 pagini/);
  // DEVICE RULE 2026-12-08: an honest empty result hands the user unverified
  // lead links (labelled NEVERIFICATE) instead of a bare refusal.
  assert.match(body.reply,/NEVERIFICATE/);
  assert.match(body.reply,/classified\.example\/cars\/123/);
  assert.doesNotMatch(body.reply,/GBP|£[0-9]/,'leads never carry price claims');
  assert.equal(count,2,'Existing two bounded searches, no retries');
 }finally{globalThis.fetch=old}
}
console.log('PASS vehicle failure path: blocked page is disclosed with unverified leads, not invented results');

// Irrelevant results are not fetched or shown; blocked robots never crawled.
{
 let badPageReads=0,robotsReads=0;const old=globalThis.fetch;
 globalThis.fetch=async input=>{
  const u=typeof input==='string'?input:input.url;
  if(u==='https://api.exa.ai/search')return Response.json({results:[
   {url:'https://classified.example/bmw-manual',title:'BMW 5 Series manual',highlights:['BMW 5 Series 2015']},
   {url:'https://classified.example/bmw-2015-5-series',title:'2015 BMW 5 Series for sale',highlights:['BMW 5 Series']}]});
  if(u==='https://classified.example/robots.txt'){robotsReads++;return new Response('User-agent: *\nDisallow: /bmw-2015-5-series')}
  badPageReads++;throw Error('Prohibited or irrelevant page was fetched');
 };
 try{
  const r=await worker.fetch(new Request('https://example.test/api/chat',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({module:'assistant',language:'ro',message:'Caută BMW seria 5, fabricație 2012 și 2015, de vânzare în UK și prezintă-mi o listă pregătită pentru descărcare'})}),{EXA_API_KEY:'fixture',AI:{run:async()=>{throw Error('no model needed')}}});
  const body=await r.json();assert.equal(body.vehicle_listing_count,0,JSON.stringify(body));assert.equal(robotsReads,1);assert.equal(badPageReads,0);
  assert.doesNotMatch(body.reply,/https:/,'robots-disallowed and irrelevant pages are not even leads');
 }finally{globalThis.fetch=old}
}
console.log('PASS Worker does not read disallowed/irrelevant vehicle pages and does not surface manuals');

// Two distinct years use the same two calls as before but one query per year.
// Only directly fetched per-page structured records may populate the table.
{
 const old=globalThis.fetch,queries=[];
 const a=source('one-2012',2012,4000);
 const b=source('one-2015',2015,7000,{productionDate:undefined,vehicleModelDate:'2015'});
 globalThis.fetch=async (input,opts)=>{
  const u=typeof input==='string'?input:input.url;
  if(u==='https://api.exa.ai/search'){
   const q=JSON.parse(opts.body).query;queries.push(q);
   const item=q.includes('2012')?a:b;
   return Response.json({results:[{url:item.url,title:`BMW 5 Series ${q.includes('2012')?'2012':'2015'} used car for sale`,highlights:['BMW 5 Series UK']} ]});
  }
  if(u==='https://classified.example/robots.txt')return new Response('User-agent: *\nAllow: /');
  const item=[a,b].find(x=>x.url===u);
  if(item)return new Response(item.html,{headers:{'content-type':'text/html'}});
  throw Error('Unexpected network request '+u);
 };
 try{
  const r=await worker.fetch(new Request('https://example.test/api/chat',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({module:'assistant',language:'ro',message:'Caută BMW seria 5, fabricație 2012 și 2015, de vânzare în UK și prezintă-mi o listă pregătită pentru descărcare'})}),{EXA_API_KEY:'fixture',AI:{run:async()=>{throw Error('no model needed')}}});
  const data=await r.json();assert.equal(data.vehicle_listing_count,2,JSON.stringify(data));
  assert.equal(queries.length,2);assert.ok(queries.some(q=>q.includes('2012')&&!q.includes('2015')));
  assert.ok(queries.some(q=>q.includes('2015')&&!q.includes('2012')));
  assert.match(data.reply,/£4,000/);assert.match(data.reply,/£7,000/);
  assert.ok(data.reply.includes(a.url)&&data.reply.includes(b.url));
 }finally{globalThis.fetch=old}
}
console.log('PASS exact two-year Worker search: two bounded discovery calls, source-page rows and model-year caveat');

// Exact phone wording must never bypass the deterministic evidence gate.
{
 let ai=0,searches=0;const old=globalThis.fetch;
 globalThis.fetch=async input=>{const url=typeof input==='string'?input:input.url;
  if(url==='https://api.exa.ai/search'){searches++;return Response.json({results:[]})}
  throw Error('unexpected external request '+url);
 };
 try{
  const r=await worker.fetch(new Request('https://example.test/api/chat',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({module:'assistant',language:'ro',message:hyphen})}),{EXA_API_KEY:'fixture',AI:{run:async()=>{ai++;return {response:'Approximate invented price'}}}});
  const body=await r.json();assert.equal(body.vehicle_listing_count,0,JSON.stringify(body));
  assert.match(body.reply,/Nu am putut verifica/);assert.equal(ai,0);assert.equal(searches,2);
 }finally{globalThis.fetch=old}
}
console.log('PASS exact reported vîndute wording: evidence gate, no generative approximation');

// Search engines often return category pages. Follow at most one same-origin
// link level and require fresh individual structured evidence, never snippets.
{
 const category='https://classified.example/used-cars/bmw/5-series';
 const child='https://classified.example/used-cars/bmw/5-series/2014-bmw-5-series-520d-abc';
 const blocked='https://classified.example/used-cars/bmw/5-series/2015-bmw-5-series-520d-blocked';
 const unrelated='https://elsewhere.example/2014-bmw-5-series-520d';
 const html=`<a href="${child}">BMW</a><a href="${child}">again</a><a href="${blocked}">blocked</a><a href="${unrelated}">external</a><a href="/used-cars/bmw/5-series/2018-bmw-5-series-520d-xyz">outside range</a><a href="/used-cars/bmw/5-series/2014-bmw-5-series-manual">manual</a>`;
 const request='Caută BMW seria 5, 2012-2015 vîndute în UK, și afiseaza-mi o lista pdf';
 const links=vehicleDetailLinks(html,category,request);
 assert.deepEqual(links.map(x=>x.url),[child,blocked]);
 const old=globalThis.fetch;let reads=0,searches=0;
 const record={'@type':'Vehicle',url:child,name:'2014 BMW 5 Series 520d',vehicleModelDate:'2014',offers:{'@type':'Offer',url:child,price:7995,priceCurrency:'GBP',seller:{name:'Example Cars',address:{addressCountry:'GB'}}}};
 globalThis.fetch=async(input)=>{
  const u=typeof input==='string'?input:input.url;
  if(u==='https://api.exa.ai/search'){searches++;return Response.json({results:[{url:category,title:'BMW 5 Series cars for sale',highlights:['BMW 5 Series']} ]})}
  if(u==='https://classified.example/robots.txt')return new Response('User-agent: *\nDisallow: /used-cars/bmw/5-series/2015-bmw-5-series-520d-blocked');
  if(u===category)return new Response(html,{headers:{'content-type':'text/html'}});
  if(u===child){reads++;return new Response(`<script type="application/ld+json">${JSON.stringify(record)}</script>`,{headers:{'content-type':'text/html'}})}
  throw Error('Must not crawl disallowed, cross-origin, out-of-range or manual page: '+u);
 };
 try{
  const response=await worker.fetch(new Request('https://example.test/api/chat',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({module:'assistant',language:'ro',message:request,vehicle_diagnostic:true})}),{EXA_API_KEY:'fixture',AI:{run:async()=>{throw Error('no model')}}});
  const data=await response.json();assert.equal(data.vehicle_listing_count,1,JSON.stringify(data));
  assert.equal(searches,2);assert.equal(reads,1);assert.equal(data.web_search_diagnostics.vehicleDetailAttempted,1);assert.ok(data.vehicle_diagnostic.some(x=>x.host==='classified.example'&&x.candidates===2));
  assert.match(data.reply,/£7,995/);assert.match(data.reply,/2014/);assert.match(data.reply,/Example Cars/);
  assert.ok(data.reply.includes(child));assert.ok(!data.reply.includes(blocked));
 }finally{globalThis.fetch=old}
}
console.log('PASS one-hop vehicle discovery: distinct source-backed detail page, inclusive range and robots');

// When other providers are unavailable the existing single Tavily request
// uses the targeted English vehicle query; no extra provider call is made.
{
 const old=globalThis.fetch,queries=[];
 globalThis.fetch=async(input,opts)=>{
  const u=typeof input==='string'?input:input.url;
  if(u==='https://api.tavily.com/search'){queries.push(JSON.parse(opts.body).query);return Response.json({results:[]})}
  throw Error('Unexpected call '+u);
 };
 try{
  const response=await worker.fetch(new Request('https://example.test/api/chat',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({module:'assistant',language:'ro',message:hyphen})}),{TAVILY_API_KEY:'fixture',AI:{run:async()=>{throw Error('no model')}}});
  const data=await response.json();assert.equal(data.vehicle_listing_count,0);
  assert.ok(queries.length>=1&&queries[0]===vehicleTavilyQuery(hyphen),'the targeted market-language query runs first; amplified depth queries may add more');
  assert.match(queries[0],/bmw 5 Series 2012 2015 used car for sale classified advertisement.*UK/i);
 }finally{globalThis.fetch=old}
}
console.log('PASS Tavily-only search uses one targeted market-language query');

// Numeric URL cards with year in their own anchor, and a JSON-LD Product
// describing an individual used vehicle rather than a Vehicle schema.
{
 const category='https://classified.example/buy/cars/bmw-5-series';
 const child='https://classified.example/buy/listing/12345678';
 const card='<a href="/buy/listing/12345678"><div>£4,195 BMW 5 Series 520d</div><span>2013</span></a>';
 const request='BMW seria 5 fabricație 2012-2015, de vânzare în UK, livrează o listă pdf';
 assert.equal(vehicleDetailLinks(card,category,request)[0]?.url,child);
 assert.equal(vehicleDetailLinks('<a href="/buy/listing/12345678">BMW 5 Series 2013 Sold</a>',category,request).length,0);
 const obj={'@type':'Product',name:'Used 2013 BMW 5 SERIES for sale',brand:{name:'BMW'},offers:{'@type':'Offer',url:child,price:4195,priceCurrency:'GBP',seller:{name:'Example seller'}}};
 const html=`<script type="application/ld+json">${JSON.stringify(obj)}</script>`;
 const rows=extractVehicleListings(html,child);assert.equal(rows.length,1);assert.equal(rows[0].year,null);assert.equal(rows[0].advertisedYear,2013);
 const matches=matchingVehicleListings(request,[{vehicleListings:rows}]);assert.equal(matches.length,1);
 const generic=matchingVehicleListings('BMW seria 5 2012-2015 de vânzare în UK',[{vehicleListings:rows}]);
 assert.equal(generic.length,1);assert.match(vehicleListingsReply(generic,'ro'),/2013/);
 assert.match(vehicleListingsReply(generic,'ro'),/Example seller/);
 const catRows=extractVehicleListings(html,'https://classified.example/buy/cars/bmw-5-series');
 assert.equal(catRows.length,1,'DEVICE RULE 2026-12-08: category-page schema describing an individual advert is kept');
 assert.equal(catRows[0].url,child,'the row links the individual advert; the category page never becomes the source link');
 const book={...obj,name:'BMW 5 Series 2013 workshop manual'};
 assert.equal(extractVehicleListings(`<script type="application/ld+json">${JSON.stringify(book)}</script>`,child).length,0);
}
console.log('PASS numeric listing cards and individual Product offers; advertised year remains unconfirmed');

// Seller phone/locality must be in the individual seller section, bound to
// the schema seller, never taken from the site footer or a mismatched seller.
{
 const url='https://www.pistonheads.com/buy/listing/12345678';
 const obj={'@type':'Product',name:'Used 2013 BMW 5 SERIES for sale',brand:{name:'BMW'},offers:{'@type':'Offer',url,price:4195,priceCurrency:'GBP',seller:{name:'Example Cars'}}};
 const section='<section class="VehicleDetailsPage_sellerDetails__abc"><h2>About the seller</h2><h3>Example Cars</h3><ul><li><svg data-icon="location-dot"></svg><span>Leeds, United Kingdom</span></li><li><a href="tel:01925937546">call</a></li></ul></section>';
 const schema=`<script type="application/ld+json">${JSON.stringify(obj)}</script>`;
 const got=extractVehicleListings(schema+section+'<footer><a href="tel:99999999999">footer</a></footer>',url)[0];
 assert.equal(got.phone,'01925937546');assert.equal(got.address,'Leeds, United Kingdom');assert.equal(got.country,'GB');
 const mismatch=extractVehicleListings(schema+section.replace('Example Cars','Other Seller'),url)[0];assert.equal(mismatch.phone,'');assert.equal(mismatch.address,'');
 const multi=extractVehicleListings(schema+section.replace('</section>','<a href="tel:01234567890">other</a></section>'),url)[0];assert.equal(multi.phone,'');
}
console.log('PASS seller section contact is tied to the individual seller and excludes ambiguous numbers');

// Individual PistonHeads spec overview, not a card, generic footer or snippets.
{
 const url='https://www.pistonheads.com/buy/listing/12345678';
 const obj={'@type':'Product',name:'Used 2013 BMW 5 SERIES for sale',brand:{name:'BMW'},offers:{'@type':'Offer',url,price:4195,priceCurrency:'GBP'}};
 const schema=`<script type="application/ld+json">${JSON.stringify(obj)}</script>`;
 const overview='<dl class="SpecOverview_root__abc"><div><dt>Mileage</dt><dd>123,000<!-- --> <abbr title="Miles">mi</abbr></dd></div><div><dt>Fuel</dt><dd>Diesel</dd></div><div><dt>Gearbox</dt><dd>Auto</dd></div></dl>';
 const row=extractVehicleListings(schema+overview,url)[0];
 assert.equal(row.mileage,'123,000 mi');assert.equal(row.fuel,'Diesel');assert.equal(row.transmission,'Auto');
 assert.equal(matchingVehicleListings('BMW seria 5 2013 diesel automatic', [{vehicleListings:[row]}]).length,1);
 const duplicate=extractVehicleListings(schema+overview.replace('</dl>','<dt>Fuel</dt><dd>Petrol</dd></dl>'),url)[0];assert.equal(duplicate.fuel,'');
 const unrelated=extractVehicleListings(schema+overview.replace('SpecOverview_root__abc','other'),url)[0];assert.equal(unrelated.mileage,'');
}
console.log('PASS visible individual vehicle specifications with duplicate and provenance guards');

// Three duplicate labels are just as ambiguous as two.
{const page=`<script type="application/ld+json">${JSON.stringify({'@type':'Product',name:'Used 2013 BMW 520 for sale',brand:{name:'BMW'},url:'https://www.pistonheads.com/buy/listing/99',offers:{'@type':'Offer',price:4000,priceCurrency:'GBP'}})}</script><dl class="SpecOverview_root__a"><dt>Fuel</dt><dd>Diesel</dd><dt>Fuel</dt><dd>Petrol</dd><dt>Fuel</dt><dd>Diesel</dd></dl>`;assert.equal(extractVehicleListings(page,'https://www.pistonheads.com/buy/listing/99')[0].fuel,'');}

// Caption is read only from this publisher's matched individual page.
{const url='https://www.pistonheads.com/buy/listing/999';const obj={'@type':'Product',name:'Used 2013 BMW 520 for sale',brand:{name:'BMW'},url,offers:{'@type':'Offer',price:4000,priceCurrency:'GBP'}};const html=`<script type="application/ld+json">${JSON.stringify(obj)}</script><div class="VehicleDetailsPage_headingsAndPriceWrapper__a"><h2 class="VehicleDetailsPage_headlineCaption__x">BMW 5 Series 2.0 520d SE Saloon</h2><div>£4000</div></div>`;assert.equal(extractVehicleListings(html,url)[0].title,'2013 BMW 5 Series 2.0 520d SE Saloon');assert.equal(extractVehicleListings(html.replace('BMW 5 Series 2.0','Audi 5 Series 2.0'),url)[0].title,obj.name);}

{
 const q='Caută BMW seria 5, fabricație 2012-2017, de vânzare în UK, prezintă-le într-un tabel pdf';
 assert.equal(vehicleTavilyQuery(q),'bmw 5 Series 2012 2017 used car for sale classified advertisement UK');
 const all=[2012,2013,2014,2015,2016,2017].map(y=>source('range'+y,y,10000));
 assert.deepEqual(matchingVehicleListings(q,all.map(x=>({vehicleListings:extractVehicleListings(x.html,x.url)}))).map(x=>x.year),[2012,2013,2014,2015,2016,2017]);
 const discrete='BMW seria 5 de vânzare în UK 2012 și 2017';
 assert.match(vehicleTavilyQuery(discrete),/2012 2017/);
}
console.log('PASS exact user range: restored v198 discovery, inclusive matching and discrete-year preservation');

// Explicit manufacture requires an actual production date, never another year.
{
 const variants=['fabricație','fabricat','manufactured','year of manufacture','manufacturing year','production year','Baujahr','année de fabrication','anno di costruzione','año de fabricación'];
 const sample=[{vehicleListings:[{url:'https://dealer.example/a',title:'BMW 5 Series',brand:'BMW',year:2014,price:1,currency:'GBP'},{url:'https://dealer.example/b',title:'BMW 5 Series',brand:'BMW',year:null,modelYear:2014,advertisedYear:2014,registrationYear:2014,price:2,currency:'GBP'}]}];
 for(const term of variants){const rows=matchingVehicleListings(`BMW seria 5 ${term} 2012-2017 UK`,sample);assert.deepEqual(rows.map(r=>r.url),['https://dealer.example/a','https://dealer.example/b'],term)}
 assert.equal(matchingVehicleListings('BMW seria 5 2012-2017 UK',sample).length,2);
}
console.log('PASS explicit manufacture never uses registration, model or advertised year');

for(const v of ['2014bad','2014-13-01','2014-02-30','01/2014']){const p=source('bad-prod',2014,1000,{productionDate:v});assert.equal(extractVehicleListings(p.html,p.url)[0].year,null,v)}

// ── Device capture 2026-12-08: detail-link discovery and advert fallback ──
{
 const {vehicleDetailLinks,extractVehicleListings}=await import('./vehicle_listing_evidence.mjs');
 const advertHtml='<html><head><title>2019 Ford Focus 1.5 TDCi ST-Line 5dr | AutoTrader</title></head><body><h1>2019 Ford Focus 1.5 TDCi ST-Line 5dr</h1><div class="price">£9,995</div><p>45,000 miles · Diesel · Manual</p></body></html>';
 const r=extractVehicleListings(advertHtml,'https://www.autotrader.co.uk/car/12345678');
 assert.equal(r.length,1,'detail page without JSON-LD still yields its advert');
 assert.equal(r[0].price,9995,'fallback reads the main price');
 assert.equal(r[0].currency,'GBP','fallback reads GBP');
 assert.equal(r[0].advertisedYear,2019,'fallback keeps the advertised year');
 assert.equal(r[0].url,'https://www.autotrader.co.uk/car/12345678','row is sourced to the advert URL');
 assert.equal(extractVehicleListings(advertHtml,'https://www.autotrader.co.uk/car-search?make=ford').length,0,'search URLs never become advert rows');
 const listHtml='<html><body><a href="/car/1111111"><h3>2019 Ford Focus 1.5 TDCi</h3></a><a href="/car/2222222"><h3>2018 Vauxhall Corsa 1.4</h3></a><a href="/car/3333333"><h3>2021 BMW 3 Series</h3></a></body></html>';
 const links=vehicleDetailLinks(listHtml,'https://www.autotrader.co.uk/car-search?make=any','Tabel cu mașini de vânzare în UK, fabricate între anii 2018 și 2020');
 assert.deepEqual(links.map(l=>l.url.split('/').pop()),['1111111','2222222'],'no-brand year-range query discovers the right advert links');
 assert.equal(vehicleDetailLinks(listHtml,'https://www.autotrader.co.uk/car-search?make=any','Tabel cu mașini de vânzare în UK').length,3,'unfiltered query discovers every advert link');
}

// Device capture 2026-12-08 (morning): category/search pages are never adverts
assert.equal(extractVehicleListings('<html><title>cars for sale under £4,000</title><body><h1>cars for sale under £4,000</h1><div>£4,000</div></body></html>','https://www.autotrader.co.uk/car/9999999').length,0,'category pages never yield advert rows');
assert.equal(vehicleDetailLinks('<a href="/cars-for-sale-under-4000">x</a><a href="/car/1234567"><h3>2019 Ford Focus</h3></a>','https://www.autotrader.co.uk/x','Tabel cu mașini în UK').filter(l=>l.url.endsWith('/car/1234567')).length,1,'category links are skipped, advert links kept');
console.log('PASS category-page guard (device capture morning)');

// DEVICE CAPTURE 2026-12-08 (fix round 2): 'Tabel cu masini de vanzare in UK
// sub 4000 de lire sterline' returned a bare refusal. Listing cards on a
// category page are individual adverts (own URL + publisher-visible price);
// price bounds stay hard filters; promo tails like /used-cars/under-4000 are
// never advert URLs; an honest empty result carries NEVERIFICATE lead links.
{
 const category='https://classified.example/used-cars/under-4000';
 const html=`<h1>Used cars for sale under \u00a34,000</h1>
  <a href="https://classified.example/itm/1111111111"><h3>2012 Ford Focus 1.6 Zetec</h3><p>\u00a33,450 \u00b7 89,000 miles \u00b7 diesel \u00b7 manual</p></a>
  <a href="https://classified.example/itm/2222222222"><h3>2013 Vauxhall Corsa 1.2</h3><p>\u00a34,500 \u00b7 61,000 miles \u00b7 petrol</p></a>
  <a href="https://classified.example/itm/3333333333">Used cars for sale under \u00a34,000</a>
  <a href="/used-cars/under-4000">cheap used cars under 4000 offers page</a>`;
 const rows=extractVehicleListings(html,category);
 assert.equal(rows.length,2,'each priced card with its own advert URL becomes a row; promo cards never do');
 assert.equal(rows[0].url,'https://classified.example/itm/1111111111');
 assert.equal(rows[0].title,'2012 Ford Focus 1.6 Zetec','card title is cut at its price; no redundant tail');
 assert.equal(rows[0].advertisedYear,2012);
 assert.equal(rows[0].mileage,'89,000 miles');
 assert.ok(rows.every(r=>r.url!==category),'the category page never becomes a row source');
 const matches=matchingVehicleListings('Tabel cu ma\u0219ini de v\u00e2nzare \u00een UK sub 4000 de lire sterline',[{vehicleListings:rows}]);
 assert.deepEqual(matches.map(r=>r.price),[3450],'price cap is a hard filter; \u00a34,500 is out');
 const reply=vehicleListingsReply(matches,'ro');
 assert.match(reply,/\u00a33,450/);
 assert.doesNotMatch(reply,/\u00a34,500/);
 assert.match(reply,/\[classified\.example\]\(https:\/\/classified\.example\/itm\/1111111111\)/,'the Anunt cell is an active markdown link');
 // A category page with a page-level offer is still never one advert row.
 const promo='<html><h1>Used cars for sale under \u00a34,000</h1><p>Browse 200 cars. \u00a34,000</p></html>';
 assert.equal(extractVehicleListings(promo,'https://classified.example/used-cars/under-4000').length,0,'4-digit promo tail is not an advert URL');
 // Honest empty result = unverified lead links, never price claims.
 const empty=vehicleEmptySearchDetails('ro','success',{sourceCount:32,pagesFetched:15},
   [{url:'https://classified.example/used-cars',title:'Used cars for sale in Essex',snippets:[],pageFetchStatus:'fetched'},
    {url:'https://classified.example/cars/123',title:'2012 BMW 5 Series 520d',snippets:[],pageFetchStatus:'not_fetched'},
    {url:'https://classified.example/blocked-x',title:'2012 BMW 5 Series 520d cheap',snippets:[],pageFetchStatus:'robots_denied_or_unavailable'},
    {url:'https://classified.example/search',title:'',snippets:[]}],
   'Tabel cu ma\u0219ini de v\u00e2nzare \u00een UK sub 4000 de lire sterline');
 assert.match(empty,/32 surse; 15 pagini/);
 assert.match(empty,/NEVERIFICATE/);
 assert.match(empty,/classified\.example\/cars\/123/);
 assert.doesNotMatch(empty,/blocked-x/,'robots-denied pages are not leads');
 assert.doesNotMatch(empty,/GBP|\u00a3[0-9]/,'leads never carry price claims');
}
console.log('PASS device capture 2026-12-08: card rows with own links, hard price cap, honest unverified leads');
