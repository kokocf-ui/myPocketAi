// Source values are displayed once. Hourly detail is a separate app screen,
// not a hidden block appended after every day of a weekly overview.
export function weatherForecastDays(weather){
 const groups=new Map();
 for(const group of weather.hourly_by_day||[])if(group?.date)groups.set(group.date,Array.isArray(group.hours)?group.hours:[]);
 if(Array.isArray(weather.hourly)&&weather.date)groups.set(weather.date,weather.hourly);
 const days=Array.isArray(weather.days)&&weather.days.length?weather.days:[{...weather,date:weather.date}];
 return days.filter(d=>/^\d{4}-\d{2}-\d{2}$/.test(d?.date||'')).map(d=>({...d,hours:groups.get(d.date)||[]}));
}
export function showWeatherForecast(weather,summary='',selectedDate=null){
 const lang=state.language||'ro',ro=lang==='ro';
 const days=weatherForecastDays(weather),host=document.createElement('div');
 host.className=selectedDate?'weather-hourly-screen':'weather-overview-screen';
 host.style.cssText='display:flex;flex-direction:column;gap:12px;min-width:0';
 const fmt=(value,suffix='')=>Number.isFinite(value)?new Intl.NumberFormat(lang,{maximumFractionDigits:1}).format(value)+suffix:'—';
 const dateLabel=(date,short=false)=>{try{return new Intl.DateTimeFormat(lang,{weekday:short?'short':'long',day:'2-digit',month:'2-digit',timeZone:'UTC'}).format(new Date(date+'T12:00:00Z'))}catch{return date}};
 const icon=code=>!Number.isFinite(code)?'🌡️':code===0?'☀️':code<=3?'⛅':code===45||code===48?'🌫️':code>=51&&code<=67?'🌧️':code>=71&&code<=77?'❄️':code>=80&&code<=82?'🌦️':code>=95?'⛈️':'☁️';
 const button=(text,action)=>{const b=document.createElement('button');b.type='button';b.className='transit-choice-action';b.textContent=text;b.style.cssText='min-height:48px;touch-action:manipulation;cursor:pointer';b.onclick=action;return b};
 const location=document.createElement('p');location.className='weather-location';location.textContent=String(weather.location||'')+' · '+String(weather.timezone||'');host.append(location);
 if(selectedDate){
  const index=Math.max(0,days.findIndex(d=>d.date===selectedDate)),day=days[index];
  if(!day)return showWeatherForecast(weather,summary);
  const tabs=document.createElement('nav');tabs.className='weather-day-tabs';tabs.setAttribute('aria-label',ro?'Zilele prognozei':'Forecast days');tabs.style.cssText='display:flex;flex-wrap:wrap;gap:6px;position:sticky;top:0;background:#0c293c;padding:6px 0;z-index:1';
  for(const d of days){const tab=button(dateLabel(d.date,true),()=>showWeatherForecast(weather,summary,d.date));tab.style.flex='1 0 70px';tab.setAttribute('aria-current',d.date===day.date?'date':'false');tabs.append(tab)}
  const title=document.createElement('h3');title.className='weather-selected-day';title.textContent=dateLabel(day.date);host.append(tabs,title);
  const grid=document.createElement('div');grid.className='weather-hours-grid';grid.style.cssText='display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px';
  for(const h of day.hours){
   const cell=document.createElement('article');cell.className='weather-hour-card';cell.style.cssText='border:1px solid #53798b;border-radius:10px;padding:10px;min-width:0;text-align:center';
   const label=document.createElement('div');label.textContent=String(h.time||'')+' '+icon(h.weather_code)+' '+fmt(h.temperature,'°C');
   const rain=document.createElement('div');rain.textContent='💧 '+fmt(h.precipitation_probability,'%')+' · '+fmt(h.precipitation_mm,' mm');
   const wind=document.createElement('div');wind.textContent='💨 '+fmt(h.wind_kmh,' km/h');cell.append(label,rain,wind);grid.append(cell);
  }
  if(!day.hours.length){const empty=document.createElement('p');empty.textContent=ro?'Datele orare nu sunt disponibile pentru această zi.':'Hourly data is unavailable for this day.';host.append(empty)}
  host.append(grid);
  const paging=document.createElement('nav');paging.className='weather-day-paging';paging.style.cssText='display:flex;justify-content:space-between;gap:8px';
  const prev=button(ro?'← Ziua precedentă':'← Previous day',()=>showWeatherForecast(weather,summary,days[index-1].date));prev.disabled=index===0;
  const next=button(ro?'Ziua următoare →':'Next day →',()=>showWeatherForecast(weather,summary,days[index+1].date));next.disabled=index===days.length-1;paging.append(prev,next);host.append(paging);
  openStandaloneChoicePanel(host,dialogText('Vremea pe ore','Hourly forecast'),{keepOpen:true,onBack:()=>showWeatherForecast(weather,summary)});
  return;
 }
 if(days.length){
  const lows=days.map(d=>d.minimum).filter(Number.isFinite),highs=days.map(d=>d.maximum).filter(Number.isFinite),min=Math.min(...lows),max=Math.max(...highs),span=Math.max(1,max-min);
  for(const d of days){
   const row=button('',()=>showWeatherForecast(weather,summary,d.date));row.className='transit-choice-action weather-day-card';row.style.cssText+=';text-align:left;padding:12px;border:1px solid #53798b;border-radius:12px;display:flex;flex-direction:column;gap:9px';row.setAttribute('aria-label',dateLabel(d.date)+(ro?' — detalii pe ore':' — hourly details'));
   const top=document.createElement('strong');top.textContent=dateLabel(d.date,true)+' · '+fmt(d.minimum)+'…'+fmt(d.maximum,'°C');
   const bar=document.createElement('div');bar.className='weather-temperature-track';bar.style.cssText='height:8px;border-radius:6px;background:#123247;position:relative;overflow:hidden;width:100%';
   if(Number.isFinite(d.minimum)&&Number.isFinite(d.maximum)){
    const fill=document.createElement('div');fill.style.cssText='position:absolute;height:100%;border-radius:6px;background:linear-gradient(90deg,#3aa7c9,#f2b45c);left:'+Math.max(0,(d.minimum-min)/span*100)+'%;width:'+Math.max(2,(d.maximum-d.minimum)/span*100)+'%';bar.append(fill);
   }
   const meta=document.createElement('span');meta.textContent=icon(d.weather_code)+' · ☔ '+fmt(d.precipitation_probability,'%')+' · '+fmt(d.precipitation_mm,' mm')+' · 💨 '+fmt(d.wind_max,' km/h');
   row.append(top,bar,meta);host.append(row);
  }
 }
 // The backend supplies a short summary separately from its text/export format.
 const note=document.createElement('p');note.className='weather-summary';note.style.whiteSpace='pre-wrap';note.textContent=weather.summary||(days.length>1?'':summary);if(note.textContent)host.append(note);
 const source=document.createElement('p');source.className='weather-source';source.textContent=weather.source_note||(String(weather.provider||'Open-Meteo')+' · '+(ro?'Date preluate: ':'Retrieved: ')+String(weather.retrieved_at||''));host.append(source);
 if(days.some(d=>d.hours.length))host.append(button(dialogText('🌦️ Vezi prognoza pe ore','🌦️ View hourly forecast'),()=>showWeatherForecast(weather,summary,days.find(d=>d.hours.length).date)));
 openStandaloneChoicePanel(host,dialogText('Prognoză meteo','Weather forecast'),{keepOpen:true});
}
export const WEATHER_FORECAST_UI_SCRIPT=[weatherForecastDays,showWeatherForecast].map(fn=>'var '+fn.name+'='+fn.toString()+';').join('\n');
