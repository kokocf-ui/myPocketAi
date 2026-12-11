// Mathematics national year packs use the Literature engine: same schema,
// loader ({subject:'math'}), renderer and shared reader. Romania: primary
// 1-4 (Matematică și explorarea mediului I-II, Matematică III-IV), high
// school 9-12 mathematics-informatics, university Licență I-III (selector
// years 1..3 -> uni-ba-1..3). Grades 5-8 and 9-SCI keep their existing course.
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {execFileSync} from 'node:child_process';
import {literatureLoadAuthoredCatalog,literatureLoadNationalYear} from './literature_authored_pack_loader.mjs';
import {literatureNationalYearMaterial} from './literature_national_authored_material.mjs';
import {MATH_NATIONAL_PACKS_SCRIPT} from './math_national_packs.mjs';
import {mathCountryStudyYears} from './math_country_grade_areas.mjs';
execFileSync(process.execPath,['scripts/build_literature_national_packs.mjs','--subject=math'],{stdio:'pipe'});
const read=p=>readFile(new URL(p,import.meta.url),'utf8');
const catalog=JSON.parse(await read('./public/education/math/authored/catalog.json'));
assert.ok(catalog.years.length>=1);
const urls=[];
const fetcher=async url=>{urls.push(url);const path=url.replace('/education/','./public/education/');return {ok:true,json:async()=>JSON.parse(await read(path))}};
const {catalog:loaded}=await literatureLoadAuthoredCatalog({subject:'math',storage:null,fetcher});
assert.equal(urls[0],'/education/math/authored/catalog.json');
const allowedBy={AT:{beginner:['1','2','3','4'],lower:['5','6','7','8'],medium:['9','10','11','12'],advanced:['uni-ba-1','uni-ba-2','uni-ba-3']},RO:{beginner:['1','2','3','4'],lower:['5','6','7','8'],medium:['9','10','11','12'],advanced:['uni-ba-1','uni-ba-2','uni-ba-3']},
 // Germany (Hessen KC Primarstufe / Sek I Gymnasium G9 / KCGO), written in German.
 DE:{beginner:['1','2','3','4'],lower:['5','6','7','8','9','10'],medium:['11','12','13'],advanced:['uni-ba-1','uni-ba-2','uni-ba-3']},
 // France (BO cycles 2/3/4, lycée 2nde/1re spé/Terminale spé, Licence Sorbonne), written in French.
 FR:{beginner:['CP','CE1','CE2','CM1','CM2'],lower:['6e','5e','4e','3e'],medium:['2nde','1re','terminale'],advanced:['uni-ba-1','uni-ba-2','uni-ba-3']},
 // Italy (Indicazioni nazionali DM 221/2025, DM 254/2012, DM 211/2010, Sapienza Matematica), written in Italian.
 IT:{beginner:['P1','P2','P3','P4','P5'],lower:['M1','M2','M3'],medium:['S1','S2','S3','S4','S5'],advanced:['uni-ba-1','uni-ba-2','uni-ba-3']},
 // Spain (RD 157/2022 LOMLOE), written in Spanish.
 ES:{beginner:['P1','P2','P3','P4','P5','P6'],lower:['ESO1','ESO2','ESO3','ESO4'],medium:['B1','B2'],advanced:['uni-ba-1','uni-ba-2','uni-ba-3']},
 // Poland (MEN podstawa programowa 2026), written in Polish.
 PL:{beginner:['I','II','III','IV'],lower:['V','VI','VII','VIII'],medium:['L1','L2','L3','L4'],advanced:['uni-ba-1','uni-ba-2','uni-ba-3']},
 // Moldova (MECC curricula): primar 1-4, gimnaziu 5-9, liceu 10-12, Licență.
 MD:{beginner:['1','2','3','4'],lower:['5','6','7','8','9'],medium:['10','11','12'],advanced:['uni-ba-1','uni-ba-2','uni-ba-3']},
 // England (National Curriculum): Mathematics Y1-Y13.
 'GB-ENG':{beginner:['Y1','Y2','Y3','Y4','Y5','Y6'],lower:['Y7','Y8','Y9'],medium:['Y10','Y11','Y12','Y13']}};
