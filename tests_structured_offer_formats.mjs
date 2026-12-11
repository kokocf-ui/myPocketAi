import assert from 'node:assert/strict';
import {extractPropertyOffers,propertyAssessment,propertyCandidateReply} from './property_listing_evidence.mjs';
import {extractSourcedCommerceOffers} from './sourced_commerce_listings.mjs';
const url='https://agency.example/property/example-house-123456';
const html=`<main itemscope itemtype="https://schema.org/RealEstateListing" itemid="${url}"><h1 itemprop="name">House for sale West Thurrock</h1><div itemprop="itemOffered" itemscope itemtype="https://schema.org/House"><meta itemprop="numberOfBedrooms" content="3"><span itemprop="address">Example Road, West Thurrock</span></div><div itemprop="offers" itemscope itemtype="https://schema.org/Offer"><link itemprop="url" href="${url}"><meta itemprop="price" content="300000"><meta itemprop="priceCurrency" content="GBP"><meta itemprop="businessFunction" content="Sell"></div></main>`;
const offers=extractPropertyOffers(html,url);assert.equal(offers.length,1);assert.equal(offers[0].bedrooms,3);assert.equal(offers[0].evidenceFormat,'html-microdata');
const rdfa=`<main vocab="https://schema.org/" typeof="Product" about="https://shop.example/product/123"><h1 property="name">Example drill</h1><div property="offers" typeof="Offer"><meta property="price" content="120"><meta property="priceCurrency" content="EUR"></div></main>`;
assert.equal(extractSourcedCommerceOffers(rdfa,'https://shop.example/product/123')[0].price,120);
const og=`<html><head><meta property="og:type" content="product"><meta property="og:url" content="https://shop.example/product/123"><meta property="og:title" content="Example drill"><meta property="product:price:amount" content="120"><meta property="product:price:currency" content="EUR"></head></html>`;
assert.equal(extractSourcedCommerceOffers(og.replace('</head>','<meta property=constructor content=ignored></head>'),'https://shop.example/product/123')[0].evidenceFormat,'opengraph-product');
assert.equal(extractSourcedCommerceOffers(og.replace('</head>','<meta property="product:availability" content="out of stock"></head>'),'https://shop.example/product/123').length,0);
assert.equal(extractSourcedCommerceOffers(og,'https://shop.example/product/999').length,0);
const related=html.replace(url,'https://agency.example/property/other-house-999999');assert.equal(extractPropertyOffers(related,url).length,0,'never inherit page URL for another entity');
const conflict=html+`<script type="application/ld+json">${JSON.stringify({'@type':'RealEstateListing',url,name:'House for sale',itemOffered:{'@type':'House'},offers:{price:400000,priceCurrency:'GBP',businessFunction:'Sell'}})}</script>`;
assert.equal(extractPropertyOffers(conflict,url).length,0,'conflicting encodings rejected, not first-wins');
const base=offers[0],src=row=>({url,pageFetchStatus:'fetched',propertyOffers:[row]});
const request='Case de vânzare cu 2-3 camere în West Thurrock';
assert.equal(propertyAssessment(request,[src(base)]).matched.length,1);
const absent=propertyAssessment(request,[src({...base,bedrooms:null})]);assert.equal(absent.uncertain.length,1);assert.equal(absent.rejected.length,0);assert.match(propertyCandidateReply(absent.uncertain),/NU potriviri confirmate/);
assert.equal(propertyAssessment(request,[src({...base,bedrooms:4})]).rejected.length,1);
assert.equal(propertyCandidateReply(propertyAssessment(request,[src({...base,address:'Oxford',locality:''})]).uncertain),'','do not suggest off-area pages');
const rent={...base,mode:'rent',price:300,period:'week'};
assert.equal(propertyAssessment('Case de închiriat în West Thurrock sub £1300 pe lună',[src(rent)]).matched.length,1,'52/12 conversion, not arbitrary4 weeks');
assert.equal(propertyAssessment('Case de închiriat în West Thurrock sub £1299 pe lună',[src(rent)]).rejected.length,1);
console.log('PASS shared JSON-LD/microdata/RDFa/OpenGraph ingress, scoped URL identity, encoding conflicts, unknown vs mismatch filters, monthly/weekly equivalence');

const {extractVehicleListings}=await import('./vehicle_listing_evidence.mjs');
const carUrl='https://dealer.example/car-details/12345678';
const car=`<article itemscope itemtype="https://schema.org/Car" itemid="${carUrl}"><h1 itemprop="name">2018 BMW 320d for sale</h1><meta itemprop="brand" content="BMW"><div itemprop="offers" itemscope itemtype="https://schema.org/Offer"><meta itemprop="price" content="12000"><meta itemprop="priceCurrency" content="GBP"></div></article>`;
assert.equal(extractVehicleListings(car,carUrl)[0].price,12000);
// An inactive encoding must override an apparently active alternative.
assert.equal(extractPropertyOffers(html+`<script type=application/ld+json>${JSON.stringify({'@type':'RealEstateListing',url,name:'House for sale',offers:{price:300000,priceCurrency:'GBP',availability:'SoldOut'}})}</script>`,url).length,0);
console.log('PASS shared vehicle microdata and inactive-encoding veto');
const {default:worker}=await import('./backend.js');
const previous=globalThis.fetch;
let page=html;
globalThis.fetch=async input=>{
 const u=typeof input==='string'?input:input.url;
 if(u==='https://api.exa.ai/search')return Response.json({results:[{url,title:'House West Thurrock for sale',highlights:['House West Thurrock']} ]});
 if(u==='https://agency.example/robots.txt')return new Response('User-agent: *\nAllow: /');
 if(u===url)return new Response(page,{headers:{'content-type':'text/html'}});
 throw Error('unexpected '+u);
};
try{
 for(const scenario of ['matched','unknown','mismatch']){
  page=scenario==='unknown'?html.replace('<meta itemprop="numberOfBedrooms" content="3">',''):scenario==='mismatch'?html.replace('content="3"','content="4"'):html;
  const response=await worker.fetch(new Request('https://app.example/api/chat',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({module:'assistant',language:'ro',message:request})}),{EXA_API_KEY:'test',AI:{run:async()=>{throw Error('No invented listings')}}});
  const d=await response.json();
  assert.equal(d.commerce_listing_count,scenario==='matched'?1:0,JSON.stringify(d));
  assert.equal(d.commerce_listing_candidate_count,scenario==='unknown'?1:0,JSON.stringify(d));
  // 2026-12-11: a real advert the page does not fully describe is shown with
  // the exact missing fact, and an advert the page contradicts is shown with
  // its reason instead of being deleted from the answer.
  if(scenario==='unknown'){assert.match(d.reply,/De confirmat/);assert.match(d.reply,/numărul de camere/);assert.equal(d.sources[0].url,url);assert.equal(d.commerce_filter_summary.needs_verification,1)}
  if(scenario==='mismatch'){assert.equal(d.commerce_filter_summary.rejected,1);assert.match(d.reply,/Nu corespund cerinței/);assert.match(d.reply,/numărul de camere/);assert.equal(d.sources[0].url,url)}
 }
}finally{globalThis.fetch=previous}
console.log('PASS actual Worker: confirmed matches, missing-room candidates and explicit mismatches remain separate in response and counts');
