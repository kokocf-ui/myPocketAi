import assert from 'node:assert/strict';
import { PHYSICS_EUROPE_REFERENCES, physicsCountryGradePlan } from './physics_europe_frameworks.mjs';
import { physicsUniversityRoute, physicsUniversityRoutes, physicsUniversityYears } from './physics_university_europe.mjs';
import { EDUCATION_AUTHORED_YEARS, educationSubjectYearVisible } from './education_teaching_years.mjs';
import { educationCountrySchoolYears } from './education_all_country_subject_matrix.mjs';
import { PHYSICS_TOPICS } from './physics_curriculum.mjs';
import { scienceGradeTopicPlan } from './science_grade_progression.mjs';
import { PHYSICS_NL_UVA_VU_COURSES } from './physics_university_nl.mjs';
import { physicsUniversityCourseChoices, physicsUniversityStudyDocument } from './physics_university_study.mjs';

const nl = PHYSICS_EUROPE_REFERENCES.NL;
assert.ok(nl, 'Netherlands Physics needs an explicit country framework record');
assert.equal(nl.scope, 'national-stage-and-examination');
assert.deepEqual(nl.schoolTracks.vmbo.levels, ['BB', 'KB', 'GL', 'TL']);
assert.equal(nl.schoolTracks.vmbo.subject, 'Natuur- en scheikunde (NaSk)');
assert.deepEqual(nl.schoolTracks.vmbo.learningPaths, {
  BB: ['NaSk-I'], KB: ['NaSk-I'], 'GL/TL': ['NaSk-I', 'NaSk-II']
});
assert.equal(nl.schoolTracks.havo.subject, 'Natuurkunde');
assert.equal(nl.schoolTracks.vwo.subject, 'Natuurkunde');
assert.equal(nl.examSyllabi.length, 4);
assert.ok(nl.examSyllabi.every(item => item.year === '2027' && item.url.startsWith('https://www.examenblad.nl/')));
assert.match(nl.note, /geen complete lesreeks|geen.*jaarlijks NL-pakket/i);
assert.match(nl.note, /scholen bepalen zelf de jaarlijkse volgorde/i);

// Do not expose generic/advisory NL years as if they were sourced national
// lesson packs. A syllabus for the final examination is not a grade-by-grade
// curriculum or proof of an authored school-year sequence.
assert.deepEqual(EDUCATION_AUTHORED_YEARS.physics?.NL || [], []);
for (const [stage, schoolStage] of [['lower', 'lower'], ['upper', 'medium']]) {
  const years = educationCountrySchoolYears('NL', schoolStage).years;
  assert.ok(years.length, `NL ${stage} should still have a general study pathway`);
  for (const year of years) {
    assert.equal(educationSubjectYearVisible('NL', 'physics', year.id), false,
      `Unwritten NL school pack must not be presented as national alignment: ${stage}/${year.id}`);
    const plan = physicsCountryGradePlan({ country: 'NL', stage, grade: year.id, years });
    assert.equal(plan.verifiedAnnual, false);
    const lessons = scienceGradeTopicPlan({ country: 'NL', subject: 'physics', stage,
      grade: year.id, years, topics: PHYSICS_TOPICS });
    assert.equal(lessons.yearSpecificOfficial, false);
    assert.match(lessons.note, /advis|scholen bepalen|jaarlijk/i);
  }
}

// The institutionally documented route is a specific joint degree, not a
// national university curriculum; its detailed study plan is the route source.
const route = physicsUniversityRoute('NL');
assert.equal(route.years, 3);
assert.equal(route.verified, true);
assert.match(route.source, /uva\.nl\/programmas\/bachelors\/natuur/);
assert.match(route.provenanceEn, /documented example/i);
assert.deepEqual(physicsUniversityRoutes('NL')[0], route);
assert.equal(physicsUniversityYears('NL', route.id).length, 3);
assert.equal(PHYSICS_NL_UVA_VU_COURSES.length,20);
for(const year of [1,2,3]){
  const courses=physicsUniversityCourseChoices({year,country:'NL',routeId:route.id});
  assert.ok(courses.length>=5,`UvA–VU year ${year} has a mapped curriculum`);
  for(const course of courses){
    const input={courseId:course.courseId,country:'NL',routeId:route.id,year,language:'ro'};
    const ro=physicsUniversityStudyDocument(input),en=physicsUniversityStudyDocument({...input,language:'en'});
    assert.ok(ro?.includes(course.ro)&&en?.includes(course.en),`${course.courseId} has localized course-linked study content`);
    assert.ok(ro.includes('2026–2027')&&ro.includes('180 EC')&&ro.includes('https://www.uva.nl/'),`${course.courseId} includes degree scope and source`);
  }
}
assert.equal(physicsUniversityCourseChoices({year:1,country:'NL',routeId:'general-4'}).some(x=>x.track==='NL-UVA-VU'),false,
  'institution-specific Dutch content must not leak into generic routes');
console.log('PASS NL Physics: editorial school routes and 2026–27 UvA–VU university study modules; national framework remains separate');
