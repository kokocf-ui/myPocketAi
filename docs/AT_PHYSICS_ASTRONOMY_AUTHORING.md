# Austria: Physics + university-only Astronomy

## Scope and current state (10 December 2026)

User instruction: Physics only in school years established by a real textbook;
never fill missing years with invented lessons. Astronomy school years are hidden
for **every country**; the university route remains. This is an app policy, not
a claim that astronomy topics do not occur in national school physics curricula.
Physics and Astronomy are one implementation batch, with distinct university
programmes. APK after the completed batch, before Chemistry.

Status 11 December 2026: **7 Austrian school Physics packs / 195 lessons** plus
the first Austrian university packs, each lesson with five application exercises,
five review questions and five answers:

| Subject | Packs | Study years | Lessons | Curriculum |
|---|---:|---|---:|---|
| Physics (school) | 7 | Schulstufe 6–12 | 195 | Approved textbooks (table below) |
| Physics (university) | 3 | Universität Wien, Bachelor 1–3 | 36 | 033 676, Version 2026 |
| Astronomy (university only) | 3 | Universität Wien, Bachelor 1–3 | 27 | 033 661, Version 2023 |

No Austrian primary Physics pack and no school year 5 or 13 is claimed. The
university packs are **supplementary authored exercises**, not lecture notes and
not official module exams; the independent subject review is still pending
(`status: partial-original-material-independent-review-pending`). The university
year split follows the curriculum's module order where the recommended semester
table was readable; for Physics 2026 that table (pages 31–34) was not retrievable,
so the grouping is declared in each pack's `sourceTitle` as a didactic grouping,
not as an official semester allocation.

| Schulstufe | Pack lessons | Textbook reference | Verified evidence |
|---|---:|---|---|
| 6 | 24 | Physik verstehen 2, öbv, ISBN 9783209123190, SBN 215261 | Publisher approves MS/AHS-Unterstufe 2. Klasse; workbook ISBN 9783209123237, SBN 215262, approval 10 October 2023, LP2023. |
| 7 | 30 | Physik verstehen 3, ISBN 9783209123206, SBN 220382 | MS/AHS-Unterstufe 3. Klasse; approval 23 August 2024, LP2023. Workbook ISBN 9783209123244. |
| 8 | 25 | Physik verstehen 4, ISBN 9783209123213, SBN 225329 | MS/AHS-Unterstufe 4. Klasse; approval 17 February 2026, GZ 2024-0.741.940, LP2023. Workbook ISBN 9783209123251. |
| 9 | 31 | Sexl Physik 5 RG, ISBN 9783209133137, SBN 215580 | Approval 18 September 2023, GZ 20220.744.183, LP2018. **RG scope**; not every AHS track begins Physics in this year. |
| 10 | 31 | Sexl Physik 6 RG, ISBN 9783209086419, SBN 180218 | Older approved edition; imprint BMBF-5.018/0114-B/8/2015; explicitly RG topic sequence, not the G sequence. |
| 11 | 30 | Sexl Physik 7, ISBN 9783209086433, SBN 185728 | Older approved LP2017 edition; approval 21 February 2018, BMB-5.018/0037-IT/3/2017. |
| 12 | 24 | Sexl Physik 8, ISBN 9783209086440, SBN 190807 | Older approved LP2018 edition; approval 7 June 2019, BMBWF-5.018/0030-IT/3/2018. |

RG is shown on the Austrian year 9/10 selector tiles. Newer Sexl editions exist;
we do not claim their exact page sequence or that the cited older editions are
the newest. The reference is an identified approved textbook, not a certification
that these supplementary packs replace every page or every school profile.

## Provenance and limits

`au/build_at_physics_sources.py` records every source lesson by grade and index
in the repository-owned German Physics bank. Selection, regrouping and metadata
are Austrian; Hessen grade allocation is NOT reused. The source bank's original
explanations are supplemented by **25 newly authored records** in
`au/at_physics_extensions.py` (methods, measurement, acoustics, optics, heat,
weather, climate, communication and thermodynamics). The same suitable
supplementary record can be reused in two different years; these are not 195
claims of independently new textbook passages. Upper-year packs include some
introductory university-bank explanations where the *topic* matches the cited
textbook; they are supplementary summaries, not university credit-bearing work.

No publisher prose, examples or exercise answers were copied. Chapter-level
subject labels guide original teaching material. Each pack states partial
original material and independent review pending. Automated tests check loading,
source identities, boundaries, question/answer shape and selected arithmetic;
they do not certify exhaustive curriculum alignment, age-level suitability or
independent academic review.

## Publisher evidence retrieved

