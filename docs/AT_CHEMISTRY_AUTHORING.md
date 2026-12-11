# Austria: Chemistry (school years 8, 11, 12) and Universität Wien Bachelor Chemie

Status 11 December 2026. Deliverable of the same batch as
`docs/AT_PHYSICS_ASTRONOMY_AUTHORING.md`; Chemistry was the last Austrian subject
without authored packs.

## Why exactly these school years

Chemistry is **not** taught in every Austrian Schulstufe. The timetables give:

| Stage | Schulstufe | Evidence |
|---|---|---|
| Mittelschule / AHS-Unterstufe | **8** (4. Klasse) | Chemie appears in the 4. Klasse only, 2 Wochenstunden (AHS-Stundentafel, BGBl. 88/1985 Anlage A); the approved workbook is approved for "Mittelschule/AHS-Unterstufe, Chemie, 4. Klasse" |
| AHS-Oberstufe (Gymnasium, Realgymnasium, ORG) | **11** and **12** (7./8. Klasse) | Realgymnasium Stundentafel: Chemie 7. Klasse 3 + 8. Klasse 3 Wochenstunden (school Stundentafel, RIS Anlage A/B); ORG: 3 + 2/3 Wochenstunden |

Consequences that are **not** claimed:

- No pack for Schulstufe 5–7, 9, 10 or 13: Chemistry is simply not timetabled
  there in the standard forms.
- Wirtschaftskundliches Realgymnasium places Chemie in other Schulstufen
  (schoolbook list: "6.7." editions for wRG 6. Klasse and 7. Klasse of the other
  forms); nine-year forms add a 9. Klasse. Those variants are named in every
  pack's `sourceTitle` as possible deviations, not as authored years.
- Chemistry in BMHS (HTL, HAK, …) follows its own curricula and is outside this
  phase.

`EDUCATION_OFFICIAL_YEARS.AT.chemistry.school` was already `['8','11','12']`
before authoring; the packs now match that list instead of extending it.

## Approved teaching materials cited

| Year | Material | Approval evidence |
|---|---|---|
| 8 | **Chemie verstehen 4** (öbv), Schulbuch mit E-Book, Produktnummer 320912322 | Publisher: approved for Mittelschule and AHS-Unterstufe, Chemie, 4. Klasse (Lehrplan 2023). Workbook ISBN 978-3-209-12326-8, SBN 225537, **Approbation 17 December 2025, GZ 2025-0.258.945** (Lehrplan 2023). Older Schulbuch edition ISBN 978-3-209-10245-4, SBN 195245, Approbation 18 March 2019, BMBWF-5.018/0089-Präs/14/2018. |
| 11 | **EL-MO I Elemente** (öbv), Produktnummer 320910739 | Publisher: approved for AHS-Oberstufe, Chemie, 7. Klasse; series reworked for Lehrplan 2018; double volume EL-MO "Elemente und Moleküle" (Produktnummer 320910738). |
| 12 | **EL-MO II Moleküle** (öbv), Produktnummer 320910740 | Publisher: approved for AHS-Oberstufe, Chemie, 8. Klasse; same Lehrplan-2018 series. |

The publisher pages list product numbers; **no ISBN is restated for the EL-MO
volumes** because the pages do not print one — we do not invent identifiers.

## What the packs contain

`python3 scripts/national_pack_authoring/au/build_at_chemistry_sources.py`
(→ `public/education/chemistry/authored/AT/de-{8,11,12}.json`):

| Year | Lessons | Units (Austrian grouping) |
|---|---:|---|
| 8 | 36 | Arbeiten im Labor und Stoffeigenschaften; Reinstoffe/Gemische/Trennverfahren; Atome und Periodensystem; Bindungsmodelle; chemische Reaktion und Energie; Säuren/Basen/Salze; Redox/Elektrolyse/Metalle; Luft/Wasser/Klima; Rohstoffe und Kunststoffe; Ernährung und Biochemie |
| 11 | 37 | Atombau und Periodensystem; Bindung/Struktur/zwischenmolekulare Kräfte; Formeln, Stoffmenge, Reaktionsgleichungen; Redox und Elektrochemie; Säuren und Basen; Reaktionsgeschwindigkeit; chemisches Gleichgewicht; Energetik |
| 12 | 37 | Kohlenwasserstoffe; Sauerstoffverbindungen; Fette/Tenside/Kunststoffe/Energieträger; funktionelle Gruppen und Nomenklatur; Reaktionsmechanismen; Aromaten und Farbstoffe; Naturstoffe und Biochemie; Analytik und Strukturaufklärung |

