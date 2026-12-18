// tests_assistant_property_repair.mjs
// USER FIXES 2026-12-07 (device captures): property search (rent AND sale) must
// never answer "nothing found"; price bounds are filters (max/min/range), not
// mechanical refusals; lists are ordered by price; every item carries link+data;
// long answers are not truncated; the reader header has an always-visible save
// icon that stores the answer in "Documentele mele".
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {listingPriceConstraint} from './listing_price_constraint.mjs';
import {propertyRequest,propertyRows,propertyReply} from './property_listing_evidence.mjs';

const near=(a,b,eps=0.01)=>Math.abs(a-b)<eps;

// 1. Price bounds: range and minimum are first-class filters.
console.log('1. price bounds parse (range/min/max)');
{
  const range=listingPriceConstraint('mașini UK între 2500 și 3000 de lire sterline');
  assert.equal(range.kind,'range','între X și Y parses as range');
  assert.ok(near(range.min,2500)&&near(range.max,3000)&&range.currency==='GBP','range values');
  const dotted=listingPriceConstraint('între 2.500 și 3.000 de lire');
  assert.equal(dotted.kind,'range','dotted thousands parse');
  const min=listingPriceConstraint('chirie Cluj peste 2000 de lei');
  assert.equal(min.kind,'min','peste X parses as minimum');
  assert.ok(near(min.value,2000)&&min.currency==='RON','min value');
  const min2=listingPriceConstraint('apartament de la 300 euro');
  assert.equal(min2.kind,'min','de la X parses as minimum');
  const max=listingPriceConstraint('mașini sub 2500 de lire sterline');
  assert.equal(max.kind,'max','sub X keeps working (article de handled)');
  assert.ok(near(max.value,2500)&&max.currency==='GBP','max value');
  assert.equal(listingPriceConstraint('ce preț are?').kind,'none','no false constraint');
}

// 2. Property requests understood from natural phrasing (no mechanical replies).
console.log('2. property request understanding');
{
  const rent=propertyRequest('caut chirie în Cluj cu 2 camere sub 500€');
  assert.equal(rent.mode,'rent','chirie without home type still property');
  assert.equal(rent.rooms,2,'"2 camere" is compared as a two-room flat, not two bedrooms');
  assert.equal(rent.bedrooms,1,'Romanian two-room flats conventionally have one bedroom plus a living room');
  assert.ok(!rent.unsupported,'no unsupported flag anymore');
  assert.ok(rent.budget&&near(rent.budget.value,500)&&rent.budget.currency==='EUR','budget max kept');
  assert.equal(rent.location,'cluj','location kept');
  const rangeSale=propertyRequest('apartament de vânzare între 50000 și 80000 euro');
  assert.equal(rangeSale.mode,'sale','sale mode');
  assert.ok(rangeSale.budget&&near(rangeSale.budget.minValue,50000)&&near(rangeSale.budget.value,80000),'budget range min+max');
  const maxBed=propertyRequest('casă de închiriat cu maxim 3 dormitoare în Brașov');
  assert.equal(maxBed.bedroomsMax,3,'"maxim 3 dormitoare" understood');
  assert.equal(propertyRequest('închiriez mașină'),null,'vehicle rental stays out of property');
  const roomRange=propertyRequest('apartament de vânzare între 2 și 3 camere');
  assert.ok(roomRange&&roomRange.bedroomsMin===2&&roomRange.bedroomsMax===3,'room range understood');
}

