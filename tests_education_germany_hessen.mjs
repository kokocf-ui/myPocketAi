import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import {EDUCATION_SCHOOL_YEARS,HG_SCHOOL_PLANS,HG_SCHOOL_SOURCES,hgSchoolChapters} from './education_school_paths.mjs';
import {EDUCATION_COUNTRY_UI_SCRIPT} from './education_country_ui.mjs';
import {EDUCATION_SCHOOL_STAGES,educationCountrySchoolYears} from './education_all_country_subject_matrix.mjs';
import {
 EDUCATION_AUTHORED_YEARS,EDUCATION_TEACHING_YEARS_SCRIPT,
 DE_HESSEN_AUTHORED_SUBJECT_YEARS,DE_HESSEN_AUTHORED_SUBJECTS_BY_GRADE,
 educationSubjectYearVisible
} from './education_teaching_years.mjs';
import {
 DE_HESSEN_G9_CURRICULUM_PROFILE,DE_HESSEN_G9_PROFILE_NOTE,
 DE_HESSEN_G9_SCHOOL_YEARS,DE_HESSEN_G9_CURRICULUM_FRAMEWORKS,
 DE_HESSEN_G9_FRAMEWORK_GRADE_IDS
} from './education_germany_hessen.mjs';
import {mathCountryStudyYears} from './math_country_grade_areas.mjs';

const range=(first,last)=>Array.from({length:last-first+1},(_,i)=>String(first+i));
const currentKcgoFiles={
 math:'2025-10/kerncurriculum_gymnasiale_oberstufe-mathematik.pdf',
 biology:'2025-10/kerncurriculum_gymnasiale_oberstufe-biologie.pdf',
 chemistry:'2026-07/kcgo_chemie_21.04.2026.pdf',
 literature:'2025-10/kerncurriculum_gymnasiale_oberstufe-deutsch.pdf',
 history:'2025-10/kerncurriculum_gymnasiale_oberstufe-geschichte.pdf',
 geography:'2025-10/kernkurriculum_gymnasiale_oberstufe-geographie.pdf',
 computing:'2025-10/kernkurriculum_gymnasiale_oberstufe-informatik.pdf',
 physics:'2025-10/kernkurriculum_gymnasiale_oberstufe-physik.pdf'
};
const expected={
 math:range(1,13),literature:range(1,13),
 biology:['5','6','7','10','11','12','13'],chemistry:range(8,13),
 physics:range(7,13),computing:range(11,13),history:range(6,13),geography:range(5,13)
};

assert.equal(DE_HESSEN_G9_CURRICULUM_PROFILE.id,'DE-HE-GYM-G9');
assert.equal(DE_HESSEN_G9_CURRICULUM_PROFILE.land,'HE');
assert.equal(DE_HESSEN_G9_CURRICULUM_PROFILE.track,'G9');
assert.equal(DE_HESSEN_G9_CURRICULUM_PROFILE.schoolYear,'2026/27');
assert.match(DE_HESSEN_G9_CURRICULUM_PROFILE.scope,/does not stand for all German Länder/i);
assert.match(DE_HESSEN_G9_PROFILE_NOTE.en,/not that the subject is not taught/i);
assert.deepEqual(Object.keys(DE_HESSEN_G9_SCHOOL_YEARS),['beginner','lower','medium']);
assert.deepEqual(DE_HESSEN_G9_SCHOOL_YEARS.beginner.map(x=>x.id),range(1,4));
assert.deepEqual(DE_HESSEN_G9_SCHOOL_YEARS.lower.map(x=>x.id),range(5,10));
assert.deepEqual(DE_HESSEN_G9_SCHOOL_YEARS.medium.map(x=>x.id),range(11,13));
assert.match(DE_HESSEN_G9_SCHOOL_YEARS.lower[0].native,/Hessen · Gymnasium G9/);
assert.equal(DE_HESSEN_G9_SCHOOL_YEARS.medium[0].native,'Hessen · Gymnasium G9 · Einführungsphase (E) · Jahrgangsstufe 11');
assert.equal(DE_HESSEN_G9_SCHOOL_YEARS.medium[1].native,'Hessen · Gymnasium G9 · Qualifikationsphase Q1/Q2 · Jahrgangsstufe 12');
assert.equal(DE_HESSEN_G9_SCHOOL_YEARS.medium[2].native,'Hessen · Gymnasium G9 · Qualifikationsphase Q3/Q4 · Jahrgangsstufe 13');
for(const stage of EDUCATION_SCHOOL_STAGES){
 const mapped=educationCountrySchoolYears('DE',stage);
 assert.equal(mapped.status,'mapped-years','Hessen school-year labels are local and explicit, not worldwide placeholders');
 assert.ok(mapped.years.every(x=>x.curriculumVerified===false&&
  (stage==='advanced'||x.nationalYearVerified===false)),
  'School-year ladder alone does not certify a subject timetable or national-year programme');
}
assert.deepEqual(EDUCATION_SCHOOL_YEARS.DE.beginner.map(x=>x.id),range(1,4));
assert.deepEqual(EDUCATION_SCHOOL_YEARS.DE.lower.map(x=>x.id),range(5,10));
assert.deepEqual(EDUCATION_SCHOOL_YEARS.DE.medium.map(x=>x.id),range(11,13));
assert.equal(EDUCATION_SCHOOL_YEARS.DE.advanced.length,3,'University remains a separate stage');

