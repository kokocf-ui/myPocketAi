// Autogari.RO coach discovery — the national aggregator of the private
// Romanian coach/minibus carriers (Olteanu Travel, Dacos, Fien, C&I, …).
// The generic operator search depends on paid search providers (Exa/Brave),
// which repeatedly leaves mixed journeys without ANY coach variant. This
// module fetches the public Autogari.RO route page for the city pair and
// presents the REAL listed departures (operator, departure, arrival, price).
// Nothing is invented: a page that cannot be parsed yields an honest
// deep-link card back to the aggregator route page, never fabricated times.
import {transportTicketUrl} from './transport_ticket_links.mjs';

const PAGE_BASE='https://www.autogari.ro/Transport/';
const fold=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'');

// Autogari.RO route slugs concatenate the city words in PascalCase without
// separators: Oradea, Bucuresti, ClujNapoca, TarguMures, RamnicuValcea.
export function autogariCitySlug(city){
 const words=fold(city).toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
 if(!words.length)return '';
 return words.map(w=>w[0].toUpperCase()+w.slice(1)).join('');
}

const BUCHAREST_DAY_FMT=new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Bucharest',year:'numeric',month:'2-digit',day:'2-digit'});
function bucharestToday(){
 try{return BUCHAREST_DAY_FMT.format(new Date());}catch{return null;}
}
// Romania alternates UTC+2 (winter) and UTC+3 (DST); resolve the exact offset
// for the requested day instead of guessing a fixed one.
function bucharestOffsetMs(utcMs){
 try{
  const part=new Intl.DateTimeFormat('en-US',{timeZone:'Europe/Bucharest',timeZoneName:'longOffset'})
   .formatToParts(new Date(utcMs)).find(p=>p.type==='timeZoneName')?.value||'';
  const m=/GMT([+-])(\d{2})(?::(\d{2}))?/.exec(part);
  if(m)return (m[1]==='-'?-1:1)*(Number(m[2])*60+Number(m[3]||0))*60000;
 }catch{}
 return 2*3600000;
}
export function autogariDayOffset(dateIso){
 const today=bucharestToday();
 if(!today)return 0;
 if(!/^\d{4}-\d{2}-\d{2}$/.test(String(dateIso||'')))return 0;
 const diff=Math.round((Date.parse(dateIso+'T12:00:00Z')-Date.parse(today+'T12:00:00Z'))/86400000);
 if(!Number.isFinite(diff)||diff<0)return 0;
 return Math.min(60,diff);
}
export function autogariRouteUrl(originCity,destinationCity,dateIso=null){
 const from=autogariCitySlug(originCity),to=autogariCitySlug(destinationCity);
 if(!from||!to)return null;
 const offset=autogariDayOffset(dateIso);
 return PAGE_BASE+encodeURIComponent(from)+'-'+encodeURIComponent(to)+(offset?'?zi=+'+offset:'');
}

// The departures section starts at the last "Cursele" heading; everything
// before it (fares overview, day calendar, stations) must not yield rows.
function departuresSlice(html){
 const idx=html.lastIndexOf('Cursele');
 return idx>=0?html.slice(idx):html;
}
// Full anchor elements only: an operator link may carry its name in the
// title attribute (company page links) or as inner text (departure rows).
const ANCHOR_RX=/<a\b[^>]*>[\s\S]*?<\/a>/gi;
const TIME_RX=/\b([01]?\d|2[0-3]):([0-5]\d)\b/g;
function attrValue(tag,name){
 const m=new RegExp(name+'="([^"]*)"','i').exec(tag);
 return m?m[1].replace(/&amp;/g,'&').trim():'';
}
function operatorNameFromTag(tag){
 const title=attrValue(tag,'title');
 const titled=/vezi detaliile companiei\s+(.{2,80})/i.exec(title);
 if(titled)return titled[1].trim();
 const alt=attrValue(tag,'alt');
 if(alt&&alt.length>=3)return alt.slice(0,80).trim();
 const inner=/<a\b[^>]*>([\s\S]*?)<\/a>/i.exec(tag);
 const text=inner?inner[1].replace(/<[^>]*>/g,' ').replace(/\s+/g,' ').trim():'';
 if(text&&text.length>=3&&!/^\d{1,2}:\d{2}$/.test(text))return text.slice(0,80);
 return '';
}
// One departure row: an operator link followed (in document order) by the
// departure clock, the arrival clock and an optional "Nlei" fare token.
export function parseAutogariDepartures(html,limit=6){
 const slice=departuresSlice(String(html||''));
 const anchors=[...slice.matchAll(ANCHOR_RX)];
 const rows=[];
 for(const anchor of anchors){
  const name=operatorNameFromTag(anchor[0]);
  if(!name)continue;
  const windowStart=anchor.index+anchor[0].length;
  const nextAnchor=slice.indexOf('<a ',windowStart);
  const windowEnd=nextAnchor>=0?nextAnchor:Math.min(slice.length,windowStart+1500);
  const window=slice.slice(windowStart,windowEnd);
  const times=[];
  for(const t of window.matchAll(TIME_RX)){
   times.push({hh:Number(t[1]),mm:Number(t[2]),index:t.index});
   if(times.length>=2)break;
  }
  if(times.length<2)continue;
  const after=window.slice(times[1].index+5,times[1].index+320);
  const price=/(\d{2,5}(?:[.,]\d+)?)\s*lei/i.exec(after);
  rows.push({operator:name.slice(0,100),departure:times[0],arrival:times[1],
   price:price?Number(price[1].replace(',','.')):null,
   anchorKey:name+'|'+windowStart});
 }
 // Collapse duplicated operator logos of the same departure (logo anchor and
 // text anchor describing one course in adjacent markup).
 const unique=[];
 for(const row of rows){
  if(unique.some(r=>r.operator===row.operator&&Math.abs(r.departure.hh*60+r.departure.mm-(row.departure.hh*60+row.departure.mm))<=1))continue;
  unique.push(row);
 }
 return unique.slice(0,Math.max(1,limit));
}