// 3. propertyRows applies min/max price and bedroom filters, never bails early.
console.log('3. property rows filtering');
{
  const msg='caut chirie cu 2 camere între 300 și 600 euro';
  const offers=[
    {url:'https://a.example/1',title:'A',mode:'rent',kind:'flat',price:450,currency:'EUR',period:'month',rooms:2,bedrooms:1,address:'',country:''},
    {url:'https://a.example/2',title:'B',mode:'rent',kind:'flat',price:750,currency:'EUR',period:'month',rooms:2,bedrooms:1,address:'',country:''},
    {url:'https://a.example/3',title:'C',mode:'rent',kind:'flat',price:450,currency:'EUR',period:'month',rooms:3,bedrooms:2,address:'',country:''},
    {url:'https://a.example/4',title:'D',mode:'rent',kind:'flat',price:250,currency:'EUR',period:'month',rooms:2,bedrooms:1,address:'',country:''},
    {url:'https://a.example/5',title:'E',mode:'rent',kind:'flat',price:500,currency:'EUR',period:'month',rooms:2,bedrooms:1,address:'',country:''}
  ];
  const rows=propertyRows(msg,[{propertyOffers:offers}]);
  assert.equal(rows.length,2,'only rows inside price range with 2 rooms survive');
  assert.deepEqual(rows.map(r=>r.title).sort(),['A','E'],'correct rows kept (B over max, C wrong rooms, D under min)');
  assert.ok(propertyReply(rows,'ro',msg).includes('E'),'reply shows kept row');
  assert.ok(!propertyReply([], 'ro','caut chirie').includes('precizează'),'no mechanical clarification in empty reply');
}

// 4. Backend: no early refusals, research fallback, ordering, links, budget rule.
console.log('4. backend wiring');
{
  const backend=readFileSync(new URL('./backend.js',import.meta.url),'utf8');
  assert.ok(!backend.includes('Nu pot interpreta sigur bugetul'),'mechanical budget refusal removed');
  assert.ok(!backend.includes('Nu am momentan o sursă imobiliară autorizată'),'property refusal removed');
  assert.ok(backend.includes('propertyListingSourcesConfigured'),'property fallback flag present');
  assert.ok(backend.includes("'no_verified_matches'"),'unverified discovery links cannot become offer lists');
  assert.ok(backend.includes('answerFocus.mode!==\'research_report\''),'compactDeep no longer truncates research answers');
  assert.ok(backend.includes('ORDERING: every multi-item list is deliberately ordered'),'ordering rule in prompt');
  assert.ok(backend.includes('by price ascending'),'price-ascending ordering');
  assert.ok(backend.includes('every listed item carries its source link and its key details'),'link+details per item');
  assert.ok(backend.includes('Property (rooms · zone · area on one line) | Price | Source'),'compact property table columns fit one phone screen');
  assert.ok(backend.includes('Source cell MUST be a markdown link'),'listing source cell is a link');
  assert.ok(backend.includes('never answer with an empty refusal'),'no empty refusal rule');
  assert.ok(backend.includes('PROPRIETATE | Zonă')||backend.includes('Proprietate | Zonă | Suprafață | Camere | Preț | Sursă'),'RO property columns');
  assert.match(backend,/const API_VERSION = "v2(?:3[1-9]|[4-9]\d)"/,'API version is at least v231 for this delivery (exact numbers caused churn)');
  const vehicles=readFileSync(new URL('./vehicle_listing_evidence.mjs',import.meta.url),'utf8');
  assert.ok(vehicles.includes('const price=Number(row.price)')&&vehicles.includes("cap.kind==='max'&&price>cap.value")&&vehicles.includes("cap.kind==='min'&&price<cap.value")&&vehicles.includes("cap.kind==='range'&&(price<cap.min||price>cap.max)"),'vehicle filter applies max/min/range price constraints');
  assert.ok(vehicles.includes("(a.price??Infinity)-(b.price??Infinity)"),'vehicle rows ordered by price ascending');
}

// 5. Reader header save icon -> Documentele mele.
console.log('5. answer reader save icon');
{
  const frontend=readFileSync(new URL('./index.js',import.meta.url),'utf8');
  assert.ok(frontend.includes("answer-reader-save-btn"),'save icon class present');
  assert.ok(frontend.includes("eduOpenPrint('save',{title:readerTitle,text:String(text)})")||frontend.includes('eduOpenPrint("save"'),'save icon writes to My Documents');
  assert.ok(frontend.includes("Salvează în Documentele mele"),'RO save label');
  assert.ok(frontend.includes("header.append(title,saveBtn,close)"),'save icon sits in the window header');
  assert.ok(frontend.includes("[saveBtn,close,"),'save icon keyboard reachable');
  assert.match(frontend,/version: "1\.0\.(?:199|[2-9]\d\d)"/,'UI version is at least 1.0.199 for this delivery');
}

console.log('PASS: property repaired, lists indexed, save icon, no mechanical refusals');
