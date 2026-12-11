# Austria: Biology (Schulstufe 5–12) and Universität Wien Bachelor Biologie

Status 11 December 2026. Closes the last Austrian science subject without
authored packs.

## Years and their timetable evidence

| Schulstufe | Stage | Evidence |
|---|---|---|
| 5–8 | Mittelschule / AHS-Unterstufe (1.–4. Klasse) | Biologie und Umweltbildung 2 Wochenstunden in jeder Klasse (AHS-Unterstufe Stundentafel; Mittelschule ebenso); Lehrplan 2023, in Kraft für alle Schulstufen ab 2026/27 |
| 9, 10 | AHS-Oberstufe 5./6. Klasse | Gymnasium **und** Realgymnasium je 2 Wochenstunden |
| 11 | AHS-Oberstufe 7. Klasse | **Realgymnasium 2 Wochenstunden, Gymnasium 0** (Stundentafel Gymnasium Biologie 2/2/–/2 = 6; Realgymnasium 2/2/2/2 = 8) |
| 12 | AHS-Oberstufe 8. Klasse | Gymnasium und Realgymnasium 2 Wochenstunden |

Consequences that are **not** claimed:

- No pack for Schulstufe 1–4: in the Volksschule the topic sits inside
  *Sachunterricht*, which has no separate biology book.
- No pack for 13: there is no 13. Schulstufe in the AHS; BHS (HTL, HAK, …) has
  its own curricula.
- The 7. Klasse pack exists because the Realgymnasium teaches it; every
  Oberstufe `sourceTitle` states that the Gymnasium has no Biologie in that
  class and that school-autonomous timetables can differ. No universal
  obligation is asserted.

## Approved teaching materials cited

| Schulstufe | Material | Approval evidence |
|---|---|---|
| 5 | **einfach bio 1** (öbv), Schulbuch mit E-Book, **Buch-Nr. 170.190** | Schulbuchliste Mittelschulen 2025/26, Anmerkung „Lehrplan 2023“ |
| 6 | **einfach bio 2** (öbv) | Publisher: approved for Mittelschule and AHS-Unterstufe, Biologie und Umweltbildung, 2. Klasse (Lehrplan 2023) |
| 7 | **einfach bio 3** (öbv), SBN 220398, ISBN 978-3-209-11559-1 | **Approbation 11 October 2024, GZ 2023-0.754.259**, 3. Klasse MS und AHS-Unterstufe, Biologie und Umweltbildung (Lehrplan 2023); E-Book Solo SBN 220400 |
| 8 | **einfach bio 4** (öbv) | Publisher: approved for 4. Klasse (Lehrplan 2023); older Biologie-und-Umweltkunde edition SBN 190.027 (Lehrplan 2012) |
| 9 | **bio@school 5** (Veritas), SBN 207.279, ISBN 978-3-7101-5409-6 | Approved for AHS-Oberstufe, Biologie und Umweltkunde, 9. Schulstufe, **last in 2026/27**; new-Lehrplan edition SBN 230.553 announced for 2027/28 |
| 10 | **bio@school 6** (Veritas), SBN 232.727, ISBN 978-3-7101-7810-8 | Approved for AHS-Oberstufe, 10. Schulstufe |
| 11 | **bio@school 7** (Veritas), SBN 210.039, ISBN 978-3-7101-4266-6 | Approved for AHS-Oberstufe, 11. Schulstufe (Lehrplan 2018) |
| 12 | **bio@school 8** (Veritas), SBN 207.365, ISBN 978-3-7101-5411-9 | Approved for AHS-Oberstufe, 12. Schulstufe, aktualisierte Ausgabe zum Lehrplan 2018 |

Where only the publisher states the approval (2., 4., 6. Klasse), the pack says
exactly that instead of inventing a GZ number. The forthcoming Lehrplan change
for the Oberstufe (new `bio@school 5` edition from 2027/28) is named in the
9. Schulstufe pack.

## What the packs contain

`python3 scripts/national_pack_authoring/au/build_at_biology_sources.py`
(→ `public/education/biology/authored/AT/de-{5..12}.json`), 30 lessons per year
= **240 school lessons**, 4–8 units per year:

