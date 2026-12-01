// Bounded public structure inspection, robots checked. No search/transport.
import {createVehicleRobotsChecker} from '../vehicle_crawl_policy.mjs';
import {extractVehicleListings} from '../vehicle_listing_evidence.mjs';
if(!process.argv.includes('--allow-network'))process.exit(0);
const url='https://www.thornburycarcentre.co.uk/details/used-car-in-thornbury/bmw/5series/2.0-520d-se-auto-euro-6-ss-4dr/1778562/';
if(!await createVehicleRobotsChecker()(url)){console.log('::notice title=Dealer schema::'+JSON.stringify({allowed:false}));process.exit(0)}
try{
 const r=await fetch(url,{redirect:'manual',headers:{'User-Agent':'PocketAIBot','Accept':'text/html'},signal:AbortSignal.timeout(10000)});
 const body=await r.text();const schemas=[];
 for(const m of body.slice(0,350000).matchAll(/<script\b[^>]*type\s*=\s*["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)){
  try{const node=JSON.parse(m[1]);for(const x of (Array.isArray(node)?node:[node]))schemas.push({type:x?.['@type'],keys:Object.keys(x||{}),url:x.url||null,id:x['@id']||null,name:x.name||null,offersKeys:x.offers?Object.keys(x.offers):[],offerUrl:x.offers?.url||null})}catch{}
 }
 const result={status:r.status,bytes:body.length,schemas,extracted:extractVehicleListings(body,url).length};
 console.log('::notice title=Dealer schema::'+JSON.stringify(result).replace(/%/g,'%25').replace(/\r/g,'%0D').replace(/\n/g,'%0A'));
}catch(e){console.log('::notice title=Dealer schema::'+JSON.stringify({error:e.name}))}
