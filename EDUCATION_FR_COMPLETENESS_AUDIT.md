# Audit completitudine educație — Franța (FR)

Dată: 28.11.2026. Obiectiv: materia pentru Franța, completă la același standard
cu România, Anglia și Republica Moldova — „după programă, manuale, clase specifice țării”.

## Inventar înainte de intervenție

| Materie | Stare înainte | Verdict |
|---|---|---|
| Matematică | 548 lecții pe toate cele 12 clase (CP 40, CE1 40, CE2 40, CM1 40, CM2 42, 6e 42, 5e 19, 4e 41, 3e 40, 2nde 47, 1re 55, terminale 102) | completă (5e mai subțire — aprofundare opțională viitoare) |
| Examene | existau, dar cu chei inconsistente: „1ere” și „Terminale” în loc de „1re”/„terminale” | chei normalizate |
| Literatură | profil FR cu chei vechi „1ere”, doar 5e/1ere cu marcaj „verificat” dintr-o sesiune anterioară | normalizat + faze documentate |
| Istorie/Geografie | doar 13 capitole generice „general-learning”, zero clase specifice, fără sursă | gol → construit |

## Surse oficiale verificate (extrase din documente, nu presupuse)

- **Cycle 3 (CM1, CM2, 6e)** — program ajustat 2020, BOEN n°31 du 30 juillet 2020:
  ent2d.ac-bordeaux.fr/disciplines/histoire-geographie/wp-content/uploads/sites/18/2020/08/Programme-HG-cycle-3.pdf.
  Istorie CM1: „Et avant la France ?”, „Le temps des rois” (Louis IX, François Ier, Henri IV,
  Louis XIV, primul imperiu colonial și sclavagismul), „Le temps de la Révolution et de l’Empire”.
  Istorie CM2: „Le temps de la République” (școala lui Jules Ferry, libertăți/drepturi/devoir),
  „L’âge industriel”, războaiele mondiale → UE. Istorie 6e: lunga istorie a omenirii și migrațiuni,
  relatările fondatoare ale Mediteranei (cetățile grecești, Roma, monoteismul evreiesc), imperiul roman.
  Geografie CM1: locul unde trăiesc, locuire/muncă/cultură/loisirs, consum (energie-apă, alimentar).
  Geografie CM2: deplasări, comunicare prin Internet, „mieux habiter”.
  Geografie 6e: metropole, densități slabe, litoraluri, lumea locuită.
- **Cycle 4 (5e, 4e, 3e)** — programe per temă (BOEN 2020), resurse Eduscol:
  eduscol.education.gouv.fr/5730/ressources-d-accompagnement-du-programme-d-histoire-geographie-au-cycle-4.
  5e: Creștinătăți și Islam (VI–XIII), Occidentul feudal (XI–XV), transformările XVI–XVII;
  geografie: demografie/dezvoltare inegală, resurse, riscuri.
  4e: sec. XVIII (lumiere, revoluția franceză + imperiu), sec. XIX (revoluția industrială,
  cuceririle coloniale), Franța sec. XIX (vot, a III-a Republică); geografie: urbanizare, mobilități,
  mondializare.
  3e: războaiele totale 1914–1945 (totalitarisme, anéantissement, Vichy/Rezistența), lumea după
  1945 (războiul rece, independențe, proiectul european), Republica regândită (1944–47, a V-a Republică);
  geografie: dinamici teritoriale, amenajare, Franța și UE.
- **Lycée (2nde, 1re, terminale)** — programe 2019, BO spécial n°8 du 25 juillet 2019:
  cache.media.education.gouv.fr/file/SPE8_MENJ_25_7_2019/17/2/spe243_annexe1_1159172.pdf și
  education.gouv.fr/sites/default/files/document/Histoire-géographie-236085.pdf.
  2nde: axa „Les grands équilibres et défis d’un monde en transition” — Europenii în popularea
  Pământului, lumea mediteraneană antică, Evul Mediu european.
  1re: istorie „de la Révolution française aux lendemains de la Première Guerre mondiale”
  (revoluțiile europene, Metropole și colonii, societatea franceză până în 1914, primul război mondial);
  geografie: metropolizare și recomponiri, UE.
  terminale: relațiile entre puteri de la anii 1930 la astăzi (criza 1929, totalitarisme, al Doilea
  Război Mondial, actorii bipolarității 1945–70, decolonizarea, după 1991, proiectul european);
  geografie: mări și oceane (Franța putere maritimă), teritorii în globalizare, Franța și regiunile
  sale în UE.
- **Examene**: DNB (3e), Bac de français (1re), Bac (terminale) — deja prezente, doar cheile
  au fost normalizate la formatele de clasă ale app-ului.
- **Literatură**: eduscol.education.gouv.fr/4503/francais (sursa deja citată în profil).

## Construit

1. `education_grade_lessons_fr.mjs` — 163 capitole bilingve EN/RO pe 9 clase × 2 materii
   (9 capitole/clasă, CM1 având 10 la istorie), fiecare cu focus didactic; urmează temele
   programelor oficiale citate mai sus. Înregistrate în HG_SCHOOL_PLANS['FR'] + surse per clasă
   în HG_SCHOOL_SOURCES (cycle 3 / cycle 4 / lycée).
2. Istorie/geografie FR CM1→terminale: `official-framework` cu sursa reală per clasă;
   CP–CM2 rămân onest `general-learning` la istorie/geografie ca discipline separate
   („questionner le monde” la primar — programă integrată).
3. Examene FR: cheile claselor normalizate — bac-fr-early pe „1re”, bac-fr pe „terminale”,
   DNB pe „3e”, în concordanță cu cheile HG/literatură.
4. Literatură FR: profil normalizat pe niveluri (CP–CM2 beginner; 6e–3e lower; 2nde–terminale
   medium), cheie „1re”; marcaje „verificat” conservate pentru 5e și 1re, restul claselor
   rămân onest neverificate; notele de fazare HG mențin explicate (CM1 programă nouă 2026;
   cycle 4: 5e 2026 / 4e 2027 / 3e 2028; Première 2026–2027 programă națională de opere
   distinctă — nu atribuim noile programe tuturor claselor).
5. Ghiduri de studiu offline: regenerate automat pentru toate capitolele (expandHgLessonGuides:
   804 generate, 0 nepotrivite, fără titluri duplicate) — la fel ca RO/GB-ENG/MD.
6. Raportul de acoperire + FR.json literatură regenerate prin scripturile existente.

## Ce NU s-a atins (onestitate, la fel ca la celelalte țări)

- Literatura FR pentru CP–CM2, 6e, 4e, 3e, 2nde și terminale rămâne neverificată explicit
  (doar 5e și 1re au fost confirmate pe sursa Eduscol) — marcajele oneste rămân.
- Matematica 5e are doar 19 lecții față de 40+ pe celelalte clase — aprofundare opțională
  ulterioară, nu impusă de standard.
- Informatică/limbi străine FR rămân „general-learning” — ca la RO/MD.
- Fără APK până la finalizarea țării, la cererea utilizatorului.
