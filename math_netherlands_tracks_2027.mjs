// Netherlands upper-secondary mathematics tracks and publisher TOC alignment.
// Sources identify the applicable syllabus/manual stream; they do not imply
// that an entire course or a school's annual pacing has been verified.
export const NETHERLANDS_MATH_SOURCES_2027 = Object.freeze({
  primary: 'https://www.slo.nl/thema/meer/actualisatie-kerndoelen-examenprogramma/actualisatie-kerndoelen/rekenen-wiskunde/@25212/kerndoelen-primair-onderwijs/',
  lowerSecondary: 'https://www.slo.nl/thema/meer/actualisatie-kerndoelen-examenprogramma/actualisatie-kerndoelen/rekenen-wiskunde/@25214/kerndoelen-voortgezet-onderwijs/',
  vmbo: 'https://www.examenblad.nl/2027/vmbo-gl/documenten/syllabus-wiskunde-vmbo-2027',
  havoA: 'https://www.examenblad.nl/2027/havo/documenten/syllabus-wiskunde-a-havo',
  havoB: 'https://www.examenblad.nl/2027/havo/documenten/syllabus-wiskunde-b-havo',
  vwoA: 'https://www.examenblad.nl/2027/vwo/vakken/exacte-vakken/wiskunde-a-vwo',
  vwoB: 'https://www.examenblad.nl/2027/vwo/vakken/exacte-vakken/wiskunde-b-vwo',
  vwoC: 'https://www.examenblad.nl/2027/vwo/vakken/exacte-vakken/wiskunde-c-vwo',
  examIndex: 'https://www.examenblad.nl/2027/vakken/exacte-vakken/wiskunde',
  textbookIndex: 'https://www.noordhoff.nl/voortgezet-onderwijs/wiskunde/getal-en-ruimte/inhoudsopgaven',
  textbookGradeGuide: 'https://www.noordhoff.nl/klantenservice/article/secondary/Wiskunde---Bij-welke-leerjaren-horen-de-verschillende-delen',
  universityWO: 'https://www.uu.nl/bachelors/wiskunde/studieprogramma'
});

import {mathCountryCourseEntries} from './math_depth_courses.mjs';
import {netherlandsVmboMathLessons} from './math_netherlands_vmbo_2027.mjs';

