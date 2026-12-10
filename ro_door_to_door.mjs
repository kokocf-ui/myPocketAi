import {inRomaniaApprox,pointDistanceMeters} from './regional_gtfs_registry.mjs';
import {romanianUrbanRegion,planRomanianUrbanViaOracle} from './ro_urban_client.mjs';

const RO_DIACRITICS={
  'ă':'a','â':'a','î':'i','ș':'s','ş':'s','ț':'t','ţ':'t',
  'Ă':'a','Â':'a','Î':'i','Ș':'s','Ş':'s','Ț':'t','Ţ':'t'
};
const fold=value=>{
  const s=String(value||'').replace(/[ăâîșşțţĂÂÎȘŞȚŢ]/g,c=>RO_DIACRITICS[c]||c);
  const ascii=/[^\x00-\x7f]/.test(s)?s.normalize('NFD').replace(/[\u0300-\u036f]/g,''):s;
  return ascii.toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
};

// Foreign-language exonyms used by Bilo/CFR feeds and operator pages for
// Romanian cities ("Bucharest" instead of "București"); fold to the canonical
// Romanian name so geocoding matches never reject the same city.
const RO_CITY_EXONYMS={
  bucharest:'bucuresti',bukarest:'bucuresti',bucarest:'bucuresti',bucureshti:'bucuresti',
  cluj:'cluj napoca'
};
const foldCity=value=>{
  const f=fold(value);
  return RO_CITY_EXONYMS[f]||f;
};

const defaultFetch=(...args)=>globalThis.fetch(...args);

const validPoint=p=>{
  if(!p)return false;
  const lat=Number(p.latitude??p.lat),lon=Number(p.longitude??p.lon);
  return p.latitude!==null&&p.longitude!==null&&(p.lat!==null||p.latitude!==undefined)&&
    Number.isFinite(lat)&&Number.isFinite(lon)&&Math.abs(lat)<=90&&Math.abs(lon)<=180;
};

const toLatLon=p=>validPoint(p)?{
  latitude:Number(p.latitude??p.lat),
  longitude:Number(p.longitude??p.lon),
  ...(p.label?{label:String(p.label)}:{})
}:null;

const GENERIC_STATION_WORDS=new Set([
  'autogara','autogarile','autogari','gara','garile','statia','statie','statii',
  'plecari','sosiri','terminal','terminalul','bus','coach','train','rail','station',
  'railway','halta','hm','hc','gr','grupa','romania','judetul','jud','municipiul',
  'orașul','orasul','centru','principala','central','de','la','din','cel','cea','ale','ai'
]);
// Platform-group tokens on CFR labels: Gr.A / Grupa A / h.m. / hc / Peron 2 / Linia 1.
const CFR_PLATFORM_TOKEN_RX=/^(?:gr(?:upa)?[a-z]?|h[cm]?[a-z]?|peron\d*|perron\d*|linia\d*|platforma\d*)$/;

const stationCache=new Map();
const cityCenterCache=new Map();
const walkRouteCache=new Map();

function withInflight(map,key,fn){
  if(!map)return fn();
  if(map.has(key))return map.get(key);
  const p=Promise.resolve().then(fn).finally(()=>map.delete(key));
  map.set(key,p);
  return p;
}

function isSupraLocal(value){
  const n=fold(value);
  return !n||/\b(?:metropolitan|zona metropolitana|aglomeratie|judet(?:ul)?|county|region)\b/.test(n);
}

function specificCity(props){
  const raw=String(props?.village||props?.town||props?.city||
    (isSupraLocal(props?.municipality)?'':props?.municipality)||'').trim();
  if(raw&&!isSupraLocal(raw))return raw;
  const fromFormatted=String(props?.address_line2||props?.formatted||'')
    .match(/\b\d{5,6}\s+([A-Za-zĂÂÎȘȚăâîșțŞŢşţ][A-Za-zĂÂÎȘȚăâîșțŞŢşţ -]{1,40}?)\s*(?:,|$)/)?.[1]?.trim()||'';
  return !isSupraLocal(fromFormatted)?fromFormatted:'';
}

export function parseBiloStopLabel(rawName,locality='',cityHint=''){
  const raw=String(rawName||'').trim();
  const dotParts=raw.split(/\s*[·•]\s*/).map(s=>s.trim()).filter(Boolean);
  let city=String(locality||'').trim();
  let stop=raw;
  if(dotParts.length>=2){
    if(!city)city=dotParts[0];
    stop=dotParts.slice(1).join(' ');
  }else if(!city&&cityHint){
    city=String(cityHint).trim();
  }
  const parenMatch=stop.match(/^(.+?)\s*\(([^()]{2,50})\)\s*$/);
  if(parenMatch){
    if(!city)city=parenMatch[2].trim();
    else if(fold(parenMatch[2])===fold(city))stop=parenMatch[1].trim();
  }
  const cityFold=fold(city);
  // CFR rail labels carry platform-group suffixes ("București Nord Gr.A",
  // "Gr.A", "h.m.", "Peron 2"). Kept as tokens they poison stop matching —
  // no Geoapify result can contain them, the station never resolves and the
  // journey silently strands at the arrival station with no egress stage.
  // Strip them BEFORE deriving distinctive tokens (the display label keeps
  // the original text).
  const stopTokens=fold(stop).split(' ').filter(Boolean)
   .filter(w=>!CFR_PLATFORM_TOKEN_RX.test(w.replace(/\./g,'')));
  const cityWords=new Set(cityFold.split(' ').filter(Boolean));
  const distinctive=stopTokens.filter(w=>w.length>=2&&!GENERIC_STATION_WORDS.has(w)&&!cityWords.has(w));
  const isBareCity=Boolean(cityFold)&&(fold(stop)===cityFold||
    stopTokens.every(w=>cityWords.has(w)));
  const displayLabel=dotParts.length>=2?raw:(city&&!fold(raw).includes(cityFold)?`${raw}, ${city}`:raw);
  return {raw,city,stop,distinctive,isBareCity,displayLabel};
}

async function resolveCityCenter(env,city,anchorPoint,fetchImpl=defaultFetch,inflight=null){
  const cf=foldCity(city);
  if(!cf)return null;
  if(validPoint(anchorPoint)){
    const anchorPt=toLatLon(anchorPoint);
    const anchorCity=foldCity(anchorPoint.city||anchorPoint.label||'');
    if(inRomaniaApprox(anchorPt)&&(!anchorCity||anchorCity.includes(cf)||cf.split(' ').every(w=>anchorCity.includes(w)))){
      return anchorPt;
    }
  }
  const cached=cityCenterCache.get(cf);
  if(cached&&cached.until>Date.now())return cached.point;
  if(!env?.GEOAPIFY_API_KEY)return null;
  return withInflight(inflight,'city:'+cf,async()=>{
    try{
      const u=new URL('https://api.geoapify.com/v1/geocode/search');
      u.searchParams.set('text',`${city}, Romania`);
      u.searchParams.set('type','city');
      u.searchParams.set('filter','countrycode:ro');
      u.searchParams.set('format','json');
      u.searchParams.set('limit','5');
      u.searchParams.set('apiKey',String(env.GEOAPIFY_API_KEY));
      const r=await fetchImpl(u.href,{headers:{Accept:'application/json'},signal:AbortSignal.timeout(4500)});
      if(!r.ok)return null;
      const data=await r.json();
      const rows=Array.isArray(data.results)?data.results:
        Array.isArray(data.features)?data.features.map(f=>f.properties||{}):[];
      const match=rows.find(p=>{
        const pt=toLatLon(p);
        if(!pt||!inRomaniaApprox(pt))return false;
        const sc=foldCity(specificCity(p)||p.name||'');
        return sc===cf||sc.startsWith(cf)||cf.split(' ').every(w=>sc.split(' ').includes(w));
      });
      const pt=match?toLatLon(match):null;
      if(pt)cityCenterCache.set(cf,{point:pt,until:Date.now()+3600000});
      return pt;
    }catch{return null;}
  });
}

function candidateMatchesCity(p,pt,cityFold,cityCenter){
  const sc=foldCity(specificCity(p));
  const cityWords=cityFold.split(' ').filter(Boolean);
  if(sc&&(sc===cityFold||cityWords.every(w=>sc.split(' ').includes(w))))return true;
  if(cityCenter&&pointDistanceMeters(pt,cityCenter)<=14000){
    const fmt=fold([p.formatted,p.address_line2,p.city,p.municipality].filter(Boolean).join(' '));
    if(!sc||cityWords.every(w=>fmt.includes(w)))return true;
  }
  return false;
}

