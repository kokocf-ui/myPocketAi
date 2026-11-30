// One explicit user-requested vehicle query. No flight, mixed or other transport calls.
// Search requests may consume search-provider quota. Never print keys or personal data.
if(!process.argv.includes('--allow-network')){console.log('Not run without --allow-network');process.exit(0)}
const r=await fetch('https://lifewise-ai-api.kokocf.workers.dev/api/chat',{
 method:'POST',headers:{'content-type':'application/json'},signal:AbortSignal.timeout(60000),
 body:JSON.stringify({module:'assistant',language:'ro',history:[],message:'BMW seria 5 fabricație 2012-2015, de vânzare în UK, livrează o listă pdf'})
});
const d=await r.json();
console.log(JSON.stringify({status:r.status,version:d.version,count:d.vehicle_listing_count,search:d.web_search_status,diagnostics:d.web_search_diagnostics,reply:d.reply},null,2));
if(!r.ok||typeof d.vehicle_listing_count!=='number')process.exitCode=1;
