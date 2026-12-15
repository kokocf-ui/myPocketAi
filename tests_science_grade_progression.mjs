import assert from 'node:assert/strict';
import vm from 'node:vm';
import frontend from './index.js';
import {EDUCATION_EUROPE_COUNTRIES,educationCountrySchoolYears,
 educationSubjectSchoolPlan} from './education_all_country_subject_matrix.mjs';
import {PHYSICS_TOPICS} from './physics_curriculum.mjs';
import {CHEMISTRY_TOPICS} from './chemistry_curriculum.mjs';
import {BIOLOGY_TOPICS} from './biology_curriculum.mjs';
import {ASTRONOMY_TOPICS} from './astronomy_curriculum.mjs';
import {SCIENCE_PROGRESSION_SOURCES,SCIENCE_PRIMARY_DEPTH,scienceGradeTopicPlan,scienceGradeLessonFrame} from './science_grade_progression.mjs';
import {SCIENCE_LOWER_TOPIC_LESSONS,scienceLowerTopicContent} from './science_lower_secondary_lessons.mjs';
import {SCIENCE_GUIDES_EN} from './science_english_reference_guides.mjs';
import {SCIENCE_GUIDES,scienceExtendedTheory} from './science_extended_theory.mjs';
import {EDUCATION_COUNTRY_UI_SCRIPT} from './education_country_ui.mjs';
import {EDUCATION_SCHOOL_YEARS} from './education_school_paths.mjs';
import {worldwideSchoolYears} from './education_worldwide_paths.mjs';
import {SCIENCE_RO_LOWER_TOPICS,scienceSchoolTopicLessons,scienceRoAnnualCoverage} from './science_ro_course_plan.mjs';
import {physicsCountryGradePlan} from './physics_europe_frameworks.mjs';
import {chemistryCountryGradePlan} from './chemistry_country_alignment.mjs';
import {biologyCountryStageInfo} from './biology_country_alignment.mjs';
import {THEORY_ENTRIES} from './education_theory.mjs';

const tables={physics:PHYSICS_TOPICS,chemistry:CHEMISTRY_TOPICS,
 biology:BIOLOGY_TOPICS,astronomy:ASTRONOMY_TOPICS};
