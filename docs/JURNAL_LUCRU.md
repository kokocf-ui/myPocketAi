# Jurnal de lucru myPocketAi

## 2026-12-05: unde am rămas

### Livrat azi
- **v1.0.1947** (PR #607): pregătirea pentru examene pentru Anglia (GB-ENG) este completă: KS2, GCSE și A-level.
- **v1.0.1949** (PR #608), fixurile pentru asistent și integrame:
  - Întrebările scurte de continuare („vreau detalii”) rămân la subiectul anterior. Cererile de detalii primesc răspuns lung, în modul `detailed`, cu continuare.
  - Vremea: „săptămâna viitoare”, „weekend”, „vineri” și „următoarele N zile” dau o prognoză pe zile (`weather_dates.mjs`). Continuările scurte păstrează `weather_context`.
  - Integrame și rebus: generatorul „lattice” din `extra_fun_generator.mjs`. Fiecare șir orizontal sau vertical de 2+ litere este un cuvânt din dicționar, cu definiție. Testul care verifică asta folosește `funPuzzleRuns`.

### DE AICI CONTINUĂM MÂINE
**Decizie a utilizatorului (5 dec.):** varianta **(a)**. Traseele de examen se încarcă la nevoie (lazy-load), nu se mai includ în HTML. Limita de 8 MB rămâne neschimbată.

1. **Lazy-load pentru traseele de examen** (se face primul):
   - Azi, `exam_ordered_pathways.mjs` (~56 KB) este inclus în `index.js` (~linia 14145) prin `JSON.stringify`.
   - Traseele trebuie mutate într-un JSON static sub `public/education/exams/`, de exemplu `pathways.json`. Fișierul poate fi generat de `scripts/build_exam_banks.mjs --write`.
   - `exam_hub.mjs` va încărca fișierul prin `fetch('/education/exams/...')`, la fel ca `catalog.json`.
   - Fișierul nou trebuie adăugat în tiparul `education/exams` din `scripts/stage_education_pack_assets.mjs`, cu validare.
   - Testele de actualizat: `tests_exam_hub_browser`, `tests_exam_engine`, `tests_exam_curriculum_europe`, `tests_bottom_nav_step` și celelalte 4 teste cu limita de 8 MB.
   - Ținta este să coborâm sub ~7,95 MB, ca să avem loc pentru țările următoare. Azi HTML-ul are **7.998.061 bytes** din 8.000.000.
2. **Pregătirea pentru examene pentru țările care au deja materii**: FR → PL → DE → ES → IT. Fiecare primește trasee, bănci de itemi, simulări și barem, după regulile textelor originale:
   - fragmentele sunt din domeniul public și citate exact;
   - „Text de antrenament”;
   - linkuri spre testele oficiale, nu copii ale lor.
   - Lucrul se face continuu. **Un singur APK la final**, nu câte unul pe materie.
3. După aceea urmează țara următoare, completă: toate materiile, toți anii și examenele.

### Rămase pentru mai târziu
- **Asistent:**
  - linia de rezumat pentru vremea pe mai multe zile există doar în RO și EN;
  - pentru o singură zi din săptămână apar doar min/max;
  - delimitarea `\b` pentru limbile cu alfabet chirilic nu a fost testată în `weather_dates.mjs`.
- **Integrame:** densitatea grilei este ~0,68. O grilă mai plină ar cere un dicționar mai mare, care ar putea fi încărcat la nevoie după lazy-load.
- **MD:** alte limbi străine; istorie pentru profilul real; verificarea itemilor de științe.
- **RO:** selector pentru limba maternă, plus germană; Proba C FR/DE; Logică; profilul umanist; Pascal.
- **GB:**
  - GCSE matematică: lucrările cu calculator;
  - sursa Tilbury;
  - opțiunile de la geografie;
  - franceză: listening și speaking;
  - A-level matematică: large data set;
  - fizica are doar Astrophysics;
  - biologie: practicile obligatorii;
  - băncile pentru universitate;
  - fix pentru caracterul ⁻ la chimie;
  - `gb-gcse-art-h10` orfan.
- **Austria** (în pauză): GWB → DGB + Informatik → Mathematik → Physik → Chemie → Biologie.
- **Deschis:** binding-ul MOTIS Worker.

### Verificări în CI care picau deja înainte (nu sunt regresii)
- `mobile-review`, `math-whisper`, `registry` (Smart Country Registry), Chemistry, Mathematics, mobile-safety.
