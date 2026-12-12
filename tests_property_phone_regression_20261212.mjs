import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {
 propertyRequest,extractPropertyOffers,propertyAssessment,propertyAnswer,propertyStructuredList,
 propertyDiscoveryLinks,propertyDiscoveryReply,extractPropertyDetailLinksFromHtml,extractPropertyDetailLinksFromSources
} from './property_listing_evidence.mjs';
import worker from './backend.js';

const htmlOf=data=>`<h1>${data.name}</h1><script type="application/ld+json">${JSON.stringify(data)}</script>`;
function listing({id,beds=2,rooms=null,price,currency='GBP',mode='rent',period='month',location='West Thurrock',country='GB',nightInTitle=false}){
 const url=`https://agency-${id}.example/properties/${id}`;
 let name;
 if(rooms!=null)name=`Apartament ${rooms} camere de ${mode==='rent'?'închiriat':'vânzare'} în ${location}`;
 else name=`${beds} bedroom flat ${mode==='rent'?'to rent':'for sale'} in ${location}${nightInTitle?' · £'+price+' per night':''}`;
 const data={'@type':'RealEstateListing',url,name,
  itemOffered:{'@type':'Apartment',numberOfBedrooms:beds,...(rooms!=null?{numberOfRooms:rooms}:{}),address:{addressLocality:location,addressCountry:country}},
  offers:{'@type':'Offer',url,price,priceCurrency:currency,businessFunction:mode==='rent'?'LeaseOut':'Sell',
   priceSpecification:{price,priceCurrency:currency,unitText:period==='month'?'month':period==='week'?'week':''}}};
 return {url,name,data,source:{url,pageFetchStatus:'fetched',propertyOffers:extractPropertyOffers(htmlOf(data),url)}};
}
const assertAllSourcesClickable=(text,expected)=>{
 const urls=[...String(text).matchAll(/\]\((https:\/\/[^)]+)\)/g)].map(match=>match[1]);
 assert.equal(urls.length,expected,'every row in the complete answer has its own clickable HTTPS source');
 assert.ok(urls.every(url=>/^https:\/\/agency-[\d]+\.example\/properties\/\d+$/.test(url)),JSON.stringify(urls));
 assert.doesNotMatch(text,/\|[^\n]*\|\s*—\s*\|/,'no advert row is emitted with a missing Source');
};

// UK feedback regression: exactly two bedrooms, rent only, <= £1,200/month.
const ukRequest='Caut un apartament de închiriat în West Thurrock cu 2 dormitoare, maximum £1,200 pe lună';
assert.equal(propertyRequest(ukRequest).bedrooms,2);
assert.equal(propertyRequest(ukRequest).budget.value,1200);
const uk=[
 listing({id:154000001,price:1150}),
 listing({id:154000002,beds:1,price:1100}),
 listing({id:154000003,price:1250}),
 listing({id:154000004,price:230000,mode:'sale',period:''}),
 listing({id:154000005,price:1100,period:'',mode:'rent'}),
 listing({id:154000006,price:1100,period:'',mode:'rent',nightInTitle:true}),
 listing({id:154000007,price:1250,period:'',mode:'rent'})
];
const ukAssessment=propertyAssessment(ukRequest,uk.map(item=>item.source));
assert.deepEqual(ukAssessment.matched.map(row=>row.url),[uk[0].url],'only the requested two-bedroom rental within the monthly cap is confirmed');
assert.deepEqual(ukAssessment.uncertain.map(item=>item.row.url),[uk[4].url,uk[6].url],'unknown price period remains a candidate, never a match — even above the numeric cap');
assert.ok(ukAssessment.rejected.some(item=>item.row.url===uk[1].url&&item.reasons.includes('bedrooms')),'one-bedroom advert is rejected for a two-bedroom request');
assert.ok(ukAssessment.rejected.some(item=>item.row.url===uk[2].url&&item.reasons.includes('price')),'over-budget rent is rejected');
assert.ok(ukAssessment.rejected.some(item=>item.row.url===uk[3].url&&item.reasons.includes('mode')),'a sale advert cannot match a rental request');
assert.ok(ukAssessment.rejected.some(item=>item.row.url===uk[5].url&&item.reasons.includes('period')),'nightly rent cannot match a monthly budget');
const ukAnswer=propertyAnswer({message:ukRequest,assessment:ukAssessment,lang:'ro'});
assert.match(ukAnswer,/1 confirmate, 2 de confirmat, 4 care nu corespund/);
assertAllSourcesClickable(ukAnswer,7);
const ukList=propertyStructuredList(ukAssessment,'ro');
assert.equal(ukList.type,'property');
assert.deepEqual(ukList.counts,{matched:1,uncertain:2,rejected:4});
assert.equal(ukList.rows.length,7);
assert.equal(ukList.rows.find(row=>row.status==='matched').url,uk[0].url);
assert.ok(ukList.rows.filter(row=>row.price>1200).every(row=>row.status!=='matched'),'no price above the requested cap appears as a match in the structured list');
assert.ok(ukList.rows.every(row=>row.url.startsWith('https://')),'the structured list has a source URL for every advert');

