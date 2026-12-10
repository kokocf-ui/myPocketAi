// School years shown per country and subject (user decision, 2 Dec 2026):
// only years taught with curriculum + textbook and with written lessons,
// plus university. No generic lessons for years without a textbook.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import {EDUCATION_TEACHING_YEARS,EDUCATION_AUTHORED_YEARS,EDUCATION_AUTHORED_UNI_YEARS,EDUCATION_TEACHING_YEARS_SCRIPT,
 educationSubjectYearVisible,educationSubjectKey,DE_HESSEN_AUTHORED_SUBJECT_YEARS} from './education_teaching_years.mjs';
import {DE_HESSEN_G9_FRAMEWORK_GRADE_IDS} from './education_germany_hessen.mjs';
import {EDUCATION_COUNTRY_UI_SCRIPT} from './education_country_ui.mjs';
import {EDUCATION_EUROPE_COUNTRIES} from './education_all_country_subject_matrix.mjs';
import {EDUCATION_SCHOOL_YEARS} from './education_school_paths.mjs';
import {worldwideSchoolYears} from './education_worldwide_paths.mjs';
import {COMPUTING_UI_SCRIPT} from './computing_ui.mjs';

const span=(a,b)=>Array.from({length:b-a+1},(_,i)=>String(a+i));
const RO=EDUCATION_TEACHING_YEARS.RO;
// Romania, verified against the framework plans.
assert.deepEqual(RO.computing.school,span(5,12),'Informatică starts in grade V (no primary textbook)');
assert.deepEqual(RO.physics.school,span(6,12));
assert.deepEqual(RO.chemistry.school,span(7,12));
assert.deepEqual(RO.biology.school,span(3,12));
assert.equal(RO.biology.integrated['3'],'Științe ale naturii');
assert.deepEqual(RO.history.school,span(4,12));
assert.deepEqual(RO.geography.school,span(4,12));
assert.deepEqual(RO.literature.school,span(1,12));
assert.ok(RO.math.school.includes('1')&&RO.math.school.includes('12'));
assert.deepEqual([...RO.astronomy.school],[],'Astronomy is only an optional subject without a textbook in Romania');

// Decision logic.
for(const g of ['1','2','3','4'])assert.equal(educationSubjectYearVisible('RO','computing',g),false,'RO computing grade '+g);
assert.equal(educationSubjectYearVisible('RO','computing','5'),true);
assert.equal(educationSubjectYearVisible('RO','physics','5'),false);
assert.equal(educationSubjectYearVisible('RO','astronomy','9'),false);
assert.equal(educationSubjectYearVisible('DE','computing','7'),false,'No authored lower-secondary Informatik pack; this is not a claim about every school');
assert.equal(educationSubjectYearVisible('DE','physics','7'),true,'Authored German Physik Klasse 7 (Hessen KC)');
assert.equal(educationSubjectYearVisible('DE','physics','6'),false,'No Hessen grade-6 Physics lesson pack is mapped');
assert.equal(educationSubjectYearVisible('DE','chemistry','8'),true,'Authored German Chemie Klasse 8 (Hessen KC)');
assert.equal(educationSubjectYearVisible('DE','chemistry','7'),false,'No Hessen grade-7 Chemistry pack; the authored sequence begins at 8');
assert.equal(educationSubjectYearVisible('DE','biology','5'),true,'Authored German Biologie Klasse 5 (Hessen KC)');
assert.equal(educationSubjectYearVisible('DE','biology','8'),false,'No authored Biology grade-8 pack; this does not imply Biology is not taught in grade 8');
assert.ok(DE_HESSEN_G9_FRAMEWORK_GRADE_IDS.biology.includes('8'),'Hessen Biology Sek-I framework scope includes grade 8');
assert.ok(!DE_HESSEN_AUTHORED_SUBJECT_YEARS.biology.includes('8'),'Biology grade 8 is curriculum-scope coverage without an authored lesson pack');
assert.equal(educationSubjectYearVisible('DE','math','7'),true,'Mathematics keeps per-country packs');
assert.equal(educationSubjectYearVisible('DE','math','20'),false,'Hessen Mathematics does not accept unmapped custom school grades');
assert.equal(educationSubjectYearVisible('DE','math','uni-ba-1'),true,'University Mathematics stays available separately');
assert.equal(educationSubjectYearVisible('DE','literature','1'),true,'Authored German grade-1 literature pack');
assert.equal(educationSubjectYearVisible('DE','literature','2'),true,'Authored German grade-2 literature pack (Hessen KC)');
assert.equal(educationSubjectYearVisible('DE','literature','uni-ba-1'),false);
// Germanistik (Goethe-Uni Frankfurt BA HF) years 1-3 are authored national packs.
assert.deepEqual(Array.from(EDUCATION_AUTHORED_UNI_YEARS.literature.DE),['uni-ba-1','uni-ba-2','uni-ba-3']);
assert.equal(educationSubjectYearVisible('DE','exams','8'),true,'Other modules untouched');
assert.equal(educationSubjectKey('science','astronomy'),'astronomy');
assert.equal(educationSubjectKey('history','geography'),'geography');
assert.equal(educationSubjectKey('languages'),'');
for(const [subject,byCountry] of Object.entries(EDUCATION_AUTHORED_YEARS))
 for(const grades of Object.values(byCountry))assert.ok(grades.every(g=>!/^uni-/.test(g)),subject+' university is never a school year');

