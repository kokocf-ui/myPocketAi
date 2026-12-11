import assert from 'node:assert/strict';
import {propertyRequest,propertyDiscoveryQuery,extractPropertyOffers,propertyRows,propertyReply} from './property_listing_evidence.mjs';
const noFilter='Apartament sau flat de închiriat în zona Grays, prezintă-le într-un tabel pdf';
assert.deepEqual(propertyRequest(noFilter),{mode:'rent',kind:'flat',bedrooms:null,minimum:false,bedroomsMax:null,bedroomsMin:null,location:'grays',budget:null});
const min='Apartament sau flat de închiriat în zona grays, cu 2 sau mai multe dormitoare, prezintă-le într-un tabel pdf';
assert.equal(propertyRequest(min).bedrooms,2);assert.equal(propertyRequest(min).minimum,true);
assert.equal(propertyRequest('Case de vânzare în zona grays, prezintă-le într-un tabel pdf').mode,'sale');
assert.equal(propertyRequest('Cum se calculează impozitul pe case de vânzare?'),null);
assert.equal(propertyDiscoveryQuery(noFilter),'flats apartments to rent grays');
const url=n=>`https://homes.example/listing/${n}`;
const listing=(n,beds,price,mode='rent',address='Grays')=>({'@type':'RealEstateListing',url:url(n),name:`${beds} bedroom flat ${mode==='rent'?'to rent':'for sale'}`,itemOffered:{'@type':'Apartment',numberOfBedrooms:beds,numberOfBathroomsTotal:1,address:{streetAddress:n+' High Street',addressLocality:address,addressCountry:'GB'}},offers:{'@type':'Offer',url:url(n),priceSpecification:{price,priceCurrency:'GBP',unitText:mode==='rent'?'month':''},seller:{name:'Agent '+n,telephone:'01234567890'}}});
const html=x=>`<script type="application/ld+json">${JSON.stringify(x)}</script>`;
const pages=[listing(1,1,1000),listing(2,2,1400),listing(3,3,1600),listing(4,2,900,'sale'),listing(5,2,800,'rent','Oxford')];
const sources=pages.map((x,i)=>({propertyOffers:extractPropertyOffers(html(x),url(i+1))}));
assert.deepEqual(propertyRows(noFilter,sources).map(x=>x.bedrooms),[1,2,3],'no bedroom constraint means all observed sizes');
assert.deepEqual(propertyRows(min,sources).map(x=>x.bedrooms),[2,3]);
const budget='Apartament de închiriat în zona Grays cu buget maxim £1500 pe lună';
assert.deepEqual(propertyRows(budget,sources).map(x=>x.bedrooms),[1,2]);
assert.equal(propertyRows('Apartament de închiriat în zona Grays cu buget 1500',sources).length,3,'USER RULE 2026-12-07: a budget without currency is not applied as a filter — matching rows (mode+location) and prices stay visible, never an empty list');
assert.match(propertyReply(propertyRows(noFilter,sources),'ro'),/Agent 1.*01234567890/);
assert.match(propertyReply(propertyRows(noFilter,sources),'ro'),/\[homes\.example\]\(https:\/\/homes\.example\/listing\/1\)/,'device capture 2026-12-08: the Source cell is a markdown link [host](url)');
// Country names in the request and schema may be in different languages.
const de=listing(6,2,1200);de.name='Wohnung mieten Berlin';de.itemOffered.address={addressLocality:'Berlin',addressCountry:'DE'};
const fr=listing(7,2,1200);fr.name='Appartement à louer Paris';fr.itemOffered.address={addressLocality:'Paris',addressCountry:'France'};
const noCountry=listing(8,2,1200);noCountry.name='Wohnung mieten Berlin';noCountry.itemOffered.address={addressLocality:'Berlin'};
const euSources=[de,fr,noCountry].map(p=>({propertyOffers:extractPropertyOffers(html(p),p.url)}));
const resolve=s=>({germania:'DE',de:'DE',france:'FR',franta:'FR'}[String(s||'').toLowerCase()]||'');
assert.deepEqual(propertyRows('Apartament de închiriat în Germania',euSources,{countryCodeForName:resolve}).map(r=>r.url),[url(6)]);
assert.deepEqual(propertyRows('Apartament de închiriat în Franța',euSources,{countryCodeForName:resolve}).map(r=>r.url),[url(7)]);
assert.equal(extractPropertyOffers(html(pages[0]),'https://homes.example/category').length,0);
const sold=structuredClone(pages[0]);sold.offers.availability='https://schema.org/SoldOut';assert.equal(extractPropertyOffers(html(sold),url(1)).length,0);
console.log('PASS synthetic property evidence and matching');
// The Worker only accesses explicitly approved hosts; configuration alone
// never overrides known publisher prohibitions or robots.txt.
import worker from './backend.js';
import {propertySourceAuthorized} from './property_listing_evidence.mjs';
import {webcrypto} from 'node:crypto';globalThis.crypto??=webcrypto;
assert.equal(propertySourceAuthorized('https://www.openrent.co.uk/property/1','www.openrent.co.uk'),false);
assert.equal(propertySourceAuthorized('https://housesforsaletorent.co.uk/property/1','housesforsaletorent.co.uk'),false);
assert.equal(propertySourceAuthorized('https://homes.example/listing/1','homes.example'),true);
assert.equal(propertySourceAuthorized('https://sub.homes.example/listing/1','homes.example'),false);
let count=0,ai=0;const previous=globalThis.fetch;
globalThis.fetch=async(input,opts)=>{const u=typeof input==='string'?input:input.url;
 if(u==='https://api.exa.ai/search'){assert.match(JSON.parse(opts.body).query,/^flats apartments to rent grays(?:\s|$)/);return Response.json({results:pages.slice(0,3).map((x,i)=>({url:url(i+1),title:`Grays ${x.name}`,highlights:['Grays rental property']}))})}
 if(u==='https://homes.example/robots.txt')return new Response('User-agent: *\nAllow: /');
 const idx=pages.findIndex(x=>x.url===u);if(idx>=0){count++;return new Response(html(pages[idx]),{headers:{'content-type':'text/html'}})}
 throw Error('unexpected '+u);
};
const ask=async(message,env)=>{const r=await worker.fetch(new Request('https://example.test/api/chat',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({module:'assistant',language:'ro',message})}),{...env,AI:{run:async()=>{ai++;return {response:'invented'}}}});return r.json()};
try{
 let data=await ask(noFilter,{});assert.ok(!data.commerce_listing_count,'no structured rows without an approved host — the research route answers instead');assert.notEqual(data.commerce_listing_evidence,'source_not_configured','the refusal marker is gone');assert.equal(count,0);assert.doesNotMatch(data.reply,/sursă imobiliară autorizată/,'no mechanical refusal');assert.equal(ai,0,'no generated property offers without evidence');
 const env={EXA_API_KEY:'test',PROPERTY_APPROVED_HOSTS:'homes.example'};
 const aiBefore=ai;
 data=await ask(noFilter,env);assert.equal(data.commerce_listing_count,3,JSON.stringify(data));assert.match(data.reply,/Agent 1/);assert.match(data.reply,/Agent 3/);assert.equal(ai,aiBefore,'the structured rows answer deterministically — no extra model call');
 data=await ask(min,env);assert.equal(data.commerce_listing_count,2,JSON.stringify(data));assert.doesNotMatch(data.reply,/Agent 1/);
 data=await ask('Apartament de închiriat în zona Grays cu buget maxim £1,500 pe lună',env);assert.equal(data.commerce_listing_count,2,JSON.stringify(data));assert.doesNotMatch(data.reply,/Agent 3/);
 data=await ask('Apartament de închiriat în zona Grays cu buget 1500 pe lună',env);assert.equal(data.commerce_listing_count,3,JSON.stringify(data),'USER RULE 2026-12-07: a budget without currency is not applied as a filter — rows and prices stay visible, never an empty list or a clarification request');
}finally{globalThis.fetch=previous}
console.log('PASS Worker property routing, approved host policy, optional bedrooms and budget');

