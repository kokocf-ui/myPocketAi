// Which school years each Education subject may show (decided by the user, 2 Dec 2026).
//
// Rule: for a country and a subject, show ONLY the school years in which the
// subject is officially taught — national curriculum (programa școlară) plus an
// approved textbook — and for which lessons have been written after that
// curriculum. University stays available. Years without a textbook (only
// worksheets, optional subjects without a manual, years before the subject
// starts) are not shown and no lessons are invented for them.
//
// 1) EDUCATION_TEACHING_YEARS: countries verified one by one against the
//    official framework plans. Only these entries decide for that country.
// 2) Every other country: only years that have an authored national pack
//    (public/education/<subject>/authored/catalog.json). Mathematics keeps its
//    per-country packs. Generated "general" year lists are NOT lessons.
// Integrated primary subjects appear under the matching subject only when they
// have an approved textbook (e.g. RO "Științe ale naturii" III–IV → Biology).
import literatureCatalog from './public/education/literature/authored/catalog.json' with {type:'json'};
import historyCatalog from './public/education/history/authored/catalog.json' with {type:'json'};
import geographyCatalog from './public/education/geography/authored/catalog.json' with {type:'json'};
import computingCatalog from './public/education/computing/authored/catalog.json' with {type:'json'};
import mathCatalog from './public/education/math/authored/catalog.json' with {type:'json'};
import physicsCatalog from './public/education/physics/authored/catalog.json' with {type:'json'};
import chemistryCatalog from './public/education/chemistry/authored/catalog.json' with {type:'json'};
import biologyCatalog from './public/education/biology/authored/catalog.json' with {type:'json'};
import astronomyCatalog from './public/education/astronomy/authored/catalog.json' with {type:'json'};
import {DE_GRADE_LESSONS} from './education_grade_lessons_de.mjs';
import {DE_HESSEN_G9_CURRICULUM_FRAMEWORKS,DE_HESSEN_G9_FRAMEWORK_GRADE_IDS} from './education_germany_hessen.mjs';
import {ENGLAND_GRADE_LESSONS} from './education_grade_lessons_eng.mjs';
import {FR_GRADE_LESSONS} from './education_grade_lessons_fr.mjs';
import {IT_GRADE_LESSONS} from './education_grade_lessons_it.mjs';
import {MD_GRADE_LESSONS} from './education_grade_lessons_md.mjs';
import {PL_GRADE_LESSONS} from './education_grade_lessons_pl.mjs';

const span=(a,b)=>Array.from({length:b-a+1},(_,i)=>String(a+i));

export const EDUCATION_TEACHING_SUBJECTS=Object.freeze(['math','literature','history','geography','computing','physics','chemistry','biology','astronomy']);

const RO_TEACHING_YEARS=Object.freeze({
  // Planul-cadru primar OMEN 3371/2013 (CP–IV), gimnaziu OMENCS 3590/2016, liceu OMEC 4350/2025.
  math:Object.freeze({school:[...span(1,12),'9-SCI'],source:'Matematică (și explorarea mediului I–II): OMEN 3418/2013, 5003/2014, 3393/2017; liceu M1'}),
  literature:Object.freeze({school:span(1,12),source:'Comunicare în limba română I–II, Limba și literatura română III–XII'}),
  history:Object.freeze({school:span(4,12),source:'Istorie din clasa a IV-a (OMEN 5003/2014)'}),
  geography:Object.freeze({school:span(4,12),source:'Geografie din clasa a IV-a (OMEN 5003/2014)'}),
  computing:Object.freeze({school:span(5,12),source:'Informatică și TIC din clasa a V-a (OMEN 3393/2017); în ciclul primar nu există disciplină cu manual'}),
  physics:Object.freeze({school:span(6,12),source:'Fizică din clasa a VI-a (OMEN 3393/2017)'}),
  chemistry:Object.freeze({school:span(7,12),source:'Chimie din clasa a VII-a (OMEN 3393/2017)'}),
  biology:Object.freeze({school:span(3,12),integrated:Object.freeze({'3':'Științe ale naturii','4':'Științe ale naturii'}),source:'Științe ale naturii III–IV (manual aprobat), Biologie V–XII'}),
  // Astronomy is only an optional subject (CDEOȘ) without an approved textbook:
  // „Aventura cunoașterii Universului” (V, VII) and OMEC 4414/2026 (IX–XII).
  astronomy:Object.freeze({school:Object.freeze([]),source:'Doar opțional (CDEOȘ), fără manual: OMEC 4414/2026 pentru IX–XII'})
});

