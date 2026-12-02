# Audit completitudine educație — Polonia (PL)

Dată: 29.11.2026. Obiectiv: materia pentru Polonia, completă la același standard
cu România, Anglia, Republica Moldova, Franța și Italia — „după programă,
manuale, clase specifice țării” (scrâmb „podstawa programowa”).

## Inventar înainte de intervenție

| Materie | Stare înainte | Verdict |
|---|---|---|
| Matematică | track complet pe clase I–IV / V–VIII / L1–L4, surse gov.pl (SP) și zpe.gov.pl (ponadpodstawowa) | completă |
| Științe | fizyka VII–VIII separată (zpe.gov.pl), chimie/biologie onest-generic, astronomia documentată în geografia cl. VI | completă |
| Examene | osmoklasisty (VIII) + matura cu pachete scrise autorate, dar cheile maturii erau etichete „Liceum IV”/„Technikum V” care nu se potriveau niciodată cu ID-ul real de an (L4) | chei reparate |
| Literatură | 3 pachete naționale autorate (VIII, L4, I) — versiunile recompute | completă |
| Istorie/Geografie | HG_SCHOOL_PLANS['PL'] gol — zero clase specifice, fără sursă | gol → construit |
| Universitate | doar intrarea generică „higher-education”, fără scară Bologna pe ani | gol → construit |

## Surse oficiale verificate (extrase din documente, nu presupuse)

- **Szkoła podstawowa** — rozporządzenie MEN z 14 lutego 2017 r.,
  **Dz.U. 2017 poz. 356** (isap.sejm.gov.pl WDU20170000356, verificat):
  - **Historia**: disciplina începe în clasa IV (propedeutyka: istoria familiei,
    patronul școlii, simbolurile naționale, noțiunea de timp). Împărțirea
    oficială a celor 42 de działy pe clase: **kl. V: I–VII, kl. VI: VIII–XVIII,
    kl. VII: XIX–XXXI, kl. VIII: XXXII–XLII**.
  - **Geografia**: predată în klasy **VII–VIII** (arc convențional de manuale:
    geografia lumii în VII, geografia Poloniei în VIII; distribuția rămâne a școlii).
- **Liceum/technikum** — rozporządzenie MEN z 30 stycznia 2018 r.,
  **Dz.U. 2018 poz. 469**:
  - **Historia**: 59 de działy; arc anual orientativ **L1: antyk–średniowiecze,
    L2: do 1815, L3: do 1939, L4: po 1939**.
  - **Geografia**: zakres podstawowy (de obicei klasy I–II) + rozszerzony
    (advisory III–IV); **astronomia face parte din geografia — dział II
    „Ziemia w Układzie Słonecznym”** (documentat onest, fără disciplină
    astronomie separată în liceu).
- **Examene CKE**: egzamin ósmoklasisty — Informator E8 2025 (cke.gov.pl;
  test + wypracowanie); matura — informator bip.cke.gov.pl (attachments/download/10091;
  proba orală + scrisă); lektury SP: bajki Krasickiego, Dziady cz. II, Pan Tadeusz
  (cărțile I, II, IV, X, XI, XII), Zemsta, Balladyna.

## Construit în runda PL

1. **`education_grade_lessons_pl.mjs`** — unități didactice per clasă:
   - Istorie: IV (propedeutyka), V–VIII (după împărțirea oficială a działów),
     L1–L4 (arc 59 działów).
   - Geografie: VII–VIII + L1–L4 (basic + extended advisory).
   - Toate rândurile sunt [en, pl, focus], fuzionate în HG_SCHOOL_PLANS['PL'].
2. **Surse per clasă** în HG_SCHOOL_SOURCES['PL']: isap Dz.U. 2017 poz. 356
   (SP) cu gradeSources L1–L4 → isap Dz.U. 2018 poz. 469.
3. **Universitate** — scară Bologna Licencjat I–III (`higher-education-year-1..3`),
   istorie + geografie × 3 ani (9 rânduri/an), sursă gov.pl/web/nauka;
   planurile de studiu aparțin senatelor universitare — ordine orientativă, onest.
4. **Chei examen reparate**: matura → **['L4']** (id real de an școlar; technikum
   kl. V menționat onest în notice), ca la IT (M3/S5).
5. **Paritate teste** — bloc PL în tests_education_country_first.mjs + bucla
   universitară extinsă la PL; așteptările EXAM_PACK_EXPECTATIONS (10 rute)
   și bancile poloneze de diagnostic (20 itemi) verificate.
6. **Pachete literatură**: PL/pl-VIII (egzamin ósmoklasisty), PL/pl-L4 (matura),
   PL/pl-i (propedeutică) — 10 capitole fiecare, versiune sha256, catalog
   builder-verified: 89 pachete naționale / 71 ani.

## Audit matematică (per clasă, cu sursă)

| Clasă | Unități | Sursă |
|---|---|---|
| I–IV (beginner) | 3/clasă | gov.pl — nowe podstawy programowe (SP) |
| V–VIII (lower) | 3/clasă | gov.pl — nowe podstawy programowe (SP) |
| L1–L4 (medium) | 4–6/clasă | zpe.gov.pl — podstawa ponadpodstawowa (matematyka) |
| Licencjat (advanced) | 0 (onest) | ca la IT — planurile aparțin universităților |

## Audit științe (onest)

- **Fizyka**: disciplină separată kl. VII–VIII — zpe.gov.pl podstawa SP fizyka,
  fără fizică în V–VI (noLower), corect reflectat.
- **Chemia/Biologia**: fără plan per-clasă pentru PL (ca la IT) — rămâne
  generic-onest, fără pretenții de manual.
- **Astronomia**: nu este disciplină separată — documentată în geografie
  (cl. VI „Ruchy Ziemi”; liceum dział II) cu sursă zpe.gov.pl.

## Diferențe onest-documentate (nu goluri)

- **Cohorta reformei 2026/27**: tranziția treptată a noilor podstawy intră în
  alte clase; notice-urile de examen menționează explicit acest lucru.
- **Technikum**: scară L1–L4 acoperă liceul; technikum (5 ani) este menționat
  la examenul de matura, nu ca traseu separat de ani.
- **Status pachete**: `original-independent-review-pending` — revizuire
  independentă în așteptare, ca toate pachetele autorate.

## Rezultat final

- HG per clasă: **official-framework** pentru istorie IV–VIII + L1–L4 și
  geografie VII–VIII + L1–L4; klasy I–III rămân onest general-learning
  (istoria ca disciplină începe în clasa IV).
- Universitate: 3 ani Bologna cu surse naționale.
- Examene: osmoklasisty (VIII) + matura (L4) cu pregătire scrisă din pachete
  naționale autorate + bancă de diagnostic în polonă.
- 220 combinații verified-framework (de la 219 înainte de PL HG).
