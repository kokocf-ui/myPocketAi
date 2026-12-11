// Bounded direct agency reads; never retry or work around a publisher limit.
// Cooldowns contain no user/search data and can be shared by Worker requests.
export function createPropertyPageReader({fetcher=fetch,cache=null,now=Date.now,maxPerHost=3}={}){
 const counts=new Map(),blocked=new Set(),queues=new Map();
 const read=async (url,options={})=>{
  const u=new URL(url),host=u.hostname.toLowerCase();
  const cooldownKey=new Request('https://property-cooldown.invalid/'+host);
  if(blocked.has(host)||await cache?.match(cooldownKey))return new Response('',{status:429,headers:{'Retry-After':'60','X-Pocket-Property-Read':'publisher-cooldown'}});
  if((counts.get(host)||0)>=maxPerHost)return new Response('',{status:429,headers:{'Retry-After':'60','X-Pocket-Property-Read':'request-read-budget'}});
  counts.set(host,(counts.get(host)||0)+1);
  const response=await fetcher(url,options);
  if(response.status===429){
   blocked.add(host);
   const raw=response.headers.get('retry-after');
   const seconds=raw&&/^\d+$/.test(raw)?Number(raw):raw&&Number.isFinite(Date.parse(raw))?Math.ceil((Date.parse(raw)-now())/1000):60;
   // Never retry earlier than the publisher's stated delay. Cache API can
   // evict early; future publisher responses remain authoritative.
   const ttl=Math.max(60,seconds);
   if(cache)try{await cache.put(cooldownKey,new Response('publisher-rate-limited',{headers:{'Cache-Control':'public, max-age='+ttl}}))}catch{}
  }
  return response;
 };
 return (url,options={})=>{
  const host=new URL(url).hostname.toLowerCase();
  const previous=queues.get(host)||Promise.resolve();
  const next=previous.catch(()=>{}).then(()=>read(url,options));
  queues.set(host,next.then(()=>{},()=>{}));return next;
 };
}
