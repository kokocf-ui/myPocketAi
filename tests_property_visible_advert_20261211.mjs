// Live probe 2026-12-11 (run 48848516390) showed the real gap: pages that ARE
// readable but carry no schema.org advert at all.
//   olx.ro        -> HTTP 200, 3 JSON-LD blocks, 20 price literals, 0 RealEstateListing
//   dexters / rightmove / onthemarket -> page read, no structured offer
// Those pages produced zero rows, so the phone showed only links. This locks the
// generic extractor that reads ONE advert from the block around its own heading,
// and the two matching fixes the same probe exposed:
//   * "Cluj-Napoca" must match a page saying "Cluj Napoca" (3 real adverts were
//     rejected for a hyphen);
//   * a nightly holiday let contradicts a monthly rent instead of staying
//     "de confirmat".
import assert from 'node:assert/strict';
import {extractPropertyOffers,extractVisiblePropertyAdvert,propertyAssessment,propertyAnswer} from './property_listing_evidence.mjs';

const rentPage=(body,url='https://www.dexters.co.uk/property-for-rent/flat-to-rent-in-grays/288497')=>`<html><head>
<title>2 bedroom flat to rent in Grays, RM17 - Dexters</title></head><body>${body}</body></html>`;

// 1. One advert, one asking price, a deposit next to it: the deposit is not the price.
{
 const html=rentPage('<div class="cookie">We use cookies</div><h1>2 bedroom flat to rent in Grays, RM17</h1><div class="price">£1,500 pcm</div><div>Deposit £1,730</div><p>Bright 2 bedroom flat, 62 m2.</p>');
 const [row]=extractVisiblePropertyAdvert(html,'https://www.dexters.co.uk/property-for-rent/flat-to-rent-in-grays/288497');
 assert.ok(row,'a readable advert page yields a row');
 assert.equal(row.price,1500);assert.equal(row.currency,'GBP');assert.equal(row.period,'month');
 assert.equal(row.kind,'flat');assert.equal(row.bedrooms,2);assert.equal(row.area,62);
 assert.equal(row.mode,'rent');assert.equal(row.evidencePage,row.url,'the advert page is the evidence');
 assert.equal(row.evidenceFormat,'html-visible-advert');
}

// 2. Romanian portals: dotted thousands, RON, "Preț:", plus a notary fee.
{
 const html='<html><head><title>Apartament 3 camere de vânzare Florești</title></head><body><h1>Apartament 3 camere de vânzare Florești, Cluj</h1><div>Preț: 550.000 RON</div><div>Taxa notarială 3.000 RON</div></body></html>';
 const [row]=extractVisiblePropertyAdvert(html,'https://www.imopedia.ro/anunt/apartament-3-camere-floresti');
 assert.equal(row.price,550000,'1.500 style separators are not 1.5');
 assert.equal(row.currency,'RON');assert.equal(row.kind,'flat');
 assert.equal(row.rooms,3,'a Romanian advert counts rooms, not bedrooms');
 assert.equal(row.bedrooms,null);assert.equal(row.mode,'sale');
}

// 3. Everything ambiguous is refused: a list page, two adverts in one block, an
// unstated transaction, a withdrawn advert, and no heading at all.
{
 const list='<html><body><h1>Apartamente de închiriat Cluj-Napoca</h1><div>1.200 RON</div><div>1.400 RON</div><div>1.600 RON</div></body></html>';
 assert.deepEqual(extractVisiblePropertyAdvert(list,'https://portal.example/apartamente-de-inchiriat-cluj'),[],'a price list is not an advert');
 const twoPrices=rentPage('<h1>Flat to rent in Grays</h1><div>£1,200 pcm</div><div>£1,600 pcm</div>');
 assert.deepEqual(extractVisiblePropertyAdvert(twoPrices,'https://x.example/flat-grays'),[],'two asking prices stay ambiguous');
 const noTransaction=rentPage('<h1>Property in Grays</h1><div>£1,500</div>');
 assert.deepEqual(extractVisiblePropertyAdvert(noTransaction,'https://x.example/property-grays'),[],'no transaction, no advert');
 const withdrawn=rentPage('<h1>Flat to rent in Grays</h1><div>Let agreed</div><div>£1,500 pcm</div>');
 assert.deepEqual(extractVisiblePropertyAdvert(withdrawn,'https://x.example/flat-grays'),[],'a withdrawn advert is not a result');
 assert.deepEqual(extractVisiblePropertyAdvert('<div>£1,500 pcm</div>','https://x.example/x'),[],'a price without a heading proves nothing');
 // The fallback only runs when nothing structured exists.
 const jsonLd=`<script type="application/ld+json">${JSON.stringify({'@type':'RealEstateListing',url:'https://x.example/flat-grays',name:'Flat to rent',offers:{price:1400,priceCurrency:'GBP'}})}</script>`;
 const structured=extractPropertyOffers(jsonLd+rentPage('<h1>Flat to rent in Grays</h1><div>£1,500 pcm</div>'),'https://x.example/flat-grays');
 assert.equal(structured.length,1);
 assert.equal(structured[0].evidenceFormat,'jsonld','structured data wins over the generic reading');
 assert.equal(structured[0].price,1400);
}

