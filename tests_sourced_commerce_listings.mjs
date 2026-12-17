import assert from 'node:assert/strict';
import {isSourcedCommerceRequest,extractSourcedCommerceOffers,sourcedCommerceRows,sourcedCommerceReply} from './sourced_commerce_listings.mjs';
import worker from './backend.js';
import {webcrypto} from 'node:crypto';globalThis.crypto??=webcrypto;
const q='Caută bicicletă electrică de vânzare în UK și afișează o listă PDF cu vânzător și contact';
assert.ok(isSourcedCommerceRequest(q));assert.ok(isSourcedCommerceRequest('Find an electric bike for sale in the UK and create a list'));
assert.equal(isSourcedCommerceRequest('Explică cum funcționează o bicicletă'),false);
const url='https://shop.example/bike/123';
const item={'@type':'Product',name:'Bicicletă electrică model test',url,offers:{'@type':'Offer',url,price:'600',priceCurrency:'GBP',availability:'https://schema.org/InStock',seller:{'@type':'Organization',name:'Cycle seller',telephone:'+44 123456',email:'shop@example.test',address:{streetAddress:'12 Test Road',addressLocality:'Leeds',addressCountry:'GB'}}}};
const html=x=>`<html><script type="application/ld+json">${JSON.stringify(x)}</script></html>`;
let rows=extractSourcedCommerceOffers(html(item),url);assert.equal(rows.length,1);
assert.equal(rows[0].seller,'Cycle seller');assert.equal(rows[0].phone,'+44 123456');assert.match(rows[0].address,/Leeds/);
assert.equal(extractSourcedCommerceOffers(html(item),'https://shop.example/search').length,0);
const sold=structuredClone(item);sold.offers.availability='https://schema.org/OutOfStock';assert.equal(extractSourcedCommerceOffers(html(sold),url).length,0);
const aggregate=structuredClone(item);aggregate.offers['@type']='AggregateOffer';assert.equal(extractSourcedCommerceOffers(html(aggregate),url).length,0);
const noContact=structuredClone(item);noContact.offers.seller={name:'Seller only'};
assert.match(sourcedCommerceReply(extractSourcedCommerceOffers(html(noContact),url),'ro'),/Nespecificat/);
assert.equal(sourcedCommerceRows(q,[{commerceOffers:rows}]).length,1);
assert.equal(sourcedCommerceRows('Caută bicicletă electrică în Germania sub €1000',[{commerceOffers:[{...rows[0],currency:'EUR'}]}]).length,1,'a country after the product is not part of its title');
assert.equal(sourcedCommerceRows('Caută trotinetă electrică în Germania sub €1000',[{commerceOffers:[{...rows[0],currency:'EUR'}]}]).length,0,'object relevance must still apply');
assert.match(sourcedCommerceReply(rows,'ro'),/Cycle seller.*12 Test Road, Leeds, GB.*\+44 123456.*shop@example.test/);
// A fetched product detail page can confirm identity while its offer schema or
// price is absent. Preserve that candidate under a requested cap, but mark the
// cap unconfirmed; category pages and known out-of-stock products stay excluded.
{
 const detailUrl='https://shop.example/products/bicicleta-electrica-model-456789';
 const visible=extractSourcedCommerceOffers('<html><h1>Bicicletă electrică model test</h1><p>Product details</p></html>',detailUrl);
 assert.equal(visible.length,1);assert.equal(visible[0].price,null);assert.equal(visible[0].evidenceFormat,'html-visible-product');
 const missing=sourcedCommerceRows('Caută bicicletă electrică sub £1000',[{commerceOffers:visible}]);
 assert.equal(missing.length,1);assert.deepEqual(missing[0].verificationReasons,['price']);
 assert.match(sourcedCommerceReply(missing,'ro'),/Nespecificat/);assert.match(sourcedCommerceReply(missing,'ro'),/De confirmat: prețul/);
 assert.equal(extractSourcedCommerceOffers('<h1>Biciclete electrice</h1>','https://shop.example/collections/electric-bikes').length,0,'a category page is never an individual product');
 assert.equal(extractSourcedCommerceOffers('<h1>Biciclete electrice</h1>','https://shop.example/products/category/electric-bikes').length,0,'category URL below /products is still a hub');
 assert.equal(extractSourcedCommerceOffers('<h1>Bicicletă electrică model test</h1><p>Out of stock</p>',detailUrl).length,0,'unavailable products are not revived by the visible-page fallback');
 const noOfferItem={'@type':'Product',url:detailUrl,name:'Bicicletă electrică model test'};
 const schemaOnly=extractSourcedCommerceOffers(html(noOfferItem),detailUrl);assert.equal(schemaOnly.length,1);assert.equal(schemaOnly[0].price,null);
 assert.equal(sourcedCommerceRows('Caută bicicletă electrică minimum £700',[{commerceOffers:rows}]).length,0,'minimum is enforced against a known price');
 assert.equal(sourcedCommerceRows('Caută bicicletă electrică between £500 and £700',[{commerceOffers:rows}]).length,1,'range includes a known price inside it');
 assert.equal(sourcedCommerceRows('Caută bicicletă electrică under 1000',[{commerceOffers:rows}])[0]?.verificationReasons?.[0],'price_constraint','an ambiguous price bound is disclosed, not used to discard the product');
}
let searches=0,reads=0,ai=0;const old=globalThis.fetch;
globalThis.fetch=async input=>{const u=typeof input==='string'?input:input.url;
 if(u==='https://api.exa.ai/search'){searches++;return Response.json({results:[{url,title:item.name,highlights:['Bicicleta electrica de vanzare']}]})}
 if(u==='https://shop.example/robots.txt')return new Response('User-agent: *\nAllow: /');
 if(u===url){reads++;return new Response(html(item),{headers:{'content-type':'text/html'}})}
 throw Error('unexpected fetch '+u);
};
try{
 const r=await worker.fetch(new Request('https://example.test/api/chat',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({module:'assistant',language:'ro',message:q})}),{EXA_API_KEY:'fixture',AI:{run:async()=>{ai++;return {response:'Invented'}}}});
 const data=await r.json();assert.equal(data.commerce_listing_count,1,JSON.stringify(data));
 assert.equal(searches,1,'generic offers use existing single Exa discovery');assert.equal(reads,1);assert.equal(ai,0);
 assert.match(data.reply,/Cycle seller/);assert.match(data.reply,/\+44 123456/);assert.match(data.reply,/Verifică în fiecare sursă/);
}finally{globalThis.fetch=old}
console.log('PASS generic source-backed purchase lists: individual Product/Service pages, contacts, missing data, limits and no fabricated offers');
// Exercise the complete Worker path: an accessible individual product page
// whose title confirms the requested item survives an unverified price cap.
{
 const detailUrl='https://shop.example/products/bicicleta-electrica-model-987654';let aiCalls=0,pageReads=0;
 const prior=globalThis.fetch;
 globalThis.fetch=async input=>{
  const u=typeof input==='string'?input:input.url;
  if(u==='https://api.exa.ai/search')return Response.json({results:[{url:detailUrl,title:'Bicicletă electrică model test',highlights:['Bicicletă electrică model test']} ]});
  if(u==='https://shop.example/robots.txt')return new Response('User-agent: *\nAllow: /');
  if(u===detailUrl){pageReads++;return new Response('<html><h1>Bicicletă electrică model test</h1><p>Product details</p></html>',{headers:{'content-type':'text/html'}})}
  throw Error('unexpected fetch '+u);
 };
 try{
  const response=await worker.fetch(new Request('https://example.test/api/chat',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({module:'assistant',language:'ro',message:'Caută bicicletă electrică sub £1000 și afișează o listă'})}),{EXA_API_KEY:'fixture',AI:{run:async()=>{aiCalls++;return {response:'Invented'}}}});
  const data=await response.json();assert.equal(response.status,200);assert.equal(data.commerce_listing_count,1,JSON.stringify(data));
  assert.equal(data.commerce_listing_confirmed_count,0);assert.equal(data.commerce_listing_candidate_count,1);
  assert.equal(data.commerce_filter_summary.needs_verification,1);assert.equal(data.commerce_filter_summary.reasons.price,1);assert.equal(pageReads,1);assert.equal(aiCalls,0);
  assert.match(data.reply,/Nespecificat/);assert.match(data.reply,/De confirmat: prețul/);assert.ok(data.sources.some(s=>s.url===detailUrl));
 }finally{globalThis.fetch=prior}
}
// Search snippets alone and sites that deny crawling are never turned into
// prices, sellers, addresses or individual offers by the language model.
{
 let aiCalls=0,pageCalls=0;const prior=globalThis.fetch;
 globalThis.fetch=async input=>{
  const u=typeof input==='string'?input:input.url;
  if(u==='https://api.exa.ai/search')return Response.json({results:[{url,title:'Bicicletă electrică de vânzare',highlights:['Contact +44 999 and price £9']}]});
  if(u==='https://shop.example/robots.txt')return new Response('User-agent: *\nDisallow: /bike/');
  if(u===url){pageCalls++;return new Response(html(item),{headers:{'content-type':'text/html'}})}
  throw Error('unexpected '+u);
 };
 try{
  const r=await worker.fetch(new Request('https://example.test/api/chat',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({module:'assistant',language:'ro',message:q})}),{EXA_API_KEY:'fixture',AI:{run:async()=>{aiCalls++;return {response:'Invented phone'}}}});
  const data=await r.json();assert.equal(data.commerce_listing_count,0,JSON.stringify(data));assert.match(data.reply,/Nu am putut verifica/);
  assert.equal(aiCalls,0);assert.equal(pageCalls,0);assert.doesNotMatch(data.reply,/\+44 999|£9/);
 }finally{globalThis.fetch=prior}
}
console.log('PASS commerce denied page: no crawl, snippets or invented contact');
// The actual Worker never renders over-budget, other-currency or nonmatching
// offers for a simple object-plus-price request.
{
 const previous=globalThis.fetch;let aiCalls=0;
 const products=[{...item,url:'https://shop.example/bike/123',name:'Bicicleta electrica',offers:{...item.offers,url:'https://shop.example/bike/123',price:'600'}},{...item,url:'https://shop.example/bike/456',name:'Bicicleta electrica',offers:{...item.offers,url:'https://shop.example/bike/456',price:'1600'}},{...item,url:'https://shop.example/bike/789',name:'Trotineta electrica',offers:{...item.offers,url:'https://shop.example/bike/789',price:'500'}}];
 globalThis.fetch=async(input)=>{const u=typeof input==='string'?input:input.url;
  if(u==='https://api.exa.ai/search')return Response.json({results:products.map(p=>({url:p.url,title:p.name,highlights:['bicicleta electrica for sale']}))});
  if(u==='https://shop.example/robots.txt')return new Response('User-agent: *\nAllow: /');
  const p=products.find(x=>x.url===u);if(p)return new Response(html(p),{headers:{'content-type':'text/html'}});
  throw Error('unexpected '+u);
 };
 try{const res=await worker.fetch(new Request('https://example.test/api/chat',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({module:'assistant',language:'ro',message:'Caută bicicleta electrica sub £1000 și afișează o listă pdf'})}),{EXA_API_KEY:'fixture',AI:{run:async()=>{aiCalls++;return {response:'invented'}}}});const result=await res.json();assert.equal(result.commerce_listing_count,1,JSON.stringify(result));assert.match(result.reply,/GBP 600/);assert.doesNotMatch(result.reply,/1600|Trotineta/);assert.equal(aiCalls,0);}finally{globalThis.fetch=previous}
}
console.log('PASS Worker object and price constraints');
