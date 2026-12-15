import assert from 'node:assert/strict';
import {
  NETHERLANDS_EDUCATION_SOURCES,
  NETHERLANDS_SCHOOL_YEARS,
  NETHERLANDS_STRUCTURE_NOTE_RO,
  NETHERLANDS_STRUCTURE_NOTE_EN
} from './education_netherlands_path.mjs';
import {worldwideSchoolYears, worldwideSchoolNotice} from './education_worldwide_paths.mjs';
import {
  EDUCATION_CORE_SUBJECTS,
  educationCountrySchoolYears,
  educationSubjectSchoolPlan
} from './education_all_country_subject_matrix.mjs';
import {mathCountryStudyYears,mathCountryGradeAreas} from './math_country_grade_areas.mjs';
import {ALL_DECOUPLED_CURRICULUM_PACKS} from './curriculum_pack_catalog.mjs';
import {NETHERLANDS_VMBO_2027_SOURCE,netherlandsVmboMathLessons,NETHERLANDS_VMBO_2027_TOPICS} from './math_netherlands_vmbo_2027.mjs';
import {NETHERLANDS_MATH_SOURCES_2027,netherlandsMathUpperYears,netherlandsMathUpperProfile,netherlandsMathUpperLessons} from './math_netherlands_tracks_2027.mjs';
import {auditEducationCurriculumCoverage} from './scripts/audit_education_curriculum_coverage.mjs';
import {mathCountryEvidence} from './math_country_year_alignment_2026.mjs';

const expected = {
  beginner: ['G1','G2','G3','G4','G5','G6','G7','G8'],
  lower: ['V1','V2','V3'],
  medium: ['V4','V5','V6'],
  advanced: ['1','2','3','4']
};
for (const [stage, ids] of Object.entries(expected)) {
  const years = worldwideSchoolYears('NL', stage);
  assert.deepEqual(years.map(x => x.id), ids, `Dutch ${stage} year IDs are complete and stable`);
  assert.ok(years.every(x => x.verifiedCurriculum === false), 'Year labels must not overclaim verified curriculum');
  assert.ok(years.every(x => x.nationalYearVerified === true), 'Structure labels are nationally attested');
  const matrix = educationCountrySchoolYears('NL', stage);
  assert.equal(matrix.status, 'mapped-years-advisory');
  assert.deepEqual(matrix.years.map(x => x.id), ids);
  assert.equal(matrix.source, NETHERLANDS_EDUCATION_SOURCES.structure);
}

assert.match(NETHERLANDS_SCHOOL_YEARS.beginner[0].ro, /Groep 1.*primii ani școlari/);
assert.match(NETHERLANDS_SCHOOL_YEARS.beginner[1].native, /^Groep 2$/);
assert.match(NETHERLANDS_SCHOOL_YEARS.beginner[2].native, /^Groep 3$/);
assert.match(NETHERLANDS_SCHOOL_YEARS.lower[0].native, /onderbouw/);
assert.match(NETHERLANDS_SCHOOL_YEARS.medium[0].native, /VMBO 4.*HAVO 4.*VWO 4/);
assert.equal(NETHERLANDS_SCHOOL_YEARS.medium[1].native, 'HAVO 5 / VWO 5');
assert.equal(NETHERLANDS_SCHOOL_YEARS.medium[2].native, 'VWO 6');
assert.match(NETHERLANDS_SCHOOL_YEARS.advanced[0].native, /Hoger onderwijs/);

const notice = worldwideSchoolNotice('NL');
assert.equal(notice.verifiedCurriculum, false);
assert.equal(notice.source, NETHERLANDS_EDUCATION_SOURCES.structure);
assert.equal(notice.curriculumSources.mathematicsGoals, NETHERLANDS_EDUCATION_SOURCES.mathematicsGoals);
assert.match(notice.note, /VMBO \(4 ani\).*HAVO \(5\).*VWO \(6\)/);
assert.match(notice.noteEn, /WO bachelor years 1–3.*not an HBO route/);
assert.match(notice.note, /HAVO4–5 Wiskunde A\/B\/D și VWO4–6 Wiskunde A\/B\/C\/D/);
assert.match(notice.noteEn, /upper-secondary selections are split into VMBO4-BB\/KB\/GLTL/);
assert.match(NETHERLANDS_STRUCTURE_NOTE_RO, /nu un manual național unic/);
assert.match(NETHERLANDS_STRUCTURE_NOTE_EN, /not a single national textbook/);