let checked=0,gradeVariations=0;
for(const country of EDUCATION_EUROPE_COUNTRIES){
 for(const [schoolStage,matrixStage] of [['primary','beginner'],['lower','lower'],['upper','medium']]){
  const years=educationCountrySchoolYears(country,matrixStage).years;
  assert.ok(years.length>0,country+' has no grade/fallback');
  for(const [subject,topics] of Object.entries(tables)){
   const signatures=new Set();
   for(const year of years){
    const plan=scienceGradeTopicPlan({country,subject,stage:schoolStage,grade:year.id,years,topics});
    const registry=educationSubjectSchoolPlan({
     country,subject,stage:matrixStage,grade:year.id
    });
    assert.equal(plan.status,'general-learning');
    const notOffered=subject==='physics'&&physicsCountryGradePlan({
     country,stage:schoolStage,grade:year.id,years
    }).status==='not-offered'||subject==='chemistry'&&chemistryCountryGradePlan({
     country,stage:schoolStage,grade:year.id,years
    }).status==='not-offered';
    assert.ok(plan.topics.length>0||notOffered,
     country+'/'+schoolStage+'/'+year.id+'/'+subject+' needs lessons unless standalone subject is not offered');
    if(notOffered)assert.equal(plan.topics.length,0,'Do not invent a standalone Physics or Chemistry class');
    if(country==='NL'&&['physics','chemistry','biology'].includes(subject)){
     assert.ok(plan.source.length>=1&&plan.source.every(url=>String(url).startsWith('https://')),
      'Dutch Science routes use their stage-specific SLO / Examenblad references rather than the generic European list');
     if(subject==='biology')assert.ok(plan.source.length>=2,
      'Dutch Biology includes stage-specific SLO or Examenblad evidence');
    }else assert.equal(plan.source.length,SCIENCE_PROGRESSION_SOURCES.length);
    assert.deepEqual(registry.units.map(x=>x.id),plan.topics.map(x=>x.id),
     'The 50-country registry and Android must follow one science path');
    assert.ok(plan.topics.every(x=>!x.specialty),'Do not show university modules to a pupil');
    if(country==='NL'&&['physics','chemistry','biology'].includes(subject)){
     signatures.add(plan.topics.map(x=>x.id).join('/'));checked++;
     continue; // NL has authored native-language packs with stage/track-specific disclosures.
    }
    if(schoolStage==='lower')for(const topic of plan.topics){
     const facts=scienceLowerTopicContent(subject,topic.id,'ro');
     const english=scienceLowerTopicContent(subject,topic.id,'en');
     assert.ok(facts&&english,
      country+'/'+year.id+'/'+subject+'/'+topic.id+' needs a complete lower-secondary lesson');
     assert.ok(facts.explanation.length>=260&&facts.workedExample.length>=35&&
      facts.exercise.length>=15&&facts.answer.length>=14&&
      facts.exercise!==facts.answer,
      'Not just a lesson title: '+country+'/'+year.id+'/'+subject+'/'+topic.id+' lengths '+[facts.explanation.length,facts.workedExample.length,facts.exercise.length,facts.answer.length].join('/'));
     assert.ok(english.explanation.length>=260&&english.workedExample.length>=35,
      'Shared source must remain substantive for translation');
     const p=years.findIndex(x=>x.id===year.id);
     const output=scienceGradeLessonFrame({subject,stage:'lower',grade:year.id,
      topic:topic.id,chapter:topic.ro,language:'ro',gradePosition:p});
     const translated=scienceGradeLessonFrame({subject,stage:'lower',grade:year.id,
      topic:topic.id,chapter:topic.en,language:'en',gradePosition:p});
     assert.ok(output.includes('Exemplu rezolvat')&&output.includes('Cum verifici'),
      'Reader must show full worked lesson and pupil feedback');
     assert.ok(output.includes(facts.workedExample)&&output.includes(facts.answer),
      'Reader must expose the selected lesson content, not generic boilerplate');
     assert.ok(translated.includes(english.workedExample)&&translated.includes(english.answer));
     assert.doesNotMatch(output,/programă obligatorie a țării|calificare oficială/);
     assert.deepEqual(english,facts,'No prewritten translated duplicate; shared reader owns translation');
     assert.equal(facts.sourceLanguage,'ro');
    }
    if(schoolStage==='upper')for(const topic of plan.topics){
     const enGuide=SCIENCE_GUIDES_EN[subject]?.[topic.id];
     assert.ok(enGuide&&enGuide.length===4,
      country+'/'+year.id+'/'+subject+'/'+topic.id+' needs a genuine English reference');
     assert.ok(enGuide.every(line=>typeof line==='string'&&line.length>=45),
      'English reference must contain meaningful explanation, example, misconception and check');
     const english=scienceExtendedTheory({subject,topic:topic.id},topic.en,null,'en');
     assert.ok(english.includes(enGuide[0])&&english.includes(enGuide[1])&&
      english.includes(enGuide[2])&&english.includes(enGuide[3]),
      'English upper secondary must be a complete chapter lesson');
     assert.ok(!english.includes(SCIENCE_GUIDES[subject]?.[topic.id]?.[0]||'\\u0000'),
      'English reference must not include Romanian scientific text');
     const englishFrame=scienceGradeLessonFrame({subject,stage:'upper',grade:year.id,
      topic:topic.id,chapter:topic.en,language:'en'});
     assert.ok(englishFrame.includes(enGuide[3]),'English enquiry must match its chapter');
     const output=scienceGradeLessonFrame({subject,stage:'upper',grade:year.id,
      topic:topic.id,chapter:topic.ro,language:'ro'});
     assert.ok(output.includes(topic.ro)&&output.includes('Investigație:'),
      'Upper-secondary learning must refer to the selected chapter and its question');
     assert.ok(output.length>180);
    }
    for(const topic of plan.topics){
     const limit=schoolStage==='upper'?1:0;
     const topicLevel={beginner:0,intermediate:1,advanced:2}[topic.minLevel]??0;
     assert.ok(topicLevel<=limit,'No higher-level lesson '+subject+'/'+topic.id);
     if(schoolStage==='primary'){
      const lesson= scienceGradeLessonFrame({subject,stage:'primary',grade:year.id,
       topic:topic.id,chapter:topic.ro,language:'ro'});
      const en= scienceGradeLessonFrame({subject,stage:'primary',grade:year.id,
       topic:topic.id,chapter:topic.en,language:'en'});
      assert.ok(lesson?.includes('Explicație:')&&lesson?.includes('Verificare:'),
       'Primary science needs a complete original lesson, not just a chapter title');
      assert.ok(en?.includes('Explore:')&&en?.includes('Review:'));
      assert.ok(lesson.includes('Explicație detaliată:')&&lesson.includes('Exemplu explicat:'),
       'An original primary lesson must have substantive content and an actual worked example');
      assert.ok(en.includes('Worked example:')&&en.includes('misconception:'),
       'English course must be complete, not a Romanian literal fallback');
      const depth=SCIENCE_PRIMARY_DEPTH[subject]?.[topic.id];
      assert.equal(depth?.ro?.length,3,'Every primary topic has theory, example and misconception in Romanian');
      assert.equal(depth?.en?.length,3,'Every primary topic has theory, example and misconception in English');
      const higher=scienceGradeLessonFrame({subject,stage:'primary',grade:year.id,
       topic:topic.id,chapter:topic.ro,language:'ro',gradePosition:3});
      assert.notEqual(
       higher.includes('Formulează o explicație bazată pe dovezi'),
       lesson.includes('Formulează o explicație bazată pe dovezi'),
       'Different primary years require different enquiry challenges');
      assert.ok(!en.includes('Parcurs generic')&&!en.includes('Lecție:'));
     }
    }
    signatures.add(plan.topics.map(x=>x.id).join('/'));
    checked++;
   }
   if(years.length>=3&&signatures.size>=2)gradeVariations++;
  }
 }
}
const first=EDUCATION_COUNTRY_UI_SCRIPT.indexOf('function eduYearOptions(');
const last=EDUCATION_COUNTRY_UI_SCRIPT.indexOf('function eduActiveSubjectCode(',first);
assert.ok(first>=0&&last>first);
const appYears=vm.runInNewContext(EDUCATION_COUNTRY_UI_SCRIPT.slice(first,last)+';eduYearOptions',{
 EDUCATION_SCHOOL_YEARS_DATA:EDUCATION_SCHOOL_YEARS,
 worldwideSchoolYears,
 scienceJourney:{subject:'physics'}
});
let frontendRoutes=0,advisoryStages=0;
for(const country of EDUCATION_EUROPE_COUNTRIES){
 for(const [stage,uiStage] of [['primary','primary'],['lower','lower'],['upper','intermediate']]){
  const yrs=appYears(country,uiStage,'science');
  assert.ok(yrs.length>0,country+'/'+stage+' has no visible Science school years');
  assert.equal(new Set(yrs.map(y=>String(y.id))).size,yrs.length,'Duplicate Science year '+country+'/'+stage);
  const isAdvisory=yrs.some(y=>String(y.id).startsWith('general-'));
  if(isAdvisory){
   advisoryStages++;
   assert.equal(yrs.length,4,'Unmapped school stage must still offer FOUR distinct original learning years');
   assert.ok(yrs.every(y=>String(y.id).startsWith('general-')),
    'Never mix unverifiable national grades with generic years');
  }
  for(const [subject,topics] of Object.entries(tables)){
   const distinct=new Set();
   for(const year of yrs){
    const plan=scienceGradeTopicPlan({country,stage,grade:year.id,subject,years:yrs,topics});
    assert.equal(plan.status,'general-learning','UI Science plan must resolve');
    const notTaught=subject==='physics'&&physicsCountryGradePlan({
     country,stage,grade:year.id,years:yrs
    }).status==='not-offered'||subject==='chemistry'&&chemistryCountryGradePlan({
     country,stage,grade:year.id,years:yrs
    }).status==='not-offered';
    assert.ok(plan.topics.length>=1||notTaught,
     country+'/'+stage+'/'+subject+'/'+year.id+' needs a real chapter or explicit not-offered status');
    distinct.add(plan.topics.map(x=>x.id).join('|'));
    frontendRoutes++;
   }
   if(isAdvisory)assert.ok(distinct.size>=2,
    country+'/'+stage+'/'+subject+' must progress between advisory school years');
  }
 }
}
assert.equal(EDUCATION_EUROPE_COUNTRIES.length,50);
assert.ok(frontendRoutes>=600);
assert.ok(checked>=600,'Audit every country and every stage even when national grades are unmapped');
assert.ok(gradeVariations>50,'Different grades must not share one unchanging list');
assert.equal(scienceGradeTopicPlan({country:'RO',subject:'biology',stage:'lower',
 grade:'unknown',years:[{id:'5'}],topics:BIOLOGY_TOPICS}).status,'invalid-selection');