110 school lessons, each with theory, own example, five exercises, five test
questions and five answers with a step-by-step solution. The explanations are
repository-owned originals from the German chemistry bank, **selected along the
Austrian topic sequence** and regrouped; no textbook text or exercise is copied,
no source lesson appears twice in one pack, and no year was padded.

## Universität Wien, Bachelor Chemie (033 662, Version 2024)

- Curriculum: https://senat.univie.ac.at/fileadmin/user_upload/senat/Curricularkommission/Bachelorstudien/BA_Chemie_Version2024.pdf
  (Mitteilungsblatt 28 March 2024, 14. Stück, Nr. 88; in force 1 October 2024;
  180 ECTS / 6 semesters; entrance procedure before admission).
- Module overview: StEOP 16 ECTS (Einführung Theorie/Praxis/Periodensystem),
  Grundlagen 14 (Physik, Mathematik, Digitalisierung und Statistik),
  Organische+Anorganische Chemie 47, Physikalische/Theoretische Chemie 29,
  Analytische Chemie 18, Biologische Chemie und Toxikologie 11,
  Bachelormodul 15, Wahlbereich 30.
- **The curriculum's appendix "Empfohlener Pfad durch das Studium" is fully
  readable**, so the study-year split below is documented, not guessed:
  - Sem 1 (27 ECTS): StEOP 1 (VO 5 + PUE 1), StEOP 2 (VU Chemisches Rechnen 2 +
    LP Laborpraxis 5), StEOP 3 (VO Periodensystem 3), Physik 3, Mathe I 5, DIGI 3.
  - Sem 2 (30): Mathe II 3, PC1 (VO 5 + PUE 1 + LP 3), ANA1 (VO 5 + LP 3),
    SYN1a LP 4, OC1 (VO 5 + PUE 1).
  - Sem 3 (32): SYN1b LP 6, PC2 (5+1+3), ANA2 LP 7, BC1 VO Biomoleküle 5,
    AOC1 VO Koordinationschemie 5.
  - Sem 4 (31): ANA2 VO 3, TC (VU 7 + LP 1), PC3 VO 3, SPEK VU 3,
    BC1 VO Toxikologie 1, SYN2 LP 8, OC2 VO 5.
  - Sem 5 (30): BC2 LP 5, SYN3 LP 7, AOC2 VO 3, Wahlbereich 15.
  - Sem 6 (30): Wahlbereich 15, BACH (SE Präsentation 3, SE Bachelorarbeit 3,
    PR Wahlfachpraktikum 9).
- Authored packs (`au/at_chemistry_uni_{1,2,3}.py` → `de-uni-ba-{1,2,3}.json`):
  **8 + 9 + 8 = 25 lessons** covering StEOP/Rechnen/Laborpraxis/Physik/Mathe/
  Statistik/PC1/ANA1/OC1 (year 1); Synthese, PC2, ANA2, BC1, AOC1, TC, PC3, OC2
  (year 2); BC2, SYN3, AOC2, Wahlbereich, Bachelormodul and quality assurance
  (year 3).
- Limits: supplementary exercises, **not** lecture notes, not official module
  exams, no claim of complete course coverage; the Wahlbereich and extension
  curricula are not presented as compulsory modules; independent subject review
  is pending (`status: partial-original-material-independent-review-pending`).

## Wiring

`chemistry` already had the catalog/loader/renderer allowlists. This phase adds:

- `SUBJECT_KNOWN.chemistry.AT` = `lower:['8'], medium:['11','12'], advanced:['uni-ba-1'..'3']`
  in `scripts/build_literature_national_packs.mjs`;
- the AT chemistry entries in `public/education/chemistry/authored/catalog.json`
  and the versions of the nine AT packs;
- university years appear through `EDU_AUTHORED_UNI_YEARS.chemistry.AT` and the
  existing `scienceNationalUniYears` path (no new selector needed).

## Reproduce and test

```sh
python3 scripts/national_pack_authoring/au/build_at_chemistry_sources.py --check
node scripts/build_literature_national_packs.mjs --subject=chemistry
node tests_austria_chemistry.mjs
node tests_science_national_packs.mjs
node tests_chemistry_complete.mjs
node tests_education_teaching_years.mjs
node tests_education_curriculum_coverage_report.mjs
```

To regenerate the school packs: omit `--check`; then run the pack builder with
`--write`. University packs are rebuilt with `mk.py` from the `at_chemistry_uni_*`
sources.
