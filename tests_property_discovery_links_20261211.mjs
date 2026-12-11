import assert from 'node:assert/strict';
import {propertyDiscoveryLinks,propertyDiscoveryReply} from './property_listing_evidence.mjs';
// REPORTED 2026-12-11 on the phone: "la imobiliare, doar prezintă ce să caute,
// fără rezultate". Automatic reading is limited to operator-authorised hosts,
// so an uncovered area ends with an empty table. The retrieved pages are real
// and must be shown as pages to open — never as priced rows.
const sources=[
 {url:'https://www.rightmove.co.uk/property-for-sale/West-Thurrock.html',title:'Houses for sale in West Thurrock - Rightmove',snippets:['houses for sale West Thurrock']},
 {url:'https://www.rightmove.co.uk/properties/154000111',title:'3 bed house for sale in West Thurrock',snippets:['West Thurrock £325,000']},
 {url:'https://www.zoopla.co.uk/for-sale/property/west-thurrock/',title:'Properties for sale in West Thurrock - Zoopla',snippets:['for sale West Thurrock']},
 {url:'https://www.zoopla.co.uk/to-rent/flats/west-thurrock/',title:'Flats to rent in West Thurrock - Zoopla',snippets:['to rent flat West Thurrock']},
 {url:'https://www.onthemarket.com/for-sale/property/west-thurrock/',title:'Property for sale in West Thurrock | OnTheMarket',snippets:['for sale West Thurrock']},
 {url:'https://www.colubrid.co.uk/property/2-bedroom-flat-high-street-grays-rm17',title:'2 bedroom flat, High Street, Grays',snippets:['flat Grays']},
 {url:'https://en.wikipedia.org/wiki/West_Thurrock',title:'West Thurrock - Wikipedia',snippets:['village in Essex']},
 {url:'https://www.facebook.com/groups/thurrockproperty',title:'Thurrock property for sale',snippets:['house West Thurrock']},
 {url:'https://www.rightmove.co.uk/property-for-sale/West-Thurrock.html',title:'Duplicate of the same hub page',snippets:['houses for sale West Thurrock']}
];

// 1. Sale query: area, transaction filter, one link per host and no junk.
const sale=propertyDiscoveryLinks('Case de vânzare în zona West Thurrock',sources);
assert.ok(sale.length>0,'a real retrieved page must be listed');
assert.ok(sale.every(l=>/west thurrock/i.test(l.url.replace(/[-_/]/g,' '))||l.kind==='detail'),'every page belongs to the requested area');
assert.ok(!sale.some(l=>/wikipedia|facebook/.test(l.host)),'encyclopaedia and social groups are not property pages');
assert.ok(!sale.some(l=>/to-rent/.test(l.url)),'a rental page is not offered for a sale query');
for(const host of new Set(sale.map(l=>l.host)))assert.ok(sale.filter(l=>l.host===host).length<=2,'at most two pages per host: '+host);
assert.equal(new Set(sale.map(l=>l.url)).size,sale.length,'duplicate URLs collapse');
assert.equal(sale[0].kind,'detail','an individual advert comes before hub pages');
assert.ok(!sale.some(l=>l.host==='colubrid.co.uk'),'an advert in another town is not a substitute result');
assert.ok(!/£|\bGBP\b/.test(propertyDiscoveryReply(sale,'ro')),'no price may be invented in the discovery list');

// 2. Rent query keeps rental pages and drops sale pages.
const rent=propertyDiscoveryLinks('Apartamente de închiriat în West Thurrock',sources);
assert.ok(rent.length>0);
assert.ok(rent.every(l=>/to-rent|to rent/i.test(l.url+' '+l.title)),'rental discovery only');
assert.ok(!rent.some(l=>/for-sale|property-for-sale/.test(l.url)),'sale pages excluded');

// 3. Reply text stays honest and localized.
const ro=propertyDiscoveryReply(sale,'ro');
assert.match(ro,/Pagini reale găsite/);
assert.match(ro,/prețul și disponibilitatea se confirmă doar deschizând anunțul/);
assert.match(ro,/\[3 bed house for sale in West Thurrock\]\(https:\/\/www\.rightmove\.co\.uk\/properties\/154000111\)/);
assert.match(propertyDiscoveryReply(sale,'en'),/Real pages found/);
assert.match(propertyDiscoveryReply(sale,'ca'),/Pàgines reals trobades/);
assert.equal(propertyDiscoveryReply([],'ro'),'','no links, no section');

// 4. A location-less query may list general property pages.
const general=propertyDiscoveryLinks('Apartamente de vânzare',sources);
assert.ok(general.length>0,'without a place the pages are still usable');

// 5. The Worker shows the list only when no verified row exists.
const {default:worker}=await import('./backend.js');
const previous=globalThis.fetch;
globalThis.fetch=async(input,opts)=>{
 const u=typeof input==='string'?input:input.url;
 if(u==='https://api.exa.ai/search'||u==='https://api.tavily.com/search')return Response.json({results:sources.slice(0,5).map(x=>({url:x.url,title:x.title,highlights:x.snippets}))});
 throw Error('no page is read in this fixture: '+u);
};
try{
 const response=await worker.fetch(new Request('https://app.example/api/chat',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({module:'assistant',language:'ro',message:'Case de vânzare în zona West Thurrock'})}),{EXA_API_KEY:'test',TAVILY_API_KEY:'test',AI:{run:async()=>{throw Error('No generated listings')}}});
 const data=await response.json();
 assert.equal(data.status,'success');
 assert.equal(data.commerce_listing_count,0,'no verified rows in this fixture');
 assert.ok(data.commerce_discovery_link_count>0,'the answer must not be an empty dead end');
 assert.match(data.reply,/Pagini reale găsite/);
 // 2026-12-11: the empty-dead-end sentence is gone; the count line states
 // plainly that no page could be read, and the real pages stay listed.
 assert.match(data.reply,/niciuna nu a putut fi citită automat/,'the access limitation is named');
 assert.deepEqual(data.sources,[],'sources keep meaning "checked advert" — no unverified page may enter it');
 assert.ok(Array.isArray(data.discovery_links)&&data.discovery_links.length>0,'pages to open travel in their own field');
 assert.doesNotMatch(data.reply,/GBP \d/,'no invented prices in the discovery answer');
}finally{globalThis.fetch=previous}
console.log('PASS property discovery links: real pages instead of an empty dead end, area/transaction filtered, no invented prices');
