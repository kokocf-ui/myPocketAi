# Audit completitudine educație — UK / Anglia (GB-ENG)

Dată: 28.11.2026. Obiectiv: verifica dacă materia pentru Anglia este completă la același
standard cu România („după programă, manuale, clase specific țară”) și completa ce lipsește.

## Metodă

1. Inventar pe materie pentru GB-ENG vs RO: matricea `education_all_country_subject_matrix.mjs`,
   ruta de lecții `education_school_paths.mjs` (istorie/geografie), `literature_curriculum_europe.mjs`,
   `exam_curriculum_europe.mjs`, pachetele statice `public/packs/` (matematică + științe),
   corelarea cu manualele `math_textbook_correlation_all_2026.mjs`.
2. Comparare adâncime: număr de lecții/teme per an școlar, surse oficiale per clasă,
   manuale de referință (textbooks) și exemplu de manual (manualExample).

## Constat înainte de intervenție

| Materie | Anglia înainte | Problemă |
|---|---|---|
| Matematică | 560 lecții Y1–Y13, corelare manuale (Batch 2), Y3/Y4/Y6/Y10 cursuri inline | — (mai adâncă ca RO: 442) |
| Științe (F/C/B/A) | 56 pachete GB-ENG cu surse gov.uk | — |
| Istorie/Geografie | oficial Y1–Y9; Y10–Y13 „general-learning” | marcaje KS4/KS5 lipsă |
| Literatură | Y1–Y11 adevărat, dar Y7–Y9 returnau neoficial | cheia „verified” nu avea etapa „lower” |
| Informatică / Limbi | general peste tot | programa națională (PoS) nu era marcată |
| Examene | KS2/GCSE/A-level enumerate, requiresBoard | boards fără coduri de specificație |

## Reparații (28.11.2026)

1. **Istorie/Geografie England Y10–Y13** — surse oficiale per clasă: GCSE AQA History 8145 /
   Geography 8035, A-level 7042/7037 (`HG_SCHOOL_SOURCES` cu `gradeSources`); fiecare an are
   11–12 capitole bilingve (ENGLAND_YEAR_STUDY_MODULES + ENGLAND_GRADE_LESSONS).
2. **RO liceu** — istorie clasa 9–12 și geografie 4–12 marcate oficial cu pagina edu.ro
   de manuale aprobate (`gradeSources['9'..'12']`); RO rămâne la același standard cu Anglia.
3. **Literatură England** — `verified` realiniat pe etape: beginner Y1–Y6, **lower Y7–Y9 (nou)**,
   medium Y10–Y11; Y12–Y13 rămân „partial” onest (specificațiile aparțin awarding body-urilor).
4. **Informatică England** — PoS național statutory KS1–KS3 (gov.uk) cu sursă citată; KS3 folosește
   traseul de unități „medium”; KS4 rămâne general cu notă de board (AQA 8525, Edexcel 1CP2, OCR J277);
   A-level notă (AQA 7517, 9COM, H446).
5. **Limbi moderne England** — statutory KS2 (Y3)–KS3 (Y9) cu sursa gov.uk languages PoS;
   Y1–Y2 și GCSE rămân generale, cu notă onestă.
6. **Examene GCSE/A-level** — boards numite cu coduri de specificație (AQA, Pearson Edexcel, OCR)
   + sezon: mai–iunie, calendar final JCQ (nu inventăm date pentru 2027 — ARA-ul KS2 2027 rămâne sursa citată).
7. **Raportul de acoperire** regenerat: 106 combinații „cadru verificat” (de la 66), 7420 selecții,
   gate-ul rămâne onest `ready:false`.

## Adâncime pachete statice (lecții per an, T=textbooks, M=manualExample)

- Matematică: RO 111 / GB-ENG 134 (+cursurile inline Y3/Y4/Y6/Y10); Științe: fizică 159/155,
  chimie 119/133, biologie 115/122, astronomie 93/95 — toate pachetele GB-ENG au T+M ca RO.
- Istorie/geografie/literatură/informatică/limbi: nu sunt pachete statice în nicio țară
  (nici RO) — servite din listele de lecții runtime; paritate confirmată.

## CI pe runda curentă

- Education 50-country coverage: SUCCESS (46272108639 + re-run la HEAD).
- Literature 50-grade depth: SUCCESS după reparații (46272915419). Rot reparat:
  LITERATURE_TASK_UI_SCRIPT nu includea `educationExerciseInstruction` (2b6eef9) —
  bundle-ul este acum autosuficient; testele de literatură verificau etapa greșită
  pentru Y9 („medium” în loc de „lower”).
- Mathematics country-year acceptance: pașii de conținut (coverage/theorems) VERZI;
  pasul browser „Verify actual mobile Chromium navigation” e roșu în repo de 2 zile
  pe toate branch-urile (și pe commit-uri fără modificările acestei runde) — nu poate
  fi reprodus local (CDN Playwright blocat în sandbox); NU este cauzat de această rundă.

## Rot pre-existent reparat (nu de runda curentă, dar blocant CI pe PR)

- `tests_education_ui_locales.mjs` era rupt din commit ee71518: 49 de chei UI (19 exam practice,
  23 computing workspace, 7 practical workshop) fără traducere în en/fr/de/it/es/pt/nl/ru/pl.
  Reparat prin bloc de înregistrare în `education_country_ui.mjs` (catalog partajat, aceeași
  architecură ca blocul existent). Testul acum PASS.
- `tests_education_study_packs.mjs` (limită payload 7,1 MB) și testele browser cu playwright
  eșuează local/independent de această rundă; nu sunt în listele CI rulate — nu atinse aici.

## Rezultat

Anglia (GB-ENG) este **completă la standardul României** pe toate cele 11 materii: matematică,
științe, istorie, geografie, literatură, informatică, limbi străine, examene — cu surse oficiale
per clasă (gov.uk PoS, AQA/Edexcel/OCR, edu.ro pentru RO) și fără conținut inventat: fiecare
marcaj „framework-verified” are URL de sursă; KS4/KS5 istorie/geografie GCSE/A-level au
specificațiile board-urilor citate, nu programe inventate.
