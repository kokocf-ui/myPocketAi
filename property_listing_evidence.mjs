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
 const hasHome=/\b(?:apartament(?:e|ul)?|flat(?:uri|s)?|casa|case|caselor|locuint(?:a|e)|imobil(?:e|iare)?|proprietat(?:e|i)|houses?|apartments?|properties|property|homes?|garsonier\w*|studio(?:uri)?|teren(?:uri)?|birou(?:ri)?|office|land)\b/.test(q);
 const rent=/\b(?:inchiri(?:at|ere|ez|a|ari)|chirie|chirii|de inchiriat|to rent|for rent|rental|rent|lease|let(?:ting)?)\b/.test(q);
 const sale=/\b(?:de vanzare|in vanzare|cumpar|for sale|to buy|buy|sale)\b/.test(q);
 // "caut chirie în Cluj" names no home type but is unambiguously property;
 // vehicle rental/sale wording never enters this route.
 const autoWords=/\b(?:masina|masini|autoturism\w*|auto|car|cars|vehicle|van|vans|rent[\s-]?a[\s-]?car|rentacar|biciclet\w*)\b/.test(q);
 if((!hasHome&&(!rent||autoWords))||(!rent&&!sale)||/\b(?:drepturile|legislat\w*|taxe|impozit\w*|laws?|tenant rights)\b/.test(q))return null;
 const homeType=/\b(?:apartament\w*|flat\w*|apartment\w*)\b/.test(q)?'flat':'';
 const house=/\b(?:casa|case|caselor|houses?)\b/.test(q);
 // USER RULE 2026-12-07: "2 camere", "maxim 3 dormitoare", "între 2 și 3 camere"
 // and price ranges/minimums are understood from any phrasing — never a
 // mechanical clarification request and never an empty list.
 const bedroom=q.match(/\b(\d{1,2})\s*(?:(?:sau|or)\s*(?:mai\s+multe|more)\s*)?(?:dormitoare?|bedrooms?|beds?|camere?|rooms?)\b/);
 const minimum=bedroom&&/\b(?:minimum|minim|cel putin|at least|mai multe|or more)\b/.test(q);
 const bedroomMax=q.match(/\b(?:maxim|maximum|cel mult|at most|up to|no more than)\s+(\d{1,2})\s*(?:dormitoare?|bedrooms?|beds?|camere?|rooms?)\b/);
 const bedroomRange=q.match(/\b(?:intre|between)\s+(\d{1,2})\s+(?:si|and)\s+(\d{1,2})\s*(?:dormitoare?|bedrooms?|beds?|camere?|rooms?)\b/);
 const location=(q.match(/\b(?:zona|localitatea|orasul|oras|near|around)\s+([\p{L}][\p{L}\d-]*(?:\s+[\p{L}][\p{L}\d-]*){0,3})/u)||q.match(/\bin\s+([\p{L}][\p{L}\d-]*(?:\s+[\p{L}][\p{L}\d-]*){0,3})/u))?.[1]?.split(/\s+(?:cu|si|spre|prezinta|afiseaza|arata|cauta|in|pentru|with|and|under|for|show|present|list)\b/)[0]?.trim()||'';
 const price=listingPriceConstraint(message);
 const period=/\b(?:saptaman|week|pw)\w*/.test(q)?'week':'month';
 const budget=price.kind==='max'?{value:price.value,currency:price.currency,period,periodInferred:!(/\b(?:saptaman\w*|week\w*|pw|luna|lunar|month\w*|pcm)\b/.test(q))}
  :price.kind==='range'?{value:price.max,minValue:price.min,currency:price.currency,period,periodInferred:!(/\b(?:saptaman\w*|week\w*|pw|luna|lunar|month\w*|pcm)\b/.test(q))}
  :price.kind==='min'?{value:null,minValue:price.value,currency:price.currency,period,periodInferred:!(/\b(?:saptaman\w*|week\w*|pw|luna|lunar|month\w*|pcm)\b/.test(q))}
  :null;

 return {mode:rent?'rent':'sale',kind:homeType&&house?'':homeType|| (house?'house':''),bedrooms:bedroom?Number(bedroom[1]):null,minimum:Boolean(minimum),bedroomsMax:bedroomMax?Number(bedroomMax[1]):bedroomRange?Number(bedroomRange[2]):null,bedroomsMin:bedroomRange?Number(bedroomRange[1]):null,location,budget};
}
export function propertyDiscoveryQuery(message){
 const q=propertyRequest(message);if(!q)return clean(message);
 return [(q.kind==='flat'?'flats apartments':q.kind==='house'?'houses':'homes properties'),q.mode==='rent'?'to rent':'for sale',q.location].filter(Boolean).join(' ');
}
//Bounded supplementary discovery queries targeting INDIVIDUAL property detail
// pages (not agency/category hub pages) when no bedroom count is specified, so
// search engines surface studio, 1, 2 and 3+ bedroom `/properties/<id>` and
// `/details/<id>` URLs instead of portal search hubs.
export function propertyVarietyQueries(message){
 const q=propertyRequest(message);
 if(!q||q.bedrooms!==null||q.bedroomsMin!=null||q.bedroomsMax!=null)return [];
 const place=q.location||clean(message);
 const mode=q.mode==='rent'?'to rent':'for sale';
 if(q.kind==='flat')return [
  ['2 bedroom 3 bedroom flats apartments',mode,'in',place,'pcm property details Floorplan'].filter(Boolean).join(' '),
  ['studio 1 bedroom 2 bedroom flats apartments',mode,'in',place,'pcm property details description'].filter(Boolean).join(' ')
 ];
 if(q.kind==='house')return [
  ['2 bedroom 3 bedroom 4 bedroom houses',mode,'in',place,'pcm property details Floorplan'].filter(Boolean).join(' ')
 ];
 return [
  ['studio 1 2 3 bedroom flats houses',mode,'in',place,'pcm property details Floorplan'].filter(Boolean).join(' ')
 ];
}

