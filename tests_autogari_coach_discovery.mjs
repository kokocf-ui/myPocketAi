import assert from 'node:assert/strict';
import {discoverAutogariCoachJourneys,parseAutogariDepartures,autogariRouteUrl,autogariCitySlug,autogariJourneysFromRows} from './autogari_coach_discovery.mjs';

// Slug rules observed on Autogari.RO: concatenated PascalCase, diacritics off.
assert.equal(autogariCitySlug('Oradea'),'Oradea');
assert.equal(autogariCitySlug('București'),'Bucuresti');
assert.equal(autogariCitySlug('Cluj-Napoca'),'ClujNapoca');
assert.equal(autogariCitySlug('Târgu Mureș'),'TarguMures');
const url=autogariRouteUrl('Oradea','București','2026-12-03');
assert.equal(url,'https://www.autogari.ro/Transport/Oradea-Bucuresti?zi=+4');
assert.ok(autogariRouteUrl('Oradea','București',null).endsWith('/Oradea-Bucuresti'),'no day offset for an unknown date');

// Synthetic page mirroring the public Autogari.RO route-page structure:
// stats table and day calendar BEFORE the "Cursele" list, operator links,
// departure + arrival clocks and a "Nlei" fare token per course. The
// calendar rows and station names must never become departures.
const fixture=`<!doctype html><html><body>
<div class="stats"><table><tr><td>Prima cursă</td><td>17:00</td></tr><tr><td>Ultima cursă</td><td>17:00</td></tr></table></div>
<div class="services"><a href="http://olteanutravel.autogari.ro/" title="Vezi detaliile companiei Olteanu Travel"><img alt="Olteanu Travel" src="o.png"></a>
<table><tr><td>Durată</td><td>10h 31min</td></tr></table></div>
<div class="stations"><h3>Peco Lukoil Nufarul - langa Autogara OTL</h3><a href="https://www.autogari.ro/Oradea/PecoLukoilNufarul-langaAutogaraOTL/Autogara27902">Plecări / Sosiri</a></div>
<div class="calendar"><a href="#27">27</a> <a href="#28">28</a> <a href="#29">29</a></div>
<h2>Cursele Oradea - București</h2>
<div class="course"><a href="https://olteanutravel.autogari.ro/" title="Vezi detaliile companiei Olteanu Travel">Olteanu Travel</a>
 <span class="from">Oradea</span><span class="to">Bucuresti</span>
 <span class="dep">17:00</span><span class="arr">03:32</span><span class="price">320lei</span></div>
<div class="course"><a href="https://dacos.autogari.ro/" title="Vezi detaliile companiei Dacos">Dacos</a>
 <span class="dep">21:30</span><span class="arr">05:45</span><span class="price">180lei</span></div>
<div class="more"><a href="https://www.autogari.ro/Transport/Oradea-ClujNapoca">Oradea - Cluj Napoca</a></div>
</body></html>`;

const rows=parseAutogariDepartures(fixture,6);
assert.equal(rows.length,2,'stats/calendar/station text never becomes a departure row');
assert.deepEqual(rows.map(r=>r.operator),['Olteanu Travel','Dacos']);
assert.equal(rows[0].departure.hh,17);assert.equal(rows[0].arrival.hh,3);
assert.equal(rows[0].price,320);assert.equal(rows[1].price,180);

const journeys=autogariJourneysFromRows(rows,{originCity:'Oradea',destinationCity:'București',dateIso:'2026-12-03',pageUrl:url,limit:6});
assert.equal(journeys.length,2);
const first=journeys[0];
assert.equal(first.legs[0].mode,'coach');
assert.equal(first.legs[0].operator,'Olteanu Travel');
// 17:00 Europe/Bucharest on 2026-12-03 is 15:00Z (UTC+2 in winter).
assert.equal(first.legs[0].departureTime,'2026-12-03T15:00:00.000Z');
// 03:32 next morning (arrival before departure → next day).
assert.equal(first.legs[0].arrivalTime,'2026-12-04T01:32:00.000Z');
assert.equal(first.durationMinutes,632);
assert.equal(first.fareLocal.amount,320);assert.equal(first.fareLocal.currency,'RON');
assert.equal(first.legs[0].bookingUrl,url);
assert.equal(first.source,'Autogari.RO: operator schedule');
assert.equal(first.time_zone,'Europe/Bucharest');

// DST summer date resolves to UTC+3.
const summer=autogariJourneysFromRows([{operator:'Fien',departure:{hh:10,mm:0},arrival:{hh:14,mm:30},price:null}],
 {originCity:'Cluj-Napoca',destinationCity:'București',dateIso:'2026-07-15',pageUrl:url,limit:2});
assert.equal(summer[0].legs[0].departureTime,'2026-07-15T07:00:00.000Z','summer departure uses UTC+3');
assert.equal(summer[0].fareLocal,undefined,'no fare token → no invented price');

// Unparsable or unreachable page still returns the real deep link for the
// honest fallback card — never fabricated schedules.
{
 let calls=0;
 const env={};
 const result=await discoverAutogariCoachJourneys(env,{originCity:'Oradea',destinationCity:'București',dateIso:'2026-12-03',
  fetchImpl:async()=>{calls++;return {ok:true,status:200,text:async()=>'<html><h2>Cursele Oradea - București</h2><p>momentan indisponibil</p></html>'}}});
 assert.equal(calls,1);
 assert.equal(result.status,'schedule_parse_unavailable');
 assert.equal(result.pageUrl,url);
 assert.deepEqual(result.journeys,[]);
}
{
 let httpStatus=null;
 const result=await discoverAutogariCoachJourneys({},{
  originCity:'Oradea',destinationCity:'București',dateIso:'2026-12-03',
  fetchImpl:async()=>{httpStatus=503;return {ok:false,status:503,text:async()=>''}}});
 assert.equal(result.status,'http_503');
 assert.ok(result.pageUrl,'the deep link survives provider errors');
}
{
 // Departure filtering honors the requested clock (no past departures).
 const env={};
 const result=await discoverAutogariCoachJourneys(env,{originCity:'Oradea',destinationCity:'București',dateIso:'2026-12-03',
  departureAtMs:Date.parse('2026-12-03T19:00:00Z'),
  fetchImpl:async()=>({ok:true,status:200,text:async()=>fixture})});
 assert.deepEqual(result.journeys.map(j=>j.legs[0].operator),['Dacos'],'only departures at/after the requested time remain');
 assert.equal(result.status,'ok');
}
console.log('PASS Autogari.RO coach discovery: real operator departures, RON fare, safe fallback link, requested-time filter');
