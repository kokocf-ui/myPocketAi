// Owner-requested bounded property incident diagnosis. No AI calls in this
// script, no transport, no credentials, no contact forms, no pagination.
import {createVehicleRobotsChecker} from '../vehicle_crawl_policy.mjs';
import {extractPropertyOffers} from '../property_listing_evidence.mjs';
if(!process.argv.includes('--allow-network'))throw Error('--allow-network required');
const notice=(kind,data)=>console.log('::notice title=Property '+kind+'::'+JSON.stringify(data).replace(/%/g,'%25').replace(/\r/g,'%0D').replace(/\n/g,'%0A'));
const allowed=createVehicleRobotsChecker();
for(const url of process.argv.includes('--smoke')?[]:['https://colubrid.co.uk/property/dovestone-close-west-thurrock/','https://colubrid.co.uk/property/pinfolds-teviot-avenue-aveley/','https://colubrid.co.uk/']){
 try{
  if(!await allowed(url)){notice('page',{url,robots:false});continue}
  const r=await fetch(url,{headers:{'User-Agent':'PocketAIBot',Accept:'text/html'},redirect:'manual',signal:AbortSignal.timeout(12000)});const html=(await r.text()).slice(0,350000);
  const schemas=[...html.matchAll(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)].map(m=>{try{const x=JSON.parse(m[1]);return {type:x['@type'],keys:Object.keys(x),graph:x['@graph']?.map(n=>({type:n['@type'],keys:Object.keys(n)}))}}catch{return null}});
  const samples=[...html.matchAll(/(?:.{0,130}(?:property[-_](?:price|status|type|bedrooms)|price[-_](?:value|qualifier)|\bFor Sale\b|\bTo Let\b|\bSold STC\b|\bLet Agreed\b|<h[12]\b|£|&pound;).{0,200})/gi)].slice(0,28).map(m=>m[0]);
  notice('page',{url,status:r.status,bytes:html.length,schemas,samples:samples.slice(0,5),offers:extractPropertyOffers(html,url)});
 }catch(e){notice('page',{url,error:e.name})}
}
if(process.argv.includes('--backend'))for(const message of process.argv.includes('--smoke')?['Apartamente de vânzare cu 2 camere în Aveley']:['Case de vânzare cu 2-3 camere în zona West Thurrock','Apartamente de vânzare cu 2 camere în zona West Thurrock','Case de închiriat în zona West Thurrock','Apartamente de închiriat în zona Thurrock','Apartamente de vânzare cu 2 camere în Aveley']){
 try{
  const r=await fetch('https://lifewise-ai-api.kokocf.workers.dev/api/chat',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({module:'assistant',language:'ro',message,property_diagnostic:true}),signal:AbortSignal.timeout(40000)});
  const d=await r.json();notice('backend',{message,http:r.status,version:d.version,status:d.status,count:d.commerce_listing_count,evidence:d.commerce_listing_evidence,search:d.web_search_diagnostics,sources:d.sources?.slice(0,3),stages:d.property_diagnostic?.stages?.filter(s=>s.url.includes('colubrid')).slice(0,12).map(s=>({path:new URL(s.url).pathname,status:s.status,http:s.http,offers:s.offers,facts:s.facts})),error:d.error});
 }catch(e){notice('backend',{message,error:e.name})}
}
