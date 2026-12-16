// Netherlands education-stage labels and evidence boundaries.
// School structure is based on the Dutch Ministry's Eurydice entry; curriculum
// goals are maintained by SLO and do not prescribe an annual classroom order.
export const NETHERLANDS_EDUCATION_SOURCES = Object.freeze({
  structure: 'https://eurydice.eacea.ec.europa.eu/eurypedia/netherlands/organisation-education-system-and-its-structure',
  nationalGoals: 'https://www.slo.nl/kerndoelen/',
  dutchLanguageGoals: 'https://www.slo.nl/thema/meer/actualisatie-kerndoelen-examenprogramma/actualisatie-kerndoelen/nederlands/',
  dutchPrimaryGoals: 'https://www.slo.nl/thema/meer/actualisatie-kerndoelen-examenprogramma/actualisatie-kerndoelen/nederlands/@25212/kerndoelen-primair-onderwijs/',
  dutchLowerSecondaryGoals: 'https://www.slo.nl/thema/meer/actualisatie-kerndoelen-examenprogramma/actualisatie-kerndoelen/nederlands/@25214/kerndoelen-voortgezet-onderwijs/',
  dutchExamPrograms: 'https://www.slo.nl/thema/meer/actualisatie-kerndoelen-examenprogramma/actualisatie-examenprogramma/examenprogramma-nederlands/',
  dutchExamblad2027: 'https://www.examenblad.nl/2027/vakken/talen/nederlands',
  mathematicsGoals: 'https://www.slo.nl/thema/meer/actualisatie-kerndoelen-examenprogramma/actualisatie-kerndoelen/rekenen-wiskunde/@25212/kerndoelen-primair-onderwijs/',
  mathematicsLowerSecondary: 'https://www.slo.nl/thema/meer/actualisatie-kerndoelen-examenprogramma/actualisatie-kerndoelen/rekenen-wiskunde/@25214/kerndoelen-voortgezet-onderwijs/',
  secondaryExams: 'https://www.examenblad.nl/'
});

const year = (id, ro, en, native) => Object.freeze({
  id, ro, en, native, nativeLang: 'nl', curriculumVerified: false,
  nationalYearVerified: true
});

// These are study-stage choices, not a claim that each grade has a fixed
// nationwide lesson sequence. Groep 1–2 are early-years classes at primary
// schools; compulsory education and ISCED 1 begin later.
export const NETHERLANDS_SCHOOL_YEARS = Object.freeze({
  beginner: Object.freeze(Array.from({ length: 8 }, (_, i) => {
    const n = i + 1;
    const early = n <= 2;
    return year(
      'G' + n,
      `Groep ${n}${early ? ' · primii ani școlari' : ' · primar'}`,
      `Group ${n}${early ? ' · early years' : ' · primary'}`,
      `Groep ${n}`
    );
  })),
  lower: Object.freeze(Array.from({ length: 3 }, (_, i) => {
    const n = i + 1;
    return year('V' + n, `VO · onderbouw · jaar ${n}`, `VO · lower secondary · year ${n}`, `VO · onderbouw · jaar ${n}`);
  })),
  medium: Object.freeze([
    year('V4', 'VMBO 4 / HAVO 4 / VWO 4', 'VMBO 4 / HAVO 4 / VWO 4', 'VMBO 4 / HAVO 4 / VWO 4'),
    year('V5', 'HAVO 5 / VWO 5', 'HAVO 5 / VWO 5', 'HAVO 5 / VWO 5'),
    year('V6', 'VWO 6', 'VWO 6', 'VWO 6')
  ]),
  // One broad higher-education sequence keeps existing pack IDs stable. HBO
  // and WO are distinct sectors; this is an orientation ladder, not a degree
  // plan. Typical bachelor duration differs (HBO 4 years, WO 3 years), and
  // master programmes vary by discipline and institution.
  advanced: Object.freeze(Array.from({ length: 4 }, (_, i) => {
    const n = i + 1;
    return year(String(n), `HBO/WO · studiefase ${n} (oriëntatief)`, `HBO/WO · advisory study phase ${n}`, `Hoger onderwijs · fase ${n}`);
  }))
});

export const NETHERLANDS_STRUCTURE_NOTE_RO =
  'Țările de Jos: Groep 1–8; apoi trasee distincte VMBO (4 ani), HAVO (5) și VWO (6). Pentru Matematică, nivelurile superioare au selecții separate VMBO4-BB/KB/GLTL, HAVO4–5 Wiskunde A/B/D și VWO4–6 Wiskunde A/B/C/D; sylabiile centrale 2027 și cuprinsurile Getal & Ruimte 13e sunt legate la anul și filieră. Wiskunde D este examen școlar, iar repartizarea anuală efectivă poate varia pe școală. Pentru Groep 1–8 și onderbouw folosim kerndoelen SLO, nu un manual național unic. La nivel universitar, pachetul de Matematică leagă anii 1–3 de bachelor-ul WO Wiskunde UU; faza 4 este consultativă, fără a pretinde că e anul 4 de bachelor. Aceasta nu este o rută HBO.';
export const NETHERLANDS_STRUCTURE_NOTE_EN =
  'The Netherlands: Groep 1–8, followed by distinct VMBO (4-year), HAVO (5-year) and VWO (6-year) tracks. Mathematics upper-secondary selections are split into VMBO4-BB/KB/GLTL, HAVO4–5 Wiskunde A/B/D and VWO4–6 Wiskunde A/B/C/D; the 2027 central-exam syllabi and Getal & Ruimte 13th-edition contents are linked to the selected year and course. Wiskunde D is school-exam-only, and actual yearly pacing varies by school. For primary and lower secondary we use SLO core goals, not a single national textbook. The university mathematics route links WO bachelor years 1–3 to UU; phase 4 is advisory, is not a fourth bachelor year, and is not an HBO route.';