for(const [subject,grades] of Object.entries(expected)){
 assert.deepEqual(DE_HESSEN_AUTHORED_SUBJECT_YEARS[subject],grades,subject+' authored grade map');
 assert.deepEqual((EDUCATION_AUTHORED_YEARS[subject]?.DE||[]).slice().sort((a,b)=>Number(a)-Number(b)),grades,
  subject+' must be backed by the existing authored registry');
 assert.deepEqual(DE_HESSEN_G9_FRAMEWORK_GRADE_IDS[subject].filter(grade=>grades.includes(grade)),grades,
  subject+' authored lessons must sit inside the cited framework scope');
 for(const grade of grades)assert.equal(educationSubjectYearVisible('DE',subject,grade),true,subject+'/'+grade+' visible');
}
assert.ok(DE_HESSEN_G9_FRAMEWORK_GRADE_IDS.biology.includes('8'));
assert.ok(DE_HESSEN_G9_FRAMEWORK_GRADE_IDS.biology.includes('9'));
assert.ok(!DE_HESSEN_AUTHORED_SUBJECT_YEARS.biology.includes('8'));
assert.ok(!DE_HESSEN_AUTHORED_SUBJECT_YEARS.biology.includes('9'));
assert.equal(educationSubjectYearVisible('DE','biology','8'),false,
 'No authored pack means hidden in the selector, not that Biology is not taught in that grade');
assert.equal(educationSubjectYearVisible('DE','biology','9'),false,
 'No authored pack means hidden in the selector, not that Biology is not taught in that grade');

const expectedByGrade=Object.fromEntries(range(1,13+1).map(grade=>[
 grade,Object.keys(expected).filter(subject=>expected[subject].includes(grade))
]));
for(const grade of range(1,13+1)){
 assert.deepEqual([...(DE_HESSEN_AUTHORED_SUBJECTS_BY_GRADE[grade]||[])].sort(),
  expectedByGrade[grade].slice().sort(),'Hessen G9 authored subjects for grade '+grade);
 assert.equal(Boolean(HG_SCHOOL_PLANS.DE.history[grade]),expected.history.includes(grade),
  'History school-plan availability for grade '+grade);
 assert.equal(Boolean(HG_SCHOOL_PLANS.DE.geography[grade]),expected.geography.includes(grade),
  'Geography school-plan availability for grade '+grade);
}
assert.deepEqual(expectedByGrade['5'].slice().sort(),['biology','geography','literature','math'].sort(),
 'The separate Biology and Geography packs are locally mapped, not a claim about every school timetable');
assert.ok(!expectedByGrade['4'].includes('history')&&!expectedByGrade['4'].includes('geography'),
 'Do not infer separate History/Geography primary offerings from their secondary frameworks');
assert.deepEqual(expectedByGrade['8'].slice().sort(),['chemistry','geography','history','literature','math','physics'].sort(),
 'Grade 8 subjects follow their own authored packs; Biology is not inferred absent');

