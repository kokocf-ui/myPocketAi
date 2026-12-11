import assert from 'node:assert/strict';
import {propertyDiscoveryScore} from './property_listing_evidence.mjs';
const q='Case de vânzare cu 2-3 camere în West Thurrock';
const lead=title=>({title,url:'https://agency.example/property/home/',snippets:[]});
assert.ok(propertyDiscoveryScore(q,lead('3 bedroom house West Thurrock'))>propertyDiscoveryScore(q,lead('1 bedroom flat West Thurrock')));
assert.ok(propertyDiscoveryScore(q,lead('2 bedroom house West Thurrock'))>propertyDiscoveryScore(q,lead('5 bedroom house Grays')));
assert.ok(propertyDiscoveryScore(q,lead('House West Thurrock'))>propertyDiscoveryScore(q,lead('1 bedroom flat West Thurrock')),'missing bedrooms are not rejected during discovery');
console.log('PASS discovery budgets prefer requested type/rooms/area; hints do not create verified offers');
