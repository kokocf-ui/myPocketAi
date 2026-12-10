import assert from 'node:assert/strict';
import {webcrypto} from 'node:crypto';
import worker from './backend.js';
import {weatherDateSpec,weatherResolveDates,weatherStripDateWords} from './weather_dates.mjs';
globalThis.crypto??=webcrypto;
// Pure date logic. 2026-12-05 is a Saturday; 2026-12-03 a Thursday.
assert.deepEqual(weatherResolveDates({range:'nextweek'},'2026-12-03'),['2026-12-07','2026-12-08','2026-12-09','2026-12-10','2026-12-11','2026-12-12','2026-12-13']);
assert.deepEqual(weatherResolveDates({range:'nextweek'},'2026-12-07'),['2026-12-14','2026-12-15','2026-12-16','2026-12-17','2026-12-18','2026-12-19','2026-12-20'],'on a Monday, next week starts in 7 days');
assert.deepEqual(weatherResolveDates({range:'weekend'},'2026-12-03'),['2026-12-05','2026-12-06']);
assert.deepEqual(weatherResolveDates({range:'weekend'},'2026-12-05'),['2026-12-05','2026-12-06']);
assert.deepEqual(weatherResolveDates({weekday:1},'2026-12-03'),['2026-12-07']);
assert.deepEqual(weatherResolveDates({weekday:4},'2026-12-03'),['2026-12-03'],'same weekday = today');
assert.deepEqual(weatherDateSpec('Vremea săptămâna viitoare'),{range:'nextweek'});
assert.deepEqual(weatherDateSpec('weather next week in London'),{range:'nextweek'});
assert.deepEqual(weatherDateSpec('vremea în weekend'),{range:'weekend'});
assert.deepEqual(weatherDateSpec('vremea toată săptămâna'),{range:'days',count:7});
assert.deepEqual(weatherDateSpec('prognoza pe următoarele 10 zile'),{range:'days',count:10});
assert.deepEqual(weatherDateSpec('ce vreme e vineri'),{weekday:5});
assert.deepEqual(weatherDateSpec('vremea peste 4 zile'),{offset:4});
assert.deepEqual(weatherDateSpec('vremea pe 24.12','2026-12-05'),{date:'2026-12-24'});
assert.deepEqual(weatherDateSpec('vremea pe 2.1','2026-12-05'),{date:'2027-01-02'});
assert.deepEqual(weatherDateSpec('vremea ieri'),{past:true});
assert.equal(weatherStripDateWords('săptămâna viitoare'),'');
assert.equal(weatherStripDateWords('Cluj săptămâna viitoare'),'cluj');
assert.equal(weatherStripDateWords('Brașov'),'Brașov');

// Worker: "Vremea săptămâna viitoare" returns a verified 7-day forecast, not a date-format request.
const original=globalThis.fetch,info=console.info,warn=console.warn;console.info=()=>{};console.warn=()=>{};
const env={AI:{run:async()=>{throw Error('weather must not use AI')}}};
globalThis.fetch=async(input)=>{const u=new URL(String(input));
 if(u.hostname==='nominatim.openstreetmap.org')return Response.json({address:{city:'Frankfurt am Main',country:'Deutschland'}});
 if(u.hostname==='api.open-meteo.com'){
  const start=new Date();const time=Array.from({length:16},(_,i)=>{const d=new Date(start);d.setUTCDate(d.getUTCDate()+i);return d.toISOString().slice(0,10)});
  const hourlyTime=[];for(const d of time)for(let h=0;h<24;h++)hourlyTime.push(d+'T'+String(h).padStart(2,'0')+':00');
  return Response.json({timezone:'UTC',daily_units:{temperature_2m_min:'°C',temperature_2m_max:'°C',precipitation_probability_max:'%',wind_speed_10m_max:'km/h'},daily:{time,temperature_2m_min:time.map((_,i)=>i%5),temperature_2m_max:time.map((_,i)=>6+i%4),precipitation_probability_max:time.map((_,i)=>i%3?20:70),precipitation_sum:time.map((_,i)=>i%3?0:3.2),wind_speed_10m_max:time.map(()=>18),weather_code:time.map((_,i)=>[0,2,3,61,71,95][i%6])},hourly:{time:hourlyTime,temperature_2m:hourlyTime.map((_,i)=>8+i%6),apparent_temperature:hourlyTime.map((_,i)=>8+i%6),precipitation_probability:hourlyTime.map((_,i)=>i%4?10:60),precipitation:hourlyTime.map((_,i)=>i%4?0:1.1),weather_code:hourlyTime.map((_,i)=>i%4?1:61),cloud_cover:hourlyTime.map(()=>40),wind_speed_10m:hourlyTime.map(()=>12)},current:{}});
 }
 throw Error('Unsolicited provider '+u.hostname)};
const ask=async(message,weather_context=null)=>(await worker.fetch(new Request('https://unit.test/api/chat',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({module:'assistant',language:'ro',message,history:[],weather_context,location:{latitude:50.11,longitude:8.68,accuracy:10}})}),env)).json();
try{
 let w=await ask('Vremea săptămâna viitoare');
 assert.equal(w.weather_ok,true,JSON.stringify(w).slice(0,300));
 assert.equal(w.weather.days.length,7);assert.doesNotMatch(w.reply,/AAAA-LL-ZZ/);
 assert.match(w.reply,/Frankfurt am Main/);assert.match(w.reply,/Pe scurt: cea mai caldă zi/);assert.match(w.reply,/ploaie|ninsoare|furtună/);
 assert.equal(new Date(w.weather.days[0].date+'T12:00:00Z').getUTCDay(),1,'next week starts on Monday');
 assert.equal(w.weather.hourly_by_day.length,7,'every day of the week carries hourly rows');
 assert.ok(w.weather.hourly_by_day.every(g=>g.date&&g.hours.length===24),'24 hourly rows per day for the week view');
 assert.doesNotMatch(w.reply,/https:\/\/open-meteo\.com/,'the dead open-meteo.com link is gone from the reply');
 assert.match(w.reply,/Open-Meteo ·/,'provider attribution stays in the reply');
 const ctx=w.weather_context;
 w=await ask('dar în weekend?',ctx);assert.equal(w.weather_ok,true);assert.ok(w.weather.days.length>=1&&w.weather.days.length<=2);
 w=await ask('Vremea vineri');assert.equal(w.weather_ok,true);assert.equal(new Date(w.weather.date+'T12:00:00Z').getUTCDay(),5);
 w=await ask('Vremea pe următoarele 10 zile');assert.equal(w.weather.days.length,10);assert.match(w.reply,/orientative/);
 info('PASS weather relative dates: next week (Mon–Sun), weekend, weekdays, next N days, in N days, dd.mm; multi-day verified forecast with summary; follow-ups keep the place.');
}finally{globalThis.fetch=original;console.info=info;console.warn=warn}
