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
 const result={url,status:response.status,bytes:body.length,schemas,extractCount:extractVehicleListings(body,url).length,extracted:extractVehicleListings(body,url).map(x=>({seller:x.seller,phonePresent:!!x.phone,location:x.address,country:x.country})),firstLink:body.slice(Math.max(0,body.indexOf('/buy/listing/21378218')-160),body.indexOf('/buy/listing/21378218')+160),listingAnchors:[...body.slice(0,350000).matchAll(/<a\b[^>]*href=[\"'][^\"']*\/buy\/listing\/[^\"']*[\"'][^>]*>/gi)].slice(0,3).map(x=>({tag:x[0].slice(0,400),body:body.slice(x.index+x[0].length,body.indexOf('</a>',x.index)).replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').slice(0,1000)})),factAreas:['Mileage','Fuel','Gearbox'].map(word=>{const idx=body.indexOf('>'+word+'<');return idx<0?null:body.slice(Math.max(0,idx-180),idx+900).replace(/\s+/g,' ')}),sellerArea:body.indexOf('About the seller')>=0?body.slice(body.indexOf('About the seller')-200,body.indexOf('About the seller')+3500).replace(/\s+/g,' ').slice(0,3500):null,linkOffset:body.indexOf('/buy/listing/21378218'),yearOffset:body.indexOf('2013 BMW'),links:vehicleDetailLinks(body,url,'BMW seria 5 fabricație 2012-2015, de vânzare în UK').length,anchor:anchor?.replace(/\s+/g,' ').slice(0,1200)||null};
 console.log('::notice title=Publisher vehicle structure::'+JSON.stringify(result).replace(/%/g,'%25').replace(/\r/g,'%0D').replace(/\n/g,'%0A'));
}
