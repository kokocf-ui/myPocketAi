import {structuredDataScripts,consistentStructuredOffers} from './structured_offer_data.mjs';
import {extractPropertyHiveOffer} from './property_html_offer.mjs';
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
 const bedroomRange=q.match(/\b(?:(?:intre|between)\s+)?(\d{1,2})\s*(?:-|–|—|si|and|to)\s*(\d{1,2})\s*(?:dormitoare?|bedrooms?|beds?|camere?|rooms?)\b/);
 const location=(q.match(/\b(?:zona|localitatea|orasul|oras|near|around)\s+([\p{L}][\p{L}\d-]*(?:\s+[\p{L}][\p{L}\d-]*){0,3})/u)||q.match(/\bin\s+([\p{L}][\p{L}\d-]*(?:\s+[\p{L}][\p{L}\d-]*){0,3})/u))?.[1]?.split(/\s+(?:cu|si|spre|prezinta|afiseaza|arata|cauta|in|pentru|with|and|under|for|show|present|list|sub|pana|maxim|minimum|minim|maximum|over|above|below|between|buget|budget|up)\b/)[0]?.trim()||'';
 const price=listingPriceConstraint(message);
 const period=/\b(?:saptaman|week|pw)\w*/.test(q)?'week':'month';
 const budget=price.kind==='max'?{value:price.value,currency:price.currency,period,periodInferred:!(/\b(?:saptaman\w*|week\w*|pw|luna|lunar|month\w*|pcm)\b/.test(q))}
  :price.kind==='range'?{value:price.max,minValue:price.min,currency:price.currency,period,periodInferred:!(/\b(?:saptaman\w*|week\w*|pw|luna|lunar|month\w*|pcm)\b/.test(q))}
  :price.kind==='min'?{value:null,minValue:price.value,currency:price.currency,period,periodInferred:!(/\b(?:saptaman\w*|week\w*|pw|luna|lunar|month\w*|pcm)\b/.test(q))}
  :null;

 return {mode:rent?'rent':'sale',kind:homeType&&house?'':homeType|| (house?'house':''),bedrooms:bedroomRange||bedroomMax?null:bedroom?Number(bedroom[1]):null,minimum:Boolean(minimum),bedroomsMax:bedroomMax?Number(bedroomMax[1]):bedroomRange?Number(bedroomRange[2]):null,bedroomsMin:bedroomRange?Number(bedroomRange[1]):null,location,budget};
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

 // Agency PropertyHive permalinks carry a descriptive slug, not a numeric ID.
 if(/^\/property\/[a-z0-9]+(?:-[a-z0-9]+){1,}\/?$/i.test(lower)&&!/(?:for-sale|to-rent|search|results)$/.test(lower))return 'detail';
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
function pageCanonical(rawHtml,base){
 const html=String(rawHtml||'').slice(0,350000);
 const links=[...html.matchAll(/<link\b[^>]*\brel\s*=\s*["']canonical["'][^>]*>/gi)].map(m=>m[0])
  .concat([...html.matchAll(/<meta\b[^>]*\bproperty\s*=\s*["']og:url["'][^>]*>/gi)].map(m=>m[0]));
 for(const tag of links){
  const href=(tag.match(/\b(?:href|content)\s*=\s*["']([^"']+)["']/i)||[])[1];
  if(!href)continue;
  try{const u=new URL(href.replace(/&amp;/g,'&'),base);if(u.protocol!=='https:')continue;u.hash='';return u.toString()}catch{}
 }
 return '';
}
export function extractPropertyOffers(html,url){
 const result=[];if(!key(url,url))return result;
 // Listing state in visible page content overrides stale embedded JSON-LD.
 // Ignore related-listing widgets: only an explicit page-level status banner
 // or heading may veto this advert.
 const visibleStatus=String(html||'').slice(0,350000).replace(/<script\b[\s\S]*?<\/script>/gi,'').match(/<(?:h[1-3]|[^>]+(?:class|id)=["'][^"']*(?:status|availability)[^"']*["'])[^>]*>([\s\S]*?)<\//gi)||[];
 if(visibleStatus.some(x=>/\b(?:sold(?:\s+stc)?|let\s+agreed|under\s+offer|withdrawn|no\s+longer\s+available|property\s+(?:not\s+found|removed)|listing\s+(?:expired|removed|unavailable))\b/i.test(x.replace(/<[^>]+>/g,' '))))return result;
 for(const m of structuredDataScripts(html)){
  let data;try{data=JSON.parse(m[1])}catch{continue}
  for(const item of nodes(data)){
   const t=type(item['@type']);
   if(!t.some(x=>['realestatelisting','apartment','house','singlefamilyresidence','residence','accommodation'].includes(x)))continue;
   const object=one(item.itemOffered)||one(item.about)||item; if(!object||typeof object!=='object')continue;
   const offer=one(item.offers)||one(object.offers);if(!offer||typeof offer!=='object'||/aggregateoffer/i.test(String(offer['@type']||'')))continue;

   const validUntil=offer.validThrough||offer.availabilityEnds;

   // REPORTED 2026-12-11: "până ieri îmi găsea anunțuri... de ieri nu mai
   // găsește nimic", and the link did not lead to the advert. Two rules caused
   // it: a mismatching offer.url discarded the whole advert, and every offer of
   // a page was forced to share the page URL. The structured data on a page we
   // did read may point at the individual advert (or at the agent's contact
   // page); accept it when it identifies an advert, and always keep the page we
   // actually read as provenance.
   const identity=clean(item.url)||clean(item.mainEntityOfPage?.['@id'])||clean(offer.url);
   if(!identity)continue;
   const samePage=key(identity,url)===key(url,url);
   const canonical=pageCanonical(html,url);
   const canonicalAdvert=!samePage&&canonical&&key(identity,canonical)===key(canonical,canonical)&&classifyPropertyUrl(identity)==='detail';
   // Another advert's URL on a page that is not that advert is never inherited.
   // A link to the agent/portal (not another advert) does not invalidate the
   // advert we are reading: the page itself stays the advert.
   const foreignAdvert=!samePage&&!canonicalAdvert&&classifyPropertyUrl(identity)==='detail';
   if((!samePage&&!canonicalAdvert)||foreignAdvert)continue;
   const advertUrl=samePage?'':identity;
   if(/outofstock|soldout|discontinued|reserved/i.test(String(offer.availability||''))||validUntil&&Number.isFinite(Date.parse(validUntil))&&Date.parse(validUntil)<Date.now()){result.push({url,evidenceUnavailable:true});continue;}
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
   const objType=type(object['@type']).join(' ')+' '+fold(title),kind=/\b(?:apartment|flat|maisonette|studio|wohnung|appartement|piso|appartamento|apartamento)\b/.test(objType)?'flat':/\b(?:house|singlefamilyresidence|terraced|detached|haus|maison|casa)\b/.test(objType)?'house':'';
   const addr=one(object.address)||one(item.address),address=typeof addr==='string'?clean(addr):addr&&typeof addr==='object'?[addr.streetAddress,addr.addressLocality,addr.addressRegion,addr.postalCode,typeof addr.addressCountry==='object'?addr.addressCountry.name:addr.addressCountry].map(clean).filter(Boolean).join(', '):'';
   const seller=one(offer.seller)||one(item.seller)||one(item.provider)||null;
   const beds=object.numberOfBedrooms==null?null:Number(object.numberOfBedrooms),baths=object.numberOfBathroomsTotal==null?null:Number(object.numberOfBathroomsTotal);
   const country=clean(typeof addr?.addressCountry==='object'?addr.addressCountry?.name:addr?.addressCountry);
   result.push({evidenceFormat:m[2]||'jsonld',url:advertUrl||url,evidencePage:url,...(advertUrl?{advertUrl}:{}),title,kind,mode,price:value,currency,period,address,country,locality:clean(addr?.addressLocality),bedrooms:Number.isInteger(beds)&&beds>=0&&beds<=30?beds:null,bathrooms:Number.isInteger(baths)&&baths>=0&&baths<=30?baths:null,seller:clean(seller?.name),phone:clean(seller?.telephone),email:clean(seller?.email)});
  }
 }
 return result.length?consistentStructuredOffers(result):extractPropertyHiveOffer(html,url);
}
// Missing evidence is not a contradiction. Unknown candidates are kept
// separate, never counted as confirmed matches or mixed into their table.
export function propertyAssessment(message,sources,{countryCodeForName=null,requestedCountry=''}={}){
 const q=propertyRequest(message),result={matched:[],uncertain:[],rejected:[]};if(!q)return result;
 const locationCountry=countryCodeForName?.(q.location)||'';
 const seen=new Set();
 for(const source of sources||[])for(const r of source.propertyOffers||[]){
  const missing=[],conflicts=[];
  const k=key(r.url,r.url);if(!k||seen.has(k))continue;seen.add(k);
  const provenOn=r.evidencePage||r.url;
  if(source.pageFetchStatus&&source.pageFetchStatus!=='fetched'||source.url&&key(provenOn,provenOn)!==key(source.url,source.url)){result.rejected.push({row:r,reasons:['page_unverified_or_wrong_url']});continue}
  const compare=(field,requested,observed)=>{if(!requested)return;if(observed==null||observed==='')missing.push(field);else if(requested!==observed)conflicts.push(field)};
  compare('mode',q.mode,r.mode);compare('kind',q.kind,r.kind);
  const observedCountry=countryCodeForName?.(r.country)||(/^[A-Z]{2}$/.test(r.country||'')?r.country:'');
  compare('country',requestedCountry||locationCountry,observedCountry);
  if(q.location&&!locationCountry){
   const needle=q.location.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
   if(!new RegExp('(?:^|[^\\p{L}\\p{N}])'+needle+'(?:$|[^\\p{L}\\p{N}])','u').test(fold([r.address,r.locality,...(r.adminAreas||[])].filter(Boolean).join(', '))))missing.push('location');
  }
  if(q.bedrooms!==null||q.bedroomsMax!=null||q.bedroomsMin!=null){
   if(r.bedrooms==null)missing.push('bedrooms');
   else if(q.bedrooms!==null&&(q.minimum?r.bedrooms<q.bedrooms:r.bedrooms!==q.bedrooms)||q.bedroomsMax!=null&&r.bedrooms>q.bedroomsMax||q.bedroomsMin!=null&&r.bedrooms<q.bedroomsMin)conflicts.push('bedrooms');
  }
  // A number without currency cannot be silently turned into a price cap.
  let comparison=null;
  if(q.budget?.currency){
   compare('currency',q.budget.currency,r.currency);
   let price=r.price;
   if(q.mode==='rent'){
    if(!r.period)missing.push('period');
    else if(r.period!==q.budget.period){
     if(r.period==='week'&&q.budget.period==='month')price=price*52/12;
     else if(r.period==='month'&&q.budget.period==='week')price=price*12/52;
     else missing.push('period');
     if(!missing.includes('period'))comparison={comparisonPrice:price,comparisonPeriod:q.budget.period};
    }
   }
   if(price==null||!Number.isFinite(price))missing.push('price');
   else if(!missing.includes('period')&&r.currency===q.budget.currency&&(q.budget.value!=null&&price>q.budget.value||q.budget.minValue!=null&&price<q.budget.minValue))conflicts.push('price');
  }
  if(conflicts.length)result.rejected.push({row:r,reasons:conflicts});
  else if(missing.length)result.uncertain.push({row:r,reasons:missing});
  else result.matched.push(comparison?{...r,...comparison}:r);
 }
 result.matched.sort((a,b)=>a.currency.localeCompare(b.currency)||String(a.period||'').localeCompare(String(b.period||''))||a.price-b.price);
 result.matched=result.matched.slice(0,30);return result;
}
export function propertyRows(message,sources,options={}){return propertyAssessment(message,sources,options).matched}
export function propertyReply(rows,lang,request=null){
 const ro=lang==='ro',ca=lang==='ca';
 const q=request?propertyRequest(request):null;
 // USER RULE 2026-12-07: no mechanical clarification requests; filters are
 // understood from natural phrasing and applied honestly to the results.
 const line=a=>'| '+a.map(x=>String(x??'').replace(/[|\r\n]/g,' ').trim()||'—').join(' | ')+' |';
 if(!rows.length){
  const title=ro?'Nu am putut verifica anunțuri individuale care respectă toate criteriile. Nu afișez apartamente în locul caselor, alte zone sau anunțuri retrase/inaccesibile. Asta nu înseamnă că nu există oferte.':ca?'No he pogut verificar anuncis individuals que compleixin tots els criteris. No mostro anuncis inaccessibles o retirats.':'No individual listings matching all criteria could be verified. I have excluded wrong property types, other areas and withdrawn/inaccessible adverts. This does not mean no offers exist.';
  if(!q)return title;
  const rooms=q.bedroomsMin!=null?`${q.bedroomsMin}–${q.bedroomsMax}`:q.bedroomsMax!=null?'≤ '+q.bedroomsMax:q.bedrooms!=null?String(q.bedrooms)+(q.minimum?'+':''):'—';
  return [title,'',line(ro?['Criteriu','Căutare aplicată']:['Filter','Applied search']),line(['---','---']),
   line([ro?'Operațiune':'Transaction',q.mode==='rent'?(ro?'Închiriere':'Rent'):(ro?'Vânzare':'Sale')]),
   line([ro?'Tip':'Type',q.kind==='house'?(ro?'Casă':'House'):q.kind==='flat'?(ro?'Apartament':'Flat'):'—']),
   line([ro?'Zonă':'Area',q.location]),line([ro?'Camere / dormitoare':'Rooms / bedrooms',rooms]),
   '',ro?'Disponibilitatea nu este confirmată fără verificarea paginii individuale și confirmarea agentului.':'Availability is not confirmed without checking the individual advert and confirmation from the agent.'].join('\n');
 }
 let intro=ro?'Anunțuri individuale verificate în paginile accesibile. Disponibilitatea finală se confirmă la agent; lista nu acoperă întreaga piață.':ca?'Anuncis individuals comprovats; confirma la disponibilitat amb l’agent.':'Individual adverts checked on accessible pages. Confirm current availability with the agent; this is not the entire market.';
 if(q?.mode==='rent'&&q.budget?.periodInferred)intro+=ro?' Bugetul fără perioadă a fost tratat ca lunar.':' A budget without a period was interpreted as monthly.';
 if(rows.some(r=>r.comparisonPeriod))intro+=ro?' Pentru buget, săptămânal/lunar a fost comparat ca echivalent mediu anual (52 de săptămâni / 12 luni), nu ca patru săptămâni pe lună.':' Weekly/monthly budget comparisons use the annual-average equivalent (52 weeks / 12 months), not four weeks per month.';
 // Reported on the phone: a bare "3 2" instead of "3 dormitoare, 2 băi".
 const bedroomsLabel=(n,language)=>{
  if(n==null)return language==='ro'?'dormitoare neconfirmate':'bedrooms not stated';
  if(language==='ro')return n===1?'1 dormitor':n+' dormitoare';
  return n===1?'1 bedroom':n+' bedrooms';
 };
 const bathroomsLabel=(n,language)=>{
  if(n==null)return language==='ro'?'băi neconfirmate':'bathrooms not stated';
  if(language==='ro')return n===1?'1 baie':n+' băi';
  return n===1?'1 bathroom':n+' bathrooms';
 };
 const headers=ro?['Proprietate','Detalii','Preț','Sursă']:ca?['Propietat','Detalls','Preu','Font']:['Property','Details','Price','Source'];
 const linkCell=u=>{try{const parsed=new URL(String(u));if(parsed.protocol!=='https:')return '—';return '['+parsed.hostname.replace(/^www\./,'')+']('+String(u).replace(/\(/g,'%28').replace(/\)/g,'%29')+')'}catch{return '—'}};
 const details=r=>[
  (ro?'Tip: ':'Type: ')+(r.kind==='house'?(ro?'casă':'house'):r.kind==='flat'?(ro?'apartament':'flat'):'—'),
  (ro?'Adresă: ':'Address: ')+clean(r.address),
  bedroomsLabel(r.bedrooms,ro?'ro':'en')+' · '+bathroomsLabel(r.bathrooms,ro?'ro':'en'),
  (ro?'Agent: ':'Agent: ')+(clean(r.seller)||'—'),
  ...(r.phone?[(ro?'Telefon: ':'Phone: ')+clean(r.phone)]:[]),
  ...(r.email?['Email: '+clean(r.email)]:[])
 ].join(' · ');
 return [intro,'',line(headers),line(headers.map(()=> '---')),...rows.map(r=>line([clean(r.title),details(r),r.currency+' '+r.price+(r.period?'/'+(r.period==='month'?(ro?'lună':'month'):(ro?'săptămână':'week')):''),linkCell(r.url)]))].join('\n');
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
   // A portal name, matching price or similar locality cannot establish row identity.
   // Keep the field explicitly unresolved rather than attach another property's URL.
   const vals=[...row.vals];
   vals[sourceCol]='—';
   out.push('| '+vals.join(' | ')+' |');
  }
  i=j;
 }
 return out.join('\n');
}
// USER REPORT 2026-12-11: "la imobiliare, doar prezintă ce să caute, fără
// rezultate". Automated reading is limited to operator-authorised hosts, so a
// search in an area those hosts do not cover ends with an empty table. The
// retrieved pages themselves are still real and useful: list them as pages to
// open, never as price rows, never as proof that an offer exists.
const PROPERTY_LINK_DENY=/(?:^|\.)(?:wikipedia\.org|facebook\.com|instagram\.com|youtube\.com|youtu\.be|twitter\.com|x\.com|reddit\.com|tiktok\.com|pinterest\.[a-z.]+|linkedin\.com|threads\.net)$/i;
export function propertyDiscoveryLinks(message,sources,{limit=6,perHost=2}={}){
 const q=propertyRequest(message);if(!q)return [];
 const out=[],seen=new Set(),hostCount=new Map();
 for(const source of sources||[]){
  let u;try{u=new URL(String(source?.url||''));if(u.protocol!=='https:'||u.username||u.password)continue}catch{continue}
  const host=u.hostname.toLowerCase().replace(/^www\./,'');
  if(PROPERTY_LINK_DENY.test(host))continue;
  // A page we tried and could not read (removed advert, 4xx/5xx, network
  // failure) is not a page worth opening.
  if(source.pageFetchStatus==='fetch_failed'||source.pageFetchStatus==='not_fetched'&&source.pageHttpStatus>=400)continue;
  if(Number.isFinite(source.pageHttpStatus)&&source.pageHttpStatus>=400)continue;
  const key=u.origin+u.pathname.replace(/\/$/,'');
  if(seen.has(key))continue;
  const text=fold([source.title,u.pathname.replace(/[/._-]+/g,' '),...(Array.isArray(source.snippets)?source.snippets:[])].filter(Boolean).join(' '));
  if(!/\b(?:flat|flats|apartment|apartments|house|houses|home|homes|property|properties|lettings?|estate agents?|real estate|immobili\w*|maison|wohnung|apartamento|piso|vivienda|chirie|inchiriere|vanzare)\b/.test(text))continue;
  const kind=classifyPropertyUrl(u.toString());
  // The page must belong to the requested area — an individual advert in a
  // different town is not a substitute result.
  if(q.location&&!text.includes(q.location))continue;
  const rentSignal=/\b(?:to rent|for rent|de inchiriat|inchiriere|chirie|pcm|per month)\b/.test(text);
  const saleSignal=/\b(?:for sale|de vanzare|vanzare|to buy|asking price|offers over)\b/.test(text);
  if(q.mode==='rent'&&saleSignal&&!rentSignal)continue;
  if(q.mode==='sale'&&rentSignal&&!saleSignal)continue;
  if((hostCount.get(host)||0)>=perHost)continue;
  hostCount.set(host,(hostCount.get(host)||0)+1);
  seen.add(key);
  out.push({title:clean(source.title)||host,url:u.toString(),host,kind,relevance:q.location&&text.includes(q.location)?1:0});
  if(out.length>=limit*3)break;
 }
 const rank=l=>l.kind==='detail'?0:l.kind==='unknown'?1:2;
 return out.sort((a,b)=>rank(a)-rank(b)||b.relevance-a.relevance).slice(0,limit);
}
export function propertyDiscoveryReply(links,lang='ro'){
 const list=Array.isArray(links)?links:[];if(!list.length)return '';
 const ro=lang==='ro',ca=lang==='ca';
 const title=ro?'**Pagini reale găsite** (adrese verificate; prețul și disponibilitatea se confirmă doar deschizând anunțul):'
  :ca?'**Pàgines reals trobades** (adreces verificades; el preu i la disponibilitat només es confirmen obrint l’anunci):'
  :'**Real pages found** (addresses verified; price and availability are confirmed only by opening the advert):';
 const note=ro?'Citesc automat doar paginile pentru care am permisiune de acces; restul rămân linkuri pe care le deschizi tu.'
  :ca?'Només llegeixo automàticament les pàgines per a les quals tinc permís; la resta són enllaços que obreix tu.'
  :'I read automatically only the pages I have permission for; the rest stay links you open yourself.';
 return '\n\n'+title+'\n\n'+list.map(l=>'- ['+String(l.title||l.host).replace(/[\[\]]/g,'')+']('+String(l.url).replace(/\(/g,'%28').replace(/\)/g,'%29')+')').join('\n')+'\n\n'+note;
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

export function propertyCandidateReply(candidates,lang='ro'){
 // Location, transaction and requested home type must already be established.
 // Only missing numerical/budget facts may appear in this separate section.
 // Missing type/transaction is not a contradiction with the request: the page
 // simply does not state it, so it stays visible with an explicit "to confirm".
 const allowed=new Set(['bedrooms','price','currency','period','kind','mode']);
 const rows=(candidates||[]).filter(c=>c.reasons.length&&c.reasons.every(r=>allowed.has(r))).slice(0,5);
 if(!rows.length)return '';
 const ro=lang==='ro';
 const labels=ro?{bedrooms:'numărul de dormitoare',price:'prețul',currency:'moneda',period:'perioada chiriei',kind:'tipul locuinței',mode:'operațiunea'}:{bedrooms:'bedroom count',price:'price',currency:'currency',period:'rental period',kind:'property type',mode:'transaction'};
 const cell=x=>String(x??'').replace(/[|\r\n]/g,' ').trim();
 return '\n\n'+(ro?'Anunțuri citite — criterii de confirmat, NU potriviri confirmate:':'Read adverts — criteria still to confirm, NOT confirmed matches:')+'\n\n'+
  (ro?'| Proprietate | Adresă | De confirmat | Sursă |':'| Property | Address | To confirm | Source |')+'\n| --- | --- | --- | --- |\n'+rows.map(({row:r,reasons})=>'| '+[cell(r.title),cell(r.address),reasons.map(k=>labels[k]).join(', '),'['+new URL(r.url).hostname+']('+r.url.replace(/\(/g,'%28').replace(/\)/g,'%29')+')'].join(' | ')+' |').join('\n');
}

// Discovery ranking only: no hit is admitted as an offer on these hints.
export function propertyDiscoveryScore(message,source){
 const q=propertyRequest(message);if(!q)return 0;
 const value=fold([source.title,source.url,...(source.snippets||[])].filter(Boolean).join(' ')).replace(/[-_/]/g,' ');
 let score=q.location&&value.includes(q.location)?50:0;
 const flat=/\b(?:flat|apartment|maisonette)\b/.test(value),house=/\b(?:house|terraced|detached)\b/.test(value);
 if(q.kind&&flat!==house)score+=(q.kind==='flat'?flat:house)?20:-40;
 const bed=value.match(/\b(\d{1,2})\s*(?:bed(?:room)?s?)\b/);
 if(bed){const n=Number(bed[1]);if(q.bedrooms!=null)score+=(q.minimum?n>=q.bedrooms:n===q.bedrooms)?15:-30;else if(q.bedroomsMin!=null||q.bedroomsMax!=null)score+=((q.bedroomsMin==null||n>=q.bedroomsMin)&&(q.bedroomsMax==null||n<=q.bedroomsMax))?15:-30;}
 return score;
}
