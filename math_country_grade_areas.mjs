import {mathInDepthEntries,mathCountryCourseEntries} from './math_depth_courses.mjs';
import {ro5TopicLessons,RO5_MATH_UNITS} from './math_ro5_curriculum.mjs';
import {ro678TopicLessons,ro678GradeSummary} from './math_ro678_curriculum.mjs';
import {ENGLAND_Y6_MATH_LESSONS} from './math_england_y6_curriculum.mjs';
import {ENGLAND_Y34_REFERENCE,englandY34TopicLessons} from './math_england_year3_year4_2026.mjs';
import {PL_CLASS4_2026_SOURCES,polandClass4Lessons} from './math_poland_class4_2026_lessons.mjs';
import {mathUpperCohortGuidance} from './math_ro_upper_cohort_policy.mjs';
import {mathCountryYearSequence,mathCountryPhasePlan,mathCountryEvidence} from './math_country_year_alignment_2026.mjs';
import {franceGrade5eLessons} from './math_france_5e_2026.mjs';
import {hungaryGrade5Lessons,HUNGARY_GRADE5_SOURCES} from './math_hungary_grade5_2026.mjs';
import {hungaryMathStudyYears,hungaryMathGradeProfile} from './math_hungary_full_track_2026.mjs';
import {ITALY_MATH_YEARS,italyMathGradeProfile} from './math_italy_framework_2026.mjs';
import {SPAIN_MATH_YEARS,spainMathGradeProfile} from './math_spain_lomloe_2026.mjs';
import {bulkMathYearLabels,bulkMathNationalProfile} from './math_europe_batch_2026.mjs';
import {secondBatchMathStudyYears,secondBatchMathGradeProfile} from './math_europe_second_batch_2026.mjs';
import {finalMathStudyYears,finalMathGradeProfile} from './math_europe_final_systems_2026.mjs';
import {RO9_SCIENCE_2026_PATHS,RO9_SCIENCE_2026_SOURCES,RO9_SCIENCE_2026_UNITS} from './math_ro9_science_2026.mjs';
import {portugalMath2026Lessons,PORTUGAL_MATH_2026_SOURCE} from './math_portugal_2026.mjs';
import {NETHERLANDS_MATH_SOURCES_2027,netherlandsMathUpperYears,netherlandsMathUpperProfile,netherlandsMathUpperLessons} from './math_netherlands_tracks_2027.mjs';
import {netherlandsMathUniversityYears,netherlandsMathUniversityProfile} from './math_netherlands_university_2027.mjs';
import {netherlandsMathGradePlan} from './netherlands_dutch_curriculum_2027.mjs';
// Mathematics learning paths for every European country in the Education picker.
// A progression is *advisory* unless an official country/grade source is attached.
// Stage years are supplied by the shared school-year mapping, never inferred from
// Romanian class numbers (UK year numbering and reform cohorts differ).
const PATHS=Object.freeze({
 beginner:[
  [['arithmetic','Aritmetică: numere și adunare/scădere'],['geometry','Forme geometrice'],['measurement','Măsurători']],
  [['arithmetic','Aritmetică: înmulțire și împărțire'],['geometry','Forme și corpuri geometrice'],['measurement','Măsurători și probleme']],
  [['arithmetic','Aritmetică: operații și probleme'],['geometry','Figuri, perimetre și spațiu'],['measurement','Unități de măsură']],
  [['arithmetic','Aritmetică: fracții și operații'],['geometry','Figuri și corpuri geometrice'],['measurement','Măsurători și date']],
  [['arithmetic','Aritmetică: numere mari și fracții'],['geometry','Geometrie: unghiuri și transformări'],['measurement','Măsurători și arii']],
  [['arithmetic','Aritmetică: rapoarte și procente'],['geometry','Geometrie: arii și volume'],['statistics','Statistică: medii și diagrame']]
 ],
 lower:[
  [['algebra','Algebră: numere, operații și expresii'],['geometry','Geometrie: noțiuni introductive'],['statistics','Date și reprezentări']],
  [['algebra','Algebră: rapoarte, proporții și ecuații'],['geometry','Geometrie: unghiuri și figuri'],['statistics','Statistică introductivă']],
  [['algebra','Algebră: expresii și ecuații'],['geometry','Geometrie: proprietăți și demonstrații'],['statistics','Probabilități introductive']],
  [['algebra','Algebră: ecuații, inecuații și funcții'],['geometry','Geometrie: teoreme și aplicații'],['statistics','Statistică și probabilități']]
 ],
 medium:[
  [['algebra','Algebră și ecuații'],['functions','Funcții și grafice'],['geometry','Geometrie analitică'],['statistics','Statistică descriptivă']],
  [['functions','Funcții și grafice'],['trigonometry','Trigonometrie'],['algebra','Polinoame și ecuații'],['geometry','Geometrie analitică'],['statistics','Combinatorică și probabilități']],
  [['analysis','Analiză matematică introductivă'],['trigonometry','Trigonometrie'],['statistics','Statistică și probabilități'],['algebra','Algebră și numere complexe'],['functions','Funcții și limite'],['geometry','Vectori și geometrie']],
  [['analysis','Analiză matematică'],['algebra','Algebră și aplicații'],['statistics','Probabilități'],['functions','Studiul funcțiilor'],['trigonometry','Ecuații trigonometrice'],['geometry','Geometrie în spațiu']]
 ],
 advanced:[
  [['analysis','Analiză matematică'],['linear-algebra','Algebră liniară'],['discrete','Matematică discretă']],
  [['analysis','Analiză în mai multe variabile'],['linear-algebra','Algebră liniară'],['statistics','Probabilități']],
  [['differential','Ecuații diferențiale'],['analysis','Analiză avansată'],['discrete','Matematică discretă']],
  [['analysis','Matematică avansată pe domeniu'],['statistics','Statistică matematică'],['discrete','Structuri discrete']]
 ]
});
// General higher-education study sequence, not a national degree programme.
// Where universities differ by institution or specialisation, do not invent
// an official national four-year syllabus. Three/four stages here are clearly
// labelled advisory; users can select the phase of their own course.
export function mathCountryStudyYears({country,stage,years=[]}={}){
 const code=String(country||'').toUpperCase(),st=String(stage||'');
 if(code==='HU')return hungaryMathStudyYears({stage:st,years});
 if(code==='NL'&&st==='medium')return netherlandsMathUpperYears();
 if(code==='NL'&&st==='advanced')return netherlandsMathUniversityYears();
 if(code==='IT'&&ITALY_MATH_YEARS[st])return ITALY_MATH_YEARS[st].map(x=>({...x}));
 if(code==='ES'&&SPAIN_MATH_YEARS[st])return SPAIN_MATH_YEARS[st].map(x=>({...x}));
 if(code==='RO'&&st==='medium'){
  const national=mathCountryYearSequence({country:code,stage:st,years});
  return national.flatMap(y=>String(y.id)==='9'?
   [{...y,ro:'Clasa a IX-a · Matematică-informatică (TC+CS)',
     en:'Grade 9 · Mathematics-informatics (TC+CS)',nationalYearVerified:true},
    {id:'9-SCI',ro:'Clasa a IX-a · Științe ale naturii (TC+CS)',
     en:'Grade 9 · Natural Sciences (TC+CS)',nationalYearVerified:true,
     curriculumVerified:false,countryFrameworkSpecific:true}]:[y]);
 }
 if(st!=='advanced'){
  const national=mathCountryYearSequence({country:code,stage:st,years});
  return finalMathStudyYears({country:code,stage:st,years:national})||
   secondBatchMathStudyYears({country:code,stage:st,years:national})||
   bulkMathYearLabels({country:code,stage:st,years:national})||national;
 }
 // Romania: Licență in Mathematics (3 years, 180 ECTS); the national packs
 // map these selector years 1..3 to uni-ba-1..3.
 if(code==='RO')return ['I','II','III'].map((r,i)=>({id:String(i+1),ro:'Licență Matematică · anul '+r,
  en:'Mathematics bachelor · Year '+(i+1),curriculumVerified:false,nationalYearVerified:false}));
 // Germany: Bachelor Mathematik (6 semesters, 180 CP); selector years 1..3 -> pack grades uni-ba-1..3.
 if(code==='AT')return [1,2,3].map(n=>({id:String(n),ro:'Universität Wien · Bachelor Mathematik · '+n+'. Studienjahr',
  en:'University of Vienna · Mathematics bachelor · Year '+n,curriculumVerified:false,nationalYearVerified:false}));
 if(code==='DE')return [1,2,3].map(n=>({id:String(n),ro:'Bachelor Mathematik · '+n+'. Studienjahr',
  en:'Mathematics bachelor · Year '+n,curriculumVerified:false,nationalYearVerified:false}));
 // France: Licence de mathématiques (3 years, 180 ECTS, Sorbonne Université); selector years 1..3 -> pack grades uni-ba-1..3.
 if(code==='FR')return [1,2,3].map(n=>({id:String(n),ro:'Licence Mathématiques · L'+n,
  en:'Mathematics licence · L'+n,curriculumVerified:false,nationalYearVerified:false}));
 // Italy: Laurea triennale in Matematica (classe L-35, 3 years) plus the first
 // Laurea magistrale year (LM-40) as the advisory 4th year, so the advanced
 // stage matches the ES/PT/PL shape (gradeLabel already handles anno 4 as
 // LM-40 anno 1); selector years 1..4 -> pack grades univ-1..univ-4.
 if(code==='IT')return [1,2,3,4].map(n=>({id:String(n),
  ro:n<=3?'Laurea in Matematica · anno '+n:'Laurea magistrale in Matematica · anno 1',
  en:n<=3?'Mathematics bachelor · Year '+n:'Mathematics master · Year 1',
  curriculumVerified:false,nationalYearVerified:false}));
 // University years added for History/Geography (higher-education-year-N,
 // university-year-N, universitate-anul-N) are not mathematics programmes: keep the
 // mathematics selector years 1..N, which the decoupled university packs use.
 const generic=Array.isArray(years)&&years.length&&years.every(y=>/^(?:higher-education-year|university-year|universitate-anul)-\d+$/.test(String(y?.id||'')));
 if(!generic&&Array.isArray(years)&&years.length>=3)return years;
 const count=({'RO':3,'GB-ENG':3,'GB-WLS':3,'GB-NIR':3,'GB-SCT':4})[code]||4;
 return Array.from({length:count},(_,i)=>({
  id:String(i+1),
  ro:'An universitar orientativ '+(i+1),
  en:'Advisory university study year '+(i+1),
  curriculumVerified:false,nationalYearVerified:false
 }));
}
export function mathCountryGradeAreas({country,stage,grade,years}={}){
 const code=String(country||'').toUpperCase();
 const st=stage==='primary'?'beginner':stage==='intermediate'?'medium':String(stage||'');
 const yearList=Array.isArray(years)?years:[];
 const index=yearList.findIndex(x=>String(x.id)===String(grade));
 if(code==='NL'&&['beginner','lower'].includes(st)){
  const dutch=netherlandsMathGradePlan({stage:st,grade});
  if(dutch)return dutch;
 }
 if(code==='NL'&&st==='medium'){
  const upper=netherlandsMathUpperProfile(grade);
  if(upper)return {...upper,units:upper.units.map(unit=>({...unit,
   lessonCount:netherlandsMathUpperLessons(grade,unit.id).length}))};
 }
 if(code==='NL'&&st==='advanced'){
  const university=netherlandsMathUniversityProfile(grade);
  if(university)return university;
 }
 if(code==='NL'&&st==='medium'&&String(grade)==='VMBO4')return {
  status:'general-learning',country:code,stage:st,grade:String(grade),
  source:'https://www.examenblad.nl/2027/vmbo-gl/documenten/syllabus-wiskunde-vmbo-2027',
  note:'Traseu distinct VMBO, anul 4. Exemplele sunt orientate de domeniile WI/K/3–8 din syllabus-ul CvTE 2027; BB, KB și GT diferă ca nivel, deci pachetul nu este o pregătire completă și echivalentă pentru fiecare traseu.',
  track:'VMBO',curriculumVerified:false,gradeSpecific:false,
  units:[
   ['number-relations','Numere, fracții și rapoarte','Numbers, fractions and ratios','Getallen, breuken en verhoudingen'],
   ['measurement','Calcul, măsurare și estimare','Calculating, measuring and estimating','Rekenen, meten en schatten'],
   ['geometry','Geometrie și măsurători','Geometry and measurement','Meetkunde'],
   ['algebra','Relații algebrice','Algebraic relationships','Algebraïsche verbanden'],
   ['functions','Tabele și grafice','Tables and graphs','Tabellen en grafieken'],
   ['statistics','Date și statistică','Data and statistics','Informatieverwerking en statistiek'],
   ['integrated-contexts','Probleme integrate','Integrated mathematical activities','Geïntegreerde wiskundige activiteiten']
  ].map(([id,ro,en,native])=>({id,ro,en,native,nativeLang:'nl',focus:'',countrySpecific:true,countryFrameworkSpecific:true,
   curriculumCompletion:'partial-source-review',curriculumSource:'https://www.examenblad.nl/2027/vmbo-gl/documenten/syllabus-wiskunde-vmbo-2027',lessonCount:3}))
 };
 if(!PATHS[st]||index<0)return {status:'invalid-selection',country,stage:st,grade,units:[]};
 if(country==='HU'){
  const p=hungaryMathGradeProfile({stage:st,grade,
   lessonCount:(topic,phase)=>mathCountryCourseEntries({
    country:'HU',stage:st==='beginner'?'primary':st==='medium'?'intermediate':st,
    grade,phase,topic
   }).length});
  if(p)return p;
 }
 if(country==='ES'){
  const native=spainMathGradeProfile(grade);
  if(native&&native.stage===st){
   const alignment=mathCountryPhasePlan({country,stage:st,grade,years:yearList});
   const clientStage=st==='beginner'?'primary':st==='medium'?'intermediate':st;
   return {status:'general-learning',country,stage:st,grade,
    source:native.source,manualExample:null,note:native.note,
    regionSource:native.regionSource,cycle:native.cycle,
    units:native.units.map(({id,ro,en,es})=>({
     id,ro,en,es,focus:'',countrySpecific:false,countryFrameworkSpecific:true,
     lessonCount:mathCountryCourseEntries({
      country,stage:clientStage,grade,
      phase:alignment.phase,phases:alignment.phases,topic:id}).length,
     curriculumCompletion:'partial-source-review',curriculumSource:native.source
    }))};
  }
 }
 if(country==='IT'){
  const native=italyMathGradeProfile(grade);
  if(native&&native.stage===st){
   const alignment=mathCountryPhasePlan({country,stage:st,grade,years:yearList});
   const clientStage=st==='beginner'?'primary':st==='medium'?'intermediate':st;
   return {status:'general-learning',country,stage:st,grade,
    source:native.source,manualExample:null,note:native.note,
    cohort:native.cohort,
    units:native.units.map(({id,ro,en,it})=>({
     id,ro,en,it,focus:'',countrySpecific:false,countryFrameworkSpecific:true,
     lessonCount:mathCountryCourseEntries({
      country,stage:clientStage,grade,phase:alignment.phase,
      phases:alignment.phases,topic:id}).length,
     curriculumCompletion:'partial-source-review',
     curriculumSource:native.source,manualExample:null
    }))};
  }
 }
 if(country==='HU'&&st==='lower'&&String(grade)==='5'){
  const topics=[['algebra','Numere, operații și fracții','Numbers and fractions'],
   ['geometry','Geometrie și măsurători','Geometry and measurement'],
   ['statistics','Date și diagrame','Data and charts']];
  return {status:'general-learning',country,stage:st,grade,
   source:HUNGARY_GRADE5_SOURCES.curriculum,manualExample:HUNGARY_GRADE5_SOURCES.manual,
   note:'Ungaria, clasa 5, NAT 2020: lecții originale orientate după domeniile programei și manualul OH-MAT05TA. Sunt materiale suplimentare; comparația exhaustivă cu toate capitolele, competențele și evaluările anuale nu este finalizată.',
   units:topics.map(([id,ro,en])=>({id,ro,en,focus:'',countrySpecific:true,
    lessonCount:hungaryGrade5Lessons(id).length,
    curriculumCompletion:'partial-source-review',
    curriculumSource:HUNGARY_GRADE5_SOURCES.curriculum,
    manualExample:HUNGARY_GRADE5_SOURCES.manual}))};
 }
 if(country==='PL'&&st==='lower'&&String(grade)==='IV'){
  const branches=[
   ['algebra','Numere, operații, fracții și zecimale','Numbers, calculation, fractions and decimals'],
   ['geometry','Geometrie, măsurări și corpuri','Geometry, measurement and solids'],
   ['statistics','Date și raționament matematic','Data, reasoning and word problems']
  ];
  return {status:'general-learning',country,stage:st,grade,
   source:PL_CLASS4_2026_SOURCES.law,
   manualExample:PL_CLASS4_2026_SOURCES.approvedManual,
   externalUnitSequence:PL_CLASS4_2026_SOURCES.independentScheme,
   note:'Polonia, klasa IV, anul 2026/27. Programa matematicii introdusă în clasa IV prin Dz.U. 2026, poz. 378; lecții originale corelate cu domeniile oficiale, registrul ministerial al manualelor și cuprinsul editorului independent GWO. Clasele V–VIII nu trec retroactiv la noua programă. Nu sunt texte copiate din manuale și nu afirmăm acoperirea anuală exhaustivă.',
   units:branches.map(([id,ro,en])=>({
    id,ro,en,focus:'',countrySpecific:true,
    lessonCount:polandClass4Lessons(id).length,
    curriculumCompletion:'partial-source-review',
    curriculumSource:PL_CLASS4_2026_SOURCES.law,
    manualExample:PL_CLASS4_2026_SOURCES.approvedManual
   }))};
 }
 if(country==='GB-ENG'&&st==='beginner'&&['Y3','Y4'].includes(String(grade))){
  const g=String(grade);
  const areas=[
   ['arithmetic','Numere, operații și fracții','Number, calculation and fractions'],
   ['measurement','Măsurători, timp și bani','Measurement, time and money'],
   ['geometry','Geometrie și reprezentări','Geometry and shapes'],
   ['statistics','Date, tabele și diagrame','Statistics and data']
  ];
  return {status:'general-learning',country,stage:st,grade,
   source:ENGLAND_Y34_REFERENCE.dfe,
   externalUnitSequence:g==='Y3'?ENGLAND_Y34_REFERENCE.oak3:ENGLAND_Y34_REFERENCE.oak4,
   manualExample:null,
   note:'Anglia, '+g+', curriculum DfE pe ani și secvențele independente Oak National Academy. Lecții originale cu teorie, model pas cu pas și exercițiu, organizate în cele patru domenii. Școala poate schimba repartizarea în KS2; nu reproduce un manual și nu certifică o programă anuală exhaustivă.',
   units:areas.map(([id,ro,en])=>({
    id,ro,en,focus:'',countrySpecific:true,
    lessonCount:englandY34TopicLessons(g,id).length,
    curriculumCompletion:'partial-source-review',
    curriculumSource:ENGLAND_Y34_REFERENCE.dfe,
    externalUnitSequence:g==='Y3'?ENGLAND_Y34_REFERENCE.oak3:ENGLAND_Y34_REFERENCE.oak4
   }))};
 }
 if(country==='PT'&&st==='lower'&&['5','6'].includes(String(grade))){
  // Official DGE 2026 references are per grade; Year 5 and Year 6 must not
  // share the same generic phase just because both belong to the 2nd cycle.
  const g=String(grade),source=PORTUGAL_MATH_2026_SOURCE[g];
  const branches=[
   ['algebra','Numere, fracții și operații','Numbers, fractions and operations'],
   ['functions',g==='5'?'Expresii numerice și raționament':'Rapoarte și proporționalitate',
     g==='5'?'Numerical expressions and reasoning':'Ratios and proportionality'],
   ['statistics','Date și probabilități','Data and probability'],
   ['geometry','Geometrie și măsurători','Geometry and measures']
  ];
  return {status:'general-learning',country,stage:st,grade,
   note:'Portugalia: anul '+g+
    ', 2026/27. Lecții originale corelate tematic cu Aprendizagens Essenciais DGE (versiunea în vigoare, iulie 2018). Proiectul din consultarea publică 2026 nu este prezentat ca programă aplicabilă. Acoperirea anuală și cuprinsul unui manual concret rămân necertificate.',
   source,manualExample:null,
   units:branches.map(([id,ro,en])=>({
    id,ro,en,focus:'',countrySpecific:true,
    lessonCount:portugalMath2026Lessons({grade:g,topic:id}).length,
    curriculumCompletion:'partial-source-review',curriculumSource:source,
    manualExample:null
   }))};
 }
 if(country==='FR'&&st==='lower'&&String(grade)==='5e'){
  const evidence=mathCountryEvidence({country,stage:st,grade});
  const units=[
   ['algebra','Numere, calcul și ecuații','Numbers, calculations and equations'],
   ['geometry','Geometrie plană și în spațiu','Plane and spatial geometry'],
   ['statistics','Statistică și probabilități','Statistics and probability'],
   ['functions','Proporționalitate și primele funcții','Proportionality and first functions']
  ].map(([id,ro,en])=>({id,ro,en,focus:'',
    lessonCount:franceGrade5eLessons(id).length,countrySpecific:true,
    curriculumCompletion:'partial-source-review',curriculumSource:evidence.source,
    manualExample:evidence.manualExample}));
  return {status:'general-learning',country,stage:st,grade,units,
   note:'Franța 5e (2026/27): 19 lecții originale grupate după capitolele manualului 2026; corelare tematică, fără validarea integrală a programei.',
   source:evidence.source,manualExample:evidence.manualExample};
 }
 const sequence=PATHS[st];
 const alignment=mathCountryPhasePlan({country,stage:st,grade,years:yearList});
 const phase=Math.max(0,Math.min(sequence.length-1,alignment.phase-1));
 const row=sequence[phase];
 const clientStage=st==='beginner'?'primary':st==='medium'?'intermediate':st;
 if(country==='RO'&&st==='lower'&&String(grade)==='5'){
  const summary={algebra:'Numere, calcule, metode aritmetice și fracții',
   geometry:'Elemente de geometrie și măsurători',
   statistics:'Colectarea, interpretarea și reprezentarea datelor'};
  return {status:'general-learning',country,stage:st,grade,
   note:'Clasa V: unități și lecții corelate cu MEN 3393/2017 și manualul Art Klett 2022; conținutul este original.',
   units:row.map(([id,ro])=>({id,ro,en:({algebra:'Numbers and arithmetic',geometry:'Geometry',statistics:'Data handling'})[id],
    focus:summary[id],lessonCount:ro5TopicLessons(id).length,
    curriculumUnitCount:RO5_MATH_UNITS.filter(x=>x.topic===id).length,
    countrySpecific:true}))};
 }
 if(country==='RO'&&st==='lower'&&['6','7','8'].includes(String(grade))){
  const selected=String(grade);
  const topics=selected==='8'?[...row,['functions','Funcții și grafice']]:row;
  return {status:'general-learning',country,stage:st,grade,
   note:'Clasa '+grade+': lecții originale legate de temele MEN 3393/2017; inventarul anual și evaluarea pedagogică necesită în continuare verificare.',
   units:topics.map(([id,ro])=>({id,ro,en:({
    algebra:'Numbers and algebra',geometry:'Geometry',
    statistics:'Data and probability',functions:'Functions and graphs'
   })[id]||ro,
    focus:'',lessonCount:ro678TopicLessons(selected,id).length,
    curriculumUnitCount:ro678GradeSummary(selected).length,
    countrySpecific:true,curriculumCompletion:'under-review'}))};
 }
 if(country==='RO'&&st==='medium'&&String(grade)==='9-SCI'){
  return {status:'general-learning',country,stage:st,grade,
   source:RO9_SCIENCE_2026_SOURCES.syllabus,
   manualExample:RO9_SCIENCE_2026_SOURCES.manual,
   textbookUnits:RO9_SCIENCE_2026_UNITS,
   schoolTrack:'științe-ale-naturii-TC-CS',
   note:'România, clasa a IX-a, cohorta 2026/27: 35 lecții originale organizate în cele șapte unități ale manualului Booklet 2026 pentru Științe ale naturii (TC+CS), corelate tematic cu programa OMEC 6930/2025. Pentru profilul matematică-informatică, umanist, tehnologic sau vocațional trebuie un traseu separat; NU presupunem că acest manual este valabil tuturor elevilor. Nu este încă verificarea completă a tuturor competențelor și evaluărilor anuale.',
   units:RO9_SCIENCE_2026_PATHS.map(x=>({...x}))
  };
 }
 if(country==='RO'&&st==='medium'&&['9','10','11','12'].includes(String(grade))){
  const cohort=mathUpperCohortGuidance({country,grade});
  return {status:'general-learning',country,stage:st,grade,
   note:cohort.note,
   units:row.map(([id,ro])=>({id,ro,en:({
    algebra:'Algebra',functions:'Functions and graphs',
    geometry:'Analytic and spatial geometry',statistics:'Statistics',
    trigonometry:'Trigonometry',analysis:'Mathematical analysis'
   })[id]||ro,focus:'',
    lessonCount:mathCountryCourseEntries({country,stage:'intermediate',
     grade:String(grade),phase:phase+1,topic:id}).length,
    countrySpecific:false,curriculumCompletion:'unverified-advisory',
    schoolCohort:cohort.status}))};
 }
 if(country==='GB-ENG'&&st==='medium'&&['Y10','Y11'].includes(String(grade))){
  // DfE KS4/GCSE is statutory across the key stage, NOT separately prescribed
  // for Year 10 and 11. This progression is therefore a source-informed aid.
  const selected=String(grade);
  return {status:'general-learning',country,stage:st,grade,
   note:'Anglia, Key Stage 4 / GCSE: teme suplimentare raportate la cerințele DfE; repartizarea Year 10–11 este orientativă. Nu este un curs național anual verificat.',
   units:row.map(([id,ro])=>({id,ro,en:({
    algebra:'Number, ratio and algebra',functions:'Functions and graphs',
    geometry:'Geometry and measures',statistics:'Statistics and probability',
    trigonometry:'Trigonometry'})[id]||ro,focus:'',
    lessonCount:mathCountryCourseEntries({country,stage:'intermediate',grade:selected,
     phase:phase+1,topic:id}).length,countrySpecific:false,
    curriculumCompletion:'partial-source-review'}))};
 }
 if(country==='NL'&&['beginner','lower'].includes(st)){
  const evidence=mathCountryEvidence({country,stage:st,grade});
  return {status:'general-learning',country,stage:st,grade,
   source:evidence.source,manualExample:null,note:evidence.note+' Parcursul pe clasă este orientativ; SLO nu prescrie aici o ordine națională anuală.',
   units:row.map(([id,ro])=>({id,ro,en:({
    arithmetic:'Arithmetic',geometry:'Geometry and shapes',measurement:'Measurement',
    algebra:'Algebra',statistics:'Statistics and probability',functions:'Functions and graphs'
   })[id]||ro,focus:'',
    lessonCount:mathCountryCourseEntries({country,stage:clientStage,grade,
     phase:alignment.phase,phases:alignment.phases,topic:id}).length,
    native:({arithmetic:'Getallen en bewerkingen',geometry:'Meetkunde',measurement:'Meten en meetkunde',
     algebra:'Verbanden en algebra',statistics:'Data en kans',functions:'Verbanden en functies'})[id]||ro,
    nativeLang:'nl',countrySpecific:false,countryFrameworkSpecific:true,
    curriculumCompletion:'unverified-advisory',
    curriculumSource:evidence.source,manualExample:null,
    sourceStatus:'SLO-framework-reference-not-year-validated'}))};
 }
 if(country==='GB-ENG'&&st==='beginner'&&String(grade)==='Y6'){
  const topics=[...row,['algebra','Introducere în algebră'],['measurement','Măsurători și volume']];
  return {status:'general-learning',country,stage:st,grade,
   note:'England Year 6: 21 lecții originale suplimentare corelate cu obiectivele DfE, alături de materialul general; nu este o certificare a acoperirii anuale integrale.',
   units:topics.map(([id,ro])=>({id,ro,en:({
    arithmetic:'Number and calculation',geometry:'Geometry and shapes',
    statistics:'Statistics and data',algebra:'Introductory algebra',
    measurement:'Measurement, area and volume'
   })[id]||ro,focus:'',
    lessonCount:mathInDepthEntries({stage:'primary',phase:6,topic:id}).length+
      ENGLAND_Y6_MATH_LESSONS.filter(lesson=>lesson.topic===id).length,
    countrySpecific:false,curriculumCompletion:'partial-source-review'}))};
 }
 const finalPath=finalMathGradeProfile({
  country,stage:st,grade,years:yearList,topics:row
 });
 if(finalPath){
  return {status:'general-learning',country,stage:st,grade,
   source:finalPath.source,note:finalPath.note,
   requires:finalPath.requires,manualExample:null,
   units:finalPath.units.map(unit=>({
    ...unit,lessonCount:mathCountryCourseEntries({
     country,stage:clientStage,grade,phase:alignment.phase,
     phases:alignment.phases,topic:unit.id
    }).length
   }))};
 }
 const second=secondBatchMathGradeProfile({
  country,stage:st,grade,years:yearList,topics:row
 });
 if(second){
  return {status:'general-learning',country,stage:st,grade,
   source:second.source,structureSource:second.structureSource,
   note:second.note,requires:second.requires,manualExample:null,
   units:second.units.map(unit=>({
    ...unit,lessonCount:mathCountryCourseEntries({
     country,stage:clientStage,grade,phase:alignment.phase,
     phases:alignment.phases,topic:unit.id
    }).length
   }))};
 }
 const batch=bulkMathNationalProfile({
  country,stage:st,grade,years:yearList,topics:row
 });
 if(batch){
  const evidence=mathCountryEvidence({country,stage:st,grade});
  return {status:'general-learning',country,stage:st,grade,
   source:batch.source,note:batch.note,
   manualExample:evidence.manualExample||null,
   units:batch.units.map(unit=>({
    ...unit,lessonCount:mathCountryCourseEntries({
     country,stage:clientStage,grade,phase:alignment.phase,
     phases:alignment.phases,topic:unit.id
    }).length
   }))};
 }
 const evidence=mathCountryEvidence({country,stage:st,grade});
 return {status:'general-learning',country,stage:st,grade,
  note:evidence.note+' Parcurgere orientativă; un manual ales poate avea altă ordine a capitolelor.',
  source:evidence.source,manualExample:evidence.manualExample,
  units:row.map(([id,ro])=>({id,ro,en:({
   arithmetic:'Arithmetic',geometry:'Geometry and shapes',measurement:'Measurement',
   algebra:'Algebra',statistics:'Statistics and probability',functions:'Functions and graphs',
   trigonometry:'Trigonometry',analysis:'Mathematical analysis',
   'linear-algebra':'Linear algebra',discrete:'Discrete mathematics',
   differential:'Differential equations'})[id]||ro,focus:'',
   lessonCount:mathCountryCourseEntries({country,stage:clientStage,grade,
     phase:alignment.phase,phases:alignment.phases,topic:id}).length,
   countrySpecific:false,curriculumCompletion:'unverified-advisory',
   curriculumSource:evidence.source||null,manualExample:evidence.manualExample||null}))};
}
