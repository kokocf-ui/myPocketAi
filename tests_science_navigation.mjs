import assert from 'node:assert/strict';
import vm from 'node:vm';
import frontend from './index.js';
import {CHEMISTRY_TOPICS,CHEMISTRY_LEVELS} from './chemistry_curriculum.mjs';
import {CHEMISTRY_SPECIALIZATIONS,CHEMISTRY_SPECIALTY_TOPICS} from './chemistry_advanced.mjs';
import {BIOLOGY_TOPICS,BIOLOGY_SPECIALIZATIONS,BIOLOGY_SPECIALTY_TOPICS} from './biology_curriculum.mjs';
import {THEORY_ENTRIES} from './education_theory.mjs';
import {PHYSICS_TOPICS,PHYSICS_SPECIALIZATIONS} from './physics_curriculum.mjs';
import {physicsUniversityYears,physicsUniversityRoute,physicsUniversityRoutes} from './physics_university_europe.mjs';
import {ASTRONOMY_TOPICS,ASTRONOMY_SPECIALIZATIONS,ASTRONOMY_LESSONS} from './astronomy_curriculum.mjs';
import {astronomySchoolTopicLessons} from './astronomy_study_course.mjs';
import {astronomyUniversityYears,astronomyUniversityRoute,astronomyUniversityRoutes,astronomyUniversityCourseChoices} from './astronomy_university_courses.mjs';
import {scienceGradeTopicPlan} from './science_grade_progression.mjs';
import {astronomyNationalAlignment} from './astronomy_country_alignment.mjs';
import {scienceSchoolTopicLessons,scienceRoAnnualCoverage} from './science_ro_course_plan.mjs';