// Browser copy equals the Node registry for every country, subject and year.
const box={};vm.runInNewContext(EDUCATION_TEACHING_YEARS_SCRIPT+'\nthis.v=eduSubjectYearVisible;this.k=eduSubjectKey;',box);
const grades=[...span(1,13),'9-SCI','Y1','P1','I','VIII','L4','CP','3e','G1','E1','JI','M3'];
for(const c of EDUCATION_EUROPE_COUNTRIES)for(const s of ['math','literature','history','geography','computing','physics','chemistry','biology','astronomy','exams'])
 for(const g of grades)assert.equal(box.v(c,s,g),educationSubjectYearVisible(c,s,g),c+'/'+s+'/'+g);
assert.ok(EDUCATION_COUNTRY_UI_SCRIPT.startsWith(EDUCATION_TEACHING_YEARS_SCRIPT),'Android receives the registry before the year pickers');

// Production year picker with the registry loaded.
const first=EDUCATION_COUNTRY_UI_SCRIPT.indexOf('function eduYearOptions(');
const last=EDUCATION_COUNTRY_UI_SCRIPT.indexOf('function educationGradeGate(',first);
assert.ok(first>0&&last>first);
const scope={EDUCATION_SCHOOL_YEARS_DATA:EDUCATION_SCHOOL_YEARS,worldwideSchoolYears,scienceJourney:{subject:'physics'},hgJourney:{subject:'history'},
 EDU_MATH_COUNTRY_YEARS:{'RO|beginner':[{id:'1'},{id:'2'},{id:'3'},{id:'4'}],'DE|lower':[{id:'5'},{id:'6'}]}};
vm.runInNewContext(EDUCATION_TEACHING_YEARS_SCRIPT+EDUCATION_COUNTRY_UI_SCRIPT.slice(first,last)+'\nthis.years=eduYearOptions;',scope);
const ids=(c,l,m)=>Array.from(scope.years(c,l,m),x=>String(x.id));
assert.deepEqual(ids('RO','beginner','computing'),[],'No Informatică in RO primary');
assert.deepEqual(ids('RO','lower','computing'),span(5,8));
assert.deepEqual(ids('RO','medium','computing'),span(9,12));
assert.ok(ids('RO','advanced','computing').length>0,'University is never filtered');
assert.deepEqual(ids('DE','lower','computing'),[]);
assert.deepEqual(ids('RO','beginner','history'),['4']);
scope.scienceJourney.subject='astronomy';
for(const l of ['primary','lower','intermediate'])assert.deepEqual(ids('RO',l,'science'),[],'RO astronomy '+l);
scope.scienceJourney.subject='biology';
assert.deepEqual(ids('RO','primary','science'),['3','4']);
scope.scienceJourney.subject='chemistry';
assert.deepEqual(ids('RO','lower','science'),['7','8']);

