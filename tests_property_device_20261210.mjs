import assert from 'node:assert/strict';
import {propertyRequest,extractPropertyOffers,propertyRows,propertyReply,propertySearchQueries} from './property_listing_evidence.mjs';
import worker from './backend.js';
const request=mode=>`Caut case de ${mode==='rent'?'închiriat':'vânzare'} cu 2–3 camere în West Thurrock`;
const url=n=>`https://agency.example/properties/${100000+n}`;
const listing=(n,{kind='House',beds=2,area='West Thurrock',mode='rent',price=1500}={})=>({'@type':'RealEstateListing',url:url(n),name:`${beds} bedroom ${kind.toLowerCase()} ${mode==='rent'?'to rent':'for sale'}`,itemOffered:{'@type':kind,numberOfBedrooms:beds,address:{streetAddress:`${n} Test Road`,addressLocality:area,addressCountry:'GB'}},offers:{'@type':'Offer',url:url(n),price,priceCurrency:'GBP',businessFunction:mode==='rent'?'LeaseOut':'Sell',priceSpecification:{unitText:mode==='rent'?'month':''},seller:{name:`Agency ${n}`}}});
const html=p=>`<h1>${p.name}</h1><script type="application/ld+json">${JSON.stringify(p)}</script>`;
for(const mode of ['rent','sale']){
 const msg=request(mode),q=propertyRequest(msg);
 assert.equal(q.kind,'house');assert.equal(q.bedrooms,null);assert.equal(q.bedroomsMin,2);assert.equal(q.bedroomsMax,3);assert.equal(q.location,'west thurrock');
 const good=listing(1,{mode}),three=listing(2,{mode,beds:3,price:1400});
 const pages=[good,three,listing(3,{mode,kind:'Apartment'}),listing(4,{mode,area:'Grays'}),listing(5,{mode,beds:4}),listing(6,{mode:mode==='rent'?'sale':'rent'})];
 const sources=pages.map(p=>({url:p.url,pageFetchStatus:'fetched',propertyOffers:extractPropertyOffers(html(p),p.url)}));
 const rows=propertyRows(msg,sources);
 assert.deepEqual(rows.map(r=>r.url),[url(2),url(1)],'only matching houses, sorted by price');
 // 2026-12-11 display rework: three readable columns, no "Tip:/Adresă:" label
  // prefixes, the address folded into the property cell, explicit units.
  const reply=propertyReply(rows,'ro',msg);
  assert.match(reply,/\| Proprietate \| Preț \| Sursă \|/);
  assert.doesNotMatch(reply,/Adresă:|Tip:/,'no label prefixes inside table cells');
  assert.match(reply,/casă · 3 dormitoare · West Thurrock/);
  assert.match(reply,/GBP 1\.400(?:\/lună)?/,'price keeps its currency and, when the page states it, the period');
  assert.match(reply,/\]\(https:\/\/agency\.example/,'the link opens the advert itself');
 assert.doesNotMatch(reply,/Agency [3-6]/);
 for(const status of ['Let agreed','Sold STC','Withdrawn','Property not found','Listing removed'])assert.equal(extractPropertyOffers(`<div class="property-status">${status}</div>`+html(good),good.url).length,0,status);
 const expired=structuredClone(good);expired.offers.validThrough='2020-01-01';assert.equal(extractPropertyOffers(html(expired),expired.url).length,0);
 assert.equal(propertyRows(msg,[{...sources[0],pageFetchStatus:'not_fetched'}]).length,0);
 assert.equal(propertyRows(msg,[{...sources[0],url:url(999)}]).length,0,'never reassociate evidence to a different URL');
 const empty=propertyReply([],'ro',msg);assert.match(empty,/Căutare aplicată/);assert.doesNotMatch(empty,/https?:|\]\(/);
 // Real Worker: no allow-list exists any more, and a search provider returning
 // mixed snippets still cannot leak raw URLs or claim a listing when every
 // page is inaccessible.
 const prior=globalThis.fetch;
 globalThis.fetch=async input=>{const u=typeof input==='string'?input:input.url;
  if(u==='https://api.exa.ai/search')return Response.json({results:pages.map(p=>({url:p.url,title:p.name,highlights:['West Thurrock property']}))});
  if(u==='https://agency.example/robots.txt')return new Response('User-agent: *\nAllow: /');
  return new Response('Advert removed',{status:404});
 };
 try{
  const response=await worker.fetch(new Request('https://app.example/api/chat',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({module:'assistant',language:'ro',message:msg})}),{EXA_API_KEY:'test',AI:{run:async()=>{throw Error('Must not generate property offers')}}});
  const data=await response.json();assert.equal(data.commerce_listing_count,0,JSON.stringify(data));assert.deepEqual(data.sources,[]);assert.equal(data.commerce_listing_evidence,'no_verified_matches');assert.match(data.reply,/West Thurrock|west thurrock/);assert.doesNotMatch(data.reply,/agency.example|Pagini găsite/);
 }finally{globalThis.fetch=prior}
}
console.log('PASS device regression: sale + rent, 2–3 houses West Thurrock, row identity, withdrawn/expired/inaccessible exclusion, labelled mobile table, no link dump');
