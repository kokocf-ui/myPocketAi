import assert from 'node:assert/strict';
import {mathCurriculumReadiness,MATH_CURRICULUM_SOURCE_REGISTRY} from './math_curriculum_readiness.mjs';
import {NETHERLANDS_MATH_SOURCES_2027,netherlandsMathUpperYears} from './math_netherlands_tracks_2027.mjs';
import {NETHERLANDS_WO_MATH_2027_SOURCE} from './math_netherlands_university_2027.mjs';
const audit=mathCurriculumReadiness();
assert.ok(audit.total>=600,'Audit all European school-year combinations, not just RO and England');
assert.ok(audit.rows.some(x=>x.country==='RO'&&x.grade==='5'&&x.stage==='lower'&&x.countryYearSpecific));
assert.equal(audit.fullyApproved,0,'Do not report a full Mathematics course closed without pedagogical acceptance');
const nlRows=audit.rows.filter(x=>x.country==='NL');
assert.equal(nlRows.length,36,'Audit the current NL primary, secondary, distinct-track and university-year rows');
assert.deepEqual(
 [nlRows.filter(x=>x.stage==='beginner').length,nlRows.filter(x=>x.stage==='lower').length,
  nlRows.filter(x=>x.stage==='medium').length,nlRows.filter(x=>x.stage==='advanced').length],
 [8,3,21,4],
 'Keep primary, lower secondary, distinct upper-secondary routes and advisory university phase separately inventoried'
);
assert.ok(nlRows.every(x=>!x.complete));
assert.ok(nlRows.filter(x=>x.stage==='beginner').every(x=>x.countryFrameworkIdentified&&!x.officialYearSourceMapped&&
 x.source===NETHERLANDS_MATH_SOURCES_2027.primary&&x.manualExample===null&&
 x.blockers.some(b=>b.includes('annual pacing'))));
assert.ok(nlRows.filter(x=>x.stage==='lower').every(x=>x.countryFrameworkIdentified&&!x.officialYearSourceMapped&&
 x.source===NETHERLANDS_MATH_SOURCES_2027.lowerSecondary));
const nlUpper=nlRows.filter(x=>x.stage==='medium');
assert.equal(nlUpper.length,netherlandsMathUpperYears().length);
assert.ok(nlUpper.every(x=>x.sourceLinkedRoute&&!x.officialYearSourceMapped&&
 x.source?.startsWith('https://www.examenblad.nl/2027/')&&
 x.manualExample?.startsWith('https://www.noordhoff.nl/')&&x.scope==='partial-source-review'),
 'Track/syllabus and textbook references are linked, not asserted as an exact annual curriculum map');
