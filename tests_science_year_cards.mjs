import assert from 'node:assert/strict';
import vm from 'node:vm';
import app from './index.js';
import {EDUCATION_COUNTRY_UI_SCRIPT} from './education_country_ui.mjs';
import {EDUCATION_SCHOOL_YEARS} from './education_school_paths.mjs';
import {physicsUniversityYears} from './physics_university_europe.mjs';
import {astronomyUniversityYears} from './astronomy_university_courses.mjs';
import {biologyUniversityYears} from './biology_university_years.mjs';
import {scienceGradeTopicPlan} from './science_grade_progression.mjs';
import {PHYSICS_TOPICS} from './physics_curriculum.mjs';
import {BIOLOGY_TOPICS} from './biology_curriculum.mjs';
import {NETHERLANDS_CHEMISTRY_STAGE_GUIDANCE_2026,NETHERLANDS_CHEMISTRY_UPPER_TRACKS_2026} from './chemistry_netherlands_tracks_2026.mjs';
import {physicsCountryGradePlan,PHYSICS_NOT_OFFERED_LOWER_YEARS} from './physics_europe_frameworks.mjs';
import {
 NETHERLANDS_PHYSICS_STAGE_GUIDANCE_2026,
 NETHERLANDS_PHYSICS_UPPER_TRACKS_2026
} from './physics_netherlands_tracks_2026.mjs';
import {
 NETHERLANDS_BIOLOGY_STAGE_GUIDANCE_2027,
 NETHERLANDS_BIOLOGY_UPPER_TRACKS_2027
} from './netherlands_biology_progression_2027.mjs';
import {worldwideSchoolYears} from './education_worldwide_paths.mjs';
import {EDUCATION_TEACHING_YEARS_SCRIPT} from './education_teaching_years.mjs';

const html=await(await app.fetch(new Request('https://science-year-layout.test/'))).text();
const script=html.match(/<script>([\s\S]*?)<\/script>/)?.[1];
assert.ok(script,'frontend script exists');new vm.Script(script);
const start=script.indexOf('function scienceYearGroups(');
const end=script.indexOf('function scienceJourneyShowChoices(',start);
assert.ok(start>=0&&end>start,'science groups extracted for deterministic checks');
const first=EDUCATION_COUNTRY_UI_SCRIPT.indexOf('function eduYearOptions(');
const last=EDUCATION_COUNTRY_UI_SCRIPT.indexOf('function educationGradeGate(',first);
assert.ok(first>=0&&last>first,'country-aware school years available');
const physicsAbsentKeys=new Set(Object.entries(PHYSICS_NOT_OFFERED_LOWER_YEARS).flatMap(
 ([country,grades])=>grades.map(grade=>country+'|lower|'+grade)));
const environment={
 EDU_PHYSICS_ABSENT_YEAR_KEYS:physicsAbsentKeys,
 EDUCATION_SCHOOL_YEARS_DATA:EDUCATION_SCHOOL_YEARS,
 worldwideSchoolYears:()=>[],
 scienceJourney:{subject:'physics',universityRoute:null},
 physicsUniversityYears,astronomyUniversityYears,biologyUniversityYears,
 SCIENCE_GRADE_TOPIC_PLAN:scienceGradeTopicPlan,PHYSICS_TOPIC_DATA:PHYSICS_TOPICS,
 NETHERLANDS_PHYSICS_STAGE_GUIDANCE_2026,NETHERLANDS_PHYSICS_UPPER_TRACKS_2026,
 NETHERLANDS_CHEMISTRY_STAGE_GUIDANCE_2026,NETHERLANDS_CHEMISTRY_UPPER_TRACKS_2026,
 NETHERLANDS_BIOLOGY_STAGE_GUIDANCE_2027,NETHERLANDS_BIOLOGY_UPPER_TRACKS_2027,
 BIOLOGY_TOPIC_DATA:BIOLOGY_TOPICS,
 educationCountrySelection:{code:'RO'}
};
const fn=vm.runInNewContext(EDUCATION_COUNTRY_UI_SCRIPT.slice(first,last)+
 '\n'+script.slice(start,end)+'\n({years:scienceYearGroups,journey:scienceJourney,country:educationCountrySelection})',
 environment);
