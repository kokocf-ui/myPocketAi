import assert from 'node:assert/strict';
import {FUN_ASTRO_CORE_SCRIPT} from './extra_fun_core.mjs';
import {FUN_GENERATOR_SCRIPT} from './extra_fun_generator.mjs';
import {EXTRA_FUN_UI_SCRIPT,EXTRA_FUN_UI_STYLE} from './extra_fun_ui.mjs';
import {EXTRA_TOOLS_WORKSPACE_SCRIPT} from './extra_tools_workspace.mjs';
const api=new Function(FUN_ASTRO_CORE_SCRIPT+FUN_GENERATOR_SCRIPT+
 'return {FUN_WORDS,funArrowWords,funGeneratePuzzle,funPuzzleRuns,funDailyMaxim,funDailyJoke,funDailyForecast,funDayNumber,funLocalDateKey};')();
assert.ok(api.FUN_WORDS.length>=120,'Word bank should support varied Romanian puzzles');
assert.equal(new Set(api.FUN_WORDS.map(x=>x[0])).size,api.FUN_WORDS.length,'Word bank words must be unique');
for(const [word,clue] of api.FUN_WORDS){
 assert.match(word,/^[A-Z]+$/,'No accents in grid alphabet');
 assert.ok(clue.length>8,'Each crossword word must have a genuine clue');
}
for(const mode of ['rebus','integrame']){
 const shapes=new Set();
 for(let seed=1;seed<=14;seed++){
  const p=api.funGeneratePuzzle(mode,seed*9173);
  assert.equal(p.mode,mode);
  assert.ok(p.width>=5&&p.height>=5&&p.width<=12&&p.height<=12);
  assert.equal(p.grid.length,p.width*p.height);
  assert.ok(mode==='rebus'?p.entries.length===20:p.entries.length===api.funPuzzleRuns(p).length,'Every literal adjacent run must have a definition');
  assert.ok(p.density>=(mode==='rebus'?.42:.95),'Integrame must use every cell, not merely pass a density floor');
  if(mode==='integrame')assert.ok(p.grid.every(c=>c.letter||c.hint||c.legend),'No dead cells, including cells disguised as blocks');
  assert.equal(p.grid.filter(x=>!x.letter&&!x.hint&&!x.block&&!x.legend).length,0,'Every square must be an answer, a clue or a separator');
  // User report 2026-12-05: columns were arbitrary stacked letters. Every horizontal AND vertical
  // run of 2+ letters must now be exactly one real word with its own definition.
  const key=x=>x.dir+':'+x.row+':'+x.col+':'+x.word;
  assert.deepEqual(api.funPuzzleRuns(p).map(key).sort(),p.entries.map(key).sort(),'Every row and column run is a defined dictionary word');
  const dict=new Set((mode==='integrame'?api.funArrowWords():api.FUN_WORDS).map(w=>w[0]));for(const e of p.entries)assert.ok(dict.has(e.word),'Real word: '+e.word);
  const occupied=new Map(),directions=new Set(),hints=new Set();
  for(const e of p.entries){
   assert.ok(e.word&&e.clue);
   directions.add(e.dir);
   for(let i=0;i<e.word.length;i++){
    const r=e.row+(e.dir==='down'?i:0),c=e.col+(e.dir==='across'?i:0);
    assert.ok(r>=0&&r<p.height&&c>=0&&c<p.width,'No out-of-bounds letter');
    assert.equal(p.grid[r*p.width+c].letter,e.word[i],'Every letter must match its answer');
    const key=r+','+c;if(occupied.has(key))assert.equal(occupied.get(key),e.word[i]);
    occupied.set(key,e.word[i]);
   }
   if(mode==='integrame'){
    assert.ok(Number.isInteger(e.hintRow)&&Number.isInteger(e.hintCol));
    assert.ok(e.hintRow>=0&&e.hintCol>=0&&e.hintRow<p.height&&e.hintCol<p.width);
    const cell=p.grid[e.hintRow*p.width+e.hintCol],h=(cell.hints||[cell.hint]).find(h=>h?.clue===e.clue&&h.dir===e.dir);
    assert.ok(h,'Definitions must be placed in grid and point to their answer');
    hints.add(e.hintRow+','+e.hintCol);
   }
  }
  assert.ok(directions.has('across')&&directions.has('down'));
  assert.ok(![...hints].some(k=>occupied.has(k)),'Clue cells and answers must never collide');
  shapes.add(p.entries.map(e=>e.word+':'+e.row+':'+e.col).join('|'));
 }
 assert.ok(shapes.size>=8,'Regenerate must produce new layouts, not cycle through 4 fixed puzzles');
}