- https://www.oebv.at/produkte/physik-verstehen-2-schulbuch-mit-e-book
- https://www.oebv.at/produkte/physik-verstehen-3-schulbuch-mit-e-book
- https://www.oebv.at/pricelist/2026-09-14/6552_physik_verstehen_produkt_und_preisblatt.pdf
- https://www.oebv.at/flippingbook/9783209123237/ — indexed companion contents: methods, sound, light, lenses, colours.
- https://www.oebv.at/flippingbook/9783209123244/ — indexed companion contents: motion/forces, electricity/magnetism, energy, motor, induction, transformer, generators.
- https://www.oebv.at/flippingbook/9783209123251/ — indexed companion contents: EM radiation, heat, weather/climate, radioactivity.
- https://www.oebv.at/flippingbook/9783209123213/II/ — grade-8 approval.
- https://www.oebv.at/flippingbook/9783209133137/ — grade-9 approval and contents.
- https://www.oebv.at/flippingbook/9783209133137/3/ — grade-9 full contents including thermodynamics.
- https://www.oebv.at/flippingbook/9783209086419/3/ and /II/ — grade-10 contents and imprint.
- https://www.oebv.at/flippingbook/9783209086433/3/ and /II/ — grade-11 contents and approval.
- https://www.oebv.at/flippingbook/9783209086440/3/ and /II/ — grade-12 contents and approval.

Some interactive flipbook fetches return only cover shells. The indexed publisher
text supplied contents/approval evidence. Old `basic-html/page4.html` and page5
paths failed; do not repeat blindly or treat missing preview text as no textbook.
Big Bang was researched as an alternative, but **not used** as the pack reference.

## University research — next implementation work

### Physics: Universität Wien, 033 676

- https://studieren.univie.ac.at/studium-finden/bachelor-und-diplomstudien/physik-bachelorstudium
- https://senat.univie.ac.at/fileadmin/user_upload/senat/Curricularkommission/Bachelorstudien/BA_Physik_Version2026.pdf
- https://ssc-physik.univie.ac.at/studieren/bsc-physik-version-2018-auslaufend/bachelor-neu-2026/

Version 2026, Stand Juni 2026; Mitteilungsblatt 7 April 2026 Nr149; effective
1 October 2026, 6 semesters / 180 ECTS. StEOP18, Math36, Experimental24, Lab15,
Theoretical39, Programming/Numerik12, Extension15, elective subject areas7,
elective lab6, bachelor project8 ECTS. Modules include EP1 mechanics/thermo,
EP2 optics/electromagnetism/relativity, EP3 quantum/atom/nuclear, EP4 condensed
matter; TP1 classical mechanics, TP2 electrodynamics, TP3 quantum1, TP4
thermodynamics/statistical mechanics, TP5 quantum2. Maths includes LA, ANA1–3,
probability/statistics; PROG and Scientific Computing & Data Science.

PDF chunk0 gives overview; chunk3 gives ANA2/3 and statistics plus EP2 start.
**Parser stops at page30 of34; the recommended semester appendix is beyond that
limit.** Obtain semester schedule through the SSC/current course list or another
accessible official representation; do not invent Austrian year allocation from
German university packs.

Authored (`au/at_physics_uni_{1,2,3}.py` → `public/education/physics/authored/AT/de-uni-ba-{1,2,3}.json`):

| Studienjahr | Pack lessons | Grouped chapters (own didactic grouping) |
|---|---:|---|
| 1. (Sem. 1–2) | 13 | StEOP und Messen; EP1 Mechanik; EP1 Wärmelehre; Mathematik für Physiker (LA/ANA1–2); Scientific Computing (PROG, Numerik) |
| 2. (Sem. 3–4) | 12 | EP2 Optik; EP2 Elektromagnetismus; EP2 Relativitätstheorie; TP1 Lagrange/Hamilton; TP2 Elektrodynamik; Analysis 3 und Praktikum |
| 3. (Sem. 5–6) | 11 | EP3 Quanten/Atom/Kern; EP4 Kondensierte Materie; TP3/TP5 Quantenmechanik; TP4 Thermodynamik/Statistik; Bachelorprojekt und wissenschaftliche Praxis |

The German Frankfurt Bachelor layout was **not** used as a template for the
semester split. Where the curriculum does not state a semester (e.g. Bachelor
project placement), the grouping is declared as didactic in the pack metadata.

### Astronomy: Universität Wien, 033 661

- https://studieren.univie.ac.at/studium-finden/bachelor-und-diplomstudien/astronomie-bachelorstudium
- https://senat.univie.ac.at/fileadmin/user_upload/senat/Curricularkommission/Bachelorstudien/BA_Astronomie_Version2023.pdf

