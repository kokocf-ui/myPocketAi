// Phone report 2026-12-11: "avem probleme grave cu afișarea rezultatelor...
// șterge toate filtrele puse și interpretează de la nou toate căutările".
// The answer showed only the "Criteriu | Căutare aplicată" table with zero rows
// because (1) pages could be read only from one allow-listed host, (2) any fact
// a page did not state moved the advert out of the answer, and (3) the query was
// one English string narrowed with `site:` operators.
// This test locks the rebuilt contract:
//  * every interpretation reads natural Romanian and English phrasing;
//  * queries name the requested facts, in the market language, without `site:`;
//  * a public portal outside any list is read and displayed;
//  * a page that omits one fact keeps its advert, labelled "de confirmat";
//  * a page that contradicts the request is shown with the reason, not deleted;
//  * robots.txt, HTTPS and the read budget are still enforced.
import assert from 'node:assert/strict';
import {propertyRequest,propertySearchQueries,propertyAssessment,propertyAnswer,propertyRows,propertyReply} from './property_listing_evidence.mjs';

// 1. Interpretation of natural requests, Romanian first.
const rent=propertyRequest('Caut garsonieră de închiriat în Cluj-Napoca, buget 400 euro pe lună');
assert.equal(rent.mode,'rent');assert.equal(rent.kind,'flat');assert.equal(rent.bedrooms,1,'a studio is a one-room home');
assert.equal(rent.location,'cluj-napoca');assert.equal(rent.budget.value,400);assert.equal(rent.budget.currency,'EUR');assert.equal(rent.budget.period,'month');

const sale=propertyRequest('Apartament 2 camere de vânzare în Florești, judetul Cluj, maxim 120.000 euro');
assert.equal(sale.mode,'sale');assert.equal(sale.kind,'flat');
// Romanian "2 camere" counts the living room: two rooms, one bedroom. The probe
// showed real adverts ("apartament 2 camere ... 1 dormitor") being rejected
// against a literal two-bedroom reading of the request.
assert.equal(sale.rooms,2);assert.equal(sale.bedrooms,1);
assert.equal(sale.budget.value,120000);assert.equal(sale.budget.period,'total','a sale price is a total, not a monthly rent');

const land=propertyRequest('Terenuri de vânzare lângă Brașov, peste 500 m2');
assert.equal(land.kind,'land');assert.equal(land.areaMin,500);

const house=propertyRequest('Vreau sa cumpar o casa in Brasov');
assert.equal(house.mode,'sale');assert.equal(house.kind,'house');assert.equal(house.location,'brasov');

const english=propertyRequest('2 bedroom flat to rent in Leeds under £950 pcm');
assert.equal(english.mode,'rent');assert.equal(english.bedrooms,2);assert.equal(english.location,'leeds');
assert.equal(english.budget.value,950);assert.equal(english.budget.period,'month');
const openEnded=propertyRequest('Caută apartamente în Cluj');
assert.equal(openEnded.mode,'any');assert.equal(openEnded.kind,'flat');assert.equal(openEnded.location,'cluj');
assert.equal(propertyRequest('Ce înseamnă proprietate?'),null,'a property noun without a listing intent stays a general question');
assert.equal(propertyRequest('Găsește articole pentru casă în apropierea mea.'),null,'home goods searches are not property searches');
assert.equal(propertyRequest('Găsește case de schimb valutar în apropierea mea.'),null,'currency exchange offices are not houses');
const openQueries=propertySearchQueries('Caută case în Cluj',{country:'RO'});
assert.ok(openQueries[0].query.includes('case de inchiriat')&&openQueries[0].query.includes('case de vanzare'));
assert.ok(openQueries.find(x=>x.id==='english')?.query.includes('to rent or for sale'));

// Legal/tax questions stay out of the listing route; so do vehicle rentals.
for(const message of [
 'Cum se calculează impozitul pe case de vânzare?',
 'Ce spune legea despre contractul de închiriere?',
 'Vreau să închiriez o mașină în Cluj',
 'Care sunt drepturile chiriașului?'
])assert.equal(propertyRequest(message),null,message);

