import assert from 'node:assert/strict';
import fs from 'node:fs';
import {CHEMISTRY_TOPICS} from './chemistry_curriculum.mjs';
import {SCIENCE_DECOUPLED_CURRICULUM_PACKS} from './science_europe_packs_2026.mjs';
import {curriculumPackAssetName} from './curriculum_pack_protocol.mjs';
import {
 NETHERLANDS_CHEMISTRY_YEAR_GUIDANCE,
 NETHERLANDS_CHEMISTRY_CURRICULUM_SOURCES,
 netherlandsChemistryLessonAdaptation,
 netherlandsChemistryLessonProgression,
 netherlandsChemistryStageSources
} from './netherlands_chemistry_progression_2027.mjs';
import {
 NETHERLANDS_DUTCH_CURRICULUM_SOURCES,
 NETHERLANDS_SCIENCE_YEAR_TOPIC_PLANS,
 netherlandsScienceGradePlan,
 netherlandsSciencePackLesson
} from './netherlands_dutch_curriculum_2027.mjs';

const stageForGrade=grade=>grade.startsWith('G')?'primary':grade==='V1'||grade==='V2'||grade==='V3'?'lower':'upper';
const packStageFor=stage=>stage==='primary'?'beginner':stage==='upper'?'medium':'lower';
const years=Object.entries(NETHERLANDS_SCIENCE_YEAR_TOPIC_PLANS.chemistry)
 .flatMap(([stage,rows])=>Object.entries(rows).map(([grade,topics])=>({stage,grade,topics})));
assert.equal(years.length,14,'Expected eight integrated-primary, three lower and three upper year steps');
assert.deepEqual(Object.keys(NETHERLANDS_CHEMISTRY_YEAR_GUIDANCE),years.map(x=>x.grade));