export function propertyDetailDiscoveryQuery(message){
 const q=propertyRequest(message);
 if(!q)return '';
 const place=q.location||clean(message);
 const mode=q.mode==='rent'?'to rent':'for sale';
 const bedTerm=q.bedrooms!==null?`${q.bedrooms} bedroom`:q.bedroomsMin!=null&&q.bedroomsMax!=null?`${q.bedroomsMin} ${q.bedroomsMax} bedroom`:'1 bedroom 2 bedroom 3 bedroom';
 const kindTerm=q.kind==='flat'?'flat apartment':q.kind==='house'?'house':'property';
 return [bedTerm,kindTerm,mode,'in',place,'pcm Floorplan "property details"'].filter(Boolean).join(' ');
}

// Classify a property URL as:
// - 'detail': an individual property advert/article page (carries a listing ID
//   or specific property detail slug, not a search/agency hub);
// - 'hub': a portal search results page, area category page, agency branch page,
//   or domain root (e.g. /property-to-rent/Thurrock.html, /find-agents/, /);
// - 'unknown': intermediate path that is neither clearly a hub nor a numeric-ID detail.
export function classifyPropertyUrl(rawUrl){
 let u;try{u=new URL(String(rawUrl||''));if(u.protocol!=='https:'||u.username||u.password)return 'hub'}catch{return 'hub'}
 const p=u.pathname.replace(/\/+$/,'');
 if(!p||p==='/')return 'hub';
 const lower=p.toLowerCase();
 // Explicit agency / directory / search / category / valuation / blog hubs:
 if(/(?:^|\/)(?:find-agents?|estate-agents?|letting-agents?|agents?|branches?|branch|offices?|about(?:-us)?|contact(?:-us)?|valuation|landlords?|tenants?|blog|news|guides?|area-guide|house-prices|market-trends|search|results|saved|login|register)(?:\/|$)/i.test(lower))return 'hub';
 // Single-segment or generic two-segment agency lettings/sales index pages (without numeric ID or specific property slug):
 if(/^\/(?:lettings?|sales|rentals?|to-let|for-sale|to-rent|properties|our-properties|available-properties)(?:\/[a-z-]+)?$/i.test(lower)&&!/\d{4,}/.test(lower)&&lower.split('/').filter(Boolean).every(seg=>seg.length<22))return 'hub';
 // Known portal search/category URL shapes:
 // Rightmove: /property-to-rent/Thurrock.html (hub), whereas Rightmove individual old-style /property-to-rent/property-12345678.html or OpenRent /property-to-rent/grays/2-bed-flat/2145678 carry a 5+ digit listing ID:
 if(/\/property-(?:to-rent|for-sale)(?:\/|$)/i.test(lower)&&!/(?:\/|property-)\d{5,}(?:\.html)?(?:\/|$)/i.test(lower))return 'hub';
 // Zoopla: /to-rent/property/..., /for-sale/property/..., /to-rent/flats/..., /for-sale/houses/...
 if(/\/(?:to-rent|for-sale)\/(?:property|flats|apartments|houses|bungalows|studios|rooms|commercial|branch|uk)(?:\/|$)/i.test(lower))return 'hub';
 // OnTheMarket: /to-rent/1-bed-flats/..., /for-sale/property/... (whereas individual listings are /details/12345678/)
 if(/\/(?:to-rent|for-sale)\/(?!details\/)/i.test(lower)&&!/\d{6,}/.test(lower))return 'hub';
 // OpenRent: /properties-to-rent/thurrock (hub) vs /property-to-rent/london/2-bed-flat/1234567 (detail with numeric ID)
 if(/\/properties-(?:to-rent|for-sale)(?:\/|$)/i.test(lower)&&!/\/\d{5,}(?:\/|$)/.test(lower))return 'hub';
 // SpareRoom / Gumtree / PrimeLocation / Renthom / Storia / Imobiliare / OLX category roots without listing ID:
 if(/\/(?:flats?-for-rent|apartments?-for-rent|houses?-for-rent|rooms?-for-rent|inchirieri-apartamente|vanzari-apartamente|de-inchiriat|de-vanzare|anunturi-imobiliare)(?:\/[^/\d]+)?$/i.test(lower)&&!/\d{5,}/.test(lower))return 'hub';
 // Query-driven search pages (?locationIdentifier=..., ?search=..., ?q=..., ?page=...):
 if(/(?:^|[?&])(?:locationidentifier|search|search_id|q|sort|radius|minbedrooms|maxbedrooms|minprice|maxprice|page)=/i.test(u.search)&&!/\d{6,}/.test(lower))return 'hub';

 // Strong individual property detail patterns:
 // Rightmove /properties/154000111, OnTheMarket /details/15400011, Zoopla /to-rent/details/68000333,
 // OpenRent /.../2145678, Imobiliare /oferta/...-123456, Storia /ro/oferta/...-ID..., OLX /d/oferta/...-ID...
 if(/\/(?:properties|details|property|listing|listings|advert|ad|oferta|anunt|annonce|immobilie|expose|inmueble|immobile)\/[a-z0-9/_-]*\d{5,}[a-z0-9_-]*$/i.test(lower))return 'detail';
 if(/\/(?:to-rent|for-sale)\/details\/\d{5,}/i.test(lower))return 'detail';
 if(/-id[a-z0-9]{4,}$/i.test(lower))return 'detail';
 // Descriptive slug ending with a 5+ digit listing ID (e.g. /uk/thurrock/grays-2-bedroom-apartment-778899 or /itm/123456789):
 const segments=lower.split('/').filter(Boolean);
 const leaf=segments.at(-1)||'';
 if(/\d{5,}/.test(leaf)&&!/^(?:page|p)-?\d+$/.test(leaf))return 'detail';
 // Multi-segment descriptive property slug with bedroom/type words + street/postcode/id (e.g. agency site /property/2-bedroom-flat-high-street-grays-rm17):
 if(segments.length>=2&&/\b(?:\d+-bed(?:room)?|studio|garsoniera|\d+-camere|flat|apartment|apartament|house|casa|maisonette)\b/.test(leaf.replace(/[-_]/g,' '))&&leaf.length>=22&&!/\b(?:in-thurrock|in-grays|to-rent|for-sale|for-rent)$/.test(leaf))return 'detail';

 return 'unknown';
}

