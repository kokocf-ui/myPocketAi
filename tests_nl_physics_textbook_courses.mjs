import assert from 'node:assert/strict';
import vm from 'node:vm';
import frontend from './index.js';
import { dutchPhysicsCourse, dutchPhysicsTopics, dutchPhysicsYearGroups, dutchPhysicsLesson, NL_PHYSICS_COURSE_SCRIPT } from './physics_nl_textbook_courses.mjs';

const groups=dutchPhysicsYearGroups();
assert.deepEqual(groups.map(x=>x.track),['vmbo-bk-nask','vmbo-th-nask','havo-vwo-nask','vwo-gym-nask','vmbo-nask1','havo','vwo']);
for(const track of ['vmbo-bk-nask','vmbo-th-nask','havo-vwo-nask','vwo-gym-nask','vmbo-nask1','havo','vwo']){
 const group=groups.find(x=>x.track===track);
 for(const year of group.years){
  const course=dutchPhysicsCourse({track,grade:year.id});
  assert.ok(course,`${track} ${year.id} route exists`);
  assert.ok(course.lessons.length>=5,`${track} ${year.id} has annual chapter coverage`);
  assert.ok(course.lessons.every(x=>x.title&&x.focus&&x.lesson&&x.formula&&x.example&&x.practice&&x.source),`${track} ${year.id} lessons have original study material and provenance`);
  assert.equal(dutchPhysicsTopics({track,grade:year.id}).length,course.lessons.length);
  assert.equal(dutchPhysicsLesson({track,grade:year.id,topic:course.lessons[0].id}).title,course.lessons[0].title);
 }
}
for(const track of ['vmbo-bk-nask','vmbo-th-nask','havo-vwo-nask','vwo-gym-nask']){
 assert.deepEqual(groups.find(x=>x.track===track).years.map(x=>x.id),['1-2'],`${track} preserves the combined manual range`);
 assert.equal(dutchPhysicsCourse({track,grade:'1'}),null,`${track} must not invent a separate year 1`);
 assert.equal(dutchPhysicsCourse({track,grade:'2'}),null,`${track} must not invent a separate year 2`);
 assert.ok(dutchPhysicsCourse({track,grade:'1-2'}));
 assert.match(groups.find(x=>x.track===track).ro,/manual|repere/i,`${track} is clearly identified as textbook reference`);
}
assert.equal(dutchPhysicsCourse({track:'vmbo-bk-nask',grade:'1-2'}).lessons.length,8);
assert.ok(dutchPhysicsCourse({track:'vmbo-bk-nask',grade:'1-2'}).lessons.slice(0,2).every(x=>x.sections.length>0),'basis/kader excerpt has subsections confirmed in the publisher preview');
assert.ok(dutchPhysicsCourse({track:'vmbo-bk-nask',grade:'1-2'}).lessons.slice(2).every(x=>x.sections.length===0),'do not invent publisher-confirmed subsection lists absent from the accessible excerpt');
assert.ok(dutchPhysicsCourse({track:'vmbo-th-nask',grade:'1-2'}).lessons.every(x=>x.sections.length>0),'vmbo-t/havo chapters have their listed subsections');
assert.equal(dutchPhysicsCourse({track:'integrated-nask',grade:'1-2'}),null,'do not expose an undifferentiated school route');
assert.match(dutchPhysicsCourse({track:'vmbo-bk-nask',grade:'1-2'}).source,/publitas\.com\/noordhoff-uitgevers-vo/);
assert.match(dutchPhysicsCourse({track:'vmbo-th-nask',grade:'1-2'}).source,/lesboeken\/17293-overal-nask/);
assert.match(dutchPhysicsCourse({track:'havo-vwo-nask',grade:'1-2'}).source,/leerboek-1-2-havovwo-5/);
assert.match(dutchPhysicsCourse({track:'vwo-gym-nask',grade:'1-2'}).source,/leerboek-1-2-vwogymnasium-5/);
const gymCourse=dutchPhysicsCourse({track:'vwo-gym-nask',grade:'1-2'});
assert.match(gymCourse.lessons[1].title,/gebogen spiegels/);
assert.match(gymCourse.lessons[3].title,/snelheid op een tijdstip/);
assert.match(gymCourse.lessons[6].formula,/cos θ/);
assert.match(gymCourse.lessons[7].formula,/f = 1\/T/);
assert.deepEqual(dutchPhysicsCourse({track:'havo-vwo-nask',grade:'1-2'}).lessons[1].sections,['Licht en zicht','Spiegels','Lichtbundels','Kleuren maken','Kleuren zien','Zien via spiegels']);
assert.equal(dutchPhysicsCourse({track:'vmbo-kgt-nask',grade:'1-2'}),null,'do not expose a school track without a confirmed table of contents');
assert.match(dutchPhysicsCourse({track:'vmbo-nask1',grade:'3'}).lessons[0].title,/Licht en beeld/);
assert.deepEqual(dutchPhysicsCourse({track:'vmbo-nask1',grade:'3'}).lessons[0].sections,['Licht en schaduw','Spiegels','Lenzen','Ogen en brillen','Licht en kleur']);
assert.match(dutchPhysicsCourse({track:'vmbo-nask1',grade:'4'}).lessons.at(-2).title,/Veiligheid en verkeer/);
assert.deepEqual(dutchPhysicsCourse({track:'vmbo-nask1',grade:'4'}).lessons.at(-1).sections,['Leervaardigheden bij NaSk1','Stoffen en materialen','Geluid','Verbranden en verwarmen','Krachten','Kracht en beweging','Elektrische energie']);
assert.equal(dutchPhysicsCourse({track:'havo',grade:'3'}).lessons.length,8);
assert.deepEqual(dutchPhysicsCourse({track:'vwo',grade:'3'}).lessons[1].sections,['Elektriciteit en lading','Weerstand','Serie en parallel','Energie en vermogen','Elektromagnetisme']);
assert.notDeepEqual(dutchPhysicsCourse({track:'havo',grade:'3'}).lessons[4].sections,dutchPhysicsCourse({track:'vwo',grade:'3'}).lessons[4].sections,'HAVO and VWO optics remain individually textbook-mapped');
assert.equal(dutchPhysicsCourse({track:'havo',grade:'4'}).lessons.length,6);
assert.equal(dutchPhysicsCourse({track:'havo',grade:'5'}).lessons.length,6);
assert.equal(dutchPhysicsCourse({track:'vwo',grade:'4'}).lessons.length,6);
assert.equal(dutchPhysicsCourse({track:'vwo',grade:'5'}).lessons.length,5,'do not invent a VWO 5 finale chapter absent from its textbook');
assert.deepEqual(dutchPhysicsCourse({track:'vwo',grade:'6'}).lessons[0].sections,['Elektrische kracht en lading','Elektrisch veld','Energie en spanning']);
assert.match(dutchPhysicsCourse({track:'vwo',grade:'6'}).lessons[0].title,/Elektrisch veld/);
for(const [track,grade,chapterCount] of [['havo-vwo-nask','1-2',8],['vwo-gym-nask','1-2',8],['vmbo-nask1','3',7],['vmbo-nask1','4',7],['havo','3',8],['havo','4',6],['havo','5',6],['vwo','3',8],['vwo','4',6],['vwo','5',5],['vwo','6',5]]){
 const chapters=dutchPhysicsCourse({track,grade}).lessons;
 assert.equal(chapters.length,chapterCount,`${track} ${grade} matches the identified book's chapter count`);
 if(track==='vmbo-bk-nask'){
  assert.ok(chapters.slice(0,2).every(chapter=>chapter.sections.length>0),`${track} ${grade} exposes only the subsection lists present in the publisher preview`);
  assert.ok(chapters.slice(2).every(chapter=>chapter.sections.length===0),`${track} ${grade} does not mislabel inferred outlines as source-confirmed contents`);
 }else assert.ok(chapters.every(chapter=>chapter.sections.length>0),`${track} ${grade} chapter lessons expose their source-confirmed subsections`);
}
assert.match(dutchPhysicsCourse({track:'vwo',grade:'6'}).source,/third-party/);
assert.match(NL_PHYSICS_COURSE_SCRIPT,/dutchPhysicsCourse/);
assert.equal(dutchPhysicsCourse({track:'vmbo-nask1',grade:'5'}),null);
const html=await (await frontend.fetch(new Request('https://nl-physics.test/'))).text();
const script=html.match(/<script>([\s\S]*?)<\/script>/)?.[1]||'';
new vm.Script(script);
for(const text of ['dutchPhysicsYearGroups','dutchPhysicsLesson','textbookSections','Subsections confirmed by the textbook contents','HAVO/VWO klas 3 means the third year of secondary school','VMBO · NaSk1 KGT','VMBO-BK · NaSk integrat','VMBO-T/HAVO · NaSk integrat','HAVO/VWO · NaSk integrat','VWO/Gymnasium · NaSk integrat','handboekreferentie','JoJoSchool','nlJointDegree','routeId:scienceJourney.universityRoute','not a national curriculum for all Dutch universities'])assert.ok(script.includes(text),`client bundle includes ${text}`);
console.log('NL textbook-aligned physics courses and client integration: OK');
