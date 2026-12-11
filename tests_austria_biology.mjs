// Austria, Biology: every Unterstufe class (5.-8. Schulstufe) and the
// AHS-Oberstufe (9.-12.; the Gymnasium timetable has no Biologie in the
// 7. Klasse, the Realgymnasium teaches all four years), plus the Universitaet
// Wien Bachelor Biologie (033 630, Version 2015) study years 1..3.
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFileSync} from 'node:fs';
import {literatureLoadAuthoredCatalog,literatureLoadNationalYear} from './literature_authored_pack_loader.mjs';
import {literatureNationalYearMaterial} from './literature_national_authored_material.mjs';
import * as TEACHING from './education_teaching_years.mjs';

const readJson=p=>JSON.parse(readFileSync(p,'utf8'));
const fetcher=async url=>({ok:true,json:async()=>readJson('./public'+url)});
const catalog=readJson('public/education/biology/authored/catalog.json');
const at=catalog.years.filter(y=>y.country==='AT');
const school=at.filter(y=>y.stage!=='advanced');
const university=at.filter(y=>y.stage==='advanced');

assert.deepEqual(school.map(y=>y.grade).sort((a,b)=>Number(a)-Number(b)),['5','6','7','8','9','10','11','12']);
assert.deepEqual(university.map(y=>y.grade).sort(),['uni-ba-1','uni-ba-2','uni-ba-3']);
assert.deepEqual([...TEACHING.EDUCATION_TEACHING_YEARS.AT.biology.school],['5','6','7','8','9','10','11','12']);
assert.deepEqual([...TEACHING.EDUCATION_AUTHORED_UNI_YEARS.biology.AT],['uni-ba-1','uni-ba-2','uni-ba-3']);
for(const grade of [1,2,3,4,13])
 assert.equal(TEACHING.educationSubjectYearVisible('AT','biology',String(grade)),false,
  'no invented biology year: '+grade+' (Volksschule science is Sachunterricht without a biology book)');
for(const grade of [5,6,7,8,9,10,11,12])
 assert.equal(TEACHING.educationSubjectYearVisible('AT','biology',String(grade)),true,'authored year '+grade);

