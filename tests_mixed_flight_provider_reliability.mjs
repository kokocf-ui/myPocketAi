import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {cachedMixedFlightSearch} from './mixed_serpapi_discovery.mjs';
const cacheEntries=new Map();
const cache={
 match:async request=>cacheEntries.get(request.url)?.clone()||null,
 put:async(request,response)=>{cacheEntries.set(request.url,response.clone())}
};
const query={departureAirports:['LTN','STN'],arrivalAirports:['DEB','CLJ'],
 outboundDate:'2026-11-20',currency:'GBP',userInitiated:true,stops:1};
let calls=0;
const found={status:'candidate_results_only',candidates:[{
 legs:[{from:'LTN',to:'DEB',startLocal:'2026-11-20 06:05',endLocal:'2026-11-20 09:45'}],
 fareObserved:{amount:68,currency:'GBP',indicative:true}
}]};
const deps={cache,cacheBaseUrl:'https://pocketai.example.test',
 search:async()=>{calls++;return found}};
const first=await cachedMixedFlightSearch({},query,deps);
const second=await cachedMixedFlightSearch({},query,{...deps,
 search:async()=>{throw Error('SerpApi must not be queried twice for same airports/date')}});
assert.equal(first.candidates.length,1);
assert.equal(second.candidates.length,1);
assert.equal(second.cacheReused,true);
assert.equal(calls,1);
assert.equal(cacheEntries.size,1);
const key=[...cacheEntries.keys()][0];
assert.ok(!key.includes('Mill Lane')&&!key.includes('api_key')&&!key.includes('51.48'),
 'Cache key must contain neither a user address nor credentials nor coordinates');
const cached=JSON.parse(await cacheEntries.values().next().value.clone().text());
assert.equal(cached.observedAt.length,24);
assert.ok(!('origin' in cached));
const searchError=await cachedMixedFlightSearch({},{
 ...query,outboundDate:'2026-11-21'
},{...deps,search:async()=>({status:'free_quota_not_confirmed',candidates:[]})});
assert.equal(searchError.status,'free_quota_not_confirmed');
assert.equal(cacheEntries.size,1,'Never cache quota outage as no-flights');
const liveAgain=await cachedMixedFlightSearch({},{
 ...query,outboundDate:'2026-11-21'
},{...deps,search:async()=>found});
assert.equal(liveAgain.candidates.length,1,'Next search can recover after provider outage');
const backend=readFileSync(new URL('./backend.js',import.meta.url),'utf8');
const fields=readFileSync(new URL('./mixed_indicative_search.mjs',import.meta.url),'utf8');
assert.ok(fields.includes("flight_search_status:air?.status||'provider_unavailable'"));
assert.ok(fields.includes('let flights=Array.isArray'));
assert.ok(fields.includes('setTimeout(cancelEnrichment,'),
 'Ground enrichment has a cancellation deadline');
assert.ok(fields.includes('enrichAbort.signal,onPrepared:publishPrepared'),
 'Keep completed legs while other flight details wait');
// Round 8: the final response always emits flight_candidates (the strict
// door-connection filter overrides the progressive stream), so the emitted
// field is the visible-flights list.
assert.ok(fields.includes('flight_candidates:shownFlights'),'the final response always emits the visible flight list');
assert.ok(backend.includes('cacheBaseUrl:new URL(request.url).origin'));
const frontend=readFileSync(new URL('./index.js',import.meta.url),'utf8');
const start=frontend.indexOf('function renderMixedUnifiedResults(');
const end=frontend.indexOf('function mixedResultsSectionTitle(',start);
assert.ok(frontend.slice(start,end).includes('mixed-flight-search-disclosure'),
 'Keep airline source diagnostics visible even alongside coach cards');
console.log('PASS airline reliability: cache valid dated flights, preserve status, do not block air cards on ground supplier');
