// Independent oracle for the user's 501996 screenshot report. Deliberately
// does not use funPuzzleRuns, slot metadata, or any bar/separator flags.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {FUN_ASTRO_CORE_SCRIPT} from './extra_fun_core.mjs';
import {FUN_GENERATOR_SCRIPT} from './extra_fun_generator.mjs';
import {FUN_CROSSING_WORDS} from './extra_fun_crossword_words.mjs';
import {FUN_MAGAZINE_LAYOUTS} from './extra_fun_crossword_magazine.mjs';
import {FUN_ENGLISH_WORDS} from './extra_fun_crossword_en.mjs';
const api=new Function(FUN_ASTRO_CORE_SCRIPT+FUN_GENERATOR_SCRIPT+`return {
 generate:funGeneratePuzzle,words:funArrowWords,
 fallback(seed,language){const f=funArrowFill;funArrowFill=()=>null;try{return funGeneratePuzzle('integrame',seed,'',language)}finally{funArrowFill=f}}
};`)();
const dictionaries=Object.fromEntries(['ro','en'].map(lang=>[lang,new Map(api.words(lang).map(w=>[w[0],w[1]]))]));
assert.equal(api.words('en-GB'),api.words('en'));
assert.notEqual(api.words('ro'),api.words('en'));
for(const lang of ['de','fr','xx'])assert.throws(()=>api.generate('integrame',1,'',lang),/CROSSWORD_LANGUAGE_UNAVAILABLE/);
// These extracted scripts run with network disabled: puzzle creation cannot quietly use AI.
globalThis.fetch=()=>{throw Error('Crossword attempted network access')};
assert.equal(new Set(FUN_ENGLISH_WORDS.map(w=>w[0])).size,FUN_ENGLISH_WORDS.length);
for(const [word,clue] of FUN_ENGLISH_WORDS){assert.match(word,/^[A-Z]{2,10}$/);assert.ok(clue.length>=3,word);}
assert.equal(new Set(FUN_CROSSING_WORDS.map(w=>w[0])).size,FUN_CROSSING_WORDS.length);
for(const [word,clue] of FUN_CROSSING_WORDS){assert.match(word,/^[A-Z]{2,10}$/);assert.ok(clue.length>8);assert.doesNotMatch(clue,/Nu include|Nu se folosește|prescurtat|formă rară/);}
for(const [lang,dict] of Object.entries(dictionaries))for(const [word,clue] of dict){
 if(lang==='en')assert.ok(!clue.toUpperCase().split(/[^A-Z]+/).includes(word),'English clue leaks answer: '+word);
}
function literalRuns(p){
 const out=[];
 for(const [dir,dr,dc] of [['across',0,1],['down',1,0]])for(let r=0;r<p.height;r++)for(let c=0;c<p.width;c++){
  const letter=(rr,cc)=>rr>=0&&cc>=0&&rr<p.height&&cc<p.width?p.grid[rr*p.width+cc].letter:'';
  if(!letter(r,c)||letter(r-dr,c-dc))continue;
  let word='',cells=[];for(let rr=r,cc=c;letter(rr,cc);rr+=dr,cc+=dc){word+=letter(rr,cc);cells.push(rr*p.width+cc)}
  if(word.length>=2)out.push({row:r,col:c,dir,word,cells});
 }
 return out;
}
const key=e=>[e.row,e.col,e.dir,e.word].join(':');
const old=JSON.parse(readFileSync(new URL('./tests_fixtures/integrame_501996_barred.json',import.meta.url),'utf8'));
assert.notDeepEqual(literalRuns(old).map(key).sort(),old.entries.map(key).sort(),'This oracle must reject the previously shipped barred grid, not certify it again');
function validate(p){
 const runs=literalRuns(p),dictionary=dictionaries[p.language];
 assert.ok(dictionary,'Each board declares its own supported language');
 assert.ok(p.width>=8&&p.height>=8,'Magazine grid, not a tiny word square');
 assert.ok(p.entries.length>=23);
 assert.ok(p.entries.filter(e=>e.hintRow>0&&e.hintCol>0).length>=5,'Definitions distributed inside the board');
 assert.deepEqual(runs.map(key).sort(),p.entries.map(key).sort(),'Every visually adjacent 2+ run is a real defined word');
 assert.equal(new Set(p.entries.map(e=>e.word)).size,p.entries.length,'No duplicate answer');
 const directions=new Map(),owners=new Map();
 runs.forEach((e,i)=>{
  assert.ok(dictionary.has(e.word),'Dictionary answer: '+e.word);
  if(p.language==='en')assert.equal(p.entries.find(x=>key(x)===key(e)).clue,dictionary.get(e.word),'English clues must come from the English vocabulary, never translated Romanian answers');
  for(const k of e.cells){(directions.get(k)||directions.set(k,new Set()).get(k)).add(e.dir);(owners.get(k)||owners.set(k,[]).get(k)).push(i)}
 });
 const letters=p.grid.filter(c=>c.letter).length;
 assert.ok([...directions.values()].filter(d=>d.size===2).length/letters>=.9,'At least 90% of letters cross two genuinely defined words');
 assert.equal(directions.size,letters,'No filler or orphan letter');
 const across=runs.filter(e=>e.dir==='across').length;
 assert.ok(across/runs.length>=.4&&across/runs.length<=.6,'Comparable numbers of horizontal and vertical words');
 const seen=new Set([0]),queue=[0];while(queue.length){for(const k of runs[queue.shift()].cells)for(const n of owners.get(k))if(!seen.has(n)){seen.add(n);queue.push(n)}}
 assert.equal(seen.size,runs.length,'All words form one connected crossword, not separate small games');
 assert.equal(p.grid.filter(c=>c.legend).length,1,'Only the single direction legend is not a letter/definition');
 assert.equal(p.grid[0].legend,true);
 for(const cell of p.grid){
  assert.ok(cell.letter||cell.hint||cell.legend,'No dead cell');
  assert.ok(!cell.barRight&&!cell.barBottom&&!cell.block,'No hidden bars or black filler');
  if(cell.letter)assert.ok(!cell.hint&&!cell.legend);
 }
 for(const e of p.entries){
  const dr=+(e.dir==='down'),dc=1-dr;
  assert.ok(e.row-e.hintRow>=0&&e.row-e.hintRow<=1&&e.col-e.hintCol>=0&&e.col-e.hintCol<=1,'Only explicit adjacent or one-step bent arrows');
  assert.ok(e.row!==e.hintRow||e.col!==e.hintCol);
  assert.ok(p.grid[e.hintRow*p.width+e.hintCol].hints.length<=2,'At most two definitions in a cell');
  const cell=p.grid[e.hintRow*p.width+e.hintCol];
  assert.ok(cell.hints?.some(h=>h.dir===e.dir&&h.clue===e.clue&&h.row===e.row&&h.col===e.col&&h.entryId===e.entryId),'Every word has an exact, explicitly located actionable clue');
 }
}
const start=Date.now(),shapes=new Set(),fills=new Set();let slowest=0;
for(const language of ['ro','en'])for(let seed=1;seed<=300;seed++){
 const before=Date.now(),p=api.generate('integrame',seed*104729,'',language);slowest=Math.max(slowest,Date.now()-before);validate(p);
 shapes.add(p.width+'x'+p.height+':'+p.grid.map(c=>c.letter?'L':c.legend?'K':'D').join(''));
 fills.add(p.entries.map(e=>e.word).join('|'));
 if(seed<=120)validate(api.fallback(seed*7919,language));
}
assert.ok(shapes.size>=12,'Geometry variation, including transposition: '+shapes.size);
assert.ok(fills.size>=60,'Actual answer variation rather than cycling a few prefilled puzzles: '+fills.size);
for(const lang of ['ro','en'])assert.ok(FUN_MAGAZINE_LAYOUTS[lang].length>=5,'Multiple authored geometries per language');
for(const [lang,templates] of Object.entries(FUN_MAGAZINE_LAYOUTS))for(const template of templates){
 const grid=Array.from({length:template.width*template.height},()=>({letter:''}));
 let slot=0;for(const dir of ['across','down'])for(let r=1;r<template.height;r++)for(let c=1;c<template.width;c++){
  const dr=+(dir==='down'),dc=1-dr,at=(rr,cc)=>rr>=0&&cc>=0&&rr<template.height&&cc<template.width&&template.mask[rr*template.width+cc]==='1';
  if(!at(r,c)||at(r-dr,c-dc))continue;let cells=[];for(let rr=r,cc=c;at(rr,cc);rr+=dr,cc+=dc)cells.push(rr*template.width+cc);if(cells.length<2)continue;
  const word=template.words[slot++];assert.ok(dictionaries[lang].has(word));assert.equal(word.length,cells.length);cells.forEach((k,i)=>{assert.ok(!grid[k].letter||grid[k].letter===word[i]);grid[k].letter=word[i]});
 }
 assert.equal(slot,template.words.length);assert.deepEqual(literalRuns({...template,grid}).map(e=>e.word),template.words,'Every complete published fallback checked independently');
}
console.log('PASS independent literal-adjacency crossword oracle: rejects APK501996 regression; 600 bilingual fills + 240 forced fallbacks, >=90% two-axis letters, balanced axes, connected words, distributed, explicitly targeted definitions, no bars/filler; '+shapes.size+' geometries / '+fills.size+' answers; '+(Date.now()-start)+'ms total, '+slowest+'ms slowest');
