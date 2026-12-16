import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {LIT_EU_PROGRAMS} from './literature_curriculum_europe.mjs';
import {LIT_NATIONAL_PACK_YEARS} from './literature_europe_client_lazy.mjs';
import {NETHERLANDS_SCHOOL_YEARS,NETHERLANDS_EDUCATION_SOURCES} from './education_netherlands_path.mjs';
import authoredCatalog from './public/education/literature/authored/catalog.json' with {type:'json'};
import {EDUCATION_AUTHORED_YEARS,educationSubjectYearVisible} from './education_teaching_years.mjs';
import {NATIONAL_PACK_PARTS,packVersion} from './scripts/build_literature_national_packs.mjs';
import {literatureLoadAuthoredCatalog,literatureLoadNationalYear} from './literature_authored_pack_loader.mjs';
import {literatureNationalYearMaterial} from './literature_national_authored_material.mjs';
import {literatureTracksForGrade} from './literature_school_streams.mjs';

const root=new URL('./public/education/literature/authored/NL/',import.meta.url);
const indexUrl=new URL('./literature_task_ui.mjs',import.meta.url);
const indexSource=await readFile(new URL('./index.js',import.meta.url),'utf8');
const taskUiSource=await readFile(indexUrl,'utf8');
const authoredYears=authoredCatalog.years.filter(row=>row.country==='NL');
const pathFor=grade=>new URL(`nl-${String(grade).toLowerCase()}.json`,root);

function extractFunction(source,name){
 const start=source.indexOf(`function ${name}(`);
 assert.notEqual(start,-1,`missing function ${name}`);
 let brace=source.indexOf('{',start),depth=0,quote='',escaped=false;
 for(let i=brace;i<source.length;i++){
  const ch=source[i];
  if(quote){
   if(escaped)escaped=false;
   else if(ch==='\\')escaped=true;
   else if(ch===quote)quote='';
   continue;
  }
  if(ch==='"'||ch==="'"||ch==='`'){quote=ch;continue;}
  if(ch==='{')depth++;
  else if(ch==='}'&&--depth===0)return source.slice(start,i+1);
 }
 throw new Error(`unterminated ${name}`);
}

test('Netherlands native Dutch years use canonical worldwide IDs and show only authored years',async()=>{
 const expected={
  beginner:NETHERLANDS_SCHOOL_YEARS.beginner.map(row=>row.id),
  lower:NETHERLANDS_SCHOOL_YEARS.lower.map(row=>row.id),
  medium:NETHERLANDS_SCHOOL_YEARS.medium.map(row=>row.id)
 };
 assert.deepEqual(LIT_NATIONAL_PACK_YEARS.NL,expected);
 for(const [level,ids] of Object.entries(expected)){
  const listed=authoredYears.filter(row=>row.stage===level).map(row=>row.grade);
  const visible=ids.filter(id=>educationSubjectYearVisible('NL','literature',id));
  assert.deepEqual(listed,ids,`every listed ${level} year has an authored pack`);
  assert.deepEqual(visible,ids,`only catalog-backed ${level} years are visible`);
 }
 assert.equal(authoredYears.length,14);
 assert.deepEqual(new Set(authoredYears.map(row=>row.grade)).size,14);
 assert.deepEqual(EDUCATION_AUTHORED_YEARS.literature.NL,authoredYears.map(row=>row.grade));
 assert.ok(authoredYears.some(row=>row.grade==='G1'));
 assert.equal(authoredYears.some(row=>row.grade==='1'),false);
});

test('NL picker profile uses canonical IDs and resolves them to Dutch school-year labels',async()=>{
 const labelFunction=extractFunction(indexSource,'litGradeChoiceLabel');
 const pickerFunction=extractFunction(indexSource,'litGradeIdsFor');
 const asset=JSON.parse(await readFile(new URL('./public/education/literature/profiles/NL.json',import.meta.url),'utf8'));
 assert.match(labelFunction,/worldwideSchoolYears\('NL',litJourney\.level,'literature'\)/);
 assert.match(pickerFunction,/profileGrades\.length\?profileGrades/);
 assert.match(pickerFunction,/eduSubjectYearVisible\(country,'literature',g\)/);
 assert.deepEqual(asset.profile.grades.beginner,NETHERLANDS_SCHOOL_YEARS.beginner.map(row=>row.id));
 assert.deepEqual(asset.profile.grades.lower,NETHERLANDS_SCHOOL_YEARS.lower.map(row=>row.id));
 assert.deepEqual(asset.profile.grades.medium,NETHERLANDS_SCHOOL_YEARS.medium.map(row=>row.id));
 for(const year of [...NETHERLANDS_SCHOOL_YEARS.beginner,...NETHERLANDS_SCHOOL_YEARS.lower,...NETHERLANDS_SCHOOL_YEARS.medium]){
  assert.ok(year.id);
  assert.match(year.native,/Groep|VO|VMBO|HAVO|VWO/);
 }
});

