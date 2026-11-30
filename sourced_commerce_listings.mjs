// Generic, conservative public Product/Service offer evidence; a search result
// is only a lead, never itself a confirmed offer or a source for contact data.
const clean=x=>typeof x==='string'?x.replace(/\s+/g,' ').trim().slice(0,350):'';
const fold=x=>clean(x).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const one=x=>Array.isArray(x)?x.length===1?x[0]:null:x;
const key=(u,base)=>{try{let x=new URL(u,base);if(x.protocol!=='https:')return '';x.hash='';return x.origin+x.pathname.replace(/\/$/,'')+x.search}catch{return ''}};
const graph=(x,out=[])=>{if(Array.isArray(x)){for(const a of x)graph(a,out)}else if(x&&typeof x==='object'){out.push(x);if(x['@graph'])graph(x['@graph'],out);if(x.mainEntity)graph(x.mainEntity,out)}return out};
export function isSourcedCommerceRequest(message){
 const q=fold(message);
 return /\b(?:de vanzare|in vanzare|de cumparat|vreau sa cumpar|v[ai]ndut(?:e|a|i)?|anunturi|for sale|to buy|buy|classifieds|en venda|en venta)\b/.test(q)&&
  /\b(?:cauta|caut|gaseste|arata|prezinta|afiseaza|lista|list|find|search|show|offers?|oferte|anunturi|anunt|cumpar|cerca|llista)\w*/.test(q);
}
export function extractSourcedCommerceOffers(html,sourceUrl){
 const result=[];
 for(const script of String(html||'').slice(0,350000).matchAll(/<script\b[^>]*\btype\s*=\s*["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script\s*>/gi)){
  let payload;try{payload=JSON.parse(script[1])}catch{continue}
  for(const item of graph(payload)){
   const type=(Array.isArray(item['@type'])?item['@type']:[item['@type']]).map(x=>String(x||'').toLowerCase());
   if(!type.some(t=>t==='product'||t==='service'))continue;
   const offer=one(item.offers);if(!offer||typeof offer!=='object'||/aggregateoffer/i.test(String(offer['@type']||'')))continue;
   if(/outofstock|soldout|discontinued/i.test(String(offer.availability||'')))continue;
   const itemUrl=clean(item.url)||clean(offer.url)||clean(item.mainEntityOfPage?.['@id']);
   if(!itemUrl||key(itemUrl,sourceUrl)!==key(sourceUrl,sourceUrl))continue;
   if(offer.url&&key(offer.url,sourceUrl)!==key(sourceUrl,sourceUrl))continue;
   const title=clean(item.name);if(!title)continue;
   const priceRaw=offer.price??offer.priceSpecification?.price;
   const price=priceRaw==null||priceRaw===''?null:Number(priceRaw);
   const currency=clean(offer.priceCurrency||offer.priceSpecification?.priceCurrency).toUpperCase();
   if(price!==null&&(!Number.isFinite(price)||price<=0||!(/^[A-Z]{3}$/).test(currency)))continue;
   const seller=one(offer.seller)||one(item.seller)||null;
   const a=seller&&typeof seller==='object'?seller.address:null;
   const address=typeof a==='string'?clean(a):a&&typeof a==='object'?[a.streetAddress,a.addressLocality,a.addressRegion,a.postalCode,typeof a.addressCountry==='object'?a.addressCountry.name:a.addressCountry].map(clean).filter(Boolean).join(', '):'';
   result.push({url:sourceUrl,title,price,currency,seller:seller&&typeof seller==='object'?clean(seller.name):'',address,
    phone:seller&&typeof seller==='object'?clean(seller.telephone):'',email:seller&&typeof seller==='object'?clean(seller.email):''});
  }
 }
 return result;
}
// A weak topical check only. It does not verify exact requested specifications,
// location, condition, stock or price; these remain for the user to confirm.
const stop=new Set('cauta caut gaseste arata afiseaza prezinta lista list pentru pregatita descarcare pdf txt cumpar cumpara cumparat vreau doresc vanzare anunt anunturi vindute vandute uk anglia england britain united kingdom the and with find search show sale used buy for from vehicle offer offers prices price pret detalii contact telefon email adresa please some care'.split(' '));
export function sourcedCommerceRelevant(request,source){
 const terms=fold(request).split(/[^\p{L}\p{N}]+/u).filter(t=>t.length>=3&&!stop.has(t)&&!/^\d+$/.test(t));
 if(!terms.length)return false;
 const evidence=fold([source.title||'',source.url||'',...(source.snippets||[])].join(' '));
 return terms.some(t=>evidence.includes(t));
}
export function sourcedCommerceRows(request,sources){
 const seen=new Set(),rows=[];
 for(const source of sources||[])for(const r of source.commerceOffers||[]){
  if(!sourcedCommerceRelevant(request,{title:r.title,url:r.url})||seen.has(key(r.url,r.url)))continue;
  seen.add(key(r.url,r.url));rows.push(r);
 }
 return rows.slice(0,30);
}
export function sourcedCommerceReply(rows,lang){
 const ro=lang==='ro',ca=lang==='ca';
 const unknown=ro?'Nespecificat':ca?'No indicat':'Not stated';
 if(!rows.length)return ro?'Nu am putut verifica oferte individuale în paginile accesibile. Nu voi inventa prețuri, vânzători sau contacte; asta nu înseamnă că nu există oferte.':ca?'No he pogut verificar ofertes individuals a les pàgines accessibles. No inventaré preus, venedors ni contactes.':'I could not verify individual offers on accessible pages. I will not invent prices, sellers or contact details; this does not mean no offers exist.';
 const intro=ro?'Oferte individuale din pagini accesibile; acestea pot fi doar relevante. Verifică în fiecare sursă toate criteriile, locația, disponibilitatea și contactul înainte de a cumpăra. Datele lipsă sunt nespecificate.':ca?'Ofertes individuals de pàgines accessibles, potencialment rellevants. Comprova a cada font els criteris, la ubicació, la disponibilitat i el contacte.':'Individual offers from accessible pages, potentially relevant. Check every criterion, location, availability and contact at the source before buying. Missing details are not stated.';
 const headers=ro?['Produs sau serviciu','Preț','Vânzător','Adresă','Telefon','Email','Sursă']:ca?['Producte o servei','Preu','Venedor','Adreça','Telèfon','Correu','Font']:['Product or service','Price','Seller','Address','Phone','Email','Source'];
 const cell=x=>clean(String(x??'')).replace(/[|\r\n]/g,' ')||unknown;
 const line=items=>'| '+items.map(cell).join(' | ')+' |';
 return [intro,'',line(headers),line(headers.map(()=> '---')),...rows.map(r=>line([r.title,r.price===null?'':r.currency+' '+r.price,r.seller,r.address,r.phone,r.email,r.url]))].join('\n');
}
