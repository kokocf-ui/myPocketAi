import assert from 'node:assert/strict';
import {listingPriceConstraint as price} from './listing_price_constraint.mjs';
import {isSourcedCommerceRequest,sourcedCommerceRows} from './sourced_commerce_listings.mjs';
assert.deepEqual(price('caută ceas sub £1,500'),{kind:'max',value:1500,currency:'GBP'});
assert.deepEqual(price('buget maxim 1500 lire'),{kind:'max',value:1500,currency:'GBP'});
assert.deepEqual(price('buget 1.500 euro'),{kind:'max',value:1500,currency:'EUR'});
assert.deepEqual(price('până la 99,99 EUR'),{kind:'max',value:99.99,currency:'EUR'});
assert.deepEqual(price('cu preț și vânzător'),{kind:'none'});
assert.equal(price('buget 1500').kind,'unsupported');
assert.deepEqual(price('între 100 și 500 lire'),{kind:'range',min:100,max:500,currency:'GBP'},'USER RULE 2026-12-07: ranges are filters, not refusals');
assert.equal(price('BMW seria 5 între 2012 și 2017').kind,'none');
assert.deepEqual(price('BMW seria 5 între 2012 și 2017 cu buget maxim £5000'),{kind:'max',value:5000,currency:'GBP'});
assert.equal(price('buget £1500 euro').kind,'unsupported');
assert.deepEqual(price('apartament cu minim 2 dormitoare si buget maxim £1500'),{kind:'max',value:1500,currency:'GBP'});
assert.ok(isSourcedCommerceRequest('Caută bicicletă sub £1500'));
const rows=[{url:'https://s.example/1',title:'bicicleta',price:1400,currency:'GBP'},{url:'https://s.example/2',title:'bicicleta',price:1600,currency:'GBP'},{url:'https://s.example/3',title:'bicicleta',price:20,currency:'EUR'},{url:'https://s.example/4',title:'bicicleta',price:null,currency:''}];
const capped=sourcedCommerceRows('Caută bicicleta sub £1500',[{commerceOffers:rows}]);
assert.deepEqual(capped.map(x=>x.price),[1400,null],'known over-cap and other-currency offers stay excluded, but a real offer with no price is retained');
assert.deepEqual(capped[1].verificationReasons,['price']);
const unsupported=sourcedCommerceRows('Caută bicicleta cu buget 1500',[{commerceOffers:rows}]);
assert.equal(unsupported.length,4,'an unqualified numeric budget is not applied as a currency filter');
assert.ok(unsupported.every(x=>x.verificationReasons?.includes('price_constraint')));
console.log('PASS price bounds, unknown-price candidates, currency guard and generic product intent');
const diverse=[{url:'https://s.example/1',title:'bicicleta electrica',price:1000,currency:'GBP'},{url:'https://s.example/2',title:'masina electrica',price:1000,currency:'GBP'}];
assert.deepEqual(sourcedCommerceRows('Caută bicicleta electrica sub £1500',[{commerceOffers:diverse}]).map(x=>x.title),['bicicleta electrica']);

import {matchingVehicleListings} from './vehicle_listing_evidence.mjs';
const cars=[{url:'https://car.example/1',title:'BMW 5 Series',price:4000,currency:'GBP',year:2014},{url:'https://car.example/2',title:'BMW 5 Series',price:6000,currency:'GBP',year:2015}];
assert.equal(matchingVehicleListings('BMW seria 5 între 2012 și 2017 cu buget maxim £5000',[{vehicleListings:cars}]).length,1);

// Device capture 2026-12-07: comparative/limit phrasings parse as MAX, never kind:'none'
assert.deepEqual(price('Tabel cu mașini de vânzare în UK mai ieftine de 2000 de lire sterline'),{kind:'max',value:2000,currency:'GBP'},'"mai ieftine de X de lire" = max GBP');
assert.deepEqual(price('garsoniere mai ieftin de 1500 lei'),{kind:'max',value:1500,currency:'RON'},'"mai ieftin de X lei" = max RON');
assert.deepEqual(price('apartamente nu mai mult de 500 de euro'),{kind:'max',value:500,currency:'EUR'},'"nu mai mult de X euro" = max EUR');
assert.deepEqual(price('mașini cheaper than 2000 pounds'),{kind:'max',value:2000,currency:'GBP'},'"cheaper than X pounds" = max GBP');
assert.deepEqual(price('chirii less than 2500 de lire sterline'),{kind:'max',value:2500,currency:'GBP'},'"less than X de lire sterline" = max GBP');
assert.deepEqual(price('Tabel cu mașini de vânzare în UK între anii 2020 și 2024'),{kind:'none'},'year intervals stay out of the price parser');
console.log('PASS comparative price phrasings (device capture)');

// Device capture 2026-12-08 (morning): two-word currency units in ranges
assert.deepEqual(price('Tabel cu mașini de vânzare în UK între 2500 de lire sterline și 3500 de lire sterline'),{kind:'range',min:2500,max:3500,currency:'GBP'},'"între X de lire sterline și Y de lire sterline" = range GBP');
assert.deepEqual(price('între 2500 de lire și 3500 de lire'),{kind:'range',min:2500,max:3500,currency:'GBP'},'unit after the first bound parses too');
console.log('PASS sterling ranges (device capture morning)');
