// Austria: university Physics (Universität Wien 033 676, Version 2026) and the
// university-only Astronomy pack (033 661, Version 2023). Both use the shared
// national-pack engine; the study-year split follows the curriculum's
// recommended semester plan and never invents lessons beyond it.
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFileSync} from 'node:fs';
import {literatureLoadAuthoredCatalog,literatureLoadNationalYear} from './literature_authored_pack_loader.mjs';
import {literatureNationalYearMaterial} from './literature_national_authored_material.mjs';
import * as TEACHING from './education_teaching_years.mjs';

const readJson=p=>JSON.parse(readFileSync(p,'utf8'));
const fetcher=async url=>{
 const path='./public'+url;
 return {ok:true,json:async()=>JSON.parse(readFileSync(path,'utf8'))};
};

const expected={
 physics:{catalog:'public/education/physics/authored/catalog.json',lessons:36,numbers:['033 676'],grades:['uni-ba-1','uni-ba-2','uni-ba-3']},
 astronomy:{catalog:'public/education/astronomy/authored/catalog.json',lessons:27,numbers:['033 661'],grades:['uni-ba-1','uni-ba-2','uni-ba-3']}
};

for(const [subject,spec] of Object.entries(expected)){
 const raw=readJson(spec.catalog);
 const at=raw.years.filter(y=>y.country==='AT'&&y.stage==='advanced');
 assert.deepEqual(at.map(y=>y.grade).sort(),spec.grades,subject+': study years 1..3 authored');
 const {catalog}=await literatureLoadAuthoredCatalog({subject,storage:null,fetcher});
 const rows=catalog.years.filter(y=>y.country==='AT'&&y.stage==='advanced');
 assert.deepEqual(rows.map(y=>y.grade).sort(),spec.grades,subject+': catalog published');
 let lessons=0;
 for(const entry of rows){
  const pack=await literatureLoadNationalYear(entry,'de',{subject,storage:null,fetcher});
  assert.equal(pack.country,'AT');assert.equal(pack.language,'de');assert.equal(pack.stage,'advanced');
  assert.ok(spec.numbers.some(n=>pack.sourceTitle.includes(n)),subject+': cites the curriculum number');
  assert.match(pack.source,/senat\.univie\.ac\.at\/.*Version20(23|26)\.pdf$/,subject+': cites the Vienna curriculum PDF');
  assert.match(pack.sourceTitle,/180 ECTS/);
  if(subject==='astronomy')
   assert.match(pack.sourceTitle,/empfohlenen Studienverlauf/,subject+': split by the documented recommended plan');
  else
   assert.match(pack.sourceTitle,/eigene Gruppierung entlang der dortigen Modulreihenfolge/,
    subject+': study-year grouping declared as didactic, not as an official semester table');
  assert.match(pack.sourceTitle,/keine amtliche Jahresprüfung|keine vollständige/,subject+': no official year exam claimed');
  assert.match(pack.status,/independent-review-pending/);
  assert.match(pack.labels[0],/Universität Wien · Bachelor, [123]\. Studienjahr/);
  const keys=Object.keys(pack.chapters);
  assert.ok(keys.length>=8&&keys.length<=20,subject+' '+entry.grade+': university lesson range '+keys.length);
  assert.deepEqual(pack.units.flatMap(u=>u.keys),keys,subject+' '+entry.grade+': every lesson in exactly one unit');
  assert.ok(pack.units.length>=2);
  for(const key of keys){
   const row=pack.chapters[key].de;lessons++;
   assert.ok(key.startsWith('eu-year-at-advanced-uni-ba-'+entry.grade.slice(-1)+'-l'),key);
   assert.equal(row.exercises.length,5);assert.equal(row.test.length,5);assert.equal(row.answers.length,5);
   assert.ok(row.steps.length>=3&&row.steps.length<=7);
   assert.equal(new Set([...row.exercises,...row.test]).size,10,key+': no repeated question');
   const expectedText={lesson:row.steps[0],test:row.answers[4],exercises:row.exercises[0],examples:row.sample};
   for(const [mode,needle] of Object.entries(expectedText)){
    const material=literatureNationalYearMaterial({pack,country:'AT',stage:'advanced',grade:entry.grade,topicKey:key,mode});
    assert.ok(material.text.includes(needle),subject+' '+key+' '+mode+': material shows the lesson content');
   }
  }
 }
 assert.equal(lessons,spec.lessons,subject+': total authored university lessons');

 // Physics keeps its 7 authorised school years untouched next to the new
 // university years; astronomy has no school years at all.
 const schoolYears=TEACHING.EDUCATION_AUTHORED_YEARS[subject]?.AT||[];
 if(subject==='physics')assert.deepEqual([...schoolYears],['6','7','8','9','10','11','12']);
 else assert.deepEqual([...schoolYears],[]);
 for(let grade=1;grade<=13;grade++)
  assert.equal(TEACHING.educationSubjectYearVisible('AT',subject,String(grade)),subject==='physics'&&grade>=6&&grade<=12,
   subject+': school visibility unchanged for grade '+grade);

 assert.ok(TEACHING.EDUCATION_AUTHORED_UNI_YEARS[subject]?.AT?.length===3,subject+': university years exposed');
}

// The science selector offers the authored study years instead of an empty
// university band, and astronomy keeps its explicitly advisory school bands.
const source=readFileSync('index.js','utf8');
const uniStart=source.indexOf('function scienceNationalUniYears('),uniEnd=source.indexOf('function scienceBack(',uniStart);
const groupsStart=source.indexOf('function scienceYearGroups(){'),groupsEnd=source.indexOf('\nfunction ',groupsStart+10);
assert.ok(uniStart>0&&uniEnd>uniStart&&groupsStart>0&&groupsEnd>groupsStart);
for(const subject of ['physics','astronomy']){
 const ctx={EDU_AUTHORED_UNI_YEARS:TEACHING.EDUCATION_AUTHORED_UNI_YEARS,
  educationCountrySelection:{code:'AT'},scienceJourney:{subject},
  eduYearOptions:()=>[{id:'1',ro:'1',en:'1'}],astronomyUniversityYears:()=>[]};
 vm.createContext(ctx);
 vm.runInContext(source.slice(uniStart,uniEnd),ctx);
 const uniYears=vm.runInContext(`scienceNationalUniYears('AT')`,ctx);
 assert.deepEqual(Array.from(uniYears,x=>String(x.id)),['univ-1','univ-2','univ-3'],subject+': selector lists three study years');
 assert.ok(Array.from(uniYears).every(x=>x.routeId==='national'&&x.universityYear),subject+': national authored route');
}
assert.match(source,/\['physics','chemistry','biology','astronomy'\]\.includes\(subject\)/,'astronomy reaches the national university selector');
const builder=readFileSync('scripts/build_literature_national_packs.mjs','utf8');
assert.match(builder,/astronomy:\{'AT':\{advanced:\['uni-ba-1','uni-ba-2','uni-ba-3'\]\}\}/);
assert.match(builder,/UNIVERSITY_PACK_MIN_LESSONS=8/,'university pack range documented');
const loader=readFileSync('literature_authored_pack_loader.mjs','utf8');
assert.equal((loader.match(/biology','astronomy'\]\.includes\(options\.subject\)/g)||[]).length,2,'catalog and year loader accept astronomy');
console.log('PASS AT university packs: Physics 36 lessons + Astronomy 27 lessons over 3 authored study years, curriculum-cited and selector-wired');
