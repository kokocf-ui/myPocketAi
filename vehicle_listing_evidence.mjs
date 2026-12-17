import {structuredDataScripts} from './structured_offer_data.mjs';
import {listingPriceConstraint} from './listing_price_constraint.mjs';
// Source-grounded public vehicle listings. Never turn search snippets, category
// pages, brochures, or a seller's generic site footer into individual offers.
const text=x=>typeof x==='string'?x.replace(/\s+/g,' ').trim().slice(0,240):'';
const VEHICLE_BRANDS=['BMW','Audi','Mercedes','Toyota','Ford','Volkswagen','Volvo','Vauxhall','Opel','Renault','Peugeot','Skoda','Tesla','Nissan','Honda','Kia','Hyundai','BYD','MG','Dacia','Seat','Cupra','Mazda','Suzuki','Lexus','Jeep','Fiat','Citroen','Porsche','Polestar','Renault','Subaru','Isuzu','Land Rover','Range Rover'];
const normalize=x=>text(x).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const safe=x=>text(x).replace(/[|\r\n]/g,' ');
const one=x=>Array.isArray(x)?(x.length===1?x[0]:null):x;
function urlKey(value,base){try{const u=new URL(value,base);if(!['https:','http:'].includes(u.protocol))return '';u.hash='';for(const key of [...u.searchParams.keys()])if(/^(utm_|fbclid|gclid)/i.test(key))u.searchParams.delete(key);return u.origin+u.pathname.replace(/\/$/,'')+u.search}catch{return ''}}
function nodes(value,out=[]){if(!value||typeof value!=='object')return out;if(Array.isArray(value)){for(const x of value)nodes(x,out);return out}out.push(value);if(value['@graph'])nodes(value['@graph'],out);if(value.mainEntity)nodes(value.mainEntity,out);return out}
// PistonHeads publishes seller contact in the individual listing's seller
// section rather than JSON-LD. Bind it to the same schema seller, never a
// general site footer or a different listing. Locality is not a street address.
function pistonHeadsSellerContact(html,url,sellerName){
 let u;try{u=new URL(url)}catch{return {}}
 if(u.hostname!=='www.pistonheads.com'||!/^\/buy\/listing\/\d+\/?$/.test(u.pathname)||!sellerName)return {};
 const section=String(html||'').slice(0,350000).match(/<section\b[^>]*class=["'][^"']*VehicleDetailsPage_sellerDetails__[^"']*["'][^>]*>([\s\S]{0,20000}?)<\/section>/i)?.[1];
 if(!section)return {};
 const name=section.match(/<h3\b[^>]*>([\s\S]*?)<\/h3>/i)?.[1]?.replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim()||'';
 if(normalize(name)!==normalize(sellerName))return {};
 const phones=[...new Set([...section.matchAll(/href=["']tel:([+0-9(). -]{6,25})["']/gi)].map(m=>m[1].trim()))];
 const locationItem=[...section.matchAll(/<li\b[^>]*>([\s\S]*?)<\/li>/gi)].map(m=>m[1]).find(x=>/data-icon=["']location-dot["']/i.test(x));
 const location=locationItem?.match(/<span\b[^>]*>([^<]{2,160})<\/span>/i)?.[1]?.trim()||'';
 return {phone:phones.length===1?phones[0]:'',location,country:/,\s*(?:United Kingdom|UK)$/i.test(location)?'GB':''};
}
// Enrich the schema title with the visible caption on the same individual advert.
function pistonHeadsCaption(html,url,brand,advertisedYear){
 let u;try{u=new URL(url)}catch{return ''}
 if(u.hostname!=='www.pistonheads.com'||!/^\/buy\/listing\/\d+\/?$/.test(u.pathname)||!brand)return '';
 const prefix=String(html||'').slice(0,350000);
 const blocks=[...prefix.matchAll(/<div\b[^>]*class=["'][^"']*VehicleDetailsPage_headingsAndPriceWrapper__[^"']*["'][^>]*>([\s\S]{0,5000}?)<\/div>/gi)];
 if(blocks.length!==1)return '';
 const captions=[...blocks[0][1].matchAll(/<h2\b[^>]*class=["'][^"']*VehicleDetailsPage_headlineCaption__[^"']*["'][^>]*>([^<]{3,200})<\/h2>/gi)];
 if(captions.length!==1)return '';
 const caption=text(captions[0][1]);
 if(!normalize(caption).startsWith(normalize(brand)+' ')||/[&<>]/.test(caption))return '';
 return (advertisedYear?advertisedYear+' ':'')+caption;
}
// Facts from the individual advertisement's visible specification overview.
// Constrained to known fields and this publisher's listing path; no snippets.
function pistonHeadsSpecs(html,url){
 let u;try{u=new URL(url)}catch{return {}}
 if(u.hostname!=='www.pistonheads.com'||!/^\/buy\/listing\/\d+\/?$/.test(u.pathname))return {};
 const dl=String(html||'').slice(0,350000).match(/<dl\b[^>]*class=["'][^"']*SpecOverview_root__[^"']*["'][^>]*>([\s\S]{0,30000}?)<\/dl>/i)?.[1];
 if(!dl)return {};
 const fields={},duplicates=new Set();
 for(const m of dl.matchAll(/<dt\b[^>]*>([\s\S]*?)<\/dt>\s*<dd\b[^>]*>([\s\S]*?)<\/dd>/gi)){
  const clean=v=>v.replace(/<!--[^]*?-->/g,' ').replace(/<[^>]*>/g,' ').replace(/&nbsp;|&#160;/gi,' ').replace(/\s+/g,' ').trim();
  const key=clean(m[1]).toLowerCase(),value=clean(m[2]);
  if(['mileage','fuel','gearbox'].includes(key)){if(Object.hasOwn(fields,key))duplicates.add(key);else fields[key]=value;}
 }
 for(const key of duplicates)fields[key]='';
 return {mileage:/^[\d,]+\s*(?:mi|miles|km)$/i.test(fields.mileage||'')?fields.mileage:'',
  fuel:/^(?:diesel|petrol|electric|hybrid|hybrid electric|petrol hybrid|diesel hybrid|lpg|hydrogen)$/i.test(fields.fuel||'')?fields.fuel:'',
  transmission:/^(?:auto|automatic|manual|semi-auto|semi-automatic)$/i.test(fields.gearbox||'')?fields.gearbox:''};
}
// A detail page without JSON-LD is still an individual advert on its own URL:
// extract the visible advert (title, main price, advertised year, specs) as one
// row sourced to this exact page. Search-result/category URLs never enter here.
function isVehicleAdvertUrl(u){try{const p=new URL(u).pathname;return /(?:^|[\\/])(?:listing|advert|ad|vehicle|car|cars|auto|classified|stock|deal|a|dp|itm|offers?|used-cars?|car-details?|vehicle-details?|details?|view)[\\/](?:[a-z0-9-]{0,80}[-_])?[0-9]{5,}[\\/]?$/i.test(p)||/[\\/](?:[a-z0-9-]{3,80}[-_])?[0-9]{5,}[\\/]?$/i.test(p)}catch{return false}}
const isCategoryTitle=value=>/for sale (?:under|over|from|between)|cars? (?:for sale|under|over|from|deals?)|search results|used cars? for sale|cheap cars|best cars|cars? to (?:buy|avoid)|deals? \u00a3?\d|offers? page/i.test(String(value||''));
function extractVehicleAdvert(html,sourceUrl){
 const raw=String(html||'').slice(0,350000);
 const visible=raw.replace(/<script\b[^>]*>[\s\S]*?<\/script\s*>/gi,' ').replace(/<style\b[^>]*>[\s\S]*?<\/style\s*>/gi,' ').replace(/<[^>]+>/g,' ').replace(/&nbsp;|&#160;/gi,' ').replace(/&amp;/g,'&').replace(/&#39;|&apos;/g,"'").replace(/&quot;/g,'"').replace(/\s+/g,' ').trim();
 const h1=(raw.match(/<h1\b[^>]*>([\s\S]*?)<\/h1\s*>/i)||[])[1]||'';
 const titleRaw=(h1||(raw.match(/<title\b[^>]*>([\s\S]*?)<\/title\s*>/i)||[])[1]||'').replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim();
  if(isCategoryTitle(titleRaw))return null;
 const title=titleRaw.split(/\s+[|·–-]{1,2}\s+(?:AutoTrader|Motors|Gumtree|eBay|PistonHeads|Cazoo|AA Cars|CarGurus|Exchange and Mart)\b/i)[0].trim();
 if(!title||title.length<6||cardJunk.test(title)||/\b(?:sold|reserved|out of stock|discontinued|no longer available)\b/i.test(title+' '+visible.slice(0,5000)))return null;
 const priceMatch=[...visible.matchAll(/(?:^|[^0-9])([£€$])\s?([0-9][0-9,.]{2,})(?:\.[0-9]{2})?(?![0-9])/g)]
  .map(m=>({currency:m[1]==='£'?'GBP':m[1]==='€'?'EUR':'USD',value:Number(m[2].replace(/[, ]/g,''))}))
  .find(p=>Number.isFinite(p.value)&&p.value>=200);
 const brand=VEHICLE_BRANDS.find(b=>new RegExp('\\b'+b+'\\b','i').test(title))||'';
 if(!priceMatch&&!brand)return null;
 const yearMatch=title.match(/\b((?:19|20)\d{2})\b/)||visible.match(/\b(?:year|registration|model year|an(?:ul)?)\s*[:–-]?\s*((?:19|20)\d{2})\b/i);
 const mileage=(visible.match(/\b([0-9][0-9,]{2,})\s*(?:miles?|mi\b)/i)||[])[1]||'';
 const fuel=(visible.match(/\b(petrol|diesel|hybrid|electric|plug-?in)\b/i)||[])[1]||'';
 const transmission=(visible.match(/\b(manual|automatic|semi-?automatic|auto)\b/i)||[])[1]||'';
 return {url:sourceUrl,title:title.slice(0,220),brand,model:'',year:null,modelYear:null,
  advertisedYear:yearMatch?Number(yearMatch[1]):null,registrationYear:null,
  price:priceMatch?.value??null,currency:priceMatch?.currency||'',mileage:mileage?mileage+' miles':'',
  fuel:fuel,transmission:transmission,seller:'',address:'',addressIsLocalityOnly:false,country:'',phone:'',email:''};
}

export function extractVehicleListings(html,sourceUrl){
 // An inspected dealer returned a structured price inconsistent with the
 // visible price. Do not infer a correction or publish it as a verified offer.
 // Keep this exact host disabled until its data and reuse rights are reviewed.
 try{if(new URL(sourceUrl).hostname.toLowerCase()==='kfz-wolfram.qualitaetshaendler.de')return []}catch{return []}
 const found=[];
 for(const match of structuredDataScripts(html)){
  let parsed;try{parsed=JSON.parse(match[1])}catch{continue}
  for(const item of nodes(parsed)){
   const types=(Array.isArray(item['@type'])?item['@type']:[item['@type']]).map(v=>String(v||'').toLowerCase());
   const itemBrand=text(typeof item.brand==='object'?item.brand.name:item.brand);
   const namedVehicleProduct=types.includes('product')&&/^(?:bmw|audi|mercedes|toyota|ford|volkswagen|volvo|vauxhall|opel|renault|peugeot|skoda|tesla|nissan|honda|kia|hyundai|byd|mg|dacia|seat|cupra|mazda|suzuki|lexus|jeep|fiat|citroen|porsche|polestar)$/i.test(itemBrand)
     &&/\b(?:used|for sale)\b/i.test(text(item.name))&&/\b(?:19|20)\d{2}\b/.test(text(item.name));
   if(!types.some(t=>['car','vehicle'].includes(t))&&!(types.includes('product')&&(item.mileageFromOdometer||item.vehicleIdentificationNumber||item.vehicleModelDate||item.dateVehicleFirstRegistered))&&!namedVehicleProduct)continue;
   const offer=one(item.offers);
   if(offer&&typeof offer==='object'&&/aggregateoffer/i.test(String(offer['@type']||'')))continue;
   if(!offer&&!isVehicleAdvertUrl(sourceUrl))continue;
   if(/outofstock|soldout|discontinued|reserved/i.test(String(offer?.availability||'')))continue;
   const itemUrl=text(item.url)||text(offer?.url)||text(item.mainEntityOfPage?.['@id']);
   // DEVICE FIX 2026-12-08: a row always links the individual advert itself.
   // A search/category page never becomes the source link for its cars; when
   // the page schema describes an advert with its own listing URL, that URL
   // keeps the attribution (the page is evidence, the advert link is the row).
   let rowUrl='';
   if(itemUrl){try{const abs=new URL(itemUrl,sourceUrl);
    if(abs.protocol==='https:'&&!abs.username&&!abs.password){
     const selfKey=urlKey(abs.href,sourceUrl),pageKey=urlKey(sourceUrl,sourceUrl);
     if(selfKey&&selfKey===pageKey&&!isGenericVehicleUrl(sourceUrl))rowUrl=sourceUrl;
     else if(isVehicleAdvertUrl(abs.href)){abs.search='';abs.hash='';rowUrl=abs.href;}
    }}catch{}}
   if(!rowUrl||isCategoryTitle(text(item.name)))continue;
   const priceRaw=offer?.price??offer?.priceSpecification?.price;
   const parsedPrice=priceRaw==null||priceRaw===''?NaN:Number(priceRaw),rawCurrency=text(offer?.priceCurrency||offer?.priceSpecification?.priceCurrency).toUpperCase();
   const price=Number.isFinite(parsedPrice)&&parsedPrice>0&&/^[A-Z]{3}$/.test(rawCurrency)?parsedPrice:null;
   const currency=price===null?'':rawCurrency;
   // Model/registration year is not proof of the manufacturing year.
   const parseYear=v=>{const n=Number(String(v||'').slice(0,4));return Number.isInteger(n)&&n>=1900&&n<=2100?n:null};
   const production=String(item.productionDate??'').trim();
   const pm=production.match(/^((?:19|20)\d{2})(?:-(\d{2})(?:-(\d{2}))?)?$/);
   let year=null;
   if(pm){const y=Number(pm[1]),m=pm[2]?Number(pm[2]):1,d=pm[3]?Number(pm[3]):1,dt=new Date(Date.UTC(y,m-1,d));
    if(dt.getUTCFullYear()===y&&dt.getUTCMonth()===m-1&&dt.getUTCDate()===d)year=parseYear(pm[1]);}
   const modelYear=parseYear(item.vehicleModelDate||item.modelDate);
   // dateVehicleFirstRegistered is not the manufacture year. Accept only a
   // year, ISO date, or explicit month/year; never guess ambiguous dates.
   const registration=String(item.dateVehicleFirstRegistered??'').trim();
   let registrationYear=null;
   const iso=registration.match(/^((?:19|20)\d{2})(?:-(\d{2})(?:-(\d{2}))?)?$/);
   const monthYear=registration.match(/^(0?[1-9]|1[0-2])\s*\/\s*((?:19|20)\d{2})$/);
   if(iso){
    const y=Number(iso[1]),m=iso[2]?Number(iso[2]):1,d=iso[3]?Number(iso[3]):1;
    const date=new Date(Date.UTC(y,m-1,d));
    if(date.getUTCFullYear()===y&&date.getUTCMonth()===m-1&&date.getUTCDate()===d)registrationYear=parseYear(iso[1]);
   }else if(monthYear)registrationYear=parseYear(monthYear[2]);
   const advertisedYear=parseYear(text(item.name).match(/\b(?:19|20)\d{2}\b/)?.[0]);
   const brand=text(typeof item.brand==='object'?item.brand.name:item.brand),model=text(item.model);
   const title=pistonHeadsCaption(html,sourceUrl,brand,advertisedYear)||text(item.name);
   if(!title||cardJunk.test(title)||price===null&&!isVehicleAdvertUrl(sourceUrl))continue;
   const seller=one(offer?.seller)||one(item.seller)||null;
   const address=seller&&typeof seller==='object'?seller.address:null;
   const addressText=typeof address==='string'?text(address):address&&typeof address==='object'?
    [address.streetAddress,address.addressLocality,address.addressRegion,address.postalCode,typeof address.addressCountry==='object'?address.addressCountry.name:address.addressCountry].map(text).filter(Boolean).join(', '):'';
   const country=address&&typeof address==='object'?text(typeof address.addressCountry==='object'?address.addressCountry.name:address.addressCountry):'';
   const distance=item.mileageFromOdometer;
   const mileage=distance&&typeof distance==='object'&&Number.isFinite(Number(distance.value))?String(distance.value)+' '+text(distance.unitText||distance.unitCode):text(distance);
   const sellerName=seller&&typeof seller==='object'?text(seller.name):'';
   const contact=pistonHeadsSellerContact(html,sourceUrl,sellerName);
   const specs=pistonHeadsSpecs(html,sourceUrl);
   found.push({url:rowUrl,title,brand,model,year,modelYear,advertisedYear,registrationYear,price,currency,mileage:mileage||specs.mileage||'',
    fuel:text(item.fuelType)||specs.fuel||'',transmission:text(item.vehicleTransmission)||specs.transmission||'',
    seller:sellerName,address:addressText||contact.location||'',addressIsLocalityOnly:!addressText&&!!contact.location,country:country||contact.country||'',
    phone:(seller&&typeof seller==='object'?text(seller.telephone):'')||contact.phone||'',email:seller&&typeof seller==='object'?text(seller.email):''});
  }
 }
 if(!found.length&&isVehicleAdvertUrl(sourceUrl)){
  const advert=extractVehicleAdvert(html,sourceUrl);
  if(advert)found.push(advert);
 }
 // DEVICE FIX 2026-12-08: listing cards on category pages are individual
 // adverts (own URL + publisher-visible price). They become rows only when
 // the card shows its own price text; promo/category links never do.
 if(!found.length)found.push(...extractVehicleCards(html,sourceUrl));
 const identities=new Map();
 for(const r of found){const key=urlKey(r.url,r.url);const ids=identities.get(key)||new Set();ids.add(normalize(r.title)+'|'+r.price+'|'+r.currency);identities.set(key,ids);}
 return found.filter(r=>identities.get(urlKey(r.url,r.url)).size===1);
}
const cardJunk=/^(?:visit|view|see|show|browse|load|more|details?|contact|call|email|text|book|reserve|compare|home|next|prev(?:ious)?|back|close|read|learn|apply|check|find|search|watch|play|share|save|print|download|get|request|start|click|tap|open|go|sold|reserved)\b/i;
function extractVehicleCards(rawHtml,sourceUrl){
 const found=[],seen=new Set(),pageKey=urlKey(sourceUrl,sourceUrl);
 const html=String(rawHtml||'').slice(0,350000);
 for(const m of html.matchAll(/<a\b[^>]*\bhref\s*=\s*["']([^"']+)["'][^>]*>([\s\S]*?)<\/a\s*>/gi)){
  if(found.length>=15)break;
  let u;try{u=new URL(m[1].replace(/&amp;/g,'&'),sourceUrl)}catch{continue}
  if(u.protocol!=='https:'||u.username||u.password||!isVehicleAdvertUrl(u.origin+u.pathname))continue;
  u.search='';u.hash='';
  const key=urlKey(u.href,sourceUrl);if(!key||seen.has(key)||key===pageKey)continue;
  const title=m[2].replace(/<[^>]+>/g,' ').replace(/&nbsp;|&#160;/gi,' ').replace(/&amp;/g,'&').replace(/&#39;|&apos;/g,"'").replace(/&quot;/g,'"').replace(/\s+/g,' ').trim().slice(0,220);
  if(title.length<6||cardJunk.test(title)||isCategoryTitle(title))continue;
  const priceCut=title.search(/[£€$]\s?[0-9]/);
  const clean=(priceCut>=6?title.slice(0,priceCut).replace(/\s+/g,' ').trim():title)||title;
  const nextAnchor=html.slice(m.index+m[0].length,m.index+1800).search(/<a\b[^>]*\bhref\s*=\s*["'][^#][^"']*["']/i);
  const windowEnd=nextAnchor>=0?Math.min(m.index+1800,m.index+m[0].length+nextAnchor):m.index+1800;
  const windowText=html.slice(m.index,windowEnd).replace(/<[^>]+>/g,' ').replace(/&nbsp;|&#160;/gi,' ').replace(/&amp;/g,'&').replace(/\s+/g,' ');
  const cardText=windowText.slice(0,700);
  const priceMatch=[...windowText.matchAll(/(?:^|[^0-9])([\u00a3\u20ac$])\s?([0-9][0-9,.]{2,})(?:\.[0-9]{2})?(?![0-9])/g)]
   .map(p=>({currency:p[1]==='\u00a3'?'GBP':p[1]==='\u20ac'?'EUR':'USD',value:Number(p[2].replace(/[, ]/g,''))}))
   .find(p=>Number.isFinite(p.value)&&p.value>=200);
  if(!priceMatch)continue;
  if(/\b(?:sold|reserved|out of stock)\b/i.test(title+' '+cardText))continue;
  const yearMatch=clean.match(/\b((?:19|20)\d{2})\b/)||cardText.match(/\b(?:year|registration|model year)\s*[:–-]?\s*((?:19|20)\d{2})\b/i);
  const mileage=(cardText.match(/\b([0-9][0-9,]{2,})\s*(?:miles?|mi\b)/i)||[])[1]||'';
  const fuel=(cardText.match(/\b(petrol|diesel|hybrid|electric|plug-?in)\b/i)||[])[1]||'';
  const transmission=(cardText.match(/\b(manual|automatic|semi-?automatic|auto)\b/i)||[])[1]||'';
  const brands=VEHICLE_BRANDS;
  const brand=brands.find(b=>new RegExp('\\b'+b+'\\b','i').test(clean))||'';
  seen.add(key);
  found.push({url:u.href,title:clean,brand,model:'',year:null,modelYear:null,
   advertisedYear:yearMatch?Number(yearMatch[1]):null,registrationYear:null,
   price:priceMatch.value,currency:priceMatch.currency,mileage:mileage?mileage+' miles':'',
   fuel:fuel,transmission:transmission,seller:'',address:'',addressIsLocalityOnly:false,country:'',phone:'',email:''});
 }
 return found;
}
// Discover candidate detail pages from a fetched publisher page. Links are
// hints only, never offer evidence. Only same-origin HTTPS links with a
// year-bearing descriptive leaf are considered; every child is rechecked
// against robots and parsed independently. No recursive crawling.
export function vehicleDetailLinks(html,sourceUrl,request){
 let base;try{base=new URL(sourceUrl);if(base.protocol!=='https:')return []}catch{return []}
 const q=normalize(request),years=[...q.matchAll(/\b(?:19|20)\d{2}\b/g)].map(m=>Number(m[0]));
 const brand=VEHICLE_BRANDS.map(b=>b.toLowerCase()).find(b=>new RegExp('\\b'+b+'\\b').test(q));
 // DEVICE FIX 2026-12-08: brand and years are optional filters, not gatekeepers.
 const found=new Map();
 const htmlPrefix=String(html||'').slice(0,350000);
 for(const m of htmlPrefix.matchAll(/<a\b[^>]*\bhref\s*=\s*["']([^"']+)["'][^>]*>/gi)){
  let u;try{u=new URL(m[1].replace(/&amp;/g,'&'),base)}catch{continue}
  if(u.protocol!=='https:'||u.origin!==base.origin||u.username||u.password||u.hash)continue;
  const numericListing=isVehicleAdvertUrl(u.origin+u.pathname);
  if(u.search&&!numericListing)continue;
  if(u.search)u.search='';
  const leaf=u.pathname.split('/').filter(Boolean).at(-1)||'';
  let context=leaf.replace(/[-_]/g,' ');
  let y=leaf.match(/(?:^|[-_])((?:19|20)\d{2})(?:[-_]|$)/);
  if(numericListing){
   const start=m.index+m[0].length,end=htmlPrefix.indexOf('</a>',start);
   if(end<0||end-start>20000)continue;
   const anchorText=htmlPrefix.slice(start,end).replace(/<[^>]+>/g,' ').replace(/&nbsp;|&#160;/gi,' ').replace(/\s+/g,' ').trim();
   const aroundText=htmlPrefix.slice(Math.max(0,m.index-240),Math.min(htmlPrefix.length,end+560)).replace(/<[^>]+>/g,' ').replace(/&nbsp;|&#160;/gi,' ').replace(/\s+/g,' ').trim();
   context=(anchorText.length>=8&&!cardJunk.test(anchorText)?anchorText:aroundText)||leaf.replace(/[-_]/g,' ');
   const match=(anchorText+' '+aroundText).match(/\b((?:19|20)\d{2})\b/);y=match||y;
  }else if(leaf.length<12||!/[a-z]/i.test(leaf)||/(?:for-sale|search|under-|over-|used-cars|deals?|offers?|cheap|best-|reviews?|news)/i.test(leaf))continue;
  if(!y&&years.length&&!numericListing)continue;
  const n=y?Number(y[1]):null,range=requestedYearRange(q);
  if(years.length>=2&&n!==null&&(range?(n<Math.min(...years)||n>Math.max(...years)):!years.includes(n)))continue;
  if(years.length===1&&n!==null&&n!==years[0])continue;
  const path=normalize(u.pathname.replace(/[-_]/g,' ')+' '+context);
  if(brand&&!new RegExp('\\b'+brand+'\\b').test(path))continue;
  if(u.href===base.href)continue;
  if(numericListing&&/\b(?:sold|reserved|out of stock)\b/i.test(context))continue;
  const score=vehicleLeadScore(request,{url:u.href,title:context,snippets:[]});
  if(score<0)continue;
  found.set(u.href,{url:u.href,title:context.slice(0,220),snippets:[],providers:['publisher-link'],score});
  if(found.size>=40)break;
 }
 return [...found.values()].sort((a,b)=>b.score-a.score);
}

// Keep the original provider query as a second path; this targeted query uses
// the market's language and never claims the search covers the whole market.
export function vehicleDiscoveryQuery(request,{yearOverride=null}={}){
 const q=normalize(request),brands=VEHICLE_BRANDS.map(b=>b.toLowerCase());
 const brand=brands.find(b=>new RegExp('\\b'+b+'\\b').test(q));
 if(!brand)return text(request)+' used cars for sale classified advertisements';
 const series=q.match(/\b(?:seria|serie|series)\s*[- ]?(\d)\b|\b(\d)\s*(?:seria|series)\b/);
 const years=yearOverride?[String(yearOverride)]:[...q.matchAll(/\b(?:19|20)\d{2}\b/g)].map(m=>m[0]).slice(0,2);
 const uk=/\b(?:uk|united kingdom|great britain|britain|england|anglia|regne unit|regatul unit)\b/.test(q);
 // The previous vehicle query discarded every non-UK location. Preserve the
 // user's wording for non-UK searches rather than inventing a country or city.
 const market=uk?'UK':text(request);
 return [brand,series?(series[1]||series[2])+' Series':'',...years,'used car for sale classified advertisement',market].filter(Boolean).join(' ');
}
// A hyphenated span (2012-2015) and explicit from/to are ranges;
// a bare pair joined by "and" remains two discrete requested years.
function requestedYearRange(q){
 return /\b(?:19|20)\d{2}\s*[-–—]\s*(?:19|20)\d{2}\b/.test(q)||
  /\b(?:intre|between|din|from)\b[^.?!]{0,60}\b(?:pana|and|to|through|si)\b/.test(q);
}
// Restore the discovery query used by the v198 backend. The two subsequent
// midpoint/dealer experiments did not return offers in the reported live test.
export function vehicleTavilyQuery(request){return vehicleDiscoveryQuery(request)}
// Use the existing two Exa calls more effectively for two distinct years.
// Two endpoints are discovery hints only: matching still accepts every year in a range. No extra requests.
export function vehicleDiscoveryQueries(request,originalQuery){
 const q=normalize(request),years=[...new Set([...q.matchAll(/\b(?:19|20)\d{2}\b/g)].map(m=>m[0]))];
 if(years.length===2)return years.map(year=>vehicleDiscoveryQuery(request,{yearOverride:year}));
 return [vehicleDiscoveryQuery(request),originalQuery];
}
// Explicit manufacture requests ("an de fabricație", "year of manufacture",
// "Baujahr", or "fabricate în 2012") cannot be satisfied by model, registration
// or advertised years. Casual Romanian range phrasing ("fabricate între anii
// 2012-2015" / "fabricate din 2012 până în 2015") is an ordinary vehicle year-span
// filter unless the user explicitly names "fabricație" / "an de fabricație".
export function asksManufacturingYear(request){
 const q=normalize(request);
 if(/\b(?:fabricatie|fabricacion|fabrication|manufactur(?:e|ing)|year\s+of\s+manufacture|production\s+(?:year|date)|herstellungsjahr|baujahr|anno\s+di\s+costruzione|ano\s+de\s+fabricacion)\b/.test(q))return true;
 if(/\b(?:fabricat[aei]?|manufactured)\s+(?:intre|din|between|from)\b/.test(q)&&requestedYearRange(q))return false;
 return /\b(?:fabricat[aei]?|manufactured|production|produ[cs][a-z]*|costruzione|construccion|construccio)\b/.test(q);
}
export function matchingVehicleListings(request,sources,{requestedCountry='',countryCodeForName=null}={}){
 const q=normalize(request),years=[...q.matchAll(/\b(?:19|20)\d{2}\b/g)].map(m=>Number(m[0])),manufactureRequired=asksManufacturingYear(q);
 const brands=VEHICLE_BRANDS.map(b=>b.toLowerCase());
 const brand=brands.find(b=>new RegExp('\\b'+b+'\\b').test(q));
 const uk=/\b(?:uk|united kingdom|great britain|britain|england|anglia|regne unit|regatul unit)\b/i.test(q);
 const result=[],seen=new Set(),cap=listingPriceConstraint(request),yearRange=requestedYearRange(q);
 const electricRequested=/\b(?:electric|electrica|electrice|electrical)\b/.test(q)&&!/\b(?:hybrid|hibrid)\b/.test(q);
 const hybridRequested=/\b(?:hybrid|hibrid[a-z]*)\b/.test(q);
 const dieselRequested=/\b(?:diesel|motorina)\b/.test(q);
 const automaticRequested=/\b(?:automatic|automata|automatica)\b/.test(q);
 const manualRequested=/\b(?:manual|manuala)\b/.test(q);
 for(const source of sources||[])for(const row of source.vehicleListings||[]){
  const verificationReasons=[],needs=reason=>{if(!verificationReasons.includes(reason))verificationReasons.push(reason)};
  const price=Number(row.price),hasPrice=row.price!=null&&row.price!==''&&Number.isFinite(price)&&price>0,currency=String(row.currency||'').toUpperCase();
  if(cap.kind==='unsupported')needs('price_constraint');
  else if(['max','min','range'].includes(cap.kind)){
   if(!hasPrice||! /^[A-Z]{3}$/.test(currency))needs('price');
   else if(currency!==cap.currency)continue;
   else if(cap.kind==='max'&&price>cap.value||cap.kind==='min'&&price<cap.value||cap.kind==='range'&&(price<cap.min||price>cap.max))continue;
  }
  const hay=normalize([row.title,row.brand,row.model].filter(Boolean).join(' '));
  if(brand&&!new RegExp('\\b'+brand+'\\b').test(hay))continue;
  const fuel=normalize(row.fuel),transmission=normalize(row.transmission);
  if(electricRequested){if(!fuel)needs('fuel');else if(!/\belectric\b/.test(fuel)||/hybrid|hibrid|petrol|diesel/.test(fuel))continue;}
  if(hybridRequested){if(!fuel)needs('fuel');else if(!/hybrid|hibrid/.test(fuel))continue;}
  if(dieselRequested){if(!fuel)needs('fuel');else if(!/\bdiesel\b/.test(fuel))continue;}
  if(automaticRequested){if(!transmission)needs('transmission');else if(!/\b(?:auto|automatic|automata|automatica)\b/.test(transmission))continue;}
  if(manualRequested){if(!transmission)needs('transmission');else if(!/\b(?:manual|manuala)\b/.test(transmission))continue;}
  const availableYear=manufactureRequired?(row.year??null):(row.advertisedYear??row.year??row.modelYear??row.registrationYear);
  const yearMatches=value=>years.length>=2?(yearRange?value>=Math.min(...years)&&value<=Math.max(...years):years.includes(value)):years.length===1?value===years[0]:true;
  if(years.length){if(availableYear==null)needs('year');else if(!yearMatches(Number(availableYear)))continue;}
  if(brand==='bmw'){
   const series=q.match(/\b(?:seria|serie|series)\s*[- ]?(\d)\b|\b(\d)\s*(?:seria|series)\b/);
   const n=series&&(series[1]||series[2]);
   if(n&&!new RegExp('\\b'+n+'(?:\\s*(?:series|seria|serie)\\b|\\d{2}[a-z]?\\b|\\b)').test(hay)){
    if(/\b[1-8]\s*(?:series|seria|serie)\b|\b[1-8]\d{2}[a-z]?\b/.test(hay))continue;
    needs('model');
   }
  }
  // Currency and domains do not establish seller location. Reject only a
  // stated, contradictory country; an absent/unrecognized location stays visible.
  const country=String(row.country||'').trim();
  const countryCode=countryCodeForName?.(country)||(/^[A-Z]{2}$/i.test(country)?country.toUpperCase():/^(?:gb|uk|united kingdom|great britain|england|scotland|wales|northern ireland)$/i.test(country)?'GB':'');
  const target=String(requestedCountry|| (uk?'GB':'')).toUpperCase();
  if(target&&countryCode&&countryCode!==target)continue;
  if(target&&!countryCode)needs('location');
  const rowKey=urlKey(row.url,row.url);if(!rowKey||seen.has(rowKey))continue;seen.add(rowKey);
  result.push({...row,countryUnconfirmed:!!target&&!countryCode,requestedCountry:target,manufactureYearUnconfirmed:manufactureRequired&&years.length>0&&row.year==null,...(verificationReasons.length?{verificationReasons}:{})});
 }
 // USER RULE 2026-12-07: results are indexed by price (ascending), then year.
 return result.sort((a,b)=>(a.currency||'').localeCompare(b.currency||'')||(a.price??Infinity)-(b.price??Infinity)||(a.year??Infinity)-(b.year??Infinity)).slice(0,30);
}
export function vehicleListingsReply(rows,language='en',translatedLabels=null){
 const labels={ro:{empty:'Nu am putut verifica anunțuri individuale care corespund cererii în paginile accesibile. Nu voi inventa mașini, prețuri sau date de contact. Poți încerca din nou ori extinde căutarea.',intro:'Am găsit anunțurile individuale de mai jos în paginile accesibile. Datele sunt cele publicate pe paginile vânzătorilor. Câmpurile lipsă și criteriile neconfirmate sunt marcate; verifică anunțul pentru detalii și disponibilitate.',unknown:'Nespecificat',headers:['An','Model','Preț','Kilometraj','Combustibil','Cutie','Vânzător','Adresă','Telefon','Email','Anunț']},
  en:{empty:'I could not verify individual listings matching your request on the accessible pages. I will not invent cars, prices or contact details. Please retry or broaden the search.',intro:'Here are individual listings found on accessible pages. Details are taken from the seller pages. Missing fields and unconfirmed criteria are marked; check the advert for details and availability.',unknown:'Not stated',headers:['Year','Model','Price','Mileage','Fuel','Transmission','Seller','Address','Phone','Email','Listing']},
  ca:{empty:'No he pogut verificar anuncis individuals que coincideixin amb la sol·licitud a les pàgines accessibles. No inventaré vehicles, preus ni dades de contacte.',intro:'Aquests anuncis individuals provenen de pàgines accessibles. Les dades absents i els criteris no confirmats s’indiquen; comprova els detalls i la disponibilitat a l’anunci.',unknown:'No indicat',headers:['Any','Model','Preu','Quilometratge','Combustible','Canvi','Venedor','Adreça','Telèfon','Correu','Anunci']}}[language]||translatedLabels;
 if(!labels)return null;
 if(!rows.length)return labels.empty;
 const hasUnknownUk=rows.some(r=>r.countryUnconfirmed&&r.requestedCountry==='GB');
 const hasUnknownOther=rows.some(r=>r.countryUnconfirmed&&r.requestedCountry!=='GB');
 const unconfirmed=(hasUnknownUk?(language==='ro'?' Unele anunțuri nu indică țara vânzătorului; locația UK nu este confirmată.':language==='ca'?' En alguns anuncis no consta el país del venedor; la ubicació al Regne Unit no està confirmada.':' Some listings do not state the seller country; a UK location is not confirmed.'):'')+(hasUnknownOther?(language==='ro'?' Pentru unele anunțuri țara cerută nu este confirmată.':language==='ca'?' En alguns anuncis el país sol·licitat no està confirmat.':' For some listings the requested country is not confirmed.'):'');
 const indexed=rows.some(r=>r.evidenceProvider==='PistonTraders')?(language==='ro'?' Unele oferte provin din PistonTraders, motor independent care indexează stocurile dealerilor UK; prețul, disponibilitatea și anul afișat trebuie confirmate la dealer.':language==='ca'?' Algunes ofertes provenen de PistonTraders, un índex independent de concessionaris del Regne Unit; confirma preu, disponibilitat i any al concessionari.':' Some listings come from PistonTraders, an independent index of UK dealers; confirm price, availability and year with the dealer.') : '';
 const hasVerification=rows.some(r=>Array.isArray(r.verificationReasons)&&r.verificationReasons.length);
 const verifyHeader=language==='ro'?'Criterii neconfirmate':language==='ca'?'Criteris no confirmats':'Unconfirmed criteria';
 const reasonNames={
  ro:{price:'prețul și limita cerută',price_constraint:'limita de preț',year:'anul cerut',fuel:'combustibilul',transmission:'transmisia',location:'țara vânzătorului',model:'seria/modelul'},
  en:{price:'price and requested limit',price_constraint:'price limit',year:'requested year',fuel:'fuel type',transmission:'transmission',location:'seller country',model:'series/model'},
  ca:{price:'el preu i el límit sol·licitat',price_constraint:'el límit de preu',year:'l’any sol·licitat',fuel:'el combustible',transmission:'el canvi',location:'el país del venedor',model:'la sèrie/model'}
 }[language]||{};
 const headers=[...labels.headers,...(hasVerification?[verifyHeader]:[])];
 const line=values=>'| '+values.map(v=>safe(v)||labels.unknown).join(' | ')+' |';
 const lines=[labels.intro+unconfirmed+indexed,'',line(headers),line(headers.map(()=>'---'))];
 for(const r of rows){
  const year=r.manufactureYearUnconfirmed
   ?(r.modelYear?(language==='ro'?`Nespecificat (an model ${r.modelYear}; fabricația neconfirmată)`:`Not stated (model year ${r.modelYear}; manufacture unconfirmed)`):r.advertisedYear?(language==='ro'?`Nespecificat (an în anunț ${r.advertisedYear}; fabricația neconfirmată)`:`Not stated (advertised year ${r.advertisedYear}; manufacture unconfirmed)`):labels.unknown)
   :r.advertisedYear?String(r.advertisedYear):r.year?String(r.year):r.modelYear?String(r.modelYear)+' ('+(language==='ro'?'an model':'model year')+')':r.registrationYear?String(r.registrationYear)+' ('+(language==='ro'?'prima înmatriculare':'first registration')+')':labels.unknown;
  const price=Number.isFinite(Number(r.price))&&r.price!=null&&r.price!==''
   ?(r.currency==='GBP'?'£':r.currency==='EUR'?'€':r.currency==='USD'?'$':r.currency? r.currency+' ':'')+String(r.price).replace(/\B(?=(\d{3})+(?!\d))/g,',')
   :labels.unknown;
  const values=[year,r.title,price,r.mileage,r.fuel,r.transmission,r.seller,r.address+(r.addressIsLocalityOnly?(language==='ro'?' (localitate; adresa completă nespecificată)':language==='ca'?' (localitat; adreça completa no indicada)':' (locality; full address not stated)'):''),r.phone,r.email,(function(u){try{return '['+new URL(String(u)).hostname.replace(/^www\./,'')+']('+String(u)+')'}catch{return String(u||'')}})(r.url)];
  if(hasVerification){
   const reasons=Array.isArray(r.verificationReasons)?r.verificationReasons:[];
   values.push(reasons.length?(language==='ro'?'De confirmat: ':language==='ca'?'A confirmar: ':'To confirm: ')+[...new Set(reasons)].map(x=>reasonNames[x]||x).join(', '):(language==='ro'?'Criteriile cerute sunt susținute de pagină':language==='ca'?'Els criteris sol·licitats consten a la pàgina':'Requested criteria are supported by the page'));
  }
  lines.push(line(values));
 }
 return lines.join('\n');
}
// Only prioritize or expose plausible leads. Search metadata is never evidence
// of a live offer; fetched individual schema remains mandatory for a row.
export function vehicleLeadScore(request,source){
 const q=normalize(request),title=normalize(source?.title||''),url=normalize(source?.url||'');
 const hay=title+' '+url+' '+normalize((source?.snippets||[]).join(' '));
 if(/\b(?:manual|handbook|brochure|technical specifications|specifications|review|repair|workshop)\b/.test(title+' '+url))return -1;
 const brands=VEHICLE_BRANDS.map(b=>b.toLowerCase());
 const brand=brands.find(b=>new RegExp('\\b'+b+'\\b').test(q));
 if(brand&&!new RegExp('\\b'+brand+'\\b').test(hay))return -1;
 const series=q.match(/\b(?:seria|serie|series)\s*[- ]?(\d)\b|\b(\d)\s*(?:seria|series)\b/);
 if(brand==='bmw'&&series){const n=series[1]||series[2];if(!new RegExp('\\b'+n+'(?:[ -]*(?:series|seria|serie)\\b|\\d{2}[a-z]?\\b|\\b)').test(hay))return -1;}
 let score=0;
 if(/\b(?:for sale|used car|used cars|vehicle|listing|classified|de vanzare)\b/.test(hay))score+=3;
 if(/\b(?:201\d|202\d)\b/.test(title+' '+url))score+=2;
 if(/(?:£|\bgbp\b|\beur\b|\$)\s*\d/i.test(title+' '+(source?.snippets||[]).join(' ')))score+=2;
 return score;
}

// Honest empty-search diagnostics; never elevate discovery links to verified
// vehicles or claim a source is empty just because access/schema failed.
export function vehicleEmptySearchDetails(language,status,diagnostics,leads=[],request=''){
 const d=diagnostics||{},sources=Number(d.sourceCount)||0,pages=Number(d.pagesFetched)||0;
 const failed=status==='error'||status==='not_configured';
 const messages={
  ro:failed?'Sursele de căutare nu sunt disponibile sau au refuzat accesul; nu pot deduce că nu există anunțuri.':`Căutarea a returnat ${sources} surse; ${pages} pagini au putut fi citite. O pagină citită nu garantează extragerea unui anunț individual.`,
  en:failed?'Search sources are unavailable or denied access; this does not mean listings do not exist.':`Search returned ${sources} sources; ${pages} pages were readable. A readable page does not guarantee an individual listing could be extracted.`,
  ca:failed?'Les fonts de cerca no estan disponibles o han denegat l’accés; això no significa que no hi hagi anuncis.':`La cerca ha retornat ${sources} fonts; s’han pogut llegir ${pages} pàgines. Una pàgina llegible no garanteix l’extracció d’un anunci individual.`
 };
 // DEVICE FIX 2026-12-08: an honest empty result still hands the user the
 // most promising pages to continue on their own. Leads are NEVER listings:
 // they are labelled unverified and never carry a price claim.
 const picks=(Array.isArray(leads)?leads:[])
  .map(lead=>({lead,score:vehicleLeadScore(request,lead)}))
  .filter(x=>x.score>=0&&x.lead&&!/^(?:robots_denied_or_unavailable|irrelevant|source_not_authorized)$/.test(String(x.lead.pageFetchStatus||''))&&/^https:\/\//i.test(String(x.lead.url||''))&&String(x.lead.title||'').trim().length>=6)
  .sort((a,b)=>b.score-a.score).slice(0,8);
 const leadIntro={ro:'\n\nPagini promi\u021b\u0103toare g\u0103site (linkuri NEVERIFICATE \u2014 pre\u021burile \u0219i disponibilitatea nu sunt confirmate; deschide fiecare anun\u021b pentru detalii):',
  en:'\n\nPromising pages found (UNVERIFIED links \u2014 prices and availability are not confirmed; open each listing for details):',
  ca:'\n\nP\u00e0gines prometedores trobades (enlla\u00e7os NO VERIFICATS \u2014 els preus i la disponibilitat no estan confirmats; obre cada anunci per a detalls):'}[language]||'';
 return messages[language]+(picks.length?leadIntro+'\n'+picks.map(x=>'- ['+String(x.lead.title).replace(/\[/g,'(').replace(/\]/g,')')+']('+x.lead.url+')').join('\n'):'');
}

// A source is a candidate, never a licence to link every vehicle to a dealer hub.
export function isGenericVehicleUrl(value){
 try{const u=new URL(value),p=u.pathname.replace(/\/+$/,'');
  return !p||/^\/(?:cars?|vehicles?|stock|inventory|used-cars?|search|results|dealers?)(?:\/(?:search|results|used|new|for-sale|bmw|byd|audi))?$/i.test(p);
 }catch{return true}
}
export function isVehicleListingRequest(request){
 const q=normalize(request);
 const brand=VEHICLE_BRANDS.some(b=>new RegExp('\\b'+b.toLowerCase()+'\\b').test(q));
 return brand&&/\b(?:caut[a-z]*|gaseste|arata|lista|oferte|cumpar[a-z]*|vanzare|vandut[a-z]*|find|search|show|buy|sale|used)\b/.test(q);
}