| Year | Units |
|---|---|
| 5 | Lebendiges erkennen und untersuchen; Wirbeltiere im Überblick; Säugetiere; Vögel; Fische/Amphibien/Reptilien; Blütenpflanzen; Pflanzen und Tiere in ihrer Umgebung |
| 6 | Ökosysteme; Gewässer; Wirbellose Tiere; Pflanzen: Bau und Leistungen; Pflanzenvielfalt; Boden, Wiese und Gewässer in Österreich |
| 7 | Ernährung und Verdauung; Bewegung und Stützapparat; Atmung und Kreislauf; Blut und Immunabwehr; Sexualität, Entwicklung und Schutz; Gesundheit und Verantwortung |
| 8 | Zelle und Zellteilung; Vererbung; Evolution; Immunsystem und Gesundheit; Ökologie und Nachhaltigkeit; Verhalten und Zusammenleben |
| 9 | Die Zelle; Biomoleküle und Biomembranen; Enzyme und Stoffwechselregulation; Energiestoffwechsel; Fotosynthese; Arbeitsmethoden der Zellbiologie |
| 10 | DNA und Proteinbiosynthese; Genregulation/Krebs/Stammzellen; Chromosomen und Zellteilung; Vererbung beim Menschen; Gentechnik; Molekulare Methoden; Anwendungen und Ethik |
| 11 | Sinne und Wahrnehmung; Nervensystem; Hormone; Erregungsleitung und Synapsen; Gehirn, Plastizität und Methoden; Nerven, Gesundheit und Gesellschaft |
| 12 | Ökologie der Organismen; Populationen; Stoffkreisläufe; Evolutionstheorie; Verwandtschaft und Humanevolution; Verhalten; Lebensräume und Naturschutz in Österreich; Umweltpolitik |

173 of the lessons are repository-owned explanations from the German biology
bank, **selected along the Austrian sequence**, and 67 are new Austrian lessons
(`au/at_biology_extra_a/b/c.py`) covering what the German bank does not have
(local species, Austrian waters, first aid, vaccination, blood groups, body
image, Landesspezifisches like Nationalparks, Moore, Alpen). No bank lesson is
used in two Austrian years, no lesson repeats inside a pack, and no textbook
text or exercise is copied.

## Universität Wien, Bachelor Biologie (033 630)

- Curriculum: https://senat.univie.ac.at/fileadmin/user_upload/senat/Curricularkommission/Bachelorstudien/BA_Biologie_Version2015.pdf
  (Version 2015, Stand Juli 2021; MBl. 26.06.2015, 28. Stück, Nr. 198, with
  amendments to 25.06.2021).
- 180 ECTS / 6 semesters, **entrance procedure** (1 030 places), German;
  published average study duration **8,4 semesters** (data December 2024) —
  reported because it is published, unlike the chemistry programme.
- Structure: StEOP 16 ECTS (BIO 1, BIO 2), Pflichtmodulgruppe 44 ECTS
  (BIO 3–BIO 10), one of **seven** alternative Pflichtmodulgruppen of 120 ECTS
  (Anthropologie, Botanik, Mikrobiologie und Genetik, Molekulare Biologie,
  Ökologie, Paläobiologie, Zoologie) including biologische Wahlfächer 10,
  Bachelorarbeit 10 and wissenschaftliche Zusatzqualifikationen 15.
- Packs (9 + 9 + 8 = **26 lessons**): year 1 Zellbiologie/Pflanzen, allgemeine
  Chemie, Physik/Mathematik/Statistik, wissenschaftliche Praxis und Sicherheit;
  year 2 Organismen und Baupläne, Evolution, molekulare Biologie und Genetik,
  Physiologie und Ökologie; year 3 Mikrobiologie und Immunbiologie, Ökologie
  und Naturschutz, Evolution und Entwicklung, Verhalten und Biodiversität,
  Bachelorarbeit.
- Limitation stated in every pack: the study-year grouping follows module
  prerequisites and order, so it is **didactic and not an official semester
  allocation**; the material is supplementary, not lecture notes or module
  exams.

## Wiring

- `SUBJECT_KNOWN.biology.AT` = `lower 5–8`, `medium 9–12`, `advanced uni-ba-1..3`
  in `scripts/build_literature_national_packs.mjs`;
- `EDUCATION_OFFICIAL_YEARS.AT.biology` already listed 5–12; the teaching-year
  intersection now yields 5–12 because the packs exist (1–4 and 13 stay hidden);
- university years appear through `EDU_AUTHORED_UNI_YEARS.biology.AT` and
  `scienceNationalUniYears` (no new selector).

## Reproduce and test

```sh
python3 scripts/national_pack_authoring/au/build_at_biology_sources.py --check
node scripts/build_literature_national_packs.mjs --subject=biology
node tests_austria_biology.mjs
node tests_science_national_packs.mjs
node tests_science_year_cards.mjs
node tests_biology_school_years.mjs
node tests_biology_year_depth.mjs
node tests_education_teaching_years.mjs
```

Regenerate: omit `--check`, then run the pack builder with `--write`.