assert.equal(scienceGradeLessonFrame({subject:'chemistry',stage:'lower',
 grade:'7',topic:'atomic',chapter:'Atomul',language:'ro'}).includes('Investigație:'),true);
const html=await(await frontend.fetch(new Request('https://sciences-grade-e2e.test/'))).text();
const script=html.match(/<script>([\s\S]*?)<\/script>/)?.[1];
assert.ok(script,'Frontend emitted');
new vm.Script(script);
for(const hook of ['SCIENCE_GRADE_TOPIC_PLAN','SCIENCE_GRADE_LESSON_FRAME',
 "schoolStage:'primary'", 'scienceJourney.schoolStage=group.schoolStage',
 'SCIENCE_PRIMARY_ENGLISH','scienceGradeTopicPlan'])
 assert.ok(html.includes(hook),'Missing Android science integration: '+hook);
// Exercise the actual WebView reader with a minimal DOM. One authored lower
// secondary lesson must remain accessible even when no legacy theory entries exist.

for(const [subject,gradeMap] of Object.entries(SCIENCE_RO_LOWER_TOPICS)){
 for(const grade of Object.keys(gradeMap)){
  const coverage=scienceRoAnnualCoverage({subject,grade,lessons:THEORY_ENTRIES});
  assert.ok(coverage.lessonCount>=32,
   'Romanian school year cannot contain a handful of disconnected lessons: '+
   subject+'/'+grade+' actual '+coverage.lessonCount);
  assert.ok(coverage.groups.every(g=>g.count>0),
   'A selectable chapter must have at least one real sublesson');
  for(const group of coverage.groups){
   const entries=scienceSchoolTopicLessons({
    country:'RO',subject,grade,topic:group.topic,lessons:THEORY_ENTRIES
   });
   assert.equal(new Set(entries.map(x=>x.id)).size,entries.length,
    subject+'/'+grade+'/'+group.topic+' must not duplicate lessons');
   assert.ok(entries.every(x=>x.statement&&x.title),
    'Every study card must have genuine topic-specific content');
  }
 }
}
const readerStart=script.indexOf('function educationScienceTheoryReader(');
const readerEnd=script.indexOf('function scienceOpenChemistrySection(',readerStart);
assert.ok(readerStart>0&&readerEnd>readerStart,'Science reader was not emitted');
const readerSource=script.slice(readerStart,readerEnd);
const opened=[];
const journey={schoolStage:'lower',grade:'7',gradePosition:0,topic:'atomic',subject:'chemistry'};
const runtimeState={language:'ro'};
function fakeElement(tag){return {tag,children:[],style:{},
 append(...children){this.children.push(...children)}};}
