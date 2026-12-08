// Germany — Hessen, representative Gymnasium G9 profile for school year 2026/27.
// Germany is a federal education system: this map is NOT a national timetable,
// nor a claim about every Hessen school type or course allocation.
const grades=(first,last)=>Array.from({length:last-first+1},(_,i)=>String(first+i));
const schoolYear=(id,ro,en,native)=>Object.freeze({
 id:String(id),ro,en,native,nativeLang:'de',curriculumVerified:false,nationalYearVerified:false
});

export const DE_HESSEN_G9_CURRICULUM_PROFILE=Object.freeze({
 id:'DE-HE-GYM-G9',country:'DE',land:'HE',landName:'Hessen',schoolType:'Gymnasium',
 track:'G9',schoolYear:'2026/27',
 scope:'Representative Hessen Gymnasium G9 map. It does not stand for all German Länder, school types, or local timetables.',
 authoredCoverageRule:'The subject picker shows only grades with authored Hessen-linked lessons. A grade missing from that inventory means the lesson pack is not available here; it does not mean the subject is not taught.'
});

export const DE_HESSEN_G9_PROFILE_NOTE=Object.freeze({
 ro:'Hartă de referință: Hessen · Gymnasium G9. Alte landuri și tipuri de școală au planuri proprii; o clasă fără lecții publicate înseamnă doar că pachetul nu este încă disponibil, nu că materia nu se predă.',
 en:'Reference map: Hesse · Gymnasium G9. Other Länder and school types have their own plans; an unlisted grade means its authored lesson pack is not available here, not that the subject is not taught.',
 de:'Bezugsmodell: Hessen · Gymnasium G9. Andere Länder und Schulformen haben eigene Pläne; ein nicht angezeigter Jahrgang bedeutet nur, dass hier noch kein ausgearbeitetes Lernpaket vorliegt – nicht, dass das Fach nicht unterrichtet wird.'
});

const primary=Object.freeze(grades(1,4).map(id=>schoolYear(id,
 'Hessen · Grundschule · clasa '+id,
 'Hesse · primary school · Grade '+id,
 'Hessen · Grundschule · Klasse '+id)));
const lower=Object.freeze(grades(5,10).map(id=>schoolYear(id,
 'Hessen · Gymnasium G9 · clasa '+id,
 'Hesse · Gymnasium G9 · Grade '+id,
 'Hessen · Gymnasium G9 · Jahrgangsstufe '+id)));
const upper=Object.freeze([
 schoolYear('11','Hessen · Oberstufe · Einführungsphase (E) · clasa 11',
  'Hesse · upper secondary · introductory phase (E) · Grade 11',
  'Hessen · Gymnasium G9 · Einführungsphase (E) · Jahrgangsstufe 11'),
 schoolYear('12','Hessen · Oberstufe · Qualifikationsphase Q1/Q2 · clasa 12',
  'Hesse · upper secondary · qualification phase Q1/Q2 · Grade 12',
  'Hessen · Gymnasium G9 · Qualifikationsphase Q1/Q2 · Jahrgangsstufe 12'),
 schoolYear('13','Hessen · Oberstufe · Qualifikationsphase Q3/Q4 · clasa 13',
  'Hesse · upper secondary · qualification phase Q3/Q4 · Grade 13',
  'Hessen · Gymnasium G9 · Qualifikationsphase Q3/Q4 · Jahrgangsstufe 13')
]);

// Stage ids used by the Education selectors. For Hessen G9, grades 1–4 are
// primary, 5–10 are Gymnasium Sekundarstufe I, and 11–13 map to E/Q phases.
// They are study-year labels only; subject visibility is separately intersected
// with the authored-year registry in education_teaching_years.mjs.
export const DE_HESSEN_G9_SCHOOL_YEARS=Object.freeze({
 beginner:primary,lower,medium:upper
});

const band=(first,last,name,source,extra={})=>Object.freeze({
 grades:Object.freeze(grades(first,last)),name,source,...extra
});
const hessenFile=(file)=>'https://kultus.hessen.de/sites/kultus.hessen.de/files/'+file;
const hessenCurriculumPage='https://kultus.hessen.de/unterricht/kerncurricula-und-lehrplaene/kerncurricula/kerncurricula-primarstufe';
const deutschPrimary='https://kultus.hessen.de/sites/kultus.hessen.de/files/2021-06/kc_deutsch_prst_2011_1.pdf';

