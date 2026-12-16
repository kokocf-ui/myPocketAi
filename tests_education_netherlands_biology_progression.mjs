import assert from 'node:assert/strict';
import fs from 'node:fs';
import {BIOLOGY_TOPICS} from './biology_curriculum.mjs';
import {BIOLOGY_COUNTRY_REFERENCES} from './biology_country_alignment.mjs';
import {educationCountrySchoolYears} from './education_all_country_subject_matrix.mjs';
import {SCIENCE_DECOUPLED_CURRICULUM_PACKS} from './science_europe_packs_2026.mjs';
import {curriculumPackAssetName} from './curriculum_pack_protocol.mjs';
import {scienceTextbookCorrelationEntry} from './science_textbook_correlation_2026.mjs';
import {scienceGradeTopicPlan} from './science_grade_progression.mjs';
import {
 NETHERLANDS_BIOLOGY_CURRICULUM_SOURCES,
 NETHERLANDS_BIOLOGY_STAGE_GUIDANCE_2027,
 NETHERLANDS_BIOLOGY_UPPER_TRACKS_2027,
 NETHERLANDS_BIOLOGY_YEAR_LESSONS,
 NETHERLANDS_BIOLOGY_YEAR_TOPIC_PLANS,
 netherlandsBiologyLessonProgression,
 netherlandsBiologyPackLesson,
 netherlandsBiologyStageSources,
 netherlandsBiologyTopicIds
} from './netherlands_biology_progression_2027.mjs';
import {
 NETHERLANDS_SCIENCE_YEAR_TOPIC_PLANS,
 netherlandsScienceGradePlan,
 netherlandsSciencePackLesson,
 netherlandsScienceTopicIds
} from './netherlands_dutch_curriculum_2027.mjs';

const gradeSets={
 primary:['G1','G2','G3','G4','G5','G6','G7','G8'],
 lower:['V1','V2','V3'],
 upper:['V4','V5','V6']
};
const packStage={primary:'beginner',lower:'lower',upper:'medium'};
const knownTopics=new Set(BIOLOGY_TOPICS.filter(topic=>topic&&!topic.specialty).map(topic=>topic.id));
const allSchoolPacks=SCIENCE_DECOUPLED_CURRICULUM_PACKS.filter(pack=>
 pack.country==='NL'&&pack.subject==='biology'&&pack.stage!=='advanced');
const allNlPacks=SCIENCE_DECOUPLED_CURRICULUM_PACKS.filter(pack=>
 pack.country==='NL'&&pack.subject==='biology');

assert.deepEqual(Object.keys(NETHERLANDS_BIOLOGY_YEAR_TOPIC_PLANS),['primary','lower','upper']);
assert.equal(allSchoolPacks.length,14,'Biology has eight primary, three underbouw and three bovenbouw study packs');
assert.equal(allNlPacks.length,18,'Keep the four existing university phases alongside the 14 Dutch school packs');
assert.equal(allNlPacks.reduce((n,pack)=>n+Object.values(pack.lessonsByTopic||{}).reduce((a,rows)=>a+rows.length,0),0),130,
 'The Netherlands Biology pack inventory should remain 130 lessons including university packs');
assert.equal(BIOLOGY_COUNTRY_REFERENCES.NL.source,NETHERLANDS_BIOLOGY_CURRICULUM_SOURCES.mensNature.url);
assert.match(BIOLOGY_COUNTRY_REFERENCES.NL.note,/nu o secvență anuală|geen.*jaarlijkse/i);

assert.deepEqual(NETHERLANDS_SCIENCE_YEAR_TOPIC_PLANS.biology,NETHERLANDS_BIOLOGY_YEAR_TOPIC_PLANS,
 'Dutch Biology year/topic routes are the same plan used by the Science pathway');
