# Audit completitudine educație — Germania (DE), Landul Hessen

Dată: 29.11.2026. Obiectiv: materia pentru Germania, completă la același standard
cu România, Anglia, Republica Moldova, Franța, Italia și Polonia. Cerința regională
a sistemului german („Land și tip de școală”) este onestă: **Hessen** este Landul
reprezentativ ales (utilizatorul în Frankfurt am Main), ca GB-ENG în UK.

## Inventar înainte de intervenție

| Materie | Stare înainte | Verdict |
|---|---|---|
| Matematică | track pe clase cu sursă KMK (Bildungsstandards) | completă |
| Științe | intrări KMK onest (fizică/chimie/biologie regional); Erdkunde cu astronomia („Erde im Sonnensystem”) în KC | completă |
| Examene | abitur cu grade 12/13 reale + universitate, dar fără MSA și fără pregătire scrisă | gol → construit |
| Literatură | fără pachet național DE | gol → construit |
| Istorie/Geografie | HG_SCHOOL_PLANS['DE'] gol — zero clase specifice, fără sursă | gol → construit |
| Universitate | doar intrarea generică „higher-education”, fără scară Bologna | gol → construit |

## Surse oficiale verificate (extrase din documente, nu presupuse)

- **Kerncurriculum Hessen, Sekundarstufe I – Gymnasium** (kultus.hessen.de,
  PDF 2021; în vigoare din 2011/12, revizuit): competențe W/A/U/O +
  Inhaltsfelder; Erdkunde bazată pe **DGfG Bildungsstandards für den mittleren
  Schulabschluss**; competențe la sfârșitul Jgst 9/10.
- **Lehrplan G9 Geschichte** (kultus.hessen.de g9-geschichte.pdf): istoria
  începe în **Jgst 6** („Urgeschichte und Altertum“); Jgst 8 „Grundlagen der
  Neuzeit“ (Revoluția franceză, Napoleon, reformele prusace); Jgst 9
  (Kaiserreich 1871, Imperialismus și Primul Război Mondial); **Jgst 10:
  „Weltkriegsepoche und Ost-West-Konflikt 1914–1990 — das kurze 20.
  Jahrhundert“**.
- **Kerncurriculum gymnasiale Oberstufe (KCGO)**, în vigoare pentru E-Phase
  din 2024/25: E.1 „Formen von Herrschaft und Gesellschaft in Antike und
  Mittelalter“; Q1 libertate/mișcări sociale; **Q2 „Die Welt zwischen
  Demokratie und Diktatur (1917–1945)“**; Q3 după 1945/Nahost; **Q4
  „Geschichtskultur, Erinnerungskultur und Geschichtspolitik“** (Yom HaShoah,
  mituri, media).
- **Mittlerer Abschluss / ZP10** (kultus.hessen.de, Realschulabschluss):
  zentrale Abschlussarbeiten în **Deutsch, Mathematik, Englisch** +
  **Präsentationsprüfung**; MSA Deutsch 150+10+10 min, Mathe 120+10 min
  (Durchführungsbestimmungen ZAA; Haupttermin 2027: 10–14 mai).
- **Abitur Hessen**: 5 Prüfungsfächer — **3 scrise centrale** (2 Leistungskurse
  + al 3-lea la nivel Grundkurs) și **2 orale** (una poate fi prezentare sau
  BLL); **Deutsch și Mathematik obligatorii** + o limbă străină, știință sau
  informatică; toate cele trei Aufgabenfelder acoperite.

## Construit în runda DE

1. **`education_grade_lessons_de.mjs`** — 153 unități didactice:
   - Istorie: Jgst 6–10 (arc G9 verbindlich) + 11–13 (KCGO E/Q), 9 rânduri/an.
   - Erdkunde (cheie aplicație `geography`): Jgst 5–10 + 11–13 (KCGO),
     9 rânduri/an; astronomia în Jgst 6 („Erde im Sonnensystem”).
2. **Surse per clasă** în HG_SCHOOL_SOURCES['DE']: KC Sek I Gymnasium Geschichte,
   g9-geschichte.pdf (arc anual), KCGO Geschichte pentru 11–13; hub KC Sek I
   pentru Erdkunde + hub KCGO 2024/25 pentru 11–13.
3. **Examene**: intrare nouă **msa** (grade ['10'], subjects german/math/foreign,
   sursă oficială Mittlerer Abschluss); notice abitur îmbogățit cu structura
   hessene (5 Prüfungsfächer); chei = ID-uri reale de an (10, 12, 13).
4. **Pregătire scrisă**: rute DE în EXAM_WRITTEN_ROUTES — msa (clasa 10) și
   abitur (clasa 13), limba de examen **de**; pachete autorate
   **DE/de-10.json** (ZP10 Deutsch) și **DE/de-13.json** (Abitur Deutsch),
   10 capitole fiecare (5 exerciții + 5 test + 5 răspunsuri per secțiune),
   versiune sha256; **EXAM_NATIVE_LANES.german='literature'**.
5. **Bancă de diagnostic germană**: 5 → **20 itemi scrise în germană**
   (înlocuite itemii cu prompt în română — limbă de examene, nu de învățare).
6. **Universitate** — scară Bologna Bachelor I–III, istorie + geografie × 3
   ani (9 rânduri/an), sursă KMK; planurile aparțin universităților — onest.
7. **Paritate teste** — bloc DE în tests_education_country_first.mjs +
   EXAM_PACK_EXPECTATIONS (12 rute) + bancă germană + bucla universitară extinsă;
   extra-tools (lanșul german scos din lista de lipsă); hg-theory 1641/1656.

## Audit matematică (per clasă, cu sursă)

- KMK Bildungsstandards (mathCountryGradeAreas 'DE'): 3 unități per clasă
  pe toate etapele, sursă kmk.org — completă la standardul existent.
- Advanced: 0 unități (onest) — planurile aparțin universităților.

## Diferențe onest-documentate (nu goluri)

- **requiresRegion: true** la msa și abitur — sistemul german cere Landul;
  Hessen este Landul reprezentativ conținutului, celelalte Landuri au structuri
  echivalente, dar detaliile diferă (notice-ul o spune explicit).
- **Erdkunde nu face parte din ZP10** — doar Deutsch/Mathematik/Englisch;
  Präsentationsprüfung este posibilă ca componentă Erdkunde (documentat în
  pachetul de-10).
- **Geschichte ab Jgst 6** — Jgst 1–5 rămân onest general-learning.

## Rezultat final

- HG per clasă: **official-framework** pentru istorie Jgst 6–13 și Erdkunde
  Jgst 5–13; Jgst 1–5 istorie onest.
- Universitate: 3 ani Bologna cu sursă KMK.
- Examene: msa (10) + abitur (12/13) + admitere universitară, cu pregătire
  scrisă din pachete naționale autorate + bancă de diagnostic în germană.
- 243 combinații verified-framework (de la 220 înainte de DE HG).
- Builder: **91 pachete naționale / 73 ani** verify.
