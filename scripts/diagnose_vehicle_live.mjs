// One explicit user-requested vehicle query. No flight, mixed or other transport calls.
// Search requests may consume search-provider quota. Never print keys or personal data.
if(!process.argv.includes('--allow-network')){console.log('Not run without --allow-network');process.exit(0)}
const r=await fetch('https://lifewise-ai-api.kokocf.workers.dev/api/chat',{
 method:'POST',headers:{'content-type':'application/json'},signal:AbortSignal.timeout(60000),
 body:JSON.stringify({module:'assistant',language:'ro',history:[],vehicle_diagnostic:true,message:'BMW seria 5 de vânzare în UK, cu an de fabricație între 2012 și 2017, prezintă-le într-un tabel pdf'})
});
const d=await r.json();
const rows=String(d.reply||'').split('\n').filter(x=>/^\|/.test(x)).map(x=>x.split('|'));
const phoneRows=rows.filter(cols=>cols.length>=12&&/\d{6}/.test((cols[9]||'').replace(/[^0-9]/g,''))).length;
const summary={status:r.status,version:d.version,count:d.vehicle_listing_count,phoneRows,search:d.web_search_status,diagnostics:d.web_search_diagnostics,leads:d.vehicle_diagnostic};
console.log('::notice title=Vehicle backend diagnostic::'+JSON.stringify(summary).replace(/%/g,'%25').replace(/\r/g,'%0D').replace(/\n/g,'%0A'));
console.log(JSON.stringify(summary,null,2));
if(!r.ok||typeof d.vehicle_listing_count!=='number')process.exitCode=1;