test('only years with authored material are listed, and the Dutch packs build deterministically',async()=>{
 const expectedGrades=[...NETHERLANDS_SCHOOL_YEARS.beginner.slice(0,8),...NETHERLANDS_SCHOOL_YEARS.lower,...NETHERLANDS_SCHOOL_YEARS.medium]
  .map(row=>row.id);
 assert.deepEqual([...authoredYears].map(row=>row.grade),expectedGrades);
 for(const row of authoredYears){
  const pack=JSON.parse(await readFile(pathFor(row.grade),'utf8'));
  assert.equal(pack.country,'NL');
  assert.equal(pack.grade,row.grade);
  assert.equal(pack.stage,row.stage);
  assert.equal(pack.sourceLanguage,'nl');
  assert.match(pack.status,/review-pending/);
  assert.match(pack.sourceTitle,/Onafhankelijke pedagogische en taalkundige beoordeling/);
  if(row.grade!=='G1')assert.match(pack.labels[0],/onafhankelijke beoordeling in afwachting/);
  assert.ok(pack.source);
  assert.ok(pack.sourceTitle);
  assert.equal(pack.version,packVersion(pack));
  const keys=Object.keys(pack.chapters);
  if(pack.units){
   assert.ok(keys.length>=24&&keys.length<=40);
   const unitKeys=pack.units.flatMap(unit=>unit.keys);
   assert.equal(unitKeys.length,keys.length);
   assert.equal(new Set(unitKeys).size,keys.length);
   assert.deepEqual(new Set(unitKeys),new Set(keys));
  }else{
   assert.equal(keys.length,NATIONAL_PACK_PARTS.length);
   assert.deepEqual(keys.map(key=>key.slice(-key.split('-').at(-1).length)),NATIONAL_PACK_PARTS);
  }
  for(const key of keys){
   const lesson=pack.chapters[key].nl;
   for(const field of ['title','theory','sample','worked','exercises','test','steps','answers'])
    assert.ok(lesson[field],`${row.grade}/${key} missing ${field}`);
   assert.ok(lesson.exercises.length>=3);
   assert.ok(lesson.test.length>=4);
   assert.equal(lesson.test.length,lesson.answers.length);
   assert.ok(lesson.steps.length>=4);
  }
  if(row.stage==='beginner')assert.equal(pack.source,NETHERLANDS_EDUCATION_SOURCES.dutchPrimaryGoals);
  else if(row.stage==='lower')assert.equal(pack.source,NETHERLANDS_EDUCATION_SOURCES.dutchLowerSecondaryGoals);
  else assert.equal(pack.source,NETHERLANDS_EDUCATION_SOURCES.dutchExamPrograms);
 }
});

test('legacy NL Groep/VO labels no longer shadow the authored canonical IDs',()=>{
 const profile=LIT_EU_PROGRAMS.NL;
 const available=new Set(authoredYears.map(row=>row.grade));
 const configured=[...profile.grades.beginner,...profile.grades.lower,...profile.grades.medium];
 assert.deepEqual(configured,['G1','G2','G3','G4','G5','G6','G7','G8','V1','V2','V3','V4','V5','V6']);
 assert.deepEqual(configured.filter(id=>available.has(id)),configured);
 assert.equal(configured.some(id=>/^Groep |^VO jaar /.test(id)),false);
});