assert.deepEqual(NETHERLANDS_BIOLOGY_UPPER_TRACKS_2027.map(route=>[route.id,[...route.grades]]),[
 ['VMBO',['V4']],['HAVO',['V4','V5']],['VWO',['V4','V5','V6']]
]);
for(const [stage,grades] of Object.entries(gradeSets)){
 const matrixStage=stage==='primary'?'beginner':stage==='upper'?'medium':'lower';
 const schoolYears=educationCountrySchoolYears('NL',matrixStage).years;
 assert.deepEqual(schoolYears.map(year=>String(year.id)),grades,`Netherlands ${stage} year labels stay canonical`);
 const guidance=NETHERLANDS_BIOLOGY_STAGE_GUIDANCE_2027[stage];
 assert.ok(guidance.sources.length>=2);
 assert.equal(guidance.scope.includes('not-annual-sequence')||guidance.scope.includes('not-year-sequenced'),true);
 assert.ok(guidance.sources.every(source=>source.url.startsWith('https://')));
 const expectedSourceUrls=netherlandsBiologyStageSources(matrixStage);
 assert.deepEqual(expectedSourceUrls,guidance.sources.map(source=>source.url));

 for(const grade of grades){
  const topics=NETHERLANDS_BIOLOGY_YEAR_TOPIC_PLANS[stage][grade];
  assert.ok(Array.isArray(topics)&&topics.length>=3,`${grade} has a scoped advisory Biology topic list`);
  assert.deepEqual(netherlandsBiologyTopicIds({country:'NL',stage:matrixStage,grade}),topics);
  assert.deepEqual(netherlandsScienceTopicIds({country:'NL',subject:'biology',stage,grade}),topics);
  assert.ok(topics.every(topic=>knownTopics.has(topic)),`${grade} uses registered non-specialty Biology topics`);
  assert.deepEqual(Object.keys(NETHERLANDS_BIOLOGY_YEAR_LESSONS[grade]).sort(),[...topics].sort(),
   `${grade} has a unique Dutch original for every displayed topic`);

  const plan=netherlandsScienceGradePlan({country:'NL',subject:'biology',stage,grade,topics:BIOLOGY_TOPICS});
  assert.equal(plan.status,'general-learning');
  assert.equal(plan.curriculumVerified,false);
  assert.equal(plan.yearSpecificOfficial,false);
  assert.deepEqual(plan.topics.map(topic=>topic.id),topics);
  assert.deepEqual(plan.source,expectedSourceUrls);
  assert.equal(plan.trackDependent,stage==='upper');
  const gradeTracks=NETHERLANDS_BIOLOGY_UPPER_TRACKS_2027.filter(route=>route.grades.includes(grade)).map(route=>route.id);
  assert.deepEqual(plan.trackOptions,stage==='upper'?gradeTracks:[]);
  assert.equal(plan.teachingKind,stage==='upper'?'track-dependent':'integrated-or-school-organised');
  assert.match(plan.note,/advis|orient|orientativ|integrat|onderbouw|VMBO/i);

  const genericPlan=scienceGradeTopicPlan({country:'NL',subject:'biology',stage,grade,years:schoolYears,topics:BIOLOGY_TOPICS});
  assert.equal(genericPlan.status,'general-learning');
  assert.equal(genericPlan.yearSpecificOfficial,false);
  assert.equal(genericPlan.yearIndex,schoolYears.findIndex(year=>String(year.id)===grade));
  assert.deepEqual(genericPlan.topics.map(topic=>topic.id),topics,
   `Generic Science routing uses the Dutch ${grade} plan, not the European fallback`);

  for(const topic of topics){
   const authored=NETHERLANDS_BIOLOGY_YEAR_LESSONS[grade][topic];
   for(const field of ['title','goal','idea','example','activity','practice','answer'])
    assert.ok(typeof authored[field]==='string'&&authored[field].trim(),`${grade}/${topic} needs ${field}`);
   const progression=netherlandsBiologyLessonProgression(grade,topic);
   assert.equal(progression.routeId,'nl-biology-spiral-2027');
   assert.equal(progression.grade,grade);
   assert.equal(progression.stage,stage);
   assert.equal(progression.verifiedAnnual,false);
   assert.equal(progression.verifiedTrackSequence,false);
   assert.equal(progression.trackDependent,stage==='upper');
   assert.deepEqual(progression.trackOptions,stage==='upper'?gradeTracks:[]);

   const lesson=netherlandsBiologyPackLesson({stage:matrixStage,displayGrade:grade,topicKey:topic});
   const sharedLesson=netherlandsSciencePackLesson({subject:'biology',stage:packStage[stage],displayGrade:grade,topicKey:topic});
   assert.deepEqual(sharedLesson,lesson,'Science pack helper must return the authored Dutch lesson unchanged');
   assert.equal(lesson.language,'nl');
   assert.equal(lesson.sourceLanguage,'nl');
   assert.equal(lesson.sourceStatus,'dutch-original-general-learning');
   assert.equal(lesson.curriculumCompletion,'general-learning-goals');
   assert.equal(lesson.source,expectedSourceUrls[0]);
   assert.deepEqual(lesson.sourceReferences,expectedSourceUrls);
   assert.equal(lesson.learningProgression.verifiedAnnual,false);
   assert.match(lesson.body,/# Doorlopende leerlijn/);
   assert.match(lesson.body,/Voorkennis:/);
   assert.match(lesson.body,/Volgende stap:/);
   assert.match(lesson.body,/jaarlijkse landelijke volgorde geverifieerd: nee/);
   assert.match(lesson.body,/origineel geschreven als studiemateriaal/i);
   assert.match(lesson.body,/Examenblad-documenten zijn examenreferenties/);
   assert.doesNotMatch(lesson.body,/Filiera-afhankelijk|Biology-volgorde/);
   if(stage==='upper'){
    assert.equal(lesson.trackDependent,true);
    assert.equal(lesson.examReference,NETHERLANDS_BIOLOGY_CURRICULUM_SOURCES.examBoard2027.url);
    assert.match(lesson.body,/VMBO, HAVO en VWO gebruiken eigen examenprogramma's/);
    assert.ok(lesson.body.includes(progression.trackOptions.join(', ')),
     'Upper lesson text states which VMBO/HAVO/VWO route labels apply to this year');
   }else assert.equal(lesson.examReference,null);
  }
 }
}

for(const [stage,grades] of Object.entries(gradeSets)){
 const correlatedStage=packStage[stage];
 for(const grade of grades){
  const correlation=scienceTextbookCorrelationEntry('biology','NL',correlatedStage,grade);
  const source=netherlandsBiologyStageSources(correlatedStage)[0];
  assert.equal(correlation.url,source);
  assert.equal(correlation.manualExample,null,'Curriculum references must not be presented as textbooks');
  assert.ok(correlation.title.includes('annual sequence unverified'));
  assert.ok(correlation.sourceStatus.includes('not-annual-sequence')||
   correlation.sourceStatus.includes('not-year-sequenced'));
  assert.equal(NETHERLANDS_BIOLOGY_STAGE_GUIDANCE_2027[stage].sources[0].url,source);
 }
}
for(const track of NETHERLANDS_BIOLOGY_UPPER_TRACKS_2027){
 assert.match(track.noteRo,/nu|nu este|depind|depinde/i);
 assert.match(track.noteEn,/advisory|not an annual|not an official|not a verified annual sequence/i);
 assert.equal(track.verifiedAnnual,undefined,'Track metadata must not imply a verified yearly syllabus');
 assert.deepEqual(track.sources.map(source=>source.url),[
  NETHERLANDS_BIOLOGY_CURRICULUM_SOURCES.examBoard2027.url,
  NETHERLANDS_BIOLOGY_CURRICULUM_SOURCES.schoolStructure.url
 ]);
 for(const [grade,label] of Object.entries(track.yearLabels)){
  assert.ok(label.ro&&label.en&&label.native&&label.nativeLang==='nl');
  assert.match(label.ro,/Biologie/);
  assert.match(label.native,/Biologie/);
  assert.ok(track.grades.includes(grade));
 }
}

assert.equal(NETHERLANDS_BIOLOGY_CURRICULUM_SOURCES.primaryGoals.labelNl,'SLO · kerndoelen primair onderwijs');
assert.equal(NETHERLANDS_BIOLOGY_CURRICULUM_SOURCES.lowerSecondaryGoals.labelNl,'SLO · kerndoelen voortgezet onderwijs');
assert.ok(NETHERLANDS_BIOLOGY_STAGE_GUIDANCE_2027.primary.noteEn.includes('not yet law'));
assert.ok(NETHERLANDS_BIOLOGY_STAGE_GUIDANCE_2027.lower.noteEn.includes('not yet law'));

for(const pack of allNlPacks){
 const asset=await curriculumPackAssetName(pack.subject,pack.country,pack.grade);
 const staticPack=JSON.parse(fs.readFileSync(`./public/packs/${asset}`,'utf8'));
 assert.deepEqual(staticPack.lessonsByTopic,pack.lessonsByTopic,`Static Biology pack ${pack.grade} must match its authored source`);
 assert.equal(staticPack.source,pack.source);
 assert.equal(staticPack.manualExample,pack.manualExample);
 if(pack.stage!=='advanced'){
  const normalized=pack.stage==='beginner'?'primary':pack.stage==='medium'?'upper':'lower';
  const expected=NETHERLANDS_BIOLOGY_YEAR_TOPIC_PLANS[normalized][pack.displayGrade];
  assert.deepEqual(Object.keys(pack.lessonsByTopic),expected);
  assert.equal(pack.status,'general-learning');
  assert.equal(pack.source,netherlandsBiologyStageSources(pack.stage)[0]);
  assert.equal(pack.manualExample,null);
  assert.ok(Object.values(pack.lessonsByTopic).flat().every(lesson=>
   lesson.sourceLanguage==='nl'&&lesson.sourceStatus==='dutch-original-general-learning'&&
   lesson.curriculumCompletion==='general-learning-goals'));
 }
}

const client=fs.readFileSync('./index.js','utf8');
assert.match(client,/NETHERLANDS_BIOLOGY_STAGE_GUIDANCE_2027=\$\{JSON\.stringify\(/,
 'The browser serializes Dutch Biology stage guidance for its year picker');
assert.match(client,/NETHERLANDS_BIOLOGY_UPPER_TRACKS_2027=\$\{JSON\.stringify\(/,
 'The browser serializes distinct Dutch upper-secondary Biology routes');
assert.match(client,/scienceShouldOpenLessonsDirectly\(\)[\s\S]*?\['physics','chemistry','biology'\]/,
 'Netherlands Biology lesson choices open the Dutch pack reader directly');
assert.match(client,/nativeNlPackRoute[\s\S]*?\['physics','chemistry','biology'\]/,
 'The lesson reader identifies Dutch Biology study packs as native-language material');
assert.match(client,/subject==='biology'&&\['primary','lower','upper'\]\.includes\(scienceJourney\.schoolStage\)/,
 'Dutch Biology year/topic selection is grade-routed in Science');

console.log('PASS Netherlands Biology: sourced advisory G1–G8/V1–V6 lesson routes, VMBO/HAVO/VWO caveats, Dutch pack metadata and 18-pack static parity');