// 4. Place matching ignores hyphens and diacritics (three real adverts were
// rejected in the live probe for this).
{
 const page='https://www.weltimobiliare.ro/en/apartment-2-rooms-eroilor-59293';
 const data={'@type':'RealEstateListing',url:page,name:'Apartament 2 camere de vânzare Florești',itemOffered:{'@type':'Apartment',numberOfBedrooms:2,address:{addressLocality:'Cluj Napoca',addressCountry:'RO'}},offers:{price:105000,priceCurrency:'EUR'}};
 const sources=[{url:page,pageFetchStatus:'fetched',propertyOffers:extractPropertyOffers(`<script type="application/ld+json">${JSON.stringify(data)}</script>`,page)}];
 const hyphen=propertyAssessment('Apartament 2 camere de vânzare în Cluj-Napoca, maxim 120.000 euro',sources);
 assert.equal(hyphen.matched.length,1,'"Cluj-Napoca" matches a page saying "Cluj Napoca"');
 assert.equal(hyphen.uncertain.length,0);
 const other=propertyAssessment('Apartament 2 camere de vânzare în Brașov',sources);
 assert.equal(other.rejected.length,1,'a different town is still a contradiction');
}

// 5. A nightly holiday let contradicts a monthly rent.
{
 const page='https://portal.example/apartament-2-camere-cluj-napoca';
 const html=`<html><head><title>Apartament 2 camere Cluj-Napoca</title></head><body><h1>Apartament 2 camere de închiriat Cluj-Napoca</h1><div>450 € / noapte</div></body></html>`;
 const sources=[{url:page,pageFetchStatus:'fetched',propertyOffers:extractPropertyOffers(html,page)}];
 assert.equal(sources[0].propertyOffers[0].period,'night');
 const assessment=propertyAssessment('Apartament 2 camere de închiriat în Cluj-Napoca, maxim 500 euro pe lună',sources);
 assert.equal(assessment.matched.length,0);
 assert.equal(assessment.rejected.length,1,'a per-night price is not a monthly rent');
 assert.ok(assessment.rejected[0].reasons.includes('period'));
 const answer=propertyAnswer({message:'Apartament 2 camere de închiriat în Cluj-Napoca',assessment,lang:'ro',readStats:{pagesRead:1,pagesFound:1}});
 assert.match(answer,/perioada prețului/);
}
// 6. A row whose page has no address block still shows the town from its own
// headline, and the headline satisfies the requested area (the live probe left
// these rows as "missing area" while the title said "Florești").
{
 const page='https://www.imopedia.ro/anunt/apartament-2-camere-floresti';
 const html=`<html><head><title>Apartament 2 camere de vânzare Florești, Cluj</title></head><body><h1>Apartament 2 camere de vânzare Florești, Cluj</h1><div>Preț: 105.000 EUR</div></body></html>`;
 const sources=[{url:page,pageFetchStatus:'fetched',propertyOffers:extractPropertyOffers(html,page)}];
 assert.equal(sources[0].propertyOffers.length,1);
 assert.equal(sources[0].propertyOffers[0].address,'');
 const request='Apartament 2 camere de vânzare în Florești, buget 120.000 euro';
 const assessment=propertyAssessment(request,sources);
 assert.equal(assessment.matched.length,1,'the headline names the town, so the area is not missing');
 const answer=propertyAnswer({message:request,assessment,lang:'ro',readStats:{pagesRead:1,pagesFound:1}});
 assert.match(answer,/Florești/,'the advert headline replaces an empty address');
 assert.match(answer,/EUR 105\.000/);
}
// 7. Live case: a Cluj advert whose headline names a street, not the city, must
// stay "to confirm", not be rejected as another city — and a Romanian "2 camere"
// request must accept a two-room advert that only states one bedroom.
{
 const url='https://rentola.ro/en/listings/apartament-2-camere-i-cu-parcare-i-zona-eugen-ionesco-p350b6c';
 const row={evidenceFormat:'jsonld',url,evidencePage:url,title:'Apartament 2 camere I cu parcare I zona Eugen Ionesco',
  kind:'flat',mode:'rent',price:450,currency:'EUR',period:'month',address:'',country:'RO',locality:'',rooms:2,
  bedrooms:null,bathrooms:null,area:null};
 const request='Apartament 2 camere de închiriat în Cluj-Napoca, maxim 500 euro pe lună';
 const assessment=propertyAssessment(request,[{url,pageFetchStatus:'fetched',propertyOffers:[row]}]);
 assert.equal(assessment.matched.length,0);
 assert.equal(assessment.uncertain.length,1,'a headline with no city only leaves the area to confirm');
 assert.ok(!assessment.rejected.some(x=>(x.reasons||[]).includes('location')),'a street name is not another town');
 const answer=propertyAnswer({message:request,assessment,lang:'ro',readStats:{pagesRead:1,pagesFound:1}});
 assert.match(answer,/De confirmat/);
 assert.match(answer,/zona/, 'the missing fact is named as the area');
}
// 8. A structured address that names another town still rejects the advert.
{
 const url='https://www.example.ro/anunt/123';
 const row={evidenceFormat:'jsonld',url,evidencePage:url,title:'Apartament 2 camere',kind:'flat',mode:'rent',
  price:480,currency:'EUR',period:'month',address:'Str. Memorandumului 5, Turda',country:'RO',locality:'Turda',
  rooms:2,bedrooms:null,bathrooms:null,area:null};
 const assessment=propertyAssessment('Apartament 2 camere de închiriat în Cluj-Napoca, maxim 500 euro pe lună',
  [{url,pageFetchStatus:'fetched',propertyOffers:[row]}]);
 assert.ok(assessment.rejected.some(x=>(x.reasons||[]).includes('location')),'Turda is not Cluj-Napoca');
}
console.log('PASS generic visible-advert extraction: one advert, one asking price, deposits and lists refused; place matching, headline fallback, headline-only confirmation, Romanian room counts and nightly lets fixed');
