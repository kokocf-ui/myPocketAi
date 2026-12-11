import assert from 'node:assert/strict';
import {extractPropertyOffers,propertyRequest,propertyRows,propertyReply,classifyPropertyUrl} from './property_listing_evidence.mjs';
// REPORTED 2026-12-11: "până ieri îmi găsea anunțuri, doar că ori nu avea link
// către pagina agentului, ori îmi afișa un link care prezenta pagina, nu
// anunțul. De ieri nu mai găsește nimic." Root cause: an offer.url pointing at
// the agent discarded the whole advert, and every offer had to share the page
// URL, so a page whose structured data carries the advert's canonical address
// produced nothing.
const page='https://agency.example/property/3-bed-house-west-thurrock/';
const advert='https://agency.example/property/3-bed-house-west-thurrock-158036/';
const listing={ '@type':'RealEstateListing',
 name:'3 bedroom house for sale in West Thurrock',
 itemOffered:{'@type':'House',numberOfBedrooms:3,numberOfBathroomsTotal:2,
  address:{streetAddress:'12 Example Road',addressLocality:'West Thurrock',postalCode:'RM20 1AA',addressCountry:'GB'}},
 offers:{'@type':'Offer',price:325000,priceCurrency:'GBP',businessFunction:'Sell',seller:{name:'Example Agent',telephone:'01708 000000'}}};
const wrap=data=>`<html><head><title>${data.name}</title></head><body><h1>${data.name}</h1><script type="application/ld+json">${JSON.stringify(data)}</script></body></html>`;

// 1. The offer link points at the agent, not at the advert. Yesterday this
// discarded the advert; now the advert stays and the link is the page itself.
{
 const data=structuredClone(listing);
 data.url=page;
 data.offers.url='https://agency.example/contact-us/';
 const rows=extractPropertyOffers(wrap(data),page);
 assert.equal(rows.length,1,'an agent contact link must not delete the advert');
 assert.equal(rows[0].url,page,'the link opens the advert page');
 assert.equal(rows[0].price,325000);
}

// 2. Tracking parameters / canonical advert address: the advert link is the
// canonical one, never the URL with the marketing parameters.
{
 const data=structuredClone(listing);
 data.url=advert;
 const html=`<html><head><link rel="canonical" href="${advert}"></head><body><script type="application/ld+json">${JSON.stringify(data)}</script></body></html>`;
 const rows=extractPropertyOffers(html,page+'?utm_source=newsletter');
 assert.equal(rows.length,1);
 assert.equal(rows[0].url.replace(/\/$/,''),advert.replace(/\/$/,''),'the advert link is used, not the fetched URL');
 assert.equal(rows[0].evidencePage,page+'?utm_source=newsletter','provenance stays the page we really read');
}

// 3. A page describing another advert is never inherited.
{
 const data=structuredClone(listing);
 data.url='https://agency.example/property/other-house-999999/';
 assert.equal(extractPropertyOffers(wrap(data),page).length,0,'related-listing markup is not this page\'s advert');
}

// 4. Details and link reach the answer as the user asked: "3 dormitoare, 2 băi"
// and a link that opens the advert.
{
 const data=structuredClone(listing);
 data.url=page;
 const sources=[{url:page,pageFetchStatus:'fetched',propertyOffers:extractPropertyOffers(wrap(data),page)}];
 const message='Case de vânzare cu 3 dormitoare în zona West Thurrock';
 const rows=propertyRows(message,sources);
 assert.equal(rows.length,1,JSON.stringify(rows));
 const reply=propertyReply(rows,'ro',message);
 assert.match(reply,/3 dormitoare/);
 assert.match(reply,/2 băi/);
 assert.match(reply,/\[\]|agency\.example/);
 assert.ok(reply.includes('(https://agency.example/property/3-bed-house-west-thurrock/)'),'the source cell opens the advert');
 assert.doesNotMatch(reply,/\| 3 \| 2 \|/,'a bare "3 2" is never printed');
 assert.ok(!/contact-us/.test(reply),'the agent contact page never becomes the advert link');
 const english=propertyReply(rows,'en',message);
 assert.match(english,/3 bedrooms/);assert.match(english,/2 bathrooms/);
}

// 5. Unknown type/transaction is a fact to confirm, not a reason to hide the
// advert (yesterday such rows vanished from every view).
{
 const data={'@type':'RealEstateListing',url:page,name:'Property in West Thurrock',
  itemOffered:{'@type':'Residence',numberOfBedrooms:3,address:{addressLocality:'West Thurrock',addressCountry:'GB'}},
  offers:{price:300000,priceCurrency:'GBP'}};
 const sources=[{url:page,pageFetchStatus:'fetched',propertyOffers:extractPropertyOffers(wrap(data),page)}];
 const message='Case de vânzare cu 3 dormitoare în zona West Thurrock';
 const rows=propertyRows(message,sources);
 assert.equal(rows.length,0,'a conflicting/unstated type is not a confirmed match');
 const {propertyAssessment,propertyCandidateReply}=await import('./property_listing_evidence.mjs');
 const assessment=propertyAssessment(message,sources);
 const candidate=propertyCandidateReply(assessment.uncertain,'ro');
 assert.match(candidate,/NU potriviri confirmate/,'the advert stays visible as a candidate to confirm');
 // 2026-12-11: the page slug says "house", so the home type is no longer the
 // missing fact; what the page never states is the transaction, and that is
 // exactly what "de confirmat" names.
 assert.match(candidate,/tipul tranzacției/);
 assert.match(candidate,/casă · 3 dormitoare · West Thurrock/,'type comes from the page slug, not from a guess');
}

console.log('PASS property regression: agent links and canonical addresses no longer delete adverts; "3 dormitoare, 2 băi" and the advert link reach the answer');
