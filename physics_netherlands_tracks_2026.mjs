// Netherlands Physics route metadata for the 2026/27 Education picker.
// These official-source entry points support structure and exam lookup only;
// they do NOT establish a fixed annual topic order or a track-specific lesson pack.
import { NETHERLANDS_EDUCATION_SOURCES } from './education_netherlands_path.mjs';

const vmboStructure = 'https://www.rijksoverheid.nl/documenten/vraag-en-antwoord/voortgezet-onderwijs/hoe-zit-het-vmbo-in-elkaar';
const source = (id, labelRo, labelEn, url) => Object.freeze({ id, labelRo, labelEn, url });

export const NETHERLANDS_PHYSICS_SOURCES_2026 = Object.freeze({
  schoolStructure: source(
    'school-structure',
    'Eurydice · structura învățământului',
    'Eurydice · education structure',
    NETHERLANDS_EDUCATION_SOURCES.structure
  ),
  primaryGoals: source(
    'primary-core-goals',
    'SLO · kerndoelen (punct de intrare)',
    'SLO · core goals (entry point)',
    NETHERLANDS_EDUCATION_SOURCES.nationalGoals
  ),
  lowerSecondaryGoals: source(
    'lower-secondary-core-goals',
    'SLO · kerndoelen (punct de intrare)',
    'SLO · core goals (entry point)',
    NETHERLANDS_EDUCATION_SOURCES.nationalGoals
  ),
  vmboStructure: source(
    'vmbo-structure',
    'Rijksoverheid · structura VMBO',
    'Dutch Government · VMBO structure',
    vmboStructure
  ),
  secondaryExamPortal: source(
    'secondary-exam-portal',
    'Examenblad · portal pentru programele de examen',
    'Examenblad · examination-programme portal',
    NETHERLANDS_EDUCATION_SOURCES.secondaryExams
  )
});

export const NETHERLANDS_PHYSICS_STAGE_GUIDANCE_2026 = Object.freeze({
  primary: Object.freeze({
    programmeName: 'Natuur en techniek · fizică în științe integrate',
    scope: 'integrated-primary-goals-not-year-sequenced',
    sources: Object.freeze([
      NETHERLANDS_PHYSICS_SOURCES_2026.primaryGoals,
      NETHERLANDS_PHYSICS_SOURCES_2026.schoolStructure
    ]),
    noteRo: 'În Groep 1–8, aplicația tratează noțiunile fizice ca teme de științe integrate, nu ca disciplină Fizică separată. Kerndoelen SLO sunt un punct de intrare pentru obiective generale; nu verifică o succesiune anuală de Fizică.',
    noteEn: 'For Groep 1–8, the app treats physical-science ideas as integrated-science themes, not a separate Physics subject. SLO core goals are an entry point for broad goals; they do not verify a year-by-year Physics sequence.'
  }),
  lower: Object.freeze({
    programmeName: 'Natuurwetenschappelijke vakken / NaSk · onderbouw',
    scope: 'integrated-and-vmbo-mixed-goals-not-year-sequenced',
    sources: Object.freeze([
      NETHERLANDS_PHYSICS_SOURCES_2026.lowerSecondaryGoals,
      NETHERLANDS_PHYSICS_SOURCES_2026.vmboStructure,
      NETHERLANDS_PHYSICS_SOURCES_2026.schoolStructure
    ]),
    noteRo: 'V1–V3 reprezintă o bandă comună orientativă pentru onderbouw, nu trei programe oficiale identice. Pentru VMBO, Natuur- en scheikunde (NaSk) combină Fizica și Chimia; ofertele diferă după filieră și școală. Lecțiile fizicii de aici sunt componente integrate/mixte, fără repartizare anuală verificată.',
    noteEn: 'V1–V3 are a shared advisory underbouw band, not three identical official syllabuses. In VMBO, Natuur- en scheikunde (NaSk) combines Physics and Chemistry; provision differs by pathway and school. The Physics lessons here are integrated/mixed components with no verified annual allocation.'
  }),
  upper: Object.freeze({
    programmeName: 'Natuurkunde / NaSk · bovenbouw, filieră dependentă',
    scope: 'track-dependent-exam-entry-point-not-year-specific',
    sources: Object.freeze([
      NETHERLANDS_PHYSICS_SOURCES_2026.secondaryExamPortal,
      NETHERLANDS_PHYSICS_SOURCES_2026.schoolStructure
    ]),
    noteRo: 'În bovenbouw, VMBO NaSk și Natuurkunde în HAVO/VWO nu sunt o singură rută universală. V4–V6 sunt etichete structurale partajate; selecția de mai jos desparte traseele, dar lecțiile rămân generale și orientative. Consultarea Examenblad nu validează repartizarea anuală sau opțiunea exactă a elevului.',
    noteEn: 'In bovenbouw, VMBO NaSk and HAVO/VWO Natuurkunde are not one universal route. V4–V6 are shared structural labels; the choices below separate pathways, but lessons remain general and advisory. The Examenblad entry point does not validate annual pacing or a pupil’s exact course option.'
  })
});

