// Authoritative builder & registry for decoupled country-year curriculum packs.
// Packs built here are served from ./public/packs/ via /api/curriculum-pack
// (Cloudflare Workers Static Assets) with 0 KB added to the Worker JS bundle.

import { CURRICULUM_PACK_SCHEMA, canonicalPackGrade, curriculumPackKey } from './curriculum_pack_protocol.mjs';
import { EDUCATION_SCHOOL_STAGES, educationCountrySchoolYears } from './education_all_country_subject_matrix.mjs';
import { mathCountryStudyYears, mathCountryGradeAreas } from './math_country_grade_areas.mjs';
import { HUNGARY_MATH_GRADES, hungaryMathOriginalLessons } from './math_hungary_full_track_2026.mjs';
import { hungaryGrade5Lessons } from './math_hungary_grade5_2026.mjs';
import { spainMathOriginalEntries } from './math_spain_lomloe_2026.mjs';
import { italyMathFocalLessons } from './math_italy_framework_2026.mjs';
import { portugalMath2026Lessons } from './math_portugal_2026.mjs';
import { romaniaMathGapLessons } from './math_romania_full_2026.mjs';
import { roMathManualExample, roMathPackTextbooks } from './math_ro_textbook_correlation_2026.mjs';
import { mathSchoolManualExample, mathCorrelatedPackTextbooks } from './math_textbook_correlation_all_2026.mjs';
import { BATCH2_MATH_COUNTRIES, batch2MathLessons } from './math_batch2_md_uk_fr_de_2026.mjs';
import { batch3MathLessons } from './math_batch3_es_it_pt_pl_2026.mjs';
import { BATCH4_MATH_COUNTRIES, batch4MathLessons, batch4PackTextbooks } from './math_batch4_western_isles_2026.mjs';
import { netherlandsVmboMathLessons } from './math_netherlands_vmbo_2027.mjs';
import {NETHERLANDS_MATH_SOURCES_2027,netherlandsMathUpperYears,netherlandsMathUpperLessons,netherlandsMathUpperTextbook} from './math_netherlands_tracks_2027.mjs';
import {netherlandsMathUniversityLessons,netherlandsMathUniversityReference} from './math_netherlands_university_2027.mjs';
import { BATCH5_MATH_COUNTRIES, batch5MathLessons } from './math_batch5_nordic_baltic_2026.mjs';
import { BATCH6_MATH_COUNTRIES, batch6MathLessons } from './math_batch6_central_med_2026.mjs';
import { BATCH7_MATH_COUNTRIES, batch7MathLessons } from './math_batch7_southeast_east_2026.mjs';
import { BATCH8_MATH_COUNTRIES, batch8MathLessons } from './math_batch8_microstates_eurasia_2026.mjs';
import { SCIENCE_DECOUPLED_CURRICULUM_PACKS } from './science_europe_packs_2026.mjs';

function fnv1aHash(str) {
  let hash = 2166136261;
  for (let i = 0; i < str.length; i++) {
    hash = Math.imul(hash ^ str.charCodeAt(i), 16777619);
  }
  return (hash >>> 0).toString(36);
}

function buildCountryStagePacks(
  country,
  stages,
  lessonResolver,
  textbooksForGrade = () => [],
  manualExampleForGrade = (_stage, _rawGrade, profile) => profile.manualExample || null
) {
  const packs = [];
  for (const stage of stages) {
    const baseYears = educationCountrySchoolYears(country, stage).years;
    const years = mathCountryStudyYears({ country, stage, years: baseYears });
    for (const year of years) {
      const rawGrade = String(year.id);
      const packGrade = canonicalPackGrade(rawGrade, stage);
      const profile = mathCountryGradeAreas({ country, stage, grade: rawGrade, years });
      const lessonsByTopic = {};
      let count = 0;
      for (const unit of profile.units) {
        const items = lessonResolver({ stage, grade: rawGrade, topic: unit.id });
        if (items.length) {
          lessonsByTopic[unit.id] = items;
          count += items.length;
        }
      }
      if (count > 0) {
        packs.push({
          schema: CURRICULUM_PACK_SCHEMA,
          schoolYear: '2026/27',
          subject: 'mathematics',
          country,
          stage,
          grade: packGrade,
          displayGrade: rawGrade,
          status: profile.status,
          source: profile.source || null,
          manualExample: stage === 'advanced'
            ? null
            : (manualExampleForGrade(stage, rawGrade, profile) || profile.manualExample || null),
          textbooks: textbooksForGrade(stage, rawGrade, profile),
          lessonsByTopic
        });
      }
    }
  }
  return packs;
}

function netherlandsSloMathLessons(stage,grade,topic){
  if(stage==='beginner'&&!/^G[3-8]$/.test(String(grade)))return [];
  if(stage==='lower'&&!/^V[1-3]$/.test(String(grade)))return [];
  const source=stage==='beginner'?NETHERLANDS_MATH_SOURCES_2027.primary:NETHERLANDS_MATH_SOURCES_2027.lowerSecondary;
  return batch4MathLessons({country:'NL',stage,grade,topic}).map(lesson=>({...lesson,
    source,curriculumSource:source,
    sourceStatus:'SLO-framework-reference-not-year-validated',
    curriculumCompletion:'unverified-advisory',
    curriculumFrame:`Țările de Jos · ${grade}. Material original, general, cu referință la cadrul SLO. Obiectivele SLO nu impun o ordine uniformă a capitolelor pentru fiecare an; lecțiile nu sunt validate independent pe clasă, metodă școlară sau capitol de manual.`
  }));
}