// Screens hide levels without taught years and say why in one line.
assert.match(COMPUTING_UI_SCRIPT,/const taughtLevels=COMPUTING_LEVELS_DATA\.filter\(x=>x\.id==='advanced'\|\|/);
assert.match(COMPUTING_UI_SCRIPT,/computingChoices\(panel,taughtLevels\.map\(/);
const index=fs.readFileSync(new URL('./index.js',import.meta.url),'utf8');
assert.match(index,/const scienceGroups=scienceYearGroups\(\);\n  if\(scienceJourney\.subject!=='astronomy'&&scienceGroups\.every\(g=>g\.schoolStage==='advanced'\)/);
assert.match(index,/const hgGroups=hgYearGroups\(\);\n  if\(hgGroups\.every\(g=>g\.level==='advanced'\)/);
assert.match(index,/\.filter\(c=>c\.id==='advanced'\|\|litGradeIdsFor\(litJourney\.country,c\.id\)\.length>0\)/);
assert.match(index,/const grades=litGradeIdsFor\(litJourney\.country,litJourney\.level\);/);

// Every authored literature year is reachable in the literature picker.
const ls=index.indexOf('function litGradeIdsFor(country,stage){'),le=index.indexOf('function litOpen(stage){',ls);
assert.ok(ls>0&&le>ls);
const lit={worldwideSchoolYears,LIT_EUROPE_PROGRAMS:{}};
vm.runInNewContext(EDUCATION_TEACHING_YEARS_SCRIPT+index.slice(ls,le)+'\nthis.f=litGradeIdsFor;',lit);
const catalog=JSON.parse(fs.readFileSync(new URL('./public/education/literature/authored/catalog.json',import.meta.url),'utf8'));
for(const row of catalog.years){
 if(row.stage==='advanced'||/^uni-/.test(row.grade))continue;
 assert.ok(lit.f(row.country,row.stage).includes(String(row.grade)),'Literature pack not reachable: '+row.country+'/'+row.stage+'/'+row.grade);
}
assert.deepEqual(Array.from(lit.f('RO','beginner')),span(1,4));
assert.deepEqual(Array.from(lit.f('DE','beginner')),span(1,4));
assert.deepEqual(Array.from(lit.f('DE','lower')),span(5,10));
assert.deepEqual(Array.from(lit.f('DE','medium')),span(11,13));
assert.deepEqual(Array.from(lit.f('RO','advanced')),['Universitate / cercetare']);
// A loaded country literature profile is authoritative when worldwide schemes
// are unavailable/offline; the authored-year filter still hides unwritten grades.
const huOffline={
 worldwideSchoolYears:()=>[{id:'P1'},{id:'P2'}],
 LIT_EUROPE_PROGRAMS:{HU:{grades:{beginner:['1','2','3','4'],lower:['5','6','7','8']}}}
};
vm.runInNewContext(EDUCATION_TEACHING_YEARS_SCRIPT+index.slice(ls,le)+'\nthis.f=litGradeIdsFor;',huOffline);
assert.deepEqual(Array.from(huOffline.f('HU','beginner')),span(1,4),
 'Hungarian authored primary lessons stay reachable even when worldwide data is unavailable');
assert.deepEqual(Array.from(huOffline.f('HU','lower')),[],
 'Profile grades without authored literature packs remain hidden');
console.log('education teaching years: OK');

// Authored literature files kept outside the catalog are part of the registry.
{
 const base=new URL('./public/education/literature/authored/',import.meta.url);
 const inCatalog=new Set(catalog.years.flatMap(y=>y.languages.map(l=>y.country+'/'+l.file+'.json')));
 const extra={};
 for(const c of fs.readdirSync(base)){
  if(!fs.statSync(new URL(c,base)).isDirectory())continue;const dir=new URL(c+'/',base);
  for(const f of fs.readdirSync(dir))if(!inCatalog.has(c+'/'+f))(extra[c]??=[]).push(f.replace(/\.json$/,''));
 }
 assert.deepEqual(Object.fromEntries(Object.entries(extra).map(([c,g])=>[c,g.sort()])),
  {FR:['CP'],HU:['1','2','3','4']},'Update EDUCATION_LITERATURE_GRADE_FILES when authored grade files change');
 assert.equal(educationSubjectYearVisible('FR','literature','CP'),true);
 assert.equal(educationSubjectYearVisible('HU','literature','3'),true);
 assert.equal(educationSubjectYearVisible('PL','history','IV'),true,'National history lessons (podstawa programowa) stay');
 assert.equal(educationSubjectYearVisible('FR','geography','6e'),true);
 assert.equal(educationSubjectYearVisible('ES','history','1 ESO'),false,'No Spanish lessons yet: hidden');
}
console.log('education teaching years (authored files): OK');

// National History/Geography lessons remain reachable in the History picker.
{
 for(const subject of ['history','geography']){
  scope.hgJourney.subject=subject;
  for(const country of ['DE','GB-ENG','FR','IT','MD','PL']){
   const visible=new Set(['beginner','lower','medium'].flatMap(l=>ids(country,l,'history')));
   for(const g of EDUCATION_AUTHORED_YEARS[subject][country]||[])
    assert.ok(visible.has(g),'National '+subject+' year not reachable: '+country+'/'+g+' visible='+[...visible]);
  }
 }
 scope.hgJourney.subject='history';
 assert.deepEqual(ids('ES','lower','history'),['ESO1','ESO2','ESO3','ESO4'],'ES history ESO years are now offered');
}
console.log('education teaching years (history/geography): OK');
