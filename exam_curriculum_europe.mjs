// School examinations by jurisdiction; official-framework links and explicit limitations.
// Exam examples are ORIGINAL practice materials, never official past papers or certified grading.
import {EDUCATION_TEACHING_YEARS,EDUCATION_AUTHORED_UNI_YEARS} from './education_teaching_years.mjs';
export const EXAM_SUBJECTS=[
  {id:"astronomy",ro:"Astronomie / astrofizică",en:"Astronomy / astrophysics",area:"science"},
  {
    "id": "romanian",
    "ro": "Limba și literatura română",
    "en": "Romanian language and literature",
    "area": "literature"
  },
  {
    "id": "native",
    "ro": "Limba maternă",
    "en": "Mother tongue",
    "area": "literature"
  },
  {
    "id": "math",
    "ro": "Matematică",
    "en": "Mathematics",
    "area": "math"
  },
  {
    "id": "history",
    "ro": "Istorie",
    "en": "History",
    "area": "history"
  },
  {
    "id": "geography",
    "ro": "Geografie",
    "en": "Geography",
    "area": "history"
  },
  {
    "id": "history-geography",
    "ro": "Istorie și geografie",
    "en": "History and geography",
    "area": "history"
  },
  {
    "id": "physics",
    "ro": "Fizică",
    "en": "Physics",
    "area": "science"
  },
  {
    "id": "chemistry",
    "ro": "Chimie",
    "en": "Chemistry",
    "area": "science"
  },
  {
    "id": "biology",
    "ro": "Biologie",
    "en": "Biology",
    "area": "science"
  },
  {
    "id": "science",
    "ro": "Științe",
    "en": "Science",
    "area": "science"
  },
  {
    "id": "computing",
    "ro": "Informatică",
    "en": "Computer science",
    "area": "computing"
  },
  {
    "id": "english",
    "ro": "Engleză / English",
    "en": "English",
    "area": "literature"
  },
  {
    "id": "foreign",
    "ro": "Limbă străină",
    "en": "Foreign language",
    "area": "languages"
  },
  {
    "id": "french",
    "ro": "Franceză / Français",
    "en": "French",
    "area": "literature"
  },
  {
    "id": "german",
    "ro": "Germană / Deutsch",
    "en": "German",
    "area": "literature"
  },
  {
    "id": "polish",
    "ro": "Poloneză / Polski",
    "en": "Polish",
    "area": "literature"
  },
  {
    "id": "portuguese",
    "ro": "Portugheză / Português",
    "en": "Portuguese",
    "area": "literature"
  },
  {
    "id": "italian",
    "ro": "Italiană / Italiano",
    "en": "Italian",
    "area": "literature"
  },
  {
    "id": "spanish",
    "ro": "Spaniolă / Español",
    "en": "Spanish",
    "area": "literature"
  },
  {
    "id": "dutch",
    "ro": "Neerlandeză / Nederlands",
    "en": "Dutch",
    "area": "literature"
  },
  {
    "id": "philosophy",
    "ro": "Filosofie",
    "en": "Philosophy",
    "area": "humanities"
  },
  {
    "id": "art",
    "ro": "Arte și aptitudini",
    "en": "Arts and aptitude",
    "area": "arts"
  },
  {
    "id": "music",
    "ro": "Muzică și aptitudini",
    "en": "Music and aptitude",
    "area": "arts"
  },
  {
    "id": "oral",
    "ro": "Probă orală / prezentare",
    "en": "Oral exam / presentation",
    "area": "communication"
  }
];
export const EXAM_SPECS=[
  {
    "country": "RO",
    "id": "en8",
    "ro": "Evaluarea Națională – clasa a VIII-a",
    "en": "National Assessment, grade 8",
    "grades": [
      "8"
    ],
    "subjects": [
      "romanian",
      "math",
      "native"
    ],
    "source": "https://www.edu.ro/evaluare_nationala_ENVIII",
    "sessionSource": "https://www.edu.ro/press_rel_59_2026_consultare_publica_proiecte_metodologii_calendare_examene_2027",
    "notice": "Examen național; limba maternă numai pentru candidații eligibili. Calendarul 2027 identificat în documentele de consultare nu trebuie prezentat drept definitiv."
  },
  {
    "country": "RO",
    "id": "bac",
    "ro": "Bacalaureat",
    "en": "Baccalaureate",
    "grades": [
      "12"
    ],
    "subjects": [
      "romanian",
      "math",
      "history",
      "biology",
      "physics",
      "chemistry",
      "computing",
      "geography",
      "philosophy",
      "native",
      "foreign"
    ],
    "source": "https://www.edu.ro/bacalaureat",
    "sessionSource": "https://www.edu.ro/cons_pub_PO_66_26_organizare_calendar_bacalaureat_2027",
    "tracks": [
      "Real – matematică-informatică",
      "Real – științe ale naturii",
      "Uman – filologie",
      "Uman – științe sociale",
      "Tehnologic",
      "Vocațional"
    ],
    "requiresTrack": true,
    "notice": "Probele diferă după filieră, profil și specializare. Lista este un catalog de selecție, nu o listă de probe obligatorii pentru orice elev. Verifică baremele oficiale."
  },
  {
    "country": "RO",
    "id": "admitere",
    "ro": "Admitere liceu / profil vocațional (orientativ)",
    "en": "School admissions / aptitude preparation (advisory)",
    "grades": [
      "8"
    ],
    "subjects": [
      "romanian",
      "math",
      "foreign",
      "music",
      "art"
    ],
    "source": "https://www.edu.ro/",
    "advisory": true,
    "notice": "Nu este un singur examen național de admitere; probele de aptitudini depind de liceu și profil. Exercițiile sunt orientative."
  },
  {
    "country": "MD",
    "id": "en9",
    "ro": "Evaluarea Națională – clasa a IX-a",
    "en": "National graduation exam, Grade 9",
    "grades": [
      "9"
    ],
    "subjects": [
      "romanian",
      "math",
      "history"
    ],
    "source": "https://ance.gov.md/sites/default/files/09_programa_de_examen_istoria_romanilor_si_universala_ro.pdf",
    "notice": "Examenul național de absolvire a gimnaziului: probele și programele pe discipline sunt publicate de ANEE. Programa citată aici este cea de istoria românilor și universală; exemplele aplicate sunt originale, nu subiecte oficiale."
  },
  {
    "country": "MD",
    "id": "bac12",
    "ro": "Bacalaureat – clasa a XII-a",
    "en": "Baccalaureate, Grade 12",
    "grades": [
      "12"
    ],
    "subjects": [
      "romanian",
      "math",
      "history",
      "biology",
      "chemistry",
      "physics",
      "geography",
      "computing",
      "foreign"
    ],
    "source": "https://ance.gov.md/sites/default/files/programa_bac_istoria_romanilor_si_universala_romana.pdf",
    "notice": "Probele de bacalaureat diferă după planul de învățământ și profil; programele pe probe sunt publicate de ANEE. Programa citată este cea de istoria românilor și universală."
  },
  {
    "country": "MD",
    "id": "university",
    "ro": "Admitere la universitate – licență",
    "en": "University admission – bachelor",
    "grades": [
      "Universitate"
    ],
    "subjects": [
      "romanian",
      "math",
      "biology",
      "chemistry",
      "physics",
      "computing",
      "history",
      "geography",
      "foreign"
    ],
    "source": "https://mec.gov.md/",
    "universityAdmission": true,
    "advisory": true,
    "requiresInstitution": false,
    "requiresProgramme": false,
    "notice": "Fiecare universitate publică metodologia proprie de admitere și programele probei; nu există un examen național unic de admitere în Republica Moldova."
  },
  {
    "country": "GB-ENG",
    "id": "ks2",
    "ro": "KS2 – evaluări Year 6",
    "en": "Key Stage 2 tests, Year 6",
    "grades": [
      "Y6"
    ],
    "subjects": [
      "english",
      "math"
    ],
    "source": "https://www.gov.uk/government/publications/key-stage-2-assessment-and-reporting-arrangements-ara/2027-key-stage-2-assessment-and-reporting-arrangements",
    "notice": "Evaluări naționale de citire, gramatică/ortografie și matematică. Nu le confunda cu un examen de admitere."
  },
  {
    "country": "GB-ENG",
    "id": "gcse",
    "ro": "GCSE – Year 10–11",
    "en": "GCSE, Years 10–11",
    "grades": [
      "Y10",
      "Y11"
    ],
    "subjects": [
      "english",
      "math",
      "science",
      "history",
      "geography",
      "computing",
      "foreign",
      "art"
    ],
    "source": "https://www.gov.uk/government/publications/what-people-working-in-schools-and-colleges-need-to-know-about-the-exam-and-assessment-season/what-people-working-in-schools-and-colleges-need-to-know-about-the-exam-and-assessment-season",
    "requiresBoard": true,
    "boards": [
      {"board": "AQA", "spec": "History 8145 · Geography 8035 · Maths 8300 · English Lang/Lit 8700/8702 · Biology 8461 · Chemistry 8462 · Physics 8463", "url": "https://www.aqa.org.uk/find-past-papers-and-mark-schemes"},
      {"board": "Pearson Edexcel", "spec": "History 1HI0 · Geography A/B 1GA0/1GB0 · Maths 1MA1 · English Lang/Lit 1EN0/1ET0 · Sciences 1BI0/1CH0/1PH0", "url": "https://qualifications.pearson.com/en/qualifications/edexcel-gcses.html"},
      {"board": "OCR", "spec": "History A/B J410/J411 · Geography A/B J383/J384 · Maths J560 · English Lang/Lit J351/J352 · Gateway/21st Century Sciences", "url": "https://www.ocr.org.uk/qualifications/gcse/"}
    ],
    "season": "Sesiunea principală are loc în mai–iunie; calendarul final pe centre de examinare este publicat de JCQ (jcq.org.uk). Rezultatele: august.",
    "notice": "Fiecare materie și format depind de awarding body (AQA, Pearson Edexcel, OCR etc.). Fără board confirmat, subiectele sunt doar de antrenament."
  },
  {
    "country": "GB-ENG",
    "id": "alevel",
    "ro": "AS / A levels – Year 12–13",
    "en": "AS / A levels, Years 12–13",
    "grades": [
      "Y12",
      "Y13"
    ],
    "subjects": [
      "english",
      "math",
      "biology",
      "chemistry",
      "physics",
      "history",
      "computing",
      "geography",
      "foreign"
    ],
    "source": "https://www.gov.uk/government/publications/what-people-working-in-schools-and-colleges-need-to-know-about-the-exam-and-assessment-season/what-people-working-in-schools-and-colleges-need-to-know-about-the-exam-and-assessment-season",
    "requiresBoard": true,
    "boards": [
      {"board": "AQA", "spec": "History 7042 · Geography 7037 · Maths 7357 · Biology 7402 · Chemistry 7405 · Physics 7408 · English Lit A/B 7712/7717", "url": "https://www.aqa.org.uk/find-past-papers-and-mark-schemes"},
      {"board": "Pearson Edexcel", "spec": "History 9HI0 · Geography 9GE0 · Maths 9MA0 · Biology 9BN0 · Chemistry 9CH0 · Physics 9PH0 · English Lit 9ET0", "url": "https://qualifications.pearson.com/en/qualifications/edexcel-a-levels.html"},
      {"board": "OCR", "spec": "History A H405 (AS H105) · Geography H481 · Maths H240 · Biology H420 · Chemistry H432 · Physics H556 · English Lit H472", "url": "https://www.ocr.org.uk/qualifications/as-and-a-level/"}
    ],
    "season": "Sesiunea principală are loc în mai–iunie; calendarul final pe centre de examinare este publicat de JCQ (jcq.org.uk). Rezultatele: august.",
    "notice": "Alege syllabus/board pentru conținut exact; AS și A-level nu sunt același examen."
  },
  {
    "country": "GB-SCT",
    "id": "national5",
    "ro": "National 5",
    "en": "National 5",
    "grades": [
      "S4",
      "S5"
    ],
    "subjects": [
      "english",
      "math",
      "science",
      "biology",
      "chemistry",
      "physics",
      "history",
      "computing",
      "foreign"
    ],
    "source": "https://www.qualifications.gov.scot/",
    "notice": "Calificări scoțiene, distincte de GCSE; opțiunile școlii și schemele materiei trebuie verificate."
  },
  {
    "country": "GB-SCT",
    "id": "higher",
    "ro": "Higher / Advanced Higher",
    "en": "Higher / Advanced Higher",
    "grades": [
      "S5",
      "S6"
    ],
    "subjects": [
      "english",
      "math",
      "biology",
      "chemistry",
      "physics",
      "history",
      "computing",
      "foreign"
    ],
    "source": "https://www.qualifications.gov.scot/",
    "notice": "Higher și Advanced Higher au cerințe diferite; selectează nivelul real și materia."
  },
  {
    "country": "GB-WLS",
    "id": "wales-gcse",
    "ro": "GCSE – Curriculum for Wales",
    "en": "Made-for-Wales GCSEs",
    "grades": [
      "Y10",
      "Y11"
    ],
    "subjects": [
      "english",
      "math",
      "science",
      "history",
      "geography",
      "foreign",
      "computing"
    ],
    "source": "https://www.gov.wales/16-18-local-curricula-guidance-html-0",
    "requiresBoard": true,
    "notice": "Reforma GCSE este introdusă etapizat; 2027, 2028 și 2029 includ valuri diferite de calificări. Nu utiliza automat specificațiile din Anglia."
  },
  {
    "country": "GB-WLS",
    "id": "wales-alevel",
    "ro": "AS / A levels – Țara Galilor",
    "en": "AS / A levels, Wales",
    "grades": [
      "Y12",
      "Y13"
    ],
    "subjects": [
      "english",
      "math",
      "biology",
      "chemistry",
      "physics",
      "history",
      "foreign"
    ],
    "source": "https://qualifications.wales/",
    "requiresBoard": true,
    "notice": "Verifică specificațiile locale și anul absolvirii."
  },
  {
    "country": "GB-NIR",
    "id": "ni-gcse",
    "ro": "GCSE – Irlanda de Nord",
    "en": "Northern Ireland GCSE",
    "grades": [
      "Y11",
      "Y12"
    ],
    "subjects": [
      "english",
      "math",
      "science",
      "history",
      "geography",
      "computing",
      "foreign"
    ],
    "source": "https://ccea.org.uk/",
    "requiresBoard": true,
    "notice": "Calificări GCSE pentru NI, nu presupune automat programa Angliei."
  },
  {
    "country": "GB-NIR",
    "id": "ni-gce",
    "ro": "GCE AS / A level – Irlanda de Nord",
    "en": "Northern Ireland GCE",
    "grades": [
      "Y13",
      "Y14"
    ],
    "subjects": [
      "english",
      "math",
      "physics",
      "biology",
      "chemistry",
      "history",
      "foreign"
    ],
    "source": "https://ccea.org.uk/",
    "requiresBoard": true,
    "notice": "Alege board-ul/specificația înaintea unei alinieri exacte."
  },
  {
    "country": "FR",
    "id": "dnb",
    "ro": "Diplôme national du brevet – 3e",
    "en": "Brevet (DNB), 3e",
    "grades": [
      "3e"
    ],
    "subjects": [
      "french",
      "math",
      "history-geography",
      "science",
      "oral"
    ],
    "source": "https://www.education.gouv.fr/bo/2026/Hebdo4/MENE2623228N",
    "notice": "Pentru sesiunea 2027 sunt publicate noi definiții ale probelor; la științe două dintre cele trei discipline se aleg pentru sesiunea respectivă."
  },
  {
    "country": "FR",
    "id": "bac-fr-early",
    "ro": "Bac – probe anticipate Première",
    "en": "French Bac anticipated tests",
    "grades": [
      "1re"
    ],
    "subjects": [
      "french",
      "math"
    ],
    "source": "https://eduscol.education.gouv.fr/4548/les-baccalaureats-general-et-technologique",
    "notice": "Din sesiunea 2027: franceză scris/oral și noua probă anticipată de matematică."
  },
  {
    "country": "FR",
    "id": "bac-fr",
    "ro": "Baccalauréat – Terminale",
    "en": "French Baccalauréat, Terminale",
    "grades": [
      "terminale"
    ],
    "subjects": [
      "philosophy",
      "math",
      "physics",
      "chemistry",
      "biology",
      "history-geography",
      "computing",
      "foreign",
      "oral"
    ],
    "source": "https://eduscol.education.gouv.fr/4548/les-baccalaureats-general-et-technologique",
    "tracks": [
      "Voie générale",
      "Voie technologique",
      "Voie professionnelle"
    ],
    "requiresTrack": true,
    "notice": "Pentru general/tehnologic există control continuu și probe terminale; două specialități și Grand oral depind de traseu. Profesionalul are reguli distincte."
  },
  {
    "country": "PL",
    "id": "osmoklasisty",
    "ro": "Egzamin ósmoklasisty – clasa VIII",
    "en": "Polish eighth-grader exam",
    "grades": [
      "VIII"
    ],
    "subjects": [
      "polish",
      "math",
      "foreign"
    ],
    "source": "https://egzaminy.gov.pl/cke",
    "notice": "În 2027 se aplică cerințele de bază 2024; reforma din 2026 intră treptat în alte clase."
  },
  {
    "country": "PL",
    "id": "matura",
    "ro": "Matura",
    "en": "Matura",
    "grades": [
      "L4"
    ],
    "subjects": [
      "polish",
      "math",
      "foreign",
      "history",
      "biology",
      "chemistry",
      "physics",
      "geography",
      "computing"
    ],
    "source": "https://egzaminy.gov.pl/cke",
    "notice": "Matura după liceu (klasa IV) și după technikum (klasa V): același id de an școlar L4. Distingere între nivelul de bază și extins, proba orală și disciplina aleasă; formulele de examene sunt specifice generației."
  },
  {
    "country": "PT",
    "id": "portugal-9",
    "ro": "Provas finais – 9.º ano",
    "en": "Final basic education tests, year 9",
    "grades": [
      "9"
    ],
    "subjects": [
      "portuguese",
      "math"
    ],
    "source": "https://www.dge.mec.pt/node/3272",
    "notice": "Probele finale din anul 9 includ Português/PLNM/PL2 și Matematică, în funcție de eligibilitate."
  },
  {
    "country": "PT",
    "id": "portugal-sec",
    "ro": "Exames finais nacionais – secundário",
    "en": "National secondary final examinations",
    "grades": [
      "11",
      "12"
    ],
    "subjects": [
      "portuguese",
      "math",
      "biology",
      "chemistry",
      "physics",
      "history",
      "geography",
      "foreign",
      "philosophy"
    ],
    "source": "https://www.dge.mec.pt/perguntas-frequentes-ensino-secundario",
    "notice": "Probele variază după planul de studiu și disciplină; verifică ghidul și codul probei."
  },
  {
    "country": "DE",
    "id": "msa",
    "ro": "Zentrale Abschlussprüfung Klasse 10 (MSA/HSA)",
    "en": "Central completion exam, year 10 (MSA/HSA)",
    "grades": [
      "10"
    ],
    "subjects": [
      "german",
      "math",
      "foreign"
    ],
    "source": "https://kultus.hessen.de/schulsystem/schulformen-und-bildungsgaenge/realschule/realschulabschluss",
    "requiresRegion": true,
    "notice": "Hessen: zentrale Abschlussarbeiten in Deutsch, Mathematik und Englisch plus Präsentationsprüfung; Niveau HSA/MSA nach Bildungsgang. Termine und Aufgaben veröffentlicht das Kultusministerium jährlich."
  },
  {
    "country": "DE",
    "id": "abitur",
    "ro": "Abitur – Gymnasium / Oberstufe",
    "en": "German Abitur",
    "grades": [
      "12",
      "13"
    ],
    "subjects": [
      "german",
      "math",
      "foreign",
      "history",
      "biology",
      "physics",
      "chemistry",
      "geography",
      "computing"
    ],
    "source": "https://www.kmk.org/bildungsministerkonferenz/vertiefende-bildungsinhalte/bildungswege-und-schulabschluesse/gymnasiale-oberstufe-und-abitur.html",
    "requiresRegion": true,
    "notice": "Land-ul stabilește detaliile probelor; nu există o listă națională unică de subiecte Abitur pentru toate landurile. Hessen: 5 Prüfungsfächer — 3 scrise centrale (2 Leistungskurse + al 3-lea la nivel Grundkurs) și 2 orale (una poate fi prezentare sau BLL); Deutsch și Mathematik obligatorii plus o limbă străină, știință sau informatică."
  },
  {
    "country": "ES",
    "id": "pau",
    "ro": "PAU – admitere universitate",
    "en": "Prueba de Acceso a la Universidad",
    "grades": [
      "2 Bach"
    ],
    "subjects": [
      "spanish",
      "math",
      "history",
      "foreign",
      "biology",
      "chemistry",
      "physics",
      "philosophy",
      "art"
    ],
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2024-11858",
    "requiresRegion": true,
    "notice": "Materii comune, de profil, limba cooficială unde se aplică. Comunitățile autonome stabilesc detalii. Nu inventa opțiuni obligatorii individuale."
  },
  {
    "country": "IT",
    "id": "esame-primo",
    "ro": "Esame di Stato – fine primo ciclo",
    "en": "Italian first-cycle State exam",
    "grades": [
      "M3"
    ],
    "subjects": [
      "italian",
      "math",
      "foreign",
      "oral"
    ],
    "source": "https://www.mim.gov.it/",
    "notice": "Probele scrise și interviul oral se organizează conform regulilor naționale și școlii."
  },
  {
    "country": "IT",
    "id": "maturita",
    "ro": "Esame di maturità – secondo ciclo",
    "en": "Italian second-cycle State exam",
    "grades": [
      "S5"
    ],
    "subjects": [
      "italian",
      "math",
      "history",
      "foreign",
      "biology",
      "chemistry",
      "physics",
      "oral"
    ],
    "source": "https://www.mim.gov.it/",
    "requiresTrack": true,
    "tracks": [
      "Liceo",
      "Tecnico",
      "Professionale"
    ],
    "notice": "Probe diferite în funcție de traseu și specializare; verifică documentele anuale MIM."
  },
  {
    "country": "NL",
    "id": "eindexamen",
    "ro": "Eindexamen – VMBO/HAVO/VWO",
    "en": "Dutch secondary final exams",
    "grades": [
      "VMBO 4",
      "HAVO 5",
      "VWO 6"
    ],
    "subjects": [
      "dutch",
      "math",
      "english",
      "history",
      "biology",
      "chemistry",
      "physics",
      "geography"
    ],
    "source": "https://www.examenblad.nl/2027/onderwerpen/mededelingen-over-eindexamens-2027-vmbo-havo-vwo-septembermededeling-maartaanvulling",
    "notice": "Nivelul VMBO/HAVO/VWO definește programa examenului central. Modelele 2027 sunt specifice nivelului."
  },
  {
    "country": "IE",
    "id": "junior",
    "ro": "Junior Cycle",
    "en": "Junior Cycle",
    "grades": [
      "Junior 3"
    ],
    "subjects": [
      "english",
      "math",
      "history",
      "science",
      "foreign"
    ],
    "source": "https://www.gov.ie/en/department-of-education/publications/state-examinations-2026/",
    "notice": "Evaluarea Junior Cycle combină evaluări la clasă și examene; specificațiile sunt distincte de Leaving Certificate."
  },
  {
    "country": "IE",
    "id": "leaving",
    "ro": "Leaving Certificate",
    "en": "Leaving Certificate",
    "grades": [
      "Senior 6"
    ],
    "subjects": [
      "english",
      "math",
      "history",
      "biology",
      "chemistry",
      "physics",
      "foreign",
      "geography"
    ],
    "source": "https://www.gov.ie/en/department-of-education/publications/state-examinations-2026/",
    "notice": "Alege nivelul Higher/Ordinary și materia. Specificațiile sunt actualizate treptat în cadrul Senior Cycle Redevelopment."
  }
,
{
  "country": "RO",
  "id": "university",
  "ro": "Admitere la universitate – licență",
  "en": "University admission – undergraduate",
  "grades": [
    "Universitate"
  ],
  "subjects": [
    "romanian",
    "math",
    "biology",
    "chemistry",
    "physics",
    "computing",
    "history",
    "geography",
    "foreign",
    "philosophy",
    "art",
    "oral"
  ],
  "source": "https://www.edu.ro/studii-licenta",
  "advisory": true,
  "universityAdmission": true,
  "requiresInstitution": false,
  "requiresProgramme": false,
  "notice": "Fiecare universitate/facultate publică metodologia proprie; pot exista concurs scris, dosar, probe practice, interviu sau combinații. Materiile afișate sunt opțiuni de antrenament, nu probe obligatorii."
},
{
  "country": "GB-ENG",
  "id": "university",
  "ro": "Admitere la universitate – UCAS",
  "en": "University applications – UCAS",
  "grades": [
    "Universitate"
  ],
  "subjects": [
    "english",
    "math",
    "biology",
    "chemistry",
    "physics",
    "computing",
    "history",
    "foreign",
    "art",
    "oral"
  ],
  "source": "https://www.ucas.com/applying/you-apply/what-and-where-study/entry-requirements",
  "advisory": true,
  "universityAdmission": true,
  "requiresInstitution": false,
  "requiresProgramme": false,
  "notice": "Nu există un examen universitar unic; cursul stabilește condiții, iar anumite programe solicită teste de admitere, interviu sau portofoliu."
},
{
  "country": "GB-SCT",
  "id": "university",
  "ro": "Admitere la universitate – Scoția",
  "en": "University applications – Scotland",
  "grades": [
    "Universitate"
  ],
  "subjects": [
    "english",
    "math",
    "biology",
    "chemistry",
    "physics",
    "computing",
    "foreign",
    "art",
    "oral"
  ],
  "source": "https://www.ucas.com/applying/you-apply/what-and-where-study/entry-requirements",
  "advisory": true,
  "universityAdmission": true,
  "requiresInstitution": false,
  "requiresProgramme": false,
  "notice": "Universitățile stabilesc condiții în funcție de Higher/Advanced Higher sau calificări echivalente. Testele și interviurile variază după program."
},
{
  "country": "GB-WLS",
  "id": "university",
  "ro": "Admitere la universitate – Țara Galilor",
  "en": "University applications – Wales",
  "grades": [
    "Universitate"
  ],
  "subjects": [
    "english",
    "math",
    "biology",
    "chemistry",
    "physics",
    "computing",
    "foreign",
    "art",
    "oral"
  ],
  "source": "https://www.ucas.com/applying/you-apply/what-and-where-study/entry-requirements",
  "advisory": true,
  "universityAdmission": true,
  "requiresInstitution": false,
  "requiresProgramme": false,
  "notice": "Intrarea se face pe bază de condiții ale programului; nu există probă unică de admitere pentru toate universitățile."
},
{
  "country": "GB-NIR",
  "id": "university",
  "ro": "Admitere la universitate – Irlanda de Nord",
  "en": "University applications – Northern Ireland",
  "grades": [
    "Universitate"
  ],
  "subjects": [
    "english",
    "math",
    "biology",
    "chemistry",
    "physics",
    "computing",
    "foreign",
    "art",
    "oral"
  ],
  "source": "https://www.ucas.com/applying/you-apply/what-and-where-study/entry-requirements",
  "advisory": true,
  "universityAdmission": true,
  "requiresInstitution": false,
  "requiresProgramme": false,
  "notice": "Condițiile sunt stabilite de fiecare instituție și program; în unele cazuri există teste, interviuri ori portofoliu."
},
{
  "country": "FR",
  "id": "university",
  "ro": "Admitere la învățământul superior – Parcoursup",
  "en": "Higher education applications – Parcoursup",
  "grades": [
    "Universitate"
  ],
  "subjects": [
    "french",
    "math",
    "biology",
    "chemistry",
    "physics",
    "computing",
    "philosophy",
    "art",
    "oral"
  ],
  "source": "https://www.parcoursup.gouv.fr/",
  "advisory": true,
  "universityAdmission": true,
  "requiresInstitution": false,
  "requiresProgramme": false,
  "notice": "Parcoursup coordonează multe candidaturi, dar nu constituie un examen național unic de admitere. Procedurile și probele depind de formare și statutul candidatului."
},
{
  "country": "PL",
  "id": "university",
  "ro": "Admitere la studii universitare – recrutare",
  "en": "University recruitment – Poland",
  "grades": [
    "Universitate"
  ],
  "subjects": [
    "polish",
    "math",
    "biology",
    "chemistry",
    "physics",
    "computing",
    "foreign",
    "art",
    "oral"
  ],
  "source": "https://www.gov.pl/web/nauka",
  "advisory": true,
  "universityAdmission": true,
  "requiresInstitution": false,
  "requiresProgramme": false,
  "notice": "Condițiile diferă după instituție și program; rezultatele Matura pot fi folosite, iar pentru unele domenii există probe specifice."
},
{
  "country": "PT",
  "id": "university",
  "ro": "Acces la învățământ superior – concurs național",
  "en": "Higher education access – Portugal",
  "grades": [
    "Universitate"
  ],
  "subjects": [
    "portuguese",
    "math",
    "biology",
    "chemistry",
    "physics",
    "foreign",
    "art",
    "oral"
  ],
  "source": "https://www.dges.gov.pt/pt/pagina/acesso-ao-ensino-superior",
  "advisory": true,
  "universityAdmission": true,
  "requiresInstitution": false,
  "requiresProgramme": false,
  "notice": "Condițiile includ probe de ingresso și criterii specifice; verifică instituția, cursul, anul și ruta de candidatură."
},
{
  "country": "DE",
  "id": "university",
  "ro": "Acces la universitate – Hochschulzugang",
  "en": "University entrance – Germany",
  "grades": [
    "Universitate"
  ],
  "subjects": [
    "german",
    "math",
    "biology",
    "chemistry",
    "physics",
    "computing",
    "foreign",
    "art",
    "oral"
  ],
  "source": "https://www.hochschulstart.de/",
  "advisory": true,
  "universityAdmission": true,
  "requiresInstitution": false,
  "requiresProgramme": false,
  "notice": "Accesul depinde de calificarea de intrare, Land, instituție și program; unele domenii au proceduri selective, nu un examen unic național."
},
{
  "country": "ES",
  "id": "university",
  "ro": "Acces / admitere la universitate",
  "en": "University admission – Spain",
  "grades": [
    "Universitate"
  ],
  "subjects": [
    "spanish",
    "math",
    "biology",
    "chemistry",
    "physics",
    "history",
    "foreign",
    "art",
    "oral"
  ],
  "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2024-11858",
  "advisory": true,
  "universityAdmission": true,
  "requiresInstitution": false,
  "requiresProgramme": false,
  "notice": "PAU este relevantă pentru numeroase candidaturi, dar admiterea, ponderile și cerințele depind de comunitatea autonomă și facultate. Verifică oferta locală."
},
{
  "country": "IT",
  "id": "university",
  "ro": "Admitere la universitate – accesso",
  "en": "University admissions – Italy",
  "grades": [
    "Universitate"
  ],
  "subjects": [
    "italian",
    "math",
    "biology",
    "chemistry",
    "physics",
    "computing",
    "foreign",
    "art",
    "oral"
  ],
  "source": "https://www.universitaly.it/",
  "advisory": true,
  "universityAdmission": true,
  "requiresInstitution": false,
  "requiresProgramme": false,
  "notice": "Există programe cu acces liber sau limitat și proceduri ori teste diferite. Nu presupune un test unic pentru toate facultățile."
},
{
  "country": "NL",
  "id": "university",
  "ro": "Admitere universitară – Studielink",
  "en": "University applications – Netherlands",
  "grades": [
    "Universitate"
  ],
  "subjects": [
    "dutch",
    "english",
    "math",
    "biology",
    "chemistry",
    "physics",
    "computing",
    "art",
    "oral"
  ],
  "source": "https://www.studielink.nl/",
  "advisory": true,
  "universityAdmission": true,
  "requiresInstitution": false,
  "requiresProgramme": false,
  "notice": "Cerințele depind de program și universitate; unele programe numerus fixus au selecție. Studielink este un portal de înscriere, nu o probă unică."
},
{
  "country": "IE",
  "id": "university",
  "ro": "Admitere universitară – CAO",
  "en": "University applications – Ireland",
  "grades": [
    "Universitate"
  ],
  "subjects": [
    "english",
    "math",
    "biology",
    "chemistry",
    "physics",
    "computing",
    "foreign",
    "art",
    "oral"
  ],
  "source": "https://www.cao.ie/",
  "advisory": true,
  "universityAdmission": true,
  "requiresInstitution": false,
  "requiresProgramme": false,
  "notice": "CAO gestionează multe candidaturi; selecția poate depinde de Leaving Certificate, cerințe ale programului și probe suplimentare."
}
];
// Austria has no single national end-of-year exam for every school class. Offer
// grade-matched advisory school-assessment practice from the authored Austrian
// study packs, and a separate AHS Matura path at 12th Schulstufe. This is not an
// official past-paper catalogue; school-specific subject choices still govern.
const AT_EXAM_SUBJECTS=[
 ['math','math'],['literature','german'],['history','history'],['geography','geography'],
 ['computing','computing'],['physics','physics'],['chemistry','chemistry'],['biology','biology'],['astronomy','astronomy']
];
const AT_AHS_CURRICULUM='https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=10008568';
export const EXAM_AT_GRADE_LABELS=Object.freeze(Object.fromEntries(Array.from({length:12},(_,i)=>{
 const grade=String(i+1),n=i+1;
 const label=n<=4?`Volksschule · ${n}. Schulstufe`:n<=8?`Mittelschule/AHS-Unterstufe · ${n-4}. Klasse (${n}. Schulstufe)`:`AHS-Oberstufe · ${n-4}. Klasse (${n}. Schulstufe)`;
 return [grade,label];
})));
function atExamSubjectsForSchoolYear(grade){
 return AT_EXAM_SUBJECTS.filter(([eduSubject])=>EDUCATION_TEACHING_YEARS.AT?.[eduSubject]?.school?.includes(String(grade))).map(([,examSubject])=>examSubject);
}
function atExamSubjectsForUniversityYear(grade){
 return AT_EXAM_SUBJECTS.filter(([eduSubject])=>EDUCATION_AUTHORED_UNI_YEARS[eduSubject]?.AT?.includes(String(grade))).map(([,examSubject])=>examSubject);
}
for(const grade of Object.keys(EXAM_AT_GRADE_LABELS)){
 const subjects=atExamSubjectsForSchoolYear(grade);
 if(!subjects.length)continue;
 EXAM_SPECS.push({
  country:'AT',id:'school-assessment-'+grade,ro:'Schularbeit / Lernzielkontrolle · orientativ',en:'School assessment revision · advisory',
  grades:[grade],subjects,source:AT_AHS_CURRICULUM,advisory:true,
  notice:'Austria nu are un examen național unic de final de an pentru această clasă. Selecția folosește pachetele de studiu austriece disponibile pentru an și materie, ca pregătire orientativă pentru lucrări și evaluări. Școala stabilește conținutul, forma și notarea; acestea nu sunt subiecte oficiale.'
 });
}
const atMaturaSubjects=atExamSubjectsForSchoolYear('12');
EXAM_SPECS.push({
 country:'AT',id:'matura',ro:'AHS-Matura / Reifeprüfung · 8. Klasse (12. Schulstufe)',en:'AHS Matura / Reifeprüfung · grade 8 (school year 12)',
 grades:['12'],subjects:atMaturaSubjects,source:AT_AHS_CURRICULUM,advisory:true,
 notice:'Pregătire orientativă pe materialele austriece disponibile pentru clasa a VIII-a AHS-Oberstufe. Materiile, probele scrise/orale și deciziile școlii depind de tipul școlii și de regulamentul în vigoare. Sursa trimite la programa AHS, nu la o bancă oficială de subiecte și nu confirmă programa Matura 2027. Examenele BHS din Schulstufe 13 nu sunt incluse.'
});
for(const grade of ['uni-ba-1','uni-ba-2','uni-ba-3']){
 const subjects=atExamSubjectsForUniversityYear(grade);
 EXAM_SPECS.push({
  country:'AT',id:'university-course-'+grade.slice(-1),ro:'Universitate · recapitulare pentru examene · anul '+grade.slice(-1),en:'University course exam revision · year '+grade.slice(-1),
  grades:[grade],subjects,source:'https://www.univie.ac.at/',advisory:true,
  notice:'Recapitulare orientativă pe pachetul de studiu aferent domeniului și anului, documentat pentru Universität Wien. Austria nu are o programă universitară națională unică; cerințele depind de universitate, curriculum și descrierea disciplinei din anul respectiv. Material didactic original, nu subiect oficial și nu notare oficială.'
 });
}
// One Bac route: differences are by subject/profile, not a second exam for seral.
// University course revision is not university admission and has no common
// national examination syllabus or official automatic grading.
EXAM_SPECS.push({country:'RO',id:'university-course',ro:'Examene universitare · recapitulare orientativă',en:'University course exams · advisory revision',grades:['uni-ba-1','uni-ba-2','uni-ba-3'],subjects:['romanian','math','physics','chemistry','biology','astronomy','history','geography','computing'],source:'https://www.aracis.ro/standarde-specifice-evaluare-pe-domenii-de-licenta/',advisory:true,notice:'Recapitulare pentru examenele disciplinelor de licență, nu admitere. Nu există o programă națională unică; tematica și evaluarea depind de facultate și de fișa disciplinei. Aplicații originale, acoperire parțială, nu barem oficial.'});
export const EXAM_COUNTRY_CODES=["RO","MD","GB-ENG","GB-SCT","GB-WLS","GB-NIR","FR","PL","PT","DE","ES","IT","NL","IE","AT"];
export const EXAM_SESSION_YEARS=[2026,2027,2028];
export function examByCountry(country){return EXAM_SPECS.filter(e=>e.country===country)}
export function examByGrade(country,grade){return examByCountry(country).filter(e=>e.grades.includes(country==='RO'&&String(grade)==='13 seral'?'12':String(grade)))}
export function examSubjects(exam){return (exam?.subjects||[]).map(id=>EXAM_SUBJECTS.find(s=>s.id===id)).filter(Boolean)}
export function examProfile(country,examId,subjectId){const e=examByCountry(country).find(x=>x.id===examId);return e&&e.subjects.includes(subjectId)?{exam:e,subject:EXAM_SUBJECTS.find(x=>x.id===subjectId)}:null}
export function examSourceStatus(exam,session){return !exam||exam.advisory?'orientative':Number(session)===2027?'framework-verified':'session-unverified'}