const groups=()=>Array.from(fn.years(),x=>({level:x.level,schoolStage:x.schoolStage,ids:Array.from(x.years,y=>String(y.id))}));
assert.deepEqual(groups().map(x=>x.schoolStage),['lower','upper','advanced'],'Standalone Physics has no primary classes');
assert.deepEqual(groups()[0].ids,['6','7','8'],'Romania lower Physics begins at grade 6');
assert.deepEqual(groups()[1].ids,['9','10','11','12'],'Romania Physics upper secondary years');
assert.deepEqual(groups()[2].ids,['univ-1','univ-2','univ-3'],'Romanian Physics example BSc has three years');
fn.journey.subject='chemistry';
assert.deepEqual(groups()[0].ids,['7','8'],'Romania Chemistry lower stage begins at grade 7');
assert.ok(groups().every(x=>x.schoolStage!=='primary'),'Chemistry cannot show grades 1–6 in Romania');
fn.journey.subject='biology';
assert.deepEqual(groups()[1].ids,['5','6','7','8'],'Romania Biology lower stage begins at grade 5');
fn.journey.subject='astronomy';
assert.deepEqual(groups()[1].ids,['5','6','7','8'],'Astronomy advisory lower years explicitly labeled');
assert.deepEqual(groups().find(x=>x.schoolStage==='advanced').ids,['univ-1','univ-2','univ-3'],'Astronomy advisory university stages are year-specific');
fn.country.code='GB-ENG';fn.journey.subject='physics';
const uk=groups();
assert.ok(uk.every(x=>x.schoolStage!=='primary'),'England primary integrated science is not a standalone Physics year');
assert.ok(uk[0].ids.includes('Y7'),'England lower secondary uses country-specific Year numbering');
assert.ok(uk[1].ids.includes('Y10'),'England upper-secondary years are not Romanian grade numbers');
assert.deepEqual(uk[2].ids,['univ-1','univ-2','univ-3'],'England example BSc has three actual academic years');
assert.equal(new Set(uk.flatMap(x=>x.ids)).size,uk.flatMap(x=>x.ids).length,'no duplicate years');

// Netherlands: integrated/mixed underbouw stays distinct from the track-split
// upper years. V4–V6 labels follow national school structure, while every
// route explicitly keeps annual curriculum and track sequencing unverified.
const nlPrimary=physicsCountryGradePlan({country:'NL',stage:'primary',grade:'G1',years:worldwideSchoolYears('NL','beginner')});
assert.equal(nlPrimary.status,'integrated-science');
assert.equal(nlPrimary.verifiedAnnual,false);
assert.equal(nlPrimary.source,NETHERLANDS_PHYSICS_STAGE_GUIDANCE_2026.primary.sources[0].url);
assert.match(nlPrimary.note,/Groep 1–8/);
assert.doesNotMatch(nlPrimary.note,/onderbouw vmbo/,'Primary note must not reuse the VMBO-only explanation');
const nlLower=physicsCountryGradePlan({country:'NL',stage:'lower',grade:'V1',years:worldwideSchoolYears('NL','lower')});
assert.equal(nlLower.status,'mixed-physics-chemistry');
assert.equal(nlLower.verifiedAnnual,false);
assert.match(nlLower.note,/bandă comună orientativă/);
const nlLowerTopics=scienceGradeTopicPlan({country:'NL',subject:'physics',stage:'lower',grade:'V1',
 years:worldwideSchoolYears('NL','lower'),topics:PHYSICS_TOPICS});
assert.equal(nlLowerTopics.physicsTeachingKind,'mixed');
assert.ok(nlLowerTopics.topics.length>0,'NL lower shared band keeps general Physics components available');
const nlUpper=physicsCountryGradePlan({country:'NL',stage:'upper',grade:'V4',years:worldwideSchoolYears('NL','medium')});
assert.equal(nlUpper.status,'framework-advisory');
assert.equal(nlUpper.kind,'subject-or-track-dependent');
assert.equal(nlUpper.trackDependent,true);
assert.equal(nlUpper.verifiedAnnual,false);
assert.equal(nlUpper.verifiedTrackSequence,false);
assert.deepEqual(nlUpper.trackOptions.map(route=>route.id),['VMBO','HAVO','VWO']);
assert.equal(nlUpper.source,NETHERLANDS_PHYSICS_STAGE_GUIDANCE_2026.upper.sources[0].url);
assert.equal(nlUpper.sourceScope,'track-dependent-exam-entry-point-not-year-specific');
const nlContext=vm.createContext({...environment,worldwideSchoolYears,educationCountrySelection:{code:'NL'}});
vm.runInContext(EDUCATION_TEACHING_YEARS_SCRIPT,nlContext);
vm.runInContext(EDUCATION_COUNTRY_UI_SCRIPT.slice(first,last),nlContext);
vm.runInContext(script.slice(start,end),nlContext);
const nlGroups=JSON.parse(vm.runInContext(
 "JSON.stringify(scienceYearGroups().map(g=>({stage:g.schoolStage,track:g.track||null,noteOnly:Boolean(g.noteOnly),ids:g.years.map(y=>String(y.id)),labels:g.years.map(y=>y.native||''),note:g.noteEn||'',sources:(g.routeSources||[]).map(s=>s.url)})))",
 nlContext));
