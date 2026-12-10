#!/usr/bin/env node
// Sync lazy-loadable data assets from their authoring modules (Faza 2b+).
// Every entry below is a JSON.stringify payload that used to ship inline in
// the HTML document; the client now fetches the generated file on demand.
// Run with --check in CI so asset and source can never drift apart.
import {readFile,writeFile,mkdir} from 'node:fs/promises';
import assert from 'node:assert/strict';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
const root=path.resolve(path.dirname(new URL(import.meta.url).pathname),'..');
const entries=[
 {file:'public/education/hg/school-plans-v1/hg-school-plans.json',schema:'mypocket-education-hg-school-paths/v1',source:'education_school_paths.mjs',pick:{plans:'HG_SCHOOL_PLANS',general:'HG_SCHOOL_GENERAL',sources:'HG_SCHOOL_SOURCES'}},
 {file:'public/education/math/depth-v1/math-depth.json',schema:'mypocket-education-math-depth/v1',source:'math_depth_courses.mjs',pick:{stages:'MATH_DEPTH_STAGES',enLower:'MATH_DEPTH_EN_LOWER',enUniversity:'MATH_DEPTH_EN_UNIVERSITY',englandY6:'ENGLAND_Y6_MATH_LESSONS',earlyYearBank:'MATH_EARLY_YEAR_BANK',france5e:'FRANCE_5E_MATH_UNITS'}},
 {file:'public/education/theory/entries-v1/theory-entries.json',schema:'mypocket-education-theory/v1',source:'education_theory.mjs',pick:{entries:'THEORY_ENTRIES'}},
 {file:'public/education/worldwide/schemes-v1/worldwide-schemes.json',schema:'mypocket-education-worldwide/v1',source:'education_worldwide_paths.mjs',pick:{schemes:'EDUCATION_WORLDWIDE_SCHEMES'}},
 {file:'public/education/exam/bank-v1/exam-bank.json',schema:'mypocket-education-exam-bank/v1',source:'exam_practice_bank.mjs',pick:{bank:'EXAM_LOCAL_BANK'}},
 {file:'public/education/hg/local-guides-v1/hg-local-guides.json',schema:'mypocket-education-hg-local-guides/v1',source:'education_hg_lessons.mjs',pick:{guides:'HG_LOCAL_GUIDES'}},
 {file:'public/education/hg/theme-v1/hg-theme.json',schema:'mypocket-education-hg-theme/v1',source:'education_hg_theme_guides.mjs',pick:{theme:'HG_THEME_DATA'}},
 {file:'public/education/science/physics-v1/physics-pack.json',schema:'mypocket-education-physics/v1',source:'physics_lazy_pack.mjs',pick:{'PHYSICS_ADVISORY_OER_SOURCES':'PHYSICS_ADVISORY_OER_SOURCES','PHYSICS_EUROPE_EXTRA_LESSONS':'PHYSICS_EUROPE_EXTRA_LESSONS','PHYSICS_PRIMARY_STRANDS':'PHYSICS_PRIMARY_STRANDS','PHYSICS_PRIMARY_SCAFFOLDS':'PHYSICS_PRIMARY_SCAFFOLDS','PHYSICS_UPPER_CASES':'PHYSICS_UPPER_CASES','PHYSICS_UPPER_CASES_EN':'PHYSICS_UPPER_CASES_EN','PHYSICS_GRADE6_FORMULAS':'PHYSICS_GRADE6_FORMULAS','PHYSICS_GRADE7_GUIDES':'PHYSICS_GRADE7_GUIDES','PHYSICS_GRADE8_GUIDES':'PHYSICS_GRADE8_GUIDES','PHYSICS_PRACTICAL_PROTOCOLS':'PHYSICS_PRACTICAL_PROTOCOLS','UNIVERSITY_PHYSICS_INQUIRY_BANK':'UNIVERSITY_PHYSICS_INQUIRY_BANK','PHYSICS_EUROPE_REFERENCE':'PHYSICS_EUROPE_REFERENCE','PHYSICS_EUROPE_REFERENCES':'PHYSICS_EUROPE_REFERENCES','PHYSICS_ADVISORY_TOPIC_SEQUENCES':'PHYSICS_ADVISORY_TOPIC_SEQUENCES','PHYSICS_COUNTRY_YEAR_SEQUENCES':'PHYSICS_COUNTRY_YEAR_SEQUENCES','PHYSICS_TOPIC_DATA':'PHYSICS_TOPICS','PHYSICS_LAW_GROUPS':'PHYSICS_LAWS_GROUPS','PHYSICS_SPECIALTY_DATA':'PHYSICS_SPECIALIZATIONS','PHYSICS_UNIVERSITY_PROFILES':'PHYSICS_UNIVERSITY_PROFILES','PHYSICS_UNIVERSITY_EHEA_SOURCE':'PHYSICS_UNIVERSITY_EHEA_SOURCE','PHYSICS_UNIVERSITY_ALL_COURSES':'PHYSICS_UNIVERSITY_ALL_COURSES','PHYSICS_UNIVERSITY_STUDIES':'PHYSICS_UNIVERSITY_STUDIES','PHYSICS_UNIVERSITY_CORE_UNITS':'PHYSICS_UNIVERSITY_CORE_UNITS','PHYSICS_UNIVERSITY_GRAPH_SPECS':'PHYSICS_UNIVERSITY_GRAPH_SPECS'}},
];
const check=process.argv.includes('--check');
for(const entry of entries){
 const mod=await import(pathToFileURL(path.join(root,entry.source)).href);
 const pack={schema:entry.schema};
 for(const [key,name] of Object.entries(entry.pick)){
  assert.ok(mod[name]!==undefined,entry.source+' is missing export '+name);
  pack[key]=mod[name];
 }
 const expected=JSON.stringify(pack)+'\n';
 const target=path.join(root,entry.file);
 if(check){
  const current=await readFile(target,'utf8').catch(()=>null);
  assert.equal(current,expected,entry.file+' is out of sync with '+entry.source+' — run: node scripts/build_lazy_data_json.mjs');
 }else{
  await mkdir(path.dirname(target),{recursive:true});
  await writeFile(target,expected);
  console.log('WROTE '+entry.file+' ('+Buffer.byteLength(expected)+' bytes)');
 }
}
console.log((check?'PASS lazy data assets in sync: ':'DONE ')+entries.length+' asset(s)');
