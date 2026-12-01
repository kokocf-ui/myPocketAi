// Uniform inventory for all European school systems in the Education picker.
// This describes which *existing* lessons are available; it does not transform
// a generic topic list into a supposedly verified national textbook.
import {EDUCATION_SCHOOL_YEARS,hgSchoolChapters} from './education_school_paths.mjs';
import {EDUCATION_WORLDWIDE_SCHEMES,EDUCATION_WORLDWIDE_FALLBACK,worldwideSchoolYears} from './education_worldwide_paths.mjs';
import {litEuropeanPlan,LIT_EU_PROGRAMS} from './literature_curriculum_europe.mjs';
import {PHYSICS_TOPICS,PHYSICS_LESSONS} from './physics_curriculum.mjs';
import {CHEMISTRY_TOPICS,CHEMISTRY_LESSONS} from './chemistry_curriculum.mjs';
import {BIOLOGY_TOPICS,BIOLOGY_LESSONS} from './biology_curriculum.mjs';
import {ASTRONOMY_TOPICS,ASTRONOMY_LESSONS} from './astronomy_curriculum.mjs';
import {scienceGradeTopicPlan} from './science_grade_progression.mjs';
import {astronomyNationalAlignment} from './astronomy_country_alignment.mjs';
import {COMPUTING_PATHS,COMPUTING_TOPICS} from './computing_curriculum.mjs';
import {FOREIGN_TOPICS} from './foreign_languages_curriculum.mjs';
import {examByGrade} from './exam_curriculum_europe.mjs';
import {mathCountryGradeAreas,mathCountryStudyYears} from './math_country_grade_areas.mjs';

// Official national Informatics / Computing curriculum sources per country.
// verified=true only where the curriculum is a national statutory framework.
// gradeSpecific=true means the unit list is bound to the selected school year.
export const COUNTRY_COMPUTING_CURRICULA={
 RO:{source:'https://www.edu.ro/Ordin_ministru_3393_2017',
  verified:true,gradeSpecific:true,
  grades:['1','2','3','4','5','6','7','8','9','10','11','12'],
  note:'Programa de Informatică și TIC (ord. ME 3393/2017); manuale aprobate pentru fiecare clasă.'},
 'GB-ENG':{source:'https://www.gov.uk/government/publications/national-curriculum-in-england-computing-programmes-of-study',
  verified:true,gradeSpecific:false,
  grades:['Y1','Y2','Y3','Y4','Y5','Y6','Y7','Y8','Y9','Y10','Y11','Y12','Y13'],
  note:''},
 MD:{source:'https://mecc.gov.md/sites/default/files/informatica_gimnaziu_ro_0.pdf',
  verified:true,gradeSpecific:true,
  grades:['7','8','9','10','11','12'],
  note:'Ordin MECC 906/2019 — Informatică obligatorie, cl. VII-IX (gimnaziu) și X-XII (liceu).'},
 FR:{source:'https://education.gouv.fr/content/resources/document/Annexe-programme-de-sciences-et-technologie-du-cycle-3-365166',
  verified:true,gradeSpecific:true,
  grades:['CM1','CM2','6','5','4','3','2nde','1re','terminale'],
  note:'Sciences numériques et technologie (cycle 3/collège) și NSI lycée (BOEN 25/06/2023).'},
 IT:{source:'https://www.normattiva.it/atto/caricaDettaglioAtto?atto.codiceRedazionale=26G00021&atto.dataPubblicazioneGazzetta=2026-01-27',
  verified:true,gradeSpecific:true,
  grades:['1','2','3','4','5','6','7','8','1o','2o','3o'],
  note:'DM 221/2025 (GU 27/01/2026) — Informatica nei nuclei di Tecnologia, graduale dal 2026/27.'},
 DE:{source:'https://kultusministerium.hessen.de/sites/kultusministerium.hessen.de/files/2024-08/kerncurriculum_informatik_wahlunterricht_sek_i.pdf',
  verified:true,gradeSpecific:true,
  grades:['7','8','9','10','11','12','13'],
  note:'Hessen — Kerncurriculum Informatik (Wahlunterricht Sek I, Oberstufe); Land-specific.'},
 PL:{source:'https://isap.sejm.gov.pl/isap.nsf/DocDetails.xsp?id=WDU20240001019',
  verified:true,gradeSpecific:true,
  grades:['4','5','6','7','8','1l','2l','3l'],
  note:'Dz.U. 2024 poz.1019 — Informatika od kl. IV szkoły podstawowej (w życie 01/09/2024).'}
};

