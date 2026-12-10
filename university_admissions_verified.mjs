import {RO_BIBLIOGRAPHY_INSTITUTIONS} from './exam_bibliography_data.mjs';
// Institution-specific undergraduate admission reference records. Do not infer requirements for other years.
// An entry with verified-historical documents PAST requirements; never claim they govern a future sitting.
export const UNIVERSITY_PROGRAM_OPTIONS=[
  {
    "id": "medicine-general",
    "domain": "medicine",
    "ro": "Medicină (program de licență)",
    "en": "Medicine (undergraduate)"
  },
  {
    "id": "medicine-graduate",
    "domain": "medicine",
    "ro": "Medicină – intrare pentru absolvenți",
    "en": "Graduate-entry medicine"
  },
  {
    "id": "dentistry",
    "domain": "dentistry",
    "ro": "Medicină dentară",
    "en": "Dentistry"
  },
  {
    "id": "pharmacy",
    "domain": "pharmacy",
    "ro": "Farmacie",
    "en": "Pharmacy"
  },
  {
    "id": "nursing",
    "domain": "health",
    "ro": "Asistență medicală generală",
    "en": "Nursing"
  },
  {
    "id": "radiology",
    "domain": "health",
    "ro": "Radiologie și imagistică",
    "en": "Radiography and imaging"
  },
  {
    "id": "nutrition",
    "domain": "health",
    "ro": "Nutriție și dietetică",
    "en": "Nutrition and dietetics"
  },
  {
    "id": "bioengineering",
    "domain": "engineering",
    "ro": "Bioinginerie",
    "en": "Bioengineering"
  },
  {
    "id": "engineering",
    "domain": "engineering",
    "ro": "Inginerie (specializare de ales la instituție)",
    "en": "Engineering (specialism chosen at institution)"
  },
  {
    "id": "computer-science",
    "domain": "computer-science",
    "ro": "Informatică",
    "en": "Computer science"
  },
  {
    "id": "software-engineering",
    "domain": "computer-science",
    "ro": "Inginerie software",
    "en": "Software engineering"
  },
  {
    "id": "law",
    "domain": "law",
    "ro": "Drept",
    "en": "Law"
  },
  {
    "id": "economics",
    "domain": "economics",
    "ro": "Economie",
    "en": "Economics"
  },
  {
    "id": "business",
    "domain": "economics",
    "ro": "Administrarea afacerilor",
    "en": "Business administration"
  },
  {
    "id": "psychology",
    "domain": "psychology",
    "ro": "Psihologie",
    "en": "Psychology"
  },
  {
    "id": "social",
    "domain": "psychology",
    "ro": "Științe sociale",
    "en": "Social sciences"
  },
  {
    "id": "architecture",
    "domain": "architecture",
    "ro": "Arhitectură",
    "en": "Architecture"
  },
  {
    "id": "design",
    "domain": "architecture",
    "ro": "Design",
    "en": "Design"
  },
  {
    "id": "arts",
    "domain": "arts",
    "ro": "Arte vizuale",
    "en": "Visual arts"
  },
  {
    "id": "music",
    "domain": "arts",
    "ro": "Muzică",
    "en": "Music"
  },
  {
    "id": "literature",
    "domain": "humanities",
    "ro": "Litere",
    "en": "Literature and languages"
  },
  {
    "id": "history",
    "domain": "humanities",
    "ro": "Istorie",
    "en": "History"
  }
];
export const UNIVERSITY_ADMISSION_ENTRIES=[
 ...RO_BIBLIOGRAPHY_INSTITUTIONS.filter(r=>r.id!=='umf-iasi-medicina').map(r=>({country:'RO',program:r.program,name:r.name,year:r.year,mode:'Surse de admitere și aprofundare identificate; nu confirmare a probelor pentru sesiunea aleasă.',required:[],optional:[],subjectIds:r.subjectIds,source:r.source,status:'directory',bibliographyId:r.id,
  ...(r.id==='ub-litere'?{
   year:2026,status:'verified-historical',admissionType:'dossier',
   mode:'Ghidul UB Litere 2026, art. 15 și anexa 1: concurs de dosare pentru toate programele. Media = (media BAC + nota probei scrise la română)/2, cu două zecimale, fără rotunjire. Departajare: nota la română, apoi nota probei opționale BAC. Nu există probă separată de literatură sau bibliografie de romane pentru admitere în acest ghid. Sesiunea 2027 necesită propriul ghid.',
   required:['Diplomă BAC și dosarul prevăzut în ghid'],studyPurpose:'Pregătirea de română de mai jos susține rezultatul BAC și aprofundarea, NU un examen scris separat la UB Litere.',
   source:'https://drive.google.com/file/d/1-Y5UZquUNpXtwjxw-kVk7Mdr29vP2AYl/view'
  }:r.id.startsWith('ase-')?{
   year:2027,status:'reference-current',admissionType:'essay-dossier',
   mode:'Material informativ oficial ASE pentru admiterea 2027: eseu motivațional admis/respins în limba programului; media 70% media BAC + 30% media anilor de liceu. '+(r.id==='ase-afaceri'?'FABIZ engleză: test online de competență lingvistică, cu excepțiile prevăzute pentru certificate/liceu în limbă străină. ':'Economie și Comunicare Economică în Afaceri: program în română. ')+'Nu sunt programele CSIE sau Drept: nu atribui acestora proba de Matematică ori Economie a altor facultăți. A se confrunta cu regulamentul Senatului după publicare.',
   required:['Eseu motivațional admis/respins','Dosar și medie ponderată'],
   optional:r.id==='ase-afaceri'?[['Test lingvistic în engleză','Exceptare conform regulamentului și documentelor admise']]:[],
   studyPurpose:'Disciplinele de mai jos sunt aprofundare și, la FABIZ engleză, pregătire lingvistică. Nu reprezintă probe scrise de Economie sau Matematică pentru aceste programe.',
   source:'https://ase.ro/app/uploads/2026/10/detalii-modalitate-de-concurs-admitere-2027.pdf'
  }:r.id==='ub-drept'?{year:2026,status:'verified-historical',mode:'Admitere IF în limba română: tematici și bibliografii 2026 distincte pentru Limba română, Economie și Gândire critică; nu curriculum al unui curs de drept.',required:['Limba română','Economie','Gândire critică']}:r.id==='ubb-informatica'?{status:'reference-current',mode:'Consultații 2027, culegeri oficiale 2026 pentru Informatică sau Matematică și tematică selectivă de Informatică redirecționată spre anexa 2025. Datele nu sunt interschimbabile. Regulamentul sesiunii alese decide proba și opțiunile finale; pregătirea permite explorarea ambelor alternative.'}:{} )})),
  {
    "country": "RO",
    "program": "medicine-general",
    "name": "UMF Grigore T. Popa Iași – Medicină",
    "year": 2026,
    "mode": "Concurs scris – probe obligatorii și alternative",
    "required": [
      "Anatomia și fiziologia omului"
    ],
    "optional": [
      [
        "Chimie organică",
        "Fizică"
      ]
    ],
    "subjectIds": [
      "biology",
      "chemistry",
      "physics"
    ],
    "source": "https://news.umfiasi.ro/metodologia-concursului-de-admitere-pentru-anul-universitar-2026-2027/",
    "status": "verified-historical"
  },
  {
    "country": "RO",
    "program": "dentistry",
    "name": "UMF Grigore T. Popa Iași – Medicină Dentară",
    "year": 2026,
    "mode": "Concurs scris – probe obligatorii și alternative",
    "required": [
      "Anatomia și fiziologia omului"
    ],
    "optional": [
      [
        "Chimie organică",
        "Fizică"
      ]
    ],
    "subjectIds": [
      "biology",
      "chemistry",
      "physics"
    ],
    "source": "https://news.umfiasi.ro/metodologia-concursului-de-admitere-pentru-anul-universitar-2026-2027/",
    "status": "verified-historical"
  },
  {
    "country": "RO",
    "program": "pharmacy",
    "name": "UMF Grigore T. Popa Iași – Farmacie",
    "year": 2026,
    "mode": "Concurs scris – probe obligatorii și alternative",
    "required": [
      "Chimie organică"
    ],
    "optional": [
      [
        "Biologie vegetală",
        "Anatomia și fiziologia omului"
      ]
    ],
    "subjectIds": [
      "chemistry",
      "biology"
    ],
    "source": "https://news.umfiasi.ro/metodologia-concursului-de-admitere-pentru-anul-universitar-2026-2027/",
    "status": "verified-historical"
  },
  {
    "country": "RO",
    "program": "nursing",
    "name": "UMF Grigore T. Popa Iași – Asistență Medicală Generală",
    "year": 2026,
    "mode": "Concurs – alternativă între discipline",
    "required": [],
    "optional": [
      [
        "Anatomia și fiziologia omului",
        "Chimie organică"
      ]
    ],
    "subjectIds": [
      "biology",
      "chemistry"
    ],
    "source": "https://news.umfiasi.ro/metodologia-concursului-de-admitere-pentru-anul-universitar-2026-2027/",
    "status": "verified-historical"
  },
  {
    "country": "RO",
    "program": "radiology",
    "name": "UMF Grigore T. Popa Iași – Radiologie și imagistică",
    "year": 2026,
    "mode": "Concurs – alternativă între discipline",
    "required": [],
    "optional": [
      [
        "Anatomia și fiziologia omului",
        "Chimie organică"
      ]
    ],
    "subjectIds": [
      "biology",
      "chemistry"
    ],
    "source": "https://news.umfiasi.ro/metodologia-concursului-de-admitere-pentru-anul-universitar-2026-2027/",
    "status": "verified-historical"
  },
  {
    "country": "RO",
    "program": "nutrition",
    "name": "UMF Grigore T. Popa Iași – Nutriție și dietetică",
    "year": 2026,
    "mode": "Concurs – alternativă între discipline",
    "required": [],
    "optional": [
      [
        "Anatomia și fiziologia omului",
        "Chimie organică"
      ]
    ],
    "subjectIds": [
      "biology",
      "chemistry"
    ],
    "source": "https://news.umfiasi.ro/metodologia-concursului-de-admitere-pentru-anul-universitar-2026-2027/",
    "status": "verified-historical"
  },
  {
    "country": "RO",
    "program": "bioengineering",
    "name": "UMF Grigore T. Popa Iași – Bioinginerie",
    "year": 2026,
    "mode": "Concurs – alternativă între discipline",
    "required": [],
    "optional": [
      [
        "Matematică",
        "Anatomia și fiziologia omului"
      ]
    ],
    "subjectIds": [
      "math",
      "biology"
    ],
    "source": "https://news.umfiasi.ro/metodologia-concursului-de-admitere-pentru-anul-universitar-2026-2027/",
    "status": "verified-historical"
  },
  {
    "country": "RO",
    "program": "medicine-general",
    "name": "UMF Iuliu Hațieganu Cluj-Napoca – Medicină",
    "year": 2026,
    "mode": "Probă scrisă unică: Biologie și Chimie",
    "required": [
      "Biologie",
      "Chimie"
    ],
    "optional": [],
    "subjectIds": [
      "biology",
      "chemistry"
    ],
    "source": "https://umfcluj.ro/programe-studii/admitere-licenta/admitere-iulie-2026/",
    "status": "verified-historical"
  },
  {
    "country": "RO",
    "program": "dentistry",
    "name": "UMF Iuliu Hațieganu Cluj-Napoca – Medicină dentară",
    "year": 2026,
    "mode": "Probă scrisă unică: Biologie și Chimie",
    "required": [
      "Biologie",
      "Chimie"
    ],
    "optional": [],
    "subjectIds": [
      "biology",
      "chemistry"
    ],
    "source": "https://umfcluj.ro/programe-studii/admitere-licenta/admitere-iulie-2026/",
    "status": "verified-historical"
  },
  {
    "country": "GB-ENG",
    "program": "medicine-general",
    "name": "University of Oxford – Medicine BM BCh (A100)",
    "year": 2027,
    "mode": "A-levels + UCAT + proces de selecție; nu concurs scris de tip românesc",
    "required": [
      "A-level Chemistry",
      "Un A-level din Biology / Physics / Mathematics",
      "UCAT"
    ],
    "optional": [],
    "subjectIds": [
      "chemistry",
      "biology",
      "physics",
      "math"
    ],
    "source": "https://www.medschools.ac.uk/courses/oxford-medicine-a100/",
    "status": "verified-2027"
  },
  {
    "country": "GB-ENG",
    "program": "medicine-general",
    "name": "Imperial College London – Medicine MBBS (A100)",
    "year": 2027,
    "mode": "A-levels + UCAT + selecție universitară; verifică sesiunea",
    "required": [
      "Biology A-level",
      "Chemistry A-level",
      "UCAT"
    ],
    "optional": [],
    "subjectIds": [
      "biology",
      "chemistry"
    ],
    "source": "https://www.imperial.ac.uk/study/courses/undergraduate/medicine/",
    "status": "reference-current"
  },
  {
    "country": "GB-ENG",
    "program": "medicine-general",
    "name": "Anglia – catalog Medical Schools Council (mai multe universități)",
    "year": 2027,
    "mode": "Catalog oficial de cerințe universitare; probele depind de fiecare instituție",
    "required": [],
    "optional": [],
    "subjectIds": [
      "biology",
      "chemistry",
      "physics"
    ],
    "source": "https://www.medschools.ac.uk/for-students/applying-to-medical-school/entry-requirements/",
    "status": "directory"
  }
];
export function universityProgramsForDomain(domain){return UNIVERSITY_PROGRAM_OPTIONS.filter(p=>p.domain===domain)}
export function universityAdmissionsFor(country,program){return UNIVERSITY_ADMISSION_ENTRIES.filter(r=>r.country===country&&r.program===program)}
export function universityEntryIsCurrent(record,year){return record&&record.year===year&&(record.status==='verified-2027'||record.status==='reference-current')}
