import assert from 'node:assert/strict';
import {mixedCompleteGroundJourney as valid} from './mixed_complete_journey.mjs';
const a={latitude:47,longitude:22},b={latitude:47.01,longitude:22},c={latitude:44,longitude:26},d={latitude:44.01,longitude:26};
const t=m=>new Date(Date.parse('2026-12-02T08:00:00Z')+m*60000).toISOString();
const walk=(from,to,i,j)=>({mode:'walking',from:'Address',to:'Stop',departurePoint:from,arrivalPoint:to,departureTime:t(i),arrivalTime:t(j),verified:true});
const coach={mode:'coach',from:'Autogara Centrală Oradea',to:'Autogara București',departurePoint:b,arrivalPoint:c,departureTime:t(20),arrivalTime:t(500)};
const journey={legs:[walk(a,b,0,15),coach,walk(c,d,510,520)]};
assert.equal(valid(journey,a,d),true);
for(const modify of [j=>j.legs.shift(),j=>j.legs.pop(),j=>j.legs[0].unverifiedConnection=true,
 j=>j.legs[0].verified=false,j=>j.legs[1].departurePoint={latitude:46,longitude:22},
 j=>j.legs[1].from='Oradea',j=>j.legs[1].departureTime=t(10),j=>j.legs[1].localScheduleEstimated=true,
 j=>j.legs[2].arrivalTime=null,j=>j.route_only=true]){
 const candidate=structuredClone(journey);modify(candidate);assert.equal(valid(candidate,a,d),false,JSON.stringify(candidate));
}
assert.equal(valid({legs:[walk(a,b,0,10)]},a,b),false);
assert.equal(valid({legs:[walk(a,b,0,10)]},a,b,{allowWalkOnly:true}),true);
console.log('PASS complete ground journeys require sourced boarding, endpoints, all legs, chronology and no placeholders');