let schoolLessons=0,uniLessons=0;
const {catalog:loaded}=await literatureLoadAuthoredCatalog({subject:'biology',storage:null,fetcher});
for(const entry of loaded.years.filter(y=>y.country==='AT')){
 const pack=await literatureLoadNationalYear(entry,'de',{subject:'biology',storage:null,fetcher});
 assert.equal(pack.country,'AT');assert.equal(pack.language,'de');
 assert.match(pack.status,/independent-review-pending/);
 if(entry.stage==='advanced'){
  assert.match(pack.sourceTitle,/eigene ergänzende Materialien/,'no lecture notes or module exam claimed');
  assert.match(pack.sourceTitle,/033 630/);
  assert.match(pack.source,/BA_Biologie_Version2015\.pdf$/);
  assert.match(pack.sourceTitle,/180 ECTS/);
  assert.match(pack.sourceTitle,/StEOP 16 ECTS/);
  assert.match(pack.sourceTitle,/didaktisch und keine amtliche Semesterzuordnung/);
  assert.match(pack.labels[0],/Universität Wien · Bachelor, [123]\. Studienjahr/);
  assert.equal(pack.labels.length,9);
  assert.ok(Object.keys(pack.chapters).length>=8&&Object.keys(pack.chapters).length<=20);
 }else{
  assert.match(pack.sourceTitle,/keine Texte oder Aufgaben aus dem Schulbuch/,'no book coverage claimed');
  assert.match(pack.sourceTitle,/Lehrplan (2023|2018)/);
  assert.match(pack.source,/oebv\.at|veritas\.at/);
  if(Number(entry.grade)<=8){
   assert.match(pack.sourceTitle,/Mittelschule und AHS-Unterstufe/);
   assert.match(pack.sourceTitle,/einfach bio/);
   assert.match(pack.sourceTitle,/Lehrplan 2023/);
   if(entry.grade==='7')assert.match(pack.sourceTitle,/GZ 2023-0\.754\.259/,'3. Klasse approval is cited');
   if(entry.grade==='5')assert.match(pack.sourceTitle,/170\.190/,'Schulbuchliste number cited');
  }else{
   assert.match(pack.sourceTitle,/AHS-Oberstufe/);
   assert.match(pack.sourceTitle,/bio@school/);
   assert.match(pack.sourceTitle,/Lehrplan 2018/);
   assert.match(pack.sourceTitle,/Gymnasium in der 5\., 6\. und 8\. Klasse/,'the Gymnasium 7.-Klasse exception is disclosed');
   assert.match(pack.sourceTitle,/R[ei]algymnasium/);
  }
  assert.equal(Object.keys(pack.chapters).length,30,'thirty lessons per Austrian textbook year');
 }
 const keys=Object.keys(pack.chapters);
 assert.deepEqual(pack.units.flatMap(u=>u.keys),keys,'every lesson in exactly one unit');
 assert.ok(pack.units.length>=2);
 for(const key of keys){
  const row=pack.chapters[key].de;
  (entry.stage==='advanced'?uniLessons++:schoolLessons++);
  assert.equal(row.exercises.length,5);assert.equal(row.test.length,5);assert.equal(row.answers.length,5);
  assert.ok(row.steps.length>=3&&row.steps.length<=7);
  for(const step of row.steps)assert.ok(step.trim().length>=20,'usable step wording: '+key);
  assert.equal(new Set([...row.exercises,...row.test]).size,10,'no repeated question in '+key);
  assert.match(row.sample,/\(eigenes Beispiel\)\.$/,'Austrian sample wording');
  assert.ok(row.worked&&row.worked.length>=40,'the example is explained');
  for(const [mode,needle] of Object.entries({lesson:row.steps[0],test:row.answers[4],exercises:row.exercises[0],examples:row.sample})){
   const material=literatureNationalYearMaterial({pack,country:'AT',stage:entry.stage,grade:entry.grade,topicKey:key,mode});
   assert.ok(material.text.includes(needle),'material shows content: '+key+' '+mode);
  }
 }
}
assert.equal(schoolLessons,240,'authored Austrian school biology lessons');
assert.equal(uniLessons,26,'authored Vienna biology study-year lessons');

// No bank lesson may appear in two Austrian years.
const origins=new Map();
for(const entry of school){
 const pack=readJson('public/education/biology/authored/AT/de-'+entry.grade+'.json');
 for(const [key,row] of Object.entries(pack.chapters)){
  const title=row.de.title;
  assert.ok(!origins.has(title),'lesson reused across Austrian years: '+title);
  origins.set(title,entry.grade);
 }
}

// The builder must reproduce the files it wrote.
import {execFileSync} from 'node:child_process';
execFileSync('python3',['scripts/national_pack_authoring/au/build_at_biology_sources.py','--check'],{stdio:'pipe'});

// The science selector offers the authored university years for biology.
const source=readFileSync('index.js','utf8');
const start=source.indexOf('function scienceNationalUniYears('),end=source.indexOf('function scienceBack(',start);
const ctx={EDU_AUTHORED_UNI_YEARS:TEACHING.EDUCATION_AUTHORED_UNI_YEARS,educationCountrySelection:{code:'AT'},
 scienceJourney:{subject:'biology'},eduYearOptions:()=>[{id:'1',ro:'1',en:'1'}],astronomyUniversityYears:()=>[]};
vm.createContext(ctx);vm.runInContext(source.slice(start,end),ctx);
assert.deepEqual(Array.from(vm.runInContext("scienceNationalUniYears('AT')",ctx),x=>String(x.id)),
 ['univ-1','univ-2','univ-3'],'three authored Vienna study years');
console.log(`PASS AT Biology: ${school.length} school packs (${schoolLessons} lessons, 5.-12. Schulstufe) + ${university.length} Vienna study years (${uniLessons} lessons), textbook and curriculum cited, Gymnasium exception disclosed, no invented year`);
