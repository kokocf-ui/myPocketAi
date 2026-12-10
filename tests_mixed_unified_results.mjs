import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {completeRomanianUrbanAccessLeg} from './ro_urban_walking.mjs';
import {mixedCompleteGroundJourney} from './mixed_complete_journey.mjs';
import {transitStopCount} from './transit_stop_counts.mjs';
import {transportTicketUrl} from './transport_ticket_links.mjs';
const frontend=readFileSync(new URL('./index.js',import.meta.url),'utf8');
const start=frontend.indexOf('function renderMixedUnifiedResults('),end=frontend.indexOf('function renderTransitChoices(',start);
assert.ok(start>0&&end>start);
class Element{
 constructor(tag){this.tag=tag;this.children=[];this.style={};this.textContent='';this.className='';this.classList={add(){},remove(){}};this.attrs={}}
 append(...nodes){this.children.push(...nodes)} replaceChildren(...nodes){this.children=[...nodes]} setAttribute(n,v){this.attrs[n]=v} addEventListener(){}
}
const document={createElement:t=>new Element(t),querySelector:()=>null},body=new Element('main'),state={language:'ro',lastTransitChoice:{mixedJourney:true},lastTransitResponse:null};
const $=()=>body;let options=[];
const run=new Function('document','state','$','renderTransitChoices','showTransitRetrySelector','clearTransitOptionsViewport','dialogText','mixedFarePresentation','mixedOperatorName','resolveMixedFlightGroundOptions','transportTicketUrl','mixedCompleteGroundJourney','transitStopCount','completeRomanianUrbanAccessLeg',frontend.slice(start,end)+';return {renderMixedUnifiedResults};');
const api=run(document,state,$,list=>{options=list;body.replaceChildren()},()=>{},()=>{},(ro,en)=>ro,()=>'',()=>new Element('a'),()=>{},transportTicketUrl,mixedCompleteGroundJourney,transitStopCount,completeRomanianUrbanAccessLeg);
const a={latitude:47,longitude:22,label:'Origin'},b={latitude:47.01,longitude:22},c={latitude:44,longitude:26},d={latitude:44.01,longitude:26,label:'Destination'};
const at=n=>new Date(Date.parse('2026-12-02T08:00:00Z')+n*60000).toISOString();
const walk=(from,to,i,j)=>({mode:'walking',from:'Address',to:'Stop',departurePoint:from,arrivalPoint:to,departureTime:at(i),arrivalTime:at(j),verified:true});
const vehicle={mode:'coach',from:'Autogara Oradea',to:'Autogara Bucuresti',departurePoint:b,arrivalPoint:c,departureTime:at(20),arrivalTime:at(400)};
const full={startDateTime:at(0),arrivalDateTime:at(420),legs:[walk(a,b,0,15),vehicle,walk(c,d,410,420)]};
const choice={mixedJourney:true,journeyOrigin:a,transitDestination:d};
const raw={...full,legs:[{...vehicle,from:'Oradea',departurePoint:undefined}]};
const partial={id:'open-surface:0',completeDoorToDoor:false,legs:[vehicle]};
const operator={mode:'coach',operator:'FlixBus',from:'Oradea',to:'Bucuresti'};
api.renderMixedUnifiedResults({transit:[raw],operator_options:[operator],scheduled_surface_options:[partial],flight_candidates:[{itinerary:{completeDoorToDoor:false}}]},choice);
assert.equal(options.length,0,'Unverified intercity-only, operator-only and partial flight options are not presented as door-to-door journeys');
assert.ok(body.children.some(c=>c.className==='mixed-no-routes-note'));
api.renderMixedUnifiedResults({transit:[raw,full]},choice);
assert.equal(options.length,1);assert.equal(options[0],full,'Only the journey with door endpoints, boarding place and complete schedule appears');
const missing={...full,legs:[{...full.legs[0],unverifiedConnection:true},...full.legs.slice(1)]};
api.renderMixedUnifiedResults({transit:[missing]},choice);assert.equal(options.length,0);
assert.match(frontend,/const onMixedProgress=\(\)=>\{\}/,'No interim options before final event');
console.log('PASS mixed results: complete endpoint-anchored journeys only; raw city-to-city and interim options withheld');

api.renderMixedUnifiedResults({flight_search_status:'candidate_results_only',flight_candidates:[{itinerary:{completeDoorToDoor:false}}]},choice);
assert.ok(body.children.some(c=>c.className==='mixed-flight-search-disclosure'&&/Sursa a returnat zboruri/.test(c.textContent)),
 'Do not claim the supplier found no flights when only the ground connections are missing');
