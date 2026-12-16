// Physics / Chemistry / Biology national year packs use the Literature engine:
// same schema, loader ({subject}), renderer and shared reader. They draw the
// Sciences "topics" screen of a year; years without a pack keep the existing
// chapters. Romania: Biology primary = Științe ale naturii III–IV (grades I–II
// are covered by Matematică și explorarea mediului in the Math packs).
import assert from 'node:assert/strict';
import {readFile,access} from 'node:fs/promises';
import {execFileSync} from 'node:child_process';
import {literatureLoadAuthoredCatalog,literatureLoadNationalYear} from './literature_authored_pack_loader.mjs';
import {literatureNationalYearMaterial} from './literature_national_authored_material.mjs';
import {SCIENCE_NATIONAL_PACKS_SCRIPT} from './science_national_packs.mjs';
const read=p=>readFile(new URL(p,import.meta.url),'utf8');
const exists=p=>access(new URL(p,import.meta.url)).then(()=>true,()=>false);
// Germany (Hessen G9 Stundentafel + KCGO; Bachelor years from Goethe-Universität
// Frankfurt) — only the years in which the subject is taught.
const allowedByCountry={
 // Austria: school Physics 6-12 plus Universität Wien Bachelor Physik study
 // years (033 676, Version 2026) and the university-only Bachelor Astronomie
 // (033 661, Version 2023).
 AT:{physics:{lower:['6','7','8'],medium:['9','10','11','12'],advanced:['uni-ba-1','uni-ba-2','uni-ba-3']},
  // Chemie: only 4. Klasse (8. Schulstufe) and AHS-Oberstufe 7./8. Klasse
  // (11./12. Schulstufe); Universität Wien BA Chemie 033 662 (Version 2024).
  chemistry:{lower:['8'],medium:['11','12'],advanced:['uni-ba-1','uni-ba-2','uni-ba-3']},
  // Biologie: every Unterstufe class (5.-8.) and the AHS-Oberstufe (9.-12.);
  // Universität Wien BA Biologie 033 630 (Version 2015).
  biology:{lower:['5','6','7','8'],medium:['9','10','11','12'],advanced:['uni-ba-1','uni-ba-2','uni-ba-3']},
  astronomy:{advanced:['uni-ba-1','uni-ba-2','uni-ba-3']}},
 RO:{
  physics:{lower:['6','7','8'],medium:['9','10','11','12']},
  chemistry:{lower:['7','8'],medium:['9','10','11','12']},
  biology:{beginner:['3','4'],lower:['5','6','7','8'],medium:['9','10','11','12']}
 },
 DE:{
  physics:{lower:['7','8','9','10'],medium:['11','12','13'],advanced:['uni-ba-1','uni-ba-2','uni-ba-3']},
  chemistry:{lower:['8','9','10'],medium:['11','12','13'],advanced:['uni-ba-1','uni-ba-2','uni-ba-3']},
  biology:{lower:['5','6','7','10'],medium:['11','12','13'],advanced:['uni-ba-1','uni-ba-2','uni-ba-3']}
 },
 // France: physique-chimie split into Physics/Chemistry (cycle 4 BO 31/2020, lycée BO 2019);
 // Biology = Sciences et technologie CM1/CM2/6e (BO 24/2026) + SVT 5e-Terminale; Sorbonne Licences.
 FR:{
  physics:{lower:['5e','4e','3e'],medium:['2nde','1re','terminale'],advanced:['uni-ba-1','uni-ba-2','uni-ba-3']},
  chemistry:{lower:['5e','4e','3e'],medium:['2nde','1re','terminale'],advanced:['uni-ba-1','uni-ba-2','uni-ba-3']},
  biology:{beginner:['CM1','CM2'],lower:['6e','5e','4e','3e'],medium:['2nde','1re','terminale'],advanced:['uni-ba-1','uni-ba-2','uni-ba-3']}
 },
 // Italy: Fisica/Chimica in Scienze della natura M1-M3 then licei S1-S5 (DM 211/2010); Biologia from Scienze P1-P5; Sapienza Lauree in Fisica/Scienze Chimiche/Scienze Biologiche anni 1..3.
 IT:{
  physics:{lower:['M1','M2','M3'],medium:['S1','S2','S3','S4','S5'],advanced:['uni-ba-1','uni-ba-2','uni-ba-3']},
  chemistry:{lower:['M1','M2','M3'],medium:['S1','S2','S3','S4','S5'],advanced:['uni-ba-1','uni-ba-2','uni-ba-3']},
  biology:{beginner:['P1','P2','P3','P4','P5'],lower:['M1','M2','M3'],medium:['S1','S2','S3','S4','S5'],advanced:['uni-ba-1','uni-ba-2','uni-ba-3']}
 },
 // Spain (RD 157/2022 LOMLOE): Ciencias P1-P6, Ciencias naturales ESO 1-4, Física/Química/Biología Bachillerato 1-2.
 ES:{
  physics:{beginner:['P1','P2','P3','P4','P5','P6'],lower:['ESO1','ESO2','ESO3','ESO4'],medium:['B1','B2'],advanced:['uni-ba-1','uni-ba-2','uni-ba-3']},
  chemistry:{beginner:['P1','P2','P3','P4','P5','P6'],lower:['ESO1','ESO2','ESO3','ESO4'],medium:['B1','B2'],advanced:['uni-ba-1','uni-ba-2','uni-ba-3']},
  biology:{beginner:['P1','P2','P3','P4','P5','P6'],lower:['ESO1','ESO2','ESO3','ESO4'],medium:['B1','B2'],advanced:['uni-ba-1','uni-ba-2','uni-ba-3']}
 },
 // Poland (MEN podstawa programowa 2026): classes I-VIII, Liceum L1-L4, Licencjat.
 PL:{
  physics:{beginner:['I','II','III','IV'],lower:['V','VI','VII','VIII'],medium:['L1','L2','L3','L4'],advanced:['uni-ba-1','uni-ba-2','uni-ba-3']},
  chemistry:{beginner:['I','II','III','IV'],lower:['V','VI','VII','VIII'],medium:['L1','L2','L3','L4'],advanced:['uni-ba-1','uni-ba-2','uni-ba-3']},
  biology:{beginner:['I','II','III','IV'],lower:['V','VI','VII','VIII'],medium:['L1','L2','L3','L4'],advanced:['uni-ba-1','uni-ba-2','uni-ba-3']}
 },
 MD:{
  physics:{beginner:['1','2','3','4'],lower:['5','6','7','8','9'],medium:['10','11','12'],advanced:['uni-ba-1','uni-ba-2','uni-ba-3']},
  chemistry:{beginner:['1','2','3','4'],lower:['5','6','7','8','9'],medium:['10','11','12'],advanced:['uni-ba-1','uni-ba-2','uni-ba-3']},
  biology:{beginner:['1','2','3','4'],lower:['5','6','7','8','9'],medium:['10','11','12'],advanced:['uni-ba-1','uni-ba-2','uni-ba-3']}
 },
 'GB-ENG':{
  physics:{lower:['Y7','Y8','Y9'],medium:['Y10','Y11','Y12','Y13']},
  chemistry:{lower:['Y7','Y8','Y9'],medium:['Y10','Y11','Y12','Y13']},
  biology:{lower:['Y7','Y8','Y9'],medium:['Y10','Y11','Y12','Y13']}
 },
};
const LANG={AT:'de',RO:'ro',MD:'ro','GB-ENG':'en',DE:'de',FR:'fr',IT:'it',ES:'es',PL:'pl'};
// Astronomy exists only at university level (Universität Wien 033 661); the
// other science subjects also cover school years, so they keep their school
// assertions below.
const allowed=allowedByCountry.RO;
const summary=[];let lessons=0;
for(const subject of Object.keys(allowed)){
 if(!await exists('./public/education/'+subject+'/authored/catalog.json'))continue;
 execFileSync(process.execPath,['scripts/build_literature_national_packs.mjs','--subject='+subject],{stdio:'pipe'});
 const urls=[];
 const fetcher=async url=>{urls.push(url);const path=url.replace('/education/','./public/education/');return {ok:true,json:async()=>JSON.parse(await read(path))}};
 const {catalog}=await literatureLoadAuthoredCatalog({subject,storage:null,fetcher});
 assert.equal(urls[0],'/education/'+subject+'/authored/catalog.json');
 for(const entry of catalog.years){
  const cc=entry.country,lang=LANG[cc];
  assert.ok(allowedByCountry[cc],subject+': unexpected country '+cc);
  assert.ok(allowedByCountry[cc][subject]?.[entry.stage]?.includes(entry.grade),subject+': unexpected year '+cc+' '+entry.stage+' '+entry.grade);
  const pack=await literatureLoadNationalYear(entry,lang,{subject,storage:null,fetcher});
  assert.ok(urls.at(-1).startsWith('/education/'+subject+'/authored/'+cc+'/'));
  assert.equal(pack.language,lang);
  // School packs follow one lesson per textbook unit (RO 30, others 24+);
  // university years are module-based and hold 8-20 lessons per study year.
  const minLessons=entry.stage==='advanced'?8:(cc==='RO'?30:24);
  assert.ok(pack.units.length>=2&&Object.keys(pack.chapters).length>=minLessons,'lessons per year: '+subject+' '+cc+' '+entry.grade);
  if(subject==='biology'&&entry.stage==='beginner')assert.match(pack.labels[0],cc==='FR'?/Sciences et technologie/:cc==='IT'?/Scienze della natura/:cc==='ES'?/Ciencias naturales/:cc==='PL'?/Biologia/:cc==='MD'?/Biologie/:/Științe ale naturii/);
  for(const key of Object.keys(pack.chapters)){
   const row=pack.chapters[key][lang];lessons++;
   if(cc==='RO')assert.ok(row.steps.at(-1).startsWith('Greșeala frecventă'),'last step is the common mistake: '+row.title);
   const m=literatureNationalYearMaterial({pack,country:cc,stage:entry.stage,grade:entry.grade,topicKey:key,mode:'test'});
   assert.ok(m.text.includes(row.answers[4]),'test shows answers');
   const l=literatureNationalYearMaterial({pack,country:cc,stage:entry.stage,grade:entry.grade,topicKey:key,mode:'lesson'});
   assert.ok(l.text.includes(row.steps[0]),'lesson shows the step-by-step explanation');
  }
  summary.push(subject+' '+(cc==='RO'?'':cc+' ')+entry.grade);
 }
}
assert.ok(summary.includes('biology 3')&&summary.includes('biology 4'),'Științe ale naturii III–IV published');
// Astronomy: university only. The pack must load through the same engine and
// carry study-year labels ("Bachelor Astronomie, N. Studienjahr"), not grades.
{
 const urls=[];
 const fetcher=async url=>{urls.push(url);return {ok:true,json:async()=>JSON.parse(await read('./public'+url))}};
 const {catalog}=await literatureLoadAuthoredCatalog({subject:'astronomy',storage:null,fetcher});
 assert.equal(urls[0],'/education/astronomy/authored/catalog.json');
 assert.deepEqual(catalog.years.map(y=>y.country+':'+y.stage+':'+y.grade).sort(),
  ['AT:advanced:uni-ba-1','AT:advanced:uni-ba-2','AT:advanced:uni-ba-3']);
 let astroLessons=0;
 for(const entry of catalog.years){
  assert.equal(entry.country,'AT');
  const pack=await literatureLoadNationalYear(entry,'de',{subject:'astronomy',storage:null,fetcher});
  assert.match(pack.source,/BA_Astronomie_Version2023\.pdf$/,'cited curriculum document');
  assert.match(pack.sourceTitle,/033 661/,'cited curriculum number');
  assert.match(pack.sourceTitle,/empfohlenen Studienverlauf/,'study-year split follows the recommended plan');
  assert.match(pack.labels[0],/Universität Wien · Bachelor, [123]\. Studienjahr/);
  const keys=Object.keys(pack.chapters);
  assert.ok(keys.length>=8&&keys.length<=20,'university year lesson range: '+keys.length);
  assert.deepEqual(pack.units.flatMap(u=>u.keys),keys,'every lesson in exactly one unit');
  for(const key of keys){
   const row=pack.chapters[key].de;astroLessons++;
   assert.equal(row.test.length,5);assert.equal(row.answers.length,5);assert.equal(row.exercises.length,5);
   const lesson=literatureNationalYearMaterial({pack,country:'AT',stage:entry.stage,grade:entry.grade,topicKey:key,mode:'lesson'});
   assert.ok(lesson.text.includes(row.steps[0]));
  }
  summary.push('astronomy AT '+entry.grade);
 }
 lessons+=astroLessons;
 assert.equal(astroLessons,27,'27 authored astronomy university lessons');
}
const index=await read('./index.js');
assert.match(index,/\$\{MATH_NATIONAL_PACKS_SCRIPT\}\n\$\{SCIENCE_NATIONAL_PACKS_SCRIPT\}\n/);
assert.match(index,/\(stage==='topics'\|\|stage==='national-lesson'\)&&typeof scienceNationalRender==='function'&&scienceNationalRender\(stage,host\)/,'year opens the national pack first, generic chapters as fallback');
assert.match(index,/else if\(current==='national-lesson'\)scienceJourney\.stage='topics';/,'Back from a lesson returns to the lesson list');
assert.match(index,/country==='RO'&&band\.schoolStage==='primary'&&(?:scienceJourney\.subject|subject)==='biology'\)\n\s*years=years\.filter\(entry=>\['3','4'\]\.includes/,'RO Biology primary shows only grades III–IV');
for(const name of ['scienceNationalKey','scienceNationalLabel','scienceNationalButton','scienceNationalRender'])
 assert.ok(SCIENCE_NATIONAL_PACKS_SCRIPT.includes('var '+name+'=function '+name+'('),'bundler-safe var emission: '+name);
assert.match(SCIENCE_NATIONAL_PACKS_SCRIPT,/literatureLoadAuthoredCatalog\(\{subject:key\.subject\}\)/);
assert.match(SCIENCE_NATIONAL_PACKS_SCRIPT,/eduNationalShowMaterial\(row\.title,material\.text,out,pack\.language\)/,'shared reader');
assert.ok(!/mathJourney|MATH_NATIONAL/.test(SCIENCE_NATIONAL_PACKS_SCRIPT),'no Math state leaks into Sciences');
new Function(SCIENCE_NATIONAL_PACKS_SCRIPT);
console.log('PASS Science national packs:',summary.join(', '),'('+lessons+' lessons) — Literature engine, shared reader, generic chapters kept');
