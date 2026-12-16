import assert from 'node:assert/strict';
import vm from 'node:vm';
import {FUN_ASTRO_CORE_SCRIPT} from './extra_fun_core.mjs';
import {EXTRA_FUN_UI_SCRIPT,EXTRA_FUN_UI_STYLE} from './extra_fun_ui.mjs';
import {EXTRA_TOOLS_SIX_NAV_SCRIPT,EXTRA_TOOLS_SIX_NAV_STYLE} from './extra_tools_six_nav.mjs';
import {EXTRA_TOOLS_WORKSPACE_SCRIPT,EXTRA_TOOLS_WORKSPACE_STYLE} from './extra_tools_workspace.mjs';
import frontend from './index.js';

for(const [name,script] of [['astro',FUN_ASTRO_CORE_SCRIPT],['fun ui',EXTRA_FUN_UI_SCRIPT],
 ['navigation',EXTRA_TOOLS_SIX_NAV_SCRIPT],['tools bundle',EXTRA_TOOLS_WORKSPACE_SCRIPT]]){
 assert.doesNotThrow(()=>new vm.Script(script,{filename:name+'.js'}),name+' must parse as JS');
}
const f=new Function(FUN_ASTRO_CORE_SCRIPT+';return {funParseBirth,funSunSign,funSolarLongitude,funAscendantLongitude,funChineseZodiac,funSolarAspect,funSudokuGenerate,funSudokuUnique,funDailyPick,funHoroscope,funBirthReading,FUN_MAXIMS,FUN_JOKES};')();
assert.equal(f.funParseBirth('2026-02-30','12:00',0),null,'Invalid leap date must not normalize');
assert.equal(f.funParseBirth('2024-02-29','12:00',2).toISOString(),'2024-02-29T10:00:00.000Z');
assert.equal(f.funParseBirth('1899-01-01','12:00',0),null);
assert.equal(f.funParseBirth('2026-05-21','12:00',25),null);
for(const [date,sign] of [
 ['2026-01-15',9],['2026-03-21',0],['2026-04-25',1],
 ['2026-08-15',4],['2026-11-23',8],['2026-12-25',9]
]){
 assert.equal(f.funSunSign(new Date(date+'T12:00:00Z')),sign,'Sun sign for '+date);
}
const utc=f.funParseBirth('1990-08-20','12:00',2);
assert.ok(Number.isFinite(f.funAscendantLongitude(utc,51.5,-0.13)));
assert.equal(f.funChineseZodiac(new Date('2026-01-15T12:00:00Z')).animal,'Șarpe',
 'Chinese zodiac must use Lunar New Year, not 1 January');
assert.equal(f.funChineseZodiac(new Date('2026-03-15T12:00:00Z')).animal,'Cal');
assert.equal(f.funSolarAspect(0,120).name,'trigon');
assert.equal(f.funSolarAspect(0,180).name,'opoziție');
const chartReading=f.funBirthReading(11,3);
assert.equal(chartReading.length,10,'A calculated Sun + rising-sign chart has a multi-part reading');
const chartReadingText=chartReading.map(([heading,text])=>heading+' '+text).join(' ');
assert.ok(chartReadingText.length>=1700,'Birth-chart interpretation must be detailed, not a few short labels');
assert.match(chartReadingText,/Soarele în Pești/);
assert.match(chartReadingText,/Ascendentul în Rac/);
assert.match(chartReadingText,/Întrebare de reflecție/);
assert.match(chartReadingText,/Un exercițiu de integrare/);
assert.match(chartReadingText,/nu ca verdict/);
assert.ok(Number.isNaN(f.funAscendantLongitude(utc,90,-0.13)),
 'Unsupported polar coordinates must not invent a rising sign');
assert.ok(Number.isNaN(f.funAscendantLongitude(utc,51,250)),
 'Invalid longitude must be rejected');
assert.notEqual(f.funAscendantLongitude(utc,51.5,-0.13),
 f.funAscendantLongitude(new Date(utc.getTime()+3600000),51.5,-0.13));
