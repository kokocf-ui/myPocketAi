// Bounded read-only public MCP inspection. No credentials, writes, contacts,
// third-party URLs or transport calls. Search plus one detail at most.
if(!process.argv.includes('--allow-network')){console.log('Not run without --allow-network');process.exit(0)}
async function call(name,args){
 const r=await fetch('https://mcp.dealermax.app/mcp/',{method:'POST',headers:{Accept:'application/json, text/event-stream','Content-Type':'application/json','User-Agent':'PocketAI-ListingDiagnostic/1.0'},body:JSON.stringify({jsonrpc:'2.0',id:1,method:'tools/call',params:{name,arguments:args}}),redirect:'manual',signal:AbortSignal.timeout(15000)});
 const raw=await r.text();let payload=null;
 try{payload=JSON.parse(raw)}catch{const line=raw.split('\n').find(x=>x.startsWith('data: '));if(line)try{payload=JSON.parse(line.slice(6))}catch{}}
 let data=payload?.result?.structuredContent;if(!data){const t=payload?.result?.content?.find(x=>x.type==='text')?.text;if(t)try{data=JSON.parse(t)}catch{}}
 return {http:r.status,isError:payload?.result?.isError??null,data};
}
const emit=(title,x)=>console.log('::notice title='+title+'::'+JSON.stringify(x).replace(/%/g,'%25').replace(/\r/g,'%0D').replace(/\n/g,'%0A'));
try{
 const result=await call('search_vehicles',{query:'BMW serie 5',brand:'BMW',catalog_type:'auto',limit:10});
 const hits=Array.isArray(result.data?.hits)?result.data.hits:[];
 emit('DealerMAX search',{http:result.http,isError:result.isError,mode:result.data?.mode,total:result.data?.total,rate_limit:result.data?.rate_limit,hits:hits.map(x=>({id_auto:x.id_auto,title:x.title,url:x.url,marca:x.marca,modello:x.modello,anno:x.anno,prezzo_eur:x.prezzo_eur,currency:x.currency,prezzo_netto_iva:x.prezzo_netto_iva,catalog_type:x.catalog_type}))});
 if(hits[0]?.id_auto){const d=await call('get_vehicle_details',{vehicle_slug:hits[0].id_auto});const x=d.data||{};emit('DealerMAX detail',{http:d.http,isError:d.isError,keys:Object.keys(x),id_auto:x.id_auto,canonical_url:x.canonical_url,specs:x.specs,price:x.price,availability:x.availability,dealerKeys:Object.keys(x.dealer||{})});}
}catch(e){emit('DealerMAX diagnostic',{error:e.name,message:String(e.message).slice(0,100)})}
