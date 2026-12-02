// Bounded, robots-checked public source inspection; no search APIs or transport.
import {createVehicleRobotsChecker} from '../vehicle_crawl_policy.mjs';
if(!process.argv.includes('--allow-network'))process.exit(0);
const urls=['https://housesforsaletorent.co.uk/flats-to-rent/essex/grays/','https://housesforsaletorent.co.uk/property/to-rent/2-bedroom-flat-to-rent-in-argent-street-argent-street-grays-rm17/10370844/'];
const allowed=createVehicleRobotsChecker();
for(const url of urls){
 try{
  if(!await allowed(url)){console.log('::notice title=Property diagnostics::'+JSON.stringify({url,allowed:false}));continue}
  const r=await fetch(url,{headers:{'User-Agent':'PocketAIBot','Accept':'text/html'},redirect:'manual',signal:AbortSignal.timeout(15000)});const body=await r.text();
  const schemas=[...body.matchAll(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)].slice(0,5).map(m=>{try{const x=JSON.parse(m[1]);return {type:x['@type'],keys:Object.keys(x),data:JSON.stringify(x).slice(0,900)}}catch{return {bad:true}}});
  const parts=['<h1','Property Details','Market Status','Bedrooms','£1,250','Previous','Enquire Now'].map(k=>{const i=body.indexOf(k);return i<0?null:body.slice(Math.max(0,i-150),i+1100).replace(/\s+/g,' ')});
  const anchors=[...body.slice(0,350000).matchAll(/<a\b[^>]*href=["']([^"']*\/property\/(?:to-rent|for-sale)\/[^"']+)["']/gi)].slice(0,4).map(x=>x[1]);
  const out={url,status:r.status,bytes:body.length,schemas,parts,anchors};console.log('::notice title=Property diagnostics::'+JSON.stringify(out).replace(/%/g,'%25').replace(/\r/g,'%0D').replace(/\n/g,'%0A'));
 }catch(e){console.log('::notice title=Property diagnostics::'+JSON.stringify({url,error:e.name}))}
}