const COURSE_TOPICS = Object.freeze({
  'VMBO-BB': ['number-relations','measurement','geometry','functions','statistics'],
  'VMBO-KB': ['number-relations','algebra','functions','geometry','statistics'],
  'VMBO-GLTL': ['number-relations','algebra','functions','geometry','statistics'],
  'HAVO-A': ['algebra','functions','statistics'],
  'HAVO-B': ['algebra','functions','geometry'],
  'HAVO-D': ['algebra','functions','geometry','statistics'],
  'VWO-A': ['algebra','functions','statistics'],
  'VWO-B': ['algebra','functions','geometry'],
  'VWO-C': ['algebra','functions','statistics','geometry'],
  'VWO-D': ['algebra','functions','geometry','statistics']
});
const TOPIC_LABELS = Object.freeze({
  'number-relations':['Getallen en verhoudingen','Numbers and ratios'],
  measurement:['Rekenen en meten','Calculation and measurement'],
  geometry:['Meetkunde','Geometry'], algebra:['Algebraïsche verbanden','Algebraic relationships'],
  functions:['Functies, tabellen en grafieken','Functions, tables and graphs'],
  statistics:['Statistiek en kans','Statistics and probability'],
  trigonometry:['Goniometrie','Trigonometry'], analysis:['Verandering en analyse','Change and analysis'],
  discrete:['Discrete wiskunde','Discrete mathematics']
});
const TEXTBOOK_PARTS = Object.freeze({
  'VMBO4-BB':'Getal & Ruimte 13e editie · 4 vmbo basis: 4B1 + 4B2',
  'VMBO4-KB':'Getal & Ruimte 13e editie · 4 vmbo kader: 4K1 + 4K2',
  'VMBO4-GLTL':'Getal & Ruimte 13e editie · 4 vmbo-kgt: 4KGT1 + 4KGT2',
  'HAVO4-A':'Getal & Ruimte 13e editie · havo Wiskunde A · delen 1–2 (klas 4)',
  'HAVO5-A':'Getal & Ruimte 13e editie · havo Wiskunde A · delen 2–3 (klas 5)',
  'HAVO4-B':'Getal & Ruimte 13e editie · havo Wiskunde B · delen 1–2 (klas 4)',
  'HAVO5-B':'Getal & Ruimte 13e editie · havo Wiskunde B · delen 2–3 (klas 5)',
  'HAVO4-D':'Getal & Ruimte 13e editie · havo Wiskunde D · delen 1–2 (klas 4)',
  'HAVO5-D':'Getal & Ruimte 13e editie · havo Wiskunde D · delen 2–3 (klas 5)',
  'VWO4-A':'Getal & Ruimte 13e editie · vwo Wiskunde A · deel 1 + AC-deel 2 (klas 4)',
  'VWO5-A':'Getal & Ruimte 13e editie · vwo Wiskunde A · delen 2–3 (klas 5)',
  'VWO6-A':'Getal & Ruimte 13e editie · vwo Wiskunde A · delen 3–4 (klas 6)',
  'VWO4-B':'Getal & Ruimte 13e editie · vwo Wiskunde B · delen 1–2 (klas 4)',
  'VWO5-B':'Getal & Ruimte 13e editie · vwo Wiskunde B · delen 2–3 (klas 5)',
  'VWO6-B':'Getal & Ruimte 13e editie · vwo Wiskunde B · delen 3–4 (klas 6)',
  'VWO4-C':'Getal & Ruimte 13e editie · vwo Wiskunde C · deel 1 + AC-deel 2 (klas 4)',
  'VWO5-C':'Getal & Ruimte 13e editie · vwo Wiskunde C · delen 2–3 (klas 5)',
  'VWO6-C':'Getal & Ruimte 13e editie · vwo Wiskunde C · delen 3–4 (klas 6)',
  'VWO4-D':'Getal & Ruimte 13e editie · vwo Wiskunde D · delen 1–2 (klas 4)',
  'VWO5-D':'Getal & Ruimte 13e editie · vwo Wiskunde D · delen 2–3 (klas 5)',
  'VWO6-D':'Getal & Ruimte 13e editie · vwo Wiskunde D · delen 3–4 (klas 6)'
});
const sourceFor = (track,course) => track==='VMBO'?NETHERLANDS_MATH_SOURCES_2027.vmbo:
  track==='HAVO'?(course==='A'?NETHERLANDS_MATH_SOURCES_2027.havoA:course==='B'?NETHERLANDS_MATH_SOURCES_2027.havoB:NETHERLANDS_MATH_SOURCES_2027.examIndex):
  course==='A'?NETHERLANDS_MATH_SOURCES_2027.vwoA:course==='B'?NETHERLANDS_MATH_SOURCES_2027.vwoB:course==='C'?NETHERLANDS_MATH_SOURCES_2027.vwoC:NETHERLANDS_MATH_SOURCES_2027.examIndex;
const nativeCourse = (track,course,grade) => track==='VMBO'
 ? `VMBO · klas 4 · ${course==='GLTL'?'GL/TL':course}`
 : `${track} · klas ${String(grade).match(/[456]/)?.[0]||''} · Wiskunde ${course}`;

