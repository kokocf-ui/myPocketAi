# Austria mathematics — school 1–12 and Universität Wien Bachelor 1–3

## Delivered scope

15 authored packs, **436 lessons**, 2,180 exercises and 2,180 quiz questions with aligned answers. Each lesson has theory, an independent example, a worked explanation and a step sequence ending in a common-mistake warning. Packs use the existing national mathematics catalog, loader and shared reader. The selector exposes Austrian school years 1–12 (not BHS year 13) and precisely three university years.

| Schulstufe / study year | Lessons |
| --- | ---: |
| 1 | 24 |
| 2 | 24 |
| 3 | 24 |
| 4 | 24 |
| 5 | 29 |
| 6 | 28 |
| 7 | 28 |
| 8 | 32 |
| 9 | 34 |
| 10 | 34 |
| 11 | 35 |
| 12 | 30 |
| Bachelor 1 | 30 |
| Bachelor 2 | 33 |
| Bachelor 3 | 27 |

“Delivered” means the supplemental app packs and integration are implemented. It does **not** certify exhaustive curriculum coverage, official approval of these packs, or completion of independent academic/pedagogical review. All packs retain `partial-original-material-independent-review-pending`. University coverage here means the three-year bachelor, not a master's or doctorate.

## Sources and limitations

- School 1–4: official Volksschule curriculum, RIS Gesetzesnummer 10009275, BGBl. II Nr. 1/2023. VERITAS *Alles klar!* 1–4 provides series orientation (Teil A/B). A complete chapter-by-chapter contents match was **not verified**. The source metadata explicitly states this limitation. These are curriculum-oriented selections, not a reproduction of those books.
- School 5–8: hpt *Mathe* 1–4, Lehrplan 2023. Thematic selections follow the publisher's chapter order. The volume numbers correspond to Schulstufen 5–8. Official curriculum: RIS 20007850. Contents: https://lp.hpt.at/LP_25265.pdf , https://iv.hpt.at/IV_25270.pdf , https://lp.hpt.at/LP_25332.pdf , https://lp.hpt.at/LP_25337.pdf .
- School 9–12: öbv *Mathematik verstehen* 5–8, AHS-Oberstufe, Lehrplan 2018; thematic selections follow chapter order. Official curriculum: RIS 10008568. The volume numbers correspond to Schulstufen 9–12. ISBNs are in `OS_MATH_BOOKS` in `at_meta.py`. Series: https://www.oebv.at/unsere-reihen/mathematik-verstehen-oberstufe .
- University: Universität Wien, Bachelor Mathematik, programme 033 621, 180 ECTS / six semesters; Curriculum Version 2021, consolidated August 2022, Mitteilungsblatt 10.05.2021 Nr. 123 and amendment 24.06.2022 Nr. 238. Official PDF: https://senat.univie.ac.at/fileadmin/user_upload/senat/Curricularkommission/Bachelorstudien/BA_Mathematik_Vers2021.pdf . Current university programme page links to this curriculum: https://studieren.univie.ac.at/studium-finden/bachelor-und-diplomstudien/mathematik-bachelorstudium .
- No uncaptured schoolbook approval file numbers or dates have been invented. Schoolbooks inform sequence only; no publisher textbook text is reproduced.

### University allocation

The curriculum's recommended sequence puts StEOP, Analysis 1/2, Linear Algebra 1/2, mathematical programming and discrete mathematics in semesters 1–2. Semester 3 has numerical mathematics, algebra and integration/stochastics. Semester 4 recommends three Foundation modules; semester 5 the remaining two Foundation modules and Specialisation; semester 6 Specialisation and the bachelor seminar.

Our year-2 Foundation selection introduces Analysis 3, differential equations/modelling and probability. Year 3 selects complex analysis and topology/functional analysis, with exemplar Specialisation topics and a seminar-writing lesson. These are **didactic selections**, not a claim that every student must take all seven available Foundation modules or that these packs replace the corresponding university courses. Other Austrian universities have different curricula.

## Authorship and reuse

Grades 1–2 were written as separate Austrian drafts. To avoid reauthoring identical mathematical explanations, grades 3–12 and bachelor packs reuse **repository-owned original German supplementary lessons** from `public/education/math/authored/DE/de-*.json`, selected and regrouped for the Austrian sequence. Hessen metadata, grade mapping and labels are not reused. This is not a claim that the Hessen curriculum is the Austrian curriculum.

`au/build_at_math_sources.py` records every selected source lesson by original grade and index. `au/at_math_extensions.py` supplies original additions for equations, integers, triangle areas, linear change, interval notation, R² vectors and lines, inverse functions, monotonicity, geometric series, conics, circle/sphere equations, complex arithmetic, continuity, normal distributions, proportion intervals, difference/differential equations, transition systems, programming and the bachelor seminar.

The generator normalizes Austrian terminology and example labels, preserves question/answer pairing, and qualifies selected theorem questions with missing hypotheses. Materialized `at_math_*.py` files are self-contained inputs to the standard JSON builder. Reuse is transparent and traceable; it is not presented as newly written textbook text.

## Reproduction and verification

From the repository root:

```sh
python3 scripts/national_pack_authoring/au/build_at_math_sources.py --check
python3 -m unittest discover -s scripts/national_pack_authoring/tests -p 'test_at_math*.py'
for f in scripts/national_pack_authoring/au/at_math_[0-9]*.py scripts/national_pack_authoring/au/at_math_uni_*.py; do
  python3 scripts/national_pack_authoring/lint.py "$f"
  python3 scripts/national_pack_authoring/mk.py "$f"
done
node scripts/build_literature_national_packs.mjs --subject=math --write
node tests_austria_math.mjs
node tests_math_national_packs.mjs
node tests_austria_education.mjs
```

Omit `--check` on the first command to rematerialize grades 3–12 and bachelor source files after changing the selection or extensions. Grades 1–2 are not overwritten by that generator.

Checks cover all 15 source files, 24–40 lessons per year, distinct titles/samples/questions, field lengths, five quiz/answer pairs, step warnings, register labels, source disclosure, catalog/selector boundaries, university year mapping and shared-reader loading. An exact-rational arithmetic test additionally verifies over 200 directly stated numeric quiz pairs, including mixed fractions and fraction division. It does not validate every mathematical statement, diagram, proof, statistical assumption or age-level choice. Independent review remains outstanding.

The signed APK workflow runs the Austrian integration tests and Python source/arithmetic tests. A fresh APK is required for this completed subject batch before moving to physics, chemistry and biology.