assert.deepEqual(nlGroups.filter(g=>g.track).map(g=>[g.track,g.ids]),[
 ['VMBO',['V4']],['HAVO',['V4','V5']],['VWO',['V4','V5','V6']]
]);
assert.deepEqual(nlGroups.filter(g=>g.stage==='lower').map(g=>g.ids),[['V1','V2','V3']]);
assert.ok(nlGroups.filter(g=>g.track).every(g=>/general|advisory|not a verified annual sequence/i.test(g.note)));
assert.ok(nlGroups.filter(g=>g.track).every(g=>g.sources.length>=2));
const nlPrimaryInfo=nlGroups.find(g=>g.stage==='primary');
assert.equal(nlPrimaryInfo.noteOnly,true,'Dutch integrated primary science is informational, not standalone Physics');
assert.deepEqual(nlPrimaryInfo.ids,[]);
assert.match(nlPrimaryInfo.note,/Groep 1–8/);
assert.ok(nlPrimaryInfo.sources.length>=2);
assert.equal(nlGroups.filter(g=>g.stage==='primary'&&!g.noteOnly).length,0,
 'Dutch primary concepts must not be presented as standalone Physics classes');
assert.deepEqual(nlGroups.filter(g=>g.stage==='lower').map(g=>g.ids),[['V1','V2','V3']],
 'Netherlands underbouw Physics years remain available as advisory study choices');

vm.runInContext("scienceJourney.subject='chemistry'",nlContext);
const nlChemistryGroups=JSON.parse(vm.runInContext(
 "JSON.stringify(scienceYearGroups().map(g=>({stage:g.schoolStage,track:g.track||null,noteOnly:Boolean(g.noteOnly),ids:g.years.map(y=>String(y.id))})))",
 nlContext));
assert.ok(nlChemistryGroups.filter(g=>g.stage==='primary').every(g=>g.noteOnly&&g.ids.length===0),
 'NL Chemistry primary is an integrated-information note, not a separate year route');
assert.deepEqual(nlChemistryGroups.find(g=>g.stage==='lower')?.ids,['V1','V2','V3'],
 'NL Chemistry keeps underbouw structural years for advisory NaSk / Scheikunde study');
assert.deepEqual(nlChemistryGroups.filter(g=>g.stage==='upper').map(g=>[g.track,g.ids]),[
 ['VMBO',['V4']],['HAVO',['V4','V5']],['VWO',['V4','V5','V6']]
]);

vm.runInContext("scienceJourney.subject='biology'",nlContext);
const nlBiologyGroups=JSON.parse(vm.runInContext(
 "JSON.stringify(scienceYearGroups().map(g=>({stage:g.schoolStage,track:g.track||null,ro:g.ro,en:g.en,ids:g.years.map(y=>String(y.id)),labels:g.years.map(y=>({ro:y.ro,en:y.en,native:y.native||''})),noteRo:g.noteRo||'',noteEn:g.noteEn||'',routeStatus:g.routeStatus||null,verifiedAnnual:g.verifiedAnnual,verifiedTrackSequence:g.verifiedTrackSequence,sourceIds:(g.routeSources||[]).map(s=>s.id),sourceUrls:(g.routeSources||[]).map(s=>s.url)})))",
 nlContext));
assert.deepEqual(nlBiologyGroups.find(g=>g.stage==='primary')?.ids,['G1','G2','G3','G4','G5','G6','G7','G8'],
 'Netherlands Biology has integrated, advisory primary group choices');
assert.deepEqual(nlBiologyGroups.find(g=>g.stage==='lower')?.ids,['V1','V2','V3'],
 'Netherlands Biology has underbouw advisory study choices');
assert.deepEqual(nlBiologyGroups.filter(g=>g.stage==='upper').map(g=>[g.track,g.ids]),[
 ['VMBO',['V4']],['HAVO',['V4','V5']],['VWO',['V4','V5','V6']]
], 'Upper Biology year cards preserve separate VMBO, HAVO and VWO pathways');
assert.ok(nlBiologyGroups.filter(g=>['primary','lower','upper'].includes(g.stage)).every(g=>g.verifiedAnnual===false),
 'Dutch Biology year and track cards must never claim a verified annual sequence');
assert.ok(nlBiologyGroups.filter(g=>g.stage==='upper').every(g=>g.verifiedTrackSequence===false),
 'Upper route labels do not claim a verified track-specific topic sequence');
assert.ok(nlBiologyGroups.filter(g=>['primary','lower'].includes(g.stage)).every(g=>
 g.noteEn.includes('not yet law')&&/not an annual order|year-by-year order/.test(g.noteEn)),
 'SLO Mens en Natuur draft goals are presented as broad, non-statutory and non-annual');