Version2023, Stand Juni2023, Mitteilungsblatt 4May2023 Nr107; 6 semesters180ECTS.
Full recommended path obtained from PDF **chunk6**, pages18–19:

| Semester | Modules (official recommendation; not an authored app pack yet) |
|---|---|
| 1 | Grundlagen der Astronomie2; physical calculus7; experimental mechanics/thermo8; linear algebra7; Analysis1 8 (32ECTS) |
| 2 | Programming for astrophysicists6; theoretical mechanics9; experimental optics/EM/relativity8; Analysis2 8 (31ECTS) |
| 3 | ISM/star formation4; stars/planetary systems4; statistics/data6; instruments6; Analysis3 8; scientific writing/presentation4 (32ECTS) |
| 4 | astronomy practical4; galactic structure4; extragalactic astronomy4; gravitational dynamics/thermo6; quantum/atom/nuclear8; science/inequality3 (29ECTS) |
| 5 | observatory practical4; cosmology4; hydrodynamics/plasma6; numerical methods6; science/society2; specialisation or EC7 (29ECTS) |
| 6 | observatory practical4; radiative processes/quantum6; bachelor seminar9; specialisation or EC8 (27ECTS) |

The observatory practical spans semesters5/6. Do not turn optional specialisation
or EC into compulsory astronomy modules.

Authored (`au/at_astronomy_uni_{1,2,3}.py` → `public/education/astronomy/authored/AT/de-uni-ba-{1,2,3}.json`,
9 lessons each = 27):

| Studienjahr | Lessons | Chapters (from the recommended plan above) |
|---|---:|---|
| 1. (Sem. 1–2) | 9 | Himmelskugel/Koordinaten; Strahlung und Spektroskopie; Teleskope und Detektoren; Lineare Algebra; Analysis 1; Programmieren; Theoretische Mechanik; Optik/Elektromagnetismus; Kalibrierung und Fehlerbudget |
| 2. (Sem. 3–4) | 9 | Interstellares Medium und Sternentstehung; Sterne und Entwicklung; Planetensysteme/Exoplaneten; Statistik und Datenanalyse; Geräte inkl. Radiointerferometrie; Astronomisches Praktikum; Galaktische Struktur; Gravitationsdynamik; Analysis 3 |
| 3. (Sem. 5–6) | 9 | Kosmologie; Hintergrundstrahlung und Strukturbildung; Hydrodynamik/Plasma; Numerische Methoden; Strahlungsprozesse; Extragalaktik; Observatoriumspraktikum; Wissenschaft und Gesellschaft; Bachelorseminar |

Wiring delivered with the packs: `astronomy` is now in the subject allowlists of
`literature_authored_pack_loader.mjs`, `science_national_packs.mjs` and
`scripts/build_literature_national_packs.mjs`; `education_teaching_years.mjs`
reads the astronomy catalogue, so `EDUCATION_AUTHORED_UNI_YEARS.astronomy.AT` is
`uni-ba-1..3`; `index.js` shows those study years through
`scienceNationalUniYears`/`scienceUniAuthoredYear`. Astronomy keeps **no school
years** anywhere (`educationSubjectYearVisible` stays false for grades 1–13), and
Austrian school Astronomy bands stay explicitly advisory. University years are
module-based, so the pack builder now applies an 8–20 lesson range to
`stage: 'advanced'` packs (`UNIVERSITY_PACK_MIN_LESSONS`) instead of padding
school-sized 24–40 sequences.

Vienna Physics 2026 is a separately documented programme. Neither Austrian
selector offers a fictitious four-year version of the chosen Vienna degree.
This remains supplementary material: no complete course coverage, no official
exam and no academic accreditation is claimed.

## Reproduce and test this phase

```sh
python3 scripts/national_pack_authoring/au/build_at_physics_sources.py --check
python3 -m unittest discover -s scripts/national_pack_authoring/tests -p 'test_at_physics*.py'
node scripts/build_literature_national_packs.mjs --subject=physics
node scripts/build_literature_national_packs.mjs --subject=astronomy
node tests_austria_physics.mjs
node tests_austria_university_packs.mjs
node tests_astronomy_university_only.mjs
node tests_austria_university_routes.mjs
node tests_science_national_packs.mjs
node tests_education_teaching_years.mjs
node tests_austria_education.mjs
node tests_frontend_boot_syntax.mjs
```

To regenerate: omit `--check`, then run the pack builder with `--write`.
The earlier 10-lesson authoring-only draft has been replaced by the mapped
school packs; it was not padded or published as a completed year.
