// One public, robots-permitted example; no API credentials or search calls.
import {extractVehicleListings,matchingVehicleListings} from '../vehicle_listing_evidence.mjs';
if(!process.argv.includes('--allow-network')){console.log('Not run without --allow-network');process.exit(0)}
const url='https://motoring.today/used-cars/bmw/5-series/2015-bmw-5-series-525d-se-auto-vu15ezx';
try{
 const r=await fetch(url,{signal:AbortSignal.timeout(20000),redirect:'manual',headers:{'Accept':'text/html'}});
 const html=await r.text(),schema=[];
 for(const m of html.matchAll(/<script\b[^>]*\btype\s*=\s*["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script\s*>/gi)){
  try{
   const data=JSON.parse(m[1]),nodes=Array.isArray(data)?data:[data];
   for(const n of nodes)if(n&&typeof n==='object')schema.push({type:n['@type'],keys:Object.keys(n).slice(0,40),hasMatchingUrl:n.url===url,hasOffer:!!n.offers,offerKeys:n.offers?Object.keys(n.offers).slice(0,20):[],offset:m.index});
  }catch{}
 }
 const rows=extractVehicleListings(html,url);
 const result={status:r.status,bytes:Buffer.byteLength(html),schema,extractCount:rows.length,matchCount:matchingVehicleListings('Caută BMW seria 5, fabricație 2012 și 2015, de vânzare în UK',[{vehicleListings:rows}]).length,yearKinds:rows.map(r=>({productionYear:!!r.year,modelYear:!!r.modelYear,countryPresent:!!r.country})),matchingSource:rows.every(row=>row.url===url)};
 console.log('::notice title=Listing structure diagnostic::'+JSON.stringify(result));
}catch(e){console.log('::notice title=Listing structure diagnostic::'+JSON.stringify({error:e.name}));process.exitCode=1}
