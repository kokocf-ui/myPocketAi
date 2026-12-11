// Austrian mathematics: full authored selector range, source limitations, shared reader.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import {mathCountryStudyYears} from './math_country_grade_areas.mjs';
import {worldwideSchoolYears} from './education_worldwide_paths.mjs';
import {EDUCATION_TEACHING_YEARS,EDUCATION_AUTHORED_UNI_YEARS,EDUCATION_TEACHING_YEARS_SCRIPT,educationSubjectYearVisible} from './education_teaching_years.mjs';
import {literatureLoadNationalYear} from './literature_authored_pack_loader.mjs';
import {literatureNationalYearMaterial} from './literature_national_authored_material.mjs';
import {MATH_NATIONAL_PACKS_SCRIPT} from './math_national_packs.mjs';
const read=p=>JSON.parse(readFileSync(p,'utf8'));
const catalog=read('public/education/math/authored/catalog.json');
const entries=catalog.years.filter(y=>y.country==='AT');
const school=Array.from({length:12},(_,i)=>String(i+1));
const uni=['uni-ba-1','uni-ba-2','uni-ba-3'];
assert.deepEqual(entries.map(y=>y.grade).sort(),[...school,...uni].sort());
assert.deepEqual([...EDUCATION_TEACHING_YEARS.AT.math.school],school);
assert.deepEqual(EDUCATION_AUTHORED_UNI_YEARS.math.AT,uni);
const browser=vm.createContext({});vm.runInContext(EDUCATION_TEACHING_YEARS_SCRIPT,browser);
for(const g of [...school,'0','13']){
 assert.equal(educationSubjectYearVisible('AT','math',g),school.includes(g));
 assert.equal(vm.runInContext(`eduSubjectYearVisible('AT','math',${JSON.stringify(g)})`,browser),school.includes(g));
}
const years=mathCountryStudyYears({country:'AT',stage:'advanced',years:worldwideSchoolYears('AT','advanced','math')});
assert.deepEqual(years.map(y=>y.id),['1','2','3']);
assert.ok(years.every(y=>y.ro.includes('Universität Wien')&&!y.curriculumVerified));
let lessons=0;
for(const entry of entries){
 const path=`public/education/math/authored/AT/de-${entry.grade}.json`;
 const raw=read(path),g=Number(entry.grade),advanced=uni.includes(entry.grade);
 assert.equal(raw.stage,advanced?'advanced':g<=4?'beginner':g<=8?'lower':'medium');
 assert.match(raw.status,/independent-review-pending/);
 assert.match(raw.source,advanced?/^https:\/\/senat\.univie\.ac\.at\//:/^https:\/\/www\.ris\.bka\.gv\.at\//);
 assert.match(raw.labels[7],advanced||g>=9?/Sie/:/du/);
 if(!advanced&&g<=4)assert.match(raw.sourceTitle,/vollständiges Inhaltsverzeichnis nicht verifiziert/);
 if(g>=5&&g<=8)assert.match(raw.sourceTitle,new RegExp('Mathe '+(g-4)+' \\(hpt\\)'));
 if(g>=9&&g<=12)assert.match(raw.sourceTitle,new RegExp('Mathematik verstehen '+(g-4)));
 if(advanced)assert.match(raw.sourceTitle,/Version 2021.*180 ECTS.*Wahlmodule/);
 const rows=Object.values(raw.chapters).map(r=>r.de);
 assert.ok(rows.length>=24&&rows.length<=40);lessons+=rows.length;
 assert.deepEqual(raw.units.flatMap(u=>u.keys),Object.keys(raw.chapters));
 for(const r of rows){
  assert.match(r.sample,/\(eigenes Beispiel\)\.$/);
  assert.match(r.steps.at(-1),/^Achtung: /);
  assert.equal(r.test.length,5);assert.equal(r.answers.length,5);
 }
 const pack=await literatureLoadNationalYear(entry,'de',{subject:'math',storage:null,
  fetcher:async url=>({ok:true,json:async()=>read('public'+url)})});
 for(const mode of ['lesson','test']){
  const key=Object.keys(pack.chapters)[0];
  const material=literatureNationalYearMaterial({pack,country:'AT',stage:raw.stage,grade:raw.grade,topicKey:key,mode});
  assert.ok(material.text.includes(mode==='test'?rows[0].answers[4]:rows[0].steps[0]));
 }
}
assert.equal(lessons,436);
const runtime=vm.createContext({educationCountrySelection:{code:'AT'},mathJourney:{schoolStage:'advanced',grade:'3'}});
vm.runInContext(MATH_NATIONAL_PACKS_SCRIPT,runtime);
assert.equal(vm.runInContext('mathNationalKey().id',runtime),'AT|advanced|uni-ba-3');
// Key Austrian extensions must remain present, not disappear on regeneration.
for(const [g,terms] of Object.entries({9:['Vektoren in der Ebene','Normalvektoren'],10:['Umkehrfunktion','Sparraten'],11:['Ellipse','Komplexe Zahlen'],12:['Normalverteilung','Konfidenzintervalle','Differenzengleichungen','Übergangsmatrizen'],'uni-ba-1':['Programmieren','StEOP'],'uni-ba-2':['Numerische','Algebra'],'uni-ba-3':['Bachelorseminar','Funktionalanalysis']})){
 // Unit names are tested together with lesson content.
 const whole=JSON.stringify(read(`public/education/math/authored/AT/de-${g}.json`));
 for(const term of terms)assert.ok(whole.includes(term),g+' includes '+term);
}
console.log(`PASS Austria Math: ${entries.length} packs, ${lessons} lessons, school 1–12 + Universität Wien Bachelor 1–3; source/selector/reader/runtime checks`);