for(const {stage,grade,topics} of years){
 const normalized=stageForGrade(grade);
 const guidance=NETHERLANDS_CHEMISTRY_YEAR_GUIDANCE[grade];
 assert.ok(guidance,`Missing Dutch Chemistry progression guidance for ${grade}`);
 assert.deepEqual(Object.keys(guidance.topicGoals).sort(),[...topics].sort(),
  `${grade} progression goals must match the topics displayed in that year pack`);
 assert.ok(guidance.phase&&guidance.focus&&guidance.prior&&guidance.next);
 assert.equal(guidance.alignmentStatus,normalized==='upper'
  ?'track-dependent-concept-domain-crosswalk-not-year-verified'
  :normalized==='primary'?'integrated-primary-theme-not-a-separate-chemistry-syllabus'
  :'slo-stage-goals-not-year-sequenced');

 const plan=netherlandsScienceGradePlan({country:'NL',subject:'chemistry',stage,grade,topics:CHEMISTRY_TOPICS});
 assert.equal(plan.status,'general-learning');
 assert.equal(plan.curriculumVerified,false);
 assert.deepEqual(plan.source,netherlandsChemistryStageSources(stage));
 assert.deepEqual(plan.topics.map(topic=>topic.id),topics);

 for(const topic of topics){
  assert.ok(netherlandsChemistryLessonAdaptation(normalized,grade,topic),`${grade}/${topic} needs a grade-specific adapted lesson`);
  const lesson=netherlandsSciencePackLesson({subject:'chemistry',stage:packStageFor(stage),displayGrade:grade,topicKey:topic});
  assert.ok(lesson,`${grade}/${topic} must produce a lesson`);
  assert.equal(lesson.language,'nl');
  assert.equal(lesson.sourceLanguage,'nl');
  assert.equal(lesson.sourceStatus,'dutch-original-general-learning');
  assert.equal(lesson.curriculumCompletion,'general-learning-goals');
  assert.equal(lesson.source,netherlandsChemistryStageSources(stage)[0]);
  assert.deepEqual(lesson.sourceReferences,netherlandsChemistryStageSources(stage));
  assert.equal(lesson.learningProgression.routeId,'nl-chemistry-spiral-2027');
  assert.equal(lesson.learningProgression.grade,grade);
  assert.equal(lesson.learningProgression.focus,guidance.topicGoals[topic]);
  assert.ok(lesson.learningProgression.prior&&lesson.learningProgression.next);
  assert.match(lesson.body,/# Doorlopende leerlijn/);
  assert.match(lesson.body,/Voorkennis:/);
  assert.match(lesson.body,/Volgende stap:/);
  assert.match(lesson.body,/geen overgenomen tekst uit een commercieel schoolboek/i);
 }
}

for(const [grade,topics] of Object.entries(NETHERLANDS_SCIENCE_YEAR_TOPIC_PLANS.chemistry.primary)){
 for(const topic of topics){
  const lesson=netherlandsSciencePackLesson({subject:'chemistry',stage:'beginner',displayGrade:grade,topicKey:topic});
  assert.doesNotMatch(lesson.body,/\bmol\s*=|dichtheid\s*=|massapercentage|pH\s*=\s*−?log/i,
   `${grade}/${topic} should stay concrete and avoid upper-secondary calculations`);
 }
}
const g1=netherlandsSciencePackLesson({subject:'chemistry',stage:'beginner',displayGrade:'G1',topicKey:'fundamentals'});
const g3=netherlandsSciencePackLesson({subject:'chemistry',stage:'beginner',displayGrade:'G3',topicKey:'fundamentals'});
assert.notEqual(g1.title,g3.title,'Repeated primary topic should deepen rather than duplicate the same card');
assert.match(g1.body,/veilig vergelijken/);
assert.match(g3.body,/voorwerp.*materiaal/i);
const v1Atoms=netherlandsSciencePackLesson({subject:'chemistry',stage:'lower',displayGrade:'V1',topicKey:'atomic'});
assert.match(v1Atoms.body,/isotopen.*verdieping/i);
assert.doesNotMatch(v1Atoms.body,/23\s*−\s*11/);
const v3Acids=netherlandsSciencePackLesson({subject:'chemistry',stage:'lower',displayGrade:'V3',topicKey:'acids'});
assert.match(v3Acids.body,/logaritmische berekening/i);
assert.doesNotMatch(v3Acids.body,/pH\s*=\s*−log/i);

const v4=netherlandsChemistryLessonProgression('V4','fundamentals');
const v5=netherlandsChemistryLessonProgression('V5','reactions');
const v6=netherlandsChemistryLessonProgression('V6','physical');
assert.match(v4.trackNote,/VMBO 4, HAVO 4 en VWO 4/);
assert.match(v5.trackNote,/HAVO 5 en VWO 5/);
assert.match(v6.trackNote,/VWO 6/);
assert.deepEqual(v4.proposedUpperDomains,['B1 · Materie']);
assert.deepEqual(v6.proposedUpperDomains,['B3 · Energie, reactiesnelheid en evenwicht','B2 · Reacties en processen']);
assert.match(v6.alignmentNote,/2026–2027/);
assert.equal(NETHERLANDS_DUTCH_CURRICULUM_SOURCES.chemistryPrimaryFramework,NETHERLANDS_CHEMISTRY_CURRICULUM_SOURCES.primaryGoals);
assert.equal(NETHERLANDS_DUTCH_CURRICULUM_SOURCES.chemistryLowerSecondaryFramework,NETHERLANDS_CHEMISTRY_CURRICULUM_SOURCES.lowerSecondaryGoals);

const nlChemistryPacks=SCIENCE_DECOUPLED_CURRICULUM_PACKS.filter(pack=>
 pack.subject==='chemistry'&&pack.country==='NL'&&pack.stage!=='advanced');
assert.equal(nlChemistryPacks.length,14);
for(const pack of nlChemistryPacks){
 const file=await curriculumPackAssetName(pack.subject,pack.country,pack.grade);
 const staticPack=JSON.parse(fs.readFileSync(`./public/packs/${file}`,'utf8'));
 assert.deepEqual(staticPack.lessonsByTopic,pack.lessonsByTopic,`Static Chemistry pack ${pack.grade} must match its authored source`);
 assert.equal(staticPack.source,netherlandsChemistryStageSources(pack.stage)[0]);
 assert.equal(staticPack.manualExample,null);
}

const clientIndex=fs.readFileSync('./index.js','utf8');
assert.match(clientIndex,/sourceLanguage:entry\.sourceLanguage\|\|entry\.language/,
 'Opening a decoupled lesson must pass its declared source language to the reader');
assert.match(clientIndex,/educationOpenPagedLesson\(title,original,\{sourceLanguage:srcLang\}\)/,
 'Opening an original Dutch Math lesson must pass its detected source language');
assert.match(clientIndex,/const nativeNlPackRoute=[\s\S]*?educationCountrySelection\.code==='NL'[\s\S]*?\['physics','chemistry','biology'\]/,
 'NL school Physics and Chemistry routes should render native pack lessons instead of generic-language theory cards');
console.log('PASS Netherlands Chemistry pack progression, age-appropriate primary lessons, stage sources and static parity');
