// One strict and one generic UK vehicle query, no transport. Results may vary.
if(!process.argv.includes('--allow-network')){console.log('Not run without --allow-network');process.exit(0)}
const base='Caută BMW seria 5, 2012-2017, de vânzare în UK, prezintă-le într-un tabel';
for(const [kind,message] of [['explicit',base.replace('2012-2017','fabricație 2012-2017')],['generic',base]]){
 const response=await fetch('https://lifewise-ai-api.kokocf.workers.dev/api/chat',{method:'POST',headers:{'content-type':'application/json'},signal:AbortSignal.timeout(60000),body:JSON.stringify({module:'assistant',language:'ro',history:[],message})});
 const body=await response.json();const summary={kind,http:response.status,version:body.version,count:body.vehicle_listing_count,hasManufactureNote:/prima înmatriculare nu confirmă anul fabricației/.test(body.reply||''),search:body.web_search_status,providers:body.web_search_diagnostics?.providers};
 console.log('::notice title=Manufacture live::'+JSON.stringify(summary).replace(/%/g,'%25').replace(/\n/g,'%0A'));
 if(!response.ok||!/^v\d{3,4}$/.test(String(body.version))||typeof body.vehicle_listing_count!=='number'||kind==='explicit'&&!summary.hasManufactureNote)process.exitCode=1;
}
