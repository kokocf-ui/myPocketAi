// Read-only structure inspection: two public PistonHeads pages, robots checked.
// No provider keys, search calls, transport calls, or booking/contact actions.
import {createVehicleRobotsChecker} from '../vehicle_crawl_policy.mjs';
import {extractVehicleListings,vehicleDetailLinks} from '../vehicle_listing_evidence.mjs';
if(!process.argv.includes('--allow-network'))process.exit(0);
const urls=['https://www.pistonheads.com/buy/cars/bmw-5-series','https://www.pistonheads.com/buy/listing/21378218'];
const allowed=createVehicleRobotsChecker();
for(const url of urls){
 if(!await allowed(url)){console.log('::notice title=Publisher vehicle structure::'+JSON.stringify({url,robots:false}));continue}
 const response=await fetch(url,{redirect:'manual',headers:{'User-Agent':'PocketAIBot','Accept':'text/html'},signal:AbortSignal.timeout(15000)});
 if(!response.ok){console.log('::notice title=Publisher vehicle structure::'+JSON.stringify({url,status:response.status}));continue}
 const body=await response.text(),schemas=[];
 for(const m of body.slice(0,350000).matchAll(/<script\b[^>]*\btype\s*=\s*["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script\s*>/gi)){
  try{let v=JSON.parse(m[1]);for(const x of (Array.isArray(v)?v:[v]))schemas.push({type:x?.['@type'],keys:Object.keys(x||{}),name:x?.name,brand:x?.brand,offerPrice:x?.offers?.price,offerUrl:x?.offers?.url,seller:x?.offers?.seller,offers:x?.offers?Object.keys(x.offers):[]})}catch{}
 }
 const anchor=body.match(/<a\b[^>]*href=["'](?:https:\/\/www\.pistonheads\.com)?\/buy\/listing\/21378218["'][\s\S]{0,2500}?<\/a>/i)?.[0];
 const result={url,status:response.status,bytes:body.length,titleArea:(()=>{const i=body.indexOf('SpecOverview_root__');return i>0?body.slice(Math.max(0,i-2000),i).replace(/\s+/g,' ').slice(-2000):null})(),factAreas:['Mileage','Fuel','Gearbox'].map(word=>{const idx=body.indexOf('>'+word+'<');return idx<0?null:body.slice(Math.max(0,idx-200),idx+800).replace(/\s+/g,' ')}),extracted:extractVehicleListings(body,url).map(x=>({seller:x.seller,phonePresent:!!x.phone,location:x.address,country:x.country,mileage:x.mileage,fuel:x.fuel,transmission:x.transmission}))};
 console.log('::notice title=Publisher vehicle structure::'+JSON.stringify(result).replace(/%/g,'%25').replace(/\r/g,'%0D').replace(/\n/g,'%0A'));
}
