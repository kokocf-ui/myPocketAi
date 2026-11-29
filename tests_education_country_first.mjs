import assert from 'node:assert/strict';
import './tests_education_all_country_subject_matrix.mjs';
import vm from 'node:vm';
import app from './index.js';
import {EDUCATION_SCHOOL_YEARS,HG_SCHOOL_PLANS,HG_SCHOOL_GENERAL,educationYears,hgSchoolChapters} from './education_school_paths.mjs';
import {EDUCATION_COUNTRY_UI_SCRIPT} from './education_country_ui.mjs';
import {PRACTICAL_UI_SCRIPT} from './practical_ui.mjs';
import {scienceGradeTopicPlan} from './science_grade_progression.mjs';
import {PHYSICS_TOPICS} from './physics_curriculum.mjs';
import {CHEMISTRY_TOPICS} from './chemistry_curriculum.mjs';
import {BIOLOGY_TOPICS} from './biology_curriculum.mjs';
import {ASTRONOMY_TOPICS} from './astronomy_curriculum.mjs';
assert.ok(EDUCATION_SCHOOL_YEARS.RO.beginner.some(x=>x.id==='4'));
assert.ok(EDUCATION_SCHOOL_YEARS.RO.lower.some(x=>x.id==='8'));
assert.deepEqual(EDUCATION_SCHOOL_YEARS.RO.medium.map(x=>x.id),['9','10','11','12']);
assert.ok(EDUCATION_SCHOOL_YEARS['GB-ENG'].beginner.some(x=>x.id==='Y1'));
assert.deepEqual(EDUCATION_SCHOOL_YEARS['GB-ENG'].lower.map(x=>x.id),['Y7','Y8','Y9']);
assert.deepEqual(EDUCATION_SCHOOL_YEARS['GB-ENG'].medium.map(x=>x.id),['Y10','Y11','Y12','Y13']);
assert.equal(educationYears('FR','beginner')[0].id,'general-beginner');
const ro4=hgSchoolChapters('RO','history','beginner','4');
const ro5=hgSchoolChapters('RO','history','medium','5');
const ro7=hgSchoolChapters('RO','history','medium','7');
const ro8=hgSchoolChapters('RO','history','medium','8');
assert.ok(ro4.chapters.length>=4&&ro5.chapters.length>=4&&ro7.chapters.length>=4&&ro8.chapters.length>=4);
assert.equal(ro5.status,'official-framework');
assert.equal(ro7.status,'official-framework');
assert.equal(ro8.status,'official-framework');
assert.equal(ro4.status,'general-learning');
const groups=[ro4,ro5,ro7,ro8].flatMap(x=>x.chapters);
assert.equal(new Set(groups.map(x=>x.id)).size,groups.length,'Each Romanian grade needs its own chapter IDs');
const en1=hgSchoolChapters('GB-ENG','history','beginner','Y1'),en8=hgSchoolChapters('GB-ENG','history','medium','Y8');
assert.equal(en1.status,'official-framework');assert.equal(en8.status,'official-framework');
assert.ok(en1.chapters.every(x=>!en8.chapters.some(y=>y.id===x.id)));
assert.equal(hgSchoolChapters('FR','history','medium','general-medium').status,'general-learning');
// Republica Moldova: per-grade national curriculum (MECC 2019/2020), V-XII.
const md5=hgSchoolChapters('MD','history','lower','5');
const md9=hgSchoolChapters('MD','history','lower','9');
const md12=hgSchoolChapters('MD','history','medium','12');
assert.equal(md5.status,'official-framework','MD history V follows the adopted MECC curriculum');
assert.equal(md9.status,'official-framework');
assert.equal(md12.status,'official-framework','MD history XII follows the liceal curriculum');
assert.ok(md5.chapters.length>=9&&md12.chapters.length>=9);
assert.ok(md5.chapters.every(x=>x.ro&&x.en));
assert.ok(md5.source.includes('mecc.gov.md')&&md12.source.includes('mecc.gov.md'));
assert.equal(hgSchoolChapters('MD','history','beginner','4').status,'general-learning',
 'MD primary school has no separate history discipline; honesty kept');