const readerContext={
 document:{createElement:fakeElement},
 scienceJourney:journey,state:runtimeState,sciencePendingAssessmentSpec:null,
 educationCountrySelection:{code:'RO',label:'România'},
 eduYearOptions:()=>[{id:'7'},{id:'8'}],
 EDUCATION_THEORY_DATA:[
  {id:'a1',subject:'chemistry',topic:'atomic',level:'beginner',title:'Atomul',statement:'Modelul atomului.'},
  {id:'a2',subject:'chemistry',topic:'atomic',level:'beginner',title:'Izotopi',statement:'Atomi cu neutroni diferiți.'}
 ],
 scienceTopicInfo:()=>({ro:'Structura atomului',en:'Atomic structure'}),
 learningLabel:(ro,en)=>runtimeState.language==='ro'?ro:en,
 scienceSchoolTopicLessons:({grade})=>[
  {id:'ro-'+grade+'-a',title:'Atomul',statement:'Modelul atomului.',source:'original'},
  {id:'ro-'+grade+'-b',title:'Izotopii',statement:'Același număr atomic.',source:'original'}
 ],
 scienceSchoolLessonMaterial:({grade,entry})=>'Material original '+entry.title+' '+grade,
 scienceSchoolLessonAssessment:({entry})=>({prompt:'Exercițiu '+entry.title,guide:entry.statement}),
 SCIENCE_GUIDES:{},SCIENCE_GUIDES_EN:{},
 scienceLowerTopicContent:()=>null,CHEMISTRY_DETAIL_DATA:{},
 educationOpenPagedLesson:(title,body)=>opened.push({title,body})
};
const reader=vm.runInNewContext(readerSource+';educationScienceTheoryReader',readerContext);
let rendered=reader('chemistry','atomic','beginner');
assert.equal(rendered.children.length,2,'One study list per chapter');
assert.ok(rendered.children[0].textContent.includes('(2)'),'Display the actual count of distinct sublessons');
assert.equal(rendered.children[1].children.length,2,'Two different sublesson buttons');
rendered.children[1].children[0].onclick();
rendered.children[1].children[1].onclick();
assert.equal(opened.length,2,'Each sublesson must open individually');
assert.notEqual(opened[0].body,opened[1].body,'No duplicated generic chapter');
assert.equal(opened[0].body,'Material original Atomul 7');
assert.equal(opened[1].body,'Material original Izotopii 7');
journey.grade='8';rendered=reader('chemistry','atomic','beginner');
rendered.children[1].children[0].onclick();
assert.equal(opened.at(-1).body,'Material original Atomul 8','Year change must invalidate prior material');
runtimeState.language='en';
rendered=reader('chemistry','atomic','beginner');
assert.match(rendered.children[1].children[0].textContent,/RO source/,
 'Non-Romanian original material must be labelled, never claimed as translated');
