# Literatură România — audit de conținut și de legătură cu examenele

Data: 6 decembrie 2026. Bază inspectată: `9e63a47` (include APK502002/UI1.0.181).
Cererea utilizatorului: verificarea suspiciunii că textele și teoria au fost inventate și nu au fost realiniate pentru România după corecțiile pentru Moldova.

## Actualizare după aprobarea remedierii — implementat și testat local

**Remediere începută, nu modul declarat complet. Nu există încă APK nou.**

### Documente confruntate
- [OMEC 6059/2025](https://www.edu.ro/sites/default/files/_fi%C8%99iere/Legislatie/2025/OMEC_6059_2025.pdf), art. 3 alin. (4): pentru BAC **2026**, programa de română din anexa 2 la OMEN 4923/2013.
- [Programa real/tehnologic/vocațional fără pedagogic](https://www.edu.ro/sites/default/files/Programa_Bac_2014_Lb_si_literatura_romana_profil_real.pdf) și [programa umanist/pedagogic](https://www.edu.ro/sites/default/files/Programa_Bac_2014_Lb_si_literatura_romana_profil_uman.pdf): **aceiași 17 autori canonici**, inclusiv Preda, Nichita Stănescu și Sorescu. Afirmația anterioară cu 12 autori pentru real era eronată, nu o excludere curriculară validă. Diferențele dintre profile privesc și conținuturile/competențele, nu acea listă falsă.
- Au fost confruntate incipiturile „Moara cu noroc” și „Luceafărul” cu reproducerile Wikisource. „D-l Goe” și episodul cireșelor au fost confruntate și cu transcrierile corpusului public [Quillr](https://github.com/RipeanuMihai/Quillr/tree/main/data/raw), care indică sursele Wikisource; acestea nu sunt ediții critice independente. Ajustările de transcriere și omisiunile sunt declarate.
- **Nu este verificată aplicabilitatea pentru 2027.** Nici modelele EN, nici fișele universitare nu sunt certificate prin aceste verificări BAC.

### Modificări funcționale efective
- Șase ghiduri cu **fragmente autentice**, teorie și analiză originală, metode, câte 5 teste cu răspunsuri și 5 exerciții. Nu sunt șase opere integrale sau șase cursuri complete.
- Înlocuiesc conținutul a **7 lecții existente din 5 pachete**, fără schimbarea cheilor, ordinii unităților ori a celorlalte 488 de lecții. Proveniența include autorul, opera, sursa, limitele fragmentului și nota editorială.

| Pachet / lecție | Material real și obiectiv |
|---|---|
| VIII / l10 | Caragiale, „D-l Goe”: caracterizare prin replici și contrast comic |
| VIII / l13 | Creangă, „Amintiri din copilărie”: faptă, pretext, rezumat pe fragment |
| IX / l21 și X / l07 | Slavici, „Moara cu noroc”: incipit, valori și anticiparea conflictului |
| XI / l17 | Eminescu, „Luceafărul”: primele patru strofe, comparații și idealizare |
| Licență I / l04 | Seminar: voce și focalizare pe „D-l Goe” — fără echivalare cu fișa unui curs |
| Licență I / l31 | Seminar: citat, parafrază și argument pe incipitul lui Slavici — aceeași limită |

- `exam_ro_literature_alignment.mjs`: mapare explicită pe teme de studiu EN/BAC, profil și sesiune. Recapitularea și testele scrise nu mai aleg automat toate lecțiile IX–XII. Temele fără ghid mapat sunt marcate drept lipsuri; materialele generale rămân suplimentare.
- Ghidurile sunt citite din **aceleași pachete naționale versionate**, prin catalogul/încărcătorul existent. Nu există o a doua copie de fragmente sau comentarii în HTML. Cititorul paginat și fereastra de lucru arată sursa și cerințele fișei; reperul local nu consumă AI. La o acțiune AI explicită se transmite și fragmentul de referință, nu doar întrebarea izolată.
- Banca BAC: **136 → 141 itemi**, prin 3 cerințe originale cu repere pentru Preda/Stănescu/Sorescu și 2 întrebări despre Maiorescu/Lovinescu. Nu sunt citate inventate și nu sunt eseuri-model complete. Corectate afirmația despre lista autorilor și echivalarea simplistă persoana III = omnisciență.
- Simularea real/tehnologic nu mai este prezentată drept variantă umanistă. Referința 2026 și lipsa confirmării pentru alte sesiuni sunt afișate explicit.
- Dependență de publicare depistată la validare: expresia regulată a serviciului/stagerului nu accepta băncile existente `GB-ENG`. Corectată restrictiv pentru sufixul de 3 litere; verificată prin test și staging integral. Nu s-a publicat sau deployat serviciul.

### Verificări executate pe modificările de mai sus
- `scripts/build_ro_literature_alignment.mjs`: PASS — cele 7 lecții corespund sursei de authoring.
- `tests_literature_ro_alignment.mjs`: PASS — 17 autori, citate din analiza explicată prezente în fragment, surse/limite, încărcare din aceleași pachete, fără text de lecție în script, filtre și lipsuri.
- `tests_literature_national_packs.mjs`: PASS — 144 pachete / 4159 lecții; nu certificare semantică a tuturor acestora.
- RO university packs, exam engine, European exam routes, national reader, frontend boot: PASS.
- Worker frontend **dry-run**, fără deploy; verificarea numelor funcțiilor serializate: PASS.
- Chromium pe **bundle-ul compilat**, la **360/390/430 px**: PASS pentru noul flux, cititor, surse, reper local, lipsuri de profil/sesiune/temă; **0 cereri AI în testul local al noului flux**. Regresiile complete ale ferestrelor de lucru și hubului de examene: PASS, cu servicii simulate.
- Serviciu de pachete și staging: PASS, **4537 active validate / 136316622 bytes**. Fișierele de staging sunt artefacte locale ignorate de Git.
- Fără AI live, consum de neuroni, probe cu cote externe, build Android, deploy sau instalare pe telefon.

### Restanțe care împiedică închiderea
1. Verificarea ordinelor/programelor **2027**, separat de referința BAC 2026.
2. Modelul și baremul EN: simularea existentă de 12 grile + redactare rămâne orientativă și necesită refacere pe structura oficială verificată.
3. Acoperire de studiu aprofundată pentru restul autorilor/conținuturilor BAC și o variantă umanistă completă. Cele 5 întrebări noi nu înlocuiesc aceste lecții.
4. Context universitar concret: instituție, program, cohortă/an, disciplină, fișă și bibliografie; până atunci cele 2 seminare rămân metodologice.
5. Audit semantic al celorlalte lecții, verificări finale și abia apoi APK nou, păstrând sursa actuală și schimbările anterioare.

## Audit inițial — inventar la baza `9e63a47`

Secțiunile de mai jos descriu **starea înaintea implementării** și se citesc împreună cu actualizarea de mai sus.

## Verdict

**Corectare parțială în România, nu remediere integrală.** Există fragmente autentice și explicații despre opere reale, dar predomină exemplele didactice originale; lipsește demonstrarea corespondenței fiecărei lecții cu programa probei/profilului/sesiunii. Modulul nu poate fi declarat integral aliniat pentru Evaluare Națională, BAC sau examene universitare.

O lecție explicată în cuvinte proprii nu este, prin ea însăși, falsă. Trebuie separate:
1. opera și citatul: text autentic, autor, operă, ediție/sursă și drept de reproducere;
2. comentariul: explicație didactică originală, cu afirmații verificabile despre operă;
3. exercițiul original: instrument de antrenament, nu operă studiată și nu subiect oficial;
4. programa: documentul aplicabil unei probe, unui profil și unei sesiuni;
5. universitatea: cerințele facultății/programului/cursului, nu o programă națională presupusă.

## Metodă și limite

Au fost citite sursele de authoring pentru băncile RO/MD de română, modulele de teorie, pachetele naționale și universitare RO, încărcătorul și integrarea în Pregătire pentru examene. Inventarul de mai jos provine din JSON-urile livrate în aplicație.

**La inventarierea inițială nu se confruntaseră încă documente ministeriale ori fișe universitare externe.** Linkurile și afirmațiile despre verificări anterioare din repo nu sunt o nouă verificare independentă. Nu se certifică aici lista autorilor, programa 2027 sau toate interpretările. Nu a fost făcut un audit semantic individual al celor 495 de lecții.

## 1. Băncile dedicate de examene

### România — Evaluarea Națională, clasa a VIII-a
Fișier: `scripts/exam_authoring/ro_en8_romanian.mjs`.
- 92 de itemi; 4 texte-suport: **1 `literary` și 3 `training`**.
- Fragment autentic Creangă: episodul cu cireșele, prin `_ro_fragments.mjs`.
- Textele originale rămase: „Ceasul bunicului”, „Seară la fereastră”, „Albinele și orașul”. Sunt marcate drept antrenament, nu atribuite unor scriitori.
- Simularea actuală selectează **12 grile × 5p și o redactare de 30p**, plus 10p din oficiu. Nota băncii declară structura orientativă. Acesta este un test de antrenament, **nu o reproducere fidelă demonstrată a modelului oficial**. Egalitatea totalului de puncte nu demonstrează echivalența cerințelor.
- De refăcut/verificat: structura efectivă a modelului sesiunii, perechile de texte și cerințele aferente, tipurile de răspuns și baremele; nu doar schimbate numele sau etichetele textelor.

### România — BAC, română
Fișier: `scripts/exam_authoring/ro_bac_romanian.mjs`.
- 136 de itemi. În obiectul `passages`: **1 `literary` și 6 `training`**.
- Fragment autentic: Creangă, „Fragment de autobiografie”. Alte trei fragmente autentice sunt introduse direct în enunțurile Subiectului II (`t21`–`t23`): Slavici, „Moara cu noroc”; Eminescu, „Luceafărul”; Caragiale, „D-l Goe”. Nu apar în numărătoarea obiectului `passages`.
- Subiectul II păstrează și zece fragmente originale de antrenament (`t11`–`t20`). Cele șase texte b1–b6 de la lectura la prima vedere sunt de asemenea originale.
- Eseurile și grilele fac referire la opere și autori reali. Nu rezultă că toate lecțiile sunt inventate și nu există; problema este suficiența și verificarea materialului.
- Banca este declarată pentru **real/tehnologic**, după modelul 2026, și păstrează `review-pending`. Nu există în această bancă o implementare distinctă completă pentru umanist/pedagogic. Câmpul liber de profil din UI nu creează automat acea variantă.
- Structura punctelor I.A/I.B/II/III este testată, însă aceasta nu verifică autenticitatea tuturor pasajelor, corectitudinea fiecărei interpretări, aplicabilitatea listei autorilor sau sesiunea următoare.

### Moldova — comparație, fără presupunerea că tot modulul este remediat
- BAC română: 3 pasaje `literary`, 3 `training`.
- Examen clasa IX: 2 pasaje `literary`, 3 `training`.
- Corecția descrisă în jurnal există la băncile de examene (fragmente autentice, proveniență, cerințe dependente rescrise). **Nu înseamnă înlocuirea tuturor exemplelor originale sau validarea întregii teorii**, nici în Moldova.

## 2. Teoria și lecțiile naționale din România

Fișiere efective: `public/education/literature/authored/RO/ro-*.json`.
- **15 pachete, 495 de lecții**, incluzând clasele I–XII și licența I–III.
- Clasa VIII: 32 lecții; clasele IX/X/XI/XII: 37/33/35/33 lecții.
- Pachetele păstrează statutul `partial-original-material-independent-review-pending`.
- Niciuna dintre cele 495 de înregistrări de lecție inspectate automat nu are un câmp structurat propriu `author`, `work`, `source` sau `sourceUrl`. Asta indică lipsa provenienței structurate la nivel de lecție; **nu dovedește că fiecare exemplu este fals** (o sursă poate fi scrisă în text).
- Există referințe generale la programe în metadatele pachetelor. Nu există o matrice verificată, item cu item, de tip competență/cerință → lecție → operă/pasaj → exercițiu → barem.
- Exemplu concret, clasa XII, „Modernismul interbelic”: `sample` conține două formulări originale puse în contrast; nu un citat din Arghezi/Blaga/Barbu. Lecția „George Bacovia: Plumb și Lacustră” conține o analiză originală rezumată, nu textul poeziilor. Sunt operații didactice diferite de lectura operei.
- Modulele `literature_offline_theory.mjs`, `literature_ro_grade_progression.mjs`, `literature_ro_expanded_years.mjs` și `literature_university_years.mjs` oferă și materiale generale/fallback. Prezența acestora nu dovedește echivalența cu lecția din manual sau cu pregătirea completă de examen.

## 3. Problemă de integrare: lecții de școală versus programa BAC

`exam_lesson_practice.mjs`:
- pentru BAC în România se încarcă lecțiile din toate clasele **IX–XII**;
- filtrarea pe teme din această integrare este implementată pentru matematică, nu pentru română după profil/sesiune;
- simpla apartenență la clasele IX–XII nu demonstrează maparea fiecărei lecții la o cerință. **Preda, Stănescu și Sorescu fac parte din lista canonică verificată a ambelor profile**; prezența lor în clasa XII nu justifică excluderea din pregătirea BAC;
- avertismentul generic spune că nu toate temele sunt cerute la orice probă. Acesta este onest, dar nu înlocuiește filtrarea cerută de utilizator.

**Consecință:** corectarea autorilor din banca dedicată de BAC nu a realiniat automat materialele suplimentare și teoria reutilizată în pregătirea examenului.

## 4. Universitate

- Cele 3 pachete RO de licență au **93 de lecții** (32/30/31).
- Metadatele descriu o sinteză orientativă, cu un link general ARACIS și menționarea UB/UBB/UAIC, nu o trimitere individuală la fiecare fișă de disciplină, bibliografie, cohortă și formă de evaluare.
- Exemplele sunt în mare parte construite didactic. La anul I, de exemplu, funcția poetică este ilustrată prin două enunțuri originale; nu este citat un text literar din bibliografia unui curs.
- Planul universitar fallback spune explicit `verified:false` și „Parcurs academic orientativ”. Această delimitare este corectă, dar nu satisface singură pregătirea unui examen universitar concret.
- Nu se poate promite o singură listă „obligatorie la universitate”. Admiterea, examenul de curs și examenul de licență trebuie tratate separat, cu instituție/program/cohortă/sesiune.

## 5. Ce trebuie corectat, în ordinea dependențelor

1. **Documentele aplicabile:** surse exacte pentru Evaluare Națională și BAC, profil și sesiune; pentru universitate, fișa disciplinei și bibliografia facultății/programului. Nu perpetua automat o listă din 2026 drept cerință pentru 2027.
2. **Matrice de acoperire:** cerințele obligatorii, lecțiile disponibile, operele alese, pasajele și baremele; lipsurile rămân explicit neacoperite.
3. **Materialul de studiu:** comentarii și analiză pe opere reale, cu secvențe verificabile; fragmente autentice cu proveniență și drepturi de utilizare. Pentru opere protejate nu se inventează versuri sau pagini și nu se copiază integral fără drept; se folosesc comentariul propriu, referințe precise și acces legal la text.
4. **Separarea antrenamentului:** textele originale pot rămâne exerciții suplimentare, etichetate clar; nu țin loc de corpusul studiat și nu sunt prezentate drept dovadă de acoperire curriculară.
5. **Integrarea examene:** resursele de română se filtrează după aceeași mapare verificată ca banca probei, nu după simpla apartenență la clasele IX–XII. Teoria generală rămâne distinctă de materia cerută.
6. **Simulări:** se confruntă efectiv cerințele și baremele cu modelul sesiunii, în special la Evaluarea Națională; se verifică dependența răspunsurilor de textele reale.
7. **Verificare semantică:** afirmații despre operă, citate, interpretări susținute, bareme și răspunsuri; testele de schemă și numărul lecțiilor nu sunt dovadă de exactitate academică.

## 6. Verificări executate în această revizie

- `node tests_literature_ro_university_packs.mjs`: PASS structural.
- `node tests_exam_engine.mjs`: PASS structural și punctaje pentru băncile existente.
- Inventariere locală a celor 15 pachete și a pasajelor RO/MD.
- Fără AI live, neuroni, probe externe sau modificarea aplicației. Fără build/deploy/APK nou pentru acest audit.

**Stare finală a reviziei:** problema este confirmată ca remediere curriculară incompletă, cu corecții anterioare parțiale. Acest document este un audit și un plan de remediere, nu livrarea remedierii și nu certificarea conținutului.