const yearLabel = (ro, en, native) => Object.freeze({ ro, en, native, nativeLang: 'nl' });

// The grades below follow the existing national track-length labels only:
// VMBO ends at V4, HAVO at V5, and VWO at V6. Course availability/choice,
// examination cohort, annual pacing and Physics-specific contents are not
// inferred from those structural labels.
export const NETHERLANDS_PHYSICS_UPPER_TRACKS_2026 = Object.freeze([
  Object.freeze({
    id: 'VMBO',
    ro: 'VMBO · Natuur- en scheikunde (NaSk)',
    en: 'VMBO · Physics and Chemistry (NaSk)',
    grades: Object.freeze(['V4']),
    yearLabels: Object.freeze({
      V4: yearLabel('VMBO 4 · NaSk · filiera exactă se verifică separat', 'VMBO 4 · NaSk · verify the exact pathway separately', 'VMBO · klas 4 · NaSk')
    }),
    noteRo: 'NaSk combină Fizica și Chimia în ruta VMBO, dar programa exactă și alegerea NaSk 1/2 depind de leerweg și de oferta școlii. Cardurile deschid pachetul general V4, nu o programă anuală VMBO verificată.',
    noteEn: 'NaSk combines Physics and Chemistry in the VMBO route, but the exact syllabus and NaSk 1/2 choice depend on the learning pathway and school provision. These cards open the general V4 pack, not a verified annual VMBO syllabus.',
    sources: Object.freeze([
      NETHERLANDS_PHYSICS_SOURCES_2026.schoolStructure,
      NETHERLANDS_PHYSICS_SOURCES_2026.vmboStructure,
      NETHERLANDS_PHYSICS_SOURCES_2026.secondaryExamPortal
    ])
  }),
  Object.freeze({
    id: 'HAVO',
    ro: 'HAVO · Natuurkunde · ruta de liceu',
    en: 'HAVO · Natuurkunde · upper-secondary route',
    grades: Object.freeze(['V4', 'V5']),
    yearLabels: Object.freeze({
      V4: yearLabel('HAVO 4 · Natuurkunde · selecția depinde de profil', 'HAVO 4 · Natuurkunde · profile choice applies', 'HAVO · klas 4 · Natuurkunde'),
      V5: yearLabel('HAVO 5 · Natuurkunde · selecția depinde de profil', 'HAVO 5 · Natuurkunde · profile choice applies', 'HAVO · klas 5 · Natuurkunde')
    }),
    noteRo: 'HAVO are o rută structurală de clasele 4–5; alegerea disciplinei și programa de examen trebuie potrivite profilului și cohortei. Cardurile deschid pachetele generale V4/V5, cu teme orientative, nu o succesiune anuală oficială.',
    noteEn: 'HAVO has a structural year-4-to-5 route; subject choice and the examination syllabus must be matched to profile and cohort. These cards open the general V4/V5 packs with advisory topics, not an official annual sequence.',
    sources: Object.freeze([
      NETHERLANDS_PHYSICS_SOURCES_2026.schoolStructure,
      NETHERLANDS_PHYSICS_SOURCES_2026.secondaryExamPortal
    ])
  }),
  Object.freeze({
    id: 'VWO',
    ro: 'VWO · Natuurkunde · ruta de liceu',
    en: 'VWO · Natuurkunde · upper-secondary route',
    grades: Object.freeze(['V4', 'V5', 'V6']),
    yearLabels: Object.freeze({
      V4: yearLabel('VWO 4 · Natuurkunde · selecția depinde de profil', 'VWO 4 · Natuurkunde · profile choice applies', 'VWO · klas 4 · Natuurkunde'),
      V5: yearLabel('VWO 5 · Natuurkunde · selecția depinde de profil', 'VWO 5 · Natuurkunde · profile choice applies', 'VWO · klas 5 · Natuurkunde'),
      V6: yearLabel('VWO 6 · Natuurkunde · selecția depinde de profil', 'VWO 6 · Natuurkunde · profile choice applies', 'VWO · klas 6 · Natuurkunde')
    }),
    noteRo: 'VWO are o rută structurală de clasele 4–6; alegerea disciplinei și programa de examen trebuie potrivite profilului și cohortei. Cardurile deschid pachetele generale V4–V6, cu teme orientative, nu o succesiune anuală oficială.',
    noteEn: 'VWO has a structural year-4-to-6 route; subject choice and the examination syllabus must be matched to profile and cohort. These cards open the general V4–V6 packs with advisory topics, not an official annual sequence.',
    sources: Object.freeze([
      NETHERLANDS_PHYSICS_SOURCES_2026.schoolStructure,
      NETHERLANDS_PHYSICS_SOURCES_2026.secondaryExamPortal
    ])
  })
]);