const mediumMathYears = mathCountryStudyYears({country:'NL',stage:'medium',years:educationCountrySchoolYears('NL','medium').years});
assert.equal(mediumMathYears.length,21);
assert.deepEqual(mediumMathYears.slice(0,3).map(x=>x.id),['VMBO4-BB','VMBO4-KB','VMBO4-GLTL']);
assert.deepEqual(mediumMathYears.filter(x=>x.track==='HAVO').map(x=>x.id),['HAVO4-A','HAVO4-B','HAVO4-D','HAVO5-A','HAVO5-B','HAVO5-D']);
assert.deepEqual(mediumMathYears.filter(x=>x.track==='VWO').map(x=>x.id),[
 'VWO4-A','VWO4-B','VWO4-C','VWO4-D','VWO5-A','VWO5-B','VWO5-C','VWO5-D','VWO6-A','VWO6-B','VWO6-C','VWO6-D']);
assert.ok(mediumMathYears.every(x=>x.curriculumVerified===false));
for(const year of mediumMathYears){
 const plan=mathCountryGradeAreas({country:'NL',stage:'medium',grade:year.id,years:mediumMathYears});
 assert.equal(plan.status,'general-learning');
 assert.equal(plan.track,year.track);assert.equal(plan.course,year.course);
 assert.equal(plan.source,year.source);assert.equal(plan.manualExample,NETHERLANDS_MATH_SOURCES_2027.textbookIndex);
 assert.ok(year.track==='VMBO'?plan.textbookTitle.includes(year.course==='BB'?'4 vmbo basis':year.course==='KB'?'4 vmbo kader':'4 vmbo-kgt'):plan.textbookTitle.includes(`${year.track.toLowerCase()} Wiskunde ${year.course}`));
 assert.ok(plan.units.length>=3);
 assert.ok(plan.units.every(unit=>unit.lessonCount===3&&netherlandsMathUpperLessons(year.id,unit.id).length===3));
 assert.ok(plan.units.every(unit=>unit.curriculumCompletion==='partial-source-review'));
 assert.ok(plan.units.every(unit=>netherlandsMathUpperLessons(year.id,unit.id).every(x=>x.sourceStatus==='dutch-original-general-curriculum')));
 const selection=educationSubjectSchoolPlan({country:'NL',stage:'medium',grade:year.id,subject:'mathematics'});
 assert.notEqual(selection.status,'invalid-selection');
}
assert.equal(mediumMathYears.find(x=>x.id==='VMBO4-BB').source,NETHERLANDS_VMBO_2027_SOURCE);
assert.ok(mediumMathYears.filter(x=>x.course==='D').every(x=>x.source===NETHERLANDS_MATH_SOURCES_2027.examIndex));
assert.equal(mathCountryEvidence({country:'NL',stage:'medium',grade:'HAVO4-A'}).source,NETHERLANDS_MATH_SOURCES_2027.havoA);
assert.equal(mathCountryEvidence({country:'NL',stage:'medium',grade:'HAVO4-A'}).textbookContents,NETHERLANDS_MATH_SOURCES_2027.textbookIndex);
assert.equal(mathCountryEvidence({country:'NL',stage:'medium',grade:'HAVO4-A'}).manualExample,null);
assert.equal(mathCountryEvidence({country:'NL',stage:'beginner',grade:'G5'}).source,NETHERLANDS_MATH_SOURCES_2027.primary);
assert.equal(mathCountryEvidence({country:'NL',stage:'lower',grade:'V2'}).source,NETHERLANDS_MATH_SOURCES_2027.lowerSecondary);
for(const [stage,grade,source] of [['beginner','G5',NETHERLANDS_MATH_SOURCES_2027.primary],['lower','V2',NETHERLANDS_MATH_SOURCES_2027.lowerSecondary]]){
 const path=mathCountryGradeAreas({country:'NL',stage,grade,years:educationCountrySchoolYears('NL',stage).years});
 assert.equal(path.source,source);
 assert.ok(path.units.every(unit=>unit.curriculumCompletion==='dutch-general-learning-goals'&&unit.curriculumSource===source&&unit.nativeLang==='nl'));
}
assert.match(netherlandsMathUpperProfile('VWO6-B').textbookTitle,/vwo Wiskunde B.*delen 3–4 \(klas 6\)/);
assert.match(netherlandsMathUpperProfile('HAVO4-A').textbookTitle,/havo Wiskunde A.*delen 1–2 \(klas 4\)/);
assert.equal(NETHERLANDS_VMBO_2027_TOPICS.every(topic=>netherlandsVmboMathLessons(topic).length===3),true);