function legIso(dateIso,hh,mm){
 const base=Date.parse(dateIso+'T'+String(hh).padStart(2,'0')+':'+String(mm).padStart(2,'0')+':00Z');
 if(!Number.isFinite(base))return null;
 return new Date(base-bucharestOffsetMs(base+12*3600000)).toISOString();
}

// Real coach journeys in the same normalized shape as Bilo trips, so they flow
// through the existing grouping, enrichment, ranking and rendering untouched.
export function autogariJourneysFromRows(rows,{originCity,destinationCity,dateIso,pageUrl,limit=6}){
 const journeys=[];
 for(const row of rows){
  const departureTime=legIso(dateIso,row.departure.hh,row.departure.mm);
  if(!departureTime)continue;
  let arrivalDate=dateIso;
  if(row.arrival.hh<row.departure.hh||(row.arrival.hh===row.departure.hh&&row.arrival.mm<row.departure.mm)){
   const next=new Date(Date.parse(dateIso+'T12:00:00Z')+86400000).toISOString().slice(0,10);
   arrivalDate=next;
  }
  const arrivalTime=legIso(arrivalDate,row.arrival.hh,row.arrival.mm);
  if(!arrivalTime)continue;
  const durationMinutes=Math.round((Date.parse(arrivalTime)-Date.parse(departureTime))/60000);
  if(durationMinutes<15||durationMinutes>24*60)continue;
  const operatorUrl=transportTicketUrl('https://'+row.operator.toLowerCase().replace(/[^a-z0-9]+/g,'')+'.autogari.ro/')||transportTicketUrl(pageUrl);
  journeys.push({
   startDateTime:departureTime,arrivalDateTime:arrivalTime,durationMinutes,
   legs:[{mode:'coach',from:originCity,to:destinationCity,
    fromLocality:originCity,toLocality:destinationCity,
    departureTime,arrivalTime,lineNames:[],operator:row.operator,
    bookingUrl:transportTicketUrl(pageUrl),operatorUrl}],
   time_zone:'Europe/Bucharest',
   ...(row.price&&Number.isFinite(row.price)?{fareLocal:{amount:row.price,currency:'RON'}}:{}),
   scheduled:true,real_time:false,source:'Autogari.RO: operator schedule',
   coach_aggregator:true});
  if(journeys.length>=limit)break;
 }
 return journeys;
}

export async function discoverAutogariCoachJourneys(env,{originCity,destinationCity,dateIso=null,departureAtMs=null,limit=6,fetchImpl=fetch,signal=null}={}){
 const from=String(originCity||'').trim(),to=String(destinationCity||'').trim();
 if(!from||!to)return {status:'location_unavailable',journeys:[],pageUrl:null};
 const date=/^\d{4}-\d{2}-\d{2}$/.test(String(dateIso||''))?dateIso:bucharestToday()||new Date().toISOString().slice(0,10);
 const pageUrl=autogariRouteUrl(from,to,date);
 if(!pageUrl)return {status:'location_unavailable',journeys:[],pageUrl:null};
 let html='';
 try{
  const response=await fetchImpl(pageUrl,{headers:{Accept:'text/html,application/xhtml+xml',
   'User-Agent':'PocketAI/1.0 (+https://github.com/kokocf-ui/myPocketAi)'},signal});
  if(!response.ok)return {status:'http_'+response.status,journeys:[],pageUrl};
  html=await response.text();
 }catch(error){
  return {status:error?.name==='TimeoutError'?'timeout':'network_error',journeys:[],pageUrl};
 }
 const rows=parseAutogariDepartures(html,limit+2);
 let journeys=autogariJourneysFromRows(rows,{originCity:from,destinationCity:to,dateIso:date,pageUrl,limit});
 if(departureAtMs&&Number.isFinite(departureAtMs)){
  journeys=journeys.filter(j=>Date.parse(j.startDateTime)>=departureAtMs-120000);
 }
 return {status:journeys.length?'ok':rows.length?'parse_empty':'schedule_parse_unavailable',
  journeys,pageUrl,rows_found:rows.length};
}