// Austria: official years per subject from the Stundentafeln (ids = Schulstufe 1..13).
// Volksschule 1–4 (Lehrplan BGBl. II Nr. 1/2023), Mittelschule/AHS-Unterstufe 5–8 (BGBl. II Nr. 185/2012
// i. d. F. BGBl. II Nr. 1/2023, in force for all Schulstufen from 2026/27), AHS-Oberstufe 9–12
// (BGBl. II Nr. 133/2000 i. d. F. 2023). Only years that ALSO have authored lessons become visible.
export const EDUCATION_OFFICIAL_YEARS=Object.freeze({
 AT:Object.freeze({
  math:Object.freeze({school:span(1,12),source:'Mathematik 1.–12. Schulstufe (VS, MS/AHS-Unterstufe, AHS-Oberstufe); BHS 13 hat eigene Lehrpläne'}),
  literature:Object.freeze({school:span(1,12),source:'Deutsch 1.–12. Schulstufe; approbierte Schulbücher der Schulbuchliste (z. B. Deutsch Sprachbuch 2–4, Vielfach Deutsch 1–4, sprachreif 1–3/4, öbv); Universität Wien BA Deutsche Philologie Studienjahre 1–3 (EDUCATION_AUTHORED_UNI_YEARS)'}),
  history:Object.freeze({school:span(6,12),source:'Geschichte und Politische Bildung: MS/AHS 2.–4. Klasse (6.–8. Schulstufe), AHS-Oberstufe 5.–8. Klasse; approbierte Schulbücher (Zeitbilder 2–4, Zeitbilder 5–8, öbv); Universität Wien BA Geschichte Studienjahre 1–3 (EDUCATION_AUTHORED_UNI_YEARS)'}),
  geography:Object.freeze({school:span(5,12),source:'Geografie und wirtschaftliche Bildung: MS/AHS 1.–4. Klasse, AHS-Oberstufe 5.–8. Klasse'}),
  computing:Object.freeze({school:span(5,9),source:'Digitale Grundbildung (Pflichtgegenstand) 5.–8. Schulstufe; Informatik AHS 5. Klasse (9. Schulstufe)'}),
  physics:Object.freeze({school:span(6,12),source:'Physik MS/AHS 2.–4. Klasse; AHS-Oberstufe (Realgymnasium 5.–8., Gymnasium 6.–8. Klasse)'}),
  chemistry:Object.freeze({school:['8','11','12'],source:'Chemie MS/AHS 4. Klasse; AHS-Oberstufe 7.–8. Klasse'}),
  biology:Object.freeze({school:span(5,12),source:'Biologie und Umweltbildung MS/AHS 1.–4. Klasse; AHS-Oberstufe (Realgymnasium 5.–8. Klasse); Sachunterricht VS integriert, ohne eigenes Biologiebuch'}),
  astronomy:Object.freeze({school:Object.freeze([]),source:'Kein eigener Pflichtgegenstand; Astronomie ist Teil von Physik'})
 })
});

const catalogs={literature:literatureCatalog,history:historyCatalog,geography:geographyCatalog,computing:computingCatalog,
 math:mathCatalog,physics:physicsCatalog,chemistry:chemistryCatalog,biology:biologyCatalog,astronomy:astronomyCatalog};

// Older authored literature years stored by grade outside the catalog
// (public/education/literature/authored/<CC>/<grade>.json).
export const EDUCATION_LITERATURE_GRADE_FILES=Object.freeze({FR:Object.freeze(['CP']),HU:Object.freeze(['1','2','3','4'])});
// History/Geography year lessons written after the national programmes.
const nationalHistoryGeography={DE:DE_GRADE_LESSONS,'GB-ENG':ENGLAND_GRADE_LESSONS,FR:FR_GRADE_LESSONS,
 IT:IT_GRADE_LESSONS,MD:MD_GRADE_LESSONS,PL:PL_GRADE_LESSONS};

