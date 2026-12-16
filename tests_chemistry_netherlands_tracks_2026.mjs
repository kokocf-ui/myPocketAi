import assert from 'node:assert/strict';
import vm from 'node:vm';
import app from './index.js';
import {EDUCATION_COUNTRY_UI_SCRIPT} from './education_country_ui.mjs';
import {EDUCATION_SCHOOL_YEARS} from './education_school_paths.mjs';
import {EDUCATION_TEACHING_YEARS_SCRIPT,educationSubjectYearVisible} from './education_teaching_years.mjs';
import {worldwideSchoolYears} from './education_worldwide_paths.mjs';
import {NETHERLANDS_SCHOOL_YEARS} from './education_netherlands_path.mjs';
import {CHEMISTRY_TOPICS} from './chemistry_curriculum.mjs';
import {chemistryCountryGradePlan} from './chemistry_country_alignment.mjs';
import {chemistryGradeTopicPlan} from './chemistry_school_years.mjs';
import {chemistrySchoolCourseDocuments} from './chemistry_school_depth.mjs';
import {chemistryUniversityYears} from './chemistry_university_europe.mjs';
import {
 NETHERLANDS_CHEMISTRY_SOURCES_2026,
 NETHERLANDS_CHEMISTRY_STAGE_GUIDANCE_2026,
 NETHERLANDS_CHEMISTRY_UPPER_TRACKS_2026,
 NETHERLANDS_CHEMISTRY_UPPER_TOPIC_SEQUENCES_2026,
 NETHERLANDS_CHEMISTRY_GENERAL_UPPER_TOPIC_SEQUENCE_2026
} from './chemistry_netherlands_tracks_2026.mjs';
import {scienceGradeTopicPlan} from './science_grade_progression.mjs';
import {PHYSICS_TOPICS} from './physics_curriculum.mjs';

assert.equal(educationSubjectYearVisible('NL','chemistry','V1'),false,
 'The registry does not claim an authored Dutch annual Chemistry textbook pack');
assert.deepEqual(NETHERLANDS_SCHOOL_YEARS.lower.map(x=>x.id),['V1','V2','V3']);
assert.deepEqual(NETHERLANDS_SCHOOL_YEARS.medium.map(x=>x.id),['V4','V5','V6']);
assert.equal(NETHERLANDS_CHEMISTRY_STAGE_GUIDANCE_2026.lower.scope,'slo-stage-goals-and-advisory-underbouw-map');
assert.equal(NETHERLANDS_CHEMISTRY_STAGE_GUIDANCE_2026.lower.sources[0].url,NETHERLANDS_CHEMISTRY_SOURCES_2026.lowerSecondaryGoals.url);
assert.equal(NETHERLANDS_CHEMISTRY_STAGE_GUIDANCE_2026.upper.sources[0].url,NETHERLANDS_CHEMISTRY_SOURCES_2026.secondaryExamPortal.url);
assert.ok(NETHERLANDS_CHEMISTRY_STAGE_GUIDANCE_2026.primary.noteRo.includes('nu le prezintă ca disciplină Chimie separată'));

const first=EDUCATION_COUNTRY_UI_SCRIPT.indexOf('function eduYearOptions(');
const last=EDUCATION_COUNTRY_UI_SCRIPT.indexOf('function educationGradeGate(',first);
assert.ok(first>=0&&last>first);
const picker={
 EDUCATION_SCHOOL_YEARS_DATA:EDUCATION_SCHOOL_YEARS,worldwideSchoolYears,
 EDU_CHEMISTRY_ABSENT_YEAR_KEYS:new Set(),EDU_PHYSICS_ABSENT_YEAR_KEYS:new Set(),
 EDU_UNMAPPED_STAGE_KEYS:new Set(),scienceJourney:{subject:'chemistry'}
};
vm.runInNewContext(EDUCATION_TEACHING_YEARS_SCRIPT+
 EDUCATION_COUNTRY_UI_SCRIPT.slice(first,last)+'\nthis.pick=eduYearOptions;',picker);
assert.deepEqual(Array.from(picker.pick('NL','lower','science'),x=>String(x.id)),['V1','V2','V3'],
 'Dutch Chemistry exposes actual lower-secondary year labels as an advisory stage map');
assert.deepEqual(Array.from(picker.pick('NL','intermediate','science'),x=>String(x.id)),['V4','V5','V6'],
 'Dutch upper years remain available for track-specific routing');
picker.scienceJourney.subject='biology';
assert.deepEqual(Array.from(picker.pick('NL','lower','science'),x=>String(x.id)),['V1','V2','V3'],
 'Netherlands Biology has its own explicitly advisory underbouw route');
assert.ok(Array.from(picker.pick('AT','lower','science'),x=>x.id).every(id=>
 educationSubjectYearVisible('AT','biology',id)),
 'The Netherlands Chemistry/Biology advisory routes do not bypass other countries’ taught-year filter');