// User report: grids looked the same (always 4 letters | separator | 5 letters on every row).
{
 const api2=new Function(FUN_ASTRO_CORE_SCRIPT+FUN_GENERATOR_SCRIPT+'return {funGeneratePuzzle,funArrowWords,FUN_HARD_CLUES,FUN_WORDS};')();
 const norm=x=>x.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toUpperCase();
 const api3=new Function(FUN_ASTRO_CORE_SCRIPT+FUN_GENERATOR_SCRIPT+'return funPuzzleRuns;')();
 const patterns=new Set(),verticalSets=new Set();
 for(let seed=1;seed<=40;seed++){
  const p=api2.funGeneratePuzzle('integrame',seed*7919,'dificil');
  patterns.add(p.width+':'+p.height+':'+p.grid.map(c=>c.letter?'1':'0').join(''));verticalSets.add(p.entries.filter(e=>e.dir==='down').map(e=>e.col+':'+e.row+':'+e.word.length).join('|'));
  assert.ok(p.density>=.95);assert.ok(p.grid.every(c=>c.letter||c.hint||c.legend),'No dead cells in any layout');
  assert.equal(api3(p).length,p.entries.length,'No undefined letter runs');
  for(const e of p.entries){
   assert.equal(e.clue,api2.FUN_HARD_CLUES[e.word]||api2.funArrowWords().find(w=>w[0]===e.word)?.[1],'Arrowwords keep genuine indirect definitions without difficulty selection');
   assert.ok(!norm(e.clue).split(/[^A-Z]+/).includes(e.word),'A definition must never contain its own answer: '+e.word);
  }
 }
 assert.ok(patterns.size>=8,'Multiple genuinely interlocking geometries, not a rotated stripe layout: '+patterns.size);
 assert.ok(verticalSets.size>=8,'Both word positions and lengths change: '+verticalSets.size);
 assert.deepEqual(api2.funGeneratePuzzle('integrame',11,'mediu'),api2.funGeneratePuzzle('integrame',11,'dificil'),'Legacy difficulty arguments must not restrict arrowword generation');
 for(const w of api2.FUN_WORDS)assert.ok(api2.FUN_HARD_CLUES[w[0]],'Every word has a difficult definition: '+w[0]);
 for(let seed=1;seed<=600;seed++){
  const p=api2.funGeneratePuzzle('integrame',seed*104729);
  assert.ok(p.grid.every(c=>c.letter||c.hint||c.legend),'Zero dead cells across 600 generations');
  const key=e=>[e.dir,e.row,e.col,e.word].join(':');
  assert.deepEqual(api3(p).map(key).sort(),p.entries.map(key).sort(),'All literal adjacent runs have real definitions without using bars');
  assert.equal(new Set(p.entries.map(e=>e.word)).size,p.entries.length,'No repeated answer');
 }
}
assert.ok(!/repeat\(4,minmax\(0,1fr\)\) 5px/.test(EXTRA_FUN_UI_SCRIPT),'Grid columns follow the puzzle width; separators are no longer a fixed column');
for(const phrase of ['fără diacritice','Lucrează pe treceri','de exemplu','Nu există spații moarte'])assert.ok(EXTRA_FUN_UI_SCRIPT.includes(phrase),'Complete integrame rules: '+phrase);
for(const phrase of ['exact o singură dată','Tehnica 1','Tehnica 2','Nu trebuie să ghicești','↶ anulează','Joc nou generează'])assert.ok(EXTRA_FUN_UI_SCRIPT.includes(phrase),'Complete Sudoku rules: '+phrase);
const normalArrow=api.funGeneratePuzzle('integrame',2,'mediu');
const rotatedArrow=api.funGeneratePuzzle('integrame',3,'mediu');
for(const p of [normalArrow,rotatedArrow]){const n=p.entries.filter(e=>e.dir==='across').length;assert.ok(n/p.entries.length>=.4&&n/p.entries.length<=.6,'Both axes have comparable numbers of real words');}
for(const board of [normalArrow,rotatedArrow])for(const e of board.entries){
 const cell=board.grid[e.hintRow*board.width+e.hintCol];
 assert.ok((cell.hints||[cell.hint]).some(h=>h.dir===e.dir&&h.clue===e.clue),'Each definition arrow must lead toward its own answer, including transposed dual clues');
}
for(const mode of ['rebus','integrame']){
 const p=api.funGeneratePuzzle(mode,321,'mediu');
 assert.ok(mode==='rebus'?p.entries.length===16:p.grid.every(c=>c.letter||c.hint||c.legend),'Rebus legacy medium stays at 16; integrame ignores difficulty and fills every cell');
 assert.ok(p.density>=(mode==='rebus'?.42:.58));
}
const base=new Date(2026,10,24,12),maxims=new Set(),jokes=new Set();
for(let i=0;i<365;i++){
 const d=new Date(base);d.setDate(d.getDate()+i);
 const key=api.funLocalDateKey(d);
 maxims.add(api.funDailyMaxim(key));jokes.add(api.funDailyJoke(key));
}
assert.equal(maxims.size,36,'Vetted finite source-linked collection replaces fabricated combinations');
assert.equal(jokes.size,30,'Only complete coherent dialogues, not randomized question/punchline combinations');
const begin=new Date(2026,10,23,12),readings=new Set(),sectionTexts=Array.from({length:6},()=>new Set());
for(let i=0;i<31;i++){
 const d=new Date(begin);d.setDate(d.getDate()+i);
 const response=api.funDailyForecast(4,api.funLocalDateKey(d),false);
 assert.equal(response.length,7,'Every day of a weekly/monthly view carries a full reading, not two vague lines');
 assert.deepEqual(response.slice(0,6).map(line=>line.split(' — ')[0]),['💼 Muncă și planuri','💰 Bani și resurse','❤️ Dragoste și relații','👥 Familie și prieteni','🌿 Energie și echilibru','🔮 Mesajul zilei'],'Topic labels stay fixed; only the advice rotates');
 assert.match(response[6],/^(🌿 Odihnă|🤝 Prieteni|📚 Învățare) — /);
 assert.ok(response.join(' ').length>=600,'Substantive per-day content');
 readings.add(response.join('|'));
 response.slice(0,6).forEach((line,k)=>sectionTexts[k].add(line));
}
assert.equal(readings.size,31,'Every date gets its own reading');
sectionTexts.forEach((set,k)=>assert.ok(set.size>=18,'Section '+k+' must rotate across days, not repeat a constant text: '+set.size));
assert.match(EXTRA_FUN_UI_SCRIPT,/funGeneratePuzzle\(mode,funPuzzleSeed\(\),\'dificil\',arrow\?language:\'ro\'\)/);
assert.match(EXTRA_FUN_UI_SCRIPT,/funDailyMaxim\(today\)/);
assert.match(EXTRA_FUN_UI_SCRIPT,/funDailyJoke\(today\)/);
assert.match(EXTRA_FUN_UI_SCRIPT,/funDailyForecast\(idx,dateKey,humor\)/);
assert.match(EXTRA_FUN_UI_SCRIPT,/funDailyMaxim\(key\)/);
assert.match(EXTRA_FUN_UI_SCRIPT,/extraFunMaximMeaning/);
assert.match(EXTRA_FUN_UI_SCRIPT,/extra-fun-in-grid-clue/);
assert.match(EXTRA_FUN_UI_SCRIPT,/Generează alt careu/);
assert.match(EXTRA_FUN_UI_STYLE,/#155b59/,'Entertainment buttons should match Transport teal');
assert.match(EXTRA_FUN_UI_STYLE,/#112f43/,'Data-entry fields must keep the dark blue input style');
assert.doesNotMatch(EXTRA_FUN_UI_SCRIPT,/Explică bancul/,'Do not explain jokes');
assert.doesNotMatch(EXTRA_FUN_UI_SCRIPT,/nu se opresc după 12/,'Do not display internal collection counts');
assert.match(EXTRA_FUN_UI_SCRIPT,/extra-fun-jokes-archive/,'Joke collection must be visible within its own modal');
assert.match(EXTRA_FUN_UI_STYLE,/extra-fun-short-button/);
assert.ok(EXTRA_TOOLS_WORKSPACE_SCRIPT.includes('function funGeneratePuzzle'));
console.log('PASS generated Romanian rebus and arrowword puzzles, continuous daily maxims/jokes, day-specific horoscopes and compact green controls');

assert.doesNotMatch(EXTRA_FUN_UI_SCRIPT.slice(EXTRA_FUN_UI_SCRIPT.indexOf('function extraFunWordGame'),EXTRA_FUN_UI_SCRIPT.indexOf('function extraFunSudoku')),/Complexitate|extraFunSelect/,'No word-game difficulty selector');
for(const c of ['extra-fun-crossword-legend','extra-fun-dual-clue'])assert.ok(EXTRA_FUN_UI_STYLE.includes(c),'Dense layout boundary/dual-clue rendering: '+c);