const mdg8=hgSchoolChapters('MD','geography','lower','8');
assert.equal(mdg8.status,'official-framework');
assert.ok(mdg8.chapters.some(x=>/Republicii Moldova|relieful/i.test(x.ro)),'MD geography VIII is the physical geography of the country');
const mdg12=hgSchoolChapters('MD','geography','medium','12');
assert.equal(mdg12.status,'official-framework');
assert.ok(mdg12.source.includes('geografie_liceu_ro.pdf'));
// France: per-grade programmes (BOEN n°31 du 30 juillet 2020 for collège,
// BO spécial n°8 du 25 juillet 2019 for lycée), CM1 to terminale.
const fr3e=hgSchoolChapters('FR','history','lower','3e');
const frTle=hgSchoolChapters('FR','history','medium','terminale');
assert.equal(fr3e.status,'official-framework','FR 3e follows the BOEN n°31 (2020) cycle-4 programme');
assert.equal(frTle.status,'official-framework','FR terminale follows the BO spécial n°8 (2019) lycée programme');
assert.ok(fr3e.chapters.some(x=>/guerres totales|Vichy|Résistance/i.test(x.ro)),'FR 3e history anchors on the verified programme themes');
assert.ok(fr3e.source.includes('eduscol.education.gouv.fr'));
assert.ok(frTle.source.includes('education.gouv.fr'));
const frCM1g=hgSchoolChapters('FR','geography','lower','CM1');
assert.equal(frCM1g.status,'official-framework');
assert.ok(frCM1g.chapters.some(x=>/locurilor|de viață/i.test(x.ro)),'FR CM1 geography starts from the place of life');
const fr2nde=hgSchoolChapters('FR','history','lower','2nde');
assert.equal(fr2nde.status,'official-framework');
assert.ok(fr2nde.chapters.some(x=>/popularea Pământului/i.test(x.ro)),'FR 2nde history anchors on the peuplement theme');
assert.ok(hgSchoolChapters('FR','history','beginner','CP').status==='general-learning',
 'FR CP has no separate history discipline (questionner le monde) - honesty kept');
// Italy: first cycle per Indicazioni nazionali D.M. 221/2025 (G.U. 27.01.2026),
// licei per D.M. 211/2010 profilo unico (in force 2026/27).
const itP3=hgSchoolChapters('IT','history','lower','P3');
assert.equal(itP3.status,'official-framework','IT class III history follows the IN (D.M. 221/2025) objectives');
assert.ok(itP3.chapters.some(x=>/Profunditatea timpului|Omul pe Pământ|Vicinului Orient/i.test(x.ro)),
 'IT P3 anchors on deep time, first humans and Mediterranean civilizations');
assert.ok(itP3.source.includes('normattiva.it'),'IT first cycle cites the D.M. 221/2025 normattiva text');
const itP4=hgSchoolChapters('IT','history','lower','P4');
assert.ok(itP4.chapters.some(x=>/Giustiniano/i.test(x.ro)),'IT P4 keeps the D.M. 221/2025 Justinian codification item');
const itM1=hgSchoolChapters('IT','history','lower','M1');
assert.equal(itM1.status,'official-framework','IT secondaria I follows the IN 2025 triennium objectives');
const itS5=hgSchoolChapters('IT','history','medium','S5');
assert.ok(itS5.source.includes('licei2010'),'IT liceo quinto anno cites D.M. 211/2010');
assert.ok(itS5.chapters.some(x=>/Războiului Rece|Shoah/i.test(x.ro)),'IT S5 keeps the official contemporary-age nuclei');
const itS1g=hgSchoolChapters('IT','geography','medium','S1');
assert.equal(itS1g.status,'official-framework','IT liceo primo biennio geography follows D.M. 211/2010');
assert.ok(itS1g.chapters.some(x=>/Globalizarea|Peisajul|Urbanizarea/i.test(x.ro)),'IT S1-S2 geography keeps the official biennio themes');
assert.equal(hgSchoolChapters('IT','geography','medium','S3').status,'general-learning',
 'Geography is not a liceo triennio discipline - S3-S5 stay honest general-learning');
assert.equal(hgSchoolChapters('IT','history','lower','P1').status==='general-learning',true,
 'Storia as a subject starts in class III per IN 2025 - P1-P2 stay honest');
