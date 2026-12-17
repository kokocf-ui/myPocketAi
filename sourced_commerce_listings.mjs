import {structuredDataScripts,consistentStructuredOffers} from './structured_offer_data.mjs';
import {listingPriceConstraint} from './listing_price_constraint.mjs';
// Generic, conservative public Product/Service offer evidence; a search result
// is only a lead, never itself a confirmed offer or a source for contact data.
const clean=x=>typeof x==='string'?x.replace(/\s+/g,' ').trim().slice(0,350):'';
const fold=x=>String(x||'').slice(0,4000).replace(/\s+/g,' ').trim().normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const one=x=>Array.isArray(x)?x.length===1?x[0]:null:x;
const key=(u,base)=>{try{let x=new URL(u,base);if(x.protocol!=='https:'||x.username||x.password)return '';x.hash='';return x.origin+x.pathname.replace(/\/$/,'')+x.search}catch{return ''}};
const graph=(x,out=[])=>{if(Array.isArray(x)){for(const a of x)graph(a,out)}else if(x&&typeof x==='object'){out.push(x);if(x['@graph'])graph(x['@graph'],out);if(x.mainEntity)graph(x.mainEntity,out)}return out};
export function isSourcedCommerceRequest(message){
 const q=fold(message);
 return (/\b(?:de vanzare|in vanzare|de cumparat|vreau sa cumpar|v[ai]ndut(?:e|a|i)?|anunturi|for sale|to buy|buy|classifieds|en venda|en venta)\b/.test(q)||/\b(?:buget|budget|sub|pana la|under|up to|maxim|pret|price)\b/.test(q))&&
  /\b(?:cauta|caut|gaseste|arata|prezinta|afiseaza|lista|list|find|search|show|offers?|oferte|anunturi|anunt|cumpar|cerca|llista)\w*/.test(q);
}
function visibleCommerceProduct(html,sourceUrl){
 let u;try{u=new URL(String(sourceUrl||''));if(u.protocol!=='https:'||u.username||u.password)return null}catch{return null}
 const path=u.pathname.toLowerCase(),segments=path.split('/').filter(Boolean);
 if(segments.length<2||/(?:^|[?&])(?:search|q|page|sort)=/i.test(u.search))return null;
 const detailSegments=new Set(['product','products','item','items','dp','itm','listing','listings','sku','product-detail','product-details','service','services','offer','offers']);
 const markerIndex=segments.findIndex(part=>detailSegments.has(part));
 const numericLeaf=/^(?:[a-z0-9_-]{0,50}[-_])?\d{3,}[a-z0-9_-]*$/i.test(segments.at(-1));
 if(markerIndex<0&&!numericLeaf)return null;
 if(markerIndex>=0&&markerIndex===segments.length-1)return null;
 const hubSegment=/^(?:category|categories|search|results|brand|brands|department|departments|catalog|catalogue)$/i;
 if(segments.some((part,index)=>hubSegment.test(part)&&!segments.slice(index+1).some(next=>detailSegments.has(next))))return null;
 const raw=String(html||'').slice(0,350000);
 const rawTitle=raw.match(/<h1\b[^>]*>([\s\S]{0,1200}?)<\/h1\s*>/i)?.[1]
  ||raw.match(/<meta\b[^>]*property=["']og:title["'][^>]*>/i)?.[0].match(/content=["']([^"']+)/i)?.[1]
  ||raw.match(/<title\b[^>]*>([\s\S]{0,500}?)<\/title\s*>/i)?.[1]||'';
 const title=clean(String(rawTitle).replace(/<[^>]+>/g,' ').replace(/&nbsp;|&#160;/gi,' ').replace(/&amp;/gi,'&').replace(/&quot;/gi,'"').replace(/&#39;|&apos;/gi,"'"));
 if(title.length<4||/^(?:home|shop|products?|services?|search results|all products|all services|category|catalogue?|store)$/i.test(title))return null;
 const visible=raw.replace(/<(?:script|style|noscript)\b[^>]*>[\s\S]*?<\/(?:script|style|noscript)\s*>/gi,' ').replace(/<[^>]+>/g,' ').replace(/&nbsp;|&#160;/gi,' ').replace(/&amp;/gi,'&').replace(/\s+/g,' ').slice(0,6000);
 if(/\b(?:sold out|out of stock|discontinued|currently unavailable)\b/i.test(title+' '+visible))return null;
 return {evidenceFormat:'html-visible-product',url:u.href,title,price:null,currency:'',details:'',seller:'',address:'',phone:'',email:''};
}
export function extractSourcedCommerceOffers(html,sourceUrl){
 const result=[];let explicitIdentityMismatch=false;
 const pageKey=key(sourceUrl,sourceUrl);
 for(const script of structuredDataScripts(html)){
  let payload;try{payload=JSON.parse(script[1])}catch{continue}
  for(const item of graph(payload)){
   const type=(Array.isArray(item['@type'])?item['@type']:[item['@type']]).map(x=>String(x||'').toLowerCase());
   if(!type.some(t=>t==='product'||t==='service'))continue;
   const offer=one(item.offers);
   if(offer&&typeof offer==='object'&&/aggregateoffer/i.test(String(offer['@type']||'')))continue;

   const itemUrl=clean(item.url)||clean(offer?.url)||clean(item.mainEntityOfPage?.['@id']);
   if(itemUrl&&key(itemUrl,sourceUrl)!==pageKey){explicitIdentityMismatch=true;continue}
   if(!itemUrl)continue;
   if(offer?.url&&key(offer.url,sourceUrl)!==pageKey){explicitIdentityMismatch=true;continue}
   if(/outofstock|soldout|discontinued/i.test(String(offer?.availability||''))){result.push({url:sourceUrl,evidenceUnavailable:true});continue;}
   const title=clean(item.name);if(!title)continue;
   const priceRaw=offer?.price??offer?.priceSpecification?.price;
   const parsedPrice=priceRaw==null||priceRaw===''?NaN:Number(priceRaw);
   const rawCurrency=clean(offer?.priceCurrency||offer?.priceSpecification?.priceCurrency).toUpperCase();
   const price=Number.isFinite(parsedPrice)&&parsedPrice>0&&/^[A-Z]{3}$/.test(rawCurrency)?parsedPrice:null;
   const currency=price===null?'':rawCurrency;
   const seller=one(offer?.seller)||one(item.seller)||null;
   const a=seller&&typeof seller==='object'?seller.address:null;
   const address=typeof a==='string'?clean(a):a&&typeof a==='object'?[a.streetAddress,a.addressLocality,a.addressRegion,a.postalCode,typeof a.addressCountry==='object'?a.addressCountry.name:a.addressCountry].map(clean).filter(Boolean).join(', '):'';
   const brand=clean(typeof item.brand==='object'?item.brand?.name:item.brand),model=clean(item.model),condition=clean(offer?.itemCondition).replace(/^.*[/#]/,'');
   const extras=Array.isArray(item.additionalProperty)?item.additionalProperty.slice(0,6):[];
   const facts=extras.map(x=>x&&typeof x==='object'&&typeof x.value!=='object'&&clean(x.name)&&clean(String(x.value??''))?clean(x.name)+': '+clean(String(x.value)):null);
   const details=[brand&&('Brand: '+brand),model&&('Model: '+model),condition&&('Condition: '+condition),...facts].filter(Boolean).join('; ');
   result.push({evidenceFormat:script[2]||'jsonld',url:sourceUrl,title,price,currency,details,seller:seller&&typeof seller==='object'?clean(seller.name):'',address,
    phone:seller&&typeof seller==='object'?clean(seller.telephone):'',email:seller&&typeof seller==='object'?clean(seller.email):''});
  }
 }
 if(result.length)return consistentStructuredOffers(result);
 // Visible-title fallback must not override an explicit product identity that
 // points at a different page (for example, a stale OG URL or foreign offer URL).
 if(explicitIdentityMismatch)return [];
 const visible=visibleCommerceProduct(html,sourceUrl);
 return visible?[visible]:[];
}
// A weak topical check only. It does not verify exact requested specifications,
// location, condition, stock or price; these remain for the user to confirm.
const stop=new Set('cauta caut gaseste arata afiseaza prezinta lista list pentru pregatita descarcare pdf txt cumpar cumpara cumparat vreau doresc vanzare anunt anunturi vindute vandute uk anglia england britain united kingdom the and with find search show sale used buy for from vehicle offer offers prices price pret pretul preturi maxim maximul buget budget price prices sub under pana maximum max euro eur gbp lire lei usd ron details detalii contact telefon email adresa please some care'.split(' '));
export function sourcedCommerceRelevant(request,source){
 const terms=fold(request).split(/[^\p{L}\p{N}]+/u).filter(t=>t.length>=3&&!stop.has(t)&&!/^\d+$/.test(t));
 if(!terms.length)return false;
 const evidence=fold([source.title||'',source.url||'',...(source.snippets||[])].join(' '));
 return terms.some(t=>evidence.includes(t));
}
// Prefer missing a result to returning an unrelated object sharing an adjective.
// This only validates simple explicit noun phrases; translated synonyms and
// complex specifications remain unverified and must be confirmed at source.
function requestObjectTerms(request){
 const q=fold(request),m=q.match(/\b(?:cauta|caut|gaseste|arata|afiseaza|prezinta|find|search for|show|buy)\s+(?:mi\s+|o\s+|un\s+|some\s+|a\s+|an\s+)?(.+?)(?=\s+(?:de vanzare|in vanzare|for sale|cu buget|cu pret|cu pretul|sub|pana la|under|up to|minimum|minim|at least|between|peste|above|over|in|near|si afiseaza|and show)\b|[,.;]|$)/);
 if(!m)return [];
 return m[1].split(/[^\p{L}\p{N}]+/u).filter(t=>t.length>=3&&!stop.has(t));
}
export function sourcedCommerceRows(request,sources){
 const seen=new Set(),rows=[],cap=listingPriceConstraint(request),terms=requestObjectTerms(request);
 for(const source of sources||[])for(const r of source.commerceOffers||[]){
  const title=fold(r.title+' '+(r.details||''));
  if(terms.length&&!terms.every(term=>title.includes(term)))continue;
  const verificationReasons=[];
  if(cap.kind==='unsupported')verificationReasons.push('price_constraint');
  else if(['max','min','range'].includes(cap.kind)){
   const price=Number(r.price),knownPrice=r.price!=null&&r.price!==''&&Number.isFinite(price)&&price>0;
   if(!knownPrice||! /^[A-Z]{3}$/.test(String(r.currency||'')))verificationReasons.push('price');
   else if(r.currency!==cap.currency)continue;
   else if(cap.kind==='max'&&price>cap.value||cap.kind==='min'&&price<cap.value||cap.kind==='range'&&(price<cap.min||price>cap.max))continue;
  }
  const rowKey=key(r.url,r.url);
  if(!sourcedCommerceRelevant(request,{title:r.title,url:r.url})||!rowKey||seen.has(rowKey))continue;
  seen.add(rowKey);rows.push(verificationReasons.length?{...r,verificationReasons}:r);
 }
 return rows.slice(0,30);
}
export function sourcedCommerceReply(rows,lang){
 const ro=lang==='ro',ca=lang==='ca';
 const unknown=ro?'Nespecificat':ca?'No indicat':'Not stated';
 if(!rows.length)return ro?'Nu am putut verifica oferte individuale în paginile accesibile. Nu voi inventa prețuri, vânzători sau contacte; asta nu înseamnă că nu există oferte.':ca?'No he pogut verificar ofertes individuals a les pàgines accessibles. No inventaré preus, venedors ni contactes.':'I could not verify individual offers on accessible pages. I will not invent prices, sellers or contact details; this does not mean no offers exist.';
 const intro=ro?'Pagini individuale care confirmă produsul sau serviciul căutat; criteriile neconfirmate sunt marcate separat. Verifică în fiecare sursă toate criteriile, locația, disponibilitatea și contactul înainte de a cumpăra.':ca?'Pàgines individuals que confirmen el producte o servei cercat; els criteris no confirmats s’indiquen separadament. Comprova els criteris i la disponibilitat a la font.':'Individual pages confirming the requested product or service; unconfirmed criteria are marked separately. Check each source for the requested criteria and availability.';
 const headers=ro?['Produs sau serviciu','Preț','Detalii publicate','Vânzător','Adresă','Telefon','Email','Sursă']:ca?['Producte o servei','Preu','Detalls publicats','Venedor','Adreça','Telèfon','Correu','Font']:['Product or service','Price','Published details','Seller','Address','Phone','Email','Source'];
 const hasVerification=rows.some(r=>Array.isArray(r.verificationReasons)&&r.verificationReasons.length);
 if(hasVerification)headers.push(ro?'Criterii neconfirmate':ca?'Criteris no confirmats':'Unconfirmed criteria');
 const reasonLabel=reason=>({price:ro?'prețul și limita cerută':ca?'el preu i el límit sol·licitat':'price and requested limit',price_constraint:ro?'limita de preț nu a putut fi interpretată':ca?'no s’ha pogut interpretar el límit de preu':'the price limit could not be interpreted'}[reason]||reason);
 const cell=x=>clean(String(x??'')).replace(/[|\r\n]/g,' ')||unknown;
 const line=items=>'| '+items.map(cell).join(' | ')+' |';
 const body=rows.map(r=>{
  const price=Number.isFinite(Number(r.price))&&r.price!=null&&r.price!==''?String(r.currency||'')+' '+r.price:'';
  const row=[r.title,price,r.details,r.seller,r.address,r.phone,r.email,r.url];
  if(hasVerification){
   const reasons=Array.isArray(r.verificationReasons)?r.verificationReasons:[];
   row.push(reasons.length?(ro?'De confirmat: ':ca?'A confirmar: ':'To confirm: ')+[...new Set(reasons)].map(reasonLabel).join(', '):(ro?'Criteriile de preț verificate':ca?'Criteris de preu verificats':'Price criteria checked'));
  }
  return line(row);
 });
 return [intro,'',line(headers),line(headers.map(()=> '---')),...body].join('\n');
}