export function netherlandsMathUpperYears(){
 const rows=[];
 for(const suffix of ['BB','KB','GLTL']){
  const course='VMBO-'+suffix,grade='VMBO4-'+suffix;
  rows.push({id:grade,ro:`VMBO 4 · ${suffix==='GLTL'?'GL/TL':suffix}`,en:`VMBO 4 · ${suffix==='GLTL'?'GL/TL':suffix}`,
   native:`VMBO · klas 4 · ${suffix==='GLTL'?'GL/TL':suffix}`,nativeLang:'nl',track:'VMBO',course:suffix,
   source:sourceFor('VMBO',suffix),textbookTitle:TEXTBOOK_PARTS[grade],textbookUrl:NETHERLANDS_MATH_SOURCES_2027.textbookIndex,
   curriculumVerified:false,nationalYearVerified:true,verifiedCurriculum:false,stage:'medium',countryFrameworkSpecific:true});
 }
 for(const [track,grades,courses] of [['HAVO',[4,5],['A','B','D']],['VWO',[4,5,6],['A','B','C','D']]])for(const n of grades)for(const course of courses){
  const grade=`${track}${n}-${course}`;
  rows.push({id:grade,ro:`${track} ${n} · Wiskunde ${course}`,en:`${track} ${n} · Mathematics ${course}`,
   native:nativeCourse(track,course,grade),nativeLang:'nl',track,course,
   source:sourceFor(track,course),textbookTitle:TEXTBOOK_PARTS[grade],textbookUrl:NETHERLANDS_MATH_SOURCES_2027.textbookIndex,
   curriculumVerified:false,nationalYearVerified:true,verifiedCurriculum:false,stage:'medium',countryFrameworkSpecific:true});
 }
 return rows;
}
export function netherlandsMathUpperProfile(grade){
 const row=netherlandsMathUpperYears().find(x=>x.id===String(grade));
 if(!row)return null;
 const courseKey=row.track==='VMBO'?`VMBO-${row.course}`:`${row.track}-${row.course}`;
 const yearNumber=Number(String(grade).match(/(4|5|6)/)?.[1]||4);
 let topics=[...(COURSE_TOPICS[courseKey]||[])];
 if(row.track!=='VMBO'&&yearNumber>=5&&['B','D'].includes(row.course))topics.push('trigonometry','analysis');
 if(row.track!=='VMBO'&&yearNumber>=5&&row.course==='A')topics.push('analysis');
 const units=topics.map(id=>({id,ro:TOPIC_LABELS[id]?.[0]||id,en:TOPIC_LABELS[id]?.[1]||id,
  native:TOPIC_LABELS[id]?.[0]||id,nativeLang:'nl',focus:'',countrySpecific:true,
  countryFrameworkSpecific:true,curriculumCompletion:'partial-source-review',curriculumSource:row.source,
  manualExample:row.textbookUrl,lessonCount:3}));
 const routeNote=row.course==='D'
  ?'Wiskunde D is a school-exam course, not a separate central-exam syllabus; topic ordering and content depend on the school.'
  :row.track==='VMBO'
   ?'The official 2027 syllabus has BB, KB and GT variants. This route links the matching Getal & Ruimte 13e-edition contents, but the authored shared exercises have not been independently calibrated to every variant.'
   :'The CvTE syllabus identifies the course/exam content for 2027. Noordhoff maps book parts to years as listed; schools may pace them differently, so these exercises are not an exhaustive chapter-by-chapter textbook course.';
 return {status:'general-learning',country:'NL',stage:'medium',grade:row.id,track:row.track,course:row.course,
  source:row.source,manualExample:row.textbookUrl,textbookTitle:row.textbookTitle,note:`Netherlands ${row.id}. ${routeNote}`,
  curriculumVerified:false,gradeSpecific:true,units};
}
export function netherlandsMathUpperLessons(grade,topic){
 const row=netherlandsMathUpperYears().find(x=>x.id===String(grade));
 if(!row)return [];
 let entries=[];
 if(row.track==='VMBO'){
  entries=netherlandsVmboMathLessons(topic);
 }else{
  const number=Number(String(grade).match(/(4|5|6)/)?.[1]||4);
  const baseGrade=`V${number}`;
  entries=mathCountryCourseEntries({country:'NL',stage:'intermediate',grade:baseGrade,phase:1,phases:[1,2,3,4],topic});
 }
 const yearNumber=Number(String(grade).match(/(4|5|6)/)?.[1]||4);
 const start=entries.length<=3?0:yearNumber===4?0:yearNumber===5?Math.floor((entries.length-3)/2):entries.length-3;
 return entries.slice(start,start+3).map((entry,index)=>Object.freeze({
  ...entry,id:`math-nl-${String(grade).toLowerCase()}-${String(topic)}-${String(index+1).padStart(2,'0')}`,
  subject:'math',level:'intermediate',stage:'intermediate',country:'NL',
  grade:row.id,track:row.track,course:row.course,
  source:row.source,sourceStatus:'source-topic-reference-not-validated',
  curriculumSource:row.source,manualExample:row.textbookUrl,
  curriculumCompletion:'partial-source-review',
  curriculumFrame:`Țările de Jos · ${row.id}. Exemplu didactic original cu referință la programa/syllabus-ul relevant și cuprinsul ${row.textbookTitle}. Nu este copiat din manual și nu certifică parcurgerea integrală sau calendarul anual al școlii.`
 }));
}
export function netherlandsMathUpperTextbook(grade){
 const row=netherlandsMathUpperYears().find(x=>x.id===String(grade));
 return row?{id:`tb-nl-${String(grade).toLowerCase()}`,title:row.textbookTitle,
  authors:'Noordhoff',publisher:'Noordhoff',approvalOrder:'Publisher contents map, not a national approval',
  syllabus:row.source,url:row.textbookUrl,labelRo:row.textbookTitle+' · inhoudsopgave Noordhoff',
  labelEn:row.textbookTitle+' · Noordhoff contents'}:null;
}