export const EDUCATION_SCHOOL_YEAR='2026/27';
export const EDUCATION_EUROPE_COUNTRIES=Object.freeze('AD AL AT BA BE BG BY CH CY CZ DE DK EE ES FI FR GR HR HU IE IS IT LI LT LU LV MC MD ME MK MT NL NO PL PT RO RS RU SE SI SK SM TR UA XK GB-ENG GB-SCT GB-WLS GB-NIR'.split(' '));
export const EDUCATION_CORE_SUBJECTS=Object.freeze(['mathematics','physics','chemistry','biology','astronomy','history','geography','computing','literature','foreign_languages','exams']);
export const EDUCATION_SCHOOL_STAGES=Object.freeze(['beginner','lower','medium','advanced']);
const allowedCountries=new Set(EDUCATION_EUROPE_COUNTRIES);
const allowedSubjects=new Set(EDUCATION_CORE_SUBJECTS);
const rank={beginner:0,intermediate:1,advanced:2};
const stageRank={beginner:0,lower:0,medium:1,advanced:2};
const regionalRequirements={
 DE:'Land și tip de școală',AT:'Land și tip de școală',CH:'Canton și limbă de predare',
 ES:'Comunitate autonomă și filieră',BE:'Comunitate lingvistică',
 'GB-ENG':'Școală și, la GCSE, exam board','GB-SCT':'Calificare și traseu',
 'GB-WLS':'Școală și progres curricular','GB-NIR':'Exam board și traseu',
 PL:'Cohorta reformei și filieră',IT:'Tip de școală și cohortă',
 HU:'Gimnázium/technikum sau alt traseu',MD:'Limba de predare',
 RS:'Tip de școală și limbă',HR:'Gimnazija/strukovna',TR:'Tip de liceu'
};
const level=x=>x==='primary'?'beginner':x==='intermediate'?'medium':String(x||'');
const unit=(id,ro,en,focus='',lessonCount=0)=>({id:String(id),ro:String(ro),en:String(en||ro),focus:String(focus||''),lessonCount:Number(lessonCount)||0});
const scienceTopics=(topics,lessons,stage)=>topics.filter(x=>rank[x.minLevel||'beginner']<=stageRank[stage]).map(x=>
 unit(x.id,x.ro,x.en,'',lessons.filter(y=>y.topic===x.id).length));
