// Austria (AT): Education years follow the Austrian school system and only
// show years that are officially taught AND have authored lessons after the
// Lehrplan + approved textbook (Schulbuchliste).
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {worldwideSchoolYears} from './education_worldwide_paths.mjs';
import {EDUCATION_OFFICIAL_YEARS,EDUCATION_TEACHING_YEARS,educationSubjectYearVisible,EDUCATION_TEACHING_YEARS_SCRIPT} from './education_teaching_years.mjs';

// 1) Austrian year names: Volksschule Schulstufe, MS/AHS Klasse, AHS-Oberstufe, BHS 13.
const at=st=>worldwideSchoolYears('AT',st,'literature');
assert.deepEqual(at('beginner').map(x=>x.id),['1','2','3','4']);
assert.equal(at('beginner')[1].ro,'Volksschule · 2. Schulstufe');
assert.equal(at('lower')[0].ro,'Mittelschule/AHS · 1. Klasse (5. Schulstufe)');
assert.equal(at('medium')[0].ro,'AHS-Oberstufe · 5. Klasse (9. Schulstufe)');
assert.match(at('medium').at(-1).ro,/^BHS/);
assert.ok(!at('lower').some(x=>/Klasse 5$/.test(x.ro)),'no German-style "Klasse 5" for the 1st MS class');

// 2) Official plan from the Stundentafeln.
const off=EDUCATION_OFFICIAL_YEARS.AT;
assert.deepEqual(off.history.school,['6','7','8','9','10','11','12'],'GPB starts in the 2nd MS/AHS class');
assert.deepEqual(off.geography.school[0],'5');
assert.deepEqual(off.chemistry.school,['8','11','12']);
assert.deepEqual(off.computing.school,['5','6','7','8','9']);
assert.deepEqual([...off.astronomy.school],[]);
assert.ok(off.literature.school.length===12&&!off.literature.school.includes('13'));

// 3) Visible years = official ∩ authored. Deutsch Volksschule 1–4 is authored.
const catalog=JSON.parse(readFileSync('public/education/literature/authored/catalog.json','utf8'));
const atLit=catalog.years.filter(y=>y.country==='AT'&&y.stage!=='advanced').map(y=>y.grade);
for(const g of ['1','2','3','4'])assert.ok(atLit.includes(g),'AT Deutsch '+g+' authored');
assert.deepEqual([...EDUCATION_TEACHING_YEARS.AT.literature.school],atLit.filter(g=>off.literature.school.includes(g)));
for(const g of ['1','2','3','4'])assert.equal(educationSubjectYearVisible('AT','literature',g),true);
assert.equal(educationSubjectYearVisible('AT','literature','13'),false,'BHS 13 not authored');
// Subjects without authored AT years show no school years (no invented lessons).
for(const s of ['history','geography','computing','physics','chemistry','biology','astronomy'])
 for(const g of ['1','5','9'])if(!(EDUCATION_TEACHING_YEARS.AT[s].school.includes(g)))assert.equal(educationSubjectYearVisible('AT',s,g),false,s+' '+g);
assert.equal(educationSubjectYearVisible('AT','history','4'),false,'no GPB in Volksschule');
// Mathematics keeps its per-country packs until a national AT math year is authored.
if(!EDUCATION_TEACHING_YEARS.AT.math)assert.equal(educationSubjectYearVisible('AT','math','7'),true);
// Browser registry carries AT too.
assert.match(EDUCATION_TEACHING_YEARS_SCRIPT,/"AT":\{"literature":\["1","2","3","4"/);

// 4) Packs 2–4 follow the approved öbv textbooks (bibliographic data only) in tutor format.
const books={'2':'215757','3':'220422','4':'225270'};
for(const [g,sbnr] of Object.entries(books)){
 const pack=JSON.parse(readFileSync(`public/education/literature/authored/AT/de-${g}.json`,'utf8'));
 assert.equal(pack.stage,'beginner');assert.equal(pack.sourceLanguage,'de');
 assert.match(pack.sourceTitle,new RegExp('Schulbuchnummer '+sbnr));
 assert.match(pack.sourceTitle,/Lehrplan 2023/);
 assert.match(pack.source,/ris\.bka\.gv\.at/);
 assert.equal(pack.labels.length,9);
 const keys=Object.keys(pack.chapters);
 assert.ok(keys.length>=30&&keys.length<=40,'AT de-'+g+' has '+keys.length+' lessons');
 for(const k of keys){
  const r=pack.chapters[k].de;
  assert.equal(r.exercises.length,5);assert.equal(r.test.length,5);assert.equal(r.answers.length,5);
  assert.match(r.steps.at(-1),/^Achtung:/,'last step = common mistake ('+k+')');
 }
 // Austrian standard German, not German-German defaults.
 const text=JSON.stringify(pack.chapters);
 assert.equal((text.match(/Januar/g)||[]).length,(text.match(/nicht Januar/g)||[]).length,'Jänner, not Januar');
}
const p3=JSON.stringify(JSON.parse(readFileSync('public/education/literature/authored/AT/de-3.json','utf8')).chapters);
assert.match(p3,/Mitvergangenheit/,'Austrian tense name for the Präteritum');
console.log('PASS tests_austria_education: AT school years, official ∩ authored registry, Deutsch VS 1–4 after approved textbooks');
