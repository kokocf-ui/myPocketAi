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
// Agency H1 can use the postal town while the document title identifies the
// smaller locality. Both must belong to this same canonical property page.
const postalTownHtml=html().replace('<head>','<head><title>Example Road, West Thurrock, Grays – Colubrid</title>').replace(/<h1>[^<]+<\/h1>/,'<h1>Example Road, Grays, RM20 1AA</h1>');
const postalRows=extractPropertyOffers(postalTownHtml,url);
assert.equal(propertyRows('Case de vânzare cu 2-3 camere în West Thurrock',[{url,pageFetchStatus:'fetched',propertyOffers:postalRows}]).length,1);
assert.equal(propertyRows('Case de vânzare cu 2-3 camere în Oxford',[{url,pageFetchStatus:'fetched',propertyOffers:postalRows}]).length,0);
console.log('PASS PropertyHive HTML: same-URL sale/rent house/flat facts; no JSON-LD required; inactive, mismatched, archive and ambiguous-rent rejection');

// End-to-end: a readable agency page must get a fetch slot even behind many
// portal results. Fetch/HTML extraction/filtering/link identity must all run.
const {default:worker}=await import('./backend.js');
const previous=globalThis.fetch;let pageReads=0;
globalThis.fetch=async(input,opts)=>{
 const u=typeof input==='string'?input:input.url;
 if(u==='https://api.exa.ai/search')return Response.json({results:[...Array.from({length:30},(_,i)=>({url:`https://portal.example/properties/${100000+i}`,title:'House property West Thurrock',highlights:['West Thurrock property']})),{url,title:'House West Thurrock',highlights:['Property West Thurrock']} ]});
 if(u==='https://colubrid.co.uk/robots.txt')return new Response('User-agent: *\nDisallow: /wp-admin/');
 if(u===url){pageReads++;return new Response(html(),{headers:{'content-type':'text/html'}})}
 throw Error('unreviewed page must not be read: '+u);
};
try{
 const response=await worker.fetch(new Request('https://app.example/api/chat',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({module:'assistant',language:'ro',message:'Case de vânzare cu 2-3 camere în zona West Thurrock',property_diagnostic:true})}),{EXA_API_KEY:'test',AI:{run:async()=>{throw Error('No generated listings')}}});
 const data=await response.json();assert.equal(data.commerce_listing_count,1,JSON.stringify(data));assert.equal(data.sources[0].url,url);assert.match(data.reply,/GBP 300\.000/,'the published price, grouped for reading');assert.equal(pageReads,1);assert.ok(data.property_diagnostic.stages.some(s=>s.url===url&&s.status==='fetched'&&s.formats.includes('propertyhive-html')));
}finally{globalThis.fetch=previous}
console.log('PASS Worker HTML pipeline: readable agency beats 30 portal hits, real fetch + deterministic HTML extraction + exact row URL');