// subject → country → school-year ids that have an authored national pack.
export const EDUCATION_AUTHORED_YEARS=Object.freeze((()=>{
 const out={};
 const add=(subject,country,grade)=>{
  const c=String(country||'').toUpperCase(),g=String(grade||'');
  if(!c||!g||/^uni-/.test(g))return;
  const list=((out[subject]??={})[c]??=[]);
  if(!list.includes(g))list.push(g);
 };
 for(const [subject,catalog] of Object.entries(catalogs)){
  out[subject]??={};
  for(const row of catalog?.years||[])if(row?.stage!=='advanced')add(subject,row?.country,row?.grade);
 }
 for(const [country,grades] of Object.entries(EDUCATION_LITERATURE_GRADE_FILES))for(const g of grades)add('literature',country,g);
 for(const [country,lessons] of Object.entries(nationalHistoryGeography))for(const subject of ['history','geography'])
  for(const g of Object.keys(lessons?.[subject]||{}))add(subject,country,g);
 return out;
})());

// Hessen uses a regional framework map and a distinct authored-lesson map.
// Framework bands describe cited document scope; selectors expose only authored
// grades within those bands. A missing authored grade is not a claim that a
// subject is absent from the school's timetable.
const DE_HESSEN_SCHOOL_GRADE_IDS=new Set(
 Object.values(DE_HESSEN_G9_FRAMEWORK_GRADE_IDS).flat()
);
export const DE_HESSEN_AUTHORED_SUBJECT_YEARS=Object.freeze(Object.fromEntries(
 Object.entries(DE_HESSEN_G9_CURRICULUM_FRAMEWORKS).map(([subject])=>[
  subject,Object.freeze((EDUCATION_AUTHORED_YEARS[subject]?.DE||[])
   .filter(grade=>DE_HESSEN_SCHOOL_GRADE_IDS.has(grade)&&
    DE_HESSEN_G9_FRAMEWORK_GRADE_IDS[subject]?.includes(grade))
   .sort((a,b)=>Number(a)-Number(b)))
 ])
));
export const DE_HESSEN_AUTHORED_SUBJECTS_BY_GRADE=Object.freeze(Object.fromEntries(
 Array.from({length:13},(_,i)=>String(i+1)).map(grade=>[
  grade,Object.freeze(Object.entries(DE_HESSEN_AUTHORED_SUBJECT_YEARS)
   .filter(([,years])=>years.includes(grade)).map(([subject])=>subject))
 ])
));

// Verified countries. RO: every official year is authored. Other verified countries:
// official years ∩ authored years, so a year appears as soon as its lessons exist.
// Mathematics stays on its per-country packs until the first national math year is authored.
export const EDUCATION_TEACHING_YEARS=Object.freeze((()=>{
 const out={RO:RO_TEACHING_YEARS};
 for(const [country,subjects] of Object.entries(EDUCATION_OFFICIAL_YEARS)){
  const entry={};
  for(const [subject,plan] of Object.entries(subjects)){
   const authored=EDUCATION_AUTHORED_YEARS[subject]?.[country]||[];
   const school=plan.school.filter(g=>authored.includes(g));
   if(subject==='math'&&!school.length)continue;
   entry[subject]=Object.freeze({school:Object.freeze(school),official:plan.school,source:plan.source});
  }
  out[country]=Object.freeze(entry);
 }
 return out;
})());

export function educationSubjectKey(moduleKey,subject=''){
 const m=String(moduleKey||''),s=String(subject||'');
 if(m==='math'||m==='mathematics')return 'math';
 if(m==='literature'||m==='computing')return m;
 if(m==='history')return s==='geography'?'geography':'history';
 if(m==='science')return ['physics','chemistry','biology','astronomy'].includes(s)?s:'';
 return '';
}

