// Relative dates for weather requests: weekdays, "next week", "this week", the weekend, "in N days" and dd.mm dates.
// Pure functions: the backend resolves them against the forecast location's local "today".
const norm=v=>String(v||'').normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim();
// JS getUTCDay order: 0 = Sunday.
const WEEKDAYS=[
 ['duminica','sunday','dimanche','sonntag','domenica','domingo','zondag','воскресенье','niedziela','niedziele'],
 ['luni','monday','lundi','montag','lunedi','lunes','segunda','maandag','понедельник','poniedzialek'],
 ['marti','tuesday','mardi','dienstag','martedi','martes','terca','dinsdag','вторник','wtorek'],
 ['miercuri','wednesday','mercredi','mittwoch','mercoledi','miercoles','quarta','woensdag','среду','среда','sroda','srode'],
 ['joi','thursday','jeudi','donnerstag','giovedi','jueves','quinta','donderdag','четверг','czwartek'],
 ['vineri','friday','vendredi','freitag','venerdi','viernes','sexta','vrijdag','пятницу','пятница','piatek'],
 ['sambata','saturday','samedi','samstag','sabato','sabado','zaterdag','субботу','суббота','sobota','sobote']
];
const NEXT_WEEK=/\b(?:saptamana (?:viitoare|urmatoare)|next week|(?:la )?semaine prochaine|nachste woche|naechste woche|(?:la )?prossima settimana|(?:la )?proxima semana|semana que vem|volgende week|следующ\p{L}* недел\p{L}*|w przyszlym tygodniu|przyszly tydzien)\b/u;
const THIS_WEEK=/\b(?:saptamana (?:aceasta|asta|curenta)|(?:aceasta|toata) saptamana|this week|the week|(?:the )?whole week|cette semaine|diese woche|questa settimana|esta semana|deze week|на этой неделе|w tym tygodniu)\b/u;
const NEXT_DAYS=/\b(?:urmatoarele|next|les|die nachsten|i prossimi|los proximos|os proximos|de komende|ближайшие|najblizsze)\s+(\d{1,2})\s+(?:zile|days|jours|tage|giorni|dias|dagen|дней|дня|dni)\b/u;
const WEEKEND=/\b(?:weekend\w*|week end|wochenende|fin de semana|fim de semana|fine settimana|выходные|выходных)\b/u;
const IN_DAYS=/\b(?:peste|in|dans|en|in|tra|fra|daqui a|over|через|za)\s+(\d{1,2})\s+(?:zile|days|jours|tagen|tage|giorni|dias|dagen|дней|дня|dni)\b/u;
const PAST=/\b(?:ieri|yesterday|hier|gestern|ieri|ayer|ontem|gisteren|вчера|wczoraj|saptamana trecuta|last week)\b/u;

export function weatherDateSpec(text,todayIso){
 const n=norm(text),raw=String(text||'');
 if(PAST.test(n))return {past:true};
 if(NEXT_WEEK.test(n))return {range:'nextweek'};
 if(WEEKEND.test(n))return {range:'weekend'};
 const nd=n.match(NEXT_DAYS);if(nd)return {range:'days',count:Math.max(1,Math.min(16,Number(nd[1])))};
 if(THIS_WEEK.test(n))return {range:'days',count:7};
 const inDays=n.match(IN_DAYS);if(inDays){const k=Number(inDays[1]);return {offset:k}}
 const words=' '+n+' ';
 for(let d=0;d<7;d++)if(WEEKDAYS[d].some(w=>words.includes(' '+w+' ')))return {weekday:d};
 const dm=raw.match(/(?:^|[^\d])(\d{1,2})[./](\d{1,2})(?:[./](\d{4}))?(?!\d)/);
 if(dm&&todayIso){
  const day=Number(dm[1]),month=Number(dm[2]);if(day<1||day>31||month<1||month>12)return null;
  let year=dm[3]?Number(dm[3]):Number(todayIso.slice(0,4));
  const iso=(y)=>`${y}-${String(month).padStart(2,'0')}-${String(day).padStart(2,'0')}`;
  if(!dm[3]&&iso(year)<todayIso)year++;
  return {date:iso(year)};
 }
 return null;
}
// Removes date phrases so they are never mistaken for a place ("vremea în weekend", "în 3 zile").
export function weatherStripDateWords(query){
 let q=' '+String(query||'')+' ';
 const n=norm(q);if(!n)return '';
 const drop=[NEXT_WEEK,THIS_WEEK,NEXT_DAYS,WEEKEND,IN_DAYS,PAST];
 let cleaned=n;for(const r of drop)cleaned=cleaned.replace(new RegExp(r.source,'gu'),' ');
 cleaned=cleaned.replace(/\b\d+\s+(?:zile|days|jours|tage|tagen|giorni|dias|dagen|dni)\b/gu,' ');
 for(const list of WEEKDAYS)for(const w of list)cleaned=(' '+cleaned+' ').replace(new RegExp(' '+w+' ','g'),' ');
 cleaned=cleaned.replace(/\b(?:pe|pentru|for|de|din|from|la|in|on|the|toata|tot|urmatoarele|next|vremea|vreme|meteo|weather)\b/g,' ').replace(/\s+/g,' ').trim();
 if(!cleaned)return '';
 // Keep the user's original spelling (diacritics, capitals) when nothing date-like was removed.
 return cleaned===norm(query)?String(query).trim():cleaned;
}
const addDays=(iso,k)=>{const d=new Date(iso+'T12:00:00Z');d.setUTCDate(d.getUTCDate()+k);return d.toISOString().slice(0,10)};
// Resolves a spec to a list of ISO dates relative to the location's local today.
export function weatherResolveDates(spec,todayIso){
 if(!spec)return [];
 const dow=new Date(todayIso+'T12:00:00Z').getUTCDay();
 if(spec.range==='nextweek'){const toMonday=((8-dow)%7)||7;return Array.from({length:7},(_,i)=>addDays(todayIso,toMonday+i))}
 if(spec.range==='weekend'){
  if(dow===6)return [todayIso,addDays(todayIso,1)];
  if(dow===0)return [todayIso];
  const toSat=6-dow;return [addDays(todayIso,toSat),addDays(todayIso,toSat+1)];
 }
 if(spec.range==='days')return Array.from({length:spec.count||7},(_,i)=>addDays(todayIso,i));
 if(Number.isInteger(spec.weekday))return [addDays(todayIso,(spec.weekday-dow+7)%7)];
 return [];
}