for(const grade of ['VMBO4-BB','VMBO4-KB','VMBO4-GLTL','HAVO4-A','HAVO4-B','HAVO4-D',
 'HAVO5-A','HAVO5-B','HAVO5-D','VWO4-A','VWO4-B','VWO4-C','VWO4-D',
 'VWO5-A','VWO5-B','VWO5-C','VWO5-D','VWO6-A','VWO6-B','VWO6-C','VWO6-D']){
 const route=netherlandsMathUpperYears().find(x=>x.id===grade);
 assert.ok(route,`Missing distinct NL route ${grade}`);
 const audited=nlUpper.find(x=>x.grade===grade);
 assert.ok(audited?.sourceLinkedRoute,`Missing source-linked audit route for ${grade}`);
 assert.equal(audited.complete,false);
}
const nlUniversity=nlRows.filter(x=>x.stage==='advanced');
for(const grade of ['1','2','3']){
 const row=nlUniversity.find(x=>x.grade===grade);
 assert.ok(row?.sourceLinkedRoute&&!row.officialYearSourceMapped&&row.source===NETHERLANDS_WO_MATH_2027_SOURCE);
 assert.equal(row.complete,false,'UU source reference is not a complete institutional course crosswalk');
}
const advisoryWO=nlUniversity.find(x=>x.grade==='4');
assert.equal(advisoryWO.officialYearSourceMapped,false);
assert.equal(advisoryWO.source,null);
assert.equal(advisoryWO.manualExample,null);
assert.equal(advisoryWO.scope,'unverified-advisory');
assert.equal(audit.readiness,'incomplete');
assert.ok(audit.rows.every(x=>x.blockers.length>0));
assert.equal(audit.yearSpecificCandidates,4,'Only four Romanian grade V–VIII source-reviewed annual outlines, not fully approved');
assert.equal(audit.partialSourceReviews,42,'Seven existing reviews plus 35 Netherlands framework/track/year references; none are fully approved');
const ro9=audit.rows.find(x=>x.country==='RO'&&x.stage==='medium'&&x.grade==='9-SCI');
assert.equal(ro9?.scope,'source-unit-reviewed-track-specific');
assert.equal(ro9?.lessonCount,35);
assert.equal(ro9?.units,4);
assert.ok(ro9?.manualExample.includes('booklet.ro'));
assert.ok(ro9?.source.includes('edu.ro'));
assert.equal(ro9?.complete,false);
const plIV=audit.rows.find(x=>x.country==='PL'&&x.grade==='IV'&&x.stage==='lower');
assert.ok(plIV?.officialYearSourceMapped);
assert.equal(plIV.scope,'partial-year-source-review');
assert.ok(plIV.source.includes('eli.gov.pl'));
assert.ok(plIV.manualExample.includes('podreczniki.men.gov.pl'));
assert.equal(plIV.complete,false);
for(const grade of ['Y3','Y4']){
 const row=audit.rows.find(x=>x.country==='GB-ENG'&&x.stage==='beginner'&&x.grade===grade);
 assert.ok(row?.officialYearSourceMapped,'DfE original annual lessons are actually routed');
 assert.ok(row.independentCourseSequence?.includes('thenational.academy'));
 assert.ok(row.blockers.some(b=>b.includes('bullet-to-lesson')),
  'A source reference is not an exhaustive annual textbook crosswalk');
 assert.equal(row.complete,false);
}
assert.ok(audit.rows.filter(x=>x.country==='RO'&&x.stage==='lower'&&['5','6','7','8'].includes(x.grade))
 .every(x=>x.scope==='national-crosswalk-review'&&!x.complete),
 'Romanian source-mapped annual outlines must not masquerade as pedagogically approved courses');
assert.ok(audit.rows.find(x=>x.country==='GB-ENG'&&x.stage==='beginner'&&x.grade==='Y6')
 ?.scope==='partial-year-source-review','England Year 6 is an incomplete statutory mapping');
assert.ok(audit.rows.filter(x=>x.country!=='NL'&&!(x.country==='RO'&&x.stage==='lower'&&['5','6','7','8'].includes(x.grade))&&
 !(x.country==='RO'&&x.stage==='medium'&&x.grade==='9-SCI')&&
 !(x.country==='PL'&&x.stage==='lower'&&x.grade==='IV')&&
 !(x.country==='GB-ENG'&&x.stage==='beginner'&&['Y3','Y4','Y6'].includes(x.grade))&&
 !(x.country==='GB-ENG'&&x.stage==='medium'&&['Y10','Y11'].includes(x.grade)))
 .every(x=>x.scope==='unverified-advisory'),
 'Other European school-years still use generic content and must be marked unverified');
assert.ok(MATH_CURRICULUM_SOURCE_REGISTRY.RO.grades5to8.startsWith('https://www.edu.ro/'));
assert.ok(MATH_CURRICULUM_SOURCE_REGISTRY['GB-ENG'].primary.startsWith('https://www.gov.uk/'));
for(const grade of ['Y10','Y11']){
 const row=audit.rows.find(x=>x.country==='GB-ENG'&&x.stage==='medium'&&x.grade===grade);
 assert.ok(row?.partialSourceReview&&!row.complete&&row.scope==='partial-year-source-review');
 assert.ok(row.blockers.some(x=>x.includes('not official Year 10/11')));
 assert.ok(row.source.includes('gov.uk'));
}
const byCountry=new Set(audit.rows.map(x=>x.country));
assert.ok(byCountry.size>=48);
console.log('MATHEMATICS NOT CLOSED:',audit.total,'country/year combinations,',audit.yearSpecificCandidates,
 'source-mapped annual candidates,',audit.partialSourceReviews,'partial country/year source references,',audit.fullyApproved,'fully approved. Technical green does not imply curriculum complete.');