test('native Netherlands packs round-trip through the catalog, year loader and lesson renderer',async()=>{
 assert.match(taskUiSource,/nationalPack\.chapters\?\.\[key\]\?\.\[nationalPack\.language\]/);
 assert.match(taskUiSource,/units\.push\(\{id:key,topic:'genres'/);
 assert.match(taskUiSource,/return \{\.\.\.base,source:nationalPack\.source\|\|base\.source\|\|null/);
 assert.match(taskUiSource,/const key=String\(u\.id\)\.replace\(/);
 assert.match(taskUiSource,/return row\?\{\.\.\.u,id:key,ro:row\.title,en:row\.title\}:u/);
 assert.match(indexSource,/litGradeChoiceLabel/);
 assert.match(indexSource,/LIT_NATIONAL_YEAR.*pack/);
 const catalogResult=await literatureLoadAuthoredCatalog({storage:null,fetcher:async()=>({ok:true,json:async()=>authoredCatalog})});
 assert.equal(catalogResult.offline,false);
 for(const year of authoredYears){
  const entry=catalogResult.catalog.years.find(row=>row.country==='NL'&&row.stage===year.stage&&row.grade===year.grade);
  assert.ok(entry,`catalog contains ${year.grade}`);
  const raw=JSON.parse(await readFile(pathFor(year.grade),'utf8'));
  const loaded=await literatureLoadNationalYear(entry,'nl',{storage:null,fetcher:async()=>({ok:true,json:async()=>raw})});
  assert.equal(loaded.offline,false);
  assert.equal(loaded.country,'NL');
  assert.equal(loaded.grade,year.grade);
  assert.deepEqual(Object.keys(loaded.chapters),Object.keys(raw.chapters));
  assert.deepEqual(loaded.units,raw.units||null);
  for(const [key,record] of Object.entries(loaded.chapters)){
   const row=record.nl;
   const material=literatureNationalYearMaterial({pack:loaded,country:'NL',stage:year.stage,grade:year.grade,topicKey:key,mode:'test'});
   assert.ok(material,`${year.grade}/${key} renders`);
   assert.equal(material.sourceLanguage,'nl');
   assert.ok(material.text.includes(row.sample));
   if(raw.labels.length===9)assert.ok(material.text.includes(row.answers.at(-1)));
  }
 }
});

test('Netherlands Literature explains advisory scope and links primary, secondary and track-specific references',()=>{
 const profile=LIT_EU_PROGRAMS.NL;
 assert.equal(profile.source,NETHERLANDS_EDUCATION_SOURCES.dutchLanguageGoals);
 assert.match(profile.note,/1 august 2026/);
 assert.match(profile.note,/august 2031/);
 assert.match(profile.note,/obiectivele 8–9 formulează scopuri generale/);
 assert.match(profile.note,/nu prescriu o secvență fixă de conținut/);
 assert.match(profile.note,/nu programe anuale oficiale/);
 assert.match(profile.note,/2026–27 până la 2028–29 sunt ani de pregătire/);
 assert.match(profile.note,/septembrie 2029/);
 assert.match(profile.noteEn,/core goals 8–9 set broad aims/);
 assert.match(profile.noteEn,/2026–27 to 2028–29 school years are preparation years/);
 assert.match(profile.noteEn,/not official annual programmes/);
 assert.match(profile.noteNl,/1 augustus 2026/);
 assert.match(profile.noteNl,/kerndoelen 8–9 brede doelen/);
 assert.equal(profile.curriculumSources[0].source,NETHERLANDS_EDUCATION_SOURCES.dutchPrimaryGoals);
 assert.equal(profile.curriculumSources[1].source,NETHERLANDS_EDUCATION_SOURCES.dutchLowerSecondaryGoals);
 assert.equal(profile.curriculumSources[2].source,NETHERLANDS_EDUCATION_SOURCES.dutchExamPrograms);
 assert.equal(profile.curriculumSources[3].source,NETHERLANDS_EDUCATION_SOURCES.dutchExamblad2027);
 assert.match(indexSource,/additionalSources/);
 assert.match(indexSource,/litJourney\.level==='medium'\?allSources\.slice\(2\)/);
 assert.match(indexSource,/litJourney\.country==='NL'&&plan\.note/);
 assert.match(indexSource,/selectedTrack\[1\]/);
 assert.match(indexSource,/not track-specific examination preparation/);
 assert.match(indexSource,/uiLanguage==='en'\?profile\?\.noteEn/);
 assert.match(indexSource,/uiLanguage==='nl'\?profile\?\.noteNl/);
 assert.deepEqual(literatureTracksForGrade('NL','medium','V4',profile.tracks).map(row=>row[0]),
  ['VMBO-BB','VMBO-KB','VMBO-GLTL','HAVO','VWO']);
 assert.deepEqual(literatureTracksForGrade('NL','medium','V5',profile.tracks).map(row=>row[0]),['HAVO','VWO']);
 assert.deepEqual(literatureTracksForGrade('NL','medium','V6',profile.tracks).map(row=>row[0]),['VWO']);
 assert.deepEqual(literatureTracksForGrade('NL','lower','V1',profile.tracks),[]);
 assert.deepEqual(literatureTracksForGrade('NL','beginner','G8',profile.tracks),[]);
});

test('native Nederlands remains separate from Dutch-as-a-foreign-language resources',async()=>{
 assert.match(taskUiSource,/LIT_NATIONAL_YEAR/);
 assert.match(indexSource,/literatureLoadNationalYear/);
 assert.match(indexSource,/learning-literature/);
 assert.match(indexSource,/foreignLoadResource/);
 const languagePath=new URL('./public/education/languages/resources-v1/nl.json',import.meta.url);
 const languagePack=JSON.parse(await readFile(languagePath,'utf8'));
 assert.equal(languagePack.schema,'mypocket-language-resources/v1');
 assert.equal(languagePack.language,'nl');
 for(const row of authoredYears){
  const path=pathFor(row.grade);
  const pack=JSON.parse(await readFile(path,'utf8'));
  assert.equal(pack.country,'NL');
  assert.equal(pack.sourceLanguage,'nl');
  assert.equal(pack.subject,undefined);
  assert.match(path.pathname,/\/literature\/authored\/NL\/nl-/);
  assert.notEqual(path.pathname,languagePath.pathname);
 }
});