journey.schoolStage='upper';
readerContext.EDUCATION_THEORY_DATA=[
 {subject:'chemistry',topic:'atomic',level:'intermediate',title:'Structura'},
 {subject:'chemistry',topic:'atomic',level:'intermediate',title:'Model'}
];
readerContext.SCIENCE_GRADE_LESSON_FRAME=()=> 'Upper science guide';
readerContext.SCIENCE_THEORY_EXPAND=scienceExtendedTheory;
rendered=reader('chemistry','atomic','intermediate');
assert.equal(rendered.children.length,2,'Upper English chapter remains one authored reference');
rendered.children[1].onclick();
assert.ok(opened.at(-1).body.includes(SCIENCE_GUIDES_EN.chemistry.atomic[0]),
 'Upper secondary remains connected to its chapter reference');

// Sciences verification round 28.11.2026: Moldova and France sequences are now
// extracted from the official curricula, not invented progressions.
// Moldova physics VI-IX follows the MECC order 906/2019 curriculum units.
const mdYears=[{id:'6'},{id:'7'},{id:'8'},{id:'9'}];
const md6=physicsCountryGradePlan({country:'MD',stage:'lower',grade:'6',years:mdYears});
assert.ok(md6.topics.includes('measurement')&&md6.topics.includes('heat')&&md6.topics.includes('optics'),
 'MD 6 follows the verified unit list: Introducere/Măsurări/Mecanice/Termice/Electrice/Optice');
const md7=physicsCountryGradePlan({country:'MD',stage:'lower',grade:'7',years:mdYears});
assert.ok(md7.topics.includes('kinematics')&&md7.topics.includes('dynamics')&&md7.topics.includes('fluids'),
 'MD 7 follows Mişcarea/Interacţiuni/hidrostatică (Pascal, Arhimede)/energie mecanică');
