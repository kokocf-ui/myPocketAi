// Opt-in, read-only API shape/coverage check. No API keys, contact details,
// write actions, transport providers or unbounded pagination.
if(!process.argv.includes('--allow-network')){console.log('Not run without --allow-network');process.exit(0)}
for(const country of ['GR','DE','GB']){
 const u=new URL('https://trellistate.com/api/v1/listings');u.searchParams.set('country',country);u.searchParams.set('limit','5');
 try{
  const r=await fetch(u,{headers:{Accept:'application/json','User-Agent':'PocketAI-ListingDiagnostic/1.0'},redirect:'manual',signal:AbortSignal.timeout(10000)});
  const type=r.headers.get('content-type')||'';if(!r.ok||!type.includes('json')){console.log('::notice title=Trellistate diagnostic::'+JSON.stringify({country,status:r.status,contentType:type}));continue}
  const body=await r.json(),arr=Array.isArray(body.data)?body.data:[];
  const samples=arr.slice(0,3).map(x=>({keys:Object.keys(x||{}).sort(),country:x?.country??null,city:x?.city??null,listing_type:x?.listing_type??null,property_type:x?.property_type??null,status:x?.status??null,price:x?.price??null,currency:x?.currency??null,url:x?.url??null,beds:x?.beds??null,baths:x?.baths??null}));
  console.log('::notice title=Trellistate diagnostic::'+JSON.stringify({country,status:r.status,count:arr.length,envelopeKeys:Object.keys(body||{}).sort(),samples}).replace(/%/g,'%25').replace(/\r/g,'%0D').replace(/\n/g,'%0A'));
 }catch(e){console.log('::notice title=Trellistate diagnostic::'+JSON.stringify({country,error:e.name,message:String(e.message).slice(0,100)}))}
}