{
 let pageReads=0;const prior=globalThis.fetch;
 globalThis.fetch=async input=>{const u=typeof input==='string'?input:input.url;
  if(u==='https://api.exa.ai/search')return Response.json({results:[{url:url(1),title:'Grays flat to rent',highlights:['Grays']}]});
  if(u==='https://homes.example/robots.txt')return new Response('User-agent: *\nDisallow: /listing/');
  if(u===url(1)){pageReads++;return new Response(html(pages[0]))}throw Error('unexpected '+u);
 };
 try{const data=await ask(noFilter,{EXA_API_KEY:'test',PROPERTY_APPROVED_HOSTS:'homes.example'});assert.ok(!data.commerce_listing_count,'robots-forbidden pages yield no rows — the research route answers instead of an empty reply');assert.equal(pageReads,0);}finally{globalThis.fetch=prior}
}
console.log('PASS approved hostname still respects robots');

// Exercise the real Worker with approved synthetic sources in two countries;
// an explicit ISO schema country must work with the Romanian country name.
{
 const prior=globalThis.fetch, queries=[],tavilyQueries=[];
 globalThis.fetch=async(input,opts)=>{const u=typeof input==='string'?input:input.url;
  if(u==='https://api.exa.ai/search'){queries.push(JSON.parse(opts.body).query);return Response.json({results:[de,fr,noCountry].map(x=>({url:x.url,title:x.name,highlights:[x.name]}))});}
  if(u==='https://api.tavily.com/search'){tavilyQueries.push(JSON.parse(opts.body).query);return Response.json({results:[]});}
  if(u==='https://homes.example/robots.txt')return new Response('User-agent: *\nAllow: /');
  const p=[de,fr,noCountry].find(x=>x.url===u);if(p)return new Response(html(p),{headers:{'content-type':'text/html'}});
  throw Error('unexpected '+u);
 };
 try{
  const env={EXA_API_KEY:'test',TAVILY_API_KEY:'test',PROPERTY_APPROVED_HOSTS:'homes.example'};
  const germany=await ask('Apartament de închiriat în Germania',env);
  assert.equal(germany.web_search_diagnostics.searchCountry,'DE');assert.equal(germany.commerce_listing_count,1,JSON.stringify(germany));assert.equal(germany.sources[0].url,url(6));
  const france=await ask('Apartament de închiriat în Franța',env);
  assert.equal(france.web_search_diagnostics.searchCountry,'FR');assert.equal(france.commerce_listing_count,1,JSON.stringify(france));assert.equal(france.sources[0].url,url(7));
  const city=await ask('Apartament de închiriat în Berlin, Germania',env);
  assert.equal(city.web_search_diagnostics.searchCountry,'DE');assert.equal(city.commerce_listing_count,1,JSON.stringify(city));assert.equal(city.sources[0].url,url(6));
  assert.ok(queries.some(q=>q.includes('Wohnung mieten')));assert.ok(queries.some(q=>q.includes('appartement location')));
  assert.ok(tavilyQueries.some(q=>q.includes('Wohnung mieten')));assert.ok(tavilyQueries.some(q=>q.includes('appartement location')));
 }finally{globalThis.fetch=prior}
}
console.log('PASS synthetic Worker property country mapping DE/FR; unknown country excluded');
