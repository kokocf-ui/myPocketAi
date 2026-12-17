import {structuredDataScripts,consistentStructuredOffers} from './structured_offer_data.mjs';
import {extractPropertyHiveOffer} from './property_html_offer.mjs';
import {listingPriceConstraint} from './listing_price_constraint.mjs';
// Individual property offers: structured facts on the same URL only. A search
// result or category is a lead, never evidence that an offer exists.
const clean=x=>typeof x==='string'?x.replace(/\s+/g,' ').trim().slice(0,300):'';
const fold=x=>String(x||'').slice(0,4000).replace(/\s+/g,' ').trim().normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const type=x=>(Array.isArray(x)?x:[x]).map(v=>String(v||'').replace(/^.*[/#]/,'').toLowerCase());
const one=x=>Array.isArray(x)?x.length===1?x[0]:null:x;
// Place comparison ignores punctuation, hyphens and diacritics: a page saying
// "Cluj Napoca" must satisfy a request for "Cluj-Napoca" (live probe 2026-12-11
// rejected three real Florești/Cluj adverts for exactly this reason).
const placeTokens=value=>fold(value).replace(/[^a-z0-9]+/g,' ').trim();
const placeMatches=(text,location)=>{
 const needle=placeTokens(location);if(!needle)return true;
 return (' '+placeTokens(text)+' ').includes(' '+needle+' ');
};
// Facts a page states in its own heading or address slug. A live advert always
// names the transaction and usually the rooms; structured data often omits them.
// This reads only text that is on the page, never the search snippet.
function factsFromText(text){
 const t=fold(text).replace(/[-_/]+/g,' ');
 const kind=/\b(?:garsonier\w*|studio|apartment|apartament\w*|flat|wohnung|appartement|piso|appartamento|apartamento)\b/.test(t)?'flat'
  :/\b(?:house|home|casa|case|vila|villa|maison|haus|chalet|moradia|vivienda)\b/.test(t)?'house'
  :/\b(?:land|plot|terrain|terreno|grundstuck|teren|terenuri|perceal\w*)\b/.test(t)?'land'
  :/\b(?:office|commercial|retail|birou|biro|spatiu comercial|spatii comerciale|magazin|local comercial)\b/.test(t)?'commercial':'';
 const bed=t.match(/\b(\d{1,2})\s*(?:camere?|rooms?|bedrooms?|beds?|zimmer|pieces?|habitaciones?|stanze|quartos?)\b/);
 // Romanian and Italian adverts count rooms, not bedrooms: "apartament 2 camere"
 // is a one-bedroom flat. Keeping the wording that was matched lets the answer
 // compare like with like instead of rejecting a real match.
 const bedWord=bed?/\b(?:camere?|rooms?|zimmer|pieces?|habitaciones?|stanze|quartos?)\b/.exec(t)?'rooms':'bedrooms':'';
 const area=t.match(/\b(\d{2,4})\s*(?:m2|m²|mp|sqm|metri patrati|kvadratmeter|sq ft)\b/);
 const period=/\b(?:per night|pe noapte|noapte|nightly|\/night|nacht|par nuit|por noche)\b/.test(t)?'night'
  :/\b(?:pcm|per month|pe luna|\/luna|lunar|monthly|monat|mois|par mois|mese|al mes|mensal)\b/.test(t)?'month'
  :/\b(?:per week|pe saptamana|weekly|pw|woche|par semaine|por semana|settimanale)\b/.test(t)?'week':'';
 return {kind,bedrooms:bedWord==='bedrooms'&&bed?Number(bed[1]):null,rooms:bedWord==='rooms'&&bed?Number(bed[1]):null,area:area?Number(area[1]):null,period};
}
const key=(x,base)=>{try{const u=new URL(x,base);if(u.protocol!=='https:'||u.username||u.password)return '';u.hash='';return u.origin+u.pathname.replace(/\/$/,'')+u.search}catch{return ''}};
const nodes=(x,out=[])=>{if(Array.isArray(x)){for(const a of x)nodes(a,out)}else if(x&&typeof x==='object'){out.push(x);if(x['@graph'])nodes(x['@graph'],out);if(x.mainEntity)nodes(x.mainEntity,out)}return out};
// Real-estate intent, rewritten 2026-12-11 after the phone report
// "0 anunțuri, doar tabelul de criterii". Two rules caused that: pages could be
// read only from a single allow-listed host, and any fact a page did not state
// moved the advert out of the answer. The parser below reads the request the
// way a person writes it (Romanian first, then the other app languages) and the
// query builder asks the search providers several natural questions instead of
// one English query narrowed with `site:` operators.
const PROPERTY_KIND_WORDS={
 flat:/\b(?:apartament(?:e|ul|ele|elor)?|apartments?|flats?|wohnung(?:en)?|appartements?|appartamenti|apartamentos?|pisos?|woning(?:en)?|maisonette|duplex|garsonier\w*|studio(?:uri)?|studiouri)\b/,
 house:/\b(?:casa|case(?:lor)?|casă|casele|cabane|vil[ae]|vil[eă]|houses?|homes?(?=\s+(?:for|to|de|in))|haus|häuser|maison|maisons|chalet|villa|vivienda|moradia)\b/,
 land:/\b(?:teren(?:uri|ul|urilor)?|land|grundstück(?:e)?|terrain|terreno|terreni|perce[ae]l[ăa])\b/,
 commercial:/\b(?:spati[ui]\w*\s+comercial\w*|birou(?:ri)?|office|büro|bureau|ufficio|oficina|spatiu\s+industrial|hala|depozit|magazin|shop|retail|hală)\b/,
 room:/\b(?:camer[ăa]\s+de\s+închiriat|camer[ăa]\s+de\s+inchiriat|room\s+(?:to\s+)?rent|zimmer\s+mieten|chambre\s+à\s+louer)\b/
};
const RENT_WORDS=/\b(?:inchiri\w*|închiri\w*|chirie|chirii|chirias|de\s+închiriat|de\s+inchiriat|to\s+rent|for\s+rent|rental|rent|lease|letting|let\s+agreed|to\s+let|mieten|vermiet\w*|zu\s+vermieten|louer|location\s+(?:appartement|maison)|alquiler|alquilar|affitto|affittare|arrendamento|arrendar|huren|huur)\b/;
const SALE_WORDS=/\b(?:de\s+vânzare|de\s+vanzare|vânzare|vanzare|vandere|cump[ăa]r\w*|for\s+sale|to\s+buy|buy|sale|kaufen|verkauf\w*|zu\s+verkaufen|vente|vendre|à\s+vendre|venta|vender|en\s+venta|vendita|venda|kopen|te\s+koop)\b/;
const AUTO_WORDS=/\b(?:masina|masini|mașin[ăi]|autoturism\w*|auto(?!\s*comercial)|car|cars|vehicle|van|vans|rent[\s-]?a[\s-]?car|rentacar|biciclet\w*|motociclet\w*)\b/;
// Questions about tenancy law, tax or contracts are answers, not listings.
const DENY_WORDS=/\b(?:drepturile|legislat\w*|legea|legi|taxe|impozit\w*|laws?|tenant\s+rights|contract\w*\s+de\s+(?:închiriere|inchiriere|vânzare|vanzare)|model\s+contract|acte\s+necesare|garan[țt]ie\s+de\s+închiriere|evict\w*|depunere\w*\s+garan[țt]ie)\b/;
const NON_PROPERTY_HOME_SEARCH=/\b(?:articol\w*|produse?|bunuri|items?|goods?)\b.{0,40}\b(?:pentru|for)\s+(?:cas[ăa]|casa|house|home)\b|\b(?:cas[ăa]|casa|case)\s+(?:de\s+schimb|de\s+marcat)\b/;

function foldLocation(raw){
 return String(raw||'').replace(/[.,;:!?]+$/,'').replace(/\s+/g,' ').trim().toLowerCase();
}
function locationFromMessage(q,original=''){
 // "în zona X", "in X", "lângă X", "near X", "din X", plus a trailing
 // "X, țară" or "X, Germania" form. Street names after "strada" are not cities.
 const patterns=[
  /\b(?:in|în)\s+zona\s+([\p{L}][\p{L}\d' -]{1,40})/u,
  /\b(?:zona|cartierul|cartier|localitatea|localitate|orasul|ora[șs]ul|comuna|municipiul)\s+([\p{L}][\p{L}\d' -]{1,40})/u,
  /\b(?:langa|lângă|aproape\s+de|near|around|bei)\s+([\p{L}][\p{L}\d' -]{1,40})/u,
  /\b(?:in|în|din|from|near|bei)\s+([\p{L}][\p{L}\d' -]{1,40})/u
 ];
 // "apartament 2 camere de inchiriat Cluj" — a capitalised place at the end of
 // the sentence names the town just as clearly as "in Cluj" does.
 const trailing=String(original||'').match(/(?:^|[,.!?]\s+|\s)([\p{Lu}][\p{L}-]+(?:\s+[\p{Lu}][\p{L}-]+)?)\s*$/u);
 if(trailing&&!/^(?:PDF|Tabel|Excel|Word|Ok|Bine)$/i.test(trailing[1])&&!PROPERTY_KIND_WORDS.flat.test(fold(trailing[1]))){
  const value=foldLocation(trailing[1]);
  if(value.length>=3&&/^[a-zăâîșț]/i.test(value))return value;
 }
 for(const pattern of patterns){
  const hit=q.match(pattern);
  if(!hit)continue;
  const value=hit[1]
   .split(/\s+(?:cu|si|și|spre|prezinta|prezintă|afiseaza|afișează|arata|arată|cauta|caută|pentru|with|and|under|for|show|present|list|sub|pana|până|maxim|minimum|minim|maximum|over|above|below|between|buget|budget|up|pe|la)\b/)[0]
   .replace(/\s+(?:germania|germany|franta|franța|france|spania|spain|italia|italy|romania|românia|austria|olanda|netherlands|belgia|belgium)\s*$/i,'')
   .trim();
  if(value.length>=2&&!PROPERTY_KIND_WORDS.flat.test(value)&&!/^\d/.test(value))return value;
 }
 return '';
}
export function propertyRequest(message){
 const q=fold(message);
 const kind=Object.keys(PROPERTY_KIND_WORDS).find(name=>PROPERTY_KIND_WORDS[name].test(q))||'';
 const mentionsHome=Boolean(kind)||/\b(?:imobil\w*|proprietat\w*|properties|property|locuin[țt]\w*|real\s+estate|immobilien|biens?\s+immobiliers?)\b/.test(q);
 const rent=RENT_WORDS.test(q),sale=SALE_WORDS.test(q);
 const auto=AUTO_WORDS.test(q);
 const directSearch=/(?:^|\b)(?:cauta|caut|gaseste|arata|afiseaza|prezinta|lista|browse|find|search|show|list|look for|compare)(?:\w*\b)/.test(q);
 if(DENY_WORDS.test(q)||NON_PROPERTY_HOME_SEARCH.test(q))return null;
 // A clearly phrased property search need not state whether the user wants to
 // rent or buy. Keep both markets in the search and label the transaction as
 // unspecified rather than silently defaulting to sale. Vehicle wording still
 // stays out of this route unless an actual property type is named.
 if((!mentionsHome&&(!rent||auto))||(!rent&&!sale&&!directSearch)||(auto&&!mentionsHome))return null;
 const bedroom=q.match(/\b(\d{1,2})\s*(?:(?:sau|or)\s*(?:mai\s+multe|more)\s*)?(?:dormitoare?|bedrooms?|beds?|camere?|rooms?|zimmer|pi[eè]ces?|habitaciones?|stanze|quartos?)\b/);
 const bedroomRooms=!!bedroom&&/\b(?:camere?|rooms?|zimmer|pi[eè]ces?|habitaciones?|stanze|quartos?)\b/.test(bedroom[0]);
 const minimum=bedroom&&/\b(?:minimum|minim|cel\s+putin|cel\s+pu[țt]in|at\s+least|mai\s+multe|or\s+more|mindestens)\b/.test(q);
 const bedroomMax=q.match(/\b(?:maxim|maximum|cel\s+mult|at\s+most|up\s+to|no\s+more\s+than|h[oö]chstens)\s+(\d{1,2})\s*(?:dormitoare?|bedrooms?|beds?|camere?|rooms?|zimmer)\b/);
 const bedroomRange=q.match(/\b(?:(?:intre|între|between|zwischen)\s+)?(\d{1,2})\s*(?:-|–|—|si|și|and|to|bis)\s*(\d{1,2})\s*(?:dormitoare?|bedrooms?|beds?|camere?|rooms?|zimmer)\b/);
 const bathroom=q.match(/\b(\d{1,2})\s*(?:bai|băi|baie|bathrooms?|bagni|bäder|salles?\s+de\s+bain)\b/);
 const area=q.match(/\b(\d{1,4})\s*(?:m2|m²|mp|sqm|sq\.?\s?m|metri\s+p[ăa]tra[țt]i|kvadratmeter)\b/);
 const areaMin=area&&/\b(?:peste|peste|minim|minimum|cel\s+putin|cel\s+pu[țt]in|de\s+la|from|at\s+least|über|plus\s+de)\b/.test(q.slice(Math.max(0,(area.index||0)-24),(area.index||0)));
 const areaMax=area&&/\b(?:pana|până|maxim|maximum|cel\s+mult|sub|at\s+most|up\s+to|unter)\b/.test(q.slice(Math.max(0,(area.index||0)-24),(area.index||0)));
 const location=foldLocation(locationFromMessage(q,message));
 const price=listingPriceConstraint(message);
 const period=/(?:^|\b)(?:sale|vanzare|vânzare|kaufen|vente|venta|vendita|kopen|buy)(?:\b|$)/.test(q)?'total'
  :/\b(?:saptaman\w*|s[ăa]pt[ăa]m[âa]n\w*|week|pw|woche)\b/.test(q)?'week':'month';
 const periodInferred=!(/\b(?:saptaman\w*|s[ăa]pt[ăa]m[âa]n\w*|week\w*|pw|luna|lunar|month\w*|pcm|monat|mois|mes)\b/.test(q));
 const budget=price.kind==='max'?{value:price.value,currency:price.currency,period,periodInferred}
  :price.kind==='range'?{value:price.max,minValue:price.min,currency:price.currency,period,periodInferred}
  :price.kind==='min'?{value:null,minValue:price.value,currency:price.currency,period,periodInferred}
  :null;
 const studio=/garsonier\w*|studio/.test(q);
 const inferredRooms=studio?1:bedroomRange||bedroomMax?null:bedroom?Number(bedroom[1]):null;
 return {mode:rent&&!sale?'rent':sale?'sale':rent?'rent':'any',kind,
  bedrooms:bedroomRooms&&!studio?(inferredRooms!=null?Math.max(1,inferredRooms-1):null):inferredRooms,
  rooms:bedroomRooms&&!studio?inferredRooms:null,minimum:Boolean(minimum),
  bedroomsMax:bedroomMax?Number(bedroomMax[1]):bedroomRange?Number(bedroomRange[2]):null,
  bedroomsMin:bedroomRange?Number(bedroomRange[1]):null,
  bathrooms:bathroom?Number(bathroom[1]):null,
  areaMin:area&&areaMin?Number(area[1]):null,areaMax:area&&areaMax?Number(area[1]):null,
  location,budget};
}

// Local market wording per country. These are search hints only: a hit is never
// an offer, and no host is excluded or promoted by them.
const MARKET_QUERY_WORDS={
 RO:{rent:'apartamente de inchiriat',sale:'apartamente de vanzare',houseRent:'case de inchiriat',houseSale:'case de vanzare',landSale:'terenuri de vanzare',landRent:'terenuri de inchiriat',commercial:'spatii comerciale de inchiriat'},
 GB:{rent:'flats to rent',sale:'flats for sale',houseRent:'houses to rent',houseSale:'houses for sale',landSale:'land for sale',landRent:'land to rent',commercial:'commercial property to let'},
 DE:{rent:'Wohnung mieten',sale:'Immobilien kaufen',houseRent:'Haus mieten',houseSale:'Haus kaufen',landSale:'Grundstück kaufen',landRent:'Grundstück mieten',commercial:'Gewerbeimmobilien mieten'},
 AT:{rent:'Wohnung mieten',sale:'Immobilien kaufen',houseRent:'Haus mieten',houseSale:'Haus kaufen',landSale:'Grundstück kaufen',landRent:'Grundstück mieten',commercial:'Gewerbeimmobilien mieten'},
 FR:{rent:'appartement location',sale:'appartement à vendre',houseRent:'maison à louer',houseSale:'maison à vendre',landSale:'terrain à vendre',landRent:'terrain à louer',commercial:'local commercial à louer'},
 ES:{rent:'piso alquiler',sale:'piso en venta',houseRent:'casa alquiler',houseSale:'casa en venta',landSale:'terreno en venta',landRent:'terreno alquiler',commercial:'local comercial alquiler'},
 IT:{rent:'appartamento affitto',sale:'appartamento vendita',houseRent:'casa affitto',houseSale:'casa vendita',landSale:'terreno vendita',landRent:'terreno affitto',commercial:'locale commerciale affitto'},
 PT:{rent:'apartamento arrendamento',sale:'apartamento venda',houseRent:'casa arrendamento',houseSale:'casa venda',landSale:'terreno venda',landRent:'terreno arrendamento',commercial:'loja arrendamento'},
 NL:{rent:'woning huren',sale:'woning kopen',houseRent:'huis huren',houseSale:'huis kopen',landSale:'kavel kopen',landRent:'kavel huren',commercial:'bedrijfsruimte huren'}
};
function marketWords(country,kind,mode){
 const words=MARKET_QUERY_WORDS[String(country||'').toUpperCase()];
 if(!words)return '';
 if(kind==='house')return mode==='rent'?words.houseRent:words.houseSale;
 if(kind==='land')return mode==='rent'?words.landRent:words.landSale;
 if(kind==='commercial')return words.commercial;
 if(kind==='room')return mode==='rent'?(country==='RO'?'camere de inchiriat':'rooms to rent'):words.sale;
 return mode==='rent'?words.rent:words.sale;
}
function roomsText(q,language='en'){
 // A room count from the request keeps its own unit: Romanian and Italian count
 // rooms, so "2 camere" must not be sent to a portal as "2 bedroom".
 const roomCount=q.rooms!=null?`${q.rooms}${q.minimum?'+':''}`:'';
 const value=q.bedroomsMin!=null&&q.bedroomsMax!=null?`${q.bedroomsMin}-${q.bedroomsMax}`
  :q.bedroomsMax!=null?`up to ${q.bedroomsMax}`
  :q.bedrooms!=null?`${q.bedrooms}${q.minimum?'+':''}`:(roomCount?'':'' );
 if(roomCount){if(language==='ro')return `${roomCount} camere`;if(language==='de')return `${roomCount} Zimmer`;if(language==='it')return `${roomCount} locali`;return `${roomCount} room`;}
 if(!value)return '';
 if(language==='ro')return `${value} camere`;
 if(language==='de')return `${value} Zimmer`;
 return `${value} bedroom`;
}
export function propertySearchQueries(message,{country='',requestLanguage='ro'}={}){
 const q=propertyRequest(message);if(!q)return [];
 const place=q.location?q.location.replace(/\b([a-z])/g,(m,c)=>c.toUpperCase()):'';
 const rooms=roomsText(q,'en');
 const local=q.mode==='any'
  ?[...new Set([marketWords(country,q.kind,'rent'),marketWords(country,q.kind,'sale')].filter(Boolean))].join(' ')
  :marketWords(country,q.kind,q.mode);
 const modeEn=q.mode==='rent'?'for rent':q.mode==='sale'?'for sale':'to rent or for sale';
 const kindEn=q.kind==='house'?'houses':q.kind==='land'?'land plots':q.kind==='commercial'?'commercial property':q.kind==='room'?'rooms':'flats apartments';
 const out=[];
 // 1. Market wording + place: the query a local portal would answer.
 const localRooms=q.rooms!=null?roomsText(q,country==='RO'?'ro':country==='IT'?'it':country==='DE'?'de':'en')
  :q.bedrooms!=null?`${q.bedrooms}${q.minimum?'+':''}`:'';
 if(local)out.push({id:'local',query:[local,localRooms,place].filter(Boolean).join(' ')});
 // 2. The request's own words with the requested facts, so a provider that only
 //    speaks the user's language still returns the right adverts.
 const requestWords=String(message||'').replace(/\s+/g,' ').trim().slice(0,220);
 if(requestWords)out.push({id:'request',query:[requestWords,place&&!fold(requestWords).includes(fold(place))?place:''].filter(Boolean).join(' ')});
 // 3. A plain English query (portals index English and translate titles).
 out.push({id:'english',query:[rooms,kindEn,modeEn,'in',place].filter(Boolean).join(' ')});
 // 4. Detail-page oriented query: search engines surface individual adverts
 //    instead of category hubs when the wording names the advert itself.
 const detailKind=q.kind==='house'?'house':q.kind==='land'?'plot land':q.kind==='commercial'?'office commercial space':q.kind==='room'?'room':'flat apartment';
 out.push({id:'detail',query:[['flat','house','room',''].includes(q.kind)?rooms:'',detailKind,q.mode==='rent'?'to rent':q.mode==='sale'?'for sale':'for rent or sale',place?'in '+place:'','"property details"'].filter(Boolean).join(' ')});
 const seen=new Set();
 const unique=out.filter(item=>{
  const key=fold(item.query);if(!key||seen.has(key)||key.length<6)return false;seen.add(key);return true;
 });
 // Without a known local market the providers are asked in English first, so a
 // Romanian sentence never becomes the only query sent abroad.
 if(!local){const english=unique.filter(x=>x.id==='english'),rest=unique.filter(x=>x.id!=='english');return [...english,...rest].slice(0,4)}
 return unique.slice(0,4);
}
export function propertyDiscoveryQuery(message,{country=''}={}){
 const queries=propertySearchQueries(message,{country});
 return queries.find(x=>x.id==='english')?.query||queries[0]?.query||clean(message);
}

//Bounded supplementary discovery queries targeting INDIVIDUAL property detail
// pages (not agency/category hub pages) when no bedroom count is specified, so
// search engines surface studio, 1, 2 and 3+ bedroom `/properties/<id>` and
// `/details/<id>` URLs instead of portal search hubs.
export function propertyVarietyQueries(message){
 const q=propertyRequest(message);
 if(!q||q.bedrooms!==null||q.bedroomsMin!=null||q.bedroomsMax!=null)return [];
 const place=q.location||clean(message);
 const mode=q.mode==='rent'?'to rent':q.mode==='sale'?'for sale':'to rent or for sale';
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
 const mode=q.mode==='rent'?'to rent':q.mode==='sale'?'for sale':'to rent or for sale';
 // "2 camere" is asked as "2 room" in English, never as "2 bedroom": the portal
 // would otherwise return three-room flats or skip the real match.
 const bedTerm=q.rooms!=null?`${q.rooms} room`:q.bedrooms!==null?`${q.bedrooms} bedroom`:q.bedroomsMin!=null&&q.bedroomsMax!=null?`${q.bedroomsMin} ${q.bedroomsMax} bedroom`:'1 bedroom 2 bedroom 3 bedroom';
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
// Generic visible-advert extraction (2026-12-11). The live probe showed real
// portal pages (olx.ro: HTTP 200, three JSON-LD blocks, twenty price literals,
// zero RealEstateListing; Dexters/Rightmove pages read but no structured offer)
// that are readable yet produced no row. This reads ONE advert from the block
// around its own heading and refuses everything ambiguous:
//  * no heading that names the transaction -> no row (a cookie banner or a
//    teaser price cannot become an advert);
//  * more than one distinct price inside the advert block -> no row (a list, a
//    price range or a "similar properties" strip is not this advert);
//  * the price must be visible text, not only a number inside a widget script;
//  * the page URL is the evidence page, never a link found on it.
// £1,500 / 1.500 € / 300,000 EUR — a symbol has no word boundary after it, so
// the amount is matched directly instead of relying on \b.
const MONEY=/(?:£|€|\$)\s?(\d[\d.,]*)(?!\d)|\b(\d[\d.,]*)\s?(?:£|€|\$)(?!\d)|\b(\d[\d.,]*)\s?(?:EUR|GBP|RON|lei|USD)\b/gi;
const ASKING_MARKERS=/(?:pcm|per month|pe luna|pe lună|lunar|\/luna|\/lună|per week|\bpw\b|asking|guide price|offers over|price|pret|preț)/i;
const CURRENCY_BY_SYMBOL={'£':'GBP','€':'EUR','$':'USD'};
function moneyValue(raw){
 const text=String(raw||'').replace(/\s/g,'').replace(/[.,]$/,'');
 let cleaned=text;
 if(/^\d{1,3}(?:\.\d{3})+(?:,\d+)?$/.test(cleaned))cleaned=cleaned.replace(/\./g,'').replace(',','.');   // 1.500 / 550.000 / 1.500,50
 else if(/^\d{1,3}(?:,\d{3})+(?:\.\d+)?$/.test(cleaned))cleaned=cleaned.replace(/,/g,'');                  // 1,500,000 / 1,500.50
 else if(/,\d{2}$/.test(cleaned))cleaned=cleaned.replace(/,(?=\d{2}$)/,'.');                                // 1500,50
 else cleaned=cleaned.replace(/[.,]/g,'');                                                                  // 1500
 const value=Number(cleaned.replace(/[^0-9.]/g,''));
 return Number.isFinite(value)&&value>0?value:0;
}
function stripTags(html){
 return String(html||'').replace(/<script\b[\s\S]*?<\/script>/gi,' ').replace(/<style\b[\s\S]*?<\/style>/gi,' ')
  .replace(/<noscript\b[\s\S]*?<\/noscript>/gi,' ').replace(/<!--[\s\S]*?-->/g,' ').replace(/<[^>]+>/g,' ')
  .replace(/&nbsp;/gi,' ').replace(/&pound;/gi,'£').replace(/&euro;/gi,'€').replace(/&amp;/gi,'&')
  .replace(/\s+/g,' ').trim();
}
function priceAppearsInText(text,price){
 // The integer part is enough: a page stating "1.500,50" also states "1.500".
 const plain=String(Math.floor(price));
 const grouped=plain.replace(/\B(?=(\d{3})+(?!\d))/g,',');
 const dotted=plain.replace(/\B(?=(\d{3})+(?!\d))/g,'.');
 return [plain,grouped,dotted,grouped.replace(/,/g,' ')].some(form=>form&&text.includes(form));
}
export function extractVisiblePropertyAdvert(html,url){
 if(!key(url,url)||classifyPropertyUrl(url)==='hub')return [];
 const detailPage=classifyPropertyUrl(url)==='detail';
 const source=String(html||'').slice(0,400000);
 const headingMatch=source.match(/<h1[^>]*>([\s\S]{0,400}?)<\/h1>/i);
 const titleMatch=source.match(/<title[^>]*>([\s\S]{0,400}?)<\/title>/i);
 const heading=clean(stripTags(headingMatch?headingMatch[1]:''));
 const titleTag=clean(stripTags(titleMatch?titleMatch[1]:''));
 const name=heading||titleTag;
 if(!name)return [];
 // The advert block: from the heading to a bounded distance after it. This keeps
 // sidebars, footers and "similar properties" out of the price evidence.
 const blockStart=headingMatch?source.indexOf(headingMatch[0]):0;
 const block=source.slice(Math.max(0,blockStart),Math.max(0,blockStart)+9000);
 const blockText=stripTags(block);
 const facts=factsFromText(name+' '+blockText+' '+(()=>{try{return new URL(url).pathname}catch{return ''}})());
 const headerText=fold(name+' '+blockText.slice(0,1200));
 const forRent=/\b(?:to rent|for rent|to let|de inchiriat|de închiriat|inchiriere|chirie|zu vermieten|mieten|a louer|à louer|location|en alquiler|alquiler|affitto|arrendamento|te huur|huren)\b/.test(headerText);
 const forSale=/\b(?:for sale|to buy|de vanzare|de vânzare|vanzare|vânzare|zu verkaufen|kaufen|a vendre|à vendre|en venta|vendita|venda|te koop|kopen)\b/.test(headerText);
 const mode=forRent===forSale?'':forRent?'rent':'sale';
 if(!facts.kind||(!mode&&!detailPage))return [];
 const buffer=fold(stripTags(source.slice(0,60000)));
 if(/\b(?:sold stc|sold subject|let agreed|under offer|withdrawn|no longer available|property not found|listing removed|anunt sters|anunt șters|indisponibil)\b/.test(buffer))return [];
 const prices=[];
 for(const match of block.matchAll(MONEY)){
  const value=moneyValue((match[1]||match[2]||match[3]||''));
  if(!value||value<50)continue;
  const symbol=match[0].match(/[£€$]/)?.[0];
  const word=match[0].match(/\b(EUR|GBP|RON|lei|USD)\b/i)?.[1];
  const currency=symbol?CURRENCY_BY_SYMBOL[symbol]:(word?(word.toUpperCase()==='LEI'?'RON':word.toUpperCase()):'');
  if(!currency)continue;
  // A deposit, a fee or a mortgage example sits in the same advert block. Only
  // an amount the page presents as the asking price can become the price:
  // periods and asking wording follow the amount ("£1,500 pcm"), while a
  // deposit or a fee is labelled before it ("Deposit £1,730").
  const at=match.index||0;
  const before=block.slice(Math.max(0,at-40),at);
  const after=block.slice(at+match[0].length,at+match[0].length+40);
  const labelledNotPrice=/\b(?:deposit|depozit|garan[tț]ie|fee|taxa|tax[ăa]|avans|bond|caution|monthly cost|running cost)\b/i.test(before);
  const strong=!labelledNotPrice&&(ASKING_MARKERS.test(after)||ASKING_MARKERS.test(before));
  prices.push({value,currency,strong,labelledNotPrice});
 }
 const distinctOf=list=>[...new Map(list.map(item=>[`${item.currency} ${item.value}`,item])).values()];
 const asking=prices.filter(item=>!item.labelledNotPrice);
 const strong=distinctOf(asking.filter(item=>item.strong));
 const all=distinctOf(asking);
 const price=strong.length===1?strong[0]:all.length===1?all[0]:null;
 if(!price&&!detailPage)return [];
 if(price&&!priceAppearsInText(blockText,price.value))return [];
 const period=facts.period||(/(?:pcm|per month|pe luna|pe lună|lunar|monthly|mois|monat)/.test(headerText)?'month':
  /(?:\bpw\b|per week|pe saptamana|pe săptămână|weekly|woche|semaine)/.test(headerText)?'week':
  /(?:per night|pe noapte|noapte|nightly|nacht|nuit|noche)/.test(headerText)?'night':'');
 return [{evidenceFormat:'html-visible-advert',url,evidencePage:url,title:name,
  kind:facts.kind,mode,price:price?.value??null,currency:price?.currency||'',period,
  address:'',country:'',locality:'',rooms:facts.rooms,bedrooms:facts.bedrooms,bathrooms:null,area:facts.area,
  seller:'',phone:'',email:'',derivedFacts:[...(price?['price']:[]),...(mode?['mode']:[])]}];
}

export function extractPropertyOffers(html,url){
 const result=[];let explicitIdentityMismatch=false;if(!key(url,url))return result;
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
   const offer=one(item.offers)||one(object.offers);
   if(offer&&typeof offer==='object'&&/aggregateoffer/i.test(String(offer['@type']||'')))continue;

   const validUntil=offer?.validThrough||offer?.availabilityEnds;

   // REPORTED 2026-12-11: "până ieri îmi găsea anunțuri... de ieri nu mai
   // găsește nimic", and the link did not lead to the advert. Two rules caused
   // it: a mismatching offer.url discarded the whole advert, and every offer of
   // a page was forced to share the page URL. The structured data on a page we
   // did read may point at the individual advert (or at the agent's contact
   // page); accept it when it identifies an advert, and always keep the page we
   // actually read as provenance.
   const identity=clean(item.url)||clean(item.mainEntityOfPage?.['@id'])||clean(offer?.url);
   if(!identity)continue;
   const samePage=key(identity,url)===key(url,url);
   const canonical=pageCanonical(html,url);
   const canonicalAdvert=!samePage&&canonical&&key(identity,canonical)===key(canonical,canonical)&&classifyPropertyUrl(identity)==='detail';
   // Another advert's URL on a page that is not that advert is never inherited.
   // A link to the agent/portal (not another advert) does not invalidate the
   // advert we are reading: the page itself stays the advert.
   const foreignAdvert=!samePage&&!canonicalAdvert&&classifyPropertyUrl(identity)==='detail';
   if(foreignAdvert)explicitIdentityMismatch=true;
   if((!samePage&&!canonicalAdvert)||foreignAdvert)continue;
   const advertUrl=samePage?'':identity;
   if(/outofstock|soldout|discontinued|reserved/i.test(String(offer?.availability||''))||validUntil&&Number.isFinite(Date.parse(validUntil))&&Date.parse(validUntil)<Date.now()){result.push({url,evidenceUnavailable:true});continue;}
   const title=clean(item.name)||clean(object.name);if(!title||/\b(?:sold|reserved|let agreed|no longer|withdrawn|previously listed)\b/i.test(title+' '+clean(item.description)))continue;
   const spec=one(offer?.priceSpecification)||{},priceRaw=offer?.price??spec.price;
   const parsedPrice=priceRaw==null||priceRaw===''?NaN:Number(priceRaw);
   const rawCurrency=clean(offer?.priceCurrency||spec.priceCurrency).toUpperCase();
   const value=Number.isFinite(parsedPrice)&&parsedPrice>0&&/^\w{3}$/.test(rawCurrency)?parsedPrice:null;
   const currency=value===null?'':rawCurrency;
   const rawPeriod=fold(spec.unitText||spec.unitCode||offer?.unitText||'');
   const period=/^(?:month|monthly|mo|mon|pcm)$/.test(rawPeriod)?'month':/^(?:week|weekly|wk|wwe|pw)$/.test(rawPeriod)?'week':'';
   const functionText=fold(offer?.businessFunction||'')+' '+fold(title)+' '+fold(item.description||'');
   const forRent=/\b(?:leaseout|rent|rental|to let|letting|mieten|vermietung|vermieten|louer|alquiler|alquilar|affitto|arrendamento|arrendar|huren|inchiriat|inchiriere|chirie|de\s+inchiriat)\b/.test(functionText)||/\b(?:location\s+(?:appartement|maison)|(?:appartement|maison)\s+location)\b/.test(fold(title));
   const forSale=/\b(?:sell|for sale|sale|kaufen|verkauf|vente|vendre|venta|vender|vendita|venda|koop|kopen|vanzare|vindere|de\s+vanzare)\b/.test(functionText);
   // Ambiguous pages mentioning both sale and rent do not establish the mode.
   const mode=forRent===forSale?'':forRent?'rent':'sale';
   const objType=type(object['@type']).join(' ')+' '+fold(title),
    kind=/\b(?:apartment|flat|maisonette|studio|wohnung|appartement|piso|appartamento|apartamento|garsonier\w*)\b/.test(objType)?'flat'
     :/\b(?:house|singlefamilyresidence|terraced|detached|haus|maison|casa|vila|vilă)\b/.test(objType)?'house'
     :/\b(?:land|plot|terrain|terreno|grundstuck|grundstück|teren)\b/.test(objType)?'land'
     :/\b(?:office|commercial|retail|buero|büro|birou|spatiu\s+comercial|magazin)\b/.test(objType)?'commercial':'';
   const addr=one(object.address)||one(item.address),address=typeof addr==='string'?clean(addr):addr&&typeof addr==='object'?[addr.streetAddress,addr.addressLocality,addr.addressRegion,addr.postalCode,typeof addr.addressCountry==='object'?addr.addressCountry.name:addr.addressCountry].map(clean).filter(Boolean).join(', '):'';
   const seller=one(offer?.seller)||one(item.seller)||one(item.provider)||null;
   const beds=object.numberOfBedrooms==null?null:Number(object.numberOfBedrooms),baths=object.numberOfBathroomsTotal==null?null:Number(object.numberOfBathroomsTotal);
   const country=clean(typeof addr?.addressCountry==='object'?addr.addressCountry?.name:addr?.addressCountry);
   // Facts the structured data omitted but the page states in its heading or
   // address slug are evidence too (title = the advert's own name).
   const fromPage=factsFromText(title+' '+(advertUrl||url));
   const floorArea=Number(one(object.floorSize)?.value??object.floorSize?.value??NaN);
   const derived=[];
   const filedKind=kind||fromPage.kind,filedBeds=Number.isInteger(beds)&&beds>=0&&beds<=30?beds:fromPage.bedrooms,
    filedArea=Number.isFinite(floorArea)&&floorArea>0?floorArea:fromPage.area,
    filedPeriod=period||(mode==='rent'?fromPage.period:'');
   if(!kind&&fromPage.kind)derived.push('kind');if(!(Number.isInteger(beds)&&beds>=0&&beds<=30)&&fromPage.bedrooms!=null)derived.push('bedrooms');
   if(!(Number.isInteger(beds)&&beds>=0&&beds<=30)&&fromPage.rooms!=null)derived.push('rooms');
   if(!Number.isFinite(floorArea)&&fromPage.area!=null)derived.push('area');if(!period&&filedPeriod)derived.push('period');
   result.push({evidenceFormat:m[2]||'jsonld',url:advertUrl||url,evidencePage:url,...(advertUrl?{advertUrl}:{}),title,kind:filedKind,mode,price:value,currency,period:filedPeriod,address,country,locality:clean(addr?.addressLocality),rooms:Number.isInteger(fromPage.rooms)?fromPage.rooms:null,bedrooms:filedBeds,bathrooms:Number.isInteger(baths)&&baths>=0&&baths<=30?baths:null,area:filedArea??null,seller:clean(seller?.name),phone:clean(seller?.telephone),email:clean(seller?.email),...(derived.length?{derivedFacts:derived}:{})});
  }
 }
 if(result.length)return consistentStructuredOffers(result);
 // Do not let visible-page heuristics resurrect a page whose own structured
 // entity identifies a different individual advert.
 if(explicitIdentityMismatch)return [];
 const hive=extractPropertyHiveOffer(html,url);
 if(hive.length)return hive;
 // Last resort, still evidence-only: one advert whose single stated price and
 // transaction are on the page itself (live probe: readable portals without
 // schema.org produced no row at all).
 return extractVisiblePropertyAdvert(html,url);
}
// Missing evidence is not a contradiction. Unknown candidates are kept
// separate, never counted as confirmed matches or mixed into their table.
// Assessment rewritten 2026-12-11. It no longer silently drops an advert that
// a page proves exists but the page does not describe completely: `matched` is
// what the page confirms on every criterion, `uncertain` is what exists but
// needs a fact confirmed ("de confirmat"), and `rejected` is what the page
// contradicts. The caller shows all three; only wrong-URL evidence is excluded.
export function propertyAssessment(message,sources,{countryCodeForName=null,requestedCountry=''}={}){
 const q=propertyRequest(message),result={matched:[],uncertain:[],rejected:[],unverified:[]};if(!q)return result;
 const locationCountry=countryCodeForName?.(q.location)||'';
 const seen=new Set();
 for(const source of sources||[])for(const r of source.propertyOffers||[]){
  const missing=[],conflicts=[];
  const k=key(r.url,r.url);if(!k||seen.has(k))continue;
  // Keep the exact advert URL (including a meaningful trailing slash) for the
  // displayed source; use the normalized key only for validation/deduplication.
  const verifiedRow=r;
  const provenOn=r.evidencePage||r.url;
  const evidencePage=key(provenOn,provenOn),sourcePage=source.url?key(source.url,source.url):'';
  if(source.pageFetchStatus&&source.pageFetchStatus!=='fetched'||!evidencePage||source.url&&(!sourcePage||evidencePage!==sourcePage)){result.unverified.push({row:verifiedRow,reasons:['page_unverified_or_wrong_url']});continue}
  // A category/search hub can be a useful discovery lead, but it is not the
  // individual source for an advert. Do not count it as a listing row even if
  // the portal embeds an offer-shaped widget in the hub page.
  if(classifyPropertyUrl(k)==='hub'){result.unverified.push({row:verifiedRow,reasons:['page_not_individual_advert']});continue}
  seen.add(k);
  const compare=(field,requested,observed)=>{if(!requested)return;if(observed==null||observed==='')missing.push(field);else if(requested!==observed)conflicts.push(field)};
  if(q.mode!=='any')compare('mode',q.mode,r.mode);
  compare('kind',q.kind,r.kind);
  const observedCountry=countryCodeForName?.(r.country)||(/^[A-Z]{2}$/.test(r.country||'')?r.country:'');
  compare('country',requestedCountry||locationCountry,observedCountry);
  if(q.location&&!locationCountry){
   // The advert's own heading is evidence too: a page titled "Apartament 2 camere
   // de vânzare Florești" names the town even when its address block is empty.
   // But a headline that does not name the town proves nothing — live, adverts
   // titled "zona Eugen Ionesco" were rejected although they are in Cluj. So a
   // headline can only confirm: without a structured address a miss leaves the
   // area to be confirmed.
   const structured=[r.address,r.locality,...(r.adminAreas||[])].filter(Boolean).join(', ');
   const stated=structured||clean(r.title)||'';
   // A page that names another town contradicts the request; a page that names
   // no place at all only leaves the area to be confirmed. Punctuation and
   // diacritics never decide it ("Cluj-Napoca" == "Cluj Napoca").
   if(!placeMatches(stated,q.location)){if(structured.trim())conflicts.push('location');else missing.push('location')}
  }
  if(q.rooms!=null){
   // "2 camere" counts the living room: a page that states rooms is compared
   // as rooms, a page that only states bedrooms is compared as rooms-1.
   const observed=Number.isInteger(r.rooms)?r.rooms:null;
   if(observed!=null){if(observed!==q.rooms)conflicts.push('bedrooms')}
   else if(r.bedrooms==null)missing.push('bedrooms');
   else if(r.bedrooms!==Math.max(1,q.rooms-1))conflicts.push('bedrooms');
  }else if(q.bedrooms!==null||q.bedroomsMax!=null||q.bedroomsMin!=null){
   if(r.bedrooms==null)missing.push('bedrooms');
   else if(q.bedrooms!==null&&(q.minimum?r.bedrooms<q.bedrooms:r.bedrooms!==q.bedrooms)||q.bedroomsMax!=null&&r.bedrooms>q.bedroomsMax||q.bedroomsMin!=null&&r.bedrooms<q.bedroomsMin)conflicts.push('bedrooms');
  }
  if(q.bathrooms&&r.bathrooms!=null&&r.bathrooms<q.bathrooms)conflicts.push('bathrooms');
  if(q.areaMax!=null&&r.area!=null&&r.area>q.areaMax)conflicts.push('area');
  if(q.areaMin!=null&&r.area!=null&&r.area<q.areaMin)conflicts.push('area');
  // A number without currency cannot be silently turned into a price cap.
  let comparison=null;
  if(q.budget?.currency){
   compare('currency',q.budget.currency,r.currency);
   let price=r.price;
   if(q.mode==='rent'){
    if(!r.period)missing.push('period');
    else if(r.period==='night'&&q.budget.period!=='night')conflicts.push('period');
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
  const entry={row:comparison?{...verifiedRow,...comparison}:verifiedRow,reasons:conflicts.length?conflicts:missing};
  if(conflicts.length)result.rejected.push(entry);
  else if(missing.length)result.uncertain.push(entry);
  else result.matched.push(comparison?{...verifiedRow,...comparison}:verifiedRow);
 }
 const byPrice=(a,b)=>{
  const x=a.row||a,y=b.row||b;
  return (x.currency||'').localeCompare(y.currency||'')||String(x.period||'').localeCompare(String(y.period||''))||(x.price==null?1:0)-(y.price==null?1:0)||(x.price??Infinity)-(y.price??Infinity);
 };
 result.matched.sort(byPrice);result.uncertain.sort(byPrice);result.rejected.sort(byPrice);
 result.matched=result.matched.slice(0,40);result.uncertain=result.uncertain.slice(0,20);result.rejected=result.rejected.slice(0,20);
 return result;
}
export function propertyRows(message,sources,options={}){return propertyAssessment(message,sources,options).matched}

const PROPERTY_TEXT={
 ro:{property:'Proprietate',price:'Preț',source:'Sursă',reason:'De ce nu corespunde',
  confirm:'de confirmat',month:'lună',week:'săptămână',night:'noapte',total:'total',per:'/',rooms:n=>n===1?'1 dormitor':`${n} dormitoare`,roomCount:n=>n===1?'1 cameră':`${n} camere`,baths:n=>n===1?'1 baie':`${n} băi`,
  type:{flat:'apartament',house:'casă',land:'teren',commercial:'spațiu comercial',room:'cameră','':'imobil'},
  missing:{mode:'tipul tranzacției',kind:'tipul locuinței',country:'țara',location:'zona',bedrooms:'numărul de camere',bathrooms:'băile',currency:'moneda',price:'prețul',period:'perioada prețului',area:'suprafața'},
  confirmTitle:'De confirmat — anunțuri reale, cu un detaliu care lipsește din pagină',
  rejectTitle:'Nu corespund cerinței — le arăt ca să nu ascund ce există',
  noOffers:'prețul nu apare în pagină'},
 en:{property:'Property',price:'Price',source:'Source',reason:'Why it differs',
  confirm:'to confirm',month:'month',week:'week',night:'night',total:'total',per:'/',rooms:n=>n===1?'1 bedroom':`${n} bedrooms`,roomCount:n=>n===1?'1 room':`${n} rooms`,baths:n=>n===1?'1 bathroom':`${n} bathrooms`,
  type:{flat:'flat',house:'house',land:'land',commercial:'commercial unit',room:'room','':'property'},
  missing:{mode:'transaction type',kind:'property type',country:'country',location:'area',bedrooms:'number of rooms',bathrooms:'bathrooms',currency:'currency',price:'price',period:'price period',area:'floor area'},
  confirmTitle:'To confirm — real adverts with one detail missing from the page',
  rejectTitle:'Do not match the request — shown so nothing is hidden',
  noOffers:'price not stated on the page'},
 ca:{property:'Propietat',price:'Preu',source:'Font',reason:'Per què no encaixa',
  confirm:'a confirmar',month:'mes',week:'setmana',night:'nit',total:'total',per:'/',rooms:n=>n===1?'1 habitació':`${n} habitacions`,roomCount:n=>n===1?'1 habitació':`${n} habitacions`,baths:n=>n===1?'1 bany':`${n} banys`,
  type:{flat:'pis',house:'casa',land:'terreny',commercial:'local comercial',room:'habitació','':'immoble'},
  missing:{mode:'tipus de transacció',kind:'tipus d’habitatge',country:'país',location:'zona',bedrooms:'nombre d’habitacions',bathrooms:'banys',currency:'moneda',price:'preu',period:'període del preu',area:'superfície'},
  confirmTitle:'A confirmar — anuncis reals amb una dada absent a la pàgina',
  rejectTitle:'No encaixen amb la petició — els mostro per no amagar res',
  noOffers:'el preu no apareix a la pàgina'}
};
function propertyText(lang){return PROPERTY_TEXT[lang]||PROPERTY_TEXT.en}
function groupDigits(value,lang){
 const text=String(Math.round(Number(value)));
 const sep=lang==='en'?',':'.';
 return text.replace(/\B(?=(\d{3})+(?!\d))/g,sep);
}
function moneyCell(row,lang,pending){
 const t=propertyText(lang);
 if(row?.price==null||!Number.isFinite(Number(row.price))){
  return (pending||[]).includes('price')||!row?.price?t.confirm:`${t.confirm} (${row?.currency||''})`.trim();
 }
 const period=row.period==='month'?t.month:row.period==='week'?t.week:row.period==='night'?t.night:row.period==='total'?t.total:'';
 return `${row.currency||''} ${groupDigits(row.price,lang)}${period?t.per+period:''}`.trim();
}
function propertyNameCell(row,lang){
 const t=propertyText(lang);
 const parts=[t.type[row.kind]||t.type['']];
 if(Number.isInteger(row.rooms))parts.push(t.roomCount(row.rooms));
 if(row.bedrooms!=null)parts.push(t.rooms(row.bedrooms));
 if(row.bathrooms!=null)parts.push(t.baths(row.bathrooms));
 if(row.area!=null)parts.push(`${groupDigits(row.area,lang)} m²`);
 const place=clean(row.locality)||clean(row.address);
 if(place)parts.push(place);
 // No address on the page: its own headline still identifies the advert, so the
 // row is never reduced to "imobil" with no place at all.
 else if(clean(row.title))return clean(row.title).slice(0,90);
 return parts.filter(Boolean).join(' · ');
}
function propertyLinkCell(url){
 try{const safe=safePropertyHref(url);if(!safe)return '—';
  const parsed=new URL(safe),href=parsed.href.replace(/\(/g,'%28').replace(/\)/g,'%29').replace(/\|/g,'%7C');
  return '['+parsed.hostname.replace(/^www\./,'')+']('+href+')'}catch{return '—'}
}
function propertyTable(rows,lang,{reasons=false}={}){
 const t=propertyText(lang);
 const line=a=>'| '+a.map(x=>String(x??'').replace(/[|\r\n]/g,' ').trim()||'—').join(' | ')+' |';
 const headers=reasons?[t.property,t.price,t.reason,t.source]:[t.property,t.price,t.source];
 const body=rows.map(entry=>{
  const row=entry.row||entry,pending=entry.reasons||[];
  const reasonText=reasons?pending.map(field=>t.missing[field]||field).join(', '):'';
  const cells=[propertyNameCell(row,lang),moneyCell(row,lang,pending),...(reasons?[reasonText||t.confirm]:[]),propertyLinkCell(row.url)];
  return line(cells);
 });
 return [line(headers),line(headers.map(()=> '---')),...body].join('\n');
}
// The single results renderer used by the Worker: it always shows the real
// adverts that were read, states what still needs confirming, and lists what
// contradicts the request instead of deleting it.
export function propertyAnswer({message,assessment,links=[],lang='ro',readStats={},discoverySections=[]}={}){
 const t=propertyText(lang),a=assessment||{matched:[],uncertain:[],rejected:[],unverified:[]};
 const matched=a.matched||[],uncertain=a.uncertain||[],rejected=a.rejected||[];
 const total=matched.length+uncertain.length+rejected.length;
 if(!total&&!links.length&&!discoverySections.filter(Boolean).length)return '';
 const pages=Number(readStats.pagesRead||0),found=Number(readStats.pagesFound||0);
 const headline=lang==='ro'
  ?`**Anunțuri găsite** — ${matched.length} confirmate, ${uncertain.length} de confirmat, ${rejected.length} care nu corespund.${pages?` Am citit ${pages} pagini${found>pages?` din ${found} găsite`:''}.`:(found?` Din ${found} pagini găsite, niciuna nu a putut fi citită automat.`:'')}`
  :lang==='ca'
  ?`**Anuncis trobats** — ${matched.length} confirmats, ${uncertain.length} a confirmar, ${rejected.length} que no encaixen.${pages?` He llegit ${pages} pàgines${found>pages?` de ${found} trobades`:''}.`:(found?` De ${found} pàgines trobades, cap s’ha pogut llegir automàticament.`:'')}`
  :`**Adverts found** — ${matched.length} confirmed, ${uncertain.length} to confirm, ${rejected.length} that do not match.${pages?` I read ${pages} pages${found>pages?` of ${found} found`:''}.`:(found?` Of ${found} pages found, none could be read automatically.`:'')}`;
 const sections=[headline];
 if(matched.length)sections.push('',propertyTable(matched,lang));
 if(uncertain.length)sections.push('',`**${t.confirmTitle}**`,'',propertyTable(uncertain,lang,{reasons:false}),
  '',...(lang==='ro'?['Lipsește din pagină: '+[...new Set(uncertain.flatMap(x=>x.reasons))].map(f=>t.missing[f]||f).join(', ')+'.']:
   lang==='ca'?['Falta a la pàgina: '+[...new Set(uncertain.flatMap(x=>x.reasons))].map(f=>t.missing[f]||f).join(', ')+'.']:
   ['Missing from the page: '+[...new Set(uncertain.flatMap(x=>x.reasons))].map(f=>t.missing[f]||f).join(', ')+'.']));
 if(rejected.length)sections.push('',`**${t.rejectTitle}**`,'',propertyTable(rejected,lang,{reasons:true}));
 for(const section of discoverySections){if(section)sections.push('',section)}
 const footer=lang==='ro'
  ?`Disponibilitatea se confirmă la agent: paginile pot fi actualizate sau anunțul poate fi retras, iar lista nu acoperă toată piața.${readStats.blocked?' Unele portaluri au refuzat citirea automată (robots.txt/limită de acces), de aceea lipsesc.':''}`
  :lang==='ca'
  ?`La disponibilitat es confirma amb l’agent: les pàgines poden canviar i la llista no cobreix tot el mercat.${readStats.blocked?' Alguns portals han refusat la lectura automàtica (robots.txt/límit d’accés).':''}`
  :`Confirm availability with the agent: pages change, adverts get withdrawn, and this list is not the whole market.${readStats.blocked?' Some portals refused automated reading (robots.txt/rate limit), which is why they are absent.':''}`;
 sections.push('',footer);
 return sections.join('\n').replace(/\n{3,}/g,'\n\n');
}
export function propertyReply(rows,lang='ro',request=null){
 const ro=lang==='ro',ca=lang==='ca';
 const q=request?propertyRequest(request):null;
 // An empty table still names what was searched, but the Worker prefers
 // propertyAnswer(), which never reaches this branch when real adverts exist.
 if(!rows.length){
  const title=ro?'Niciun anunț nu a putut fi confirmat pe toate criteriile în paginile citite. Nu înseamnă că nu există oferte.':ca?'Cap anunci no s’ha pogut confirmar. Això no vol dir que no n’hi hagi.':'No advert could be confirmed on every criterion. This does not mean no offers exist.';
  if(!q)return title;
  const line=a=>'| '+a.map(x=>String(x??'').replace(/[|\r\n]/g,' ').trim()||'—').join(' | ')+' |';
  const rooms=q.rooms!=null?String(q.rooms)+(q.minimum?'+':''):q.bedroomsMin!=null?`${q.bedroomsMin}–${q.bedroomsMax}`:q.bedroomsMax!=null?'≤ '+q.bedroomsMax:q.bedrooms!=null?String(q.bedrooms)+(q.minimum?'+':''):'—';
  return [title,'',line(ro?['Criteriu','Căutare aplicată']:['Filter','Applied search']),line(['---','---']),
   line([ro?'Operațiune':'Transaction',q.mode==='rent'?(ro?'Închiriere':'Rent'):q.mode==='sale'?(ro?'Vânzare':'Sale'):(ro?'Nespecificată':'Not specified')]),
   line([ro?'Tip':'Type',propertyText(lang).type[q.kind]||'—']),
   line([ro?'Zonă':'Area',q.location]),line([ro?'Camere / dormitoare':'Rooms / bedrooms',rooms]),
   '',ro?'Disponibilitatea nu este confirmată fără verificarea paginii individuale și confirmarea agentului.':'Availability is not confirmed without checking the individual advert and confirmation from the agent.'].join('\n');
 }
 const intro=ro?'Anunțuri individuale citite în paginile accesibile. Disponibilitatea finală se confirmă la agent; lista nu acoperă întreaga piață.'
  :ca?'Anuncis individuals llegits a les pàgines accessibles; confirma la disponibilitat amb l’agent.'
  :'Individual adverts read on accessible pages. Confirm current availability with the agent; this is not the entire market.';
 let note='';
 if(q?.mode==='rent'&&q.budget?.periodInferred)note=ro?' Bugetul fără perioadă a fost tratat ca lunar.':' A budget without a period was interpreted as monthly.';
 if(rows.some(r=>r.comparisonPeriod))note+=ro?' Pentru buget, săptămânal/lunar a fost comparat ca echivalent mediu anual (52 de săptămâni / 12 luni), nu ca patru săptămâni pe lună.':' Weekly/monthly budget comparisons use the annual-average equivalent (52 weeks / 12 months), not four weeks per month.';
 return [intro+note,'',propertyTable(rows,lang)].join('\n');
}

// Structured companion for the mobile results reader. It is built from the
// exact same assessment as the complete answer, carries per-row status/reasons,
// and contains only fetched individual-page rows with a safe HTTPS source URL.
export function propertyStructuredList(assessment,lang='ro'){
 const a=assessment||{matched:[],uncertain:[],rejected:[]},t=propertyText(lang);
 const statusLabels={
  ro:{matched:'Potrivire confirmată pe pagina anunțului',uncertain:'De confirmat — nu este potrivire confirmată',rejected:'Nu corespunde cerinței'},
  en:{matched:'Confirmed on the advert page',uncertain:'To confirm — not a confirmed match',rejected:'Does not match the request'},
  ca:{matched:'Coincidència confirmada a la pàgina de l’anunci',uncertain:'A confirmar — no és una coincidència confirmada',rejected:'No coincideix amb la petició'}
 }[lang]||{matched:'Confirmed on the advert page',uncertain:'To confirm — not a confirmed match',rejected:'Does not match the request'};
 const makeRows=(entries,status)=>(entries||[]).map(entry=>{
  const row=entry.row||entry,url=safePropertyHref(row.url);
  if(!url||classifyPropertyUrl(url)==='hub')return null;
  const reasons=Array.isArray(entry.reasons)?entry.reasons:[];
  const details=[];
  if(row.kind)details.push(t.type[row.kind]||t.type['']);
  if(Number.isInteger(row.rooms))details.push(t.roomCount(row.rooms));
  if(Number.isInteger(row.bedrooms))details.push(t.rooms(row.bedrooms));
  if(Number.isInteger(row.bathrooms))details.push(t.baths(row.bathrooms));
  if(Number.isFinite(Number(row.area))&&Number(row.area)>0)details.push(`${groupDigits(row.area,lang)} m²`);
  const locality=clean(row.locality)||clean(row.address);
  if(locality)details.push(locality);
  const reasonText=reasons.map(field=>t.missing[field]||field).join(', ');
  return {status,status_label:statusLabels[status],title:clean(row.title)||propertyNameCell(row,lang),details_text:details.join(' · '),
   price_text:moneyCell(row,lang,reasons),reason_text:reasonText,reasons,
   price:row.price==null||row.price===''?null:Number.isFinite(Number(row.price))?Number(row.price):null,currency:clean(row.currency).toUpperCase(),period:clean(row.period),
   rooms:Number.isInteger(row.rooms)?row.rooms:null,bedrooms:Number.isInteger(row.bedrooms)?row.bedrooms:null,url};
 }).filter(Boolean);
 const rows=[...makeRows(a.matched,'matched'),...makeRows(a.uncertain,'uncertain'),...makeRows(a.rejected,'rejected')];
 return {type:'property',rows,result_count:rows.length,counts:{matched:(a.matched||[]).length,uncertain:(a.uncertain||[]).length,rejected:(a.rejected||[]).length}};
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
// USER REPORT 2026-12-11: keep useful property discovery pages, but never turn
// arbitrary script/iframe fragments into links or offers. The page list is a
// lead list only; a property row still requires a fetched individual advert.
const PROPERTY_LINK_DENY=/(?:^|\.)(?:wikipedia\.org|facebook\.com|instagram\.com|youtube\.com|youtu\.be|twitter\.com|x\.com|reddit\.com|tiktok\.com|pinterest\.[a-z.]+|linkedin\.com|threads\.net)$/i;
const PROPERTY_LINK_NOISE=/(?:goog_report_conversion|googleadservices|google-analytics|googlesyndication|doubleclick|about:blank|javascript:|tel:|dataLayer|gtag\s*\(|(?:^|\/)iframe(?:\/|$))/i;
const PROPERTY_PAGE_TERMS=/\b(?:flat|flats|apartment|apartments|garsonier\w*|house|houses|home|homes|property|properties|lettings?|estate agents?|real estate|imobili\w*|anunt\w*|maison|wohnung|apartament\w*|apartamento|piso|vivienda|chirie|inchiriere|inchiriat|vanzare|vandere|teren\w*|casa|case|spatii comerciale|immobilien)\b/;
const PROPERTY_DETAIL_CONTEXT=/\b(?:property|properties|flat|apartment|bed(?:room)?s?|room|house|homes?|rent|rental|letting|sale|selling|for sale|to let|to rent|inchiriat|inchiriere|vanzare|apartament|locuinta|imobil|garsoniera|maison|wohnung|immobilien|\d{2,}\s*(?:£|€|gbp|eur|ron|lei))\b/;
function safePropertyHref(raw,base){
 try{
  const u=base?new URL(String(raw||''),base):new URL(String(raw||''));
  if(u.protocol!=='https:'||u.username||u.password)return '';
  u.hash='';
  for(const name of [...u.searchParams.keys()])if(/^utm_/i.test(name)||/^(?:fbclid|gclid|dclid|mc_cid|mc_eid)$/i.test(name))u.searchParams.delete(name);
  return u.href;
 }catch{return ''}
}
function cleanPropertyContext(value){
 return clean(String(value||'')
  .replace(/<!--[^]*?-->/g,' ')
  .replace(/<(script|style|noscript|iframe|template|svg)\b[^]*?<\/\1\s*>/gi,' ')
  .replace(/<[^>]*>/g,' ')
  .replace(/&nbsp;|&#160;/gi,' ').replace(/&pound;|&#163;/gi,'£').replace(/&euro;|&#8364;/gi,'€')
  .replace(/&amp;/gi,'&').replace(/&quot;/gi,'"').replace(/&#39;|&apos;/gi,"'")
  .replace(/\bgoog_report_conversion\b(?:\s*\([^)]*\))?/gi,' ')
  .replace(/\btel\s*:\s*[^\s"'<>)]*/gi,' ')
  .replace(/\b(?:gtag|dataLayer)\s*\([^)]*\)/gi,' ')
  .replace(/\biframe\b/gi,' ').replace(/[\u200b-\u200f]/g,' ')
  .replace(/\s+/g,' ').trim());
}
function propertyHtmlForLinks(rawHtml){
 return String(rawHtml||'').slice(0,350000)
  .replace(/<!--[^]*?-->/g,' ')
  .replace(/<(script|style|noscript|iframe|template|svg)\b[^]*?<\/\1\s*>/gi,' ');
}
function noisyPropertyUrl(url){
 let value='';try{value=decodeURIComponent(url.pathname+' '+url.search)}catch{value=url.pathname+' '+url.search}
 return PROPERTY_LINK_NOISE.test(url.hostname+' '+value);
}
function genericPropertyHub(url){
 const path=url.pathname.replace(/\/+$/,'').toLowerCase();
 return !path||/(?:^|\/)(?:find-agents?|estate-agents?|letting-agents?|agents?|branches?|offices?|about(?:-us)?|contact(?:-us)?|valuation|landlords?|tenants?|blog|news|guides?|area-guide|house-prices|market-trends|search|results|saved|login|register)(?:\/|$)/i.test(path);
}
function pageMentionsProperty(text){return PROPERTY_PAGE_TERMS.test(fold(text));}
export function propertyDiscoveryLinks(message,sources,{limit=8,perHost=2}={}){
 const q=propertyRequest(message);if(!q)return [];
 const out=[],seen=new Set(),hostCount=new Map();
 for(const source of sources||[]){
  const href=safePropertyHref(source?.url);if(!href)continue;
  const u=new URL(href),host=u.hostname.toLowerCase().replace(/^www\./,'');
  if(PROPERTY_LINK_DENY.test(host)||noisyPropertyUrl(u))continue;
  if(['fetch_failed','irrelevant','parent_anchor_lead'].includes(source.pageFetchStatus))continue;
  if(source.pageFetchStatus==='not_fetched'&&source.pageHttpStatus>=400)continue;
  if(Number.isFinite(source.pageHttpStatus)&&source.pageHttpStatus>=400)continue;
  const kind=classifyPropertyUrl(href);
  if(kind==='hub'&&genericPropertyHub(u))continue;
  const snippets=Array.isArray(source.snippets)?source.snippets.map(cleanPropertyContext).filter(Boolean):[];
  const title=cleanPropertyContext(source.title)||snippets.find(Boolean)||host;
  const path=cleanPropertyContext(decodeURIComponentSafe(u.pathname.replace(/[/._-]+/g,' ')));
  const text=fold([title,path,...snippets].filter(Boolean).join(' '));
  if(!pageMentionsProperty(text))continue;
  const areaMatch=Boolean(q.location&&(' '+placeTokens(text)+' ').includes(' '+placeTokens(q.location)+' '));
  const rentSignal=/\b(?:to rent|for rent|to let|for let|rental|rent|de inchiriat|inchiriere|chirie|pcm|per month|mieten|location|alquiler|affitto|huren)\b/.test(text);
  const saleSignal=/\b(?:for sale|to buy|asking price|offers over|de vanzare|vanzare|kaufen|verkauf|vente|vendre|venta|vendita|kopen)\b/.test(text);
  const modeMatch=q.mode==='any'?(rentSignal!==saleSignal):q.mode==='rent'?(rentSignal&&!saleSignal):(saleSignal&&!rentSignal);
  if(q.location&&!areaMatch)continue;
  if(q.mode==='rent'&&saleSignal&&!rentSignal)continue;
  if(q.mode==='sale'&&rentSignal&&!saleSignal)continue;
  const key=u.origin+u.pathname.replace(/\/$/,'');
  if(seen.has(key)||(hostCount.get(host)||0)>=perHost)continue;
  hostCount.set(host,(hostCount.get(host)||0)+1);seen.add(key);
  out.push({title:title.slice(0,220)||host,url:href,host,kind,relevance:(areaMatch?2:0)+(modeMatch?1:0)});
  if(out.length>=limit*4)break;
 }
 const rank=l=>l.kind==='detail'?0:l.kind==='unknown'?1:2;
 return out.sort((a,b)=>rank(a)-rank(b)||b.relevance-a.relevance).slice(0,limit);
}
function decodeURIComponentSafe(value){try{return decodeURIComponent(String(value||''))}catch{return String(value||'')}}
export function propertyDiscoveryReply(links,lang='ro'){
 const list=(Array.isArray(links)?links:[]).map(l=>({title:cleanPropertyContext(l?.title)||String(l?.host||''),url:safePropertyHref(l?.url)})).filter(l=>l.url);
 if(!list.length)return '';
 const ro=lang==='ro',ca=lang==='ca';
 const title=ro?'**Pagini găsite — linkuri candidate, neconfirmate** (deschide fiecare pagină pentru a verifica dacă este un anunț, prețul și disponibilitatea):'
  :ca?'**Pàgines trobades — enllaços candidats, no verificats** (obre cada pàgina per comprovar si és un anunci, el preu i la disponibilitat):'
  :'**Pages found — unverified links** (open each page to check whether it is an advert, its price and availability):';
 const note=ro?'Citesc automat doar paginile pentru care am permisiune de acces; restul rămân linkuri pe care le deschizi tu.'
  :ca?'Només llegeixo automàticament les pàgines per a les quals tinc permís; la resta són enllaços que obreix tu.'
  :'I read automatically only the pages for which I have permission; the rest remain links for you to open.';
 return '\n\n'+title+'\n\n'+list.map(l=>'- ['+String(l.title||l.url).replace(/[\[\]\r\n]/g,' ').replace(/\s+/g,' ').trim()+']('+l.url.replace(/\(/g,'%28').replace(/\)/g,'%29').replace(/\|/g,'%7C')+')').join('\n')+'\n\n'+note;
}
export function extractPropertyDetailLinksFromHtml(rawHtml,sourceUrl){
 let base;try{base=new URL(String(sourceUrl||''));if(base.protocol!=='https:'||base.username||base.password)return []}catch{return []}
 const html=propertyHtmlForLinks(rawHtml),found=new Map(),baseHref=safePropertyHref(base.href);
 for(const m of html.matchAll(/<a\b[^>]*\bhref\s*=\s*["']([^"']+)["'][^>]*>([\s\S]*?)<\/a\s*>/gi)){
  const href=safePropertyHref(m[1].replace(/&amp;/g,'&'),base);if(!href)continue;
  const u=new URL(href);
  if(u.origin!==base.origin||noisyPropertyUrl(u)||href===baseHref||classifyPropertyUrl(href)!=='detail'||found.has(href))continue;
  const anchorText=cleanPropertyContext(m[2]);
  const after=m.index+m[0].length;
  const nextAnchor=html.slice(after,Math.min(html.length,after+1600)).search(/<a\b[^>]*\bhref\s*=\s*["'][^#][^"']*["']/i);
  const windowEnd=nextAnchor>=0?after+nextAnchor:Math.min(html.length,after+520);
  const around=cleanPropertyContext(html.slice(Math.max(0,m.index-180),windowEnd));
  const context=fold(anchorText+' '+around);
  if(PROPERTY_LINK_NOISE.test(context)||!PROPERTY_DETAIL_CONTEXT.test(context))continue;
  if(/\b(?:sold\s+stc|let\s+agreed|under\s+offer|withdrawn|let\s+agreed)\b/i.test(context))continue;
  const meaningfulAnchor=anchorText.length>=8&&!/^(?:view|see|more|details?|read|open|click|photo|map|floorplan|brochure)\b/i.test(anchorText);
  const title=cleanPropertyContext(meaningfulAnchor?anchorText:around)||decodeURIComponentSafe(u.pathname.split('/').filter(Boolean).at(-1).replace(/[-_]/g,' '));
  const snippet=cleanPropertyContext(around||anchorText);
  found.set(href,{url:href,title:title.slice(0,220),snippets:snippet?[snippet.slice(0,420)]:[]});
  if(found.size>=18)break;
 }
 return [...found.values()];
}
function propertySnippetForLinks(value){
 return String(value||'').slice(0,20000)
  .replace(/<!--[^]*?-->/g,' ')
  .replace(/<(script|style|noscript|iframe|template|svg)\b[^]*?<\/\1\s*>/gi,' ')
  .replace(/\bgoog_report_conversion\b(?:\s*\([^)]*\))?/gi,' ')
  .replace(/\btel\s*:\s*[^\s"'<>)]*/gi,' ')
  .replace(/\b(?:gtag|dataLayer)\s*\([^)]*\)/gi,' ');
}
function propertySnippetTitle(text,match,index,fallback=''){
 const before=String(text||'').slice(Math.max(0,index-280),index);
 const markdown=before.match(/\[([^\]]{1,220})\]\(\s*$/);
 if(markdown){const label=cleanPropertyContext(markdown[1]);if(label)return label}
 const after=String(text||'').slice(index+String(match||'').length,index+String(match||'').length+260);
 const right=cleanPropertyContext(after.replace(/^[\s:–—,;|]*(?:(?:and|or|also|featured)\b[:\s,-]*)?/i,'').split(/\s+(?:and|or|similar|related)\s+/i)[0]).replace(/https?:\/\/[^\s]+/gi,'').trim();
 if(right.length>=8&&PROPERTY_DETAIL_CONTEXT.test(fold(right)))return right.slice(0,220);
 const fallbackText=cleanPropertyContext(fallback).replace(/https?:\/\/[^\s]+/gi,'').trim();
 if(fallbackText.length>=8)return fallbackText.slice(0,220);
 const left=cleanPropertyContext(before.replace(/https?:\/\/[^\s]+/gi,'').replace(/\[[^\]]*\]\s*\(/g,' ')).trim();
 return left.slice(-220)||'Individual property advert';
}
export function extractPropertyDetailLinksFromSources(sources){
 const found=new Map();
 const cleanHost=value=>String(value||'').toLowerCase().replace(/^www\./,'');
 for(const s of sources||[]){
  let base;try{base=new URL(String(s?.url||''));if(base.protocol!=='https:'||base.username||base.password)continue}catch{continue}
  const chunks=[...(Array.isArray(s?.snippets)?s.snippets:[]),s?.pageText||'',s?.pageEvidence||''].filter(Boolean);
  for(const chunk of chunks){
   const str=propertySnippetForLinks(chunk);
   // 1. Absolute HTTPS detail links in provider text. Keep them on the same
   // portal as their parent; unrelated outbound tracking URLs are not leads.
   for(const m of str.matchAll(/https:\/\/[a-z0-9.-]+\.[a-z]{2,}(?::\d+)?\/[^\s)"'<>]+/gi)){
    const href=safePropertyHref(m[0].replace(/[.,;!?]+$/,''));if(!href)continue;
    const u=new URL(href);
    if(cleanHost(u.hostname)!==cleanHost(base.hostname)||noisyPropertyUrl(u)||classifyPropertyUrl(href)!=='detail'||found.has(href))continue;
    const around=cleanPropertyContext(str.slice(Math.max(0,m.index-220),m.index+m[0].length+300));
    const context=fold(cleanPropertyContext(s?.title)+' '+around.replace(m[0],' '));
    if(PROPERTY_LINK_NOISE.test(context)||!PROPERTY_DETAIL_CONTEXT.test(context))continue;
    if(/\b(?:sold\s+stc|let\s+agreed|under\s+offer|withdrawn)\b/i.test(context))continue;
    const title=propertySnippetTitle(str,m[0],m.index,s?.title||href);
    found.set(href,{url:href,title:title.slice(0,220),snippets:[title.slice(0,420)].filter(Boolean),providers:Array.isArray(s?.providers)?s.providers:[]});
    if(found.size>=18)return [...found.values()];
   }
   // 2. Relative portal detail paths in snippets (e.g. /properties/154000111).
   for(const m of str.matchAll(/(?:^|[\s("'])(\/(?:properties|to-rent\/details|for-sale\/details|details|property-to-rent|property|listing)\/[a-z0-9/_-]*\d{5,}[a-z0-9/_.-]*)/gi)){
    const href=safePropertyHref(m[1],base.origin);if(!href)continue;
    const u=new URL(href);
    if(noisyPropertyUrl(u)||classifyPropertyUrl(href)!=='detail'||found.has(href))continue;
    const around=cleanPropertyContext(str.slice(Math.max(0,m.index-220),m.index+m[0].length+300));
    const context=fold(cleanPropertyContext(s?.title)+' '+around.replace(m[1],' '));
    if(PROPERTY_LINK_NOISE.test(context)||!PROPERTY_DETAIL_CONTEXT.test(context))continue;
    if(/\b(?:sold\s+stc|let\s+agreed|under\s+offer|withdrawn)\b/i.test(context))continue;
    const title=propertySnippetTitle(str,m[0],m.index,s?.title||href);
    found.set(href,{url:href,title:title.slice(0,220),snippets:[title.slice(0,420)].filter(Boolean),providers:Array.isArray(s?.providers)?s.providers:[]});
    if(found.size>=18)return [...found.values()];
   }
  }
 }
 return [...found.values()];
}
// A robots Allow is not a content licence. Only explicitly reviewed hostnames
// configured by the operator may be read; known restricted hosts stay blocked.

export function propertyCandidateReply(candidates,lang='ro'){
 // Formerly this hid every advert whose page did not state the requested type
 // or transaction. Those adverts are real: they are listed with the exact fact
 // that must be confirmed, and only a contradiction removes an advert.
 const allowed=new Set(['bedrooms','bathrooms','price','currency','period','kind','mode','location','area','country']);
 const rows=(candidates||[]).filter(c=>c.reasons?.length&&c.reasons.every(r=>allowed.has(r))).slice(0,12);
 if(!rows.length)return '';
 const ro=lang==='ro';
 const title=ro?'Anunțuri citite — criterii de confirmat, NU potriviri confirmate:'
  :lang==='ca'?'Anuncis llegits — criteris a confirmar, NO són coincidències confirmades:'
  :'Read adverts — criteria still to confirm, NOT confirmed matches:';
 return '\n\n'+title+'\n\n'+propertyTable(rows,lang,{reasons:true});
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
