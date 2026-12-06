import assert from 'node:assert/strict';
import vm from 'node:vm';
import frontend from './index.js';
import {MATH_DEPTH_STAGES,MATH_DEPTH_EN_LOWER,MATH_DEPTH_EN_UNIVERSITY,ENGLAND_Y6_MATH_LESSONS,MATH_EARLY_YEAR_BANK,FRANCE_5E_MATH_UNITS} from './math_depth_courses.mjs';
import {THEORY_ENTRIES} from './education_theory.mjs';
const mathDepthSandbox={MATH_DEPTH_STAGES,MATH_DEPTH_EN_LOWER,MATH_DEPTH_EN_UNIVERSITY,ENGLAND_Y6_MATH_LESSONS,MATH_EARLY_YEAR_BANK,FRANCE_5E_MATH_UNITS,EDUCATION_THEORY_DATA:THEORY_ENTRIES};
const html=await(await frontend.fetch(new Request('https://math.test/'))).text();
const script=[...html.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)][0]?.[1];
assert.ok(script);new vm.Script(script);
const start=script.indexOf('const MATH_LEVELS=');
const end=script.indexOf('let activeLearningSubject=',start);
assert.ok(start>0&&end>start,'level/subject navigation is isolated');
const source=script.slice(start,end);
const api=vm.runInNewContext(source+'\n({levels:MATH_LEVELS,subjects:MATH_TOPICS,forLevel:mathSubjectsForLevel,stages:mathStudyStagesForTopic})',
 {learningLabel:(ro)=>ro,educationCountrySelection:{code:'RO'},...mathDepthSandbox});
assert.deepEqual(Array.from(api.levels,x=>x.id),['beginner','intermediate','advanced']);
assert.equal(api.levels[0].scopeRo.includes('I–VIII'),true);
assert.ok(api.levels[2].scopeRo.includes('Universitate'));
for(const level of api.levels){
 const options=Array.from(api.forLevel(level.id));
 assert.ok(options.length>=5,'every level has meaningful topic options');
 assert.ok(options.some(x=>x.id==='geometry'),'geometry always available');
 assert.ok(options.some(x=>x.id==='algebra'),'algebra always available');
}
assert.ok(!Array.from(api.forLevel('beginner')).some(x=>x.id==='differential'),'advanced-only calculus not shown in beginner');
assert.ok(Array.from(api.forLevel('advanced')).some(x=>x.id==='differential'));
assert.ok(api.subjects.find(x=>x.id==='trigonometry').figures);
assert.deepEqual(Array.from(api.stages(api.subjects.find(x=>x.id==='arithmetic')),x=>x.id),['primary'],
 'Arithmetic must not offer gymnasium, lyceum or university');
const arithmetic1=vm.runInNewContext(source+
 "\n(mathJourney.topic='arithmetic',mathJourney.schoolStage='primary',mathJourney.grade='1',educationMathTheoryList())",
 {learningLabel:ro=>ro,educationCountrySelection:{code:'RO'},educationTheoryClean:value=>String(value||'').toLowerCase(),
  EDU_MATH_COUNTRY_YEARS:{'RO|beginner':Array.from({length:4},(_,i)=>({id:String(i+1)}))},...mathDepthSandbox});
