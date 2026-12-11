// Austria, Chemistry: school years only where Chemie is timetabled (4. Klasse =
// 8. Schulstufe; AHS-Oberstufe 7./8. Klasse = 11./12. Schulstufe) plus the
// Universität Wien Bachelor Chemie (033 662, Version 2024) study years 1..3.
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFileSync} from 'node:fs';
import {literatureLoadAuthoredCatalog,literatureLoadNationalYear} from './literature_authored_pack_loader.mjs';
import {literatureNationalYearMaterial} from './literature_national_authored_material.mjs';
import * as TEACHING from './education_teaching_years.mjs';

const readJson=p=>JSON.parse(readFileSync(p,'utf8'));
const fetcher=async url=>({ok:true,json:async()=>readJson('./public'+url)});
const catalog=readJson('public/education/chemistry/authored/catalog.json');
const at=catalog.years.filter(y=>y.country==='AT');
const school=at.filter(y=>y.stage!=='advanced');
const university=at.filter(y=>y.stage==='advanced');

// Only the years the Austrian Stundentafel actually provides.
assert.deepEqual(school.map(y=>y.grade).sort((a,b)=>Number(a)-Number(b)),['8','11','12']);
assert.deepEqual(university.map(y=>y.grade).sort(),['uni-ba-1','uni-ba-2','uni-ba-3']);
assert.deepEqual([...TEACHING.EDUCATION_TEACHING_YEARS.AT.chemistry.school],['8','11','12']);
assert.deepEqual([...TEACHING.EDUCATION_AUTHORED_UNI_YEARS.chemistry.AT],['uni-ba-1','uni-ba-2','uni-ba-3']);
for(const grade of [1,5,6,7,9,10,13])
 assert.equal(TEACHING.educationSubjectYearVisible('AT','chemistry',String(grade)),false,
  'no invented chemistry year: '+grade);
for(const grade of [8,11,12])
 assert.equal(TEACHING.educationSubjectYearVisible('AT','chemistry',String(grade)),true,'authored year '+grade);

let schoolLessons=0,uniLessons=0;
const {catalog:loaded}=await literatureLoadAuthoredCatalog({subject:'chemistry',storage:null,fetcher});
for(const entry of loaded.years.filter(y=>y.country==='AT')){
 const pack=await literatureLoadNationalYear(entry,'de',{subject:'chemistry',storage:null,fetcher});
 assert.equal(pack.country,'AT');assert.equal(pack.language,'de');
 assert.match(pack.status,/independent-review-pending/);
 assert.match(pack.sourceTitle,/keine .*Buch|keine Texte|keine vollständige/i,'no book coverage claimed');
 if(entry.stage==='advanced'){
  assert.match(pack.sourceTitle,/033 662/);
  assert.match(pack.source,/BA_Chemie_Version2024\.pdf$/);
  assert.match(pack.sourceTitle,/180 ECTS/);
  assert.match(pack.sourceTitle,/empfohlenen Pfad/,'study-year split follows the documented recommended path');
  assert.match(pack.labels[0],/Universität Wien · Bachelor, [123]\. Studienjahr/);
  assert.ok(Object.keys(pack.chapters).length>=8&&Object.keys(pack.chapters).length<=20);
 }else{
  assert.match(pack.sourceTitle,/Approbation/);
  assert.match(pack.source,/oebv\.at/);
  if(entry.grade==='8'){
   assert.match(pack.sourceTitle,/Chemie verstehen 4/);
   assert.match(pack.sourceTitle,/GZ 2025-0\.258\.945/,'workbook approval is cited');
   assert.match(pack.sourceTitle,/Lehrplan 2023/);
  }else{
   assert.match(pack.sourceTitle,/EL-MO/);
   assert.match(pack.sourceTitle,/Lehrplan 2018/);
   assert.match(pack.sourceTitle,/AHS-Oberstufe/);
  }
  const keys=Object.keys(pack.chapters);
  assert.ok(keys.length>=24&&keys.length<=40,'school textbook sequence range: '+keys.length);
 }
 const keys=Object.keys(pack.chapters);
 assert.deepEqual(pack.units.flatMap(u=>u.keys),keys,'every lesson in exactly one unit');
 assert.ok(pack.units.length>=2);
 for(const key of keys){
  const row=pack.chapters[key].de;
  (entry.stage==='advanced'?uniLessons++:schoolLessons++);
  assert.equal(row.exercises.length,5);assert.equal(row.test.length,5);assert.equal(row.answers.length,5);
  assert.ok(row.steps.length>=3&&row.steps.length<=7);
  assert.equal(new Set([...row.exercises,...row.test]).size,10,'no repeated question in '+key);
  assert.match(row.sample,/\(eigenes Beispiel\)\.$/,'Austrian sample wording');
  for(const [mode,needle] of Object.entries({lesson:row.steps[0],test:row.answers[4],exercises:row.exercises[0],examples:row.sample})){
   const material=literatureNationalYearMaterial({pack,country:'AT',stage:entry.stage,grade:entry.grade,topicKey:key,mode});
   assert.ok(material.text.includes(needle),'material shows content: '+key+' '+mode);
  }
 }
}
assert.equal(schoolLessons,110,'authored Austrian school chemistry lessons');
assert.equal(uniLessons,25,'authored Vienna chemistry study-year lessons');

// The school builder must reproduce the files it wrote.
import {execFileSync} from 'node:child_process';
execFileSync('python3',['scripts/national_pack_authoring/au/build_at_chemistry_sources.py','--check'],{stdio:'pipe'});

// The science selector offers the authored university years for chemistry.
const source=readFileSync('index.js','utf8');
const start=source.indexOf('function scienceNationalUniYears('),end=source.indexOf('function scienceBack(',start);
const ctx={EDU_AUTHORED_UNI_YEARS:TEACHING.EDUCATION_AUTHORED_UNI_YEARS,educationCountrySelection:{code:'AT'},
 scienceJourney:{subject:'chemistry'},eduYearOptions:()=>[{id:'1',ro:'1',en:'1'}],astronomyUniversityYears:()=>[]};
vm.createContext(ctx);vm.runInContext(source.slice(start,end),ctx);
assert.deepEqual(Array.from(vm.runInContext("scienceNationalUniYears('AT')",ctx),x=>String(x.id)),
 ['univ-1','univ-2','univ-3'],'three authored Vienna study years');
console.log(`PASS AT Chemistry: ${school.length} school packs (${schoolLessons} lessons: 8./11./12. Schulstufe) + ${university.length} Vienna study years (${uniLessons} lessons), textbook and curriculum cited, no invented year`);