let lessons=0;
for(const entry of loaded.years){
 const allowed=allowedBy[entry.country];
 assert.ok(allowed,'national Math pack country: '+entry.country);
 assert.ok(allowed[entry.stage]?.includes(entry.grade),entry.country+' Math pack year: '+entry.stage+' '+entry.grade);
 const lang=entry.country==='RO'||entry.country==='MD'?'ro':entry.country==='GB-ENG'?'en':entry.country==='FR'?'fr':entry.country==='IT'?'it':entry.country==='ES'?'es':entry.country==='PL'?'pl':'de';
 const pack=await literatureLoadNationalYear(entry,lang,{subject:'math',storage:null,fetcher});
 assert.ok(urls.at(-1).startsWith('/education/math/authored/'+entry.country+'/'));
 assert.ok(pack.units.length>=2&&Object.keys(pack.chapters).length>=(entry.country==='RO'?30:24),'lessons per year: '+entry.grade);
 assert.match(pack.labels[0],entry.country==='RO'||entry.country==='MD'?/Matematic/:entry.country==='GB-ENG'?/Mathematics/:entry.country==='FR'?/Mathématiques/:entry.country==='IT'?/Matematica/:entry.country==='ES'?/Matemáticas/:entry.country==='PL'?/Matematyka/:/Mathematik/);
 for(const key of Object.keys(pack.chapters)){
  const row=pack.chapters[key][lang];lessons++;
  if(entry.country==='RO')assert.ok(row.steps.at(-1).startsWith('Greșeala frecventă'),'last step is the common mistake: '+row.title);
  const m=literatureNationalYearMaterial({pack,country:entry.country,stage:entry.stage,grade:entry.grade,topicKey:key,mode:'test'});
  assert.ok(m.text.includes(row.answers[4]),'test shows answers');
  const l=literatureNationalYearMaterial({pack,country:entry.country,stage:entry.stage,grade:entry.grade,topicKey:key,mode:'lesson'});
  assert.ok(l.text.includes(row.steps[0]),'lesson shows the step-by-step explanation');
 }
}
const index=await read('./index.js');
assert.match(index,/\$\{EDUCATION_NATIONAL_SUBJECT_PACKS_SCRIPT\}\n\$\{MATH_NATIONAL_PACKS_SCRIPT\}\n/);
assert.match(index,/\(stage==='branches'\|\|stage==='national-lesson'\)&&typeof mathNationalRender==='function'&&mathNationalRender\(stage,host\)/,'year opens the national pack first, generic branches as fallback');
assert.match(index,/if\(stage==='national-lesson'\)return mathJourneyShowChoices\('branches'\)/,'Back from a lesson returns to the lesson list');
for(const name of ['mathNationalKey','mathNationalLabel','mathNationalButton','mathNationalRender'])
 assert.ok(MATH_NATIONAL_PACKS_SCRIPT.includes('var '+name+'=function '+name+'('),'bundler-safe var emission: '+name);
assert.match(MATH_NATIONAL_PACKS_SCRIPT,/literatureLoadAuthoredCatalog\(\{subject:'math'\}\)/);
assert.match(MATH_NATIONAL_PACKS_SCRIPT,/eduNationalShowMaterial\(row\.title,material\.text,out,pack\.language\)/,'shared reader');
assert.match(MATH_NATIONAL_PACKS_SCRIPT,/'uni-ba-'\+raw/,'university selector years map to uni-ba packs');
new Function(MATH_NATIONAL_PACKS_SCRIPT);
const uni=mathCountryStudyYears({country:'RO',stage:'advanced'});
assert.deepEqual(uni.map(y=>y.id),['1','2','3']);
assert.match(uni[0].ro,/Licență Matematică · anul I$/);
const medium=mathCountryStudyYears({country:'RO',stage:'medium',years:['9','10','11','12'].map(id=>({id}))});
assert.ok(medium.some(y=>y.id==='9'&&/Matematică-informatică/.test(y.ro))&&medium.some(y=>y.id==='9-SCI'),'grade 9: mate-info pack + science track kept');
console.log('PASS Math national packs:',loaded.years.map(y=>y.grade).join(', '),'('+lessons+' lessons) — Literature engine, shared reader, generic branches kept');