assert.ok(arithmetic1.length>=3,'Primary grade 1 starts with distinct original age-appropriate lessons');
assert.ok(arithmetic1.some(x=>/Adunare/i.test(x.title))&&arithmetic1.some(x=>/Scădere/i.test(x.title)),'Grade I contains own addition and subtraction lessons');
assert.ok(!arithmetic1.some(x=>/Pitagora|fracții|înmulțire/i.test(x.title)),'Do not show upper-grade theory in class I');
assert.match(html,/#view-module\.learning-math\.math-choice-stage \.math-choice-list\{/,'Maths shows a two-column picture tile grid');
assert.match(html,/\.math-choice-row \.math-tile-icon\{/,'Each maths tile has a drawing');
assert.ok(script.includes("button.append(art,heading,subtitle)"),'All maths branch/stage/chapter buttons include an icon');
assert.ok(script.includes("if(key==='math'&&mathJourney.stage!=='workspace')"),'math tile opens level step first');
assert.ok(script.includes("mathJourneyShowChoices('chapters')"),'workspace back opens the chapter list');
assert.ok(script.includes("mathJourney.stage='branches';mathJourney.level=null"),'learning reset clears the previous maths year');
assert.ok(script.includes("mathJourney.topic=entry.id;mathJourney.chapter=null"),'branch is selected only after the school year');
assert.ok(script.includes('if(chapterLesson){mathOpenDepthLesson(chapterLesson);return;}'),'chapter opens its own lesson, not the common editor');
assert.ok(script.includes('className=\'secondary-btn math-practice-entry\''),'one dedicated practice entry opens the maths engine');
const stages=vm.runInNewContext(source+'\nMATH_SCHOOL_STAGES',{...mathDepthSandbox});
assert.deepEqual(Array.from(stages,x=>x.id),['primary','lower','intermediate','advanced']);
const bank=vm.runInNewContext(source+'\nMATH_CHAPTER_BANK',{...mathDepthSandbox});
assert.ok(bank.geometry.primary.some(x=>x.ro.includes('Figuri')||x.ro.includes('Forme')));
assert.ok(bank.geometry.lower.some(x=>x.ro.includes('teoreme')),'proofs are a secondary-school concept');
assert.ok(bank.algebra.primary.some(x=>x.ro.includes('necunoscute')),'primary algebra means preparatory unknowns');
assert.ok(script.includes("const candidates=stage==='stages'?MATH_SCHOOL_STAGES:"),'school stage precedes maths branches');
assert.ok(script.includes("stage==='branches'?mathYearTopics()"),'branches are filtered by country and year');
assert.ok(script.includes("mathJourney.grade=grade;mathJourneyShowChoices('branches')"),'grade selection opens relevant branches');
assert.ok(script.includes("if(stage==='chapters')return mathJourneyShowChoices('branches')"),'Back from chapters returns to grade-filtered branches');
assert.ok(script.includes("function mathYearPosition()"),'chapters adapt to each national school-year mapping');
assert.match(html,/grid-auto-rows:max-content!important/,'Maths grid allocates non-overlapping rows for square choices');
assert.match(html,/height:clamp\(132px,calc\(\(100vw - 80px\)\/2\),240px\)!important/,'Square maths tiles have an explicit per-row height');
assert.ok(script.includes("root.classList.add('math-workspace-header')"),'Maths workspace uses a compact dedicated header');
assert.ok(script.includes("actionsRow.append(centeredTitle,back)"),'Back shares the Home row with centred topic title');
assert.ok(script.includes("mathClearWorkspaceHeader();if((state.currentView"),'Entering another module clears the maths-only header');
assert.ok(script.includes("const classroom=learningLabel('Nivel: '"),'fallback teaching adapts to chosen level and topic');
assert.match(html,/\.math-choice-list\{[^}]*overflow-y:auto/,'list scroll is bounded inside math stage');
assert.ok(script.includes("['solve',learningLabel('🧩 Rezolvare'"),'math solve uses the requested compact label');
assert.ok(script.includes("['explain',learningLabel('🎓 Explică metoda'"),'method remains available');
assert.ok(script.includes("['graph',learningLabel('📈 Reprezintă grafic'"),'graph remains available');
assert.match(html,/grid-template-columns:repeat\(3,minmax\(0,1fr\)\)!important/,'three math actions fit on one row');
assert.ok(script.includes("function mathPrimaryNumberLine(text)"),'small primary sums use the offline number line');
console.log('PASS math journey: country -> stage -> grade -> branch -> chapter, preserving maths tools');
