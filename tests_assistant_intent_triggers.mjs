// tests_assistant_intent_triggers.mjs
// USER RULE 2026-12-07: no mechanical keyword dialog. The assistant must detect
// intent triggers (table, "toate...", price/year criteria, comparison) from ANY
// natural phrasing and act automatically: forced table, exhaustive lists, hard
// filters that throw out everything not matching the criteria.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {detectAnswerDirectives,directivePromptBlock,criteriaSearchFragment} from './assistant_intent_triggers.mjs';
import {planAnswerFocus} from './answer_focus.mjs';

const near=(a,b,eps)=>Math.abs(a-b)<eps;

// 1. Table triggers from varied natural phrasing (RO diacritics, EN, typos).
console.log('1. table triggers from natural phrasing');
for(const phrase of [
  'fă-mi un tabel cu mașinile astea','vreau într-un tabel','sub formă de tabel te rog',
  'pune-le într-un tabel','un tabel comparativ','table please','put it in a table',
  'side by side table','comparație pe coloane','TABEL cu prețurile'
]){
  const d=detectAnswerDirectives(phrase);
  assert.ok(d.forceTable,`table trigger for: ${phrase}`);
}
assert.ok(!detectAnswerDirectives('ce mașină îmi recomanzi?').forceTable,'no false table trigger');

// 2. Exhaustive triggers ("toate...", lista completă).
console.log('2. exhaustive list triggers');
for(const phrase of [
  'toate modelele de Duster','vreau toate variantele','arată-mi toate opțiunile',
  'toate ofertele disponibile','all available options','every model on the market',
  'lista completă de facultăți','nu te limita la câteva','comprehensive list of lenders',
  'toate tipurile de permise','vreau toate anunțurile'
]){
  const d=detectAnswerDirectives(phrase);
  assert.ok(d.exhaustive,`exhaustive trigger for: ${phrase}`);
}
assert.ok(!detectAnswerDirectives('toată lumea știe asta').exhaustive,'no false exhaustive on "toată lumea"');

// 3. Price/criteria triggers with operators and currencies.
console.log('3. price and year criteria parsing');
{
  const max1=detectAnswerDirectives('ce mașini găsești sub 5000€?');
  assert.ok(max1.hasCriteria&&max1.criteria[0].type==='price'&&max1.criteria[0].operator==='max');
  assert.ok(near(max1.criteria[0].value,5000,0.01)&&max1.criteria[0].currency==='EUR');
  const max2=detectAnswerDirectives('caut apartament până în 10.000 de lei');
  assert.ok(max2.criteria.some(c=>c.type==='price'&&c.operator==='max'&&near(c.value,10000,0.01)&&c.currency==='RON'),'RON max criterion');
  const max3=detectAnswerDirectives('budget is under 3000 dollars');
  assert.ok(max3.criteria.some(c=>c.type==='price'&&c.operator==='max'&&c.currency==='USD'),'USD max criterion');
  const min1=detectAnswerDirectives('ceva de la 2000 de lei în sus');
  assert.ok(min1.criteria.some(c=>c.type==='price'&&c.operator==='min'&&near(c.value,2000,0.01)),'min criterion');
  const range=detectAnswerDirectives('între 2000 și 5000 de lei');
  assert.ok(range.criteria.some(c=>c.type==='price'&&c.operator==='range'&&near(c.value2,5000,0.01)),'range criterion');
  const year=detectAnswerDirectives('mașini din 2020 încoace');
  assert.ok(year.criteria.some(c=>c.type==='year'&&c.value===2020),'year criterion');
  assert.ok(!detectAnswerDirectives('cât costă un telefon?').hasCriteria,'no false criteria');
}

// 4. Comparison and sources triggers.
console.log('4. comparison and sources triggers');
assert.ok(detectAnswerDirectives('compară Duster cu Jogger').compare,'compare trigger');
assert.ok(detectAnswerDirectives('care e mai bun dintre ele?').compare,'"care e mai bun" trigger');
assert.ok(detectAnswerDirectives('arată cu surse').sources,'sources trigger');