// 2. Queries: market wording, the user's own words, English, and an individual
// advert — never a host restriction.
const roQueries=propertySearchQueries('Apartament 2 camere de închiriat în Cluj-Napoca',{country:'RO'});
assert.ok(roQueries.length>=2&&roQueries.length<=4,JSON.stringify(roQueries));
assert.ok(roQueries.every(q=>!/site:/.test(q.query)),'no allow-list operators');
assert.ok(roQueries.some(q=>/apartamente de inchiriat 2/i.test(q.query)),'Romanian market wording with the requested rooms');
assert.ok(roQueries.some(q=>/^2 room/i.test(q.query)),'a plain English query that keeps the Romanian room count');
const gbQueries=propertySearchQueries('flats to rent in Grays',{country:'GB'});
assert.ok(gbQueries.some(q=>/flats to rent/i.test(q.query)));
assert.ok(gbQueries.some(q=>/"property details"/.test(q.query)),'one query targets individual advert pages');
const unknownCountry=propertySearchQueries('Apartament de închiriat în Grays');
assert.equal(unknownCountry[0].id,'english','without a known market the first provider query is English');

// 3. The three display groups, on pages of a portal that appears in no list.
const pageUrl=n=>`https://www.portalinmobiliar.example/anunt/${n}`;
const listing=(n,{beds=2,price=450,currency='EUR',mode='rent',locality='Cluj-Napoca',period='month'}={})=>({
 '@type':'RealEstateListing',url:pageUrl(n),name:`${beds} camere de ${mode==='rent'?'închiriat':'vânzare'} ${locality}`,
 itemOffered:{'@type':'Apartment',numberOfBedrooms:beds,address:{streetAddress:`Strada Exemplu ${n}`,addressLocality:locality,addressCountry:'RO'}},
 offers:{'@type':'Offer',url:pageUrl(n),price,priceCurrency:currency,
  priceSpecification:{price,priceCurrency:currency,...(period?{unitText:period}:{})}}
});
const html=x=>`<script type="application/ld+json">${JSON.stringify(x)}</script>`;
import {extractPropertyOffers} from './property_listing_evidence.mjs';
const pageRow=(n,options,host)=>{
 const data=listing(n,options);
 if(host)data.url=data.url.replace('www.portalinmobiliar.example',host);
 if(data.offers?.url)data.offers.url=data.url;
 const offers=extractPropertyOffers(html(data),data.url);
 return {url:data.url,pageFetchStatus:'fetched',propertyOffers:offers};
};
const portalB='www.imobiliare-exemplu.example';
const hostFor=n=>n>=3?portalB:'www.portalinmobiliar.example';
{
 const request='Caută apartamente în Cluj';
 const broad=propertyAssessment(request,[pageRow(901,{mode:'rent',locality:'Cluj'}),pageRow(902,{mode:'sale',locality:'Cluj',period:''})],{requestedCountry:'RO'});
 assert.equal(broad.matched.length,2,'an open-ended property search may show both rent and sale ads without imposing an unasked transaction filter');
 assert.equal(broad.uncertain.length,0);assert.equal(broad.rejected.length,0);
}
const message='Apartament 2 camere de închiriat în Cluj-Napoca, maxim 500 euro pe lună';
// Two portals, because the read budget is two pages per host and request.
const sources=[
 pageRow(1,{},hostFor(1)),                          // confirmed on every criterion
 pageRow(2,{beds:2,price:450,period:null},hostFor(2)), // real advert, period not stated
 pageRow(3,{beds:3,price:450},hostFor(3)),          // real advert, three rooms
 pageRow(4,{beds:2,price:700},hostFor(4))           // real advert, over budget
];
const assessment=propertyAssessment(message,sources);
assert.equal(assessment.matched.length,1,'one advert is confirmed');
assert.equal(assessment.uncertain.length,1,'one advert only needs a fact confirmed');
assert.equal(assessment.rejected.length,2,'two adverts contradict the request');
assert.ok(assessment.rejected.every(r=>r.reasons.length),'every contradiction carries its reason');
const answer=propertyAnswer({message,assessment,lang:'ro',readStats:{pagesRead:4,pagesFound:9}});
assert.match(answer,/1 confirmate, 1 de confirmat, 2 care nu corespund/);
assert.match(answer,/Am citit 4 pagini din 9 găsite/);
assert.match(answer,/De confirmat/);
assert.match(answer,/Nu corespund cerinței/);
assert.match(answer,/perioada prețului/,'the missing fact is named');
assert.match(answer,/numărul de camere|prețul/,'the contradiction is named');
for(const source of sources)assert.ok(answer.includes(source.url),`${source.url} keeps its own link`);
assert.match(answer,/EUR 450/,'a stated price is shown, never a placeholder');
assert.match(answer,/Disponibilitatea se confirmă la agent/,'honest closing sentence');
assert.doesNotMatch(answer,/ANUNT|dummy/,'no invented source');