function extractRomanianStreetCandidates(blob){
  const rawRx=/\b((?:Strada|Str\.?|Calea|Bulevardul|Bd\.?|B-dul|Pia[tțţ]a|P-[tțţ]a|[SȘŞ]oseaua|[SȘŞ]os\.?|Aleea|Splaiul|Drumul)\s+[A-Za-zĂÂÎȘȚăâîșțŞŢşţ0-9][A-Za-zĂÂÎȘȚăâîșțŞŢşţ0-9 .,'\x2f-]{2,64})/gi;
  const out=[];
  for(const m of blob.matchAll(rawRx)){
    const s=m[1]
      .replace(/(?<!\b(?:str|bd|sos|șos|şos|nr))\.\s+[\s\S]*$/i,'')
      .replace(/\s*(?:[;|()\n\r–—]|\b(?:telefon|tel\.?|jud(?:ețul|etul|\.)?|cod\b|program|rezerv[aă]ri|plec[aă]ri|zilnic)\b)[\s\S]*$/i,'')
      .replace(/\s*,\s+(?!(?:nr\b|num[aă]rul\b|\d{1,4}[A-Za-z]?\b))[\s\S]*$/i,'')
      .replace(/\s+-\s+[\s\S]*$/,'')
      .replace(/[.,;:\s-]+$/,'')
      .replace(/\s+/g,' ')
      .trim();
    if(s.length>=6&&s.length<=75)out.push(s);
  }
  return out;
}

export async function resolveRomanianIntercityStop(env,{
  rawName,locality='',cityHint='',anchorPoint=null,mode='bus',railReplacement=false,
  sourceStopRef=null,fetchImpl=defaultFetch,inflight=null
}={}){
  const parsed=parseBiloStopLabel(rawName,locality,cityHint);
  if(!parsed.city||!parsed.stop)return null;
  const modeLc=String(mode||'').toLowerCase();
  const isRail=['train','rail'].includes(modeLc)||railReplacement===true;

  // Tier 0: Provider-supplied stop coordinates inside Romania
  if(validPoint(sourceStopRef)){
    const refPt=toLatLon(sourceStopRef);
    if(inRomaniaApprox(refPt)){
      const center=await resolveCityCenter(env,parsed.city,anchorPoint,fetchImpl,inflight);
      if(!center||pointDistanceMeters(refPt,center)<=25000){
        return {latitude:refPt.latitude,longitude:refPt.longitude,
          label:parsed.displayLabel,verified:true,source:'bilo_stop_ref'};
      }
    }
  }

  // Never guess which coach terminal in a city if Bilo only gave a bare city name for a bus/coach.
  if(parsed.isBareCity&&!isRail)return null;

  const cacheKey=[fold(parsed.city),fold(parsed.stop),isRail?'rail':'road'].join('|');
  const cached=stationCache.get(cacheKey);
  if(cached&&cached.until>Date.now())return cached.value;

  const save=val=>{
    if(stationCache.size>=128)stationCache.delete(stationCache.keys().next().value);
    stationCache.set(cacheKey,{value:val,until:Date.now()+(val?1800000:180000)});
    return val;
  };

  if(!env?.GEOAPIFY_API_KEY)return null;
  return withInflight(inflight,'stop:'+cacheKey,async()=>{
  const cityFold=foldCity(parsed.city);
  const cityCenter=await resolveCityCenter(env,parsed.city,anchorPoint,fetchImpl,inflight);

  const geocodeJson=async text=>{
    try{
      const u=new URL('https://api.geoapify.com/v1/geocode/search');
      u.searchParams.set('text',text);
      u.searchParams.set('filter','countrycode:ro');
      u.searchParams.set('format','json');
      u.searchParams.set('limit','10');
      if(cityCenter)u.searchParams.set('bias',`proximity:${cityCenter.longitude},${cityCenter.latitude}`);
      u.searchParams.set('apiKey',String(env.GEOAPIFY_API_KEY));
      const r=await fetchImpl(u.href,{headers:{Accept:'application/json'},signal:AbortSignal.timeout(4500)});
      if(!r.ok)return [];
      const data=await r.json();
      return Array.isArray(data.results)?data.results:
        Array.isArray(data.features)?data.features.map(f=>f.properties||{}):[];
    }catch{return [];}
  };

  const placesNearCity=async()=>{
    if(!cityCenter)return [];
    try{
      const u=new URL('https://api.geoapify.com/v2/places');
      u.searchParams.set('categories',isRail
        ?'public_transport.train,building.transportation,public_transport'
        :'public_transport,service.travel_agency,building.transportation');
      u.searchParams.set('filter',`circle:${cityCenter.longitude},${cityCenter.latitude},12000`);
      u.searchParams.set('bias',`proximity:${cityCenter.longitude},${cityCenter.latitude}`);
      u.searchParams.set('limit','25');
      u.searchParams.set('apiKey',String(env.GEOAPIFY_API_KEY));
      const r=await fetchImpl(u.href,{headers:{Accept:'application/json'},signal:AbortSignal.timeout(4500)});
      if(!r.ok)return [];
      const data=await r.json();
      return (Array.isArray(data.features)?data.features:[]).map(f=>({
        ...(f.properties||{}),
        lat:f.properties?.lat??f.geometry?.coordinates?.[1],
        lon:f.properties?.lon??f.geometry?.coordinates?.[0]
      }));
    }catch{return [];}
  };

  const scoreCandidate=p=>{
    const pt=toLatLon(p);
    if(!pt||!inRomaniaApprox(pt))return null;
    if(String(p.country_code||'ro').toLowerCase()!=='ro')return null;
    if(/^(?:city|town|village|municipality|county|state|country|postcode|suburb|district)$/i.test(String(p.result_type||'')))
      return null;
    if(!candidateMatchesCity(p,pt,cityFold,cityCenter))return null;

    const raw=p.datasource?.raw||{};
    const hay=fold([p.name,p.brand,raw.name,raw['name:ro'],raw['name:en'],
      raw.operator,raw.brand,raw.network,p.address_line1].filter(Boolean).join(' '));
    const hayWords=new Set(hay.split(' ').filter(Boolean));
    const cats=fold((Array.isArray(p.categories)?p.categories:[]).join(' ')+' '+(p.result_type||''));
    const isTransit=/public_transport|railway|train|bus|coach|autogara|gara|station|transportation|travel_agency/.test(cats+' '+hay);
    const streetRequested=/\b(?:strada|str|calea|bulevardul|bd|piata|parcare|parcarea|aleea|soseaua)\b/.test(fold(parsed.stop));

    if(parsed.isBareCity&&isRail){
      if(!/railway|train|gara|station/.test(cats+' '+hay))return null;
      const central=/\b(?:central|nord|gara)\b/.test(hay)?25:0;
      const distPenalty=cityCenter?pointDistanceMeters(pt,cityCenter)/1000:0;
      return {pt,score:100+central-distPenalty,source:'geoapify_rail_station'};
    }

    if(!parsed.distinctive.length){
      if(!isTransit)return null;
      return {pt,score:60,source:'geoapify_transit_stop'};
    }

    if(/^(?:street)$/i.test(String(p.result_type||''))&&!streetRequested&&!isTransit)return null;
    const matched=parsed.distinctive.filter(t=>hayWords.has(t)||[...hayWords].some(hw=>hw.length>=4&&(hw.startsWith(t)||t.startsWith(hw))));
    if(matched.length<parsed.distinctive.length)return null;
    return {pt,score:120+(isTransit?40:0)+(p.street?10:0),source:'geoapify_verified_stop'};
  };

  // Tier 1a: Forward geocode primary query first (1 subrequest). CFR rail
  // labels carry platform-group suffixes ("București Nord Gr.A", "h.m.") that
  // break geocoding; strip them so the station resolves in this one query.
  const cfrTailRx=/\s*\b(?:gr(?:upa)?\.?\s*[a-z]|h\.?\s*m\.?|hc\.?)\s*$/i;
  const geocodeStop=parsed.stop.replace(cfrTailRx,'').trim()||parsed.stop;
  const primaryQuery=parsed.isBareCity&&isRail
    ?`Gara ${parsed.city}, ${parsed.city}, Romania`
    :`${geocodeStop}, ${parsed.city}, Romania`;
  const geoPrimary=await geocodeJson(primaryQuery);
  const tier1a=geoPrimary.map(scoreCandidate).filter(Boolean).sort((a,b)=>b.score-a.score);
  if(tier1a.length){
    return save({latitude:tier1a[0].pt.latitude,longitude:tier1a[0].pt.longitude,
      label:parsed.displayLabel,verified:true,source:tier1a[0].source});
  }

  // Tier 1b: Local public_transport / terminal Places + alt query only if needed
  const altQuery=!parsed.isBareCity&&parsed.distinctive.length
    ?`Autogara ${parsed.distinctive.join(' ')}, ${parsed.city}, Romania`:null;
  const [geoAlt,placeRows]=await Promise.all([
    altQuery&&fold(altQuery)!==fold(primaryQuery)?geocodeJson(altQuery):Promise.resolve([]),
    placesNearCity()
  ]);
  const tier1b=[...placeRows,...geoAlt].map(scoreCandidate).filter(Boolean).sort((a,b)=>b.score-a.score);
  if(tier1b.length){
    return save({latitude:tier1b[0].pt.latitude,longitude:tier1b[0].pt.longitude,
      label:parsed.displayLabel,verified:true,source:tier1b[0].source});
  }

  // Tier 2: Published street address evidence verified in Geoapify (when OSM lacks the private autogara name)
  if(env?.EXA_API_KEY&&parsed.distinctive.length){
    try{
      const exaRes=await fetchImpl('https://api.exa.ai/search',{
        method:'POST',
        headers:{'Content-Type':'application/json','x-api-key':String(env.EXA_API_KEY)},
        body:JSON.stringify({
          query:`"${parsed.stop}" "${parsed.city}" adresa strada`,
          type:'auto',numResults:3,
          contents:{highlights:{numSentences:2,highlightsPerUrl:2},text:{maxCharacters:1200}}
        }),
        signal:AbortSignal.timeout(4500)
      });
      if(exaRes.ok){
        const exaJson=await exaRes.json();
        const cityWordSet=new Set(cityFold.split(' ').filter(Boolean));
        const counts=new Map();
        for(const r of (exaJson.results||[]).slice(0,3)){
          const blob=[r.title,...(Array.isArray(r.highlights)?r.highlights:[]),String(r.text||'').slice(0,1200)].join('\n');
          const blobFold=fold(blob);
          if(!cityFold.split(' ').every(w=>blobFold.includes(w)))continue;
          if(!parsed.distinctive.every(t=>blobFold.includes(t)))continue;
          for(const addr of extractRomanianStreetCandidates(blob)){
            const key=fold(addr);
            counts.set(key,{addr,hits:(counts.get(key)?.hits||0)+1});
          }
        }
        const extracted=[...counts.values()].sort((a,b)=>b.hits-a.hits||b.addr.length-a.addr.length).slice(0,2);
        for(const cand of extracted){
          const numMatch=cand.addr.match(/\b(\d{1,4}[a-z]?)(?:\s*[-/]\s*\d+[a-z]?)?\s*$/i);
          const wantedHouse=numMatch?numMatch[1].toLowerCase():'';
          let streetCore=fold(cand.addr
            .replace(/\b(?:strada|str|calea|bulevardul|bd|b dul|piata|p ta|soseaua|sos|aleea|splaiul|drumul|nr|numarul)\b/gi,' ')
            .replace(/\b\d+[a-z]?(?:[-/]\d+[a-z]?)?\b/gi,' '))
            .split(' ').filter(w=>w.length>=3);
          while(streetCore.length>1&&cityWordSet.has(streetCore.at(-1)))streetCore.pop();
          if(!streetCore.length)continue;
          const rows=await geocodeJson(`${cand.addr}, ${parsed.city}, Romania`);
          for(const row of rows){
            const pt=toLatLon(row);
            if(!pt||!inRomaniaApprox(pt)||!candidateMatchesCity(row,pt,cityFold,cityCenter))continue;
            const rowStreet=fold(row.street||row.name||'');
            if(!streetCore.every(w=>rowStreet.includes(w)))continue;
            if(wantedHouse&&row.housenumber&&!fold(row.housenumber).startsWith(fold(wantedHouse)))continue;
            return save({latitude:pt.latitude,longitude:pt.longitude,
              label:parsed.displayLabel,verified:true,source:'verified_web_street_geocode'});
          }
        }
      }
    }catch{}
  }

  return save(null);
  });
}

function decimateWalkCoords(coords,maxPoints=200){
  if(!Array.isArray(coords)||coords.length<=maxPoints)return coords;
  const out=[coords[0]];
  const step=(coords.length-2)/(maxPoints-2);
  for(let i=1;i<maxPoints-1;i++)out.push(coords[Math.round(i*step)]);
  out.push(coords.at(-1));
  return out;
}

export async function buildVerifiedWalkingLeg(env,fromPt,toPt,{
  departureTime=null,arrivalTime=null,lang='ro',fetchImpl=defaultFetch,inflight=null
}={}){
  const a=toLatLon(fromPt),b=toLatLon(toPt);
  if(!a||!b||!env?.GEOAPIFY_API_KEY)return null;
  const dist=pointDistanceMeters(a,b);
  if(!Number.isFinite(dist)||dist<15||dist>10000)return null;
  const key=[a.latitude.toFixed(5),a.longitude.toFixed(5),b.latitude.toFixed(5),b.longitude.toFixed(5),lang].join('|');
  let route=walkRouteCache.get(key);
  if(!route||route.until<=Date.now()){
    route=await withInflight(inflight,'walk:'+key,async()=>{
      try{
        const u=new URL('https://api.geoapify.com/v1/routing');
        u.searchParams.set('waypoints',`${a.latitude},${a.longitude}|${b.latitude},${b.longitude}`);
        u.searchParams.set('mode','walk');
        u.searchParams.set('lang',['ro','en','fr','de','it','es','pt','nl','ru','pl'].includes(lang)?lang:'ro');
        u.searchParams.set('apiKey',String(env.GEOAPIFY_API_KEY));
        const r=await fetchImpl(u.href,{headers:{Accept:'application/json'},signal:AbortSignal.timeout(5500)});
        if(!r.ok)return null;
        const data=await r.json();
        const feat=data?.features?.[0];
        const props=feat?.properties;
        const rawCoords=feat?.geometry?.type==='MultiLineString'
          ?feat.geometry.coordinates.flat()
          :feat?.geometry?.type==='LineString'?feat.geometry.coordinates:[];
        const validCoords=rawCoords.filter(c=>Array.isArray(c)&&Number.isFinite(c[0])&&Number.isFinite(c[1]));
        const meters=Number(props?.distance),seconds=Number(props?.time);
        if(validCoords.length<2||!Number.isFinite(meters)||meters<=0||!Number.isFinite(seconds)||seconds<=0)return null;
        const startPt={latitude:validCoords[0][1],longitude:validCoords[0][0]};
        const endPt={latitude:validCoords.at(-1)[1],longitude:validCoords.at(-1)[0]};
        if(pointDistanceMeters(startPt,a)>350||pointDistanceMeters(endPt,b)>350)return null;
        const coords=decimateWalkCoords(validCoords,200);
        const steps=(props?.legs?.[0]?.steps||[]).map(s=>({
          text:String(s?.instruction?.text||'').trim(),
          distanceMeters:Number.isFinite(s?.distance)?Math.round(s.distance):0
        })).filter(s=>s.text).slice(0,30);
        const entry={until:Date.now()+900000,value:{coords,meters:Math.round(meters),seconds:Math.round(seconds),steps}};
        if(walkRouteCache.size>=128)walkRouteCache.delete(walkRouteCache.keys().next().value);
        walkRouteCache.set(key,entry);
        return entry;
      }catch{return null;}
    });
    if(!route)return null;
  }
  const {coords,meters,seconds,steps}=route.value;
  let depMs=departureTime?Date.parse(departureTime):null;
  let arrMs=arrivalTime?Date.parse(arrivalTime):null;
  if(Number.isFinite(arrMs)&&!Number.isFinite(depMs))depMs=arrMs-seconds*1000;
  else if(Number.isFinite(depMs)&&!Number.isFinite(arrMs))arrMs=depMs+seconds*1000;
  else if(!Number.isFinite(depMs)||!Number.isFinite(arrMs)){depMs=Date.now();arrMs=depMs+seconds*1000;}
  const fromLabel=String(fromPt.label||'Plecarea').trim();
  const toLabel=String(toPt.label||'Destinația').trim();
  return {
    mode:'walking',
    lineNames:[],
    stops:[],
    from:fromLabel,
    to:toLabel,
    departurePoint:{lat:a.latitude,lon:a.longitude,latitude:a.latitude,longitude:a.longitude,label:fromLabel},
    arrivalPoint:{lat:b.latitude,lon:b.longitude,latitude:b.latitude,longitude:b.longitude,label:toLabel},
    arrivalLatLon:{lat:b.latitude,lon:b.longitude},
    departureTime:new Date(depMs).toISOString(),
    arrivalTime:new Date(arrMs).toISOString(),
    durationMinutes:Math.max(1,Math.round(seconds/60)),
    distanceMeters:meters,
    coordinates:coords,
    geometryAvailable:true,
    steps,
    verified:true,
    provider:'Geoapify walk'
  };
}

const isWalkMode=mode=>/^(?:walking|walk|foot|pedestrian)$/i.test(String(mode||''));

function materializeLocalJourneyLegs(journey,fromPt,toPt,maxRadiusM=350){
  const raw=Array.isArray(journey?.legs)?journey.legs.map(l=>({
    ...l,
    lineNames:Array.isArray(l?.lineNames)?l.lineNames:[],
    stops:Array.isArray(l?.stops)?l.stops:[]
  })):[];
  if(!raw.length)return null;
  const fromLabel=String(fromPt?.label||'Plecarea').trim();
  const toLabel=String(toPt?.label||'Destinația').trim();

  if(isWalkMode(raw[0].mode)){
    const start=toLatLon(raw[0].departurePoint);
    if(!start||pointDistanceMeters(start,fromPt)>maxRadiusM)return null;
    if(fromLabel)raw[0].from=fromLabel;
  }else{
    const w=journey?.walkToFirstStop;
    const stopPt=toLatLon(raw[0].departurePoint||journey?.access||journey?.boarding_stop);
    const vehDepMs=Date.parse(raw[0].departureTime||'');
    if(w?.verified&&Array.isArray(w.coordinates)&&w.coordinates.length>=2&&stopPt&&Number.isFinite(vehDepMs)){
      const wStart={latitude:w.coordinates[0][1],longitude:w.coordinates[0][0]};
      if(pointDistanceMeters(wStart,fromPt)>maxRadiusM)return null;
      if((w.distanceMeters??0)>=15){
        const durMin=Math.max(1,Math.ceil(Number(w.durationMinutes)||1));
        const stopLabel=String(raw[0].from||journey?.access?.stop_name||'Stație').trim();
        raw.unshift({
          mode:'walking',
          lineNames:[],
          stops:[],
          from:fromLabel,
          to:stopLabel,
          departurePoint:{lat:fromPt.latitude,lon:fromPt.longitude,latitude:fromPt.latitude,longitude:fromPt.longitude,label:fromLabel},
          arrivalPoint:{lat:stopPt.latitude,lon:stopPt.longitude,latitude:stopPt.latitude,longitude:stopPt.longitude,label:stopLabel},
          arrivalLatLon:{lat:stopPt.latitude,lon:stopPt.longitude},
          departureTime:new Date(vehDepMs-durMin*60000).toISOString(),
          arrivalTime:raw[0].departureTime,
          durationMinutes:durMin,
          distanceMeters:w.distanceMeters,
          coordinates:w.coordinates,
          geometryAvailable:true,
          verified:true,
          provider:'Geoapify walk'
        });
      }
    }else if(!stopPt||pointDistanceMeters(stopPt,fromPt)>120){
      return null;
    }
  }

  const lastIdx=raw.length-1;
  if(isWalkMode(raw[lastIdx].mode)){
    const end=toLatLon(raw[lastIdx].arrivalPoint||raw[lastIdx].arrivalLatLon);
    if(!end||pointDistanceMeters(end,toPt)>maxRadiusM)return null;
    if(toLabel)raw[lastIdx].to=toLabel;
    raw[lastIdx].arrivalPoint={lat:end.latitude,lon:end.longitude,latitude:end.latitude,longitude:end.longitude,label:toLabel};
    raw[lastIdx].arrivalLatLon={lat:end.latitude,lon:end.longitude};
  }else{
    const w=journey?.walkFromLastStop;
    const stopPt=toLatLon(raw[lastIdx].arrivalPoint||raw[lastIdx].arrivalLatLon||journey?.egress);
    const vehArrMs=Date.parse(raw[lastIdx].arrivalTime||'');
    if(w?.verified&&Array.isArray(w.coordinates)&&w.coordinates.length>=2&&stopPt&&Number.isFinite(vehArrMs)){
      const wEnd={latitude:w.coordinates.at(-1)[1],longitude:w.coordinates.at(-1)[0]};
      if(pointDistanceMeters(wEnd,toPt)>maxRadiusM)return null;
      if((w.distanceMeters??0)>=15){
        const durMin=Math.max(1,Math.ceil(Number(w.durationMinutes)||1));
        const stopLabel=String(raw[lastIdx].to||journey?.egress?.stop_name||'Stație').trim();
        raw.push({
          mode:'walking',
          lineNames:[],
          stops:[],
          from:stopLabel,
          to:toLabel,
          departurePoint:{lat:stopPt.latitude,lon:stopPt.longitude,latitude:stopPt.latitude,longitude:stopPt.longitude,label:stopLabel},
          arrivalPoint:{lat:toPt.latitude,lon:toPt.longitude,latitude:toPt.latitude,longitude:toPt.longitude,label:toLabel},
          arrivalLatLon:{lat:toPt.latitude,lon:toPt.longitude},
          departureTime:raw[lastIdx].arrivalTime,
          arrivalTime:new Date(vehArrMs+durMin*60000).toISOString(),
          durationMinutes:durMin,
          distanceMeters:w.distanceMeters,
          coordinates:w.coordinates,
          geometryAvailable:true,
          verified:true,
          provider:'Geoapify walk'
        });
      }
    }else if(!stopPt||pointDistanceMeters(stopPt,toPt)>120){
      return null;
    }
  }

  const startMs=Date.parse(raw[0].departureTime||journey?.startDateTime||'');
  const endMs=Date.parse(raw.at(-1).arrivalTime||journey?.arrivalDateTime||'');
  if(!Number.isFinite(startMs)||!Number.isFinite(endMs)||endMs<startMs)return null;
  return {legs:raw,startMs,endMs};
}

const osmUrbanCache=new Map();
const osmStaleElements=new Map();

// A long door-to-door leg that no planner could verify must still appear as
// an explicitly unverified stage, otherwise the itinerary drops the traveler
// at the station/airport instead of reaching the chosen address. The leg
// carries no invented times, distances, stops or fares: no departure/arrival
// clock (renders as — → —), no distanceMeters, geometry marked unverified.
function unverifiedAnchorLeg(fromPt,toPt,lang){
  const a=toLatLon(fromPt),b=toLatLon(toPt);
  if(!a||!b)return [];
  const dist=pointDistanceMeters(a,b);
  if(!Number.isFinite(dist)||dist<=400)return [];
  const fromLabel=String(fromPt?.label||'Plecare').slice(0,120);
  const toLabel=String(toPt?.label||'Destinație').slice(0,120);
  return [{
    mode:'transit',
    from:fromLabel,to:toLabel,
    departurePoint:{lat:a.latitude,lon:a.longitude,latitude:a.latitude,longitude:a.longitude,label:fromLabel},
    arrivalPoint:{lat:b.latitude,lon:b.longitude,latitude:b.latitude,longitude:b.longitude,label:toLabel},
    arrivalLatLon:{lat:b.latitude,lon:b.longitude},
    operator:lang==='en'?'Local transport · not yet verified':'Transport local · încă neverificat',
    unverifiedConnection:true,
    stops:[],
    coordinates:[[a.longitude,a.latitude],[b.longitude,b.latitude]],
    geometryAvailable:false
  }];
}

const RO_AIRPORT_TERMINALS=Object.freeze([
  {iata:'OTP',latitude:44.5712,longitude:26.0770,label:'Aeroportul Internațional Henri Coandă București'},
  {iata:'BBU',latitude:44.4961,longitude:26.0825,label:'Aeroportul Internațional București Băneasa'},
  {iata:'OMR',latitude:47.0356,longitude:21.9045,label:'Aeroportul Internațional Oradea'},
  {iata:'CLJ',latitude:46.7822,longitude:23.6868,label:'Aeroportul Internațional Avram Iancu Cluj'},
  {iata:'TSR',latitude:45.8086,longitude:21.3279,label:'Aeroportul Internațional Traian Vuia Timișoara'},
  {iata:'IAS',latitude:47.1785,longitude:27.6206,label:'Aeroportul Internațional Iași'},
  {iata:'SBZ',latitude:45.7874,longitude:24.0913,label:'Aeroportul Internațional Sibiu'},
  {iata:'GHV',latitude:45.7042,longitude:25.5249,label:'Aeroportul Internațional Brașov-Ghimbav'},
  {iata:'BAY',latitude:47.6599,longitude:23.4682,label:'Aeroportul Internațional Maramureș'},
  {iata:'SUJ',latitude:47.6875,longitude:26.3541,label:'Aeroportul Internațional Ștefan cel Mare Suceava'},
  {iata:'BCM',latitude:46.5219,longitude:26.9103,label:'Aeroportul Internațional George Enescu Bacău'},
  {iata:'CRA',latitude:44.3181,longitude:23.8886,label:'Aeroportul Internațional Craiova'},
  {iata:'TGM',latitude:46.4677,longitude:24.4125,label:'Aeroportul Internațional Transilvania Târgu Mureș'},
  {iata:'CND',latitude:44.3622,longitude:28.4883,label:'Aeroportul Internațional Mihail Kogălniceanu'},
  {iata:'SMJ',latitude:47.7033,longitude:22.8857,label:'Aeroportul Internațional Satu Mare'},
  {iata:'ARW',latitude:46.1766,longitude:21.2620,label:'Aeroportul Internațional Arad'}
]);

export function snapRomanianAirportTerminal(pt){
  const ll=toLatLon(pt);
  if(!ll||!inRomaniaApprox(ll))return pt;
  const code=String(pt?.iata||'').trim().toUpperCase();
  const text=String(pt?.name||pt?.label||'');
  const isAirportLike=Boolean(code)||/\b(?:aeroport\w*|airport|henri coand|avram iancu|traian vuia|maramure[sșş])\b/i.test(text);
  if(!isAirportLike)return pt;
  for(const term of RO_AIRPORT_TERMINALS){
    const d=pointDistanceMeters(ll,term);
    if((code&&code===term.iata&&d<=4500)||(!code&&d<=3200)){
      return {
        ...pt,
        latitude:term.latitude,
        longitude:term.longitude,
        lat:term.latitude,
        lon:term.longitude,
        label:String(pt?.label||pt?.name||term.label)
      };
    }
  }
  return pt;
}

async function planOsmUrbanTransitSegment(env,fromPt,toPt,{
  latestArrivalMs=null,earliestStartMs=null,lang='ro',fetchImpl=defaultFetch,inflight=null
}={}){
  const dist=pointDistanceMeters(fromPt,toPt);
  if(!Number.isFinite(dist)||dist<1350||dist>36000)return null;
  const allowFallback=env?.RO_OSM_URBAN_FALLBACK==='true'||
    (env?.RO_OSM_URBAN_FALLBACK!=='false'&&(typeof env?.RO_URBAN_VPC?.fetch==='function'||Boolean(env?.RO_URBAN_API_URL)));
  if(!allowFallback)return null;
  // Airport terminals are gated, large facilities: their mapped public-transport
  // stops sit along the access roads well beyond a 900 m urban ring. Airports
  // keep the wider 1800 m ring; ordinary stops stay at 900 m.
  const endpointRadius=pt=>/\b(?:aeroport\w*|airport)\b/i.test(String(pt?.name||pt?.label||''))||pt?.iata?1800:900;
  const fromRadius=endpointRadius(fromPt),toRadius=endpointRadius(toPt);

  const gridKey=[fromPt.latitude.toFixed(3),fromPt.longitude.toFixed(3),
    toPt.latitude.toFixed(3),toPt.longitude.toFixed(3)].join('|');
  let topo=osmUrbanCache.get(gridKey);
  if(!topo||topo.until<=Date.now()){
    topo=await withInflight(inflight,'osm-urban:'+gridKey,async()=>{
      // Pure spatial node+platform-way index query (~150-300 ms even in
      // Bucharest/Cluj/Oradea), retrieving both origin routes (.r1) and
      // destination routes (.r2) in 1 call so both 0-transfer direct lines and
      // 1-transfer interchanges are solved cleanly. Platform ways (common for
      // tram/bus islands) are fetched with `out center` and participate as
      // route members and access anchors.
      const f1=`${fromPt.latitude.toFixed(5)},${fromPt.longitude.toFixed(5)}`;
      const f2=`${toPt.latitude.toFixed(5)},${toPt.longitude.toFixed(5)}`;
      const stopNodeFilters=(c,r)=>[
        `node(around:${r},${c})["public_transport"~"stop_position|platform|station"]`,
        `node(around:${r},${c})["highway"="bus_stop"]`,
        `node(around:${r},${c})["railway"~"tram_stop|station|halt|subway_entrance"]`
      ].join(';');
      const wayPlatformFilters=(c,r)=>`way(around:${r},${c})["public_transport"~"platform|station"]`;
      const routeSel='["type"="route"]["route"~"^(tram|bus|trolleybus|subway|light_rail|train)$"]';
      const q=`[out:json][timeout:8];(${stopNodeFilters(f1,fromRadius)};${wayPlatformFilters(f1,fromRadius)};)->.starts;`+
        `(${stopNodeFilters(f2,toRadius)};${wayPlatformFilters(f2,toRadius)};)->.ends;`+
        `(rel(bn.starts)${routeSel};rel(bw.starts)${routeSel};)->.r1;`+
        `(rel(bn.ends)${routeSel};rel(bw.ends)${routeSel};)->.r2;`+
        `(.r1;.r2;)->.allr;node(r.allr)->.rnodes;`+
        `(.allr;.rnodes;);out body;(.starts;.ends;);out center;`;
      const sharedCache=fetchImpl===defaultFetch&&typeof caches!=='undefined'?caches.default:null;
      const cacheUrl='https://cache.mypocketai.internal/osm-urban-v2/'+encodeURIComponent(gridKey);
      let elements=null;
      if(sharedCache){
        try{
          const hit=await sharedCache.match(cacheUrl);
          if(hit&&hit.ok){
            const cachedJson=await hit.json();
            if(Array.isArray(cachedJson?.elements))elements=cachedJson.elements;
          }
        }catch{}
      }
      // Stale-while-revalidate: if every public endpoint is saturated or
      // rate-limited, reuse the last good census for this grid instead of
      // returning "no recommendations" for a temporarily unreachable source.
      let staleElements=null;
      try{
        const stale=osmStaleElements.get(gridKey);
        if(stale&&stale.until>Date.now()&&Array.isArray(stale.elements))staleElements=stale.elements;
      }catch{}
      if(!elements&&staleElements){
        elements=staleElements;
      }
      if(!elements){
        for(const endpoint of ['https://overpass.private.coffee/api/interpreter','https://overpass.kumi.systems/api/interpreter','https://overpass-api.de/api/interpreter']){
          try{
            const res=await fetchImpl(endpoint,{
              method:'POST',
              headers:{
                'Content-Type':'application/x-www-form-urlencoded;charset=UTF-8',
                'Accept':'application/json',
                'User-Agent':'myPocketAI urban transit planning (github.com/kokocf-ui/myPocketAi)'
              },
              body:'data='+encodeURIComponent(q),
              signal:AbortSignal.timeout(7800)
            });
            if(!res.ok)continue;
            const json=await res.json();
            if(Array.isArray(json?.elements)){
              elements=json.elements;
              try{osmStaleElements.set(gridKey,{elements,until:Date.now()+3600e3})}catch{}
              if(sharedCache){
                try{
                  await sharedCache.put(cacheUrl,new Response(JSON.stringify({elements}),{
                    headers:{'content-type':'application/json','cache-control':'public,max-age=1800'}
                  }));
                }catch{}
              }
              break;
            }
          }catch{}
        }
      }
      if(!elements){return null;}
      const nodes=new Map();
      const rels=[];
      const relIds=new Set();
      for(const el of elements){
        if(el?.type==='node'&&Number.isFinite(el.lat)&&Number.isFinite(el.lon))nodes.set(el.id,el);
        else if(el?.type==='way'&&Number.isFinite(el.center?.lat)&&Number.isFinite(el.center?.lon))nodes.set(el.id,{...el,lat:el.center.lat,lon:el.center.lon});
        else if(el?.type==='relation'&&Array.isArray(el.members)&&!relIds.has(el.id)){relIds.add(el.id);rels.push(el);}
      }
      const modeMap={tram:'tram',light_rail:'tram',bus:'bus',trolleybus:'trolleybus',subway:'metro',train:'train'};
      const modeBonusOf=m=>m==='metro'?-90:m==='train'?-75:m==='tram'?-60:m==='trolleybus'?-30:0;
      const parsedRels=[];
      for(const rel of rels){
        const tags=rel.tags||{};
        const mode=modeMap[String(tags.route||'').toLowerCase()];
        const ref=String(tags.ref||tags.name||'').trim().slice(0,40);
        if(!mode||!ref)continue;
        const rawStops=rel.members
          .filter(m=>(m?.type==='node'||m?.type==='way')&&nodes.has(m.ref)&&!/^(?:way|track|forward|backward)$/i.test(String(m?.role||'')))
          .map(m=>nodes.get(m.ref))
          .filter(n=>n?.tags&&(n.tags.public_transport||n.tags.highway==='bus_stop'||n.tags.railway||n.tags.name));
        const stopMembers=[];
        for(const n of rawStops){
          const prev=stopMembers.at(-1);
          if(prev&&pointDistanceMeters({latitude:prev.lat,longitude:prev.lon},{latitude:n.lat,longitude:n.lon})<35)continue;
          stopMembers.push(n);
        }
        if(stopMembers.length>=2){
          parsedRels.push({
            id:rel.id,mode,ref,
            operator:String(tags.operator||tags.network||'').trim().slice(0,60),
            stops:stopMembers
          });
        }
      }

      const stopLabel=n=>String(n.tags?.name||n.tags?.['name:ro']||'Stație transport local').trim();
      const makeSegment=(r,i,k)=>{
        const aNode=r.stops[i],bNode=r.stops[k];
        const slice=r.stops.slice(i,k+1);
        return {
          mode:r.mode,ref:r.ref,operator:r.operator,
          stopCount:Math.max(1,k-i),
          aPt:{latitude:Number(aNode.lat),longitude:Number(aNode.lon),label:stopLabel(aNode)},
          bPt:{latitude:Number(bNode.lat),longitude:Number(bNode.lon),label:stopLabel(bNode)},
          coords:slice.map(n=>[Number(n.lon),Number(n.lat)])
        };
      };

      let best=null;
      // Pass 1: Direct 0-transfer routes
      for(const r of parsedRels){
        for(let i=0;i<r.stops.length-1;i++){
          const aNode=r.stops[i];
          const dA=pointDistanceMeters(fromPt,{latitude:aNode.lat,longitude:aNode.lon});
          if(dA>fromRadius)continue;
          for(let k=i+1;k<r.stops.length;k++){
            const bNode=r.stops[k];
            const dB=pointDistanceMeters(toPt,{latitude:bNode.lat,longitude:bNode.lon});
            if(dB>toRadius)continue;
            if(pointDistanceMeters({latitude:aNode.lat,longitude:aNode.lon},{latitude:bNode.lat,longitude:bNode.lon})<450)continue;
            const score=dA+dB+(k-i)*14+modeBonusOf(r.mode);
            if(!best||score<best.score){
              best={score,dA,dB,segments:[makeSegment(r,i,k)],transferWalkM:0};
            }
          }
        }
      }

      // Pass 2: 1-transfer interchange routes (e.g. OTP Bus 100 -> Tram 41 Crângași,
      // OTP CFR Train -> Metro M1 Crângași, Oradea Tram -> Bus 28 OMR, Sântandrei -> Tram Gara Oradea)
      if(!best||(best.dA+best.dB)>1350){
        const originCandidates=[];
        const destCandidates=[];
        for(const r of parsedRels){
          let bestOriginIdx=-1,bestOriginD=Infinity;
          let bestDestIdx=-1,bestDestD=Infinity;
          for(let idx=0;idx<r.stops.length;idx++){
            const pt={latitude:r.stops[idx].lat,longitude:r.stops[idx].lon};
            const dO=pointDistanceMeters(fromPt,pt);
            if(dO<=fromRadius&&dO<bestOriginD&&idx<r.stops.length-1){bestOriginD=dO;bestOriginIdx=idx;}
            const dD=pointDistanceMeters(toPt,pt);
            if(dD<=toRadius&&dD<bestDestD&&idx>0){bestDestD=dD;bestDestIdx=idx;}
          }
          if(bestOriginIdx>=0)originCandidates.push({r,iA:bestOriginIdx,dA:bestOriginD});
          if(bestDestIdx>=0)destCandidates.push({r,kB:bestDestIdx,dB:bestDestD});
        }
        for(const oc of originCandidates){
          const aStart={latitude:oc.r.stops[oc.iA].lat,longitude:oc.r.stops[oc.iA].lon};
          for(let kA=oc.iA+1;kA<oc.r.stops.length;kA++){
            const xA={latitude:oc.r.stops[kA].lat,longitude:oc.r.stops[kA].lon};
            const rideA=pointDistanceMeters(aStart,xA);
            if(rideA<450)continue;
            for(const dc of destCandidates){
              if(dc.r.id===oc.r.id||(dc.r.mode===oc.r.mode&&dc.r.ref===oc.r.ref))continue;
              const bEnd={latitude:dc.r.stops[dc.kB].lat,longitude:dc.r.stops[dc.kB].lon};
              for(let iB=0;iB<dc.kB;iB++){
                const xB={latitude:dc.r.stops[iB].lat,longitude:dc.r.stops[iB].lon};
                const dTransfer=pointDistanceMeters(xA,xB);
                if(dTransfer>360)continue;
                const rideB=pointDistanceMeters(xB,bEnd);
                if(rideB<450)continue;
                if(rideA+rideB>dist*2.4+3000)continue;
                const score=oc.dA+dc.dB+dTransfer*1.5+(kA-oc.iA+dc.kB-iB)*12+250+modeBonusOf(oc.r.mode)+modeBonusOf(dc.r.mode);
                if(!best||score<best.score){
                  best={
                    score,dA:oc.dA,dB:dc.dB,transferWalkM:Math.round(dTransfer),
                    segments:[makeSegment(oc.r,oc.iA,kA),makeSegment(dc.r,iB,dc.kB)]
                  };
                }
              }
            }
          }
        }
      }

      const entry={until:Date.now()+(best?1800000:300000),value:best};
      if(osmUrbanCache.size>=64)osmUrbanCache.delete(osmUrbanCache.keys().next().value);
      osmUrbanCache.set(gridKey,entry);
      return entry;
    });
  }

  if(topo?.value){
    const pick=topo.value;
    const segs=Array.isArray(pick.segments)?pick.segments:[pick];
    const firstA=segs[0].aPt;
    const lastB=segs.at(-1).bPt;
    const segDurMins=segs.map(s=>Math.max(5,Math.ceil(pointDistanceMeters(s.aPt,s.bPt)/290)+Math.min(20,s.stopCount)));
    const transferGapMin=segs.length>1?Math.max(5,Math.ceil((pick.transferWalkM||60)/65)+4):0;
    const totalTransitSpanMin=segDurMins.reduce((a,b)=>a+b,0)+(segs.length-1)*transferGapMin;
    const waitBufferMin=8;
    let firstVehDepMs,lastVehArrMs;
    if(latestArrivalMs!==null){
      const estWalkBMin=Math.max(2,Math.ceil((pointDistanceMeters(lastB,toPt)*1.35)/72));
      lastVehArrMs=latestArrivalMs-estWalkBMin*60000-4*60000;
      firstVehDepMs=lastVehArrMs-totalTransitSpanMin*60000;
    }else{
      const baseMs=earliestStartMs??Date.now();
      const estWalkAMin=Math.max(2,Math.ceil((pointDistanceMeters(fromPt,firstA)*1.35)/72));
      firstVehDepMs=baseMs+(estWalkAMin+waitBufferMin)*60000;
      lastVehArrMs=firstVehDepMs+totalTransitSpanMin*60000;
    }
    const [wAccess,wEgress]=await Promise.all([
      pointDistanceMeters(fromPt,firstA)>=25
        ?buildVerifiedWalkingLeg(env,fromPt,firstA,{
            arrivalTime:new Date(firstVehDepMs-waitBufferMin*60000).toISOString(),lang,fetchImpl,inflight
          })
        :Promise.resolve(null),
      pointDistanceMeters(lastB,toPt)>=25
        ?buildVerifiedWalkingLeg(env,lastB,toPt,{
            departureTime:new Date(lastVehArrMs).toISOString(),lang,fetchImpl,inflight
          })
        :Promise.resolve(null)
    ]);
    const walkOk=(pointDistanceMeters(fromPt,firstA)<=140||Boolean(wAccess))&&
      (pointDistanceMeters(lastB,toPt)<=140||Boolean(wEgress));
    const totalWalkM=(wAccess?.distanceMeters||0)+(wEgress?.distanceMeters||0)+(pick.transferWalkM||0);
    if(walkOk&&totalWalkM<dist*1.15+350){
      if(latestArrivalMs!==null&&wEgress){
        lastVehArrMs=latestArrivalMs-wEgress.durationMinutes*60000-4*60000;
        firstVehDepMs=lastVehArrMs-totalTransitSpanMin*60000;
        if(wAccess){
          const aStart=firstVehDepMs-waitBufferMin*60000-wAccess.durationMinutes*60000;
          wAccess.departureTime=new Date(aStart).toISOString();
          wAccess.arrivalTime=new Date(firstVehDepMs-waitBufferMin*60000).toISOString();
        }
        wEgress.departureTime=new Date(lastVehArrMs).toISOString();
        wEgress.arrivalTime=new Date(lastVehArrMs+wEgress.durationMinutes*60000).toISOString();
      }
      const opNote=lang==='en'?'OSM local line (verify local headway)':'linie locală OSM (verifică frecvența locală)';
      const builtTransit=[];
      let curMs=firstVehDepMs;
      for(let idx=0;idx<segs.length;idx++){
        const s=segs[idx];
        const durM=segDurMins[idx];
        const depIso=new Date(curMs).toISOString();
        const arrIso=new Date(curMs+durM*60000).toISOString();
        builtTransit.push({
          mode:s.mode,
          lineNames:[s.ref],
          stops:[],
          // The OSM relation may omit, duplicate or interleave stop/platform
          // members; it is not a dated complete trip stop list.
          stopCount:null,
          from:s.aPt.label,
          to:s.bPt.label,
          departurePoint:{lat:s.aPt.latitude,lon:s.aPt.longitude,latitude:s.aPt.latitude,longitude:s.aPt.longitude,label:s.aPt.label},
          arrivalPoint:{lat:s.bPt.latitude,lon:s.bPt.longitude,latitude:s.bPt.latitude,longitude:s.bPt.longitude,label:s.bPt.label},
          arrivalLatLon:{lat:s.bPt.latitude,lon:s.bPt.longitude},
          departureTime:depIso,
          arrivalTime:arrIso,
          durationMinutes:durM,
          operator:s.operator?`${s.operator} · ${opNote}`:opNote,
          coordinates:s.coords.length>=2?s.coords:[[s.aPt.longitude,s.aPt.latitude],[s.bPt.longitude,s.bPt.latitude]],
          geometryAvailable:s.coords.length>=2,
          localScheduleEstimated:true
        });
        curMs+=durM*60000;
        if(idx<segs.length-1){
          const nxt=segs[idx+1];
          const xDist=pointDistanceMeters(s.bPt,nxt.aPt);
          if(xDist>=45){
            const xWalkMin=Math.max(2,Math.ceil(xDist/65));
            builtTransit.push({
              mode:'walking',
              lineNames:[],
              stops:[],
              from:s.bPt.label,
              to:nxt.aPt.label,
              departurePoint:{lat:s.bPt.latitude,lon:s.bPt.longitude,latitude:s.bPt.latitude,longitude:s.bPt.longitude,label:s.bPt.label},
              arrivalPoint:{lat:nxt.aPt.latitude,lon:nxt.aPt.longitude,latitude:nxt.aPt.latitude,longitude:nxt.aPt.longitude,label:nxt.aPt.label},
              arrivalLatLon:{lat:nxt.aPt.latitude,lon:nxt.aPt.longitude},
              departureTime:arrIso,
              arrivalTime:new Date(curMs+xWalkMin*60000).toISOString(),
              durationMinutes:xWalkMin,
              distanceMeters:Math.round(xDist),
              coordinates:[[s.bPt.longitude,s.bPt.latitude],[nxt.aPt.longitude,nxt.aPt.latitude]],
              geometryAvailable:true,
              verified:true,
              provider:'OSM hub transfer'
            });
          }
          curMs+=transferGapMin*60000;
        }
      }
      const full=[...(wAccess?[wAccess]:[]),...builtTransit,...(wEgress?[wEgress]:[])];
      const sMs=Date.parse(full[0].departureTime||'');
      const eMs=Date.parse(full.at(-1).arrivalTime||'');
      if((earliestStartMs===null||sMs>=earliestStartMs)&&(latestArrivalMs===null||eMs<=latestArrivalMs)){
        return full;
      }
    }
  }

  // Secondary multimodal fallback via Geoapify approximated_transit for 0/1/2-transfer urban & airport links (>=1.35 km)
  if(env?.GEOAPIFY_API_KEY&&dist>=1350){
    try{
      const gKey='geo-transit:'+[fromPt.latitude.toFixed(4),fromPt.longitude.toFixed(4),toPt.latitude.toFixed(4),toPt.longitude.toFixed(4),lang].join('|');
      const feat=await withInflight(inflight,gKey,async()=>{
        const u=new URL('https://api.geoapify.com/v1/routing');
        u.searchParams.set('waypoints',`${fromPt.latitude},${fromPt.longitude}|${toPt.latitude},${toPt.longitude}`);
        u.searchParams.set('mode','approximated_transit');
        u.searchParams.set('details','instruction_details,route_details');
        u.searchParams.set('lang',['ro','en','fr','de','it','es','pt','nl','ru','pl'].includes(lang)?lang:'ro');
        u.searchParams.set('apiKey',String(env.GEOAPIFY_API_KEY));
        const r=await fetchImpl(u.href,{headers:{Accept:'application/json'},signal:AbortSignal.timeout(5500)});
        if(!r.ok)return null;
        const data=await r.json();
        return data?.features?.[0]||null;
      });
      const rawSteps=(feat?.properties?.legs||[]).flatMap(leg=>Array.isArray(leg?.steps)?leg.steps:[]);
      const allCoords=feat?.geometry?.type==='MultiLineString'
        ?(Array.isArray(feat.geometry.coordinates?.[0]?.[0])?feat.geometry.coordinates.flat(1):feat.geometry.coordinates)
        :feat?.geometry?.type==='LineString'?feat.geometry.coordinates:[];
      if(Array.isArray(rawSteps)&&rawSteps.length>=2&&allCoords.length>=2){
        const groups=[];
        for(const st of rawSteps){
          const rawM=String(st?.travel_mode||st?.mode||'').toLowerCase();
          const isW=/^(?:walk|walking|foot|pedestrian)$/.test(rawM);
          const tMode=isW?'walking':/tram|light_rail/.test(rawM)?'tram':/trolley/.test(rawM)?'trolleybus':/subway|metro/.test(rawM)?'metro':/train|rail/.test(rawM)?'train':'bus';
          const line=String(st?.transit?.short_name||st?.transit?.name||st?.route?.short_name||st?.line||'').trim().slice(0,36);
          // An approximated transit step with no line identity would render as
          // a generic invented-looking bus; drop it instead of showing it.
          if(tMode!=='walking'&&!line)continue;
          const fIdx=Math.max(0,Number(st?.from_index)||0);
          const tIdx=Math.min(allCoords.length-1,Math.max(fIdx+1,Number(st?.to_index)||fIdx+1));
          const segCoords=allCoords.slice(fIdx,tIdx+1).filter(c=>Array.isArray(c)&&Number.isFinite(c[0])&&Number.isFinite(c[1]));
          if(segCoords.length<2)continue;
          const prev=groups.at(-1);
          if(prev&&prev.mode===tMode&&(tMode==='walking'||prev.line===line)){
            prev.coords.push(...segCoords.slice(1));
            prev.meters+=(Number(st?.distance)||0);
            prev.seconds+=(Number(st?.time)||0);
            if(tMode==='walking'&&st?.instruction?.text)prev.steps.push({text:String(st.instruction.text).trim(),distanceMeters:Math.round(Number(st.distance)||0)});
            prev.toStop=String(st?.transit?.arrival_stop?.name||st?.to_stop||prev.toStop||'');
          }else{
            groups.push({
              mode:tMode,line,
              coords:[...segCoords],
              meters:Number(st?.distance)||0,
              seconds:Number(st?.time)||0,
              fromStop:String(st?.transit?.departure_stop?.name||st?.from_stop||''),
              toStop:String(st?.transit?.arrival_stop?.name||st?.to_stop||''),
              operator:String(st?.transit?.agency_name||st?.operator||'').trim().slice(0,60),
              steps:tMode==='walking'&&st?.instruction?.text?[{text:String(st.instruction.text).trim(),distanceMeters:Math.round(Number(st.distance)||0)}]:[]
            });
          }
        }
        const hasTransit=groups.some(g=>g.mode!=='walking');
        const walkMeters=groups.filter(g=>g.mode==='walking').reduce((s,g)=>s+g.meters,0);
        if(hasTransit&&walkMeters<dist*0.85){
          const totalSec=groups.reduce((s,g)=>s+Math.max(60,g.seconds),0)+480;
          let cursorMs=latestArrivalMs!==null?(latestArrivalMs-totalSec*1000):((earliestStartMs??Date.now())+240000);
          const stopFallback=line=>line?(lang==='en'?'Stop '+line:'Stația liniei '+line):(lang==='en'?'Local stop':'Stație locală');
          const built=groups.map((g,idx)=>{
            const aC=g.coords[0],bC=g.coords.at(-1);
            const durMin=Math.max(1,Math.ceil(g.seconds/60));
            const depIso=new Date(cursorMs).toISOString();
            cursorMs+=durMin*60000+(g.mode!=='walking'?180000:0);
            const arrIso=new Date(cursorMs).toISOString();
            const fromLbl=(idx===0&&g.mode==='walking')
              ?String(fromPt.label||'Plecarea')
              :(g.fromStop||groups[idx-1]?.toStop||stopFallback(g.line||groups[idx-1]?.line));
            const toLbl=(idx===groups.length-1&&g.mode==='walking')
              ?String(toPt.label||'Destinația')
              :(g.toStop||groups[idx+1]?.fromStop||stopFallback(g.line||groups[idx+1]?.line));
            return {
              mode:g.mode,
              lineNames:g.mode==='walking'?[]:(g.line?[g.line]:[]),
              stops:[],
              from:fromLbl,
              to:toLbl,
              departurePoint:{lat:aC[1],lon:aC[0],latitude:aC[1],longitude:aC[0],label:fromLbl},
              arrivalPoint:{lat:bC[1],lon:bC[0],latitude:bC[1],longitude:bC[0],label:toLbl},
              arrivalLatLon:{lat:bC[1],lon:bC[0]},
              departureTime:depIso,
              arrivalTime:arrIso,
              durationMinutes:durMin,
              ...(g.mode==='walking'?{distanceMeters:Math.round(g.meters),steps:g.steps,verified:true}:{
                operator:(g.operator?g.operator+' · ':'')+(lang==='en'?'estimated local schedule':'orar local orientativ'),
                localScheduleEstimated:true
              }),
              coordinates:decimateWalkCoords(g.coords,180),
              geometryAvailable:true
            };
          });
          const sMs=Date.parse(built[0].departureTime||'');
          const eMs=Date.parse(built.at(-1).arrivalTime||'');
          if((earliestStartMs===null||sMs>=earliestStartMs)&&(latestArrivalMs===null||eMs<=latestArrivalMs)){
            return built;
          }
        }
      }
    }catch{}
  }
  return null;
}

// Lightweight direct Oracle urban transit lookup (1 Oracle subrequest + <=2 cached Geoapify walk calls),
// avoiding the 8x walk amplification of full handleBackendRequest localPlanner inside Cloudflare's 50-subrequest budget.
async function planDirectRomanianUrbanSegment(env,fromPt,toPt,{
  departureAtMs,latestArrivalMs=null,earliestStartMs=null,lang='ro',fetchImpl=defaultFetch,inflight=null
}={}){
  if(!romanianUrbanRegion(fromPt,toPt,{verifiedCountry:'RO'}))return null;
  if(!(typeof env?.RO_URBAN_VPC?.fetch==='function'||env?.RO_URBAN_API_URL)||
     String(env?.RO_URBAN_API_TOKEN||'').trim().length<32)return null;
  const candidateWindows=latestArrivalMs!==null
    ?[departureAtMs,Math.max(earliestStartMs??0,latestArrivalMs-85*60000)]
        .filter((t,i,arr)=>Number.isFinite(t)&&(i===0||Math.abs(t-arr[0])>=15*60000))
    :[departureAtMs];
  let scored=[];
  let routeOnlyPick=null;
  for(const windowMs of candidateWindows){
    const bucketKey='urban:'+[fromPt.latitude.toFixed(4),fromPt.longitude.toFixed(4),
      toPt.latitude.toFixed(4),toPt.longitude.toFixed(4),Math.floor(windowMs/600000)].join('|');
    const oracleRes=await withInflight(inflight,bucketKey,()=>planRomanianUrbanViaOracle(env,{
      from:fromPt,to:toPt,departureAt:new Date(windowMs).toISOString(),limit:8,verifiedCountry:'RO',maxStraightLineMeters:950
    },{fetchImpl}));
    if(!oracleRes||oracleRes.status==='feed_not_loaded')break;
    if(oracleRes.status==='route_only'){
      for(const j of Array.isArray(oracleRes.journeys)?oracleRes.journeys:[]){
        const legs=Array.isArray(j?.legs)?j.legs:[];
        const aPt=toLatLon(j?.access||legs[0]?.departurePoint);
        const ePt=toLatLon(j?.egress||legs.at(-1)?.arrivalPoint||legs.at(-1)?.arrivalLatLon);
        if(legs.length&&aPt&&ePt){routeOnlyPick={j,aPt,ePt};break;}
      }
      break;
    }
    if(!Array.isArray(oracleRes.journeys)||!oracleRes.journeys.length)continue;
    scored=oracleRes.journeys.map(j=>{
      const legs=Array.isArray(j.legs)?j.legs:[];
      if(!legs.length)return null;
      const firstDep=Date.parse(legs[0].departureTime||'');
      const lastArr=Date.parse(legs.at(-1).arrivalTime||j.arrivalDateTime||'');
      if(!Number.isFinite(firstDep)||!Number.isFinite(lastArr))return null;
      const aPt=toLatLon(j.access||legs[0].departurePoint);
      const ePt=toLatLon(j.egress||legs.at(-1).arrivalPoint||legs.at(-1).arrivalLatLon);
      if(!aPt||!ePt)return null;
      const estWalkA=Math.ceil((pointDistanceMeters(fromPt,aPt)*1.35)/75);
      const estWalkE=Math.ceil((pointDistanceMeters(ePt,toPt)*1.35)/75);
      const estStart=firstDep-estWalkA*60000;
      const estEnd=lastArr+estWalkE*60000;
      if(earliestStartMs!==null&&estStart<earliestStartMs)return null;
      if(latestArrivalMs!==null&&estEnd>latestArrivalMs)return null;
      return {j,aPt,ePt,firstDep,lastArr,estStart,estEnd};
    }).filter(Boolean).sort((a,b)=>
      latestArrivalMs!==null?(b.estEnd-a.estEnd||b.estStart-a.estStart):(a.estEnd-b.estEnd||a.estStart-b.estStart)
    );
    if(scored.length)break;
  }
  if(!scored.length&&routeOnlyPick){
    const {j,aPt,ePt}=routeOnlyPick;
    const rawLegs=j.legs;
    const rideTotalMin=Math.max(6*rawLegs.length,Math.ceil(pointDistanceMeters(aPt,ePt)/290)+4*rawLegs.length);
    const estWalkAMin=Math.max(2,Math.ceil((pointDistanceMeters(fromPt,aPt)*1.35)/72));
    const estWalkEMin=Math.max(2,Math.ceil((pointDistanceMeters(ePt,toPt)*1.35)/72));
    const waitMin=8;
    const vehStartMs=latestArrivalMs!==null
      ?(latestArrivalMs-(estWalkEMin+4+rideTotalMin)*60000)
      :((earliestStartMs??departureAtMs??Date.now())+(estWalkAMin+waitMin)*60000);
    const perLegMin=Math.max(5,Math.ceil(rideTotalMin/rawLegs.length));
    let curMs=vehStartMs;
    const timedLegs=rawLegs.map(l=>{
      const dIso=new Date(curMs).toISOString();
      curMs+=perLegMin*60000;
      const aIso=new Date(curMs).toISOString();
      curMs+=3*60000;
      return {
        ...l,
        departureTime:dIso,
        arrivalTime:aIso,
        durationMinutes:perLegMin,
        operator:(l.operator?l.operator+' · ':'')+(lang==='en'?'GTFS local line (indicative headway)':'linie locală GTFS (frecvență orientativă)'),
        localScheduleEstimated:true
      };
    });
    const firstDep=Date.parse(timedLegs[0].departureTime);
    const lastArr=Date.parse(timedLegs.at(-1).arrivalTime);
    scored=[{
      j:{...j,legs:timedLegs},aPt,ePt,firstDep,lastArr,
      estStart:firstDep-estWalkAMin*60000,estEnd:lastArr+estWalkEMin*60000
    }];
  }
  if(!scored.length)return null;

  const pick=scored[0];
  const vLegs=pick.j.legs.map((l,i,arr)=>({
    ...l,
    lineNames:Array.isArray(l?.lineNames)?l.lineNames:[],
    stops:Array.isArray(l?.stops)?l.stops:[],
    ...(i===0?{departurePoint:{lat:pick.aPt.latitude,lon:pick.aPt.longitude,latitude:pick.aPt.latitude,longitude:pick.aPt.longitude,label:String(l.from||pick.j.access?.stop_name||'')}}:{}),
    ...(i===arr.length-1?{arrivalPoint:{lat:pick.ePt.latitude,lon:pick.ePt.longitude,latitude:pick.ePt.latitude,longitude:pick.ePt.longitude,label:String(l.to||pick.j.egress?.stop_name||'')},arrivalLatLon:{lat:pick.ePt.latitude,lon:pick.ePt.longitude}}:{})
  }));
  const [wAccess,wEgress]=await Promise.all([
    pointDistanceMeters(fromPt,pick.aPt)>=20
      ?buildVerifiedWalkingLeg(env,fromPt,{...pick.aPt,label:String(vLegs[0].from||pick.j.access?.stop_name||'Stație')},{
          arrivalTime:vLegs[0].departureTime,lang,fetchImpl,inflight
        })
      :Promise.resolve(null),
    pointDistanceMeters(pick.ePt,toPt)>=20
      ?buildVerifiedWalkingLeg(env,{...pick.ePt,label:String(vLegs.at(-1).to||pick.j.egress?.stop_name||'Stație')},toPt,{
          departureTime:vLegs.at(-1).arrivalTime,lang,fetchImpl,inflight
        })
      :Promise.resolve(null)
  ]);
  if(pointDistanceMeters(fromPt,pick.aPt)>120&&!wAccess)return null;
  if(pointDistanceMeters(pick.ePt,toPt)>120&&!wEgress)return null;
  const full=[...(wAccess?[wAccess]:[]),...vLegs,...(wEgress?[wEgress]:[])];
  const sMs=Date.parse(full[0].departureTime||'');
  const eMs=Date.parse(full.at(-1).arrivalTime||'');
  if(earliestStartMs!==null&&sMs<earliestStartMs)return null;
  if(latestArrivalMs!==null&&eMs>latestArrivalMs)return null;
  return full;
}

export async function planRomanianAirportOrUrbanConnection(env,fromPoint,toPoint,{
  departureAt=null,latestArrival=null,lang='ro',fetchImpl=defaultFetch
}={}){
  const rawFrom=toLatLon(fromPoint),rawTo=toLatLon(toPoint);
  if(!rawFrom||!rawTo||!inRomaniaApprox(rawFrom)||!inRomaniaApprox(rawTo))return null;
  const dist=pointDistanceMeters(rawFrom,rawTo);
  if(!Number.isFinite(dist)||dist<80||dist>48000)return null;
  const fromSnap=snapRomanianAirportTerminal({...fromPoint,...rawFrom,label:String(fromPoint?.label||fromPoint?.name||'Plecarea')});
  const toSnap=snapRomanianAirportTerminal({...toPoint,...rawTo,label:String(toPoint?.label||toPoint?.name||'Destinația')});
  const earliestStartMs=departureAt&&Number.isFinite(Date.parse(departureAt))?Date.parse(departureAt):Date.now();
  const latestArrivalMs=latestArrival&&Number.isFinite(Date.parse(latestArrival))?Date.parse(latestArrival):null;
  const departureAtMs=latestArrivalMs!==null?Math.max(earliestStartMs,latestArrivalMs-75*60000):earliestStartMs;
  const inflight=new Map();
  // Henri Coandă (OTP) has a documented 24/7 airport train to Bucharest North
  // (~40 min headway, ~20 min ride; official source bucharestairports.ro,
  // checked 29 Nov 2026). When one end is OTP and the other lies near Gara de
  // Nord, prefer that rail shuttle over approximated bus alternatives, then
  // cover the city side with the urban planners (or an explicit unverified
  // stage when they fail). Headway-based times stay marked indicative.
  const BUCHAREST_NORTH={latitude:44.4465,longitude:26.0866,label:lang==='en'?'Bucharest North (Gara de Nord)':'București Nord (Gara de Nord)'};
  const isOtpPoint=p=>String(p?.iata||'')==='OTP'||/henri\s*coand/i.test(String(p?.label||p?.name||''));
  const nearNorth=p=>{
    const q=toLatLon(p);
    return q&&pointDistanceMeters(q,BUCHAREST_NORTH)<=40000;
  };
  const railShuttleLegs=(airportPt,cityPt,towardAirport)=>{
    const fromPt=towardAirport?BUCHAREST_NORTH:airportPt;
    const toPt=towardAirport?airportPt:BUCHAREST_NORTH;
    const waitMin=12,rideMin=20;
    const depMs=latestArrivalMs!==null&&towardAirport
      ?latestArrivalMs-rideMin*60000-waitMin*60000
      :Math.max(earliestStartMs,departureAtMs);
    const arrMs=depMs+rideMin*60000;
    const fromLabel=String(fromPt.label||'').slice(0,120);
    const toLabel=String(toPt.label||'').slice(0,120);
    return [{
      mode:'train',lineNames:[],stops:[],
      from:fromLabel,to:toLabel,
      departurePoint:{lat:fromPt.latitude,lon:fromPt.longitude,latitude:fromPt.latitude,longitude:fromPt.longitude,label:fromLabel},
      arrivalPoint:{lat:toPt.latitude,lon:toPt.longitude,latitude:toPt.latitude,longitude:toPt.longitude,label:toLabel},
      arrivalLatLon:{lat:toPt.latitude,lon:toPt.longitude},
      departureTime:new Date(depMs).toISOString(),
      arrivalTime:new Date(arrMs).toISOString(),
      durationMinutes:rideMin,
      operator:(lang==='en'
        ?'CFR Călători · airport train, nonstop ~40 min headway (indicative schedule)'
        :'CFR Călători · tren aeroport, nonstop la ~40 min (orar orientativ)'),
      localScheduleEstimated:true,
      coordinates:[[fromPt.longitude,fromPt.latitude],[toPt.longitude,toPt.latitude]],
      geometryAvailable:false
    }];
  };
  const otpRailRoute=(()=>{
    if(isOtpPoint(fromSnap)&&nearNorth(toSnap))return {airport:fromSnap,city:toSnap,towardAirport:false};
    if(isOtpPoint(toSnap)&&nearNorth(fromSnap))return {airport:toSnap,city:fromSnap,towardAirport:true};
    return null;
  })();
  // Verified scheduled data always wins: direct GTFS first, then the OSM
  // fallback; the documented OTP rail shuttle (with its indicative headway
  // times) is the intermediate fallback when no scheduled city connection
  // resolves, and the final resort is an explicit unverified stage.
  let legs=await planDirectRomanianUrbanSegment(env,fromSnap,toSnap,{
    departureAtMs,latestArrivalMs,earliestStartMs,lang,fetchImpl,inflight
  }).catch(()=>null);
  if(!legs?.length&&dist>=1200){
    const fallbackEnv=env?.GEOAPIFY_API_KEY?{...env,RO_OSM_URBAN_FALLBACK:'true'}:env;
    legs=await planOsmUrbanTransitSegment(fallbackEnv,fromSnap,toSnap,{
      latestArrivalMs,earliestStartMs,lang,fetchImpl,inflight
    }).catch(()=>null);
  }
  if(!legs?.length&&otpRailRoute){
    const {city,towardAirport}=otpRailRoute;
    let citySide=await planDirectRomanianUrbanSegment(env,BUCHAREST_NORTH,city,{
      departureAtMs:latestArrivalMs!==null&&!towardAirport
        ?Math.max(earliestStartMs,latestArrivalMs-40*60000):Math.max(earliestStartMs,departureAtMs+30*60000),
      latestArrivalMs:towardAirport?latestArrivalMs:null,
      earliestStartMs,lang,fetchImpl,inflight
    }).catch(()=>null);
    if(!citySide?.length&&pointDistanceMeters(toLatLon(BUCHAREST_NORTH),toLatLon(city))>=1200){
      const fallbackEnv=env?.GEOAPIFY_API_KEY?{...env,RO_OSM_URBAN_FALLBACK:'true'}:env;
      citySide=await planOsmUrbanTransitSegment(fallbackEnv,BUCHAREST_NORTH,city,{
        latestArrivalMs:towardAirport?latestArrivalMs:null,
        earliestStartMs,lang,fetchImpl,inflight
      }).catch(()=>null);
    }
    legs=[
      ...(towardAirport?[...(citySide||[]),...railShuttleLegs(otpRailRoute.airport,city,true)]:
        [...railShuttleLegs(otpRailRoute.airport,city,false),...(citySide||[])]),
      ...((citySide?.length)?[]:unverifiedAnchorLeg(towardAirport?city:BUCHAREST_NORTH,towardAirport?BUCHAREST_NORTH:city,lang))
    ];
    if(!legs.length)legs=null;
  }
  if(!legs?.length)return null;
  // Unverified anchor stages carry no clock: journey-level times come from the
  // first/last leg that actually has one, never from an invented estimate.
  const startDateTime=legs.map(l=>l.departureTime).find(Boolean);
  const arrivalDateTime=[...legs].reverse().map(l=>l.arrivalTime).find(Boolean);
  const durationMinutes=startDateTime&&arrivalDateTime&&Number.isFinite(Date.parse(startDateTime))&&
   Number.isFinite(Date.parse(arrivalDateTime))?
   Math.max(1,Math.round((Date.parse(arrivalDateTime)-Date.parse(startDateTime))/60000)):null;
  if(!durationMinutes)return null;
  return {
    provider:'Romania Urban Transit',
    time_zone:'Europe/Bucharest',
    startDateTime,
    arrivalDateTime,
    durationMinutes,
    scheduled:true,
    unverifiedStages:legs.some(l=>l.unverifiedConnection===true),
    legs
  };
}

// Give each returned vehicle class a chance at verified door connections
// before spending the shared enrichment budget on more of the fastest class.
// Output order is preserved by the caller through origIdx.
export function prioritizeRomanianEnrichment(journeys,maxEnrich=8){
 const category=j=>{
  const modes=new Set((j?.legs||[]).map(l=>String(l?.mode||'').toLowerCase()));
  const rail=[...modes].some(m=>/^(?:train|rail)$/.test(m));
  const road=[...modes].some(m=>/^(?:bus|coach|minibus)$/.test(m));
  return rail&&road?'mixed':rail?'rail':road?'road':'other';
 };
 const sorted=journeys.map((journey,origIdx)=>({journey,origIdx,
  dur:Number.isFinite(Number(journey?.durationMinutes))?Number(journey.durationMinutes):99999
 })).sort((a,b)=>a.dur-b.dur||a.origIdx-b.origIdx);
 const seen=new Set(),first=[],rest=[];
 for(const item of sorted){const key=category(item.journey);if(seen.has(key))rest.push(item);else{seen.add(key);first.push(item);}}
 return [...first,...rest].slice(0,Math.max(1,Math.min(10,maxEnrich)));
}

export async function enrichRomanianDoorToDoorJourneys(env,journeys,{
  originPoint=null,destinationPoint=null,originCity='',destinationCity='',
  localPlanner=null,lang='ro',maxEnrich=8,maxSubrequests=36,fetchImpl=defaultFetch
}={}){
  if(!Array.isArray(journeys)||!journeys.length)return journeys;
  const inflight=new Map();
  let subrequests=0;
  const budgetedFetch=async(input,init)=>{
    if(subrequests>=maxSubrequests)throw new Error('ro_door_subrequest_budget');
    subrequests++;
    return fetchImpl(input,init);
  };
  try{
  const origRaw=validPoint(originPoint)&&inRomaniaApprox(toLatLon(originPoint))
    ?{...originPoint,...toLatLon(originPoint),label:String(originPoint.label||originPoint.name||originCity||'Plecarea').trim(),city:originPoint.city||originCity,country_code:'RO'}
    :null;
  const destRaw=validPoint(destinationPoint)&&inRomaniaApprox(toLatLon(destinationPoint))
    ?{...destinationPoint,...toLatLon(destinationPoint),label:String(destinationPoint.label||destinationPoint.name||destinationCity||'Destinația').trim(),city:destinationPoint.city||destinationCity,country_code:'RO'}
    :null;
  const orig=origRaw?snapRomanianAirportTerminal(origRaw):null;
  const dest=destRaw?snapRomanianAirportTerminal(destRaw):null;
  if(!orig&&!dest)return journeys;

  const prioritized=prioritizeRomanianEnrichment(journeys,maxEnrich);

  const enrichOne=async(journey,priorityRank)=>{
    const rawLegs=Array.isArray(journey?.legs)?journey.legs:[];
    if(!rawLegs.length)return journey;

    const mappedIntercity=await Promise.all(rawLegs.map(async(leg,idx)=>{
      const isFirst=idx===0,isLast=idx===rawLegs.length-1;
      const [fromResolved,toResolved]=await Promise.all([
        resolveRomanianIntercityStop(env,{
          rawName:leg.from,locality:leg.fromLocality||(isFirst?originCity:''),
          cityHint:isFirst?originCity:'',anchorPoint:isFirst?orig:null,
          mode:leg.mode,railReplacement:leg.railReplacement===true,
          sourceStopRef:leg.fromSourceStopRef,fetchImpl:budgetedFetch,inflight
        }),
        resolveRomanianIntercityStop(env,{
          rawName:leg.to,locality:leg.toLocality||(isLast?destinationCity:''),
          cityHint:isLast?destinationCity:'',anchorPoint:isLast?dest:null,
          mode:leg.mode,railReplacement:leg.railReplacement===true,
          sourceStopRef:leg.toSourceStopRef,fetchImpl:budgetedFetch,inflight
        })
      ]);
      return {
        ...leg,
        lineNames:Array.isArray(leg?.lineNames)?leg.lineNames:[],
        stops:Array.isArray(leg?.stops)?leg.stops:[],
        ...(fromResolved?{departurePoint:{lat:fromResolved.latitude,lon:fromResolved.longitude,
          latitude:fromResolved.latitude,longitude:fromResolved.longitude,label:fromResolved.label}}:{}),
        ...(toResolved?{arrivalPoint:{lat:toResolved.latitude,lon:toResolved.longitude,
          latitude:toResolved.latitude,longitude:toResolved.longitude,label:toResolved.label},
          arrivalLatLon:{lat:toResolved.latitude,lon:toResolved.longitude}}:{})
      };
    }));

    const firstLeg=mappedIntercity[0];
    const lastLeg=mappedIntercity.at(-1);
    const boardingPt=toLatLon(firstLeg?.departurePoint);
    const alightingPt=toLatLon(lastLeg?.arrivalPoint||lastLeg?.arrivalLatLon);
    const firstDepMs=Date.parse(firstLeg?.departureTime||'');
    const lastArrMs=Date.parse(lastLeg?.arrivalTime||'');

    // An intercity endpoint that refuses to resolve to coordinates (unknown
    // terminal name, geocoder outage) must not silently delete the door stage.
    // Fall back to the endpoint's city center — a real, in-country location —
    // and keep the stage explicitly unverified. If even the city is unknown,
    // the stage survives as a label-only unverified connection.
    const unresolvedStopFallback=async(rawLabel,cityHint,anchor)=>{
      const parsed=parseBiloStopLabel(rawLabel,'',cityHint||'');
      const city=parsed.city||cityHint||'';
      if(!city)return null;
      const center=await resolveCityCenter(env,city,anchor,budgetedFetch,inflight);
      return center?{latitude:center.latitude,longitude:center.longitude,
        label:parsed.displayLabel||rawLabel,country_code:'RO',unverifiedStop:true}:null;
    };
    const unverifiedDoorLeg=(fromLabel,toLabel)=>[{
      mode:'transit',from:String(fromLabel||'').slice(0,120),to:String(toLabel||'').slice(0,120),
      operator:lang==='en'?'Local transport · not yet verified':'Transport local · încă neverificat',
      unverifiedConnection:true,stops:[],lineNames:[],localScheduleEstimated:true}];

    const accessPromise=(async()=>{
      if(!orig)return [];
      let boardingPtRes=boardingPt;
      // The anchor is deliberately null: the endpoint's own address must not
      // be reused as a stand-in city center (that would collapse the access
      // stage onto the door and silently drop it).
      if(!boardingPtRes)boardingPtRes=await unresolvedStopFallback(
        firstLeg.from,firstLeg.fromLocality||(firstLeg===mappedIntercity[0]?originCity:''),null);
      if(!boardingPtRes)return unverifiedDoorLeg(orig.label,firstLeg.from);
      const dist=pointDistanceMeters(orig,boardingPtRes);
      if(dist<=65)return [];
      const boardingTarget={...boardingPtRes,label:firstLeg.from,country_code:'RO'};
      if(!Number.isFinite(firstDepMs)){
        // Without a provider departure clock the time-anchored planners cannot
        // run; the access stage must still reach the boarding stop as an
        // explicitly unverified connection instead of vanishing.
        return unverifiedAnchorLeg(orig,boardingTarget,lang);
      }
      const latestArrMs=firstDepMs-6*60000;
      const nowMs=Date.now();
      let plannedLegs=[];
      if(typeof localPlanner==='function'&&latestArrMs>nowMs+4*60000){
        try{
          const searchTimes=[latestArrMs-55*60000,latestArrMs-95*60000]
            .map(t=>Math.max(nowMs,t))
            .filter((t,i,arr)=>t<latestArrMs-4*60000&&(i===0||Math.abs(t-arr[0])>=15*60000));
          if(searchTimes.length){
            const samples=await Promise.allSettled(searchTimes.map(t=>
              localPlanner(env,orig,boardingTarget,4,{departureAt:new Date(t).toISOString(),allowWalking:false})
            ));
            const materialized=samples
              .flatMap(s=>s.status==='fulfilled'&&Array.isArray(s.value?.journeys)?s.value.journeys:[])
              .map(j=>materializeLocalJourneyLegs(j,orig,boardingTarget))
              .filter(m=>m&&m.startMs>=nowMs-120000&&m.endMs<=latestArrMs)
              .sort((a,b)=>b.endMs-a.endMs||b.startMs-a.startMs);
            if(materialized.length)plannedLegs=materialized[0].legs;
          }
        }catch{}
      }
      // Sequential fallback: even when a local planner answered without usable
      // legs, the urban transit planners must still be tried before walking.
      if(!plannedLegs.length&&priorityRank<8&&latestArrMs>nowMs+4*60000){
        try{
          const urbanLegs=await planDirectRomanianUrbanSegment(env,orig,boardingTarget,{
            departureAtMs:Math.max(nowMs,latestArrMs-50*60000),
            latestArrivalMs:latestArrMs,earliestStartMs:nowMs-120000,lang,fetchImpl:budgetedFetch,inflight
          });
          if(urbanLegs?.length)plannedLegs=urbanLegs;
          if(!plannedLegs.length&&dist>=1350){
            const osmLegs=await planOsmUrbanTransitSegment(env,orig,boardingTarget,{
              latestArrivalMs:latestArrMs,earliestStartMs:nowMs-120000,lang,fetchImpl:budgetedFetch,inflight
            });
            if(osmLegs?.length)plannedLegs=osmLegs;
          }
        }catch{}
      }
      if(plannedLegs.length)return plannedLegs;
      const walkLeg=await buildVerifiedWalkingLeg(env,orig,boardingTarget,{
        arrivalTime:new Date(latestArrMs).toISOString(),lang,fetchImpl:budgetedFetch,inflight
      });
      if(walkLeg)return [walkLeg];
      // No verified walk either: the boarding stop stays far from the door,
      // so the honest completion is an unverified local-transport stage.
      return unverifiedAnchorLeg(orig,boardingTarget,lang);
    })();

    const egressPromise=(async()=>{
      if(!dest)return [];
      const dist=alightingPt?pointDistanceMeters(alightingPt,dest):Infinity;
      if(dist<=65)return [];
      // No resolved arrival stop: the egress still runs from the arrival city
      // center, and when even that fails the stage is kept as a label-only
      // unverified connection — the itinerary never strands at the station.
      const alightingSource=alightingPt
        ?{...alightingPt,label:lastLeg.to,country_code:'RO'}
        :await unresolvedStopFallback(lastLeg.to,
          lastLeg.toLocality||(lastLeg===mappedIntercity.at(-1)?destinationCity:''),null);
      if(!alightingSource)return unverifiedDoorLeg(lastLeg.to,dest.label);
      if(!Number.isFinite(lastArrMs)){
        // No provider arrival clock on the final intercity leg (variant-specific
        // data gaps): the door stage is still appended as an explicitly
        // unverified connection, so the itinerary never strands at the station.
        return unverifiedAnchorLeg(alightingSource,dest,lang);
      }
      let plannedLegs=[];
      if(typeof localPlanner==='function'){
        try{
          const egressAtMs=Math.max(Date.now(),lastArrMs+6*60000);
          const egressRes=await localPlanner(env,alightingSource,dest,4,{
            departureAt:new Date(egressAtMs).toISOString(),allowWalking:false
          });
          const materialized=(Array.isArray(egressRes?.journeys)?egressRes.journeys:[])
            .map(j=>materializeLocalJourneyLegs(j,alightingSource,dest))
            .filter(m=>m&&m.startMs>=lastArrMs+4*60000)
            .sort((a,b)=>a.endMs-b.endMs||a.startMs-b.startMs);
          if(materialized.length)plannedLegs=materialized[0].legs;
        }catch{}
      }
      // Sequential fallback: a local planner without usable egress legs must
      // not collapse the last mile to a long verified walk without trying the
      // urban transit planners first.
      if(!plannedLegs.length&&priorityRank<8){
        try{
          const urbanLegs=await planDirectRomanianUrbanSegment(env,alightingSource,dest,{
            departureAtMs:Math.max(Date.now(),lastArrMs+6*60000),
            earliestStartMs:lastArrMs+4*60000,lang,fetchImpl:budgetedFetch,inflight
          });
          if(urbanLegs?.length)plannedLegs=urbanLegs;
          if(!plannedLegs.length&&dist>=1350){
            const osmLegs=await planOsmUrbanTransitSegment(env,alightingSource,dest,{
              earliestStartMs:lastArrMs+4*60000,lang,fetchImpl:budgetedFetch,inflight
            });
            if(osmLegs?.length)plannedLegs=osmLegs;
          }
        }catch{}
      }
      if(plannedLegs.length)return plannedLegs;
      const walkLeg=await buildVerifiedWalkingLeg(env,alightingSource,dest,{
        departureTime:new Date(lastArrMs+5*60000).toISOString(),lang,fetchImpl:budgetedFetch,inflight
      });
      if(walkLeg)return [walkLeg];
      // Same rule on arrival: never strand the traveler at the station.
      return unverifiedAnchorLeg(alightingSource,dest,lang);
    })();

    const [accessLegs,egressLegs]=await Promise.all([accessPromise,egressPromise]);
    const allLegs=[...accessLegs,...mappedIntercity,...egressLegs];
    const hasCoords=allLegs.some(l=>validPoint(l.departurePoint)||validPoint(l.arrivalPoint||l.arrivalLatLon));
    if(!hasCoords)return journey;

    const firstVehicle=allLegs.find(l=>l.unverifiedConnection!==true&&!/^(?:walking|walk|foot|pedestrian)$/i.test(String(l.mode||'')))||firstLeg;
    const fvPt=toLatLon(firstVehicle?.departurePoint);
    const startDateTime=allLegs[0]?.departureTime||journey.startDateTime;
    const arrivalDateTime=allLegs.at(-1)?.arrivalTime||journey.arrivalDateTime;
    const totalMinutes=Math.max(1,Math.round((Date.parse(arrivalDateTime)-Date.parse(startDateTime))/60000));
    const initialWalk=/^(?:walking|walk|foot|pedestrian)$/i.test(String(allLegs[0]?.mode||''));

    return {
      ...journey,
      legs:allLegs,
      startDateTime,
      arrivalDateTime,
      durationMinutes:Number.isFinite(totalMinutes)?totalMinutes:journey.durationMinutes,
      ...(fvPt?{
        boarding_stop:{
          latitude:fvPt.latitude,
          longitude:fvPt.longitude,
          label:String(firstVehicle.from||''),
          departure_time:firstVehicle.departureTime
        },
        firstVehicleDepartureTime:firstVehicle.departureTime
      }:{}),
      ...(initialWalk&&Number.isFinite(allLegs[0]?.durationMinutes)?{
        walkToFirstStopMinutes:Math.ceil(allLegs[0].durationMinutes),
        accessWalkDistanceMeters:allLegs[0].distanceMeters??null,
        accessWalkVerified:Array.isArray(allLegs[0].coordinates)&&allLegs[0].coordinates.length>=2
      }:{}),
      door_to_door_mapped:true
    };
  };

  const out=[...journeys];
  const wave1=prioritized.slice(0,2);
  const wave2=prioritized.slice(2);
  const res1=await Promise.all(wave1.map((item,i)=>enrichOne(item.journey,i)));
  wave1.forEach((item,i)=>{out[item.origIdx]=res1[i];});
  if(wave2.length){
    const res2=await Promise.all(wave2.map((item,i)=>enrichOne(item.journey,i+2)));
    wave2.forEach((item,i)=>{out[item.origIdx]=res2[i];});
  }

  return out;
  }catch{return journeys;}
}
