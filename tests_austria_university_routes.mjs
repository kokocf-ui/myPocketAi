import assert from 'node:assert/strict';
import {astronomyUniversityRoutes,astronomyUniversityYears} from './astronomy_university_courses.mjs';
import {physicsUniversityRoutes} from './physics_university_europe.mjs';
const astro=astronomyUniversityRoutes('AT'),physics=physicsUniversityRoutes('AT');
assert.equal(astro.length,1);assert.equal(physics.length,1);
assert.equal(astro[0].years,3);assert.equal(physics[0].years,3);
assert.equal(astro[0].ects,180);assert.equal(astro[0].completeCourse,false);
assert.notEqual(astro[0].source,physics[0].source);
assert.match(astro[0].source,/Astronomie_Version2023/);
assert.match(physics[0].source,/Physik_Version2026/);
assert.deepEqual(astro[0].semesters.map(s=>s.semester),[1,2,3,4,5,6]);
assert.equal(astro[0].semesters.reduce((sum,s)=>sum+s.ects,0),180);
assert.equal(astronomyUniversityYears('AT','astronomy-bsc-4').length,3);
assert.equal(astronomyUniversityRoutes('DE').length,2);
assert.ok(physicsUniversityRoutes('DE').length>=2);
// All route functions are embedded into the Android/browser bootstrap.
const embedded=Function('ASTRONOMY_UNIVERSITY_DEFAULT_FOUR',`return (${astronomyUniversityRoutes.toString()})('AT')`)([]);
assert.deepEqual(embedded,astro);
console.log('PASS distinct Vienna Physics 2026 / Astronomy 2023 routes; astronomy semester plan 180 ECTS; no fictitious AT four-year degree');