// 4. The Worker reads that portal end to end and returns every real advert.
import worker from './backend.js';
import {webcrypto} from 'node:crypto';globalThis.crypto??=webcrypto;
{
 const previous=globalThis.fetch;let reads=0,aiCalls=0;
 globalThis.fetch=async(input,opts)=>{
  const u=typeof input==='string'?input:input.url;
  if(u==='https://api.exa.ai/search'){
   const query=JSON.parse(opts.body).query;
   return Response.json({results:sources.map(s=>({url:s.url,snippets:['Cluj-Napoca apartament'],title:query.includes('inchiriat')?'Apartamente de închiriat Cluj-Napoca':'Apartament de închiriat Cluj-Napoca'}))});
  }
  if(u.endsWith('/robots.txt'))return new Response('User-agent: *\nAllow: /');
  const hit=sources.find(s=>s.url===u);
  if(hit){reads++;const n=Number(u.split('/').pop());const data=listing(n,{beds:n===3?3:2,price:n===4?700:450,period:n===2?null:'month'});
   data.url=u;if(data.offers?.url)data.offers.url=u;
   return new Response(html(data),{headers:{'content-type':'text/html'}})}
  throw Error('unexpected '+u);
 };
 try{
  const response=await worker.fetch(new Request('https://app.example/api/chat',{method:'POST',
   headers:{'content-type':'application/json'},body:JSON.stringify({module:'assistant',language:'ro',message})}),
   {EXA_API_KEY:'test',AI:{run:async()=>{aiCalls++;return {response:'invented'}}}});
  const data=await response.json();
  assert.equal(data.status,'success');
  assert.equal(data.commerce_listing_count,1,JSON.stringify(data.commerce_filter_summary));
  assert.equal(data.commerce_listing_candidate_count,1,JSON.stringify(data.commerce_filter_summary));
  assert.equal(data.commerce_filter_summary.rejected,2);
  assert.equal(data.commerce_filter_summary.pages_read,4);
  assert.equal(reads,4,'every readable page on an unlisted portal is opened');
  assert.equal(aiCalls,0,'the answer is deterministic, not generated');
  assert.match(data.reply,/1 confirmate, 1 de confirmat, 2 care nu corespund/);
  assert.ok(data.sources.some(s=>s.url===sources[3].url),'the over-budget advert is still returned as a source');
  assert.ok(!data.reply.includes('Căutare aplicată'),'the bare criteria table is gone');
 }finally{globalThis.fetch=previous}
}
console.log('PASS property rework: natural interpretation, market queries without site:, any public portal read, none of the three groups hidden');