const advanced = educationCountrySchoolYears('NL', 'advanced').years;
const nlUniversityYears=mathCountryStudyYears({country:'NL',stage:'advanced',years:advanced});
assert.deepEqual(nlUniversityYears.map(x=>x.id), ['1','2','3','4']);
assert.ok(nlUniversityYears.slice(0,3).every(x=>x.track==='WO'&&x.source===NETHERLANDS_MATH_SOURCES_2027.universityWO&&x.curriculumVerified===false&&x.nationalYearVerified===false));
assert.equal(nlUniversityYears[3].source,null,'Do not attach the UU bachelor source to an invented fourth bachelor year');
for(const year of nlUniversityYears){
 const profile=mathCountryGradeAreas({country:'NL',stage:'advanced',grade:year.id,years:nlUniversityYears});
 assert.equal(profile.track,'WO');
 assert.equal(profile.units.length,3);
 assert.ok(profile.units.every(unit=>unit.lessonCount===7&&unit.curriculumCompletion==='partial-source-review'));
 if(year.id==='4'){
  assert.match(profile.note,/Nu este anul 4 al bachelor-ului UU/);
  assert.equal(mathCountryEvidence({country:'NL',stage:'advanced',grade:'4'}).source,null);
 }
}
for (const [stage, ids] of Object.entries(expected)) {
  for (const grade of ids) {
    for (const subject of EDUCATION_CORE_SUBJECTS) {
      const plan = educationSubjectSchoolPlan({country:'NL',stage,grade,subject});
      const ambiguousMathUpperYear=subject==='mathematics'&&stage==='medium';
      assert.equal(plan.status==='invalid-selection',ambiguousMathUpperYear,
        `NL ${stage}/${grade}/${subject} must not silently merge a track or course`);
      assert.equal(plan.grade, grade);
      assert.equal(plan.country, 'NL');
      assert.equal(plan.verifiedManual, false, 'No unsupported textbook claim');
      assert.equal(plan.units.length > 0, subject !== 'exams'&&!ambiguousMathUpperYear,
        `NL ${stage}/${grade}/${subject} inventory emptiness must be explicit`);
    }
  }
}

