// Netherlands Chemistry route metadata for the 2026/27 Education picker.
// SLO core-goal and Examenblad links are entry points, not evidence of a fixed
// annual lesson order, textbook, exam cohort, or course choice for an individual.
import {NETHERLANDS_EDUCATION_SOURCES} from './education_netherlands_path.mjs';

const vmboStructure='https://www.rijksoverheid.nl/documenten/vraag-en-antwoord/voortgezet-onderwijs/hoe-zit-het-vmbo-in-elkaar';
const source=(id,labelRo,labelEn,url)=>Object.freeze({id,labelRo,labelEn,url});

export const NETHERLANDS_CHEMISTRY_SOURCES_2026=Object.freeze({
 schoolStructure:source('school-structure','Eurydice · structura învățământului','Eurydice · education structure',NETHERLANDS_EDUCATION_SOURCES.structure),
 primaryGoals:source('primary-core-goals','SLO · kerndoelen (punct de intrare)','SLO · core goals (entry point)',NETHERLANDS_EDUCATION_SOURCES.nationalGoals),
 lowerSecondaryGoals:source('lower-secondary-core-goals','SLO · kerndoelen secundar (punct de intrare)','SLO · secondary core goals (entry point)',NETHERLANDS_EDUCATION_SOURCES.nationalGoals),
 vmboStructure:source('vmbo-structure','Guvernul neerlandez · structura VMBO','Dutch Government · VMBO structure',vmboStructure),
 secondaryExamPortal:source('secondary-exam-portal','Examenblad · portal pentru programele de examen','Examenblad · examination-programme portal',NETHERLANDS_EDUCATION_SOURCES.secondaryExams)
});

export const NETHERLANDS_CHEMISTRY_STAGE_GUIDANCE_2026=Object.freeze({
 primary:Object.freeze({
  programmeName:'Natuur en techniek · noțiuni chimice integrate',
  scope:'integrated-primary-goals-not-separate-chemistry',
  sources:Object.freeze([
   NETHERLANDS_CHEMISTRY_SOURCES_2026.primaryGoals,
   NETHERLANDS_CHEMISTRY_SOURCES_2026.schoolStructure
  ]),
  noteRo:'În Groep 1–8, noțiunile despre materiale și transformări apar în științe integrate; aplicația nu le prezintă ca disciplină Chimie separată. SLO este un punct de intrare pentru obiective generale, nu un manual sau o repartizare anuală verificată.',
  noteEn:'For Groep 1–8, ideas about materials and change belong to integrated science; the app does not present them as a separate Chemistry subject. SLO is an entry point to broad goals, not a textbook or verified annual sequence.'
 }),
 lower:Object.freeze({
  programmeName:'Scheikunde / NaSk · onderbouw',
  scope:'slo-stage-goals-and-advisory-underbouw-map',
  sources:Object.freeze([
   NETHERLANDS_CHEMISTRY_SOURCES_2026.lowerSecondaryGoals,
   NETHERLANDS_CHEMISTRY_SOURCES_2026.schoolStructure
  ]),
  noteRo:'V1–V3 sunt etichete de structură pentru onderbouw, nu trei programe anuale identice. Obiectivele SLO sunt de etapă; unde NaSk integrează discipline, tema nu implică neapărat o oră separată de Chimie. Harta de aici oferă elevului o progresie pentru recapitulare și consolidarea conceptelor; ordinea pe ani rămâne orientativă.',
  noteEn:'V1–V3 are structural underbouw labels, not three identical annual syllabuses. SLO goals apply at stage scope; where NaSk integrates subjects, a Chemistry topic does not imply a separate Chemistry class. This map gives pupils a revision progression and helps consolidate concepts; year-by-year pacing remains advisory.'
 }),
 upper:Object.freeze({
  programmeName:'VMBO NaSk 2 / HAVO-VWO Scheikunde · bovenbouw',
  scope:'track-structure-and-exam-portal-not-annual-syllabus',
  sources:Object.freeze([
   NETHERLANDS_CHEMISTRY_SOURCES_2026.secondaryExamPortal,
   NETHERLANDS_CHEMISTRY_SOURCES_2026.schoolStructure
  ]),
  noteRo:'Bovenbouw este împărțit structural în VMBO, HAVO și VWO; disponibilitatea Chimiei, leerweg-ul, profilul și cohorta trebuie confirmate cu școala și programa aplicabilă. Examenblad este un portal de verificare, nu dovada că această hartă reproduce programa elevului. Lecțiile oferă teorie, formule, exemple și investigații sigure pentru învățare și recapitulare; succesiunea și conținutul de examen nu sunt certificate.',
  noteEn:'Bovenbouw is structurally split into VMBO, HAVO and VWO; Chemistry availability, VMBO learning route, profile and cohort must be checked with the school and applicable syllabus. Examenblad is a verification portal, not proof that this map reproduces a pupil’s syllabus. The lessons provide theory, equations, examples and safe enquiries for study and revision; sequencing and exam coverage are not certified.'
 })
});