// Each selectable DE year pack is present in its own subject catalog and cites
// the appropriate Hessen or KMK curriculum source rather than a generic DE plan.
for(const [subject,grades] of Object.entries(expected)){
 const catalog=JSON.parse(fs.readFileSync(`public/education/${subject}/authored/catalog.json`,'utf8'));
 for(const grade of grades){
  const row=catalog.years.find(x=>x.country==='DE'&&x.stage!=='advanced'&&String(x.grade)===grade);
  assert.ok(row,subject+'/'+grade+' catalog entry exists');
  const file=row.languages.find(x=>x.lang==='de')?.file||row.languages[0]?.file;
  assert.ok(file,subject+'/'+grade+' language pack is registered');
  const pack=JSON.parse(fs.readFileSync(`public/education/${subject}/authored/DE/${file}.json`,'utf8'));
  assert.equal(pack.country,'DE');
  assert.equal(String(pack.grade),grade);
  assert.ok(pack.source&&pack.sourceTitle,subject+'/'+grade+' carries source metadata');
  assert.ok(/Hess|Hessen|KMK/i.test(pack.sourceTitle),subject+'/'+grade+' cites a Hessen/KMK framework');
  if(Number(grade)>=11){
   assert.ok(pack.source.endsWith('/files/'+currentKcgoFiles[subject]),subject+'/'+grade+' cites the current official KCGO PDF');
   assert.match(pack.sourceTitle,/Hess/i,subject+'/'+grade+' source title identifies Hessen');
  }
  const frameworkBand=DE_HESSEN_G9_CURRICULUM_FRAMEWORKS[subject].bands.find(item=>item.grades.includes(grade));
  assert.ok(frameworkBand,subject+'/'+grade+' belongs to a documented framework band');
  assert.equal(pack.source,frameworkBand.source,subject+'/'+grade+' pack source matches the framework-band link');
  if(subject==='geography'&&Number(grade)>=11)
   assert.match(pack.sourceTitle,/Kerncurriculum gymnasiale Oberstufe Geographie \(KCGO, Ausgabe 2024/i);
  if(subject==='chemistry'&&Number(grade)>=11)
   assert.match(pack.sourceTitle,/Kerncurriculum Chemie gymnasiale Oberstufe \(KCGO, Ausgabe April 2026\)/);
  if(subject==='literature'&&Number(grade)<=4)
   assert.match(pack.sourceTitle,/Hessisches Kerncurriculum Deutsch Primarstufe/);
  const sourceUrl=new URL(pack.source);
  assert.equal(sourceUrl.protocol,'https:');
  assert.equal(sourceUrl.hostname,'kultus.hessen.de',
   subject+'/'+grade+' curriculum source is hosted by the official Hessian ministry');
 }
}

// Verify the exact quarter headings directly against the current official
// KCGO PDFs (Ausgabe 2024, Stand 01.08.2025). Authored packs remain supplements,
// not a claim of a complete or certified school timetable.
const hessenPack=(subject,grade)=>JSON.parse(fs.readFileSync(
 `public/education/${subject}/authored/DE/de-${grade}.json`,'utf8'));
const hessenKey=(grade,n)=>`eu-year-de-medium-${grade}-l${String(n).padStart(2,'0')}`;
const hessenTitle=(pack,grade,n)=>pack.chapters[hessenKey(grade,n)]?.de?.title;
const geography11=hessenPack('geography','11');
const geography12=hessenPack('geography','12');
const geography13=hessenPack('geography','13');
assert.match(geography11.sourceTitle,/Einführungsphase E1\/E2: Mensch-Umwelt-System Erde/);
assert.match(geography11.sourceTitle,/E\.1 Tourismus in Europa.*E\.2 Mensch-Umwelt-Beziehungen in den Tropen.*E\.4 Klimawandel.*E\.5 Vulkanismus\/Erdbeben/);
assert.match(geography12.sourceTitle,/Q1: Nutzung von Rohstoffen; Q2: Nachhaltige Siedlungsentwicklung und Raumordnung in Deutschland und Europa im 21\. Jahrhundert/);
assert.match(geography12.sourceTitle,/benachbarten Halbjahren verschoben werden/,
 'The quarter grouping is an orientation, not a fixed timetable');
const geoQ1=geography12.units.find(x=>x.title.startsWith('Q1:'));
assert.equal(geography12.units[0],geoQ1,'The authored display order follows the official Q1 then Q2 sequence');
assert.deepEqual(geoQ1.keys,[10,11,12].map(n=>hessenKey('12',n)),
 'Geography grade 12 Q1 is the KCGO raw-materials unit, including energy and water resources');
assert.ok(geography12.units.some(x=>x.title.includes('Q2')&&x.keys.includes(hessenKey('12',25))),
 'The authored grade-12 supplement now explicitly covers sustainable rural settlement and regional development');
assert.ok(!geography12.units.some(x=>x.title==='Q1: Raumordnungen im Wandel'||x.title==='Q2: Ressourcen und Geopolitik'),
 'Do not reverse the official Q1 raw-materials and Q2 settlement/spatial-planning sequence');
assert.match(geography13.sourceTitle,/Q3: Globalisierte Wirtschaft und nachhaltige Entwicklung im 21\. Jahrhundert/);
assert.match(geography13.sourceTitle,/Q4: Nachhaltige Zukunftsgestaltung in einer globalisierten Welt/);
assert.match(geography13.sourceTitle,/benachbarten Halbjahren verschoben werden/,
 'The quarter grouping is an orientation, not a fixed timetable');
const geoQ3=geography13.units.find(x=>x.title.startsWith('Q3:'));
const geoQ4=geography13.units.find(x=>x.title.startsWith('Q4:'));
assert.equal(geography13.units[0],geoQ3);
assert.equal(geography13.units[1],geoQ4,'Q3 is displayed before Q4');
assert.deepEqual(geoQ3.keys,[25,26,27,28,7].map(n=>hessenKey('13',n)));
assert.deepEqual(geoQ4.keys,[29,30,31].map(n=>hessenKey('13',n)));
assert.match(hessenTitle(geography13,'13',25),/Wertschöpfungsketten/);
assert.match(hessenTitle(geography13,'13',26),/Entwicklungszusammenarbeit und Agenda 2030/);
assert.match(hessenTitle(geography13,'13',27),/Landwirtschaft in Industrieländern/);
assert.match(hessenTitle(geography13,'13',28),/Strukturwandel und Industrie 4\.0/);
assert.match(hessenTitle(geography13,'13',7),/Q3: Europas Regionen im Umbruch/);
assert.match(hessenTitle(geography13,'13',29),/Europäischen Union/);
assert.match(hessenTitle(geography13,'13',30),/Bevölkerung und Migration/);
assert.match(hessenTitle(geography13,'13',31),/Nahrungsmittelproduktion/);
assert.match(geography12.status,/review-pending/);
assert.match(geography13.status,/review-pending/);

const physics11=hessenPack('physics','11');
const physics12=hessenPack('physics','12');
const physics13=hessenPack('physics','13');
assert.match(physics11.sourceTitle,/Einführungsphase E1\/E2 Mechanik/);
assert.match(physics12.sourceTitle,/Q1: Elektrisches und magnetisches Feld; Q2: Schwingungen, Induktion und mechanische Wellen/);
assert.match(physics12.sourceTitle,/benachbarten Halbjahren verschoben werden/);
assert.deepEqual(physics12.units.at(-1).keys,[19,20,21,22,23,24,25].map(n=>hessenKey('12',n)));
assert.ok(!Object.values(physics12.chapters).some(x=>/Elektromagnetische Wellen/i.test(x.de?.title||'')),
 'Electromagnetic waves are no longer incorrectly placed in the Q1/Q2 grade-12 pack');
assert.match(physics13.sourceTitle,/Q3: Elektromagnetische Wellen und Quantenphysik/);
assert.match(physics13.sourceTitle,/verbindlichen Themenfelds Q4\.1 Quantenobjekte/);
assert.match(physics13.sourceTitle,/benachbarten Halbjahren verschoben werden/);
assert.equal(hessenTitle(physics13,'13',26),'Elektromagnetische Wellen');
assert.match(physics13.chapters[hessenKey('13',26)].de.theory,/elektromagnetische Wellen/i);
const physicsQ31=physics13.units.find(x=>x.title.startsWith('Q3.1:'));
const physicsQ3233=physics13.units.find(x=>x.title.startsWith('Q3.2/Q3.3:'));
const physicsQ41=physics13.units.find(x=>x.title.startsWith('Q4.1:'));
const physicsQ4=physics13.units.find(x=>x.title.startsWith('Q4:'));
assert.deepEqual(physics13.units,[physicsQ31,physicsQ3233,physicsQ41,physicsQ4],
 'Hessen Physics grade 13 is displayed in Q3.1, Q3.2/Q3.3, Q4.1 and Q4 order');
assert.deepEqual(physicsQ31.keys,[26,27,28,29].map(n=>hessenKey('13',n)),
 'The official Q3.1 electromagnetic-waves sequence is present in grade 13');
assert.deepEqual(physicsQ3233.keys,[1,2,3,7,8,9,10,11,12].map(n=>hessenKey('13',n)));
assert.deepEqual(physicsQ41.keys,[4,5,6].map(n=>hessenKey('13',n)),
 'The required Q4.1 quantum-object lessons are identified separately');
assert.deepEqual(physicsQ4.keys,Array.from({length:13},(_,i)=>hessenKey('13',i+13)));
assert.match(physics12.status,/review-pending/);
assert.match(physics13.status,/review-pending/);
for(const pack of [geography12,geography13,physics13]){
 const groupedKeys=pack.units.flatMap(unit=>unit.keys),chapterKeys=Object.keys(pack.chapters);
 assert.equal(groupedKeys.length,chapterKeys.length,'Each authored chapter belongs to one curriculum unit');
 assert.equal(new Set(groupedKeys).size,chapterKeys.length,'No authored chapter is duplicated between units');
 assert.ok(chapterKeys.every(key=>groupedKeys.includes(key)),'Unit grouping covers every stable lesson key');
}

// Existing History/Geography authored plans remain grade-specific and cite the
// official Hessen PDF for the matching stage (current KCGO links for Oberstufe).
const hessenHistorySekI='https://kultus.hessen.de/sites/kultus.hessen.de/files/2021-07/kerncurriculum_geschichte_gymnasium.pdf';
const hessenHistoryKcgo='https://kultus.hessen.de/sites/kultus.hessen.de/files/2025-10/kerncurriculum_gymnasiale_oberstufe-geschichte.pdf';
const hessenGeographySekI='https://kultus.hessen.de/sites/kultus.hessen.de/files/2021-06/kerncurriculum_erdkunde_gymnasium.pdf';
const hessenGeographyKcgo='https://kultus.hessen.de/sites/kultus.hessen.de/files/2025-10/kernkurriculum_gymnasiale_oberstufe-geographie.pdf';
assert.equal(HG_SCHOOL_SOURCES.DE.history.source,hessenHistorySekI);
assert.equal(HG_SCHOOL_SOURCES.DE.geography.source,hessenGeographySekI);
for(const grade of expected.history){
 const plan=hgSchoolChapters('DE','history',Number(grade)<=10?'lower':'medium',grade);
 assert.equal(plan.status,'official-framework','Hessen history '+grade);
 assert.equal(plan.source,Number(grade)<=10?hessenHistorySekI:hessenHistoryKcgo,
  'Hessen History '+grade+' cites the current stage-specific official PDF');
 assert.ok(plan.chapters.length>0);
}
for(const grade of expected.geography){
 const plan=hgSchoolChapters('DE','geography',Number(grade)<=10?'lower':'medium',grade);
 assert.equal(plan.status,'official-framework','Hessen geography '+grade);
 assert.equal(plan.source,Number(grade)<=10?hessenGeographySekI:hessenGeographyKcgo,
  'Hessen Geography '+grade+' cites the current stage-specific official PDF');
 assert.ok(plan.chapters.length>0);
}

// The browser registry and production year picker must expose the same subject
// years as the server-side map. Each subject filters within its correct stage.
new vm.Script(EDUCATION_TEACHING_YEARS_SCRIPT,{filename:'education-teaching-years.browser.js'});
new vm.Script(EDUCATION_COUNTRY_UI_SCRIPT,{filename:'education-country-ui.browser.js'});
const browser={};
vm.runInNewContext(EDUCATION_TEACHING_YEARS_SCRIPT+'\nthis.visible=eduSubjectYearVisible;',browser);
for(const [subject,grades] of Object.entries(expected))for(const grade of range(1,13+1))
 assert.equal(browser.visible('DE',subject,grade),grades.includes(grade),`browser DE ${subject}/${grade}`);
const first=EDUCATION_COUNTRY_UI_SCRIPT.indexOf('function eduYearOptions(');
const last=EDUCATION_COUNTRY_UI_SCRIPT.indexOf('function educationGradeGate(',first);
assert.ok(first>0&&last>first,'Hessen selectors remain separately testable');
const mathYears={};
for(const stage of ['beginner','lower','medium','advanced']){
 const years=educationCountrySchoolYears('DE',stage).years;
 mathYears['DE|'+stage]=mathCountryStudyYears({country:'DE',stage,years});
}
const picker={
 EDUCATION_SCHOOL_YEARS_DATA:EDUCATION_SCHOOL_YEARS,
 worldwideSchoolYears:()=>[],
 scienceJourney:{subject:'biology'},hgJourney:{subject:'history'},
 EDU_MATH_COUNTRY_YEARS:mathYears
};
vm.runInNewContext(EDUCATION_TEACHING_YEARS_SCRIPT+EDUCATION_COUNTRY_UI_SCRIPT.slice(first,last)+'\nthis.years=eduYearOptions;',picker);
const visible=(stage,module,subject)=>{
 if(module==='science')picker.scienceJourney.subject=subject;
 if(module==='history')picker.hgJourney.subject=subject;
 return [...picker.years('DE',stage,module)].map(x=>String(x.id));
};
assert.deepEqual(visible('beginner','math'),range(1,4));
assert.deepEqual(visible('lower','math'),range(5,10));
assert.deepEqual(visible('medium','math'),range(11,13));
assert.deepEqual(visible('beginner','literature'),range(1,4));
assert.deepEqual(visible('lower','literature'),range(5,10));
assert.deepEqual(visible('medium','literature'),range(11,13));
assert.deepEqual(visible('lower','science','biology'),['5','6','7','10']);
assert.deepEqual(visible('medium','science','biology'),['11','12','13']);
assert.deepEqual(visible('lower','science','chemistry'),['8','9','10']);
assert.deepEqual(visible('lower','science','physics'),['7','8','9','10']);
assert.deepEqual(visible('medium','science','physics'),['11','12','13']);
assert.deepEqual(visible('lower','history','history'),['6','7','8','9','10']);
assert.deepEqual(visible('lower','history','geography'),['5','6','7','8','9','10']);
assert.deepEqual(visible('medium','computing'),['11','12','13']);
assert.ok(EDUCATION_COUNTRY_UI_SCRIPT.includes('EDU_DE_HESSEN_AUTHORED_GRADE_KEYS'));
assert.ok(EDUCATION_COUNTRY_UI_SCRIPT.includes('eduCountryCurriculumNote(country)'));
const mathMapMatch=EDUCATION_COUNTRY_UI_SCRIPT.match(/const EDU_MATH_COUNTRY_YEARS=([^;]*);/);
assert.ok(mathMapMatch,'Math selector serializes its country-specific year labels');
const serializedMathYears=JSON.parse(mathMapMatch[1]);
for(const [stage,years] of Object.entries({beginner:range(1,4),lower:range(5,10),medium:range(11,13)})){
 assert.deepEqual(serializedMathYears['DE|'+stage].map(x=>x.id),years);
 assert.ok(serializedMathYears['DE|'+stage].every(x=>x.nativeLang==='de'&&/Hessen · /.test(x.native)),
  'Math selector presents Hessen-specific native labels in '+stage);
}
const profileNoteStart=EDUCATION_COUNTRY_UI_SCRIPT.indexOf('function eduCountryCurriculumNote(country){');
const profileNoteEnd=EDUCATION_COUNTRY_UI_SCRIPT.indexOf('// Preserve every other subject',profileNoteStart);
const profileNoteContext={
 EDU_DE_HESSEN_PROFILE_NOTE:DE_HESSEN_G9_PROFILE_NOTE,state:{language:'en'},
 eduUiLabel:(ro,en)=>en
};
vm.runInNewContext(EDUCATION_COUNTRY_UI_SCRIPT.slice(profileNoteStart,profileNoteEnd)+
 '\nthis.profileNote=eduCountryCurriculumNote;',profileNoteContext);
assert.match(profileNoteContext.profileNote('DE'),/Hesse · Gymnasium G9/);
assert.match(profileNoteContext.profileNote('DE'),/not that the subject is not taught/);
profileNoteContext.state.language='de';
assert.match(profileNoteContext.profileNote('DE'),/Bezugsmodell: Hessen · Gymnasium G9/);
assert.match(profileNoteContext.profileNote('DE'),/nicht, dass das Fach nicht unterrichtet wird/);
assert.equal(profileNoteContext.profileNote('FR'),'');

// The standalone Literature selector consumes the same local grade labels and registry.
const index=fs.readFileSync('./index.js','utf8');
const labelStart=index.indexOf('function learningLabel(ro,en){');
const labelEnd=index.indexOf('function renderLearningSubjects()',labelStart);
assert.ok(labelStart>=0&&labelEnd>labelStart);
const labelContext={state:{language:'de'},window:{}};
vm.runInNewContext(index.slice(labelStart,labelEnd)+String.fromCharCode(10)+
 'this.learningLabel=learningLabel;this.learningLabelNative=learningLabelNative;',labelContext);
assert.equal(labelContext.learningLabelNative('Clasa 11','Grade 11',
 'Hessen · Gymnasium G9 · Einführungsphase (E) · Jahrgangsstufe 11','de'),
 'Hessen · Gymnasium G9 · Einführungsphase (E) · Jahrgangsstufe 11');
labelContext.state.language='en';
assert.equal(labelContext.learningLabelNative('Clasa 11','Grade 11',
 'Hessen · Gymnasium G9 · Einführungsphase (E) · Jahrgangsstufe 11','de'),'Grade 11',
 'Native German labels must not replace the selected app language');
assert.ok(index.includes("scienceCountryStudyNote(educationCountrySelection.code,scienceJourney.subject,'years')")&&
 index.includes("phase==='years'&&typeof eduCountryCurriculumNote==='function'?eduCountryCurriculumNote(code):''"),
 'Science grade picker uses the same Hessen G9 scope note through its country-note helper');
assert.ok(index.includes('const hessenNote=country===\'DE\''),
 'History and Geography year picker shows the Hessen profile scope note');
assert.ok(index.includes("if(litJourney.country==='DE'&&typeof EDU_DE_HESSEN_PROFILE_NOTE!=='undefined')"),
 'Literature grade picker shows the Hessen profile scope note');
const start=index.indexOf('function litGradeChoiceLabel(country,id){');
const end=index.indexOf('function litOpen(stage){',start);
assert.ok(start>=0&&end>start);
const lit={
 EDUCATION_SCHOOL_YEARS_DATA:EDUCATION_SCHOOL_YEARS,
 worldwideSchoolYears:()=>[],LIT_EUROPE_PROGRAMS:{},
 state:{language:'de'}
};
vm.runInNewContext(EDUCATION_TEACHING_YEARS_SCRIPT+index.slice(start,end)+
 '\nthis.gradeIds=litGradeIdsFor;this.gradeLabel=litGradeChoiceLabel;',lit);
assert.deepEqual([...lit.gradeIds('DE','beginner')],range(1,4));
assert.deepEqual([...lit.gradeIds('DE','lower')],range(5,10));
assert.deepEqual([...lit.gradeIds('DE','medium')],range(11,13));
assert.equal(lit.gradeLabel('DE','11').native,'Hessen · Gymnasium G9 · Einführungsphase (E) · Jahrgangsstufe 11');
assert.equal(lit.gradeLabel('DE','13').native,'Hessen · Gymnasium G9 · Qualifikationsphase Q3/Q4 · Jahrgangsstufe 13');

console.log('education Germany — Hessen Gymnasium G9: OK');