const html=await(await frontend.fetch(new Request('https://science-navigation-test.test/'))).text();
const script=html.match(/<script>([\s\S]*?)<\/script>/)?.[1];
assert.ok(script);
new vm.Script(script);
assert.match(script,/Promise\.all\(\[theoryLoad\(\),physicsPackLoad\(\)\]\)\.then\(\(\)=>scienceJourneyShowChoices\('subjects'\)/);
assert.match(script,/function scienceJourneyShowChoices\(stage\)/);
assert.match(script,/function scienceOpenWorkspace\(\)/);
assert.match(script,/function scienceVoiceHandleAndroid\(data\)/);
assert.match(script,/if\(scienceVoiceHandleAndroid\(data\)\)return/);
assert.match(script,/function sciencePhotoReview\(text\)/);
assert.match(script,/function scienceWorkspaceRun\(mode\)/);
assert.match(script,/chemistryCurriculumPreset=\{level:scienceJourney\.level,topic:scienceJourney\.topic\}/);
assert.match(script,/className='education-math-workspace science-education-workspace'/);
assert.match(script,/id='scienceEducationText'/);
assert.match(html,/#view-module\.learning-science #moduleChatHost\{[^}]*display:none!important/s,
 'generic empty chat is hidden in Sciences');
assert.match(html,/#view-module\.learning-science #scienceEducationText\{[^}]*min-height:125px!important/s);
assert.match(html,/grid-template-columns:minmax\(72px,.85fr\) minmax\(0,2fr\) minmax\(78px,.85fr\)/,
 'Mathematics Theory action is on the same row');
assert.match(html,/height:clamp\(125px,23dvh,235px\)!important;max-height:30dvh!important/,
 'long Mathematics prompt has expanded visible area');
const directStart=script.indexOf('function scienceShouldOpenLessonsDirectly(){');
const directEnd=script.indexOf('\nfunction scienceCountryStudyNote(',directStart);
assert.ok(directStart>=0&&directEnd>directStart,'Dutch direct-lesson predicate exists');
function directLessonsFor(country,subject,schoolStage){
 return vm.runInNewContext(script.slice(directStart,directEnd)+'\nscienceShouldOpenLessonsDirectly()',{
  educationCountrySelection:{code:country},scienceJourney:{subject,schoolStage}
 });
}
for(const subject of ['physics','chemistry','biology'])for(const schoolStage of ['primary','lower','upper'])
 assert.equal(directLessonsFor('NL',subject,schoolStage),true,
  'Dutch school '+subject+' '+schoolStage+' chapters open their native study lesson lists directly');
assert.equal(directLessonsFor('NL','astronomy','lower'),false,
 'integrated Dutch Astronomy keeps its regular study navigation');
assert.equal(directLessonsFor('NL','physics','advanced'),false,
 'direct school lessons do not leak into university routes');
assert.equal(directLessonsFor('GB-ENG','physics','lower'),false,
 'direct lesson navigation remains scoped to Dutch study paths');
assert.match(script,/scienceJourney\.directLessonFromTopics=stage==='topics'&&scienceShouldOpenLessonsDirectly\(\)/,
 'chapter selection records the Dutch direct-lesson path');
assert.match(script,/scienceJourneyShowChoices\(scienceJourney\.directLessonFromTopics\?'chemistry-lessons':'chemistry-menu'\)/,
 'Dutch Physics/Chemistry/Biology chapters bypass the extra activity chooser');
assert.match(script,/if\(scienceJourney\.directLessonFromTopics\)\{scienceJourney\.directLessonFromTopics=false;scienceJourney\.stage='topics'\}/,
 'Back from direct lessons returns to the selected chapter list');
assert.match(script,/more\.onclick=\(\)=>\{scienceJourney\.directLessonFromTopics=false;scienceJourneyShowChoices\('chemistry-menu'\)\}/,
 'direct lessons retain an explicit route to other activities');

const start=script.indexOf('const SCIENCE_SUBJECTS=');
const end=script.indexOf('const MATH_LEVELS=[',start);
assert.ok(start>0&&end>start);
class FakeEl{
 constructor(tag){this.tag=tag;this.textContent='';this.children=[];this.style={};this.className='';this.onclick=null;
  this.classList={add:()=>{},remove:()=>{},contains:()=>false,toggle:()=>{}};}
 append(...elements){this.children.push(...elements)}
 replaceChildren(...elements){this.children=[...elements]}
 setAttribute(){}
}
const classes=new Set(['active','learning-choose']);
const root={classList:{
 add:(...args)=>args.forEach(x=>classes.add(x)),
 remove:(...args)=>args.forEach(x=>classes.delete(x)),
 toggle:(key,on)=>on?classes.add(key):classes.delete(key),
 contains:key=>classes.has(key)
}};
const host=new FakeEl('div'),title=new FakeEl('h2'),lead=new FakeEl('div');
const elements={'view-module':root,moduleContent:host,moduleTitle:title,moduleLead:lead};
let workspaces=0,home=0;
const sandbox={
 document:{createElement:tag=>new FakeEl(tag),querySelector:()=>null},
 window:{addEventListener:()=>{},visualViewport:null,innerHeight:900},
 requestAnimationFrame:()=>0,
 CHEMISTRY_TOPIC_DATA:[...CHEMISTRY_TOPICS,...CHEMISTRY_SPECIALTY_TOPICS],CHEMISTRY_LEVEL_DATA:CHEMISTRY_LEVELS,
 CHEMISTRY_SPECIALTY_DATA:CHEMISTRY_SPECIALIZATIONS,
 PHYSICS_TOPIC_DATA:PHYSICS_TOPICS,PHYSICS_SPECIALTY_DATA:PHYSICS_SPECIALIZATIONS,
 physicsUniversityYears,physicsUniversityRoute,physicsUniversityRoutes,
 ASTRONOMY_TOPIC_DATA:ASTRONOMY_TOPICS,ASTRONOMY_SPECIALTY_DATA:ASTRONOMY_SPECIALIZATIONS,
 ASTRONOMY_LESSON_DATA:ASTRONOMY_LESSONS,astronomySchoolTopicLessons,
 astronomyUniversityYears,astronomyUniversityRoute,astronomyUniversityRoutes,astronomyUniversityCourseChoices,
 BIOLOGY_TOPIC_DATA:[...BIOLOGY_TOPICS,...BIOLOGY_SPECIALTY_TOPICS],BIOLOGY_SPECIALTY_DATA:BIOLOGY_SPECIALIZATIONS,
 EDUCATION_THEORY_DATA:THEORY_ENTRIES,
 SCIENCE_GRADE_TOPIC_PLAN:scienceGradeTopicPlan,
 astronomyNationalAlignment,
 state:{language:'ro'},
 scienceSchoolTopicLessons,scienceRoAnnualCoverage,
 LEARNING_SUBJECTS:[['science','⚛️','Științe','Sciences']],
  learningLabel:(ro,en)=>ro,
  learningLabelNative:(ro,en)=>ro,
  eduAttachPrintAction:()=>{},
 educationCountrySelection:{code:'GB-ENG',label:'Anglia'},
 eduYearOptions:(country,level,moduleKey)=>(
  ['lower','beginner'].includes(level)?[{id:'Y7',ro:'Year 7',en:'Year 7'},{id:'Y8',ro:'Year 8',en:'Year 8'}]:
  level==='intermediate'?[{id:'Y10',ro:'Year 10',en:'Year 10'},{id:'Y11',ro:'Year 11',en:'Year 11'},{id:'Y12',ro:'Year 12',en:'Year 12'},{id:'Y13',ro:'Year 13',en:'Year 13'}]:
  [{id:'university',ro:'Universitate',en:'University'}]),
 $:key=>elements[key]||null,
 pocketNativeVoiceAvailable:()=>false,
 scienceOpenWorkspace:()=>{workspaces++},
 renderLearningSubjects:()=>{home++},
 Math
};
const chemistryLessonsBegin=script.indexOf('function scienceChemistryUpperLessonEntries(');
const chemistryLessonsEnd=script.indexOf('function educationScienceTheoryReader(',chemistryLessonsBegin);
assert.ok(chemistryLessonsBegin>0&&chemistryLessonsEnd>chemistryLessonsBegin,
 'Actual WebView must expose the shared high-school Chemistry lesson catalogue');
const chemistryBegin=script.indexOf('function scienceOpenChemistrySection(stage){');
const chemistryEnd=script.indexOf('function scienceOpenWorkspace(){',chemistryBegin);
assert.ok(chemistryBegin>0&&chemistryEnd>chemistryBegin,'Chemistry section renderer exists');
const api=vm.runInNewContext('let activeLearningSubject=null;'+
 script.slice(chemistryLessonsBegin,chemistryLessonsEnd)+
 script.slice(start,end)+
 script.slice(chemistryBegin,chemistryEnd)+
 // Navigation-only VM fixture: actual asynchronous asset loading is covered
 // separately in tests_science_shared_packs and real Chromium.
 '\nscienceStartSubject=()=>scienceJourneyShowChoices("years");'+
 '\n({open:scienceJourneyShowChoices,back:scienceBack,state:scienceJourney,subjects:SCIENCE_SUBJECTS})',sandbox);
api.open('subjects');
let rows=()=>host.children[1]?.children[2]?.children||[];
assert.equal(rows().length,4,'four science subject tiles appear first');
const yearBands=()=>rows();
const yearTiles=level=>yearBands().find(section=>section.children[0]?.textContent===
 ({beginner:'Gimnaziu / nivel de bază',intermediate:'Liceu / nivel mediu',advanced:'Universitate și specializări'}[level]))?.children[1]?.children||[];
assert.deepEqual([...api.subjects.map(s=>s.ro)],['Fizică','Chimie','Biologie','Astronomie']);
rows()[1].onclick();
assert.equal(api.state.subject,'chemistry');
assert.equal(api.state.stage,'years','subject selection directly opens its school-year choices');
assert.equal(yearBands().length,3,'standalone Chemistry has only lower secondary, upper secondary and university');
assert.equal(yearTiles('beginner').length,2);
yearTiles('intermediate')[0].onclick();
assert.equal(api.state.level,'intermediate');
assert.equal(api.state.grade,'Y10');
assert.equal(api.state.stage,'topics');
assert.ok(rows().some(x=>x.children[0].textContent==='Atomul și structura materiei'),
 'First upper-secondary Chemistry year starts with matter and atomic structure');
assert.ok(!rows().some(x=>x.children[0].textContent==='Chimie universitară avansată'),
 'no university chapter in intermediate level');
api.back();
assert.equal(api.state.stage,'years');
yearTiles('intermediate')[2].onclick();
assert.equal(api.state.grade,'Y12');
assert.equal(api.state.stage,'topics');
const chemistryOrganic=rows().find(x=>x.children[0].textContent==='Chimie organică');
assert.ok(chemistryOrganic,'Later upper-secondary years progress to organic chemistry');
chemistryOrganic.onclick();
assert.equal(api.state.topic,'organic');
assert.equal(api.state.stage,'chemistry-menu','Chemistry chapter opens its activity chooser');
assert.equal(rows().length,3,'Chemistry shows lessons, exercise and laboratory');
assert.equal(workspaces,0,'no unnecessary editor on chapter entry');
rows()[1].onclick();
assert.equal(api.state.stage,'workspace','exercise is loaded on demand');
assert.equal(workspaces,1,'only then mount the editor');
api.back();assert.equal(api.state.stage,'chemistry-menu');
api.back();assert.equal(api.state.stage,'topics');
api.back();assert.equal(api.state.stage,'years');
api.back();assert.equal(api.state.stage,'subjects');
api.back();assert.equal(home,1,'back from four-subject chooser returns to Education');
for(const [index,id] of [[0,'physics'],[2,'biology'],[3,'astronomy']]){
 api.open('subjects');
 rows()[index].onclick();
 assert.equal(api.state.subject,id);
 yearTiles('beginner')[0].onclick();
 assert.equal(api.state.stage,'topics');
 assert.ok(rows().length>=2,'real grade-specific chapter choices for '+id);
 rows()[0].onclick();
 assert.equal(api.state.stage,'chemistry-menu','all Sciences use a three-choice chapter menu');
 assert.equal(rows().length,3,'each Science chapter exposes three activities');
 api.back();api.back();api.back();
}
console.log('PASS Sciences: scoped chapters, Chemistry progressive layout, and staged Back');