// Romania sale feedback regression: “2 camere” is compared as two rooms, and
// asking prices above EUR 120,000 are never placed in the matched group.
const florestiRequest='Apartament 2 camere de vânzare în Florești, maxim 120.000 euro';
const floresti=[105000,110000,119000,129000,149000].map((price,index)=>listing({
 id:254000001+index,beds:1,rooms:2,price,currency:'EUR',mode:'sale',period:'',location:'Florești',country:'RO'
}));
const florestiAssessment=propertyAssessment(florestiRequest,floresti.map(item=>item.source));
assert.equal(propertyRequest(florestiRequest).rooms,2);
assert.deepEqual(florestiAssessment.matched.map(row=>row.price),[105000,110000,119000]);
assert.deepEqual(florestiAssessment.rejected.map(item=>item.row.price),[129000,149000]);
assert.ok(florestiAssessment.rejected.every(item=>item.reasons.includes('price')));
const florestiAnswer=propertyAnswer({message:florestiRequest,assessment:florestiAssessment,lang:'ro'});
assert.match(florestiAnswer,/apartament · 2 camere · 1 dormitor/,'local room-count wording stays distinct from bedroom count');
assertAllSourcesClickable(florestiAnswer,5);
const florestiList=propertyStructuredList(florestiAssessment,'ro');
assert.ok(florestiList.rows.filter(row=>row.price>120000).every(row=>row.status==='rejected'));
assert.ok(florestiList.rows.every(row=>row.details_text.includes('2 camere · 1 dormitor')));

// Cluj rental cap regression: €670/€700 monthly offers cannot enter the match
// table for a €500/month request.
const clujRequest='Apartament 2 camere de închiriat în Cluj-Napoca, maximum 500 euro pe lună';
const cluj=[430,500,670,700].map((price,index)=>listing({
 id:354000001+index,beds:1,rooms:2,price,currency:'EUR',mode:'rent',period:'month',location:'Cluj-Napoca',country:'RO'
}));
const clujAssessment=propertyAssessment(clujRequest,cluj.map(item=>item.source));
assert.deepEqual(clujAssessment.matched.map(row=>row.price),[430,500]);
assert.deepEqual(clujAssessment.rejected.map(item=>item.row.price),[670,700]);
assert.ok(clujAssessment.rejected.every(item=>item.reasons.includes('price')));

// A hub/widget-shaped schema record is not a source for a particular advert.
const hubUrl='https://agency.example/property-to-rent/west-thurrock.html';
const hubAssessment=propertyAssessment(ukRequest,[{url:hubUrl,pageFetchStatus:'fetched',propertyOffers:[{
 url:hubUrl,evidencePage:hubUrl,title:'2 bedroom flat to rent in West Thurrock',kind:'flat',mode:'rent',bedrooms:2,price:900,currency:'GBP',period:'month'
}]}]);
assert.equal(hubAssessment.matched.length+hubAssessment.uncertain.length+hubAssessment.rejected.length,0);
assert.equal(hubAssessment.unverified[0].reasons[0],'page_not_individual_advert');
assert.equal(propertyStructuredList(hubAssessment,'ro').rows.length,0);

