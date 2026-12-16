import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFileSync} from 'node:fs';
import {educationSubjectYearVisible,EDUCATION_TEACHING_YEARS_SCRIPT} from './education_teaching_years.mjs';
const browser=vm.createContext({});vm.runInContext(EDUCATION_TEACHING_YEARS_SCRIPT,browser);
for(const country of ['AT','RO','DE','FR','GB-ENG','IT','ES','PL','MD','US','ZZ']){
 for(let n=1;n<=13;n++){
  assert.equal(educationSubjectYearVisible(country,'astronomy',String(n)),false);
  assert.equal(vm.runInContext(`eduSubjectYearVisible('${country}','astronomy','${n}')`,browser),false);
 }
}
const source=readFileSync('index.js','utf8');
const start=source.indexOf('function scienceYearGroups(){'),end=source.indexOf('\nfunction ',start+10);
assert.ok(start>0&&end>start);
const years=vm.createContext({educationCountrySelection:{code:'AT'},scienceJourney:{subject:'astronomy'},
 eduYearOptions:()=>[{id:'1',ro:'1',en:'1'}],scienceNationalUniYears:()=>[],astronomyUniversityYears:()=>[{id:'uni-ba-1',ro:'Universitate 1',en:'University 1'},{id:'uni-ba-2',ro:'Universitate 2',en:'University 2'},{id:'uni-ba-3',ro:'Universitate 3',en:'University 3'}]});
vm.runInContext(source.slice(start,end).replace(/\\\\/g,'\\'),years);
const groups=vm.runInContext('scienceYearGroups()',years);
// Astronomy has no *certified* school years, but its school bands stay on
// screen as explicitly advisory routes (see the years-stage note and
// astronomySchoolTopicLessons); hiding them left the subject with nothing to
// open (regression 2026-12-10 in scienceYearGroups).
const university=groups.find(group=>group.schoolStage==='advanced');
assert.ok(university,'university group remains');
assert.deepEqual(Array.from(university.years,x=>String(x.id)),['uni-ba-1','uni-ba-2','uni-ba-3']);
assert.ok(groups.every(group=>group.schoolStage==='advanced'||group.years.length),
 'advisory school bands, never empty');
// Netherlands: suppress only the generic university route; keep integrated
// school-year astronomy available as an advisory Science strand.
const netherlands=vm.createContext({
 educationCountrySelection:{code:'NL'},scienceJourney:{subject:'astronomy',universityRoute:null},
 eduYearOptions:(country,stage)=>({
  primary:[{id:'G1',ro:'Groep 1',en:'Group 1'}],
  lower:[{id:'V1',ro:'VO · onderbouw · jaar 1',en:'VO · lower secondary · year 1'}],
  intermediate:[{id:'V4',ro:'VO · bovenbouw · jaar 4',en:'VO · upper secondary · year 4'}]
 }[stage]||[]),
 scienceNationalUniYears:()=>[],astronomyUniversityYears:()=>[
  {id:'uni-ba-1',ro:'Universitate 1',en:'University 1'},
  {id:'uni-ba-2',ro:'Universitate 2',en:'University 2'}
 ]
});
vm.runInContext(source.slice(start,end).replace(/\\\\/g,'\\'),netherlands);
const nlGroups=JSON.parse(vm.runInContext(
 "JSON.stringify(scienceYearGroups().map(group=>({stage:group.schoolStage,ids:group.years.map(year=>String(year.id))})))",
 netherlands));
assert.deepEqual(nlGroups,[
 {stage:'primary',ids:['G1']},{stage:'lower',ids:['V1']},{stage:'upper',ids:['V4']}
]);
assert.ok(!nlGroups.some(group=>group.stage==='advanced'),
 'the generic Astronomy degree path is hidden for NL');
assert.match(source,/country==='NL'&&subject==='astronomy'&&band\.schoolStage==='advanced'/,
 'the Netherlands restriction is scoped to university Astronomy only');
assert.match(source,/Astronomia poate fi integrată în alte discipline/,'advisory note names astronomy as integrated and advisory');
assert.match(source,/Lecțiile suplimentare sunt explicativ-orientative/,'extra school lessons are labelled advisory');
assert.equal(educationSubjectYearVisible('DE','physics','7'),true,'physics is not hidden by astronomy policy');
console.log('PASS astronomy: no certified school years across countries, advisory school bands and the university group remain, physics unchanged');