import {examByGrade} from './exam_curriculum_europe.mjs';
import {educationCountrySchoolYears} from './education_all_country_subject_matrix.mjs';
assert.ok(examByGrade('IT','M3').some(x=>x.id==='esame-primo'),'IT exam keys use real school-year ids: M3');
assert.ok(examByGrade('IT','S5').some(x=>x.id==='maturita'),'IT exam keys use real school-year ids: S5');
assert.equal(examByGrade('IT','P5').length,0,'No invented exam for P5');
// Exam preparation parity for IT: the esame-primo Italian subject gets the
// authored M3 pack (original Italian content, Indicazioni nazionali 221/2025).
import {EXAM_LESSON_PRACTICE_SCRIPT} from './exam_lesson_practice.mjs';
import {readFileSync} from 'node:fs';
assert.ok(EXAM_LESSON_PRACTICE_SCRIPT.includes('async function italyPractice'),'IT written practice serializer present');
assert.match(EXAM_LESSON_PRACTICE_SCRIPT,/j\.country==='IT'&&j\.exam==='esame-primo'&&subject==='literature'/,'IT esame-primo routes to the authored M3 practice');
assert.match(EXAM_LESSON_PRACTICE_SCRIPT,/j\.subject==='romanian'\|\|j\.subject==='italian'\)\?'literature'/,'Italian exam subject maps to the literature practice lane');
const itPackEntry=JSON.parse(readFileSync('./public/education/literature/authored/catalog.json','utf8')).years.find(y=>y.country==='IT'&&y.grade==='M3');
assert.ok(itPackEntry&&itPackEntry.stage==='lower'&&itPackEntry.languages.some(l=>l.lang==='it'),'IT M3 authored pack is listed for the Italian language');
const itPack=JSON.parse(readFileSync('./public/education/literature/authored/IT/it-m3.json','utf8'));
assert.equal(Object.keys(itPack.chapters).length,10,'IT M3 pack covers the ten esame-primo sections');
assert.ok(Object.values(itPack.chapters).every(r=>r.it&&r.it.exercises.length===5&&r.it.test.length===5&&r.it.answers.length===5),'IT M3 pack has the full tutor format');
assert.ok(itPack.source.includes('normattiva.it'),'IT M3 pack cites the Indicazioni nazionali source');
// University (Bologna first cycle) year ladders for the finished countries:
// universities own annual plans, so the mark stays official-framework only as a
// cycle/field reference, with the source citing the national authority.
const roUni=hgSchoolChapters('RO','history','advanced','universitate-anul-1');
assert.equal(roUni.status,'official-framework','RO university year 1 resolves against the ARACIS/Bologna cycle');
assert.ok(roUni.source.includes('aracis.ro'),'RO university cites ARACIS');
assert.ok(roUni.chapters.some(x=>/Istoriografie/i.test(x.ro)),'RO university year 1 opens with historiography and method');
const itUni=hgSchoolChapters('IT','geography','advanced','higher-education-year-3');
assert.ok(itUni.source.includes('mur.gov.it'),'IT university cites MUR (D.M. 270/2004 classes)');
assert.ok(itUni.chapters.some(x=>/Pianificazione/i.test(x.ro)),'IT university geography year 3 keeps territorial planning');
const gbUni=hgSchoolChapters('GB-ENG','history','advanced','university-year-3');
assert.ok(gbUni.source.includes('qaa.ac.uk'),'GB-ENG university cites the QAA subject benchmark statements');
assert.ok(gbUni.chapters.some(x=>/Dissertation/i.test(x.ro)),'GB-ENG university year 3 keeps the dissertation');
const frUni=hgSchoolChapters('FR','geography','advanced','higher-education-year-2');
assert.ok(frUni.source.includes('enseignementsup-recherche.gouv.fr'),'FR university cites the higher-education ministry');
const mdUni=hgSchoolChapters('MD','history','advanced','higher-education-year-2');
assert.ok(mdUni.source.includes('mecc.gov.md'),'MD university cites MECC');
for(const ucode of ['RO','GB-ENG','MD','FR','IT']){
 const uniYears=educationCountrySchoolYears(ucode,'advanced').years;
 assert.equal(uniYears.length,3,ucode+' exposes a three-year Bologna university ladder');
 assert.ok(hgSchoolChapters(ucode,'geography','advanced',uniYears[2].id).status==='official-framework',
  ucode+' university year 3 geography resolves with its university source');
}
for(const [country,subjects] of Object.entries(HG_SCHOOL_PLANS))for(const [subject,grades] of Object.entries(subjects))for(const [grade,chapters] of Object.entries(grades)){
 assert.ok(chapters.length>=1,country+'/'+subject+'/'+grade+': no chapters');
 assert.ok(chapters.every(x=>x.length>=4&&x[3].length>45),country+'/'+subject+'/'+grade+': missing detail');
}
assert.ok(HG_SCHOOL_GENERAL.history.medium.length>=1);
assert.match(EDUCATION_COUNTRY_UI_SCRIPT,/function educationCountryGate\(moduleKey,proceed\)/);
assert.match(EDUCATION_COUNTRY_UI_SCRIPT,/if\(moduleKey==='languages'\)\{proceed\(\);return\}/);
assert.match(EDUCATION_COUNTRY_UI_SCRIPT,/function eduCountryApply\(moduleKey,code\)/);
assert.match(EDUCATION_COUNTRY_UI_SCRIPT,/function educationGradeGate\(moduleKey,level,proceed,back\)/);

