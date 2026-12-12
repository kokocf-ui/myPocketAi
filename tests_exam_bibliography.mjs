// Curated-source schema and contextual selection. Offline: never calls a URL or AI.
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFile} from 'node:fs/promises';
import {EXAM_SPECS} from './exam_curriculum_europe.mjs';
import {EXAM_BIBLIOGRAPHY as data,RO_BIBLIOGRAPHY_INSTITUTIONS as institutions} from './exam_bibliography_data.mjs';
import {examBibliographyContext as select,examBibliographyText,examAustriaPackPath,examAustriaUnitText,EXAM_BIBLIOGRAPHY_SCRIPT} from './exam_bibliography.mjs';
import {UNIVERSITY_ADMISSION_ENTRIES as entries} from './university_admissions_verified.mjs';
import {EXAM_UI_SCRIPT} from './exam_ui.mjs';
assert.equal(data.schema,'mypocket-exam-bibliography/v1');
assert.equal(new Set(institutions.map(r=>r.id)).size,institutions.length);
for(const [id,r] of Object.entries(data.resources)){
 assert.ok(r.title.length>15&&r.note.length>30,id);assert.equal(r.checkedAt,'2026-12-07');
 const url=new URL(r.url);assert.equal(url.protocol,'https:');assert.equal(url.username,'');assert.equal(url.password,'');
 assert.ok(['official','prescribed','recommended','supplement'].includes(r.kind));
 assert.ok(['free-page','free-document','citation-only'].includes(r.access));
 assert.equal(r.linkStatus,'content-reviewed');assert.ok(r.year===null||Number.isInteger(r.year));
 if(r.years)assert.ok(r.years.includes(r.year)&&r.years.every(Number.isInteger));
 assert.ok(!r.url.includes('Admitere-licenta-s149'),'HTTP success is not proof of relevant content');
 assert.ok(!['manuale.edu.ro','subiecte.edu.ro'].includes(url.hostname),'Failed link checks must not be advertised as reviewed');
}
for(const institution of data.institutions){
 const record=entries.find(r=>r.country==='RO'&&r.program===institution.program&&(r.bibliographyId===institution.id||r.source===institution.source));
 assert.ok(record,'Selectable institution missing: '+institution.id);
 assert.ok(['candidate','source-identified','requirements-reviewed','material-tested'].includes(institution.reviewStatus),institution.id+' review status');
 for(const id of institution.resourceIds)assert.ok(data.resources[id],id);
 const ctx=select({country:'RO',exam:'university',programme:institution.program,session:2027,admissionRecord:record});
 assert.equal(ctx.institution.id,institution.id);
 assert.deepEqual(ctx.resources.map(r=>r.id),institution.resourceIds);
 assert.ok(ctx.note.length>40);
}
for(const id of ['ubb-drept','ubb-litere','uaic-informatica','upb-cti','uvt-informatica']){
 const row=data.institutions.find(r=>r.id===id);assert.ok(row,'New inventory row '+id);
 assert.ok(row.resourceIds.length>=1,id+' ships reviewed sources');
}
const base={country:'RO',exam:'bac',subject:'romanian',session:2027,track:'umanist'};
const atMatura={country:'AT',exam:'matura',grade:'12',subject:'german',session:2027};
assert.deepEqual(select(atMatura),{exam:'matura',mode:'austria',grade:'12',subject:'german',session:2027,note:'Materiale AT legate direct de pachetul de studiu al clasei și materiei alese.'});
assert.equal(examAustriaPackPath(atMatura),'/education/literature/authored/AT/de-12.json');
assert.equal(select({country:'AT',exam:'school-assessment-5',grade:'5',subject:'math'}),null,'No subject pack without an identified school exam');
assert.equal(examAustriaPackPath({country:'AT',exam:'school-assessment-5',grade:'5',subject:'math'}),'','Ordinary school assessments are not exam-catalogue entries');
assert.equal(examAustriaPackPath({country:'AT',exam:'university-course-1',grade:'uni-ba-1',subject:'astronomy'}),'/education/astronomy/authored/AT/de-uni-ba-1.json');
assert.equal(examAustriaPackPath({country:'AT',exam:'matura',grade:'11',subject:'math'}),'','Matura materials are limited to its identified AHS graduation year');
assert.equal(examAustriaPackPath({country:'AT',exam:'university-course-1',grade:'uni-ba-2',subject:'astronomy'}),'','Course exam id and year must match');
assert.equal(examAustriaPackPath({country:'AT',exam:'matura',grade:'13',subject:'math'}),'','Do not invent BHS year 13 material');
assert.equal(examAustriaPackPath({...atMatura,country:'DE'}),'','Country-specific packs cannot leak to other countries');
const unitText=examAustriaUnitText({sourceLanguage:'de',chapters:{a:{de:{title:'Funktionen',theory:'Eine Funktion ordnet jedem x genau einen y-Wert zu.',sample:'f(2)=5',worked:'Setze x=2 ein.',steps:['x einsetzen','Ergebnis prüfen'],exercises:['Berechne f(3).'],test:['Was ist der Definitionsbereich?'],answers:['Alle zulässigen x-Werte.']}}}},{keys:['a']});
for(const phrase of ['Funktionen','Erklärung','Eigenes Beispiel','Schrittweise Lösung','Vorgehen','Übungen','Selbsttest','Antworten'])assert.ok(unitText.includes(phrase),'Austrian study unit contains '+phrase);
const bibliographyBrowser={fetch};
vm.createContext(bibliographyBrowser);vm.runInContext(EXAM_BIBLIOGRAPHY_SCRIPT,bibliographyBrowser);
assert.equal(bibliographyBrowser.examAustriaPackPath(atMatura),examAustriaPackPath(atMatura));
assert.match(EXAM_BIBLIOGRAPHY_SCRIPT,/examAustriaBibliographyOpen/);
assert.match(EXAM_BIBLIOGRAPHY_SCRIPT,/Materia și bibliografia Austriei/);
const atPackPaths=new Set();
for(const exam of EXAM_SPECS.filter(x=>x.country==='AT'&&!x.universityAdmission))for(const grade of exam.grades)for(const subject of exam.subjects){
 const path=examAustriaPackPath({country:'AT',exam:exam.id,grade,subject});assert.ok(path,'AT exam should resolve a source pack: '+exam.id+'/'+grade+'/'+subject);
 atPackPaths.add(path);
}
for(const path of atPackPaths){
 const pack=JSON.parse(await readFile('public'+path,'utf8'));
 assert.equal(pack.country,'AT');assert.ok(pack.sourceTitle&&pack.source.startsWith('https://'));assert.ok(pack.units.length>0&&Object.keys(pack.chapters).length>0,path);
}
assert.ok(atPackPaths.size>=10,'Identified Austrian Matura and university course exams resolve their matching authored materials');
assert.equal(select({...base,country:'MD'}),null);
assert.equal(select({...base,exam:'university-course'}),null,'Admission bibliography is not course-exam bibliography');
const human=select(base);assert.ok(human.resources.some(r=>r.id==='bac-human'));assert.ok(!human.resources.some(r=>r.id==='bac-real'));assert.equal(human.hasSessionMismatch,false);
assert.ok(select({...base,track:'real'}).resources.some(r=>r.id==='bac-real'));
assert.ok(human.resources.some(r=>r.id==='bac-order-2027'));
assert.equal(select({...base,session:2028}).hasSessionMismatch,true);
const math=select({...base,subject:'math'});assert.ok(!math.resources.some(r=>r.id==='slavici'||r.id==='doom'));
const en=select({...base,exam:'en8'});assert.ok(en.resources.some(r=>r.id==='creanga'));assert.ok(!en.resources.some(r=>r.id==='bac-real'||r.id==='slavici'));
assert.equal(en.hasSessionMismatch,false);assert.ok(en.resources.some(r=>r.id==='en-marking-ro-2027'));
assert.ok(!select({...base,exam:'en8',session:2026}).resources.some(r=>r.id==='en-model-ro-2027'));
const cluj=entries.find(r=>r.country==='RO'&&r.name.includes('Iuliu')&&r.program==='medicine-general'&&r.bibliographyId==='umfcluj-medicina');
const gap=select({...base,exam:'university',programme:'medicine-general',admissionRecord:cluj});assert.ok(gap.institution&&gap.institution.id==='umfcluj-medicina','Cluj UMF is selectable from its own bibliography row');assert.ok(!gap.resources.some(r=>r.id.startsWith('iasi-')),'Never substitute Iași bibliography for Cluj');assert.ok(!gap.resources.some(r=>r.id==='umfcd-home'),'Cluj does not borrow Carol Davila sources either');
const ase=entries.find(r=>r.bibliographyId==='ase-afaceri');
assert.equal(select({...base,exam:'university',programme:'economics',admissionRecord:ase}).resources.length,0,'Same institution URL cannot bypass programme identity');
assert.equal(select({...base,exam:'university',programme:'law',institution:'Facultate introdusă manual',admissionRecord:null}).resources.length,0);
const arch=data.resources['arch-books'];assert.equal(arch.kind,'recommended');assert.equal(arch.access,'citation-only');
const text=examBibliographyText(en);assert.match(text,/Sesiunea selectată: 2027/);assert.ok(text.includes('https://doom.lingv.ro/'));
const sandbox={};vm.createContext(sandbox);vm.runInContext(EXAM_BIBLIOGRAPHY_SCRIPT,sandbox);assert.equal(sandbox.examBibliographyContext(base).resources.length,human.resources.length);
assert.match(EXAM_UI_SCRIPT,/examBibliographyButton\(panel,\{\.\.\.examJourney\}\)/);
console.log('PASS exam bibliography: '+Object.keys(data.resources).length+' dated resources; '+data.institutions.length+' institution/programme mappings across 6 priority domains with explicit review statuses; profile/year/subject isolation, legal-access labels and explicit gaps; no network or AI');
