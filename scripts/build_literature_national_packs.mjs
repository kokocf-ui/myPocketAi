#!/usr/bin/env node
// National Literature year packs: public/education/literature/authored/<CC>/<lang>-<year>.json
// The JSON packs are the only source of truth for their lesson text. This script
// validates them against the years/chapters really offered by the selector,
// computes content versions and generates the catalog.
//   node scripts/build_literature_national_packs.mjs          -> verify only (CI)
//   node scripts/build_literature_national_packs.mjs --write  -> set versions + catalog
// Same engine for History/Geography/Computing: add --subject=history (or geography, computing);
// packs then live in public/education/<subject>/authored/.
import {readFile,writeFile,readdir} from 'node:fs/promises';
import {existsSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {expandLiteratureEuropeanGrades,LITERATURE_50_COUNTRIES} from '../literature_europe_grade_expansion.mjs';
import {worldwideSchoolYears} from '../education_worldwide_paths.mjs';
import {literatureLoadAuthoredCatalog,literatureLoadNationalYear} from '../literature_authored_pack_loader.mjs';
import {literatureNationalYearMaterial} from '../literature_national_authored_material.mjs';

export const NATIONAL_PACK_PARTS=['parcurs','intelegere','narativ','poezie','dialog','vocabular','exprimare','redactare','interpretare','verificare'];
// Native names shown in the language-of-instruction choice.
export const NATIONAL_PACK_LANGUAGE_NAMES={
 be:'Беларуская',bg:'Български',bs:'Bosanski',ca:'Català',cnr:'Crnogorski',cs:'Čeština',cy:'Cymraeg',da:'Dansk',de:'Deutsch',
 el:'Ελληνικά',en:'English',es:'Español',et:'Eesti',eu:'Euskara',fi:'Suomi',fr:'Français',ga:'Gaeilge',gd:'Gàidhlig',gl:'Galego',
 hr:'Hrvatski',hu:'Magyar',is:'Íslenska',it:'Italiano',lb:'Lëtzebuergesch',lt:'Lietuvių',lv:'Latviešu',mk:'Македонски',mt:'Malti',
 nb:'Norsk bokmål',nl:'Nederlands',nn:'Norsk nynorsk',pl:'Polski',pt:'Português',rm:'Rumantsch',ro:'Română',ru:'Русский',
 sk:'Slovenčina',sl:'Slovenščina',sq:'Shqip',sr:'Српски',sv:'Svenska',tr:'Türkçe',uk:'Українська'
};
// Years displayed by the Literature selector (index.js litOpen('grades')).
// RO university (Faculty of Letters, Licență I–III) uses the study-year ids
// of the university selector (literature_university_years.mjs).
export const SUBJECT=(process.argv.find(a=>a.startsWith('--subject='))||'').slice(10)||'literature';
if(!['literature','history','geography','computing','math','physics','chemistry','biology','astronomy'].includes(SUBJECT))throw Error('unknown subject '+SUBJECT);
// Years displayed by the History/Geography selector (index.js hgYearGroups):
// in Romania History starts in grade 4.
const SUBJECT_KNOWN={history:{'RO':{beginner:['4'],lower:['5','6','7','8'],medium:['9','10','11','12'],advanced:['uni-ba-1','uni-ba-2','uni-ba-3']},
  // Germany (Hessen G9): Geschichte from grade 6 (Sek I 6-10), Oberstufe E/Q1-Q4 = 11-13.
  'DE':{lower:['6','7','8','9','10'],medium:['11','12','13'],advanced:['uni-ba-1','uni-ba-2','uni-ba-3']},
  // France: histoire from CM1 (cycle 3, BO n° 31 2020), collège 6e-3e, lycée 2nde/1re (BO spécial n° 1 2019) and Terminale (BO spécial n° 8 2019), Licence Histoire L1-L3 (Sorbonne).
  'FR':{beginner:['CM1','CM2'],lower:['6e','5e','4e','3e'],medium:['2nde','1re','terminale'],advanced:['uni-ba-1','uni-ba-2','uni-ba-3']},
  // Italy: DM 221/2025 (P1), DM 254/2012 (P2-P5, M1-M3), DM 211/2010 (S1-S5), Laurea in Storia (Sapienza) anni 1..3 -> uni-ba-1..3.
  'IT':{beginner:['P1','P2','P3','P4','P5'],lower:['M1','M2','M3'],medium:['S1','S2','S3','S4','S5'],advanced:['uni-ba-1','uni-ba-2','uni-ba-3']},
  // Poland (MEN podstawa programowa 2026): classes I-VIII (primary+gymnasium), Liceum L1-L4, Licencjat years 1..3.
  'PL':{beginner:['I','II','III','IV'],lower:['V','VI','VII','VIII'],medium:['L1','L2','L3','L4'],advanced:['uni-ba-1','uni-ba-2','uni-ba-3']},
  // Moldova (MECC curricula): primar 1-4, gimnaziu 5-9, liceu 10-12, Licență anni 1..3.
  'MD':{beginner:['1','2','3','4'],lower:['5','6','7','8','9'],medium:['10','11','12'],advanced:['uni-ba-1','uni-ba-2','uni-ba-3']},
  // England (National Curriculum for England): History Y1-Y13.
  'GB-ENG':{beginner:['Y1','Y2','Y3','Y4','Y5','Y6'],lower:['Y7','Y8','Y9'],medium:['Y10','Y11','Y12','Y13']},
  // Spain: Historia y ciencias sociales in Primaria P1-P6, ESO 1-4, Bachillerato 1-2, Universidad.
  'ES':{beginner:['P1','P2','P3','P4','P5','P6'],lower:['ESO1','ESO2','ESO3','ESO4'],medium:['B1','B2'],advanced:['uni-ba-1','uni-ba-2','uni-ba-3']},
  // Austria: Geschichte und Politische Bildung MS/AHS 2.-4. Klasse (Schulstufe 6-8, Lehrplan 2023), AHS-Oberstufe (Schulstufe 9-12), Bachelor Geschichte years 1..3.
  'AT':{lower:['6','7','8'],medium:['9','10','11','12'],advanced:['uni-ba-1','uni-ba-2','uni-ba-3']}},
 geography:{'RO':{beginner:['4'],lower:['5','6','7','8'],medium:['9','10','11','12'],advanced:['uni-ba-1','uni-ba-2','uni-ba-3']},
  // Austria: Geographie 5-8 (Pflichtschule), Geographie 9-12 (AHS-Oberstufe), Bachelor Geographie years 1..3 (Uni Wien UA 033 655).
  'AT':{lower:['5','6','7','8'],medium:['9','10','11','12'],advanced:['uni-ba-1','uni-ba-2','uni-ba-3']},
  // Germany (Hessen G9): Erdkunde Sek I 5-10, Oberstufe E/Q1-Q4 = 11-13, Bachelor Geographie years 1..3.
  'DE':{lower:['5','6','7','8','9','10'],medium:['11','12','13'],advanced:['uni-ba-1','uni-ba-2','uni-ba-3']},
  // France: géographie from CM1 (cycle 3), collège 6e-3e, lycée 2nde/1re/Terminale, Licence Géographie et aménagement L1-L3 (Sorbonne).
  'FR':{beginner:['CM1','CM2'],lower:['6e','5e','4e','3e'],medium:['2nde','1re','terminale'],advanced:['uni-ba-1','uni-ba-2','uni-ba-3']},
  // Italy: DM 221/2025 (P1), DM 254/2012 (P2-P5, M1-M3), DM 211/2010 (S1-S5), Laurea in Geografia (Sapienza) anni 1..3 -> uni-ba-1..3.
  'IT':{beginner:['P1','P2','P3','P4','P5'],lower:['M1','M2','M3'],medium:['S1','S2','S3','S4','S5'],advanced:['uni-ba-1','uni-ba-2','uni-ba-3']},
  // Poland (MEN podstawa programowa 2026): classes I-VIII (primary+gymnasium), Liceum L1-L4, Licencjat years 1..3.
  'PL':{beginner:['I','II','III','IV'],lower:['V','VI','VII','VIII'],medium:['L1','L2','L3','L4'],advanced:['uni-ba-1','uni-ba-2','uni-ba-3']},
  // Moldova (MECC curricula): primar 1-4, gimnaziu 5-9, liceu 10-12, Licență anni 1..3.
  'MD':{beginner:['1','2','3','4'],lower:['5','6','7','8','9'],medium:['10','11','12'],advanced:['uni-ba-1','uni-ba-2','uni-ba-3']},
  // England (National Curriculum for England): Geography Y1-Y13.
  'GB-ENG':{beginner:['Y1','Y2','Y3','Y4','Y5','Y6'],lower:['Y7','Y8','Y9'],medium:['Y10','Y11','Y12','Y13']},
  // Spain: Ciencias sociales y geografía in Primaria P1-P6, ESO 1-4, Bachillerato 1-2, Universidad.
  'ES':{beginner:['P1','P2','P3','P4','P5','P6'],lower:['ESO1','ESO2','ESO3','ESO4'],medium:['B1','B2'],advanced:['uni-ba-1','uni-ba-2','uni-ba-3']}},
 // Computing (Informatics): RO from grade 5 (Informatică și TIC); high school has
 // two national tracks per year: mate-info intensive Informatics (9..12) and
 // TIC for the other profiles (tic-9..tic-12); university = Licență I–III.
 computing:{'RO':{lower:['5','6','7','8'],medium:['9','10','11','12','tic-9','tic-10','tic-11','tic-12'],advanced:['uni-ba-1','uni-ba-2','uni-ba-3']},
  // Austria: Digitale Grundbildung (Pflichtgegenstand 5.–8. Schulstufe, Lehrplan 2023), Informatik AHS 5. Klasse (9. Schulstufe), Bachelor Informatik years 1..3 (Uni Wien UA 033 521).
  'AT':{lower:['5','6','7','8'],medium:['9'],advanced:['uni-ba-1','uni-ba-2','uni-ba-3']},
  // Germany (Hessen): Informatik is only a Wahlpflichtfach in Sek I, so the course starts in the Oberstufe E/Q1-Q4 = 11-13; Bachelor Informatik years 1..3.
  'DE':{medium:['11','12','13'],advanced:['uni-ba-1','uni-ba-2','uni-ba-3']},
  // France: SNT in 2nde, spécialité NSI in 1re/Terminale (BO spécial 2019), Licence Informatique L1-L3 (Sorbonne).
  'FR':{medium:['2nde','1re','terminale'],advanced:['uni-ba-1','uni-ba-2','uni-ba-3']},
  // Spain: Informática in ESO 1-4, Bachillerato 1-2, Universidad.
  'ES':{lower:['ESO1','ESO2','ESO3','ESO4'],medium:['B1','B2'],advanced:['uni-ba-1','uni-ba-2','uni-ba-3']},
  // Poland (MEN podstawa programowa 2026): classes I-VIII (primary+gymnasium), Liceum L1-L4, Licencjat years 1..3.
  'PL':{beginner:['I','II','III','IV'],lower:['V','VI','VII','VIII'],medium:['L1','L2','L3','L4'],advanced:['uni-ba-1','uni-ba-2','uni-ba-3']},
  // Moldova (MECC curricula): primar 1-4, gimnaziu 5-9, liceu 10-12, Licență anni 1..3.
  'MD':{beginner:['1','2','3','4'],lower:['5','6','7','8','9'],medium:['10','11','12'],advanced:['uni-ba-1','uni-ba-2','uni-ba-3']},
  // England (National Curriculum for England): Computing Y1-Y11 (Key Stages 1-4).
  'GB-ENG':{beginner:['Y1','Y2','Y3','Y4','Y5','Y6'],lower:['Y7','Y8','Y9'],medium:['Y10','Y11']},
  // Italy: Tecnologia e informatica across all grades — DM 221/2025 (primo ciclo P1-P5, M1 dal 2026/27), DM 254/2012 (M2-M3), DM 211/2010 (licei S1-S5), Laurea in Informatica (Sapienza) anni 1..3 -> uni-ba-1..3.
  'IT':{beginner:['P1','P2','P3','P4','P5'],lower:['M1','M2','M3'],medium:['S1','S2','S3','S4','S5'],advanced:['uni-ba-1','uni-ba-2','uni-ba-3']}},
 // Mathematics: RO primary 1-4, high school 9-12 (mathematics-informatics;
 // 9-SCI keeps its own course), university Licență I-III (selector years
 // 1..3 are mapped to uni-ba-1..3 by math_national_packs.mjs). Gimnaziu 5-8
 // (lower) follow OMEN 3393/2017; the older RO5/RO678 course is only a fallback.
 math:{'AT':{beginner:['1','2','3','4'],lower:['5','6','7','8'],medium:['9','10','11','12'],advanced:['uni-ba-1','uni-ba-2','uni-ba-3']},
  'RO':{beginner:['1','2','3','4'],lower:['5','6','7','8'],medium:['9','10','11','12'],advanced:['uni-ba-1','uni-ba-2','uni-ba-3']},
  // Germany (Hessen): Grundschule 1-4, Sek I 5-10, Oberstufe 11-13 (G9), Bachelor Mathematik years 1..3.
  'DE':{beginner:['1','2','3','4'],lower:['5','6','7','8','9','10'],medium:['11','12','13'],advanced:['uni-ba-1','uni-ba-2','uni-ba-3']},
  // France: cycle 2 CP-CE2 (BO 41/2024), cycle 3 CM1-6e (BO 16/2025), cycle 4 5e-3e, lycée 2nde/1re spé/Terminale spé, Licence L1-L3 (Sorbonne).
  'FR':{beginner:['CP','CE1','CE2','CM1','CM2'],lower:['6e','5e','4e','3e'],medium:['2nde','1re','terminale'],advanced:['uni-ba-1','uni-ba-2','uni-ba-3']},
  // Spain: Matemáticas in Primaria P1-P6, ESO 1-4, Bachillerato 1-2, Universidad.
  'ES':{beginner:['P1','P2','P3','P4','P5','P6'],lower:['ESO1','ESO2','ESO3','ESO4'],medium:['B1','B2'],advanced:['uni-ba-1','uni-ba-2','uni-ba-3']},
  // Poland (MEN podstawa programowa 2026): classes I-VIII (primary+gymnasium), Liceum L1-L4, Licencjat years 1..3.
  'PL':{beginner:['I','II','III','IV'],lower:['V','VI','VII','VIII'],medium:['L1','L2','L3','L4'],advanced:['uni-ba-1','uni-ba-2','uni-ba-3']},
  // Moldova (MECC curricula): primar 1-4, gimnaziu 5-9, liceu 10-12, Licență anni 1..3.
  'MD':{beginner:['1','2','3','4'],lower:['5','6','7','8','9'],medium:['10','11','12'],advanced:['uni-ba-1','uni-ba-2','uni-ba-3']},
  // England (National Curriculum for England): Mathematics Y1-Y13.
  'GB-ENG':{beginner:['Y1','Y2','Y3','Y4','Y5','Y6'],lower:['Y7','Y8','Y9'],medium:['Y10','Y11','Y12','Y13']},
  // Italy: DM 221/2025 (prima P1 e M1 dal 2026/27), DM 254/2012 (P2-P5, M2-M3), DM 211/2010 (licei S1-S5),
  // Laurea in Matematica (Sapienza) anni 1..3 -> uni-ba-1..3.
  'IT':{beginner:['P1','P2','P3','P4','P5'],lower:['M1','M2','M3'],medium:['S1','S2','S3','S4','S5'],advanced:['uni-ba-1','uni-ba-2','uni-ba-3']}},
 // Sciences (index.js scienceYearGroups): RO Biology primary = Științe ale
 // naturii III–IV, Biology from grade 5, Physics from 6, Chemistry from 7.
 physics:{// Austria: Physik MS/AHS 6-12; Universität Wien Bachelor Physik (033 676,
  // Curriculum Version 2026) Studienjahre 1..3 -> uni-ba-1..3.
  'AT':{lower:['6','7','8'],medium:['9','10','11','12'],advanced:['uni-ba-1','uni-ba-2','uni-ba-3']},
  'RO':{lower:['6','7','8'],medium:['9','10','11','12']},
  // Germany (Hessen G9): Physik Sek I 7-10, Oberstufe E/Q1-Q4 = 11-13, Bachelor Physik years 1..3.
  'DE':{lower:['7','8','9','10'],medium:['11','12','13'],advanced:['uni-ba-1','uni-ba-2','uni-ba-3']},
  // France: physique-chimie cycle 4 5e-3e (BO 31/2020), 2nde, 1re spé, Terminale spé (physique part); Licence Physique L1-L3 (Sorbonne).
  'FR':{lower:['5e','4e','3e'],medium:['2nde','1re','terminale'],advanced:['uni-ba-1','uni-ba-2','uni-ba-3']},
  // Spain: Ciencias (física) in Primaria P1-P6, Ciencias naturales ESO 1-4, Física Bachillerato 1-2, Universidad.
  'ES':{beginner:['P1','P2','P3','P4','P5','P6'],lower:['ESO1','ESO2','ESO3','ESO4'],medium:['B1','B2'],advanced:['uni-ba-1','uni-ba-2','uni-ba-3']},
  // Poland (MEN podstawa programowa 2026): classes I-VIII (primary+gymnasium), Liceum L1-L4, Licencjat years 1..3.
  'PL':{beginner:['I','II','III','IV'],lower:['V','VI','VII','VIII'],medium:['L1','L2','L3','L4'],advanced:['uni-ba-1','uni-ba-2','uni-ba-3']},
  // Moldova (MECC curricula): primar 1-4, gimnaziu 5-9, liceu 10-12, Licență anni 1..3.
  'MD':{beginner:['1','2','3','4'],lower:['5','6','7','8','9'],medium:['10','11','12'],advanced:['uni-ba-1','uni-ba-2','uni-ba-3']},
  // England (National Curriculum for England): Physics from Year 7 (Key Stage 3) to Year 13.
  'GB-ENG':{lower:['Y7','Y8','Y9'],medium:['Y10','Y11','Y12','Y13']},
  // Italy: Fisica within Scienze della natura M1-M3, separate Fisica in licei S1-S5 (DM 211/2010), Laurea in Fisica (Sapienza) anni 1..3.
  'IT':{lower:['M1','M2','M3'],medium:['S1','S2','S3','S4','S5'],advanced:['uni-ba-1','uni-ba-2','uni-ba-3']}},
 chemistry:{'RO':{lower:['7','8'],medium:['9','10','11','12']},
  // Austria: Chemie only in the 4. Klasse (8. Schulstufe) of Mittelschule/AHS-Unterstufe
  // and in the 7./8. Klasse (11./12. Schulstufe) of the AHS-Oberstufe; Universität Wien
  // Bachelor Chemie (033 662, Version 2024) Studienjahre 1..3.
  'AT':{lower:['8'],medium:['11','12'],advanced:['uni-ba-1','uni-ba-2','uni-ba-3']},
  'DE':{lower:['8','9','10'],medium:['11','12','13'],advanced:['uni-ba-1','uni-ba-2','uni-ba-3']},
  // France: physique-chimie cycle 4 5e-3e, 2nde, 1re spé, Terminale spé (chimie part); Licence Chimie L1-L3 (Sorbonne).
  'FR':{lower:['5e','4e','3e'],medium:['2nde','1re','terminale'],advanced:['uni-ba-1','uni-ba-2','uni-ba-3']},
  // Spain: Ciencias (química) in Primaria P1-P6, Ciencias naturales ESO 1-4, Química Bachillerato 1-2, Universidad.
  'ES':{beginner:['P1','P2','P3','P4','P5','P6'],lower:['ESO1','ESO2','ESO3','ESO4'],medium:['B1','B2'],advanced:['uni-ba-1','uni-ba-2','uni-ba-3']},
  // Poland (MEN podstawa programowa 2026): classes I-VIII (primary+gymnasium), Liceum L1-L4, Licencjat years 1..3.
  'PL':{beginner:['I','II','III','IV'],lower:['V','VI','VII','VIII'],medium:['L1','L2','L3','L4'],advanced:['uni-ba-1','uni-ba-2','uni-ba-3']},
  // Moldova (MECC curricula): primar 1-4, gimnaziu 5-9, liceu 10-12, Licență anni 1..3.
  'MD':{beginner:['1','2','3','4'],lower:['5','6','7','8','9'],medium:['10','11','12'],advanced:['uni-ba-1','uni-ba-2','uni-ba-3']},
  // England (National Curriculum for England): Chemistry from Year 7 (Key Stage 3) to Year 13.
  'GB-ENG':{lower:['Y7','Y8','Y9'],medium:['Y10','Y11','Y12','Y13']},
  // Italy: Chimica within Scienze della natura M1-M3, separate Chimica in licei S1-S5 (DM 211/2010), Laurea in Chimica (Sapienza) anni 1..3.
  'IT':{lower:['M1','M2','M3'],medium:['S1','S2','S3','S4','S5'],advanced:['uni-ba-1','uni-ba-2','uni-ba-3']}},
 biology:{'RO':{beginner:['3','4'],lower:['5','6','7','8'],medium:['9','10','11','12']},
  // Austria: Biologie und Umweltbildung in every Unterstufe class (5.-8. Schulstufe)
  // and in the AHS-Oberstufe (9.-12. Schulstufe; in the Gymnasium timetable the
  // 7. Klasse has no Biologie, the Realgymnasium teaches all four years).
  'AT':{lower:['5','6','7','8'],medium:['9','10','11','12'],advanced:['uni-ba-1','uni-ba-2','uni-ba-3']},
  'DE':{lower:['5','6','7','10'],medium:['11','12','13'],advanced:['uni-ba-1','uni-ba-2','uni-ba-3']},
  // France: Sciences et technologie cycle 3 CM1/CM2/6e (BO 24/2026), SVT cycle 4 5e-3e, 2nde, 1re spé, Terminale spé; Licence Sciences de la vie L1-L3 (Sorbonne).
  'FR':{beginner:['CM1','CM2'],lower:['6e','5e','4e','3e'],medium:['2nde','1re','terminale'],advanced:['uni-ba-1','uni-ba-2','uni-ba-3']},
  // Spain: Ciencias naturales in Primaria P1-P6, ESO 1-4, Biología Bachillerato 1-2, Universidad.
  'ES':{beginner:['P1','P2','P3','P4','P5','P6'],lower:['ESO1','ESO2','ESO3','ESO4'],medium:['B1','B2'],advanced:['uni-ba-1','uni-ba-2','uni-ba-3']},
  // Poland (MEN podstawa programowa 2026): classes I-VIII (primary+gymnasium), Liceum L1-L4, Licencjat years 1..3.
  'PL':{beginner:['I','II','III','IV'],lower:['V','VI','VII','VIII'],medium:['L1','L2','L3','L4'],advanced:['uni-ba-1','uni-ba-2','uni-ba-3']},
  // Moldova (MECC curricula): primar 1-4, gimnaziu 5-9, liceu 10-12, Licență anni 1..3.
  'MD':{beginner:['1','2','3','4'],lower:['5','6','7','8','9'],medium:['10','11','12'],advanced:['uni-ba-1','uni-ba-2','uni-ba-3']},
  // England (National Curriculum for England): Biology from Year 7 (Key Stage 3) to Year 13.
  'GB-ENG':{lower:['Y7','Y8','Y9'],medium:['Y10','Y11','Y12','Y13']},
  // Italy: Scienze della natura P1-P5, Scienze M1-M3, Biologia in licei S1-S5 (DM 211/2010), Laurea in Biologia (Sapienza) anni 1..3.
  'IT':{beginner:['P1','P2','P3','P4','P5'],lower:['M1','M2','M3'],medium:['S1','S2','S3','S4','S5'],advanced:['uni-ba-1','uni-ba-2','uni-ba-3']}},
 // Astronomy exists as a university subject only: Universitaet Wien Bachelor
 // Astronomie (033 661, Curriculum Version 2023) Studienjahre 1..3. Austria
 // teaches astronomy inside other subjects at school, so this subject has no
 // school year list and no advisory school band.
 astronomy:{'AT':{advanced:['uni-ba-1','uni-ba-2','uni-ba-3']}}};
const LITERATURE_KNOWN={'RO':{beginner:['1','2','3','4'],lower:['5','6','7','8'],medium:['9','10','11','12'],advanced:['uni-ba-1','uni-ba-2','uni-ba-3']},
 'GB-ENG':{beginner:['Y1','Y2','Y3','Y4','Y5','Y6'],lower:['Y7','Y8','Y9'],medium:['Y10','Y11','Y12','Y13']},
 // France: Français is taught from CP to Première (Terminale has no Français; EAF in 1re).
 'FR':{beginner:['CP','CE1','CE2','CM1','CM2'],lower:['6e','5e','4e','3e'],medium:['2nde','1re'],advanced:['uni-ba-1','uni-ba-2','uni-ba-3']},
 // Germany (Hessen G9 Deutsch 1-13; Bachelor Germanistik HF, Goethe-Universitaet Frankfurt, years 1..3).
 'DE':{beginner:['1','2','3','4'],lower:['5','6','7','8','9','10'],medium:['11','12','13'],advanced:['uni-ba-1','uni-ba-2','uni-ba-3']},
 // Italy: Italiano P1-P5, M1-M3 (Indicazioni 2012/2025), licei S1-S5 (DM 211/2010), Laurea L-10 Lettere (Sapienza) years 1..3.
 'IT':{beginner:['P1','P2','P3','P4','P5'],lower:['M1','M2','M3'],medium:['S1','S2','S3','S4','S5'],advanced:['uni-ba-1','uni-ba-2','uni-ba-3']},
 // Austria: Deutsch in every Schulstufe — Volksschule 1-4 (Lehrplan 2023), MS/AHS-Unterstufe 5-8 (Lehrplan 2023),
 // AHS-Oberstufe 9-12; ids are Schulstufen (13 = BHS only); Bachelor Germanistik years 1..3.
 'AT':{beginner:['1','2','3','4'],lower:['5','6','7','8'],medium:['9','10','11','12'],advanced:['uni-ba-1','uni-ba-2','uni-ba-3']}};
const KNOWN=SUBJECT==='literature'?LITERATURE_KNOWN:SUBJECT_KNOWN[SUBJECT];
export function displayedYears(country,stage){
 return KNOWN[country]?.[stage]||worldwideSchoolYears(country,stage,SUBJECT==='literature'?'literature':'history').map(x=>String(x.id));
}
export const slugOf=grade=>String(grade).toLowerCase().replace(/[^a-z0-9-]/g,'-');
export const packVersion=pack=>createHash('sha256').update(JSON.stringify(pack.units?[pack.labels||null,pack.chapters,pack.units]:[pack.labels||null,pack.chapters])).digest('hex');
// Textbook-sequence packs: one lesson per textbook unit/week, grouped by unit.
export const TEXTBOOK_PACK_MIN_LESSONS=24,TEXTBOOK_PACK_MAX_LESSONS=40;
// University (advanced) years are module-based, not one-lesson-per-textbook-week:
// a Bachelor year holds 8-20 supplementary lessons that follow the curriculum
// modules of that study year. Requiring the school textbook minimum there would
// force padding, which the project forbids.
export const UNIVERSITY_PACK_MIN_LESSONS=8,UNIVERSITY_PACK_MAX_LESSONS=40;
export const packLessonKeys=pack=>Object.keys(pack.chapters||{});

const root=fileURLToPath(new URL('../public/education/'+SUBJECT+'/',import.meta.url));
const authoredRoot=root+'authored/';

async function programs(){
 const result={};
 if(SUBJECT!=='literature')return result;
 for(const c of LITERATURE_50_COUNTRIES){
  const raw=JSON.parse(await readFile(root+'profiles/'+c+'.json','utf8'));
  result[c]=raw.profile?structuredClone(raw.profile):null;
 }
 expandLiteratureEuropeanGrades(result);
 return result;
}

export async function collectNationalPacks(){
 const progs=await programs();
 const errors=[],packs=[];
 for(const country of (await readdir(authoredRoot,{withFileTypes:true})).filter(d=>d.isDirectory()).map(d=>d.name).sort()){
  for(const file of (await readdir(authoredRoot+country)).filter(f=>/^[a-z]{2,3}-[a-z0-9-]+\.json$/.test(f)).sort()){
   const where=country+'/'+file;
   const fail=m=>errors.push(where+': '+m);
   let pack;try{pack=JSON.parse(await readFile(authoredRoot+country+'/'+file,'utf8'))}catch(e){fail('invalid JSON '+e.message);continue}
   const lang=file.split('-')[0],slug=file.slice(lang.length+1,-5);
   if(pack.schema!=='mypocket-literature-authored/v2')fail('schema');
   if(pack.country!==country)fail('country mismatch');
   if(pack.sourceLanguage!==lang)fail('sourceLanguage must equal file prefix '+lang);
   if(!NATIONAL_PACK_LANGUAGE_NAMES[lang])fail('language name missing for '+lang);
   if(!['beginner','lower','medium','advanced'].includes(pack.stage))fail('stage');
   if(pack.stage==='advanced'&&!(KNOWN[country]?.advanced||[]).includes(pack.grade))fail('university years need an explicit study-year list');
   if(slugOf(pack.grade)!==slug)fail('grade/file mismatch');
   if(!displayedYears(country,pack.stage).includes(pack.grade))fail('year '+pack.grade+' is not offered by the selector');
   if(!(typeof pack.status==='string'&&/review-pending|reviewed/.test(pack.status)))fail('status must state review state');
   if(!(typeof pack.source==='string'&&/^https:\/\//.test(pack.source)&&typeof pack.sourceTitle==='string'&&pack.sourceTitle.trim()))fail('official framework source/sourceTitle');
   if(!(Array.isArray(pack.labels)&&(pack.labels.length===7||pack.labels.length===9)&&pack.labels.every(x=>typeof x==='string'&&x.trim())))fail('7 or 9 labels');
   // Tutor packs (9 labels): every lesson explains step by step, in plain
   // words with common mistakes, and gives answers to check the test.
   const tutor=pack.labels?.length===9;
   if(pack.units!==undefined&&!tutor)fail('textbook-sequence packs need the tutor sections (9 labels: steps + answers)');
   const offered=new Set((progs[country]?.byGrade?.[pack.grade]||[]).map(r=>String(r[0])));
   const prefix='eu-year-'+country.toLowerCase()+'-'+pack.stage+'-'+slug+'-';
   const keys=Object.keys(pack.chapters||{});
   const textbook=pack.units!==undefined;
   let parts=NATIONAL_PACK_PARTS;
   if(textbook){
    // Chapter ids stay stable (l01..lNN) for learner history; units define the
    // curriculum's presentation order, which may differ when quarters are
    // grouped more accurately than the original lesson-key sequence.
    const university=pack.stage==='advanced';
    const minLessons=university?UNIVERSITY_PACK_MIN_LESSONS:TEXTBOOK_PACK_MIN_LESSONS;
    const maxLessons=university?UNIVERSITY_PACK_MAX_LESSONS:TEXTBOOK_PACK_MAX_LESSONS;
    if(!(keys.length>=minLessons&&keys.length<=maxLessons))fail((university?'university pack needs ':'textbook pack needs ')+minLessons+'-'+maxLessons+' lessons, found '+keys.length);
    parts=keys.map(k=>k.slice(prefix.length));
    if(!keys.every((k,i)=>k===prefix+'l'+String(i+1).padStart(2,'0')))fail('textbook lesson keys must be '+prefix+'l01.. in order');
    if(!(Array.isArray(pack.units)&&pack.units.length>=2&&pack.units.every(u=>u&&typeof u.title==='string'&&u.title.trim().length>=4&&Array.isArray(u.keys)&&u.keys.length)))fail('units');
    else{
     const unitKeys=pack.units.flatMap(u=>u.keys),chapterKeys=new Set(keys);
     if(unitKeys.length!==keys.length||new Set(unitKeys).size!==keys.length||unitKeys.some(k=>!chapterKeys.has(k)))
      fail('units must cover every lesson exactly once');
    }
    if(new Set((pack.units||[]).map(u=>u.title)).size!==(pack.units||[]).length)fail('duplicated unit title');
   }else if(keys.length!==NATIONAL_PACK_PARTS.length)fail('expected 10 chapters, found '+keys.length);
   const samples=new Set(),titles=new Set();
   for(const part of parts){
    const key=prefix+part,record=pack.chapters?.[key];
    if(!record){fail('missing chapter '+part);continue}
    if(!textbook&&!offered.has(key))fail('chapter not offered by selector: '+key);
    const row=record[lang];
    if(!row||Object.keys(record).length!==1){fail(part+': exactly one source language');continue}
    for(const f of ['title','theory','sample','worked'])if(!(typeof row[f]==='string'&&row[f].trim().length>=(f==='title'?4:f==='sample'?20:60)))fail(part+'.'+f+' too short');
    for(const f of ['exercises','test'])if(!(Array.isArray(row[f])&&row[f].length===5&&row[f].every(q=>typeof q==='string'&&q.trim().length>=8)))fail(part+'.'+f+' needs 5 items');
    if(samples.has(row.sample))fail(part+': duplicated sample');samples.add(row.sample);
    if(titles.has(row.title))fail(part+': duplicated title');titles.add(row.title);
    if(new Set([...(row.exercises||[]),...(row.test||[])]).size!==10)fail(part+': repeated question');
    if(tutor){
     if(!(Array.isArray(row.steps)&&row.steps.length>=3&&row.steps.length<=7&&row.steps.every(x=>typeof x==='string'&&x.trim().length>=20)))fail(part+': steps need 3-7 plain explanations');
     if(!(Array.isArray(row.answers)&&row.answers.length===5&&row.answers.every(x=>typeof x==='string'&&x.trim().length>=1)))fail(part+': answers need 5 items');
    }else if(row.steps!==undefined||row.answers!==undefined)fail(part+': steps/answers need the 9-label tutor format');
   }
   packs.push({country,file:file.slice(0,-5),lang,pack});
  }
 }
 return {packs,errors};
}

export function buildCatalog(packs){
 const years=new Map();
 for(const {country,file,lang,pack} of packs){
  const id=country+'|'+pack.stage+'|'+pack.grade;
  if(!years.has(id))years.set(id,{country,stage:pack.stage,grade:pack.grade,languages:[]});
  years.get(id).languages.push({lang,name:NATIONAL_PACK_LANGUAGE_NAMES[lang],file,version:packVersion(pack)});
 }
 const list=[...years.values()].sort((a,b)=>a.country.localeCompare(b.country)||a.stage.localeCompare(b.stage)||
  displayedYears(a.country,a.stage).indexOf(a.grade)-displayedYears(b.country,b.stage).indexOf(b.grade));
 return {schema:'mypocket-literature-authored-catalog/v1',version:createHash('sha256').update(JSON.stringify(list)).digest('hex'),years:list};
}

const isMain=process.argv[1]&&fileURLToPath(import.meta.url)===process.argv[1];
if(isMain){
 const write=process.argv.includes('--write');
 const {packs,errors}=await collectNationalPacks();
 if(errors.length){console.error(errors.join('\n'));process.exit(1)}
 const catalogPath=authoredRoot+'catalog.json';
 for(const item of packs){
  const v=packVersion(item.pack);
  if(item.pack.version!==v){
   if(!write){console.error('Stale version: '+item.country+'/'+item.file+' (run --write)');process.exit(1)}
   item.pack.version=v;
   await writeFile(authoredRoot+item.country+'/'+item.file+'.json',JSON.stringify(item.pack,null,1)+'\n');
  }
 }
 const catalog=buildCatalog(packs);
 const current=existsSync(catalogPath)?await readFile(catalogPath,'utf8'):'';
 const next=JSON.stringify(catalog,null,1)+'\n';
 if(current!==next){
  if(!write){console.error('Stale catalog.json (run --write)');process.exit(1)}
  await writeFile(catalogPath,next);
 }
 // Round-trip through the exact browser loaders and renderer.
 const {catalog:loaded}=await literatureLoadAuthoredCatalog({subject:SUBJECT,storage:null,fetcher:async()=>({ok:true,json:async()=>catalog})});
 for(const entry of loaded.years)for(const l of entry.languages){
  const item=packs.find(p=>p.country===entry.country&&p.file===l.file);
  const pack=await literatureLoadNationalYear(entry,l.lang,{subject:SUBJECT,storage:null,fetcher:async()=>({ok:true,json:async()=>item.pack})});
  for(const topicKey of packLessonKeys(pack))for(const mode of ['lesson','examples','exercises','test']){
   const m=literatureNationalYearMaterial({pack,country:entry.country,stage:entry.stage,grade:entry.grade,topicKey,mode});
   const part=topicKey;
   const row=pack.chapters[topicKey][l.lang];
   if(!m||m.sourceLanguage!==l.lang||!m.text.includes(row.sample)||
      (pack.labels?.length===9&&mode==='lesson'&&!m.text.includes(row.steps[0]))||(pack.labels?.length===9&&mode==='test'&&!m.text.includes(row.answers[4])))
    throw Error('Render failed '+entry.country+' '+entry.grade+' '+l.lang+' '+part+' '+mode);
  }
 }
 const langs=new Set(packs.map(p=>p.country+':'+p.lang));
 const lessons=packs.reduce((n,p)=>n+packLessonKeys(p.pack).length,0),textbookPacks=packs.filter(p=>p.pack.units).length;
 console.log('Verified '+packs.length+' national '+(SUBJECT==='literature'?'Literature':SUBJECT==='history'?'History':SUBJECT==='computing'?'Computing':SUBJECT==='math'?'Math':SUBJECT==='physics'?'Physics':SUBJECT==='chemistry'?'Chemistry':SUBJECT==='biology'?'Biology':SUBJECT==='astronomy'?'Astronomy':'Geography')+' packs ('+lessons+' lessons; '+textbookPacks+' in textbook sequence), '+catalog.years.length+' years, '+
  new Set(packs.map(p=>p.country)).size+' systems, '+langs.size+' country-languages'+(write?' — written':''));
}