// A level label must not silently expose unrelated grades from the shared catalogue.
const start=EDUCATION_COUNTRY_UI_SCRIPT.indexOf('function eduYearOptions(');
const end=EDUCATION_COUNTRY_UI_SCRIPT.indexOf('function educationGradeGate(',start);
assert.ok(start>=0&&end>start,'School-year routing must be available for isolated testing');
const mathsYears={};
for(const country of ['RO','GB-ENG'])for(const stage of ['beginner','lower','medium','advanced'])
 mathsYears[country+'|'+stage]=EDUCATION_SCHOOL_YEARS[country][stage];
const yearsFunction=new Function('EDUCATION_SCHOOL_YEARS_DATA','EDU_MATH_COUNTRY_YEARS',
 'let scienceJourney={subject:"physics"};\n'+EDUCATION_COUNTRY_UI_SCRIPT.slice(start,end)+'\nreturn eduYearOptions;')(EDUCATION_SCHOOL_YEARS,mathsYears);
assert.deepEqual(yearsFunction('RO','intermediate','math').map(x=>x.id),['9','10','11','12'],
 'Romanian Maths intermediate must contain only high-school classes');
assert.deepEqual(yearsFunction('RO','beginner','math').map(x=>x.id),['1','2','3','4'],'Primary selection excludes lower-secondary classes');
assert.deepEqual(yearsFunction('RO','primary','math').map(x=>x.id),['1','2','3','4'],'Primary maths ends at class IV');
assert.ok(EDUCATION_COUNTRY_UI_SCRIPT.includes("!arithmeticGradesOnly&&search.value.trim().length<=40"),'Arithmetic must not accept manually typed higher grades');
assert.deepEqual(yearsFunction('RO','lower','math').map(x=>x.id),['5','6','7','8'],'Lower-secondary maths begins at class V');
assert.deepEqual(yearsFunction('GB-ENG','primary','math').map(x=>x.id),['Y1','Y2','Y3','Y4','Y5','Y6']);
assert.deepEqual(yearsFunction('GB-ENG','lower','math').map(x=>x.id),['Y7','Y8','Y9']);
assert.deepEqual(yearsFunction('GB-ENG','intermediate','math').map(x=>x.id),['Y10','Y11','Y12','Y13']);
assert.deepEqual(yearsFunction('RO','lower','history').map(x=>x.id),['5','6','7','8']);
assert.deepEqual(yearsFunction('RO','medium','computing').map(x=>x.id),['9','10','11','12']);

