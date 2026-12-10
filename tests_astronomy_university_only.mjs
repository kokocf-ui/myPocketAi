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
assert.equal(groups.length,1);assert.equal(groups[0].schoolStage,'advanced');assert.equal(groups[0].years.length,3);
assert.equal(educationSubjectYearVisible('DE','physics','7'),true,'physics is not hidden by astronomy policy');
console.log('PASS astronomy: no school years across countries, university group remains, physics unchanged');