// Link discovery ignores script callbacks, phone links, iframe contents and
// unverified child anchors; titles exposed to the phone are compact listing text.
const dirtyHubHtml=`<html><script>goog_report_conversion('tel:012345');</script>
 <iframe src="/properties/454000001">2 bedroom flat for sale in Florești €100,000</iframe>
 <a href="tel:012345">Call now</a>
 <a href="/goog_report_conversion/properties/454000002">Apartment for sale in Florești</a>
 <div class="card"><a href="/properties/454000003?utm_source=feed">2 bedroom apartment for sale in Florești</a><span>€105,000</span></div></html>`;
const htmlDetails=extractPropertyDetailLinksFromHtml(dirtyHubHtml,'https://portal.example/property-for-sale/Floresti.html');
assert.deepEqual(htmlDetails.map(row=>row.url),['https://portal.example/properties/454000003']);
assert.doesNotMatch(JSON.stringify(htmlDetails),/goog_report_conversion|tel:|iframe/i);
const snippetDetails=extractPropertyDetailLinksFromSources([{
 url:'https://www.rightmove.co.uk/property-for-sale/Floresti.html',title:'Apartments for sale in Florești',providers:['Tavily'],
 snippets:[
  'Featured: [2 bedroom apartment, Florești €105,000](https://www.rightmove.co.uk/properties/554000001#/?channel=RES_BUY) and /properties/554000002 2 bedroom flat Florești €110,000',
  `goog_report_conversion('tel:012345') <iframe src="https://www.rightmove.co.uk/properties/554000003">2 bedroom flat for sale Florești</iframe>`
 ]
}]);
assert.deepEqual(snippetDetails.map(row=>row.url),[
 'https://www.rightmove.co.uk/properties/554000001','https://www.rightmove.co.uk/properties/554000002'
]);
assert.deepEqual(snippetDetails.map(row=>row.title),[
 '2 bedroom apartment, Florești €105,000','2 bedroom flat Florești €110,000'
]);
assert.doesNotMatch(JSON.stringify(snippetDetails),/goog_report_conversion|tel:|iframe/i);
const noisyDiscovery=propertyDiscoveryLinks('Apartament de vânzare în Florești, maxim 120.000 euro',[
 {url:'https://homes.example/properties/654000001',title:'Apartament de vânzare în Florești €105.000',snippets:['anunț individual']},
 {url:'https://homes.example/goog_report_conversion/properties/654000002',title:'Apartament de vânzare în Florești',snippets:['anunț']},
 {url:'https://homes.example/search/',title:'Apartament de vânzare în Florești',snippets:['search']},
 {url:'https://homes.example/properties/654000003',title:'Apartament de vânzare în Florești',snippets:['<iframe>tel:012345</iframe> anunț'] ,pageFetchStatus:'parent_anchor_lead'},
 {url:'https://homes.example/properties/654000004',title:'Apartament de vânzare în Cluj',snippets:['Cluj']}
]);
assert.deepEqual(noisyDiscovery.map(row=>row.url),['https://homes.example/properties/654000001']);
const cleanReply=propertyDiscoveryReply([
 {title:'<iframe>unrelated</iframe> 2 bedroom flat for sale Florești goog_report_conversion tel:0123',url:'https://homes.example/properties/654000001'},
 {title:'wrong scheme',url:'tel:0123'},
 {title:'bad credentials',url:'https://user:pass@homes.example/properties/654000002'}
],'ro');
assert.match(cleanReply,/2 bedroom flat for sale Florești/);
assert.doesNotMatch(cleanReply,/goog_report_conversion|tel:|iframe|user:pass/);
assert.equal((cleanReply.match(/https:\/\//g)||[]).length,1,'only a safe clickable HTTPS page is exposed');

// The Worker returns the same deterministic assessment as both the full answer
// and the dedicated structured list. This uses synthetic local fixtures only.
{
 const apiListings=[listing({id:754000001,price:1150}),listing({id:754000002,beds:1,price:1100}),listing({id:754000003,price:1250})];
 const priorFetch=globalThis.fetch;
 globalThis.fetch=async(input,options={})=>{
  const url=typeof input==='string'?input:input.url;
  if(url==='https://api.exa.ai/search')return Response.json({results:apiListings.map(item=>({url:item.url,title:item.name,highlights:[item.name]}))});
  if(url.endsWith('/robots.txt'))return new Response('User-agent: *\nAllow: /');
  const page=apiListings.find(item=>item.url===url);
  if(page)return new Response(htmlOf(page.data),{headers:{'content-type':'text/html; charset=utf-8'}});
  throw Error('Unexpected offline fixture URL: '+url);
 };
 try{
  const response=await worker.fetch(new Request('https://app.example/api/chat',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({
   module:'assistant',language:'ro',message:ukRequest
  })}),{EXA_API_KEY:'test',AI:{run:async()=>{throw Error('Property answer must be evidence-only')}}});
  const data=await response.json();
  assert.equal(response.status,200);
  assert.equal(data.commerce_listing_count,1);
  assert.equal(data.commerce_filter_summary.matched,1);
  assert.equal(data.commerce_filter_summary.rejected,2);
  assert.equal(data.structured_list?.type,'property');
  assert.deepEqual(data.structured_list.rows.map(row=>row.status),['matched','rejected','rejected']);
  assert.ok(data.structured_list.rows.every(row=>row.url.startsWith('https://')));
  assertAllSourcesClickable(data.reply,3);
 }finally{globalThis.fetch=priorFetch}
}

// Exercise the actual mobile structured-list card renderer with a tiny DOM
// shim: every rendered advert has an HTTPS source action; invalid links vanish.
{
 const source=readFileSync(new URL('./index.js',import.meta.url),'utf8');
 const displayedVersion=source.match(/const APP = Object\.freeze\(\{[\s\S]*?version: "(1\.0\.\d+)"/);
 assert.equal(displayedVersion?.[1],'1.0.207','the installed APK must no longer display the stale 1.0.206 interface version');
 const start=source.indexOf('function appendStructuredPropertyCards(');
 const end=source.indexOf('function answerExceedsFourLines',start);
 assert.ok(start>=0&&end>start,'structured property list renderer exists');
 class Element{
  constructor(tag){this.tagName=tag.toUpperCase();this.children=[];this.style={};this.textContent='';this.className='';}
  append(...items){this.children.push(...items)}
 }
 const document={createElement:tag=>new Element(tag)};
 const renderer=new Function('document','state','dialogText',source.slice(start,end)+'\nreturn appendStructuredPropertyCards;')(
  document,{language:'ro'},(ro,en)=>ro
 );
 const host=new Element('div');
 assert.equal(renderer(host,{list:{type:'property',rows:[
  {status:'matched',status_label:'Potrivire confirmată',title:'Apartament 2 camere',price_text:'EUR 105.000',details_text:'2 camere · 1 dormitor',url:'https://homes.example/properties/854000001'},
  {status:'uncertain',status_label:'De confirmat',title:'Fără perioadă',reason_text:'perioada prețului',url:'http://unsafe.example/property/854000002'},
  {status:'rejected',status_label:'Nu corespunde',title:'Peste plafon',price_text:'EUR 129.000',reason_text:'prețul',url:'https://user:pass@homes.example/properties/854000003'},
  {status:'rejected',status_label:'Nu corespunde cerinței',title:'Peste plafon',price_text:'EUR 129.000',reason_text:'prețul',url:'https://homes.example/properties/854000004'}
 ]}}),true);
 assert.equal(host.children.length,2,'unsafe or malformed sources do not produce unverifiable listing cards');
 const card=host.children[0];
 assert.ok(card.children.some(child=>child.textContent==='Potrivire confirmată'));
 const link=card.children.find(child=>child.tagName==='A');
 assert.equal(link.href,'https://homes.example/properties/854000001');
 assert.equal(link.textContent,'Deschide anunțul ↗');
 const rejected=host.children[1];
 assert.ok(rejected.children.some(child=>child.textContent==='Motiv: prețul'),'rejected rows explain the contradiction instead of asking the user to verify it');
}

console.log('PASS property phone regression: strict bedrooms/price, consistent answer + structured list, clickable advert sources, clean discovery links');