export function educationCountrySchoolYears(country,stage){
 const code=String(country||'').toUpperCase(),st=level(stage);
 if(!allowedCountries.has(code)||!EDUCATION_SCHOOL_STAGES.includes(st))
  return {country:code,stage:st,years:[],status:'unmapped',source:null};
 const known=EDUCATION_SCHOOL_YEARS[code]?.[st];
 if(known?.length)return {country:code,stage:st,status:'mapped-years',source:null,
  years:known.map(x=>({...x,curriculumVerified:false}))};
 const scheme=EDUCATION_WORLDWIDE_SCHEMES[code];
 if(scheme)return {country:code,stage:st,status:'mapped-years-advisory',
  source:scheme.source||null,years:worldwideSchoolYears(code,st).map(x=>({...x,curriculumVerified:false}))};
 // National year names remain UNMAPPED. The common ISCED-inspired
 // fallback is an explicitly advisory sequence, matching the real Android
 // country/year picker rather than a single unusable 'grade-not-mapped' row.
 // P1/L1/U1 are study-sequence IDs, never national class identifiers.
 const advisoryStage=st==='beginner'?'primary':st;
 const advisory=st==='advanced'?
  worldwideSchoolYears(code,st).map(x=>({
   ...x,ro:'Studii universitare · orientativ',
   en:'Higher education · advisory',
   curriculumVerified:false,nationalYearVerified:false
  })):
  Array.from({length:4},(_,i)=>({
   id:'general-'+advisoryStage+'-'+(i+1),
   ro:'An orientativ '+(i+1)+' · '+(st==='beginner'?'primar':st==='lower'?'gimnazial':'liceal'),
   en:'Advisory '+(st==='beginner'?'primary':st==='lower'?'lower-secondary':'upper-secondary')+' year '+(i+1),
   curriculumVerified:false,nationalYearVerified:false
  }));
 return {country:code,stage:st,status:'grade-unmapped',
  source:EDUCATION_WORLDWIDE_FALLBACK.source,
  years:advisory};
}
function subjectInventory(subject,{country,stage,grade,track}){
 if(subject==='literature'){
  const path=litEuropeanPlan(country,stage,grade,track);
  return {units:path.units.map(x=>unit(x.id,x.label,x.label,x.focus)),
   verified:path.verified,gradeSpecific:Boolean(LIT_EU_PROGRAMS[country]?.byGrade?.[grade]),
   source:path.source,note:path.note||''};
 }
 if(subject==='history'||subject==='geography'){
  const path=hgSchoolChapters(country,subject,stage,grade);
  return {units:path.chapters.map(x=>unit(x.id,x.ro,x.en,x.query)),
   verified:path.status==='official-framework',
   gradeSpecific:path.status==='official-framework',source:path.source,note:''};
 }
 if(subject==='mathematics'){
  const years=mathCountryStudyYears({country,stage,years:educationCountrySchoolYears(country,stage).years});
  const selected=years.some(x=>x.id===grade)?grade:stage==='advanced'?years[0]?.id:grade;
  const path=mathCountryGradeAreas({country,stage,grade:selected,years});
  return {units:path.units,verified:false,gradeSpecific:false,source:path.source||null,note:path.note||''};
 }
 if(['physics','chemistry','biology','astronomy'].includes(subject)){
  const tables={
   physics:[PHYSICS_TOPICS,PHYSICS_LESSONS],chemistry:[CHEMISTRY_TOPICS,CHEMISTRY_LESSONS],
   biology:[BIOLOGY_TOPICS,BIOLOGY_LESSONS],astronomy:[ASTRONOMY_TOPICS,ASTRONOMY_LESSONS]
  };
  const [topics,lessons]=tables[subject];
  const schoolStage=stage==='beginner'?'primary':stage==='medium'?'upper':stage;
  const mappedYears=educationCountrySchoolYears(country,stage).years;
  const track=schoolStage==='advanced'?null:scienceGradeTopicPlan({
   country,subject,stage:schoolStage,grade,years:mappedYears,topics
  });
  const ordered=track&&Array.isArray(track.topics)?track.topics:topics.filter(x=>!x.specialty&&rank[x.minLevel||'beginner']<=stageRank[stage]);
  const astronomyEvidence=subject==='astronomy'?astronomyNationalAlignment({country,stage:schoolStage,grade}):null;
  return {units:ordered.map(x=>unit(x.id,x.ro,x.en,'',lessons.filter(y=>y.topic===x.id).length)),
   verified:false,gradeSpecific:false,source:astronomyEvidence?.source||null,
   note:astronomyEvidence?astronomyEvidence.noteRo:
    'Program general de științe diferențiat pe clase; nu este manual sau programă națională verificată.'};
 }
 if(subject==='computing'){
  // National sources for each finalized country's Informatics / Computing
  // curriculum. England: statutory National Curriculum PoS for KS1-KS3 (Y1-Y9);
  // KS4-5 are exam-board dependent. Romania: edu.ro curriculum + manuale.
  // Moldova: MECC ordin 906/2019 (gimnaziu VII-IX, liceu X-XII). France:
  // sciences numériques et technologie (cycle 3/collège) + NSI lycée. Italy:
  // DM 221/2025 nuclei di tecnologia + DM 211/2025 (liceo). Hessen: Kerncurriculum
  // Informatik Wahlunterricht Sek I + gymnasiale Oberstufe. Poland: Dz.U. 2024
  // poz.1019 (informatyka from class IV).
  const national=COUNTRY_COMPUTING_CURRICULA[country];
  const eng=country==='GB-ENG';
  const ks3=eng&&stage==='lower';
  const pathLevel=stage==='advanced'?'advanced':stage==='medium'||ks3?'medium':'beginner';
  const engSource=(eng&&(stage==='beginner'||ks3))?'https://www.gov.uk/government/publications/national-curriculum-in-england-computing-programmes-of-study'
   :stage==='medium'?'https://www.aqa.org.uk/subjects/computer-science-and-it/gcse/computer-science-8525':null;
  let source=engSource;
  if(national)source=national.source;
  const note=(stage==='medium'&&eng)?'GCSE Computer Science depinde de awarding body: AQA 8525, Pearson Edexcel 1CP2, OCR J277.':
   (stage==='advanced'&&eng)?'A-level Computer Science: AQA 7517, Pearson Edexcel 9COM, OCR H446.':
   (national&&national.note)?national.note:'';
  return {units:COMPUTING_PATHS.filter(p=>p.level===pathLevel).map(p=>
   unit(p.id,p.ro,p.en,'',COMPUTING_TOPICS.filter(t=>t.path===p.id).length)),
   verified:Boolean(national&&national.verified)||eng&&(stage==='beginner'||ks3),
   gradeSpecific:Boolean(national&&national.gradeSpecific),source:source||null,note:note};
 }
 if(subject==='foreign_languages'){
  // England: languages are statutory from KS2 (Y3) through KS3 (Y9); one
  // modern or ancient language minimum. Y1-Y2 and GCSE years stay general.
  const eng=country==='GB-ENG';
  const engStatutory=['Y3','Y4','Y5','Y6','Y7','Y8','Y9'].includes(grade);
  return {units:FOREIGN_TOPICS.map(t=>unit(t.id,t.ro,t.en)),
   verified:eng&&engStatutory,gradeSpecific:false,
   source:eng&&engStatutory?'https://www.gov.uk/government/publications/national-curriculum-in-england-languages-programmes-of-study':null,
   note:'CEFR este un nivel de competență, nu un an școlar.'+(eng&&!engStatutory?
    ' În Anglia, programa de limbi moderne devine obligatorie din KS2 (Y3); la GCSE/A-level specificațiile aparțin awarding body-urilor.':'')};
 }
 if(subject==='exams'){
  const specs=examByGrade(country,grade);
  return {units:specs.map(x=>unit(x.id,x.ro||x.name||x.id,x.en||x.name||x.id)),
   verified:false,gradeSpecific:specs.length>0,source:null,
   note:'Simulările originale nu sunt subiecte oficiale de examen.'};
 }
 return {units:[],verified:false,gradeSpecific:false,source:null,note:''};
}
export function educationSubjectSchoolPlan({country,stage,grade,subject,track='',region='',manual=''}={}){
 const code=String(country||'').toUpperCase(),st=level(stage),g=String(grade||''),key=String(subject||'');
 const school=educationCountrySchoolYears(code,st);
 const mathsYears=key==='mathematics'?mathCountryStudyYears({country:code,stage:st,years:school.years}):[];
 const valid=allowedCountries.has(code)&&allowedSubjects.has(key)&&
  (school.years.some(x=>x.id===g)||mathsYears.some(x=>x.id===g))&&
  !(key==='mathematics'&&code==='PL'&&st==='beginner'&&g==='IV')&&
  // ES Mathematics choices for ESO 4/Bachillerato must specify A/B or
  // the correct Bachillerato modality. Other subjects retain the original
  // national school-year IDs without any changes to their existing picker.
  !(key==='mathematics'&&['ES','MT','RO'].includes(code)&&
    !mathsYears.some(x=>x.id===g));
 if(!valid)return {country:code,stage:st,grade:g,subject:key,status:'invalid-selection',
  units:[],schoolYear:EDUCATION_SCHOOL_YEAR,gradeStatus:school.status,verifiedManual:false};
 const data=subjectInventory(key,{country:code,stage:st,grade:g,track});
 const status=data.verified?'framework-verified':data.gradeSpecific?'grade-content-unverified':'general-learning';
 const requires=regionalRequirements[code]||null;
 return {country:code,stage:st,grade:g,subject:key,status,gradeStatus:school.status,
  schoolYear:EDUCATION_SCHOOL_YEAR,units:data.units,source:data.source||null,
  verifiedManual:false,gradeContentSpecific:Boolean(data.gradeSpecific),
  track:String(track||''),region:String(region||''),manual:String(manual||''),
  requires,notes:[
   status==='framework-verified'?
    'Cadru curricular verificat; ordinea lecțiilor nu reprezintă cuprinsul obligatoriu al unui manual.':
    'Parcurs general: programa completă pentru această țară și clasă nu a fost verificată.',
   ...(requires&&!region?['Pentru programa exactă trebuie precizat: '+requires]:[]),
   ...(data.note?[data.note]:[])
  ]};
}
export function educationAllSubjectsForClass(country,stage,grade,extra={}){
 return EDUCATION_CORE_SUBJECTS.map(subject=>
  educationSubjectSchoolPlan({country,stage,grade,subject,...extra}));
}
export function educationCoverageTotals(){
 const totals={countries:EDUCATION_EUROPE_COUNTRIES.length,subjects:EDUCATION_CORE_SUBJECTS.length,
  grades:0,combinations:0,frameworkVerified:0,gradeContentUnverified:0,generalLearning:0,
  unmappedStages:0,missingUnits:0};
 const recordPlan=plan=>{
  if(plan.status==='invalid-selection')return;
  totals.combinations++;
  if(plan.status==='framework-verified')totals.frameworkVerified++;
  else if(plan.status==='grade-content-unverified')totals.gradeContentUnverified++;
  else totals.generalLearning++;
  if(!plan.units.length)totals.missingUnits++;
 };
 for(const code of EDUCATION_EUROPE_COUNTRIES)for(const stage of EDUCATION_SCHOOL_STAGES){
  const years=educationCountrySchoolYears(code,stage);
  if(years.status==='grade-unmapped')totals.unmappedStages++;
  const separateMathYears=['ES','MT','RO'].includes(code);
  const mathYears=separateMathYears?
   mathCountryStudyYears({country:code,stage,years:years.years}):[];
  const canonicalIds=new Set(years.years.map(x=>String(x.id)));
  const mathIds=new Set(mathYears.map(x=>String(x.id)));
  for(const year of years.years){
   totals.grades++;
   for(const plan of educationAllSubjectsForClass(code,stage,year.id)){
    // In Spain the shared school year 4º ESO and the two generic Bach years
    // do not designate a unique mathematics course. Count the specific
    // Mathematics A/B and Bach modalities instead, never count placeholders
    // as incomplete lesson sets.
    if(separateMathYears&&plan.subject==='mathematics'&&!mathIds.has(String(year.id)))continue;
    recordPlan(plan);
   }
  }
  if(separateMathYears)for(const maths of mathYears){
   if(canonicalIds.has(String(maths.id)))continue;
   recordPlan(educationSubjectSchoolPlan({
    country:code,stage,grade:maths.id,subject:'mathematics'
   }));
  }
 }
 return totals;
}

// Non-negotiable gate: a UI which merely accepts a country/grade is not a
// complete educational curriculum. A single successful Android build is not
// evidence of lesson completeness. Manual and device reviews remain additional
// acceptance criteria after this automated coverage gate is green.
export function educationCompletionGate(){
 const totals=educationCoverageTotals();
 const missingCurriculum=totals.generalLearning+totals.gradeContentUnverified;
 const ready=totals.unmappedStages===0&&totals.missingUnits===0&&missingCurriculum===0;
 return {ready,schoolYear:EDUCATION_SCHOOL_YEAR,totals,
  blockers:[
   ...(totals.unmappedStages?['Unmapped national school-year stages: '+totals.unmappedStages]:[]),
   ...(totals.generalLearning?['Country/class/subject combinations with only general-learning outlines: '+totals.generalLearning]:[]),
   ...(totals.gradeContentUnverified?['Grade-specific content awaiting official verification: '+totals.gradeContentUnverified]:[]),
   ...(totals.missingUnits?['Missing chapter lists: '+totals.missingUnits]:[]),
   'Manual edition and on-device lesson quality must be verified separately.'
  ]};
}
