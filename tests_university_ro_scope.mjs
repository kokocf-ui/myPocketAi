// Offline scope tests: no AI, no network, no claim of curriculum verification.
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {UNIVERSITY_RO_SCOPE,UNIVERSITY_RO_SCOPE_SCRIPT,universityScopedDomains,universityScopedPrograms} from './university_ro_scope.mjs';
import {UNIVERSITY_DOMAINS} from './university_domains.mjs';
import {UNIVERSITY_PROGRAM_OPTIONS,UNIVERSITY_ADMISSION_ENTRIES} from './university_admissions_verified.mjs';
import {EXAM_UI_SCRIPT} from './exam_ui.mjs';
const ids=['computer-science','law','medicine','architecture','humanities','economics'];
assert.deepEqual(UNIVERSITY_RO_SCOPE.map(d=>d.id),ids);
const original=JSON.stringify(UNIVERSITY_DOMAINS);
const domains=universityScopedDomains('RO',UNIVERSITY_DOMAINS);
assert.deepEqual(domains.map(d=>d.id),ids);
assert.equal(domains[4].ro,'Litere / Literatură');
assert.equal(domains[5].ro,'Studii economice');
assert.equal(JSON.stringify(UNIVERSITY_DOMAINS),original,'Do not mutate global catalog');
for(const country of ['MD','GB-ENG','FR'])assert.equal(universityScopedDomains(country,UNIVERSITY_DOMAINS),UNIVERSITY_DOMAINS,'Other countries unchanged');
for(const scope of UNIVERSITY_RO_SCOPE){
 const programs=universityScopedPrograms('RO',scope.id,UNIVERSITY_PROGRAM_OPTIONS);
 assert.deepEqual(programs.map(p=>p.id),scope.programs);
}
assert.deepEqual(universityScopedPrograms('RO','psychology',UNIVERSITY_PROGRAM_OPTIONS),[]);
assert.deepEqual(universityScopedPrograms('RO','humanities',UNIVERSITY_PROGRAM_OPTIONS).map(p=>p.id),['literature'],'Litere does not silently include History');
assert.deepEqual(universityScopedPrograms('RO','architecture',UNIVERSITY_PROGRAM_OPTIONS).map(p=>p.id),['architecture'],'Architecture does not silently include Design');
assert.ok(universityScopedPrograms('GB-ENG','medicine',UNIVERSITY_PROGRAM_OPTIONS).some(p=>p.id==='medicine-graduate'));
const context={};vm.createContext(context);vm.runInContext(UNIVERSITY_RO_SCOPE_SCRIPT,context);
assert.equal(context.universityScopedDomains('RO',UNIVERSITY_DOMAINS).length,6);
assert.match(EXAM_UI_SCRIPT,/universityScopedDomains\(examJourney.country,UNIVERSITY_DOMAINS_DATA\)/);
assert.match(EXAM_UI_SCRIPT,/universityScopedPrograms\(examJourney.country,chosen.id,UNIVERSITY_PROGRAM_OPTIONS_DATA\)/);
console.log('PASS RO university scope: six approved fields, selected programmes, international catalog preserved, browser serialization and selector wiring; no curriculum certification');

const letter=UNIVERSITY_ADMISSION_ENTRIES.find(x=>x.bibliographyId==='ub-litere');
assert.equal(letter.admissionType,'dossier');assert.equal(letter.year,2026);assert.match(letter.mode,/fără rotunjire/);
for(const id of ['ase-afaceri','ase-economie']){
 const record=UNIVERSITY_ADMISSION_ENTRIES.find(x=>x.bibliographyId===id);
 assert.equal(record.admissionType,'essay-dossier');assert.equal(record.year,2027);assert.equal(record.status,'reference-current');
 assert.ok(!record.required.includes('Economie')&&!record.required.includes('Matematică'));
 assert.match(record.studyPurpose,/Nu reprezintă probe scrise/);
}
