import {listingPriceConstraint} from './listing_price_constraint.mjs';
// Individual property offers: structured facts on the same URL only. A search
// result or category is a lead, never evidence that an offer exists.
const clean=x=>typeof x==='string'?x.replace(/\s+/g,' ').trim().slice(0,300):'';
const fold=x=>String(x||'').slice(0,4000).replace(/\s+/g,' ').trim().normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const type=x=>(Array.isArray(x)?x:[x]).map(v=>String(v||'').replace(/^.*[/#]/,'').toLowerCase());
const one=x=>Array.isArray(x)?x.length===1?x[0]:null:x;
const key=(x,base)=>{try{const u=new URL(x,base);if(u.protocol!=='https:'||u.username||u.password)return '';u.hash='';return u.origin+u.pathname.replace(/\/$/,'')+u.search}catch{return ''}};
const nodes=(x,out=[])=>{if(Array.isArray(x)){for(const a of x)nodes(a,out)}else if(x&&typeof x==='object'){out.push(x);if(x['@graph'])nodes(x['@graph'],out);if(x.mainEntity)nodes(x.mainEntity,out)}return out};
export function propertyRequest(message){
 const q=fold(message);
 const hasHome=/\b(?:apartament(?:e|ul)?|flat(?:uri|s)?|casa|case|caselor|locuint(?:a|e)|imobil(?:e|iare)?|proprietat(?:e|i)|houses?|apartments?|properties|property|homes?)\b/.test(q);
 const rent=/\b(?:inchiri(?:at|ere|ez|a|ari)|chirie|de inchiriat|to rent|for rent|rental|rent|lease|let(?:ting)?)\b/.test(q);
 const sale=/\b(?:de vanzare|in vanzare|cumpar|for sale|to buy|buy|sale)\b/.test(q);
 if(!hasHome||(!rent&&!sale)||/\b(?:drepturile|legislat\w*|taxe|impozit\w*|laws?|tenant rights)\b/.test(q))return null;
 const homeType=/\b(?:apartament\w*|flat\w*|apartment\w*)\b/.test(q)?'flat':'';
 const house=/\b(?:casa|case|caselor|houses?)\b/.test(q);
 const bedroom=q.match(/\b(\d{1,2})\s*(?:(?:sau|or)\s*(?:mai\s+multe|more)\s*)?(?:dormitoare?|bedrooms?|beds?)\b/);
 const minimum=bedroom&&/\b(?:minimum|minim|cel putin|at least|mai multe|or more)\b/.test(q);
 const location=(q.match(/\b(?:zona|localitatea|orasul|oras|near|around)\s+([\p{L}][\p{L}\d-]*(?:\s+[\p{L}][\p{L}\d-]*){0,3})/u)||q.match(/\bin\s+([\p{L}][\p{L}\d-]*(?:\s+[\p{L}][\p{L}\d-]*){0,3})/u))?.[1]?.split(/\s+(?:cu|si|spre|prezinta|afiseaza|arata|cauta|in|pentru|with|and|under|for|show|present|list)\b/)[0]?.trim()||'';
 const price=listingPriceConstraint(message);
 const budget=price.kind==='max'?{value:price.value,currency:price.currency,period:/\b(?:saptaman|week|pw)\w*/.test(q)?'week':'month',periodInferred:!(/\b(?:saptaman\w*|week\w*|pw|luna|lunar|month\w*|pcm)\b/.test(q))}:price.kind==='unsupported'?{value:null,currency:'',period:''}:null;
 // Unsupported bedroom constraints are never quietly dropped or reinterpreted.
 const unsupported=/\b(?:camere?|rooms?)\b/.test(q)||/\b(?:maxim|maximum|cel mult|at most|up to)\s+\d+\s+(?:dormitoare?|bedrooms?|beds?)\b/.test(q)||/\b(?:intre|between)\s+\d+\s+(?:si|and)\s+\d+\s+(?:dormitoare?|bedrooms?|beds?)\b/.test(q);

 return {mode:rent?'rent':'sale',kind:homeType&&house?'':homeType|| (house?'house':''),bedrooms:bedroom?Number(bedroom[1]):null,minimum:Boolean(minimum),location,budget,...(unsupported?{unsupported:true}:{})};
}
export function propertyDiscoveryQuery(message){
 const q=propertyRequest(message);if(!q)return clean(message);
 return [(q.kind==='flat'?'flats apartments':q.kind==='house'?'houses':'homes properties'),q.mode==='rent'?'to rent':'for sale',q.location].filter(Boolean).join(' ');
}
// Discovery leads are not offers. Recognize local-language property labels so
// a relevant foreign-language page can be checked under the existing host and
// robots policy; the structured offer and request filters still decide rows.
export function propertyLeadRelevant(source){
 const s=fold([source?.title,source?.url,...(source?.snippets||[])].filter(Boolean).join(' '));
 return /\b(?:apartment|apartments|flat|flats|house|houses|property|properties|wohnung|wohnungen|haus|immobilien|appartement|appartements|maison|piso|pisos|vivienda|appartamento|immobili|apartamento|apartamentos|woning|huizen)\b/.test(s);
}
export function extractPropertyOffers(html,url){
 const result=[];if(!key(url,url))return result;
 for(const m of String(html||'').slice(0,350000).matchAll(/<script\b[^>]*\btype\s*=\s*["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script\s*>/gi)){
  let data;try{data=JSON.parse(m[1])}catch{continue}
  for(const item of nodes(data)){
   const t=type(item['@type']);
   if(!t.some(x=>['realestatelisting','apartment','house','singlefamilyresidence','residence','accommodation'].includes(x)))continue;
   const object=one(item.itemOffered)||one(item.about)||item; if(!object||typeof object!=='object')continue;
   const offer=one(item.offers)||one(object.offers);if(!offer||typeof offer!=='object'||/aggregateoffer/i.test(String(offer['@type']||'')))continue;
   if(/outofstock|soldout|discontinued/i.test(String(offer.availability||'')))continue;
   const source=clean(item.url)||clean(offer.url)||clean(item.mainEntityOfPage?.['@id']);
   if(!source||key(source,url)!==key(url,url)||(offer.url&&key(offer.url,url)!==key(url,url)))continue;
   const title=clean(item.name)||clean(object.name);if(!title||/\b(?:sold|reserved|let agreed|no longer|withdrawn|previously listed)\b/i.test(title+' '+clean(item.description)))continue;
   const spec=one(offer.priceSpecification)||{},value=Number(offer.price??spec.price),currency=clean(offer.priceCurrency||spec.priceCurrency).toUpperCase();
   if(!Number.isFinite(value)||value<=0||!/^\w{3}$/.test(currency))continue;
   const rawPeriod=fold(spec.unitText||spec.unitCode||offer.unitText||'');
   const period=/^(?:month|monthly|mo|mon|pcm)$/.test(rawPeriod)?'month':/^(?:week|weekly|wk|wwe|pw)$/.test(rawPeriod)?'week':'';
   const functionText=fold(offer.businessFunction||'')+' '+fold(title)+' '+fold(item.description||'');
   const forRent=/\b(?:leaseout|rent|rental|to let|letting|mieten|vermietung|vermieten|louer|alquiler|alquilar|affitto|arrendamento|arrendar|huren)\b/.test(functionText)||/\b(?:location\s+(?:appartement|maison)|(?:appartement|maison)\s+location)\b/.test(fold(title));
   const forSale=/\b(?:sell|for sale|sale|kaufen|verkauf|vente|vendre|venta|vender|vendita|venda|koop|kopen)\b/.test(functionText);
   // Ambiguous pages mentioning both sale and rent do not establish the mode.
   const mode=forRent===forSale?'':forRent?'rent':'sale';
   const objType=type(object['@type']).join(' ')+' '+fold(title),kind=/\b(?:apartment|flat|maisonette|studio|wohnung|appartement|piso|appartamento|apartamento)\b/.test(objType)?'flat':/\b(?:house|residence|terraced|detached|haus|maison|casa)\b/.test(objType)?'house':'';
   const addr=one(object.address)||one(item.address),address=typeof addr==='string'?clean(addr):addr&&typeof addr==='object'?[addr.streetAddress,addr.addressLocality,addr.addressRegion,addr.postalCode,typeof addr.addressCountry==='object'?addr.addressCountry.name:addr.addressCountry].map(clean).filter(Boolean).join(', '):'';
   const seller=one(offer.seller)||one(item.seller)||one(item.provider)||null;
   const beds=object.numberOfBedrooms==null?null:Number(object.numberOfBedrooms),baths=object.numberOfBathroomsTotal==null?null:Number(object.numberOfBathroomsTotal);
   const country=clean(typeof addr?.addressCountry==='object'?addr.addressCountry?.name:addr?.addressCountry);
   result.push({url,title,kind,mode,price:value,currency,period,address,country,locality:clean(addr?.addressLocality),bedrooms:Number.isInteger(beds)&&beds>=0&&beds<=30?beds:null,bathrooms:Number.isInteger(baths)&&baths>=0&&baths<=30?baths:null,seller:clean(seller?.name),phone:clean(seller?.telephone),email:clean(seller?.email)});
  }
 }
 return result;
}
export function propertyRows(message,sources,{countryCodeForName=null,requestedCountry=''}={}){
 const q=propertyRequest(message);if(!q||q.unsupported||q.budget&&q.budget.value===null)return [];
 const locationCountry=countryCodeForName?.(q.location)||'';
 const seen=new Set(),rows=[];
 for(const source of sources||[])for(const r of source.propertyOffers||[]){
  if(q.mode!==r.mode||q.kind&&q.kind!==r.kind)continue;
  // An explicitly requested country is separate from a city constraint.
  // Missing structured country is not evidence of a matching country.
  if(requestedCountry&&(countryCodeForName?.(r.country)||'')!==requestedCountry)continue;
  if(q.location){
   // A country name in the request can be in another language than schema's
   // addressCountry. For city/region text keep the existing exact address check.
   if(locationCountry){if((countryCodeForName?.(r.country)||'')!==locationCountry)continue;}
   else if(!new RegExp('(?:^|[^\\p{L}\\p{N}])'+q.location.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'(?:$|[^\\p{L}\\p{N}])','u').test(fold(r.address)))continue;
  }
  if(q.bedrooms!==null&&(r.bedrooms===null||(q.minimum?r.bedrooms<q.bedrooms:r.bedrooms!==q.bedrooms)))continue;
  if(q.budget&&(!q.budget.currency||r.currency!==q.budget.currency||q.mode==='rent'&&(!r.period||r.period!==q.budget.period)||r.price>q.budget.value))continue;
  const k=key(r.url,r.url);if(!k||seen.has(k))continue;seen.add(k);rows.push(r);
 }
 return rows.slice(0,30);
}
export function propertyReply(rows,lang,request=null){
 const ro=lang==='ro',ca=lang==='ca';
 const q=request?propertyRequest(request):null;
 if(q&&(q.unsupported||q.budget&&q.budget.value===null))return ro?'Nu pot interpreta sigur unul dintre filtre. Te rog precizează numărul de dormitoare și, pentru buget, valoarea, moneda și perioada (lună sau săptămână).':ca?'No puc interpretar els filtres amb seguretat. Indica els dormitoris, la moneda i el període del pressupost.':'I cannot safely interpret one of the filters. Please clarify bedrooms and the budget amount, currency and rental period.';
 if(!rows.length)return ro?'Nu am putut verifica anunțuri individuale de locuințe care corespund criteriilor în paginile accesibile. Asta nu înseamnă că nu există oferte.':ca?'No he pogut verificar anuncis individuals que compleixin els criteris a les pàgines accessibles.':'I could not verify individual property listings matching the criteria on accessible pages. This does not mean there are no offers.';
 let intro=ro?'Detalii publicate în paginile individuale; verifică la sursă disponibilitatea și toate condițiile cerute. Lista nu acoperă întreaga piață; localitatea este potrivită după adresa publicată.':ca?'Dades dels anuncis individuals; comprova la disponibilitat i les condicions a la font.':'Details from individual listings; check availability and all terms at the source.';
 if(q?.mode==='rent'&&q.budget?.periodInferred)intro+=ro?' Bugetul fără perioadă a fost tratat ca lunar.':ca?' El pressupost sense període s’ha interpretat mensualment.':' A budget without a period was interpreted as monthly.';
 const headers=ro?['Proprietate','Adresă','Dormitoare','Băi','Preț','Agent / vânzător','Telefon','Email','Sursă']:ca?['Propietat','Adreça','Dormitoris','Banys','Preu','Agent','Telèfon','Correu','Font']:['Property','Address','Bedrooms','Bathrooms','Price','Agent / seller','Phone','Email','Source'];
 const line=a=>'| '+a.map(x=>clean(String(x??'')).replace(/[|\r\n]/g,' ')||'—').join(' | ')+' |';
 return [intro,'',line(headers),line(headers.map(()=> '---')),...rows.map(r=>line([r.title,r.address,r.bedrooms,r.bathrooms,r.currency+' '+r.price+(r.period?'/'+r.period:''),r.seller,r.phone,r.email,r.url]))].join('\n');
}

// A robots Allow is not a content licence. Only explicitly reviewed hostnames
// configured by the operator may be read; known restricted hosts stay blocked.
export function propertySourceAuthorized(url,configured){
 let host;try{const u=new URL(url);if(u.protocol!=='https:'||u.username||u.password)return false;host=u.hostname.toLowerCase()}catch{return false}
 if(['openrent.co.uk','housesforsaletorent.co.uk','rightmove.co.uk'].some(h=>host===h||host.endsWith('.'+h)))return false;
 const allowed=String(configured||'').split(',').map(x=>x.trim().toLowerCase()).filter(x=>/^(?:[a-z0-9-]+\.)+[a-z]{2,}$/.test(x));
 return allowed.includes(host);
}