function buildMathCountryPacks() {
  return [
    // 1. Romania (RO) — Primary I–IV, Lycée IX/X/XI/XII, University BSc 1–3
    ...buildCountryStagePacks(
      'RO',
      ['beginner', 'medium', 'advanced'],
      ({ stage, grade, topic }) => romaniaMathGapLessons({ stage, grade, topic }),
      (stage, grade) => roMathPackTextbooks(stage, grade),
      (stage, grade) => roMathManualExample(stage, grade)
    ),

    // 2. Hungary (HU) — Grades 1..13 + BSc 1..3 + MSc 1..2
    ...buildCountryStagePacks(
      'HU',
      EDUCATION_SCHOOL_STAGES,
      ({ grade, topic }) => (grade === '5' ? hungaryGrade5Lessons(topic) : hungaryMathOriginalLessons({ grade, topic })),
      (stage, grade) => mathCorrelatedPackTextbooks('HU', stage, grade),
      (stage, grade) => mathSchoolManualExample('HU', stage, grade)
    ),

    // 3. Spain (ES) — LOMLOE Primaria, ESO, Bachillerato + university (Batch 3).
    // Existing LOMLOE focal lessons lead; Batch 3 concept lessons follow.
    ...buildCountryStagePacks(
      'ES',
      EDUCATION_SCHOOL_STAGES,
      ({ stage, grade, topic }) => [
        ...(stage === 'advanced' ? [] : spainMathOriginalEntries({ grade, topic })),
        ...batch3MathLessons({ country: 'ES', stage, grade, topic })
      ],
      (stage, grade) => mathCorrelatedPackTextbooks('ES', stage, grade),
      (stage, grade) => mathSchoolManualExample('ES', stage, grade)
    ),

    // 4. Italy (IT) — Primaria, Secondaria I & II grado + university (Batch 3)
    ...buildCountryStagePacks(
      'IT',
      EDUCATION_SCHOOL_STAGES,
      ({ stage, grade, topic }) => [
        ...(stage === 'advanced' ? [] : italyMathFocalLessons({ grade, topic })),
        ...batch3MathLessons({ country: 'IT', stage, grade, topic })
      ],
      (stage, grade) => mathCorrelatedPackTextbooks('IT', stage, grade),
      (stage, grade) => mathSchoolManualExample('IT', stage, grade)
    ),

    // 5. Portugal (PT) — native 5.º & 6.º ano; Batch 3 covers 1.º–4.º, 7.º–12.º
    // and university.
    ...buildCountryStagePacks(
      'PT',
      EDUCATION_SCHOOL_STAGES,
      ({ stage, grade, topic }) => (stage === 'lower' && ['5', '6'].includes(String(grade))
        ? portugalMath2026Lessons({ grade, topic })
        : batch3MathLessons({ country: 'PT', stage, grade, topic })),
      (stage, grade) => mathCorrelatedPackTextbooks('PT', stage, grade),
      (stage, grade) => mathSchoolManualExample('PT', stage, grade)
    ),

    // Batch 3: Poland (PL) — klasy I–III, V–VIII, liceum 1–4, university.
    // Native klasa IV keeps its dedicated inline course (no pack).
    ...buildCountryStagePacks(
      'PL',
      EDUCATION_SCHOOL_STAGES,
      ({ stage, grade, topic }) => batch3MathLessons({ country: 'PL', stage, grade, topic }),
      (stage, grade) => mathCorrelatedPackTextbooks('PL', stage, grade),
      (stage, grade) => mathSchoolManualExample('PL', stage, grade)
    ),

    // 6–9. Batch 2: Moldova (MD), England (GB-ENG), France (FR), Germany (DE)
    // Grade 1 → university. Native England Y3/Y4/Y6/Y10 and France 5e packs are
    // intentionally absent (those years keep their dedicated inline courses);
    // England Y11 contributes only the trigonometry branch.
    ...BATCH2_MATH_COUNTRIES.flatMap(country => buildCountryStagePacks(
      country,
      EDUCATION_SCHOOL_STAGES,
      ({ stage, grade, topic }) => batch2MathLessons({ country, stage, grade, topic }),
      (stage, grade) => mathCorrelatedPackTextbooks(country, stage, grade),
      (stage, grade) => mathSchoolManualExample(country, stage, grade)
    )),

    // Batch 4: AT, CH, BE, NL, LU, IE, GB-SCT, GB-WLS, GB-NIR — Grade 1 → university.
    // NL groep 1–2 and IE Junior/Senior Infants keep their native early-years lessons.
    ...BATCH4_MATH_COUNTRIES.flatMap(country => buildCountryStagePacks(
      country,
      EDUCATION_SCHOOL_STAGES,
      ({ stage, grade, topic }) => country === 'NL' && (stage === 'beginner'||stage==='lower')
        ? netherlandsSloMathLessons(stage,grade,topic)
        : country === 'NL' && stage === 'advanced'
        ? netherlandsMathUniversityLessons(grade,topic)
        : country === 'NL' && stage === 'medium' && netherlandsMathUpperYears().some(x=>x.id===grade)
        ? netherlandsMathUpperLessons(grade,topic)
        : country === 'NL' && stage === 'medium' && grade === 'VMBO4'
          ? netherlandsVmboMathLessons(topic)
          : batch4MathLessons({ country, stage, grade, topic }),
      (stage, grade) => country === 'NL' && stage === 'advanced'
        ? (netherlandsMathUniversityReference(grade)?[netherlandsMathUniversityReference(grade)]:[])
        : country === 'NL' && stage === 'medium' && netherlandsMathUpperYears().some(x=>x.id===grade)
        ? [netherlandsMathUpperTextbook(grade)]
        : country === 'NL' && stage === 'medium' && grade === 'VMBO4'
          ? batch4PackTextbooks(country, stage, grade)
          : mathCorrelatedPackTextbooks(country, stage, grade),
      (stage, grade) => country === 'NL' && stage === 'advanced'
        ? netherlandsMathUniversityReference(grade)?.url||null
        : country === 'NL' && stage === 'medium' && netherlandsMathUpperYears().some(x=>x.id===grade)
        ? netherlandsMathUpperTextbook(grade)?.url||null
        : country === 'NL' && stage === 'medium' && grade === 'VMBO4'
          ? null
          : mathSchoolManualExample(country, stage, grade)
    )),

    // Batch 5: DK, FI, IS, NO, SE, EE, LV, LT — Grade 1 → university.
    ...BATCH5_MATH_COUNTRIES.flatMap(country => buildCountryStagePacks(
      country,
      EDUCATION_SCHOOL_STAGES,
      ({ stage, grade, topic }) => batch5MathLessons({ country, stage, grade, topic }),
      (stage, grade) => mathCorrelatedPackTextbooks(country, stage, grade),
      (stage, grade) => mathSchoolManualExample(country, stage, grade)
    )),

    // Batch 6: CZ, SK, SI, HR, BG, GR, CY, MT — Grade 1 → university.
    ...BATCH6_MATH_COUNTRIES.flatMap(country => buildCountryStagePacks(
      country,
      EDUCATION_SCHOOL_STAGES,
      ({ stage, grade, topic }) => batch6MathLessons({ country, stage, grade, topic }),
      (stage, grade) => mathCorrelatedPackTextbooks(country, stage, grade),
      (stage, grade) => mathSchoolManualExample(country, stage, grade)
    )),

    // Batch 7: BA, ME, MK, RS, AL, XK, UA, BY — Grade 1 → university.
    ...BATCH7_MATH_COUNTRIES.flatMap(country => buildCountryStagePacks(
      country,
      EDUCATION_SCHOOL_STAGES,
      ({ stage, grade, topic }) => batch7MathLessons({ country, stage, grade, topic }),
      (stage, grade) => mathCorrelatedPackTextbooks(country, stage, grade),
      (stage, grade) => mathSchoolManualExample(country, stage, grade)
    )),

    // Batch 8: TR, RU, AD, LI, MC, SM, VA — completing 50 / 50 European systems.
    // VA preserves external-curriculum on school stages (no invented K-12 Vatican syllabus)
    // and emits decoupled university packs on advanced (univ-1..univ-4).
    ...BATCH8_MATH_COUNTRIES.flatMap(country => buildCountryStagePacks(
      country,
      country === 'VA' ? ['advanced'] : EDUCATION_SCHOOL_STAGES,
      ({ stage, grade, topic }) => batch8MathLessons({ country, stage, grade, topic }),
      (stage, grade) => mathCorrelatedPackTextbooks(country, stage, grade),
      (stage, grade) => mathSchoolManualExample(country, stage, grade)
    ))
  ];
}

export const MATH_DECOUPLED_CURRICULUM_PACKS = Object.freeze(buildMathCountryPacks());
export { SCIENCE_DECOUPLED_CURRICULUM_PACKS };

export const ALL_DECOUPLED_CURRICULUM_PACKS = Object.freeze([
  ...MATH_DECOUPLED_CURRICULUM_PACKS,
  ...SCIENCE_DECOUPLED_CURRICULUM_PACKS
]);

export const CURRICULUM_REMOTE_PACK_KEYS = Object.freeze(
  ALL_DECOUPLED_CURRICULUM_PACKS.map(p => curriculumPackKey(p.subject, p.country, p.grade))
);

export const CURRICULUM_PACK_BUNDLE_VERSION = fnv1aHash(
  JSON.stringify(ALL_DECOUPLED_CURRICULUM_PACKS)
);

export const HUNGARY_CLIENT_GRADE_META = Object.freeze(
  Object.fromEntries(
    Object.entries(HUNGARY_MATH_GRADES).map(([grade, entry]) => [
      grade,
      { stage: entry.stage, phase: entry.phase }
    ])
  )
);
