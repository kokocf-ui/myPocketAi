import assert from 'node:assert/strict';
import {parseOsmOpeningHours} from './place_opening_hours.mjs';

const weekly=parseOsmOpeningHours('Mo-Fr 09:00-18:00; Sa 10:00-14:00; Su off');
assert.equal(weekly?.type,'weekly');
assert.deepEqual(weekly.days.map(day=>day.day),['Mo','Tu','We','Th','Fr','Sa','Su']);
assert.deepEqual(weekly.days[0].intervals,[{start:'09:00',end:'18:00'}]);
assert.deepEqual(weekly.days[5].intervals,[{start:'10:00',end:'14:00'}]);
assert.deepEqual(weekly.days[6].intervals,[]);

const breaks=parseOsmOpeningHours('Mo-Fr 08:30-12:00,13:00-17:30; Sa-Su closed');
assert.deepEqual(breaks.days[2].intervals,[
 {start:'08:30',end:'12:00'},{start:'13:00',end:'17:30'}
]);
assert.deepEqual(breaks.days[5].intervals,[]);

assert.equal(parseOsmOpeningHours('Fr-Mo 22:00-02:00'),null,'overnight intervals keep their original wording instead of showing the wrong days');
assert.equal(parseOsmOpeningHours('Mo 09:00-09:00'),null,'zero/ambiguous intervals fall back to provider wording');

assert.deepEqual(parseOsmOpeningHours('24/7'),{type:'always_open',raw:'24/7'});
assert.equal(parseOsmOpeningHours('Mo-Su 00:00-24:00')?.days.length,7);

// Keep complex or ambiguous source syntax intact in the UI; do not flatten exceptions.
for(const unsupported of [
 '', 'unknown', 'Mo-Fr 09:00-18:00; PH off',
 'Mo-Fr 09:00-18:00; Mo 10:00-16:00',
 'Mo-Fr sunrise-sunset', 'Mo-Fr 09:00-18:00 "school term"',
 'Mo-Fr 09:00-18:00; 2026 Jan 01 off', 'Mo-Fr 09:00+',
 'Mo-Fr 08:00-12:00,', 'Mo-Fr 25:00-26:00',
 'Mo-Fr 09:00-18:00; Sa', 'x'.repeat(241)
])assert.equal(parseOsmOpeningHours(unsupported),null,`unsupported expression should use raw text: ${unsupported}`);

console.log('PASS OSM opening-hours weekly subset, closed days, split periods and fail-safe fallbacks');