export function isPropertyDetailUrl(rawUrl){
 return classifyPropertyUrl(rawUrl)==='detail';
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
 const q=propertyRequest(message);if(!q)return [];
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
  if(q.bedroomsMax!=null&&(r.bedrooms===null||r.bedrooms>q.bedroomsMax))continue;
  if(q.bedroomsMin!=null&&(r.bedrooms===null||r.bedrooms<q.bedroomsMin))continue;
  if(q.budget&&(!q.budget.currency||r.currency!==q.budget.currency||q.mode==='rent'&&(!r.period||r.period!==q.budget.period)||q.budget.value!=null&&r.price>q.budget.value||q.budget.minValue!=null&&r.price<q.budget.minValue))continue;
  const k=key(r.url,r.url);if(!k||seen.has(k))continue;seen.add(k);rows.push(r);
 }
 return rows.slice(0,30);
}
export function propertyReply(rows,lang,request=null){
 const ro=lang==='ro',ca=lang==='ca';
 const q=request?propertyRequest(request):null;
 // USER RULE 2026-12-07: no mechanical clarification requests; filters are
 // understood from natural phrasing and applied honestly to the results.
 if(!rows.length)return ro?'Nu am putut verifica anunțuri individuale de locuințe care corespund criteriilor în paginile accesibile. Asta nu înseamnă că nu există oferte.':ca?'No he pogut verificar anuncis individuals que compleixin els criteris a les pàgines accessibles.':'I could not verify individual property listings matching the criteria on accessible pages. This does not mean there are no offers.';
 let intro=ro?'Detalii publicate în paginile individuale; verifică la sursă disponibilitatea și toate condițiile cerute. Lista nu acoperă întreaga piață; localitatea este potrivită după adresa publicată.':ca?'Dades dels anuncis individuals; comprova la disponibilitat i les condicions a la font.':'Details from individual listings; check availability and all terms at the source.';
 if(q?.mode==='rent'&&q.budget?.periodInferred)intro+=ro?' Bugetul fără perioadă a fost tratat ca lunar.':ca?' El pressupost sense període s’ha interpretat mensualment.':' A budget without a period was interpreted as monthly.';
 const headers=ro?['Proprietate','Adresă','Dormitoare','Băi','Preț','Agent / vânzător','Telefon','Email','Sursă']:ca?['Propietat','Adreça','Dormitoris','Banys','Preu','Agent','Telèfon','Correu','Font']:['Property','Address','Bedrooms','Bathrooms','Price','Agent / seller','Phone','Email','Source'];
 const linkCell=u=>{try{const h=new URL(String(u)).hostname.replace(/^www\./,'');return '['+h+']('+String(u)+')'}catch{return String(u||'')}};
 const line=a=>'| '+a.map(x=>clean(String(x??'')).replace(/[|\r\n]/g,' ')||'—').join(' | ')+' |';
 return [intro,'',line(headers),line(headers.map(()=> '---')),...rows.map(r=>line([r.title,r.address,r.bedrooms,r.bathrooms,r.currency+' '+r.price+(r.period?'/'+r.period:''),r.seller,r.phone,r.email,linkCell(r.url)]))].join('\n');
}

