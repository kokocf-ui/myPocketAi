// Austrian school Physics: textbook-mapped years only, no empty earlier years.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import {EDUCATION_TEACHING_YEARS,EDUCATION_TEACHING_YEARS_SCRIPT,EDUCATION_AUTHORED_UNI_YEARS,educationSubjectYearVisible} from './education_teaching_years.mjs';
import {literatureLoadNationalYear} from './literature_authored_pack_loader.mjs';
import {literatureNationalYearMaterial} from './literature_national_authored_material.mjs';
const read=p=>JSON.parse(readFileSync(p,'utf8'));
const catalog=read('public/education/physics/authored/catalog.json');
const entries=catalog.years.filter(e=>e.country==='AT'&&e.stage!=='advanced');
// University Wien Bachelor Physik (033 676, Version 2026): study years 1..3.
const university=catalog.years.filter(e=>e.country==='AT'&&e.stage==='advanced');
const school=['6','7','8','9','10','11','12'];
assert.deepEqual(entries.map(e=>e.grade).sort((a,b)=>Number(a)-Number(b)),school);
assert.deepEqual(university.map(e=>e.grade).sort(),['uni-ba-1','uni-ba-2','uni-ba-3']);
assert.deepEqual([...EDUCATION_TEACHING_YEARS.AT.physics.school],school);
assert.deepEqual([...EDUCATION_AUTHORED_UNI_YEARS.physics.AT],['uni-ba-1','uni-ba-2','uni-ba-3']);
// The school-year list stays exactly the authorised school years: the
// university years are offered by the science selector, not as school grades.
assert.equal(educationSubjectYearVisible('AT','physics','uni-ba-1'),false);
const browser=vm.createContext({});vm.runInContext(EDUCATION_TEACHING_YEARS_SCRIPT,browser);
for(let grade=1;grade<=13;grade++){
 const expected=school.includes(String(grade));
 assert.equal(educationSubjectYearVisible('AT','physics',String(grade)),expected);
 assert.equal(vm.runInContext(`eduSubjectYearVisible('AT','physics','${grade}')`,browser),expected);
}
const books={'6':'9783209123190','7':'9783209123206','8':'9783209123213','9':'9783209133137','10':'9783209086419','11':'9783209086433','12':'9783209086440'};
let count=0;
for(const entry of entries){
 const file=`public/education/physics/authored/AT/de-${entry.grade}.json`,raw=read(file);
 assert.equal(raw.stage,Number(entry.grade)<=8?'lower':'medium');
 assert.ok(raw.source.includes(books[entry.grade]));assert.match(raw.sourceTitle,/Approbation/);
 assert.match(raw.sourceTitle,/keine.*Buch|keine Texte|keine vollständige/i);
 assert.match(raw.status,/independent-review-pending/);
 assert.deepEqual(raw.units.flatMap(u=>u.keys),Object.keys(raw.chapters));
 const keys=Object.keys(raw.chapters);count+=keys.length;
 assert.ok(keys.length>=24&&keys.length<=40);
 const urls=[];
 const {pack:unused,...loaded}=await literatureLoadNationalYear(entry,'de',{subject:'physics',storage:null,fetcher:async url=>{urls.push(url);return {ok:true,json:async()=>raw}}});
 assert.equal(urls[0],'/education/physics/authored/AT/de-'+entry.grade+'.json');
 for(const key of keys){
  const r=raw.chapters[key].de;
  assert.equal(r.test.length,5);assert.equal(r.answers.length,5);assert.equal(r.exercises.length,5);
  assert.match(r.sample,/\(eigenes Beispiel\)\.$/);
  for(const mode of ['lesson','test']){
   const material=literatureNationalYearMaterial({pack:loaded,country:'AT',stage:entry.stage,grade:entry.grade,topicKey:key,mode});
   assert.ok(material.text.includes(r.title));
   assert.ok(material.text.includes(mode==='lesson'?r.steps[0]:r.answers[4]));
  }
 }
}
assert.equal(count,195);
const pack6=read('public/education/physics/authored/AT/de-6.json');
assert.deepEqual(pack6.units.map(u=>u.title),['Physik in unserem Leben','Vom Schall und vom Hören','Vom Licht und vom Sehen','Der Lichtweg wird verändert','Die Farben und das Licht']);
assert.match(read('public/education/physics/authored/AT/de-8.json').sourceTitle,/17\. Februar 2026/);
const index=readFileSync('index.js','utf8');assert.match(index,/tile\.textContent\+=' · Realgymnasium \(RG\)'/);
console.log(`PASS AT Physics: ${entries.length} school packs, ${count} lessons; approved textbook identities, year limits, source disclosure and shared-reader loading`);