const md9=physicsCountryGradePlan({country:'MD',stage:'lower',grade:'9',years:mdYears});
assert.ok(md9.topics.includes('optics')&&md9.topics.includes('electromagnetism'),
 'MD 9 follows Fenomene optice + Interacţiuni prin câmpuri (curriculum IX)');
// Moldova chemistry VII-IX follows the verified curriculum axes.
const mdCh7=chemistryCountryGradePlan({country:'MD',stage:'lower',grade:'7',years:mdYears});
assert.ok(mdCh7.source.includes('chimie_gimnaziu_ro.pdf'),'MD chemistry cites the MECC 906/2019 curriculum');
assert.ok(mdCh7.topics.includes('fundamentals'),'MD 7 axis: mediu-materie-substanţe-amestecuri-apă-aer');
const mdCh9=chemistryCountryGradePlan({country:'MD',stage:'lower',grade:'9',years:mdYears});
assert.ok(mdCh9.topics.includes('periodic'),'MD 9 axis: Legea Periodicităţii/Sistemul Periodic');
const mdBio=biologyCountryStageInfo({country:'MD',stage:'lower',grade:'8',years:mdYears});
assert.equal(mdBio.kind,'separate','MD Biology VI-IX is a separate discipline per the MECC curriculum');
assert.ok(mdBio.source.includes('biologie_gimnaziu_ro.pdf'),'MD biology cites the verified curriculum');
// France lycée: BO spécial n°8 du 25 juillet 2019 verified themes per year.
const frYears=[{id:'2nde'},{id:'1re'},{id:'terminale'}];
const frPh1=physicsCountryGradePlan({country:'FR',stage:'upper',grade:'1re',years:frYears});
assert.ok(frPh1.source.includes('1e_Physique-chimie'),'FR 1re physics cites the BO spécial n°8 programme');
assert.ok(frPh1.topics.includes('dynamics')&&frPh1.topics.includes('waves'),
 'FR 1re keeps the official themes Mouvement et interactions / Ondes et signaux');
assert.equal(frPh1.verifiedAnnual,false,'Theme framework is official; lesson order stays teacher-decided (honest mark)');
const frPhT=physicsCountryGradePlan({country:'FR',stage:'upper',grade:'terminale',years:frYears});
assert.ok(frPhT.topics.includes('electromagnetism')&&frPhT.topics.includes('thermodynamics'),
 'FR terminale keeps the official physique themes');
const frCh2=chemistryCountryGradePlan({country:'FR',stage:'upper',grade:'2nde',years:frYears});
assert.ok(frCh2.topics.includes('fundamentals')&&frCh2.topics.includes('bonding'),
 'FR 2nde chemistry keeps Constitution et transformations de la matière');
assert.ok(frCh2.note.includes('BO spécial n°8'),'FR upper chemistry notes the official BO source');
const frChT=chemistryCountryGradePlan({country:'FR',stage:'upper',grade:'terminale',years:frYears});
assert.ok(frChT.source.includes('spe249_annexe'),'FR terminale chemistry cites the BO annex');
// France collège PC stays honest: cycle programmes, order school-decided.
const frPh3=physicsCountryGradePlan({country:'FR',stage:'lower',grade:'3e',years:[{id:'5e'},{id:'4e'},{id:'3e'}]});
assert.equal(frPh3.status,'mixed-physics-chemistry','FR 3e physics-chimie remains the combined cycle-4 subject');
const frBio=biologyCountryStageInfo({country:'FR',stage:'lower',grade:'3e',years:[{id:'6e'},{id:'5e'},{id:'4e'},{id:'3e'}]});
assert.ok(frBio.note.includes('BOEN n°31'),'FR SVT note cites the cycle-4 programme');
assert.ok(frBio.note.includes('BO spécial n°8'),'FR SVT note cites the verified lycée themes');

console.log('PASS 50 European jurisdictions: '+checked+' science grade routes; '+
 gradeVariations+' grade-varied plans, '+frontendRoutes+' visible Android year routes, '+advisoryStages+' fallback school stages, school-stage lessons and frontend syntax');