const yearLabel=(ro,en,native)=>Object.freeze({ro,en,native,nativeLang:'nl'});
const route=(id,ro,en,grades,yearLabels,noteRo,noteEn,sources)=>Object.freeze({
 id,ro,en,grades:Object.freeze(grades),yearLabels:Object.freeze(yearLabels),
 noteRo,noteEn,sources:Object.freeze(sources),
 routeStatus:'advisory-track-route',verifiedAnnual:false,
 verifiedTrackSequence:false,trackContentVerified:false
});
const sharedUpperSources=Object.freeze([
 NETHERLANDS_CHEMISTRY_SOURCES_2026.secondaryExamPortal,
 NETHERLANDS_CHEMISTRY_SOURCES_2026.schoolStructure
]);

// These route lengths follow Dutch school-structure labels only. The SLO and
// Examenblad entry points do not certify that each pupil takes Chemistry or
// establish an annual topic allocation. The mapped class labels are navigation.
export const NETHERLANDS_CHEMISTRY_UPPER_TRACKS_2026=Object.freeze([
 route('VMBO','VMBO · NaSk 2 / scheikundecomponent','VMBO · NaSk 2 / Chemistry component',['V4'],{
  V4:yearLabel('V4 · VMBO 4 · NaSk 2 · leerweg și oferta școlii se verifică separat','V4 · VMBO 4 · NaSk 2 · verify learning route and school provision','V4 · VMBO · klas 4 · NaSk 2')
 },
 'NaSk 2 este ruta VMBO cu componentă de Chimie; nivelul BB/KB/GL/TL, programa de examen și oferta școlii nu sunt deduse aici. Cardul deschide o hartă originală de studiu pentru V4, nu un pachet calibrat la o variantă oficială.',
 'NaSk 2 is the VMBO route with a Chemistry component; BB/KB/GL/TL level, examination syllabus and school provision are not inferred here. The card opens an original V4 study map, not a pack calibrated to an official variant.',
 [...sharedUpperSources,NETHERLANDS_CHEMISTRY_SOURCES_2026.vmboStructure]),
 route('HAVO','HAVO · Scheikunde','HAVO · Chemistry',['V4','V5'],{
  V4:yearLabel('V4 · HAVO 4 · Scheikunde · profilul și oferta se verifică','V4 · HAVO 4 · Chemistry · check profile and provision','V4 · HAVO · klas 4 · Scheikunde'),
  V5:yearLabel('V5 · HAVO 5 · Scheikunde · profilul și oferta se verifică','V5 · HAVO 5 · Chemistry · check profile and provision','V5 · HAVO · klas 5 · Scheikunde')
 },
 'HAVO are clasele 4–5; alegerea Chimiei, profilul și cohorta trebuie confirmate. Lecțiile sunt o hartă pentru înțelegere și recapitulare, nu succesiunea anuală sau programa de examen oficială.',
 'HAVO has years 4–5; Chemistry choice, profile and cohort must be confirmed. The lessons are a map for understanding and revision, not the official annual order or examination syllabus.',
 sharedUpperSources),
 route('VWO','VWO · Scheikunde','VWO · Chemistry',['V4','V5','V6'],{
  V4:yearLabel('V4 · VWO 4 · Scheikunde · profilul și oferta se verifică','V4 · VWO 4 · Chemistry · check profile and provision','V4 · VWO · klas 4 · Scheikunde'),
  V5:yearLabel('V5 · VWO 5 · Scheikunde · profilul și oferta se verifică','V5 · VWO 5 · Chemistry · check profile and provision','V5 · VWO · klas 5 · Scheikunde'),
  V6:yearLabel('V6 · VWO 6 · Scheikunde · profilul și oferta se verifică','V6 · VWO 6 · Chemistry · check profile and provision','V6 · VWO · klas 6 · Scheikunde')
 },
 'VWO are clasele 4–6; alegerea Chimiei, profilul și cohorta trebuie confirmate. Lecțiile sunt o hartă pentru înțelegere și recapitulare, nu succesiunea anuală sau programa de examen oficială.',
 'VWO has years 4–6; Chemistry choice, profile and cohort must be confirmed. The lessons are a map for understanding and revision, not the official annual order or examination syllabus.',
 sharedUpperSources)
]);

// Original progression suggestions. They deliberately remain distinct from
// official/examination syllabuses; the benefit is a track-length-aware study
// map with age-appropriate chemistry topics and substantive linked lessons.
const foundation=Object.freeze(['fundamentals','solutions','atomic','periodic','bonding','reactions','inorganic','acids']);
export const NETHERLANDS_CHEMISTRY_UPPER_TOPIC_SEQUENCES_2026=Object.freeze({
 VMBO:Object.freeze({V4:Object.freeze(['fundamentals','solutions','reactions','atomic','periodic','bonding','inorganic','acids'])}),
 HAVO:Object.freeze({
  V4:foundation,
  V5:Object.freeze(['reactions','inorganic','solutions','acids','organic','physical','electrochem','analytical'])
 }),
 VWO:Object.freeze({
  V4:foundation,
  V5:Object.freeze(['reactions','inorganic','solutions','acids','organic','physical','electrochem','analytical']),
  V6:Object.freeze(['organic','physical','electrochem','analytical','biochemistry','reactions','solutions','acids'])
 })
});
export const NETHERLANDS_CHEMISTRY_GENERAL_UPPER_TOPIC_SEQUENCE_2026=Object.freeze({
 V4:foundation,
 V5:Object.freeze(['reactions','inorganic','solutions','acids','organic','physical','electrochem','analytical']),
 V6:Object.freeze(['organic','physical','electrochem','analytical','biochemistry','reactions','solutions','acids'])
});