// These bands describe the scope of the cited framework documents, not a
// universal week-by-week or subject-timetable assignment for every grade.
// Exact yearly availability (and the list of selectable lessons) comes from
// the authored packs and the Hessian grade plans already in this repository.
export const DE_HESSEN_G9_CURRICULUM_FRAMEWORKS=Object.freeze({
 math:Object.freeze({
  label:'Mathematik',
  bands:Object.freeze([
   band(1,4,'Hessisches Kerncurriculum Mathematik Primarstufe',hessenCurriculumPage),
   band(5,10,'Hessisches Kerncurriculum Mathematik · Gymnasium Sekundarstufe I',hessenFile('2021-07/kerncurriculum_mathematik_gymnasium.pdf')),
   band(11,13,'Hessisches Kerncurriculum Mathematik · gymnasiale Oberstufe (ab 2024/25)',hessenFile('2025-10/kerncurriculum_gymnasiale_oberstufe-mathematik.pdf'))
  ])
 }),
 literature:Object.freeze({
  label:'Deutsch',
  bands:Object.freeze([
   band(1,4,'Hessisches Kerncurriculum Deutsch Primarstufe (mit KMK-Bildungsstandards)',deutschPrimary),
   band(5,10,'Hessisches Kerncurriculum Deutsch · Gymnasium Sekundarstufe I',hessenFile('2021-06/kerncurriculum_deutsch_gymnasium.pdf')),
   band(11,13,'Hessisches Kerncurriculum Deutsch · gymnasiale Oberstufe (KCGO 2024)',hessenFile('2025-10/kerncurriculum_gymnasiale_oberstufe-deutsch.pdf'))
  ])
 }),
 biology:Object.freeze({
  label:'Biologie',upperTrackDependent:true,
  note:'The Sekundarstufe-I framework covers grades 5–10 as a band. Missing authored grade packs inside that band are not evidence that Biology is absent from those grades. Upper-secondary courses depend on the school and subject choices.',
  bands:Object.freeze([
   band(5,10,'Hessisches Kerncurriculum Biologie · Gymnasium Sekundarstufe I',hessenFile('2021-06/kerncurriculum_biologie_gymnasium.pdf')),
   band(11,13,'Hessisches Kerncurriculum Biologie · gymnasiale Oberstufe (ab 2024/25)',hessenFile('2025-10/kerncurriculum_gymnasiale_oberstufe-biologie.pdf'),{choiceDependent:true})
  ])
 }),
 chemistry:Object.freeze({
  label:'Chemie',upperTrackDependent:true,
  note:'Chemistry begins in the authored Hessen Gymnasium sequence at grade 8; upper-secondary availability depends on school and subject choices.',
  bands:Object.freeze([
   band(8,10,'Hessisches Kerncurriculum Chemie · Gymnasium Sekundarstufe I',hessenFile('2021-06/kerncurriculum_chemie_gymnasium-1.pdf')),
   band(11,13,'Hessisches Kerncurriculum Chemie · gymnasiale Oberstufe (ab 2024/25)',hessenFile('2026-07/kcgo_chemie_21.04.2026.pdf'),{choiceDependent:true})
  ])
 }),
 physics:Object.freeze({
  label:'Physik',upperTrackDependent:true,
  note:'The authored Hessen G9 sequence starts Physics in grade 7. Upper-secondary availability depends on school and subject choices.',
  bands:Object.freeze([
   band(7,10,'Hessisches Kerncurriculum Physik · Gymnasium Sekundarstufe I',hessenFile('2024-02/kc_physik_uesekii_201102-uea.pdf')),
   band(11,13,'Hessisches Kerncurriculum Physik · gymnasiale Oberstufe (ab 2024/25)',hessenFile('2025-10/kernkurriculum_gymnasiale_oberstufe-physik.pdf'),{choiceDependent:true})
  ])
 }),
 computing:Object.freeze({
  label:'Informatik',upperTrackDependent:true,
  note:'This authored map covers Hessen Oberstufe Informatik (grades 11–13). It does not claim that lower-secondary Informatik or digital-literacy offerings are absent; those depend on the school and are not mapped by the current authored packs.',
  bands:Object.freeze([
   band(11,13,'Hessisches Kerncurriculum Informatik · gymnasiale Oberstufe (ab 2024/25)',hessenFile('2025-10/kernkurriculum_gymnasiale_oberstufe-informatik.pdf'),{choiceDependent:true})
  ])
 }),
 history:Object.freeze({
  label:'Geschichte',
  note:'The Hessen Gymnasium G9 history sequence starts in grade 6; primary history is integrated in Sachunterricht rather than represented here as a separate History pack.',
  bands:Object.freeze([
   band(6,10,'Hessisches Kerncurriculum Geschichte · Gymnasium G9 Sekundarstufe I',hessenFile('2021-07/kerncurriculum_geschichte_gymnasium.pdf')),
   band(11,13,'Hessisches Kerncurriculum Geschichte · gymnasiale Oberstufe (ab 2024/25)',hessenFile('2025-10/kerncurriculum_gymnasiale_oberstufe-geschichte.pdf'))
  ])
 }),
 geography:Object.freeze({
  label:'Erdkunde',upperTrackDependent:true,
  note:'The Hessen Gymnasium G9 Erdkunde sequence starts in grade 5. In grades 11–13, course availability and selection depend on the upper-secondary school offering.',
  bands:Object.freeze([
   band(5,10,'Hessisches Kerncurriculum Erdkunde · Gymnasium G9 Sekundarstufe I',hessenFile('2021-06/kerncurriculum_erdkunde_gymnasium.pdf')),
   band(11,13,'Hessisches Kerncurriculum Erdkunde · gymnasiale Oberstufe (ab 2024/25)',hessenFile('2025-10/kernkurriculum_gymnasiale_oberstufe-geographie.pdf'),{choiceDependent:true})
  ])
 })
});

export const DE_HESSEN_G9_FRAMEWORK_GRADE_IDS=Object.freeze(Object.fromEntries(
 Object.entries(DE_HESSEN_G9_CURRICULUM_FRAMEWORKS).map(([subject,plan])=>[
  subject,Object.freeze([...new Set(plan.bands.flatMap(item=>item.grades))].sort((a,b)=>Number(a)-Number(b)))
 ])
));
