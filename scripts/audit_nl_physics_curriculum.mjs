import { dutchPhysicsCourse, dutchPhysicsYearGroups } from '../physics_nl_textbook_courses.mjs';
import { PHYSICS_NL_UVA_VU_COURSES } from '../physics_university_nl.mjs';

// Inventory only. Counts, word lengths and empty table-of-contents mappings are
// structural evidence; none of them prove curricular or pedagogical completion.
const rows=[];
for(const group of dutchPhysicsYearGroups()){
 for(const year of group.years){
  const course=dutchPhysicsCourse({track:group.track,grade:year.id});
  const missingSections=course.lessons.filter(x=>!x.sections?.length).map(x=>x.title);
  rows.push({kind:'school-editorial-route',track:group.track,grade:year.id,modules:course.lessons.length,
   modulesWithListedSections:course.lessons.length-missingSections.length,
   modulesWithoutListedSections:missingSections,
   lessonCharacterCounts:course.lessons.map(x=>({title:x.title,characters:x.lesson.length,words:x.lesson.trim().split(/\s+/).length}))});
 }
}
rows.push({kind:'university-institution-example',track:'NL-UVA-VU',academicYear:'2026-2027',modules:PHYSICS_NL_UVA_VU_COURSES.length,
 components:PHYSICS_NL_UVA_VU_COURSES.reduce((n,x)=>n+x.components.length,0),
 averageChars:{focus:average(PHYSICS_NL_UVA_VU_COURSES.map(x=>x.focusEn.length)),example:average(PHYSICS_NL_UVA_VU_COURSES.map(x=>x.exampleEn.length)),exercise:average(PHYSICS_NL_UVA_VU_COURSES.map(x=>x.exerciseEn.length))},
 note:'These period summaries, one example and one exercise per module are not full university courses or a national curriculum.'});
console.log(JSON.stringify({scope:'Dutch lower-/upper-secondary textbook editorial routes plus one named university programme example; inventory, not completeness certification',rows},null,2));
function average(values){return Math.round(values.reduce((sum,n)=>sum+n,0)/values.length)}