export function educationSubjectYearVisible(country,subject,grade){
 const c=String(country||'').toUpperCase(),s=String(subject||''),g=String(grade??'');
 if(!EDUCATION_TEACHING_SUBJECTS.includes(s))return true;
 // User policy: Astronomy has a university route only, in every country.
 if(s==='astronomy')return false;
 const verified=EDUCATION_TEACHING_YEARS[c]?.[s];
 if(verified)return verified.school.includes(g);
 if(c==='DE'){
  if(s==='math'&&/^uni-ba-\d$/.test(g))return true;
  return (DE_HESSEN_AUTHORED_SUBJECT_YEARS[s]||[]).includes(g);
 }
 if(s==='math')return true;
 return (EDUCATION_AUTHORED_YEARS[s]?.[c]||[]).includes(g);
}

// subject → country → authored university study years (uni-ba-N), e.g. DE History.
export const EDUCATION_AUTHORED_UNI_YEARS=Object.freeze((()=>{
 const out={};
 for(const [subject,catalog] of Object.entries(catalogs))for(const row of catalog?.years||[]){
  const c=String(row?.country||'').toUpperCase(),g=String(row?.grade||'');
  if(row?.stage!=='advanced'||!c||!/^uni-ba-\d$/.test(g))continue;
  const list=((out[subject]??={})[c]??=[]);if(!list.includes(g))list.push(g);
 }
 for(const s of Object.values(out))for(const list of Object.values(s))list.sort();
 return out;
})());

const browserTeaching=Object.fromEntries(Object.entries(EDUCATION_TEACHING_YEARS).map(([c,subjects])=>
 [c,Object.fromEntries(Object.entries(subjects).map(([s,v])=>[s,[...v.school]]))]));

export const EDUCATION_TEACHING_YEARS_SCRIPT=
 'const EDU_TEACHING_YEARS='+JSON.stringify(browserTeaching)+';\n'+
 'const EDU_AUTHORED_SCHOOL_YEARS='+JSON.stringify(EDUCATION_AUTHORED_YEARS)+';\n'+
 'const EDU_DE_HESSEN_AUTHORED_SUBJECT_YEARS='+JSON.stringify(DE_HESSEN_AUTHORED_SUBJECT_YEARS)+';\n'+
 'const EDU_AUTHORED_UNI_YEARS='+JSON.stringify(EDUCATION_AUTHORED_UNI_YEARS)+';\n'+
 'const EDU_TEACHING_SUBJECTS='+JSON.stringify(EDUCATION_TEACHING_SUBJECTS)+';\n'+
 'var eduSubjectKey='+educationSubjectKey.toString()+';\n'+
 'var eduSubjectYearVisible='+String.raw`function eduSubjectYearVisible(country,subject,grade){
 const c=String(country||'').toUpperCase(),s=String(subject||''),g=String(grade??'');
 if(!EDU_TEACHING_SUBJECTS.includes(s))return true;
 if(s==='astronomy')return false;
 const verified=EDU_TEACHING_YEARS[c]?.[s];
 if(verified)return verified.includes(g);
 if(c==='DE'){
  if(s==='math'&&g.startsWith('uni-ba-'))return true;
  return (EDU_DE_HESSEN_AUTHORED_SUBJECT_YEARS[s]||[]).includes(g);
 }
 if(s==='math')return true;
 return (EDU_AUTHORED_SCHOOL_YEARS[s]?.[c]||[]).includes(g);
}`+';\n'+
 // One short line where a country has no school years yet for a subject.
 'var eduSchoolYearsPendingNote='+String.raw`function eduSchoolYearsPendingNote(){
 const p=document.createElement('p');p.className='edu-school-years-pending';
 p.textContent=(typeof learningLabel==='function'?learningLabel('Clasele apar doar unde materia se predă cu manual și lecțiile sunt gata.','School years appear only where the subject is taught with a textbook and the lessons are ready.'):'Clasele apar doar unde materia se predă cu manual și lecțiile sunt gata.');
 p.style.cssText='margin:6px 2px 10px;opacity:.85;';
 return p;
}`+';\n';