const lowerYears=NETHERLANDS_SCHOOL_YEARS.lower;
for(const year of lowerYears){
 const plan=chemistryCountryGradePlan({country:'NL',stage:'lower',grade:year.id,years:lowerYears});
 assert.equal(plan.verifiedAnnual,false);
 assert.ok(plan.note.includes('SLO'));
 const mapped=chemistryGradeTopicPlan({country:'NL',stage:'lower',grade:year.id,
  years:lowerYears,topics:CHEMISTRY_TOPICS});
 assert.equal(mapped.status,'general-learning');
 assert.ok(mapped.topics.length>=2);
 assert.ok(mapped.topics.every(topic=>topic.nativeLang==='nl'),
  'The Netherlands lower-secondary map must use Dutch-labelled Science topics');
 assert.equal(new Set(mapped.topics.map(x=>x.id)).size,mapped.topics.length);
 const sheets=chemistrySchoolCourseDocuments({topic:mapped.topics[0].id,country:'NL',grade:year.id,
  stage:'lower',yearPosition:lowerYears.findIndex(x=>x.id===year.id),language:'en'});
 assert.equal(sheets.length,4);
 assert.ok(sheets.every(x=>x.text.includes('SLO')&&x.text.includes('not an official annual syllabus')));
}

const expectedRoutes=[['VMBO',['V4']],['HAVO',['V4','V5']],['VWO',['V4','V5','V6']]];
assert.deepEqual(NETHERLANDS_CHEMISTRY_UPPER_TRACKS_2026.map(route=>[route.id,route.grades]),expectedRoutes);
const upperYears=NETHERLANDS_SCHOOL_YEARS.medium;
for(const route of NETHERLANDS_CHEMISTRY_UPPER_TRACKS_2026){
 const byYear=NETHERLANDS_CHEMISTRY_UPPER_TOPIC_SEQUENCES_2026[route.id];
 assert.deepEqual(Object.keys(byYear),route.grades);
 for(const grade of route.grades){
  const topics=byYear[grade];
  assert.ok(topics.length>=8&&new Set(topics).size===topics.length,route.id+'/'+grade+' needs a useful non-duplicate topic map');
  assert.ok(topics.every(id=>CHEMISTRY_TOPICS.some(x=>x.id===id&&!x.specialty)),route.id+'/'+grade+' references unknown topic');
  const plan=chemistryGradeTopicPlan({country:'NL',stage:'upper',grade,years:upperYears,
   topics:CHEMISTRY_TOPICS,track:route.id});
  assert.equal(plan.status,'general-learning');
  assert.equal(plan.track,route.id);
  assert.equal(plan.trackSpecific,true);
  assert.equal(plan.verifiedAnnual,false);
  assert.equal(plan.verifiedTrackSequence,false);
  assert.equal(plan.trackContentVerified,false);
  assert.equal(plan.source,NETHERLANDS_CHEMISTRY_SOURCES_2026.secondaryExamPortal.url);
  assert.deepEqual(plan.topics.map(x=>x.id),topics);
  const sheets=chemistrySchoolCourseDocuments({topic:topics[0],country:'NL',grade,
   stage:'upper',track:route.id,yearPosition:upperYears.findIndex(x=>x.id===grade),
   yearCount:route.grades.length,language:'en'});
  assert.equal(sheets.length,4);
  assert.ok(sheets.every(x=>x.text.includes('Track: '+route.id)));
  assert.ok(sheets.every(x=>x.text.includes('does not certify exam coverage or annual order')));
 }
}
const general=chemistryGradeTopicPlan({country:'NL',stage:'upper',grade:'V5',years:upperYears,topics:CHEMISTRY_TOPICS});
assert.equal(general.status,'general-learning');
assert.equal(general.track,null);
assert.deepEqual(general.topics.map(x=>x.id),NETHERLANDS_CHEMISTRY_GENERAL_UPPER_TOPIC_SEQUENCE_2026.V5);
assert.equal(chemistryGradeTopicPlan({country:'NL',stage:'upper',grade:'V5',years:upperYears,
 topics:CHEMISTRY_TOPICS,track:'VMBO'}).status,'invalid-selection');

