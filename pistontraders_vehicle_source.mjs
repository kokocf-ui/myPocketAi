// Public read-only PistonTraders Vehicles API. This is an independently
// indexed dealer inventory, not a claim of live dealer-page verification.
// Keep the first adapter deliberately narrow: unsupported constraints must not
// be silently ignored. No postcode, radius or price is invented.
import {listingPriceConstraint} from './listing_price_constraint.mjs';
const fold=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const clean=s=>typeof s==='string'?s.replace(/\s+/g,' ').trim().slice(0,200):'';
export function pistonTradersQuery(request){
 const q=fold(request);
 if(!/\b(?:uk|gb|united kingdom|great britain|anglia|regatul unit)\b/.test(q)||! /\bbmw\b/.test(q))return null;
 const series=q.match(/\b(?:seria|serie|series)\s*[- ]?(\d)\b|\b(\d)\s*(?:seria|serie|series)\b/);
 if(!series)return null;
 const years=[...new Set([...q.matchAll(/\b(?:19|20)\d{2}\b/g)].map(x=>+x[0]))];
 if(years.length!==2||!(/\b(?:19|20)\d{2}\s*[-–—]\s*(?:19|20)\d{2}\b/.test(q)||/\b(?:intre|between|din|from)\b[^.?!]{0,60}\b(?:si|and|pana|to|through)\b/.test(q)))return null;
 if(listingPriceConstraint(request).kind!=='none')return null;
 // Unknown words/numbers can encode filters (city, budget, mileage, condition).
 // Fail closed for this source rather than presenting them as satisfied.
 const allowed=new Set('cauta caut gaseste arata afiseaza prezinta lista list listare livreaza fa un o mi le si in intr din pana la pe de vanzare vandute vandut vanduta vindute vindut vinduta for sale used cars car vehicles vehicle bmw seria serie series fabricatie anul an anii anunt anunturi intre between from to through uk gb united kingdom great britain anglia regatul unit tabel table pdf document documentul search find show me a the please create as ofera oferte pune give display'.split(' '));
 const words=q.replace(/\b(?:19|20)\d{2}\b/g,' ').split(/[^a-z0-9]+/).filter(Boolean);
 if(words.some(w=>w!==String(series[1]||series[2])&&!allowed.has(w)))return null;
 const u=new URL('https://www.pistontraders.co.uk/api/v1/vehicles/');
 for(const [k,v] of Object.entries({make:'BMW',model:(series[1]||series[2])+'-Series',year_min:Math.min(...years),year_max:Math.max(...years),page:1}))u.searchParams.set(k,String(v));
 return u.toString();
}
function individualUrl(value){
 try{const u=new URL(value);if(u.protocol!=='https:'||u.username||u.password||u.port)return '';
  if(u.hostname==='www.pistontraders.co.uk'&&!/^\/cars\/(?:detail\/\d+\/|redirect\/)/.test(u.pathname))return '';
  if(!u.hostname.includes('.')||/^(?:localhost|127\.|10\.|192\.168\.|169\.254\.|172\.(?:1[6-9]|2\d|3[01])\.)/.test(u.hostname))return '';
  u.hash='';return u.toString();
 }catch{return ''}
}
export function pistonTradersRows(payload){
 if(payload?.ok!==true||!Array.isArray(payload?.results?.cars))return [];
 const rows=[];
 for(const c of payload.results.cars.slice(0,100)){
  const url=individualUrl(c?.url),make=clean(c?.make),model=clean(c?.model),year=Number(c?.year),price=Number(c?.price);
  if(!url||!make||!model||!Number.isInteger(year)||year<1900||year>2100||!Number.isFinite(price)||price<=0||c.sold!==false)continue;
  const mileage=Number(c.mileage);
  rows.push({url,title:make+' '+model,brand:make,model,year:null,modelYear:null,advertisedYear:year,price,currency:'GBP',
   mileage:c.mileage!==null&&c.mileage!==undefined&&Number.isFinite(mileage)&&mileage>=0?String(mileage)+' miles':'',fuel:clean(c.fuel_type),transmission:clean(c.transmission),seller:clean(c.dealer),address:clean(c.loc),addressIsLocalityOnly:!!clean(c.loc),country:'GB',phone:'',email:'',evidenceProvider:'PistonTraders'});
 }
 return rows;
}
export async function searchPistonTraders(request){
 const url=pistonTradersQuery(request);if(!url)return [];
 // Cloudflare Workers without fetch_redirect_error support reject `error`.
 // Manual redirects plus the status check below still fail closed on 3xx.
 const r=await fetch(url,{headers:{Accept:'application/json','User-Agent':'PocketAIBot'},redirect:'manual',signal:AbortSignal.timeout(7500)});
 if(!r.ok)throw Error('HTTP '+r.status);
 // Bound response size even when a provider accidentally returns an enormous body.
 const reader=r.body?.getReader();if(!reader)throw Error('No response body');
 const chunks=[];let bytes=0;
 while(true){const {done,value}=await reader.read();if(done)break;bytes+=value.byteLength;if(bytes>5_000_000){await reader.cancel();throw Error('Response too large')}chunks.push(value)}
 const all=new Uint8Array(bytes);let offset=0;for(const chunk of chunks){all.set(chunk,offset);offset+=chunk.byteLength}
 return pistonTradersRows(JSON.parse(new TextDecoder().decode(all)));
}
