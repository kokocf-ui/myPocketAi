// One explicit Germany vehicle request; no transport or property probes.
// No personal contacts or credentials are logged. Empty is not a test failure.
if(!process.argv.includes('--allow-network')){console.log('Not run without --allow-network');process.exit(0)}
const message='Caută BMW seria 5, fabricație 2012-2017, de vânzare în Germania, prezintă-le într-un tabel';
const response=await fetch('https://lifewise-ai-api.kokocf.workers.dev/api/chat',{
 method:'POST',headers:{'content-type':'application/json'},signal:AbortSignal.timeout(60000),
 body:JSON.stringify({module:'assistant',language:'ro',history:[],vehicle_diagnostic:true,message})
});
const body=await response.json();
const summary={status:response.status,version:body.version,count:body.vehicle_listing_count,evidence:body.vehicle_listing_evidence,search:body.web_search_status,diagnostics:body.web_search_diagnostics,leads:body.vehicle_diagnostic};
console.log('::notice title=Germany vehicle diagnostic::'+JSON.stringify(summary).replace(/%/g,'%25').replace(/\r/g,'%0D').replace(/\n/g,'%0A'));
if(!response.ok||typeof body.vehicle_listing_count!=='number'||body.web_search_diagnostics?.searchCountry!=='DE')process.exitCode=1;
