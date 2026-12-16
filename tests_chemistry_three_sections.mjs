import assert from 'node:assert/strict';
import vm from 'node:vm';
import frontend from './index.js';
import {CHEMISTRY_DETAILED_LESSONS} from './chemistry_detailed_lessons.mjs';
import {CHEMISTRY_LESSONS} from './chemistry_curriculum.mjs';
import {THEORY_ENTRIES} from './education_theory.mjs';

const originals=CHEMISTRY_LESSONS.filter(x=>x.topic==='fundamentals');
assert.equal(originals.length,14,'foundation chapter still has fourteen lessons');
assert.equal(Object.keys(CHEMISTRY_DETAILED_LESSONS).length,14,'all fourteen foundation lessons are covered');
for(const entry of originals){
 const text=CHEMISTRY_DETAILED_LESSONS[entry.id];
 assert.ok(typeof text==='string'&&text.length>=900,entry.title+' must be substantive');
 assert.ok(/DEFINIȚIE|SCOP/.test(text),entry.title+' must begin with educational context');
 assert.ok(/EXEMPL/.test(text),entry.title+' includes a real example');
 assert.ok(/VERIFICĂ-TE/.test(text),entry.title+' includes independent learning checks');
 assert.doesNotMatch(text,/\*\*|^#{1,4} /m,entry.title+' cannot expose raw Markdown');
}
const html=await(await frontend.fetch(new Request('https://chemistry-three-screen.test/'))).text();
const script=html.match(/<script>([\s\S]*?)<\/script>/)?.[1]||'';
assert.ok(script,'main script must be embedded');
new vm.Script(script);
// Regression: the chapter badge must describe precisely the same accessible
// lesson cards that the high-school reader renders, not a wider catalogue.
const begin=script.indexOf('function scienceChemistryUpperLessonEntries(');
const end=script.indexOf('function educationScienceTheoryReader(',begin);
assert.ok(begin>0&&end>begin,'High-school Chemistry shares one lesson inventory');
const selectLessons=vm.runInNewContext(
 script.slice(begin,end)+';scienceChemistryUpperLessonEntries',
 {EDUCATION_THEORY_DATA:THEORY_ENTRIES}
);
assert.equal(selectLessons('fundamentals').length,14,
 'The 14 advertised Matter & laboratory lessons must all be accessible');
for(const topic of new Set(CHEMISTRY_LESSONS.filter(x=>x.level!=='advanced').map(x=>x.topic))){
 const expected=THEORY_ENTRIES.filter(item=>item.subject==='chemistry'&&
  item.topic===topic&&!item.specialty&&
  ['beginner','intermediate','medium'].includes(item.level)&&
  item.title&&item.statement);
 const actual=selectLessons(topic);
 assert.deepEqual([...actual].map(x=>x.id),expected.map(x=>x.id),
  'No Chemistry lesson may disappear after selecting chapter '+topic);
}
assert.ok(script.includes('scienceChemistryUpperLessonEntries(item.id).length'),
 'The chapter lesson badge uses the exact reader inventory');
assert.ok(script.includes('scienceChemistryUpperLessonEntries(chapter?.id)'),
 'The reader uses the exact chapter badge inventory');
for(const stage of ['chemistry-menu','chemistry-lessons','chemistry-lab']){
 assert.ok(script.includes("'"+stage+"'"),stage+' is a real stage');
}
assert.ok(script.includes('function scienceOpenChemistrySection(stage)'));
assert.ok(script.includes('CHEMISTRY_DETAIL_DATA[item.id]'),'opening a lesson uses full offline text');
assert.ok(script.includes("educationOpenPagedLesson(state.language==='ro'?item.title:chapterName+' · '+(index+1),material);"),'the existing paginated reader is reused with a readable English chapter title');
assert.ok(script.includes("if(false&&availableTopics.length>1)"),
 'exercise view does not duplicate the chapter list');
assert.ok(script.includes("if(false&&topic)"),
 'exercise view does not duplicate lessons');
assert.ok(script.includes("scienceJourney.directLessonFromTopics=stage==='topics'&&scienceShouldOpenLessonsDirectly()"),
 'Year-specific Netherlands Science routes remember the direct lesson path');
assert.ok(script.includes("scienceJourneyShowChoices(scienceJourney.directLessonFromTopics?'chemistry-lessons':'chemistry-menu')"),
 'Netherlands selects open authored lessons directly while other routes retain the activity menu');
const directStart=script.indexOf('function scienceShouldOpenLessonsDirectly(){');
const directEnd=script.indexOf('function scienceCountryStudyNote(',directStart);
assert.ok(directStart>=0&&directEnd>directStart,'country-specific direct lesson rule remains extractable');
const directContext={educationCountrySelection:{code:'NL'},scienceJourney:{subject:'physics',schoolStage:'primary'}};
const shouldOpen=vm.runInNewContext(script.slice(directStart,directEnd)+';scienceShouldOpenLessonsDirectly',directContext);
for(const subject of ['physics','chemistry','biology'])for(const schoolStage of ['primary','lower','upper']){
 directContext.scienceJourney.subject=subject;directContext.scienceJourney.schoolStage=schoolStage;
 assert.equal(shouldOpen(),true,'Netherlands '+subject+' '+schoolStage+' opens its native annual lessons');
}
directContext.educationCountrySelection.code='RO';assert.equal(shouldOpen(),false,
 'Romanian Science routes keep the existing activity menu');
assert.ok(html.includes('.science-compact-panel .chemistry-section-list{'),
 'lessons scroll with clearance above persistent navigation');
assert.ok(html.includes('.science-compact-actions>.science-primary-solve{'),
 'solve control uses burgundy, not bright red');
console.log('PASS Chemistry: three independent screens, 14 detailed paginated lessons, compact editor and stable navigation');