// 5. Directive prompt block: hard-filter and anti-invention rules present.
console.log('5. directive prompt block contract');
{
  const d=detectAnswerDirectives('toate modelele sub 5000€ într-un tabel');
  const block=directivePromptBlock(d,'ro');
  assert.ok(block.includes('TABEL'),'table directive');
  assert.ok(block.includes('EXHAUSTIV'),'exhaustive directive');
  assert.ok(block.includes('aruncă la o parte'),'hard filter directive');
  assert.ok(block.includes('nu îl include nici măcar cu mențiuni'),'filter excludes from answer');
  assert.ok(block.includes('fără să inventezi rânduri'),'anti-invention');
  assert.ok(block.includes('fără să-i ceri reformulări'),'never asks to rephrase');
  assert.ok(block.includes('an necunoscut')||block.includes('prețuri identice'),'uniform-price fabrication red flag in exhaustive block');
  assert.ok(block.includes('tabel markdown compact'),'exhaustive comparison lists use a table');
  const enBlock=directivePromptBlock(detectAnswerDirectives('all models under 5000 euro in a table'),'en');
  assert.ok(enBlock.includes('USER DIRECTIVES')&&enBlock.includes('throw out EVERY result'),'EN block');
  assert.equal(directivePromptBlock(detectAnswerDirectives('bună ziua'),'ro'),'','no block without triggers');
}

// 6. Criteria search fragment feeds the web search.
console.log('6. criteria search fragment');
{
  const d=detectAnswerDirectives('sub 5000€');
  const fragRo=criteriaSearchFragment(d,'ro');
  assert.ok(fragRo.includes('pret sub 5000')&&fragRo.includes('EUR'),'RO price fragment');
  const fragEn=criteriaSearchFragment(detectAnswerDirectives('under 3000 dollars'),'en');
  assert.ok(fragEn.includes('price under 3000')&&fragEn.includes('USD'),'EN price fragment');
  assert.equal(criteriaSearchFragment(detectAnswerDirectives('salut'),'ro'),'','no fragment without criteria');
}

// 7. planAnswerFocus: triggers force research_report budgets.
console.log('7. focus plan forced by triggers');
{
  const table=planAnswerFocus('fă-mi un tabel',{directives:detectAnswerDirectives('fă-mi un tabel')});
  assert.equal(table.mode,'research_report','table forces research report');
  const exhaustive=planAnswerFocus('toate modelele',{directives:detectAnswerDirectives('toate modelele')});
  assert.equal(exhaustive.mode,'research_report','exhaustive forces research report');
  assert.equal(exhaustive.max_tokens,2600,'exhaustive gets the bigger budget');
  const priced=planAnswerFocus('sub 5000',{directives:detectAnswerDirectives('sub 5000€')});
  assert.equal(priced.mode,'research_report','price criteria force research report');
  const casual=planAnswerFocus('bună ce mai faci',{directives:detectAnswerDirectives('bună ce mai faci')});
  assert.notEqual(casual.mode,'research_report','chat stays lightweight');
}

// 8. Backend and version wiring.
console.log('8. backend and version wiring');
{
  const backend=readFileSync(new URL('./backend.js',import.meta.url),'utf8');
  assert.ok(backend.includes('import {detectAnswerDirectives,directivePromptBlock,criteriaSearchFragment} from "./assistant_intent_triggers.mjs"'),'backend imports the trigger module');
  assert.ok(backend.includes('const answerDirectives=detectAnswerDirectives(message)'),'directives detected from the message');
  assert.ok(backend.includes('directives:answerDirectives'),'directives drive the focus plan');
  assert.ok(backend.includes('criteriaSearchFragment(answerDirectives'),'search queries are criteria-filtered');
  assert.ok(backend.includes('if(answerDirectives.any)systemMessage+=directivePromptBlock('),'directives reach the system prompt');
  assert.match(backend,/const API_VERSION = "v2(?:2[2-9]|[3-9]\d)"/,'API version is at least v222 (exact pins break on every delivery)');
  const frontend=readFileSync(new URL('./index.js',import.meta.url),'utf8');
  assert.match(frontend,/version: "1\.0\.(?:19[6-9]|[2-9]\d\d)"/,'UI version is at least 1.0.196');
}

console.log('PASS: intent triggers work from natural phrasing (table, all, filters)');