assert.ok(f.FUN_MAXIMS.length>=10&&f.FUN_JOKES.length>=20,'Romanian joke collection must include more than short one-liners');
for(const comic of f.FUN_JOKES)assert.ok(comic.length>=35);
for(const idx of [0,1,2,3,4,5,6,7,8,9,10,11]){
 const detailed=f.funHoroscope(idx,'2026-11-24',false,'day');
 assert.equal(detailed.length,7,'Every zodiac sign needs seven rich sections');
 assert.ok(detailed.join(' ').length>=650,'Reading must have adequate substance');
 assert.ok(detailed.some(x=>x.includes('Dragoste')));
}
{
 // Regression: the six topical sections used to be constant strings, identical every day.
 const keyOf=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
 for(const humor of [false,true])for(const idx of [0,3,6,9]){
  const whole=new Set(),perSection=Array.from({length:7},()=>new Set());
  for(let i=0;i<30;i++){
   const d=new Date(2026,11,1,12);d.setDate(d.getDate()+i);
   const r=f.funHoroscope(idx,keyOf(d),humor,'day');
   whole.add(r.join('|'));r.forEach((line,k)=>perSection[k].add(line));
  }
  assert.equal(whole.size,30,'Daily horoscope must change every day');
  perSection.slice(1).forEach((set,k)=>assert.ok(set.size>=18,'Section '+(k+1)+' must rotate day to day, got '+set.size));
  assert.deepEqual(f.funHoroscope(idx,'2026-12-04',humor,'day'),f.funHoroscope(idx,'2026-12-04',humor,'day'),'Stable within one date');
 }
}
assert.equal(f.funDailyPick(f.FUN_MAXIMS,'2026-11-24'),f.funDailyPick(f.FUN_MAXIMS,'2026-11-24'),
 'Daily maxim must stay stable on one calendar date');
assert.ok(f.funHoroscope(0,'2026-11-24',true).some(line=>line.includes('amor')),
 'Humorous horoscope must include a love-life line');
