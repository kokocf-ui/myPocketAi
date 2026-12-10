import assert from 'node:assert/strict';
import {vehicleRobotsAllows,createVehicleRobotsChecker} from './vehicle_crawl_policy.mjs';
import {vehicleLeadScore,vehicleEmptySearchDetails} from './vehicle_listing_evidence.mjs';
const url='https://cars.example/cars/2015-bmw-5-series-123';
assert.equal(vehicleRobotsAllows('User-agent: *\nDisallow: /cars/\nAllow: /cars/public/',url),false);
assert.equal(vehicleRobotsAllows('User-agent: *\nDisallow: /cars/\nAllow: /cars/2015',url),true);
assert.equal(vehicleRobotsAllows('User-agent: *\nDisallow: /cars/*123$',url),false);
assert.equal(vehicleRobotsAllows('User-agent: *\nDisallow: /\nUser-agent: PocketAIBot\nAllow: /',url),true);
assert.equal(vehicleRobotsAllows('User-agent: other\nAllow: /',url),false);
let calls=0;const checker=createVehicleRobotsChecker(async()=>{calls++;return new Response('User-agent: *\nAllow: /')});
assert.equal(await checker(url),true);assert.equal(await checker(url+'/other'),true);assert.equal(calls,1);
assert.equal(await createVehicleRobotsChecker(async()=>new Response('',{status:429}))(url),false);
assert.equal(await createVehicleRobotsChecker(async()=>{throw Error('offline')})(url),false);
const request='BMW seria 5 2012 2015 UK';
const listing={url,title:'2015 BMW 5 Series for sale',snippets:['£7,490']};
const manual={url:'https://cars.example/bmw-5-series-manual',title:'BMW 5 Series manual'};
const spec={url:'https://cars.example/bmw-5-series',title:'BMW 5 Series technical specifications'};
assert.ok(vehicleLeadScore(request,listing)>0);assert.equal(vehicleLeadScore(request,manual),-1);assert.equal(vehicleLeadScore(request,spec),-1);
const out=vehicleEmptySearchDetails('ro','success',{sourceCount:3,pagesFetched:0},[manual,spec,listing],request);
// DEVICE RULE 2026-12-08 (user): empty results hand the user labelled
// UNVERIFIED lead links (fallback research), never a bare refusal; manuals
// and specification pages stay invisible and leads never carry prices.
assert.match(out,/NEVERIFICATE/);assert.ok(out.includes(url),'the relevant listing is an unverified lead');
assert.ok(!out.includes('manual'));assert.ok(!out.includes('technical'));
assert.ok(!/GBP|£[0-9]/.test(out),'leads never carry price claims');
console.log('PASS robots failure closed, request-scoped cache and unverified-labelled leads in empty result');
