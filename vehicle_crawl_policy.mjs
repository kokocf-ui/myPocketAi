// Conservative, request-scoped robots check for direct classified page reads.
// Failure, redirects, and non-200 robots responses fail closed. No retries.
export function vehicleRobotsAllows(robots,url){
 let u;try{u=new URL(url)}catch{return false}
 const groups=[];let agents=[],rules=[],seenRule=false;
 const flush=()=>{if(agents.length)groups.push({agents,rules});agents=[];rules=[];seenRule=false};
 for(const line of String(robots||'').slice(0,512000).split(/\r?\n/)){
  const m=line.replace(/#.*$/,'').match(/^\s*([^:]+):\s*(.*?)\s*$/);if(!m)continue;
  const key=m[1].trim().toLowerCase(),value=m[2].trim();
  if(key==='user-agent'){if(seenRule)flush();agents.push(value.toLowerCase())}
  else if((key==='allow'||key==='disallow')&&agents.length){seenRule=true;if(value)rules.push({allow:key==='allow',path:value})}
 }
 flush();
 const matches=groups.flatMap(g=>g.agents.filter(a=>a!=='*'&&'pocketaibot'.includes(a)).map(a=>a.length));
 const longest=Math.max(0,...matches);
 const active=longest?groups.filter(g=>g.agents.some(a=>a!=='*'&&a.length===longest&&'pocketaibot'.includes(a))):groups.filter(g=>g.agents.includes('*'));
 if(!active.length)return false;
 const path=u.pathname+u.search;let winner=null;
 for(const rule of active.flatMap(g=>g.rules)){
  const anchored=rule.path.endsWith('$'),raw=anchored?rule.path.slice(0,-1):rule.path;
  const pattern=raw.replace(/[.+?^${}()|[\]\\]/g,'\\$&').replace(/\*/g,'.*')+(anchored?'$':'');
  let match=false;try{match=new RegExp('^'+pattern).test(path)}catch{return false}
  const length=rule.path.replace(/\*/g,'').replace(/\$$/,'').length;
  if(match&&(!winner||length>winner.length||(length===winner.length&&rule.allow)))winner={length,allow:rule.allow};
 }
 return winner?winner.allow:true;
}
export function createVehicleRobotsChecker(fetcher=fetch){
 const cache=new Map();
 return async url=>{
  let u;try{u=new URL(url);if(u.protocol!=='https:')return false}catch{return false}
  if(!cache.has(u.origin))cache.set(u.origin,(async()=>{
   try{const response=await fetcher(u.origin+'/robots.txt',{redirect:'manual',headers:{'User-Agent':'PocketAIBot','Accept':'text/plain'},signal:AbortSignal.timeout(3000)});
    if(!response.ok||response.status>=300)return null;
    return (await response.text()).slice(0,512000);
   }catch{return null}
  })());
  const policy=await cache.get(u.origin);return policy!==null&&vehicleRobotsAllows(policy,url);
 };
}
