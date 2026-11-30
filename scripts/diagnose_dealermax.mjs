// One read-only public MCP request. No credentials, transport calls, or writes.
if(!process.argv.includes('--allow-network')){console.log('Not run without --allow-network');process.exit(0)}
const body={jsonrpc:'2.0',id:1,method:'tools/call',params:{name:'search_vehicles',arguments:{query:'BMW serie 5',brand:'BMW',catalog_type:'auto',limit:10}}};
try{
 const r=await fetch('https://mcp.dealermax.app/mcp/',{method:'POST',headers:{Accept:'application/json, text/event-stream','Content-Type':'application/json','User-Agent':'PocketAI-ListingDiagnostic/1.0'},body:JSON.stringify(body),redirect:'manual',signal:AbortSignal.timeout(15000)});
 const raw=await r.text();let payload=null;
 try{payload=JSON.parse(raw)}catch{const line=raw.split('\n').find(x=>x.startsWith('data: '));if(line)try{payload=JSON.parse(line.slice(6))}catch{}}
 let structured=payload?.result?.structuredContent;
 if(!structured){const t=payload?.result?.content?.find(x=>x.type==='text')?.text;if(t)try{structured=JSON.parse(t)}catch{}}
 function shape(value,depth=0){if(depth>4)return typeof value;if(Array.isArray(value))return {type:'array',length:value.length,first:value.length?shape(value[0],depth+1):null};if(value&&typeof value==='object')return Object.fromEntries(Object.entries(value).slice(0,80).map(([k,v])=>[k,shape(v,depth+1)]));return typeof value}
 const report={http:r.status,contentType:r.headers.get('content-type'),rpcError:payload?.error?.code??null,isError:payload?.result?.isError??null,structure:shape(structured),message:!structured?String(payload?.result?.content?.[0]?.text||'').slice(0,150):undefined};
 console.log('::notice title=DealerMAX diagnostic::'+JSON.stringify(report).replace(/%/g,'%25').replace(/\r/g,'%0D').replace(/\n/g,'%0A'));
}catch(e){console.log('::notice title=DealerMAX diagnostic::'+JSON.stringify({error:e.name,message:String(e.message).slice(0,100)}))}