assert.ok(nlBiologyGroups.filter(g=>g.stage==='upper').every(g=>
 /advisory|not a verified annual sequence|not an official allocation/i.test(g.noteEn)&&
 g.sourceUrls.includes('https://www.examenblad.nl/2027/vakken/exacte-vakken/biologie')),
 'Upper route cards cite Examenblad while describing the topic route as advisory');
assert.ok(nlBiologyGroups.filter(g=>g.stage==='upper').every(g=>
 g.ro.includes('depinde')&&!/afhankelijk|controleer/.test(g.ro+' '+g.noteRo)),
 'Romanian UI labels are not accidentally displayed in Dutch');
assert.ok(nlBiologyGroups.filter(g=>g.stage==='upper').every(g=>
 g.labels.every(label=>label.ro.includes('Biologie')&&label.native.includes('Biologie'))));
assert.ok(nlBiologyGroups.filter(g=>['primary','lower','upper'].includes(g.stage)).every(g=>g.sourceUrls.length>=2));

vm.runInContext("scienceJourney.subject='astronomy'",nlContext);
const nlAstronomyGroups=JSON.parse(vm.runInContext(
 "JSON.stringify(scienceYearGroups().map(g=>({stage:g.schoolStage,ids:g.years.map(y=>String(y.id))})))",nlContext));
assert.ok(nlAstronomyGroups.some(g=>g.stage==='primary')&&nlAstronomyGroups.some(g=>g.stage==='lower'),
 'NL school astronomy remains available as integrated/advisory science');
assert.ok(nlAstronomyGroups.every(g=>g.stage!=='advanced'),
 'Hide only the unverified generic NL university Astronomy route');

// Austria: the year cards come from the worldwide Schulstufen scheme filtered by
// the verified teaching years, so this case uses the real path, not the stub.
const austrian=vm.createContext({EDUCATION_SCHOOL_YEARS_DATA:EDUCATION_SCHOOL_YEARS,
 worldwideSchoolYears,scienceGradeTopicPlan,PHYSICS_TOPIC_DATA:PHYSICS_TOPICS,
 scienceJourney:{subject:'chemistry',universityRoute:null},educationCountrySelection:{code:'AT'}});
vm.runInContext(EDUCATION_TEACHING_YEARS_SCRIPT,austrian);
vm.runInContext(EDUCATION_COUNTRY_UI_SCRIPT.slice(first,last),austrian);
vm.runInContext(script.slice(start,end),austrian);
const austriaChem=JSON.parse(vm.runInContext(
 "JSON.stringify(scienceYearGroups().map(g=>({stage:g.schoolStage,ids:g.years.map(y=>String(y.id))})))",austrian));
assert.deepEqual(austriaChem.slice(0,2).map(x=>x.ids),[['8'],['11','12']],
 'Austrian Chemistry only where the Stundentafel provides it (4. Klasse, 7./8. Klasse)');
assert.ok(austriaChem.every(x=>x.stage!=='primary'),'Austria has no standalone Chemistry in primary school');
vm.runInContext("scienceJourney.subject='biology'",austrian);
const austriaBio=JSON.parse(vm.runInContext(
 "JSON.stringify(scienceYearGroups().map(g=>({stage:g.schoolStage,ids:g.years.map(y=>String(y.id))})))",austrian));
assert.deepEqual(austriaBio.slice(0,2).map(x=>x.ids),[['5','6','7','8'],['9','10','11','12']],
 'Austrian Biology runs through every Unterstufe class and the whole Oberstufe');
fn.country.code='AD';fn.journey.subject='physics';
const advisory=groups();
assert.deepEqual(advisory.slice(0,2).map(x=>x.ids.length),[4,4],
 'Unmapped country has advisory secondary progression, not primary standalone Physics');
assert.ok(advisory[0].ids.every(id=>id.startsWith('general-lower-')));
assert.ok(advisory[1].ids.every(id=>id.startsWith('general-medium-')));
assert.match(script,/scienceJourneyShowChoices\('years'\)/,'subject routes to school year selection');
assert.match(script,/stage==='years'\?learningLabel\('Alege clasa/,'year screen has clear title');
assert.match(html,/#view-module\.learning-science\.science-subject-stage\.active \.science-choice-list\{/,
 'Sciences subject cards use a dedicated grid');
assert.match(html,/grid-template-columns:repeat\(2,minmax\(0,1fr\)\)!important/,
 'science subject cards form two columns');
assert.match(html,/#view-module\.learning-choose\.active>#moduleContent>.education-grid\{/,
 'Education main cards are vertically centered in the viewport');
console.log('PASS science school years: subject-specific bands, no standalone primary Physics/Chemistry, correct Romanian and England years');