// Repair Markdown listing tables whose Source/Link column was written by the LLM
// as a plain publisher/portal name (e.g. "Rightmove", "Renthom") OR as an
// agency/category hub URL (e.g. https://www.rightmove.co.uk/property-to-rent/Thurrock.html),
// by matching ONLY against real retrieved HTTPS URLs in `sources`, strongly
// preferring individual property/item detail URLs (`kind === 'detail'`) over hub pages.
// Never invents URLs that were not retrieved in `sources`.
export function attachRetrievedTableSourceLinks(replyText,sources){
 const raw=String(replyText||'');
 if(!raw.includes('|')||!Array.isArray(sources)||!sources.length)return raw;
 const validSources=[];
 for(const s of sources){
  let u;try{u=new URL(String(s?.url||''));if(u.protocol!=='https:'||u.username||u.password)continue}catch{continue}
  const host=u.hostname.toLowerCase().replace(/^www\./,'');
  const root=host.split('.')[0]||'';
  const hay=fold([s?.title,u.pathname.replace(/[/._-]+/g,' '),...(Array.isArray(s?.snippets)?s.snippets:[]),s?.pageEvidence||''].filter(Boolean).join(' '));
  const kind=classifyPropertyUrl(u.toString());
  validSources.push({url:u.toString(),host,root,hay,kind,detail:kind==='detail'});
 }
 if(!validSources.length)return raw;
 const splitCells=line=>line.trim().replace(/^\|/,'').replace(/\|$/,'').split('|').map(x=>x.trim());
 const extractCellUrl=cell=>{const m=String(cell||'').match(/https?:\/\/[^\s)]+/i);return m?m[0].replace(/[.,;!?]+$/,''):'';};
 const extractCellLabel=cell=>{
  const str=String(cell||'').replace(/\*+/g,'').trim();
  const md=str.match(/\[([^\]]+)\]\(\s*https?:\/\/[^\s)]+\s*\)/i);
  if(md)return md[1].trim();
  if(/^https?:\/\//i.test(str)){try{return new URL(str).hostname.replace(/^www\./,'')}catch{return str}}
  return str.replace(/[\[\]()]/g,'').trim();
 };
 const lines=raw.split(/\r?\n/);
 const out=[];
 for(let i=0;i<lines.length;){
  if(i+2>=lines.length||!lines[i].includes('|')||!/^\s*\|?(?:\s*:?-{3,}:?\s*\|)+\s*:?-{3,}:?\s*\|?\s*$/.test(lines[i+1])){
   out.push(lines[i++]);continue;
  }
  const headers=splitCells(lines[i]);
  if(headers.length<2||headers.length>16){out.push(lines[i++]);continue;}
  const sourceCol=headers.findIndex(h=>/^(?:\*\*)?(?:surs[aă]|source|font|anun[tț]|anunci|listing|link|url|portal|site)(?:\*\*)?$/i.test(h.trim()));
  let j=i+2;const rowLines=[];
  while(j<lines.length&&/^\s*\|/.test(lines[j])&&lines[j].includes('|')){
   const vals=splitCells(lines[j]);
   if(vals.length!==headers.length)break;
   rowLines.push({raw:lines[j],vals});j++;
  }
  if(sourceCol<0||!rowLines.length){out.push(lines[i++]);continue;}
  out.push(lines[i],lines[i+1]);
  const usedUrls=new Set();
  for(const row of rowLines){
   const existingUrl=extractCellUrl(row.vals[sourceCol]);
   if(existingUrl&&classifyPropertyUrl(existingUrl)==='detail'&&validSources.some(s=>s.url===existingUrl)){
    usedUrls.add(existingUrl);
   }
  }
  for(const row of rowLines){
   const cell=row.vals[sourceCol];
   const existingUrl=extractCellUrl(cell);
   const existingVerifiedDetail=existingUrl&&classifyPropertyUrl(existingUrl)==='detail'&&validSources.some(s=>s.url===existingUrl);
   if(existingVerifiedDetail){out.push(row.raw);continue;}
   // If the cell already has a real URL that is NOT a hub (e.g. a non-property generic product URL in validSources), keep it unless a better detail URL matches.
   const existingInSources=existingUrl?validSources.find(s=>s.url===existingUrl):null;
   if(existingInSources&&existingInSources.kind!=='hub'){
    usedUrls.add(existingInSources.url);
    out.push(row.raw);
    continue;
   }
   const cleanLabel=extractCellLabel(cell);
   let portalKey=fold(cleanLabel).replace(/[^a-z0-9]/g,'');
   if(existingUrl&&(!portalKey||portalKey.length<3)){
    try{portalKey=new URL(existingUrl).hostname.replace(/^www\./,'').split('.')[0].replace(/[^a-z0-9]/g,'')}catch{}
   }
   if(!cleanLabel&&!existingUrl){out.push(row.raw);continue;}
   if(!existingUrl&&/^(?:—|-|n\/a|none|necunoscut|neconfirmat|unknown|not confirmed)$/i.test(cleanLabel)){out.push(row.raw);continue;}
   const rowTokens=fold(row.vals.filter((_,idx)=>idx!==sourceCol).join(' '))
    .replace(/[£€$]/g,' ')
    .split(/[^a-z0-9]+/)
    .filter(tok=>tok.length>=3&&!/^(?:pcm|month|luna|camere|camera|bedroom|bedrooms|bed|flat|apartment|apartament|apartamente|sq|ft|mp|ron|eur|gbp|neconfirmat|neverificat)$/.test(tok));
   const bedMatch=fold(row.vals.filter((_,idx)=>idx!==sourceCol).join(' ')).match(/\b(studio|garsonier\w*|[1-6])\s*(?:camera|camere|dormitor|dormitoare|bed|bedroom|bedrooms|room|rooms)?\b/);
   const bedToken=bedMatch?(bedMatch[1].startsWith('garson')||bedMatch[1]==='studio'?'studio':bedMatch[1]):'';
   const priceNums=[...row.vals.join(' ').matchAll(/\b\d[\d,.]{2,}\b/g)].map(m=>m[0].replace(/[,.]/g,'')).filter(n=>n.length>=3);
   const hostMatches=validSources.filter(s=>{
    const hostCompact=s.host.replace(/[^a-z0-9]/g,''),rootCompact=s.root.replace(/[^a-z0-9]/g,'');
    return portalKey.length>=3&&(hostCompact.includes(portalKey)||portalKey.includes(rootCompact)&&rootCompact.length>=4);
   });
   const detailHostMatches=hostMatches.filter(s=>s.detail);
   const anyDetailSources=validSources.filter(s=>s.detail);
   // Prefer detail URLs on the named portal; if that portal only returned a hub
   // page in search results, check if another retrieved detail URL matches the
   // exact price + location/bedroom tokens of this row; otherwise fall back to hostMatches.
   let pool=detailHostMatches.length?detailHostMatches:[];
   if(!pool.length&&anyDetailSources.length){
    const crossPortalMatches=anyDetailSources.filter(cand=>{
     const hayDigits=cand.hay.replace(/[,.]/g,'');
     const priceHit=priceNums.length>0&&priceNums.some(num=>hayDigits.includes(num));
     const tokenHits=rowTokens.filter(tok=>cand.hay.includes(tok)).length;
     return (priceHit&&tokenHits>=1)||tokenHits>=3;
    });
    if(crossPortalMatches.length)pool=crossPortalMatches;
   }
   if(!pool.length)pool=hostMatches.length?hostMatches:(validSources.length===1?validSources:[]);
   if(!pool.length){out.push(row.raw);continue;}
   let best=null,bestScore=-1e9;
   for(const cand of pool){
    let score=cand.kind==='detail'?30:cand.kind==='unknown'?5:-15;
    if(!usedUrls.has(cand.url))score+=8;
    const hayDigits=cand.hay.replace(/[,.]/g,'');
    for(const num of priceNums)if(hayDigits.includes(num))score+=14;
    if(bedToken){
     if(bedToken==='studio'&&/\bstudio\b/.test(cand.hay))score+=8;
     else if(new RegExp('\\b'+bedToken+'\\s*(?:bed|bedroom|bedrooms|camere|camera|room|rooms)\\b').test(cand.hay))score+=8;
    }
    for(const tok of rowTokens)if(cand.hay.includes(tok))score+=4;
    if(score>bestScore){bestScore=score;best=cand;}
   }
   if(best){
    usedUrls.add(best.url);
    const useCandidateHost=hostMatches.length===0||best.host!==hostMatches[0]?.host;
    const label=(useCandidateHost?best.host:(cleanLabel.slice(0,60)||best.host));
    const nextVals=[...row.vals];
    nextVals[sourceCol]=`[${label}](${best.url})`;
    out.push('| '+nextVals.join(' | ')+' |');
   }else{
    out.push(row.raw);
   }
  }
  i=j;
 }
 return out.join('\n');
}
export function extractPropertyDetailLinksFromHtml(rawHtml,sourceUrl){
 let base;try{base=new URL(String(sourceUrl||''));if(base.protocol!=='https:')return []}catch{return []}
 const html=String(rawHtml||'').slice(0,350000);
 const found=new Map();
 for(const m of html.matchAll(/<a\b[^>]*\bhref\s*=\s*["']([^"']+)["'][^>]*>([\s\S]*?)<\/a\s*>/gi)){
  let u;try{u=new URL(m[1].replace(/&amp;/g,'&'),base)}catch{continue}
  if(u.protocol!=='https:'||u.origin!==base.origin||u.username||u.password)continue;
  u.hash='';
  ["utm_source","utm_medium","utm_campaign","utm_term","utm_content","fbclid","gclid","channel","searchType","index"].forEach(k=>u.searchParams.delete(k));
  if(u.search&&/\d{5,}/.test(u.pathname))u.search='';
  if(u.href===base.href||classifyPropertyUrl(u.href)!=='detail')continue;
  if(found.has(u.href))continue;
  const anchorText=m[2].replace(/<[^>]+>/g,' ').replace(/&nbsp;|&#160;/gi,' ').replace(/&pound;|&#163;/gi,'£').replace(/&euro;|&#8364;/gi,'€').replace(/&amp;/g,'&').replace(/\s+/g,' ').trim();
  const nextAnchor=html.slice(m.index+m[0].length,m.index+1600).search(/<a\b[^>]*\bhref\s*=\s*["'][^#][^"']*["']/i);
  const windowEnd=nextAnchor>=0?Math.min(m.index+1600,m.index+m[0].length+nextAnchor):m.index+1600;
  const around=html.slice(Math.max(0,m.index-220),windowEnd).replace(/<[^>]+>/g,' ').replace(/&nbsp;|&#160;/gi,' ').replace(/&pound;|&#163;/gi,'£').replace(/&euro;|&#8364;/gi,'€').replace(/&amp;/g,'&').replace(/\s+/g,' ').trim();
  const title=(anchorText.length>=8&&!/^(?:view|see|more|details?|read|open|click|photo|map|floorplan|brochure)\b/i.test(anchorText)?anchorText:around.slice(0,160))||u.pathname.split('/').filter(Boolean).at(-1).replace(/[-_]/g,' ');
  if(/\b(?:sold\s+stc|let\s+agreed|under\s+offer|withdrawn)\b/i.test(anchorText+' '+around))continue;
  found.set(u.href,{url:u.href,title:clean(title).slice(0,220),snippets:[clean(around).slice(0,420)].filter(Boolean)});
  if(found.size>=18)break;
 }
 return [...found.values()];
}
export function extractPropertyDetailLinksFromSources(sources){
 const found=new Map();
 for(const s of sources||[]){
  let base;try{base=new URL(String(s?.url||''));if(base.protocol!=='https:')continue}catch{continue}
  const chunks=[...(Array.isArray(s?.snippets)?s.snippets:[]),s?.pageText||'',s?.pageEvidence||''].filter(Boolean);
  for(const chunk of chunks){
   const str=String(chunk);
   // 1. Markdown or absolute HTTPS property detail links inside provider snippets/highlights:
   for(const m of str.matchAll(/https:\/\/[a-z0-9.-]+\.[a-z]{2,}\/[^\s)"'<>]+/gi)){
    let u;try{u=new URL(m[0].replace(/[.,;!?]+$/,''))}catch{continue}
    if(u.protocol!=='https:'||u.username||u.password)continue;
    u.hash='';
    ["utm_source","utm_medium","utm_campaign","utm_term","utm_content","fbclid","gclid","channel","searchType","index"].forEach(k=>u.searchParams.delete(k));
    if(u.search&&/\d{5,}/.test(u.pathname))u.search='';
    if(classifyPropertyUrl(u.href)!=='detail'||found.has(u.href))continue;
    const around=str.slice(Math.max(0,m.index-200),m.index+m[0].length+260).replace(/\s+/g,' ').trim();
    if(/\b(?:sold\s+stc|let\s+agreed|under\s+offer|withdrawn)\b/i.test(around))continue;
    found.set(u.href,{url:u.href,title:clean(around.slice(0,180)||s?.title||u.href),snippets:[clean(around).slice(0,420)].filter(Boolean),providers:Array.isArray(s?.providers)?s.providers:[]});
    if(found.size>=18)return [...found.values()];
   }
   // 2. Relative property detail paths on the same portal host inside snippets (e.g. /properties/154000111 or /to-rent/details/68000333):
   for(const m of str.matchAll(/(?:^|[\s("'])(\/(?:properties|to-rent\/details|for-sale\/details|details|property-to-rent|property|listing)\/[a-z0-9/_-]*\d{5,}[a-z0-9/_.-]*)/gi)){
    let u;try{u=new URL(m[1],base.origin)}catch{continue}
    u.hash='';u.search='';
    if(classifyPropertyUrl(u.href)!=='detail'||found.has(u.href))continue;
    const around=str.slice(Math.max(0,m.index-200),m.index+m[0].length+260).replace(/\s+/g,' ').trim();
    if(/\b(?:sold\s+stc|let\s+agreed|under\s+offer|withdrawn)\b/i.test(around))continue;
    found.set(u.href,{url:u.href,title:clean(around.slice(0,180)||s?.title||u.href),snippets:[clean(around).slice(0,420)].filter(Boolean),providers:Array.isArray(s?.providers)?s.providers:[]});
    if(found.size>=18)return [...found.values()];
   }
  }
 }
 return [...found.values()];
}
// A robots Allow is not a content licence. Only explicitly reviewed hostnames
// configured by the operator may be read; known restricted hosts stay blocked.
export function propertySourceAuthorized(url,configured){
 let host;try{const u=new URL(url);if(u.protocol!=='https:'||u.username||u.password)return false;host=u.hostname.toLowerCase()}catch{return false}
 if(['openrent.co.uk','housesforsaletorent.co.uk','rightmove.co.uk'].some(h=>host===h||host.endsWith('.'+h)))return false;
 const allowed=String(configured||'').split(',').map(x=>x.trim().toLowerCase()).filter(x=>/^(?:[a-z0-9-]+\.)+[a-z]{2,}$/.test(x));
 return allowed.includes(host);
}
