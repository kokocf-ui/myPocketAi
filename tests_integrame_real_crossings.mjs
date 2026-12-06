// Independent oracle for the user's 501996 screenshot report. Deliberately
// does not use funPuzzleRuns, slot metadata, or any bar/separator flags.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {FUN_ASTRO_CORE_SCRIPT} from './extra_fun_core.mjs';
import {FUN_GENERATOR_SCRIPT} from './extra_fun_generator.mjs';
import {FUN_CROSSING_WORDS} from './extra_fun_crossword_words.mjs';
import {FUN_CROSSING_LAYOUTS} from './extra_fun_crossword_layouts.mjs';
const api=new Function(FUN_ASTRO_CORE_SCRIPT+FUN_GENERATOR_SCRIPT+`return {
 generate:funGeneratePuzzle,words:funArrowWords,
 fallback(seed){const f=funArrowFill;funArrowFill=()=>null;try{return funGeneratePuzzle('integrame',seed)}finally{funArrowFill=f}}
};`)();
const dictionary=new Map(api.words().map(w=>[w[0],w[1]]));
assert.equal(new Set(FUN_CROSSING_WORDS.map(w=>w[0])).size,FUN_CROSSING_WORDS.length);
for(const [word,clue] of FUN_CROSSING_WORDS){assert.match(word,/^[A-Z]{2,10}$/);assert.ok(clue.length>8);assert.doesNotMatch(clue,/Nu include|Nu se folosește|prescurtat|formă rară/);}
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
 const runs=literalRuns(p);
 assert.deepEqual(runs.map(key).sort(),p.entries.map(key).sort(),'Every visually adjacent 2+ run is a real defined word');
 assert.equal(new Set(p.entries.map(e=>e.word)).size,p.entries.length,'No duplicate answer');
 const directions=new Map(),owners=new Map();
 runs.forEach((e,i)=>{
  assert.ok(dictionary.has(e.word),'Dictionary answer: '+e.word);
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
  assert.equal(e.hintRow,e.row-dr);assert.equal(e.hintCol,e.col-dc);
  const cell=p.grid[e.hintRow*p.width+e.hintCol];
  assert.ok(cell.hints?.some(h=>h.dir===e.dir&&h.clue===e.clue),'Every word has its own immediately preceding actionable definition');
 }
}
const start=Date.now(),shapes=new Set(),fills=new Set();let slowest=0;
for(let seed=1;seed<=600;seed++){
 const before=Date.now(),p=api.generate('integrame',seed*104729);slowest=Math.max(slowest,Date.now()-before);validate(p);
 shapes.add(p.width+'x'+p.height+':'+p.grid.map(c=>c.letter?'L':c.legend?'K':'D').join(''));
 fills.add(p.entries.map(e=>e.word).join('|'));
 if(seed<=120)validate(api.fallback(seed*7919));
}
assert.ok(shapes.size>=12,'Geometry variation, including transposition: '+shapes.size);
assert.ok(fills.size>=60,'Actual answer variation rather than cycling a few prefilled puzzles: '+fills.size);
assert.ok(FUN_CROSSING_LAYOUTS.length>=8,'All bounded-search fallbacks have real validated fills');
console.log('PASS independent literal-adjacency crossword oracle: rejects APK501996 regression; 600 fills + 120 forced fallbacks, >=90% two-axis letters, balanced axes, connected words, real immediate definitions, no bars/filler; '+shapes.size+' geometries / '+fills.size+' answers; '+(Date.now()-start)+'ms total, '+slowest+'ms slowest');
