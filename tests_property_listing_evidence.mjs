import assert from 'node:assert/strict';
import {propertyRequest,propertyDiscoveryQuery,propertySearchQueries,extractPropertyOffers,propertyRows,propertyReply,propertyAnswer,propertyAssessment} from './property_listing_evidence.mjs';
const noFilter='Apartament sau flat de închiriat în zona Grays, prezintă-le într-un tabel pdf';
assert.deepEqual(propertyRequest(noFilter),{mode:'rent',kind:'flat',bedrooms:null,rooms:null,minimum:false,bedroomsMax:null,bedroomsMin:null,bathrooms:null,areaMin:null,areaMax:null,location:'grays',budget:null});
const min='Apartament sau flat de închiriat în zona grays, cu 2 sau mai multe dormitoare, prezintă-le într-un tabel pdf';
assert.equal(propertyRequest(min).bedrooms,2);assert.equal(propertyRequest(min).minimum,true);
assert.equal(propertyRequest('Case de vânzare în zona grays, prezintă-le într-un tabel pdf').mode,'sale');
assert.equal(propertyRequest('Cum se calculează impozitul pe case de vânzare?'),null);
// 2026-12-11: no `site:` narrowing and no English-only wording. Every query
// names the requested facts so a portal in the user's own language is found.
const queries=propertySearchQueries(noFilter,{country:'RO'});
assert.ok(queries.length>=2,JSON.stringify(queries));
assert.ok(queries.every(q=>!/site:/.test(q.query)),'no allow-list operators in the search query');
assert.ok(queries.some(q=>/apartamente de inchiriat/i.test(q.query)),'Romanian market wording');
assert.ok(queries.some(q=>/^flats apartments for rent in Grays$/.test(q.query)),'a plain English query too');
assert.equal(propertyDiscoveryQuery(noFilter),'flats apartments for rent in Grays');
assert.ok(propertySearchQueries('Caut garsonieră de închiriat în Cluj-Napoca, buget 400 euro',{country:'RO'}).some(q=>/1 bedroom/i.test(q.query)),'studio requests search one-room adverts');
assert.equal(propertyRequest('Cum se calculează impozitul pe case de vânzare?'),null);
assert.equal(propertyRequest('Terenuri de vânzare lângă Brașov, peste 500 m2').kind,'land');
assert.equal(propertyRequest('Terenuri de vânzare lângă Brașov, peste 500 m2').areaMin,500);
assert.equal(propertyRequest('apartament 2 camere de închiriat Cluj').location,'cluj','a trailing town name counts');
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
const table=propertyReply(propertyRows(noFilter,sources),'ro');
assert.equal(table.split('\n').filter(l=>l.startsWith('| ')&&!l.includes('---')&&!l.includes('| Proprietate |')).length,3,'one row per advert');
assert.match(table,/GBP 1\.000/,'the published price is shown');
assert.match(propertyReply(propertyRows(noFilter,sources),'ro'),/\[homes\.example\]\(https:\/\/homes\.example\/listing\/1\)/,'device capture 2026-12-08: the Source cell is a markdown link [host](url)');
// Country names in the request and schema may be in different languages.
const de=listing(6,2,1200);de.name='Wohnung mieten Berlin';de.itemOffered.address={addressLocality:'Berlin',addressCountry:'DE'};
const fr=listing(7,2,1200);fr.name='Appartement à louer Paris';fr.itemOffered.address={addressLocality:'Paris',addressCountry:'France'};
const noCountry=listing(8,2,1200);noCountry.name='Wohnung mieten Berlin';noCountry.itemOffered.address={addressLocality:'Berlin'};
const euSources=[de,fr,noCountry].map(p=>({propertyOffers:extractPropertyOffers(html(p),p.url)}));
// Same folding as the Worker's normalizeGeoName, so "Franța" and "Franta" agree.
const resolve=s=>({germania:'DE',de:'DE',france:'FR',franta:'FR'}[String(s||'').normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase()]||'');
assert.deepEqual(propertyRows('Apartament de închiriat în Germania',euSources,{countryCodeForName:resolve}).map(r=>r.url),[url(6)]);
assert.deepEqual(propertyRows('Apartament de închiriat în Franța',euSources,{countryCodeForName:resolve}).map(r=>r.url),[url(7)]);
assert.equal(extractPropertyOffers(html(pages[0]),'https://homes.example/category').length,0);
const sold=structuredClone(pages[0]);sold.offers.availability='https://schema.org/SoldOut';assert.equal(extractPropertyOffers(html(sold),url(1)).length,0);
console.log('PASS synthetic property evidence and matching');
// 2026-12-11 policy: every public portal may be read as long as robots.txt,
// HTTPS and the read budget allow it. No host allow-list exists.
import worker from './backend.js';
import {webcrypto} from 'node:crypto';globalThis.crypto??=webcrypto;
let count=0,ai=0;const previous=globalThis.fetch;
const seenHosts=[];
globalThis.fetch=async(input,opts)=>{const u=typeof input==='string'?input:input.url;
 if(u==='https://api.exa.ai/search'){seenHosts.push(JSON.parse(opts.body).query);return Response.json({results:pages.slice(0,3).map((x,i)=>({url:url(i+1),title:`Grays ${x.name}`,highlights:['Grays rental property']}))})}
 if(u==='https://homes.example/robots.txt')return new Response('User-agent: *\nAllow: /');
 const idx=pages.findIndex(x=>x.url===u);if(idx>=0){count++;return new Response(html(pages[idx]),{headers:{'content-type':'text/html'}})}
 throw Error('unexpected '+u);
};
const ask=async(message,env)=>{const r=await worker.fetch(new Request('https://example.test/api/chat',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({module:'assistant',language:'ro',message})}),{...env,AI:{run:async()=>{ai++;return {response:'invented'}}}});return r.json()};
try{
 const env={EXA_API_KEY:'test'};
 const aiBefore=ai;
 let data=await ask(noFilter,env);
 assert.equal(data.commerce_listing_count,3,JSON.stringify(data));
 assert.match(data.reply,/\| Proprietate \| Preț \| Sursă \|/,'readable three-column table');
 assert.match(data.reply,/3 confirmate/,'the count line states what was confirmed');
 assert.equal(data.reply.split('\n').filter(l=>l.startsWith('| ')&&!/---|Proprietate/.test(l)).length,3,'all three adverts are listed');
 assert.ok(seenHosts.some(q=>!/site:/.test(q)),'queries never restrict the portal');
 assert.equal(ai,aiBefore,'the structured rows answer deterministically — no extra model call');
 data=await ask(min,env);assert.equal(data.commerce_listing_count,2,JSON.stringify(data));
 data=await ask('Apartament de închiriat în zona Grays cu buget maxim £1,500 pe lună',env);assert.equal(data.commerce_listing_count,2,JSON.stringify(data));assert.equal(data.commerce_filter_summary.rejected,1,'the over-budget advert is listed as not matching, not deleted');
 data=await ask('Apartament de închiriat în zona Grays cu buget 1500 pe lună',env);assert.equal(data.commerce_listing_count,3,JSON.stringify(data),'USER RULE 2026-12-07: a budget without currency is not applied as a filter — rows and prices stay visible, never an empty list or a clarification request');
 // A named host that used to be blocked is read like any other portal.
 const blockedHost=pages[0];blockedHost.url='https://www.openrent.co.uk/property/1';
 const prior=globalThis.fetch;
 globalThis.fetch=async(input,opts)=>{const u=typeof input==='string'?input:input.url;
  if(u==='https://api.exa.ai/search')return Response.json({results:[{url:blockedHost.url,title:blockedHost.name,highlights:['Grays rental property']}]});
  if(u==='https://www.openrent.co.uk/robots.txt')return new Response('User-agent: *\nAllow: /');
  if(u===blockedHost.url)return new Response(html(blockedHost),{headers:{'content-type':'text/html'}});
  throw Error('unexpected '+u);
 };
 try{
  const portal=await ask(noFilter,env);
  assert.equal(portal.commerce_listing_count,1,JSON.stringify(portal));
  assert.match(portal.reply,/openrent\.co\.uk/,'any public portal is a source, not only an allow-listed one');
 }finally{globalThis.fetch=prior}
}finally{globalThis.fetch=previous}
console.log('PASS Worker property routing: any public portal, robots respected, optional bedrooms and budget');