// 5. A portal outside every list is still read only when robots allows it.
{
 const previous=globalThis.fetch;let reads=0;
 globalThis.fetch=async(input)=>{
  const u=typeof input==='string'?input:input.url;
  if(u==='https://api.exa.ai/search')return Response.json({results:[{url:pageUrl(9),title:'Apartament de închiriat Cluj-Napoca',snippets:['Cluj']}]});
  if(u.endsWith('/robots.txt'))return new Response('User-agent: *\nDisallow: /anunt/');
  if(u===pageUrl(9)){reads++;return new Response(html(listing(9)))}
  throw Error('unexpected '+u);
 };
 try{
  const response=await worker.fetch(new Request('https://app.example/api/chat',{method:'POST',
   headers:{'content-type':'application/json'},body:JSON.stringify({module:'assistant',language:'ro',message})}),
   {EXA_API_KEY:'test',AI:{run:async()=>{throw Error('no generated listings')}}});
  const data=await response.json();
  assert.equal(reads,0,'robots.txt still forbids the read');
  assert.equal(data.commerce_listing_count,0,JSON.stringify(data).slice(0,400));
  assert.match(data.reply,/Pagini găsite/,'the real page stays available as a link');
 }finally{globalThis.fetch=previous}
}
console.log('PASS robots.txt still gates every host, with the page kept as a link');

// 6. A budget without a currency is never applied silently.
{
 const messageWithoutCurrency='Apartament de închiriat în Cluj-Napoca cu buget 500';
 const rows=propertyRows(messageWithoutCurrency,sources);
 assert.equal(rows.length,4,'no invented currency filter: every real advert stays visible');
 const text=propertyReply(rows,'ro',messageWithoutCurrency);
 assert.match(text,/EUR 450/);assert.match(text,/EUR 700/,'both published prices are readable');
 assert.doesNotMatch(text,/=500|maxim 500/,'the unqualified number is never turned into a price cap');
}
console.log('PASS a budget without currency stays visible instead of filtering');

// 7. The live-probe diagnostic distinguishes a fetched results hub from an
// individual detail page and reports how many child detail links were found.
{
 const previous=globalThis.fetch;
 const hubUrl='https://rentals.example/property-to-rent/grays.html';
 const detailUrl='https://rentals.example/property/2-bedroom-flat-grays-rm17';
 const hubHtml='<html><body><a href="/property/2-bedroom-flat-grays-rm17">2 bedroom flat to rent in Grays, £1,200 pcm</a></body></html>';
 const detailHtml='<html><body><h1>2 bedroom flat to rent in Grays</h1><p>Details to be confirmed with the agent.</p></body></html>';
 globalThis.fetch=async(input,opts)=>{
  const u=typeof input==='string'?input:input.url;
  if(u==='https://api.exa.ai/search')return Response.json({results:[{url:hubUrl,title:'2 bedroom flat to rent in Grays',highlights:['2 bedroom flat to rent in Grays']} ]});
  if(u==='https://rentals.example/robots.txt')return new Response('User-agent: *\nAllow: /');
  if(u===hubUrl)return new Response(hubHtml,{headers:{'content-type':'text/html'}});
  if(u===detailUrl)return new Response(detailHtml,{headers:{'content-type':'text/html'}});
  throw Error('unexpected '+u);
 };
 try{
  const response=await worker.fetch(new Request('https://app.example/api/chat',{method:'POST',headers:{'content-type':'application/json'},
   body:JSON.stringify({module:'assistant',language:'ro',message:'Apartament de închiriat în zona Grays, cu 2 dormitoare',property_diagnostic:true})}),
   {EXA_API_KEY:'test',AI:{run:async()=>{throw Error('no generated listings')}}});
  const data=await response.json();
  const stages=new Map((data.property_diagnostic?.stages||[]).map(stage=>[stage.url,stage]));
  assert.equal(stages.get(hubUrl)?.url_kind,'hub',JSON.stringify(data.property_diagnostic));
  assert.equal(stages.get(hubUrl)?.status,'fetched');
  assert.equal(stages.get(hubUrl)?.offers,0);
  assert.equal(stages.get(hubUrl)?.detail_links_found,1,'the hub page exposes one individual advert link');
  assert.equal(stages.get(detailUrl)?.url_kind,'detail');
  assert.equal(stages.get(detailUrl)?.status,'fetched');
  assert.equal(stages.get(detailUrl)?.detail_links_found,null,'child detail pages are not recursively scanned for further links');
 }finally{globalThis.fetch=previous}
}
console.log('PASS property probe diagnostics distinguish hubs/details and count discovered detail links');