const html=await(await app.fetch(new Request('https://chemistry-netherlands-2026.test/'))).text();
const script=html.match(/<script>([\s\S]*?)<\/script>/)?.[1]||'';
assert.ok(script);new vm.Script(script);
const topicStart=script.indexOf('function scienceTopicChoices(){');
const topicEnd=script.indexOf('function scienceTopicInfo()',topicStart);
assert.ok(topicStart>=0&&topicEnd>topicStart,'production topic chooser remains extractable');
const topicContext={
 scienceJourney:{subject:'chemistry',schoolStage:'upper',grade:'V4',track:'VMBO'},
 educationCountrySelection:{code:'NL'},eduYearOptions:()=>upperYears,
 CHEMISTRY_TOPIC_DATA:CHEMISTRY_TOPICS,PHYSICS_TOPIC_DATA:PHYSICS_TOPICS,
 chemistryGradeTopicPlan,SCIENCE_GRADE_TOPIC_PLAN:scienceGradeTopicPlan
};
vm.runInNewContext(script.slice(topicStart,topicEnd)+'\nthis.pick=scienceTopicChoices;',topicContext);
for(const route of NETHERLANDS_CHEMISTRY_UPPER_TRACKS_2026){
 for(const grade of route.grades){
  topicContext.scienceJourney.grade=grade;topicContext.scienceJourney.track=route.id;
  assert.deepEqual(Array.from(topicContext.pick(),topic=>topic.id),
   NETHERLANDS_CHEMISTRY_UPPER_TOPIC_SEQUENCES_2026[route.id][grade],
   'The live WebView topic picker must honor '+route.id+'/'+grade);
 }
}
const start=script.indexOf('function scienceYearGroups(');
const end=script.indexOf('function sciencePhysicsLawText(',start);
assert.ok(start>=0&&end>start,'production year-group function remains extractable');
const stageContext={
 EDUCATION_SCHOOL_YEARS_DATA:EDUCATION_SCHOOL_YEARS,worldwideSchoolYears,
 EDU_CHEMISTRY_ABSENT_YEAR_KEYS:new Set(),EDU_PHYSICS_ABSENT_YEAR_KEYS:new Set(),
 EDU_UNMAPPED_STAGE_KEYS:new Set(),scienceJourney:{subject:'chemistry',universityRoute:null},
 chemistryUniversityYears,SCIENCE_GRADE_TOPIC_PLAN:scienceGradeTopicPlan,
 PHYSICS_TOPIC_DATA:PHYSICS_TOPICS,CHEMISTRY_TOPIC_DATA:CHEMISTRY_TOPICS,
 NETHERLANDS_CHEMISTRY_STAGE_GUIDANCE_2026,
 NETHERLANDS_CHEMISTRY_UPPER_TRACKS_2026,
 NETHERLANDS_CHEMISTRY_UPPER_TOPIC_SEQUENCES_2026,
 NETHERLANDS_CHEMISTRY_GENERAL_UPPER_TOPIC_SEQUENCE_2026,
 educationCountrySelection:{code:'NL'}
};
const isolated=EDUCATION_TEACHING_YEARS_SCRIPT+
 EDUCATION_COUNTRY_UI_SCRIPT.slice(first,last)+script.slice(start,end)+
 '\nthis.groups=scienceYearGroups;';
vm.runInNewContext(isolated,stageContext);
const nlGroups=JSON.parse(vm.runInNewContext(
 "JSON.stringify(groups().map(g=>({stage:g.schoolStage,track:g.track||null,noteOnly:Boolean(g.noteOnly),ids:g.years.map(y=>String(y.id)),native:g.years.map(y=>y.native||''),nativeLang:g.years.map(y=>y.nativeLang||''),sources:(g.routeSources||[]).map(s=>s.url),note:g.noteRo||''})))",
 stageContext));
assert.equal(nlGroups.find(x=>x.stage==='primary').noteOnly,true,
 'Dutch primary Chemistry is described as integrated, not offered as a standalone year');
const nlLowerGroup=nlGroups.find(x=>x.stage==='lower');
assert.deepEqual(nlLowerGroup.ids,['V1','V2','V3']);
assert.ok(nlLowerGroup.native.every((label,index)=>label.startsWith('V'+(index+1)+' ·')),
 'Lower-secondary picker labels explicitly expose the structural V1–V3 identifiers');
assert.deepEqual(nlGroups.filter(x=>x.track).map(x=>[x.track,x.ids]),expectedRoutes);
assert.ok(nlGroups.filter(x=>x.track).every(x=>x.nativeLang.every(lang=>lang==='nl')));
assert.ok(nlGroups.filter(x=>x.track).every(group=>group.native.every((label,index)=>
 label.startsWith(group.ids[index]+' ·'))),
 'Upper-secondary picker labels explicitly retain the selected V4–V6 year ID');
assert.ok(nlGroups.filter(x=>x.track).every(x=>x.sources.includes(NETHERLANDS_CHEMISTRY_SOURCES_2026.secondaryExamPortal.url)));
assert.ok(nlGroups.filter(x=>x.track).every(x=>!x.noteOnly&&/nu |not /i.test(x.note)),
 'Upper routes must state their advisory boundary');
assert.ok(nlGroups.find(x=>x.stage==='lower').sources.includes(NETHERLANDS_CHEMISTRY_SOURCES_2026.lowerSecondaryGoals.url));
assert.match(script,/NETHERLANDS_CHEMISTRY_STAGE_GUIDANCE_2026=/);
assert.match(script,/NETHERLANDS_CHEMISTRY_UPPER_TRACKS_2026=/);
assert.match(script,/Reference links:/);
console.log('PASS Netherlands Chemistry: SLO-stage lower map, integrated primary note, explicit VMBO/HAVO/VWO years, track-specific advisory topics and lesson boundaries');
