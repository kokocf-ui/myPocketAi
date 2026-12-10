import assert from 'node:assert/strict';
import {extractPropertyOffers,classifyPropertyUrl,propertyRows} from './property_listing_evidence.mjs';
const url='https://colubrid.co.uk/property/example-west-thurrock/';
// Minimal factual markup matching the LIVE PropertyHive structure inspected
// in diagnostic run48623695921. Not an archived marketing description.
const html=({mode='sale',kind='House',status='',price='',heading='',canonical=url}={})=>`<html><head><link rel="canonical" href="${canonical}"></head><body class="single-property propertyhive on-market-yes availability-${status||(mode==='sale'?'for-sale':'to-let')} department-residential-${mode==='sale'?'sales':'lettings'}"><div id="property-158036"><h2>${heading||'3 Bedroom '+kind}</h2><h1>Example Road, West Thurrock, RM20 1AA</h1><h2>${price||(mode==='sale'?'&pound;300,000 <span class="price-qualifier">Guide Price</span>':'&pound;1,500 PCM')}</h2></div><footer><h2>Other properties &pound;99,000</h2></footer></body></html>`;
for(const mode of ['sale','rent'])for(const kind of ['House','Flat']){
 const rows=extractPropertyOffers(html({mode,kind}),url);assert.equal(rows.length,1);assert.equal(rows[0].mode,mode);assert.equal(rows[0].kind,kind==='House'?'house':'flat');assert.equal(rows[0].period,mode==='rent'?'month':'');assert.equal(rows[0].price,mode==='rent'?1500:300000);assert.equal(rows[0].evidenceFormat,'propertyhive-html');
 assert.equal(propertyRows(`${kind==='House'?'Case':'Apartamente'} de ${mode==='rent'?'închiriat':'vânzare'} în West Thurrock`,[{url,pageFetchStatus:'fetched',propertyOffers:rows}]).length,1);
}
for(const status of ['sold-stc','sold','under-offer','withdrawn','let','let-agreed'])assert.equal(extractPropertyOffers(html({status}),url).length,0,status);
assert.equal(extractPropertyOffers(html({canonical:'https://colubrid.co.uk/property/different-home/'}),url).length,0);
assert.equal(extractPropertyOffers(html().replace('single-property','archive'),url).length,0);
assert.equal(extractPropertyOffers(html().replace('on-market-yes','on-market-no'),url).length,0);
assert.equal(extractPropertyOffers(html({mode:'rent',price:'&pound;1,500'}),url).length,0,'do not guess rent period');
assert.equal(extractPropertyOffers(html({heading:'Property search'}),url).length,0);
assert.equal(classifyPropertyUrl(url),'detail');
console.log('PASS PropertyHive HTML: same-URL sale/rent house/flat facts; no JSON-LD required; inactive, mismatched, archive and ambiguous-rent rejection');