const filled=Array.from({length:9},()=>new Set());
for(const level of ['easy','medium','hard']){
 const p=f.funSudokuGenerate(level,'offline-test');
 assert.equal(p.puzzle.length,81);assert.equal(p.solution.length,81);
 assert.equal(f.funSudokuUnique(p.puzzle),1,'Each Sudoku must have one unique solution');
 assert.ok(p.clues>=25&&p.clues<=50,'Clue range must remain usable');
 for(let row=0;row<9;row++){
  const a=p.solution.slice(row*9,row*9+9);
  assert.equal(new Set(a).size,9,'Solved Sudoku row invalid');
  const b=Array.from({length:9},(_,i)=>p.solution[9*i+row]);
  assert.equal(new Set(b).size,9,'Solved Sudoku column invalid');
 }
 for(let boxr=0;boxr<9;boxr+=3)for(let boxc=0;boxc<9;boxc+=3){
  const values=[];for(let r=0;r<3;r++)for(let c=0;c<3;c++)
   values.push(p.solution[(boxr+r)*9+boxc+c]);
  assert.equal(new Set(values).size,9);
 }
 assert.ok(p.puzzle.every((v,i)=>v===0||v===p.solution[i]));
}
// Rebus and integrame now use a procedural generator, independently tested in tests_fun_generator_2026.mjs.
assert.match(EXTRA_FUN_UI_SCRIPT,/fun-daily-maxim/);
assert.match(EXTRA_FUN_UI_SCRIPT,/storage\.setItem\(key,'1'\)/,'Maxim only once per calendar date');
assert.match(EXTRA_FUN_UI_SCRIPT,/extraFunAstrology/);
assert.match(EXTRA_FUN_UI_SCRIPT,/extraFunPopup/,'Horoscope must open separate modal');
assert.match(EXTRA_FUN_UI_SCRIPT,/extraFunPopupLine/,'Detailed modal sections required');
assert.match(EXTRA_FUN_UI_SCRIPT,/extra-fun-day-strip/,'Weekly/monthly horoscope is paged per day');
assert.match(EXTRA_FUN_UI_SCRIPT,/block\.hidden=!active/,'Only one day page is shown at a time');
assert.match(EXTRA_FUN_UI_SCRIPT,/extra-fun-forecast-viewport/,'Each forecast page scrolls inside the bounded result window');
assert.match(EXTRA_FUN_UI_SCRIPT,/pageViewport\.scrollTop=0/,'Changing the page starts at the top of that day');
assert.match(EXTRA_FUN_UI_SCRIPT,/sign\.dataset\.pocketPickerMode='scroll'/,'The zodiac list uses a real scroll picker instead of requiring search');
assert.match(EXTRA_FUN_UI_SCRIPT,/partner\.dataset\.pocketPickerMode='scroll'/,'Partner zodiac choices are also browsable by scrolling');
assert.match(EXTRA_FUN_UI_SCRIPT,/function extraFunBirthChart/,'Birth-chart details open in a dedicated window');
assert.match(EXTRA_FUN_UI_STYLE,/extra-fun-paged-content/);
assert.match(EXTRA_FUN_UI_STYLE,/extra-fun-birth-form-dialog/);
assert.match(EXTRA_FUN_UI_STYLE,/extra-fun-birth-result-dialog/);
assert.match(EXTRA_FUN_UI_SCRIPT,/Ziua anterioară/);
assert.doesNotMatch(EXTRA_FUN_UI_SCRIPT,/extraFunCrossword|extraFunButton\(tabs,'Rebus'/,'Rebus removed at user request');
assert.match(EXTRA_FUN_UI_SCRIPT,/extraFunIntegrame/,'Separate arrowword grid required');
assert.match(EXTRA_FUN_UI_SCRIPT,/funGeneratePuzzle\(mode,funPuzzleSeed\(\),\'dificil\',arrow\?language:\'ro\'\)/,'Both games must generate a fresh board on demand');
assert.match(EXTRA_FUN_UI_SCRIPT,/extraFunHelp/,'Beginner game rules required');
assert.match(EXTRA_FUN_UI_SCRIPT,/extra-fun-library-layout/,'Daily card must stay pinned');
assert.match(EXTRA_FUN_UI_STYLE,/extra-fun-modal/);
assert.match(EXTRA_FUN_UI_STYLE,/extra-fun-library-layout/);
assert.match(EXTRA_FUN_UI_STYLE,/extra-fun-generated-grid/);
assert.match(EXTRA_FUN_UI_STYLE,/extra-fun-block/);
assert.match(EXTRA_FUN_UI_SCRIPT,/extraFunZodiacWheel/);
assert.match(FUN_ASTRO_CORE_SCRIPT,/funSolarAspect/);
assert.match(EXTRA_FUN_UI_SCRIPT,/extraFunSudoku/);
assert.match(EXTRA_TOOLS_SIX_NAV_SCRIPT,/if\(key\.startsWith\('fun-'\)\)return extraFunOpen\(key\)/);
assert.match(EXTRA_TOOLS_SIX_NAV_STYLE,/grid-template-columns:minmax\(0,1fr\)!important/);
assert.match(EXTRA_TOOLS_SIX_NAV_STYLE,/extra-tools-v2-artwork/);
assert.match(EXTRA_FUN_UI_STYLE,/extra-fun-sudoku/);
const html=await (await frontend.fetch(new Request('https://fun-ui-test.invalid/'))).text();
const script=html.match(/<script>([\s\S]*?)<\/script>/)?.[1];
assert.ok(script,'New tools must be injected into Android frontend');
assert.doesNotThrow(()=>new vm.Script(script),'Android frontend must compile');
for(const name of ['extraFunAstrology','extraFunMaxims','extraFunJokes','extraFunGames',
 'funSolarLongitude','funAscendantLongitude','funChineseZodiac','extraFunZodiacWheel','extraToolsV2Icon']){
 assert.ok(script.includes(name),'Missing in bundled frontend: '+name);
}
console.log('PASS: Tools illustrated single-column UX, astrology calculations, 4 fun screens, daily content, unique Sudoku and crossword');