{
 let pageReads=0;const prior=globalThis.fetch;
 globalThis.fetch=async input=>{const u=typeof input==='string'?input:input.url;
  if(u==='https://api.exa.ai/search')return Response.json({results:[{url:url(1),title:'Grays flat to rent',highlights:['Grays']}]});
  if(u==='https://homes.example/robots.txt')return new Response('User-agent: *\nDisallow: /listing/');
  if(u===url(1)){pageReads++;return new Response(html(pages[0]))}throw Error('unexpected '+u);
 };
 try{const data=await ask(noFilter,{EXA_API_KEY:'test'});assert.ok(!data.commerce_listing_count,'robots-forbidden pages yield no rows');assert.equal(pageReads,0,'robots.txt still forbids the read');assert.match(data.reply,/robots\.txt|nu au putut fi citite/i,'the reply states the access limitation');}finally{globalThis.fetch=prior}
}
console.log('PASS robots.txt is still enforced for every host');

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
  const env={EXA_API_KEY:'test',TAVILY_API_KEY:'test'};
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
// A page that states no room count is still shown, with the exact fact that
// must be confirmed, instead of being deleted from the answer.
{
 const partial=structuredClone(pages[1]);
 partial.name='Flat to rent Grays';
 delete partial.itemOffered.numberOfBedrooms;
 const sources=[{url:partial.url,pageFetchStatus:'fetched',propertyOffers:extractPropertyOffers(html(partial),partial.url)}];
 assert.equal(sources[0].propertyOffers.length,1,'the advert itself is still proven by the page');
 const assessment=propertyAssessment(min,sources);
 assert.equal(assessment.matched.length,0);
 assert.equal(assessment.uncertain.length,1,'an incomplete advert stays visible');
 const answer=propertyAnswer({message:min,assessment,lang:'ro',readStats:{pagesRead:1,pagesFound:1}});
 assert.match(answer,/De confirmat/);assert.match(answer,/numărul de camere/);assert.match(answer,/\[homes\.example\]\(https:\/\/homes\.example/);
 // The price the page does state is never replaced by a placeholder.
 assert.match(answer,/GBP 1\.400/);
}
console.log('PASS a page that omits a fact keeps its advert in the answer (\"de confirmat\")');