assert.match(EDUCATION_COUNTRY_UI_SCRIPT,/input\.addEventListener\('focus',\(\)=>\{input\.select\(\)\}\)/);
assert.match(EDUCATION_COUNTRY_UI_SCRIPT,/\.slice\(0,4\)/,'Only four visible country suggestions');
assert.match(EDUCATION_COUNTRY_UI_SCRIPT,/fetch\(url\.toString/,'Location-based suggestion');
assert.match(EDUCATION_COUNTRY_UI_SCRIPT,/touched\|\|automaticChosen\|\|educationCountrySelection\.requestId/,'Manual edits and first country suggestion win over late GPS');
assert.match(EDUCATION_COUNTRY_UI_SCRIPT,/pocket-edu-country-confirmed-v1/);
assert.doesNotMatch(PRACTICAL_UI_SCRIPT,/result\.cloneNode\(true\)/,'No duplicate visible quiz report');
assert.match(PRACTICAL_UI_SCRIPT,/practical-result/);
const response=await app.fetch(new Request('https://education-country-regression.test/'));
assert.equal(response.status,200);const html=await response.text(),boot=html.match(/<script>([\s\S]*?)<\/script>/)?.[1];
assert.ok(boot);new vm.Script(boot);
for(const token of [
"function openLearningSubject(key){",
"return educationCountryGate(key,()=>openLearningSubjectAfterCountry(key))",
"if(key==='languages')return openLearningSubjectAfterCountry(key)",
"hgOpen('subjects');return;",
"if(key==='literature'){","litJourney.country=incoming",
"if(key==='exams'){examOpen('grades');return}",
"if(key==='practical'){practicalOpen('courses');return}",
"const HG_SCHOOL_PLANS_DATA=","const EDUCATION_SCHOOL_YEARS_DATA=",
"function scienceTopicAllowedGrade(topic)","function educationMathAllowed(topic)",
"function educationGradeGate(moduleKey,level,proceed,back)"
])assert.ok(boot.includes(token),'Missing new flow: '+token);
assert.ok(!boot.includes("if(key==='history'){hgRestore();hgOpen('subjects');return}"));
assert.ok(!boot.includes("if(key==='practical'){practicalJourney.country=state.language"));
assert.ok(!boot.includes("if(key==='exams'){examOpen('countries');return}"));
for(const route of ["educationGradeGate('math',entry.id","function scienceYearGroups()","scienceJourneyShowChoices('years')","function hgYearGroups()", "hgOpen('years')","educationGradeGate('computing',c.id","educationGradeGate('history',opt.id"])assert.ok(boot.includes(route),route);

// Science fallback cannot expose university and high-school-only subjects at beginner level.
const beginScience=boot.indexOf('function scienceTopicAllowedGrade(topic)');
const endScience=boot.indexOf('function scienceTopicChoices()',beginScience);
assert.ok(beginScience>=0&&endScience>beginScience,'Science grade router in web app');
const scienceFunction=boot.slice(beginScience,endScience);
const topics={physics:PHYSICS_TOPICS,chemistry:CHEMISTRY_TOPICS,
 biology:BIOLOGY_TOPICS,astronomy:ASTRONOMY_TOPICS};
const years=(country,level)=>{
 if(level==='intermediate')return country==='GB-ENG'
  ?['Y10','Y11','Y12','Y13'].map(id=>({id}))
  :country==='RO'?['9','10','11','12'].map(id=>({id}))
  :[{id:'general-medium'}];
 if(level==='primary')return country==='RO'
  ?['1','2','3','4'].map(id=>({id})): [{id:'general-primary'}];
 return country==='RO'?['5','6','7','8'].map(id=>({id})):
  country==='GB-ENG'?['Y7','Y8','Y9'].map(id=>({id})):
  [{id:'general-lower'}];
};
const probe=(country,level,grade,subject,topic,stage)=>
 new Function('educationCountrySelection','scienceJourney','topic',
 'eduYearOptions','SCIENCE_GRADE_TOPIC_PLAN',
 'PHYSICS_TOPIC_DATA','CHEMISTRY_TOPIC_DATA','BIOLOGY_TOPIC_DATA','ASTRONOMY_TOPIC_DATA',
 scienceFunction+';return scienceTopicAllowedGrade(topic);')(
 {code:country},{level,grade,subject,schoolStage:stage|| (level==='intermediate'?'upper':'lower')},
 topic,years,scienceGradeTopicPlan,PHYSICS_TOPICS,CHEMISTRY_TOPICS,BIOLOGY_TOPICS,ASTRONOMY_TOPICS);
assert.equal(probe('FR','beginner','general-lower','physics',{id:'modern',minLevel:'intermediate'}),false);
assert.equal(probe('FR','beginner','general-lower','astronomy',{id:'cosmology',minLevel:'intermediate'}),false);
assert.equal(probe('FR','intermediate','general-medium','chemistry',{id:'organic',minLevel:'intermediate'}),false,
 'Early upper-secondary science must not dump all intermediate topics at once');
assert.equal(probe('GB-ENG','intermediate','Y12','chemistry',{id:'organic',minLevel:'intermediate'}),true,
 'Later upper-secondary chemistry introduces organic concepts');
assert.equal(probe('RO','beginner','8','physics',{id:'electric',minLevel:'beginner'}),true,
 'Romanian grade VIII retains circuits and electricity in the age-appropriate track');
assert.equal(probe('RO','beginner','7','chemistry',{id:'organic',minLevel:'intermediate'}),false);
assert.equal(probe('RO','intermediate','9','physics',{id:'special-quantum',minLevel:'advanced'}),false);
console.log('PASS country-first Education: country field, location suggestion, school-year isolation and non-duplicated quiz report');
