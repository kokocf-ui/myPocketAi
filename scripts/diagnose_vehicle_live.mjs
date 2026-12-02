// User-requested BMW searches only. No flight, property or transport calls.
// These requests may consume search-provider quota. Never print keys or contacts.
if(!process.argv.includes('--allow-network')){console.log('Not run without --allow-network');process.exit(0)}
const queries=[
 'Caută BMW seria 5, fabricație 2012-2017, de vânzare în UK, prezintă-le într-un tabel pdf',
 'Caută BMW seria 5, fabricație 2012-2017, de vânzare în UK',
 'BMW seria 5 fabricație 2012-2015, de vânzare în UK, livrează o listă pdf',
 'BMW seria 5 fabricație 2012-2015, de vânzare în UK'
];
for(const message of (process.argv.includes('--four-variants')?queries:queries.slice(0,1))){
 const r=await fetch('https://lifewise-ai-api.kokocf.workers.dev/api/chat',{
  method:'POST',headers:{'content-type':'application/json'},signal:AbortSignal.timeout(60000),
  body:JSON.stringify({module:'assistant',language:'ro',history:[],vehicle_diagnostic:true,message})
 });
 const d=await r.json();
 const rows=String(d.reply||'').split('\n').filter(x=>/^\|/.test(x)).map(x=>x.split('|'));
 const phoneRows=rows.filter(cols=>cols.length>=12&&/\d{6}/.test((cols[9]||'').replace(/[^0-9]/g,''))).length;
 const summary={request:message,status:r.status,version:d.version,count:d.vehicle_listing_count,phoneRows,evidence:d.vehicle_listing_evidence,search:d.web_search_status,diagnostics:d.web_search_diagnostics,leads:d.vehicle_diagnostic};
 console.log('::notice title=Vehicle backend diagnostic::'+JSON.stringify(summary).replace(/%/g,'%25').replace(/\r/g,'%0D').replace(/\n/g,'%0A'));
 if(!r.ok||typeof d.vehicle_listing_count!=='number'||process.argv.includes('--four-variants')&&!d.vehicle_listing_count)process.exitCode=1;
}
