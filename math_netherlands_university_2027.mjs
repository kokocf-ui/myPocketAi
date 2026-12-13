// Netherlands higher-education mathematics: explicit evidence boundary.
// UU's Wiskunde bachelor is a three-year WO programme; no national HBO
// mathematics degree or common annual sequence is claimed here.
import {mathInDepthEntries} from './math_depth_courses.mjs';

export const NETHERLANDS_WO_MATH_2027_SOURCE =
  'https://www.uu.nl/bachelors/wiskunde/studieprogramma';

const YEAR_COURSES = Object.freeze({
  '1': {
    labelRo:'WO · bachelor Wiskunde · anul 1', labelEn:'WO · Mathematics bachelor · Year 1',
    topics:['analysis','linear-algebra','discrete'],
    focus:'UU publică în anul 1 calcul și analiză, algebră liniară, demonstrații, programare și probabilități. Unitățile aplicației sunt exemple originale, nu syllabus-ul complet al UU.'
  },
  '2': {
    labelRo:'WO · bachelor Wiskunde · anul 2', labelEn:'WO · Mathematics bachelor · Year 2',
    topics:['analysis','linear-algebra','statistics'],
    focus:'A doua fază este orientată spre continuarea analizei și algebrei și probabilitate. Oferta efectivă depinde de programul și opțiunile studentului; pachetul este consultativ.'
  },
  '3': {
    labelRo:'WO · bachelor Wiskunde · anul 3', labelEn:'WO · Mathematics bachelor · Year 3',
    topics:['differential','analysis','discrete'],
    focus:'Anul 3 al bachelor-ului UU poate include opționale și proiectul final. Temele din pachet sunt exemple disciplinare, nu o reproducere a catalogului de cursuri.'
  },
  '4': {
    labelRo:'WO · studii avansate · fază consultativă', labelEn:'WO · advanced study · advisory phase',
    topics:['analysis','statistics','discrete'],
    focus:'Fază suplimentară după bachelor, doar pentru orientare. Nu este anul 4 al bachelor-ului UU, nu reprezintă un master specific și nu este aliniată la un program instituțional.'
  }
});

const TOPIC_NAMES = Object.freeze({
  analysis:['Analiză și calcul','Analysis and calculus'],
  'linear-algebra':['Algebră liniară','Linear algebra'],
  discrete:['Logică, demonstrații și matematică discretă','Logic, proofs and discrete mathematics'],
  statistics:['Probabilitate și statistică','Probability and statistics'],
  differential:['Ecuații diferențiale','Differential equations']
});

export function netherlandsMathUniversityYears(){
  return Object.entries(YEAR_COURSES).map(([id,course])=>({
    id,
    ro:course.labelRo,
    en:course.labelEn,
    native:course.labelEn,
    nativeLang:'nl',
    country:'NL',stage:'advanced',
    track:'WO',course:id==='4'?'advisory':'Wiskunde-BSc',
    source:id==='4'?null:NETHERLANDS_WO_MATH_2027_SOURCE,
    curriculumVerified:false,
    nationalYearVerified:false,
    curriculumCompletion:'partial-source-review',
    focus:course.focus
  }));
}

export function netherlandsMathUniversityProfile(grade){
  const id=String(grade||''),course=YEAR_COURSES[id];
  if(!course)return null;
  const source=id==='4'?null:NETHERLANDS_WO_MATH_2027_SOURCE;
  return {
    status:'general-learning',country:'NL',stage:'advanced',grade:id,
    track:'WO',course:id==='4'?'advisory':'Wiskunde-BSc',
    source,curriculumVerified:false,gradeSpecific:id!=='4',
    note:`${course.labelEn}. ${course.focus}${id==='4'?' No institution-specific syllabus is attached.':''}`,
    units:course.topics.map(topic=>({
      id:topic,ro:TOPIC_NAMES[topic][0],en:TOPIC_NAMES[topic][1],
      native:TOPIC_NAMES[topic][0],nativeLang:'nl',focus:course.focus,
      countrySpecific:true,countryFrameworkSpecific:false,
      curriculumCompletion:'partial-source-review',curriculumSource:source,
      lessonCount:netherlandsMathUniversityLessons(id,topic).length
    }))
  };
}

export function netherlandsMathUniversityLessons(grade,topic){
  const id=String(grade||''),course=YEAR_COURSES[id];
  if(!course||!course.topics.includes(String(topic||'')))return [];
  const phase=Math.max(1,Math.min(4,Number(id)||1));
  return mathInDepthEntries({stage:'advanced',phase,topic:String(topic)})
    .slice(0,7)
    .map((lesson,index)=>Object.freeze({
      ...lesson,
      id:`math-nl-wo-${id}-${topic}-${String(index+1).padStart(2,'0')}`,
      subject:'math',country:'NL',stage:'advanced',level:'advanced',grade:`univ-${id}`,
      track:'WO',course:id==='4'?'advisory':'Wiskunde-BSc',
      source:id==='4'?null:NETHERLANDS_WO_MATH_2027_SOURCE,
      sourceStatus:id==='4'?'general-learning':'study-plan-reference-not-validated',
      curriculumSource:id==='4'?null:NETHERLANDS_WO_MATH_2027_SOURCE,
      curriculumCompletion:'partial-source-review',
      curriculumFrame:`${course.labelEn}. ${course.focus} Material original de sprijin; nu este un curs oficial sau o acoperire completă a anului.`,
      aliases:[]
    }));
}

export function netherlandsMathUniversityReference(grade){
  const id=String(grade||''),course=YEAR_COURSES[id];
  if(!course)return null;
  if(id==='4')return null;
  return {
    id:`ref-nl-wo-math-${id}`,
    title:'Wiskunde bachelor · study programme and year overview',
    authors:'Utrecht University',publisher:'Utrecht University',
    approvalOrder:'University study-programme reference, not a national syllabus',
    syllabus:NETHERLANDS_WO_MATH_2027_SOURCE,
    url:NETHERLANDS_WO_MATH_2027_SOURCE,
    labelRo:`UU · Matematică WO · anul ${id} · programă de studii`,
    labelEn:`UU · WO Mathematics · Year ${id} · study programme`
  };
}

export const NETHERLANDS_MATH_UNIVERSITY_NOTE =
  'Matematica universitară NL: ruta documentată este bachelor-ul WO în Wiskunde de la Utrecht University (3 ani). Faza 4 este doar consultativă; nu este un an de bachelor. HBO este un sector distinct și nu este prezentat ca echivalent al unui bachelor WO de matematică; nu am folosit ghidul HU de formare a profesorilor ca syllabus de matematică.';