const mathPacks = ALL_DECOUPLED_CURRICULUM_PACKS.filter(p => p.country === 'NL' && p.subject === 'mathematics');
assert.equal(mathPacks.length,36,'NL Mathematics has integrated-primary packs, separate upper-secondary courses and four advisory university phases');
assert.deepEqual(mathPacks.filter(p => p.stage === 'beginner').map(p => p.grade), ['G1','G2','G3','G4','G5','G6','G7','G8']);
assert.deepEqual(mathPacks.filter(p => p.stage === 'lower').map(p => p.grade), ['V1','V2','V3']);
for(const pack of mathPacks.filter(p=>p.stage==='beginner')){
 assert.equal(pack.source,NETHERLANDS_MATH_SOURCES_2027.primary);
 assert.ok(Object.values(pack.lessonsByTopic).flat().every(x=>x.curriculumSource===NETHERLANDS_MATH_SOURCES_2027.primary&&x.sourceStatus==='dutch-original-general-curriculum'&&x.curriculumCompletion==='general-learning-goals'&&x.sourceLanguage==='nl'));
}
for(const pack of mathPacks.filter(p=>p.stage==='lower')){
 assert.equal(pack.source,NETHERLANDS_MATH_SOURCES_2027.lowerSecondary);
 assert.ok(Object.values(pack.lessonsByTopic).flat().every(x=>x.curriculumSource===NETHERLANDS_MATH_SOURCES_2027.lowerSecondary&&x.sourceStatus==='dutch-original-general-curriculum'&&x.curriculumCompletion==='general-learning-goals'&&x.sourceLanguage==='nl'));
}
assert.deepEqual(mathPacks.filter(p => p.stage === 'medium').map(p => p.grade), mediumMathYears.map(x=>x.id));
for(const year of mediumMathYears){
 const pack=mathPacks.find(p=>p.grade===year.id);
 assert.ok(pack,`Missing course/year-specific pack ${year.id}`);
 assert.ok(pack.textbooks.some(x=>x.url===NETHERLANDS_MATH_SOURCES_2027.textbookIndex));
 assert.equal(Object.values(pack.lessonsByTopic).flat().length,netherlandsMathUpperProfile(year.id).units.length*3);
 assert.ok(pack.lessonsByTopic&&Object.values(pack.lessonsByTopic).flat().every(x=>
  x.grade===year.id&&x.track===year.track&&x.course===year.course&&x.sourceLanguage==='nl'&&
  x.sourceStatus==='dutch-original-general-curriculum'&&x.curriculumCompletion==='general-learning-goals'));
}
const nlUniversityPacks=mathPacks.filter(p=>p.stage==='advanced');
assert.deepEqual(nlUniversityPacks.map(p=>p.grade), ['univ-1','univ-2','univ-3','univ-4']);
assert.ok(mathPacks.every(p => p.status === 'general-learning'), 'Thematic NL examples stay explicitly advisory');
for(const [index,pack] of nlUniversityPacks.entries()){
 const year=String(index+1);
 assert.ok(Object.values(pack.lessonsByTopic).flat().length===21);
 assert.ok(Object.values(pack.lessonsByTopic).flat().every(x=>x.grade===`univ-${year}`&&x.track==='WO'&&x.curriculumCompletion==='partial-source-review'&&x.sourceStatus===(index<3?'study-plan-reference-not-validated':'general-learning')));
 if(index<3){
  assert.equal(pack.source,NETHERLANDS_MATH_SOURCES_2027.universityWO);
  assert.ok(pack.textbooks.some(x=>x.url===NETHERLANDS_MATH_SOURCES_2027.universityWO));
 }else{
  assert.equal(pack.source,null);
  assert.deepEqual(pack.textbooks,[],'Advisory phase must not masquerade as a sourced UU bachelor year');
 }
}

const nlAudit=auditEducationCurriculumCoverage().netherlands.subjects;
assert.deepEqual(nlAudit.map(x=>[x.subject,x.selections,x.emptySelections,x.packs,x.packLessons]),[
 ['mathematics',36,0,36,404],['physics',18,0,18,114],['chemistry',18,0,18,111],
 ['biology',18,0,18,130],['astronomy',18,0,18,96],['history',18,0,0,0],
 ['geography',18,0,0,0],['computing',18,0,0,0],['literature',18,0,0,0],
 ['foreign_languages',18,0,0,0],['exams',18,18,0,0]
]);
assert.ok(nlAudit.filter(x=>['history','geography','computing','literature','foreign_languages'].includes(x.subject))
 .every(x=>x.inventoryUnits>0),'Non-decoupled NL subject routes are inventories, not proof of pack coverage');
assert.deepEqual(nlAudit.find(x=>x.subject==='mathematics').packedGrades.filter(x=>x.startsWith('VMBO4-')),
 ['VMBO4-BB','VMBO4-KB','VMBO4-GLTL']);

console.log('PASS Netherlands Education pathway and per-subject inventory: groups 1–8, distinct VMBO4 plus VWO years, UU WO mathematics bachelor years 1–3 plus one advisory phase, 11 subjects audited.');
