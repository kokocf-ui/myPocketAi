// Explicit opt-in: four BMW searches, public PistonTraders API only.
// No search providers, secrets, Facebook, property or transport probes.
if(!process.argv.includes('--allow-network')){console.log('Not run without --allow-network');process.exit(0)}
import {default as worker} from '../backend.js';
import {webcrypto} from 'node:crypto';
globalThis.crypto??=webcrypto;
const actualFetch=globalThis.fetch;
globalThis.fetch=async(input,opts)=>{
 const u=new URL(typeof input==='string'?input:input.url);
 if(u.origin!=='https://www.pistontraders.co.uk'||u.pathname!=='/api/v1/vehicles/')throw Error('Blocked non-inventory network request');
 return actualFetch(input,opts);
};
const queries=[
 'Caută BMW seria 5, fabricație 2012-2017, de vânzare în UK, prezintă-le într-un tabel pdf',
 'Caută BMW seria 5, fabricație 2012-2017, de vânzare în UK',
 'BMW seria 5 fabricație 2012-2015, de vânzare în UK, livrează o listă pdf',
 'BMW seria 5 fabricație 2012-2015, de vânzare în UK'
];
for(const message of queries){
 const response=await worker.fetch(new Request('https://example.test/api/chat',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({module:'assistant',language:'ro',message,vehicle_diagnostic:true})}),{AI:{run:async()=>{throw Error('unexpected model call')}}});
 const body=await response.json();
 const summary={request:message,http:response.status,version:body.version,count:body.vehicle_listing_count,evidence:body.vehicle_listing_evidence,status:body.web_search_status,providers:body.web_search_diagnostics?.providers||[]};
 console.log('::notice title=Inventory-only Worker diagnostic::'+JSON.stringify(summary));
 if(response.status!==200||!body.vehicle_listing_count||!body.reply?.includes('PistonTraders'))process.exitCode=1;
}
globalThis.fetch=actualFetch;
