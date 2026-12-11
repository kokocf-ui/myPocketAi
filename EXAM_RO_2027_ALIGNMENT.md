# România — completări EN / BAC 2027 și bibliografii universitare

## Lot nou — 7 decembrie 2026 (4): două modele fixe per admitere + secțiile maghiare (sursă, UI 1.0.186)

### Două modele fixe pentru fiecare din cele șase bănci de admitere
Toate băncile `RO/university-{computing,math,physics,philosophy,biology,chemistry}` au acum **48 de itemi** (logică/computing/math/physics: 4 capitole × 12; biology/chemistry: 4 capitole × 10 + recapitulare 8) și `simulation.papers` cu două lucrări fixe — **Modelul 1** și **Modelul 2** — a câte **24 de itemi fiecare** (grilă, 60 de minute, 24 de puncte, barem 0→1 … 23→10), împărțite în mod echilibrat pe capitole (prima jumătate din fiecare capitol în Modelul 1, a doua jumătate în Modelul 2). Fiecare lucrare este un `paper` cu `parts[].itemIds` fixe (contractul `examEngineBuildSimulation` cu `paper`), iar antrenamentul aleatoriu rămâne disponibil cu aceleași 24 de puncte. Băncile de biologie și chimie păstrează notele de izolare (UMF Carol Davila = biologie + chimie organică; UMF Cluj = grilă biologie SAU chimie).

### BAC română pentru secțiile cu predare în limba maghiară (`RO/bac-romanian-hu`)
Bancă nouă, două lucrări fixe („Lucrarea 1” și „Lucrarea 2”), construite strict după **modelul oficial CNCE publicat de Edupedu** (sursă principală în bibliografie, `bac-hu-model-2027`) și **programa OM 6.177/2024, anexa 2** (real/vocațional non-pedagogic; valabilă în 2027 prin OMEC 5.211/2026, art. 3(5)–(7), `bac-hu-programme`):
- **Subiectul I (30p)** — text nonliterar: grilă 6p, enunțuri A/F 8p, reconstrucția textului (4 fragmente) 8p, completare cu cuvinte date 8p;
- **Subiectul al II-lea (30p)** — text literar: temă din programă justificată 6p, perspectivă narativă min. 30 de cuvinte 6p, argumentare min. 100 de cuvinte 18p (14 conținut + 4 redactare);
- **Subiectul al III-lea (30p)** — eseu structurat min. 300 de cuvinte: 22p conținut + 8p redactare, pe teme din cele **șapte teme oficiale** ale programei (stil de viață sănătos; imaginea de sine în adolescență; orientarea în carieră; mediul înconjurător; experiențele fundamentale ale existenței; subiect și alteritate; tradiție și modernitate). Eseurile folosesc „Tradiție și modernitate” (Lucrarea 1) și „Experiențele fundamentale ale existenței” (Lucrarea 2). Textele-pilot sunt creații originale de antrenament, nu extrase literare.
- 180 de minute, 10 puncte din oficiu, barem 90→10 identic cu româna standard; 12 grile de recapitulare vocabular/gramatică (diagnostic) în capitolul `revision`.
- Pathway `RO:bac:romanian-hu` (comprehension → writing → revision) cu micro-lecții.

### Actualizare — 7 decembrie 2026 (4b): UMFCD și Anexa XI UPB REZOLVATE; EN hu — renunțare la cererea utilizatorului
- **UMFCD**: Regulamentul de admitere (avizat CA 19.01.2026, aprobat Senat 22.01.2026) și **Tematica oficială a Facultății de Medicină 2026** au fost confruntate direct de pe umfcd.ro și integrate: Biologie obligatorie (manual cl. XI, Corint, OMEC 4742/2006, cu excluderile din tematică) + Fizică SAU Chimie organică la alegere (60+40 de întrebări grilă); bibliografia de chimie exactă (Vlădescu cl. X cap. 1–4 + Alexandrescu C1 cl. XI cap. 1–5). Resurse `umfcd-tematica-2026` + `umfcd-regulament-2026`; intrarea `umfcd-medicina` a urcat la „cerințe confruntate”.
- **UPB Anexa XI**: **Anexa XI-4 (Informatică)** confruntată integral (11 capitole, Pascal sau C la alegere, grafuri; programa = bac OMECTS 4800/2010 anexa 2) — resursă `upb-anexa-xi-info`; cuprinsul Anexei XI (XI-1 AAM, XI-2 Fizică, XI-3/XI-4 Informatică, XI-4 BAFU) confirmat în regulamentul 2026. Băncile computing/math/physics au notate programele în `notice`.
- **Varianta EN pentru secțiile maghiare: RENUNȚARE DEFINITIVĂ la cererea utilizatorului (2026-12-07)** — nu se va implementa și nu se mai raportează ca restanță.
- Bibliografie **63 de resurse**; toate gate-urile re-verify (test:exams 6 suite, bibliography/admissions/literature/boot/lazy/Android PASS).

### Ce NU s-a făcut (limite)
- **Varianta de română pentru secțiile maghiare la EN** (`OMEC 5757/2026` anexa 2) — **renunțată definitiv la cererea utilizatorului (2026-12-07)**; structura nu fusese confirmată din sursă, dar decizia nu mai depinde de asta.
- ~~Metodologia UMFCD 2027~~ — rezolvată (vezi actualizarea 4b). ~~Anexa XI UPB~~ — rezolvată (XI-4 confruntată). ~~Tematica UBB~~ — culegerea oficială confirmată; rămâne doar tematica logică Drept din subiectele publicate.
- **UMF Cluj: RENUNȚARE DEFINITIVĂ la cererea utilizatorului (2026-12-07)** — pagina oficială nu a putut fi confruntată vreodată (umfcluj.ro și cdn.umfcluj.ro indisponibile), deci obiectivul avea lipsuri și a fost închis ca renunțare, nu ca finalizare. Intrarea `umfcluj-medicina` rămâne în bibliografie cu starea reală „candidat”.
- **Pagina de subiecte UPB (physics.pub.ro): RENUNȚARE DEFINITIVĂ la cererea utilizatorului (2026-12-07)** — fără HTTPS funcțional, nu putea fi adăugată ca resursă verificată; obiectivul, închis ca renunțare.

### Verificări locale
`npm run test:exams` — 6 suite, **52 de bănci / ~4.400 de itemi**; `build_exam_banks.mjs --check` 53 de fișiere; `build_lazy_data_json.mjs --check` 8; `build_ui_literal_catalog.mjs --check`; `tests_exam_bibliography` (60 de resurse), `tests_university_admissions`, `tests_frontend_boot_syntax`, `tests_literature_ro_alignment` PASS; `check_android_ro_exam_assets` PASS (UI 1.0.186, cele două profiluri BAC cu câte două lucrări fixe).

## Lot nou — 7 decembrie 2026 (3): finalizare RO — băncile UMF și intrările de medicină (sursă, UI 1.0.185)

Lotul anterior a lăsat domeniul Medicină fără material și UMF-urile fără intrări de bibliografie. Acum: **șase bănci de admitere în total**, toate cele șase domenii aprobate au material de probe sau criterii confruntate. Fără APK nou, fără AI live, fără deploy; ultimul APK livrat rămâne **502003 / UI 1.0.182**.

### Două bănci noi pentru probele UMF (`RO/university-biology`, `RO/university-chemistry`)

- **Biologie** (`university-biology`): 40 de itemi grilă pe programa de bacalaureat — celulă (organite, mitoză/meioză, fotosinteză), genetică (Mendel, ADN/ARN, mutații), anatomie (circulație, respirație, digestie, nervos), ecologie/botanică (țesuturi, lanțuri trofice, polenizare); model de 24/40 de minute.
- **Chimie organică** (`university-chemistry`): 40 de itemi — hidrocarburi (formule generale, adiție, izomerie), compuși cu oxigen (alcooli/aldehide/acizi/esteri), compuși cu azot (amine, aminoacizi, legături peptidice), polimeri și testul de identificare; model de 24/40 de minute.
- Repere verificate 2026: **UMF Iași** — biologie (manual cl. XII) obligatorie + chimie organică (manual cl. X) sau fizică, grilă A–E, 120 itemi/120 min (pagină confruntată anterior); **UMF Cluj** — teză unică de 2h cu biologie + chimie organică, grilă A–E, corectare computerizată (presă secundară, oficialul neconfruntat); **UMF Carol Davila** — probă scrisă 26.07.2026 ROMEXPO (comunicat oficial umfcd.ro, 18 iulie 2026: 1.947 locuri, înscriere adm.umfcd.ro, taxă 500 lei, FMAM în premieră pe dosar; materiile rămân de confruntat din metodologie).

### Intrări de bibliografie pentru ambele UMF

- `umfcd-medicina` („sursă identificată”): resursa `umfcd-home` = comunicatul oficial confruntat; coverage onest despre ce confirmă comunicatul și ce nu.
- `umfcluj-medicina` („candidat”): fără resurse atribuite (pagina oficială inaccesibilă), coverage cu detaliile din presă marcate ca atare; **nu i se copiază bibliografia Iași** — izolarea e verificată de teste.
- Ambele intrări sunt selectabile în fluxul Admitere pe `subjectIds:['biology','chemistry']`; testele existente de izolare („Never substitute Iași bibliography for Cluj”) au fost întărite, nu slăbite: select întoarce instituția proprie cu resursele ei, fără resurse Iași sau Carol Davila.

### Ce NU s-a făcut (limite)

- Programele analitice UPB (Anexa XI: AAM, Fizică, Informatică) există în regulamentul oficial, dar paginile anexelor depășesc limita de extragere a instrumentului — rămân de detaliat; tematica logică UBB rămâne de completat din subiectele publicate.
- UMF Cluj rămâne „candidat” (oficialul neconfruntat); UMF Carol Davila rămâne „sursă identificată” (materiile/poderea din metodologie).
- Un singur model de lucru per bancă (bazine: 32 itemi la primele 4, 40 la UMF); modelul dublu fix ca la MD/EN cere bazine duble — lot dedicat.
- **Școala profesională + ucenicie**: scoasă din plan la decizia utilizatorului (2026-12-07) — nu se mai raportează ca restanță și nu se lucrează la ea.

### Verificări locale

- `npm run test:exams` 6 suite PASS: **51 de bănci / 4.196 itemi** (university-biology 40 + university-chemistry 40 incluse automat în contractul motorului), RO 2027, informatică RO, căi europene (26 examene), scope universitar, bibliografie (**56 resurse / 14 mapări**, izolare Cluj/Iași/Carol Davila verificată).
- `build_exam_banks.mjs` 52 fișiere `--write`/`--check`; `build_lazy_data_json.mjs --check` PASS; catalog UI regenerat și `--check` PASS.
- Snapshot Android generat + `check_android_ro_exam_assets.mjs` PASS (UI 1.0.185); `tests_university_admissions` (distinge rândul istoric Cluj de rândul directory), `tests_exam_bibliography`, `tests_frontend_boot_syntax`, `tests_literature_ro_alignment` PASS. Suitele browser rămân pe CI. Fără AI live, deploy sau APK.

## Lot nou — 7 decembrie 2026 (2): materiale pentru probele de admitere (sursă, UI 1.0.184)

Restanța „tematici de conținut pentru probele inventariate” primește material concret, nu avertisment. Fără APK nou, fără AI live, fără deploy; ultimul APK livrat rămâne **502003 / UI 1.0.182**.

### Patru bănci de antrenament pentru admitere (`RO/university-*`)

Fluxul existent Admitere → domeniu → program → universitate → materie se completează cu conținut efectiv: băncile `RO/university-philosophy|computing|math|physics` (32 de itemi fiecare, 128 în total, toți ORIGINALI, `review-pending`), cu micro-lecții pe 4 capitole + recapitulare și un model de lucru cronometrat (24 de itemi din bazinul de 32, conversie orientativă de notă).

- **Raționament logic — UBB Drept** (`university-philosophy`): tiparele din subiectele publicate de facultate (jocuri logice/ordonare, grupări, silogisme, propoziții); reper verificat 2026: grilă, 60 întrebări/60 minute, pondere 50%, subiecte+bareme din anii precedenți.
- **Informatică — UAIC/UVT** (`university-computing`): grile C/C++ (expresii, control, vectori/matrice, complexități); repere verificate: UAIC — grilă 3h cu cod C/C++, Subiectul I 30p; UVT — 20–30 grile pe programa BAC, 3h.
- **Matematică — UAIC/UPB P1/UVT** (`university-math`): complexe, logaritmi, funcții, limite/derivate, matrice și vectori — după tiparele subiectului oficial UAIC iulie 2026 (publicat cu barem) și ale probei P1 UPB „Algebră și Elemente de Analiză Matematică”.
- **Fizică — UPB P2** (`university-physics`): mecanică, termodinamică, electricitate, optică — temele variantelor „Fizică F” publicate de catedră; P2 se alege împotriva Informaticii.

Căile de capitole (`RO:university:*`) sunt înregistrate în `exam_ordered_pathways.mjs`; hub-ul le încarcă automat pe cheia `RO|university|<materie>`, iar materiile recomandate vin din `subjectIds`-ul fiecărei instituții din inventar. Stările de inventar ale celor patru contexte urcă la „material implementat/testat”.

### Ce NU s-a făcut (limite)

- Itemii sunt material de antrenament ORIGINAL după tiparele structurii publicate — nu sunt subiecte oficiale și nu substituie programa analitică (UPB) sau tematica facultății (UBB), care rămân de completat din documentele instituționale.
- Un singur model de lucru per bancă; baremele deschise (absente aici — doar grile) rămân autoevaluate.
- UMF Cluj/Carol Davila rămân candidați fără material (pagină neconfruntată, resurse neinventate).
- **Școala profesională + ucenicie**: scoasă din plan la decizia utilizatorului (2026-12-07) — nu se mai raportează ca restanță și nu se lucrează la ea.

### Verificări locale

- `npm run test:exams` 6 suite PASS: **49 de bănci / 4.116 itemi** (cele 4 noi incluse automat în contractul motorului: mocks 24p cu total fix la orice seed, capitole ≥8 itemi, lecții valide, histogramă de variante, unicitate prompturi), RO 2027, informatică RO, căi europene (26 examene), scope universitar, bibliografie (55 resurse/12 mapări cu stările actualizate).
- `build_exam_banks.mjs --write` 50 fișiere; `build_lazy_data_json.mjs --check` PASS; catalog UI regenerat (64.948 șiruri) și `--check` PASS.
- Snapshot Android generat + `check_android_ro_exam_assets.mjs` PASS (paritate 10 JSON, UI 1.0.184); `tests_university_admissions`, `tests_frontend_boot_syntax`, `tests_literature_ro_alignment` PASS. Suitele browser rămân pe CI. Fără AI live, deploy sau APK.

## Lot nou — 7 decembrie 2026: a doua lucrare fixă per profil + inventar universitar (sursă, UI 1.0.183)

Restanța „restul acoperirii BAC/variantă umanistă” primește material, nu avertizare. Fără APK nou, fără AI live, fără deploy; ultimul APK livrat rămâne **502003 / UI 1.0.182**.

### A doua lucrare fixă BAC română (per profil)

- **9 sarcini noi** (`ro-bac-r-2027b-*`), structură identică auditată: I.A 5×6 p, I.B 20 p (14+6), II 10 p (6+4), III 30 p (18+12), 30+20+10+30+10 / 180 min.
- I: text original nou, „Vocea din cabinetul de radio” (atelier de radio școlar: voce, exercițiu, repararea unei greșeli în direct). I.B argumentează rolul exercițiului repetat în încrederea în sine.
- II: fragment autentic nou — incipitul *Moara cu noroc* (Slavici), cu sursa indicată; caracterizarea bătrânei prin două modalități (direct/indirect).
- III real: text poetic studiat de **George Bacovia**; III umanist: personaj într-o **comedie** studiată (reper: Ștefan Tipătescu, „O scrisoare pierdută”), cu aceleași trepte fixe de statut 0/1/3/6 și `rubricGroups` validat de motor.
- Fiecare profil are acum `papers: [Varianta 1, Varianta 2]` în `simulation`; UI-ul afișează câte un card per lucrare. Cele două lucrări nu împart niciun ID de sarcină; progresul rămâne separat.

### A doua lucrare fixă EN română

- **18 sarcini noi** (`ro-en8-r-2027b-*`): 9 lectură (38 p), 8 limbă (32 p), compunere 20 p (12+8), 120 min, aceleași praguri.
- Textul 1: fragment autentic **Bubico** (Caragiale, domeniu public, corpus Wikisource); textul 2: „Muzeul din sertar” (explicativ original).
- Compunerea pe Bubico (mesaj/semnificație, două elemente narative, două secvențe, emoție justificată); barem identic cu lucrarea 1.
- Banca EN: **110 → 128 itemi**; BAC: **150 → 159 itemi**. Total 45 bănci / **3.988 itemi**.

### Inventar universitar extins (vezi `UNIVERSITY_RO_INVENTORY_2026-12-07.md`)

- 5 contexte noi cu pagini oficiale confruntate la 2026-12-07: **UBB Drept** (logică 50% + BAC 50%), **UBB Litere** (scrisoare de intenție + 50/50), **UAIC Informatică** (test 50% + 25% + 25%), **UPB ACS/CTI** (P1 mate + P2 fizică/info), **UVT Informatică** (proba scrisă + BAC, media ≥ 6).
- Bibliografia: **50 → 55 resurse / 50 URL-uri** (5 pagini noi, toate conținut confruntat); **7 → 12 mapări instituție/program** în cele 6 domenii.
- Fiecare instituție are `reviewStatus` explicit („cerințe confruntate” pentru toate cele 12); UI-ul afișează „Stadiu inventar” în „Bibliografie și aprofundare”.
- UMF Cluj (Iuliu Hațieganu) și UMF Carol Davila rămân **candidați** fără resurse: pagina oficială UMF Cluj nu a putut fi confruntată (site indisponibil la verificare); nu se copiază bibliografia Iași.

### Verificări locale

- `npm run test:exams` (6 suite): engine 45 bănci/3.988 itemi cu mocks valide pe fiecare lucrare, RO 2027 (două lucrări EN × 4 semințe, patru lucrări BAC × 3 semințe, bareme/trepte/paritate serializată), informatică RO, căi europene, scope, bibliografie — PASS.
- `tests_literature_ro_alignment.mjs`, `tests_education_pack_service.mjs`, `tests_frontend_boot_syntax.mjs`, `tests_account_profile.mjs`, `tests_translation_engine_current.mjs` — PASS.
- Snapshot Android generat local (`build_android_ui_preview.mjs`, HTML sub bugetul de 7,5 MB); `scripts/check_android_ro_exam_assets.mjs` PASS: paritate exactă 10 JSON-uri, 2×2 lucrări BAC, EN 128, UI 1.0.183.
- Catalog UI static regenerat (64.905 șiruri) și verificat cu `--check`; `build_lazy_data_json.mjs --check` PASS (conținutul rămâne în JSON lazy, nu în bundle).
- Suitele browser (hub, bibliografie, literatură) rămân pentru CI/Chromium; aici nu s-a rulat un browser. Fără AI live, fără deploy, fără build APK.

### Limite păstrate

- Două lucrări fixe per profil nu înseamnă colecție exhaustivă de variante; baremele deschise rămân autoevaluate manual.
- Tema III (Arghezi/Bacovia, dramă/comedie) este familie de antrenament după model, nu predicție de examen.
- Programa 2027 și model/barem EN oficial rămân de urmărit la publicare; stările de inventar nu certifică sesiunea 2027. **Decizie utilizator (2026-12-07): cârligul rămâne deschis ca verificare de rutină la publicare** (reconfirmare pe portalul oficial al ministerului, indisponibil acum cu HTTP 500) — nu este o restanță de implementare; modelul și baremul CNCE 2027 sunt deja consultați integral și implementați în lucrările fixe.

## Livrare APK confirmată

**APK502003 / UI1.0.182**, sursă exactă `a7b869e03b553445448ab7a6196a62885fab82bf`, build [47857065692](https://github.com/kokocf-ui/myPocketAi/actions/runs/47857065692) **SUCCESS** în5m39s. Include sursaAPK502002 integral. [Descarcă APK semnat](https://github.com/kokocf-ui/myPocketAi/releases/download/education-test-47857065692/myPocketAI-signed-education-test.apk).

85.455.650bytes; digestSHA256 raportat deGitHub: `3045f5e93cd2bc471088aa67ce1bbbed0ab4841abcf02d190c9ec9f909513f42`. Fluxul a trecut snapshot/bundle/browsermobil (inclusiv noile suite bibliografie/literatură), compilareaAndroid, semnătura permanentă, identitatea/versiunea și gate-ul de paritate exactă a10activeJSON și aUI dinAPK cu sursa. Prima încercare47856582160 s-a oprit pe catalogulstaticUI neregenerat, înainte de semnare/publicare; catalogul a fost regenerat fărăAI, apoi rularea de mai sus a trecut integral.

Publicare autorizată explicit de utilizator. FărăAI live/probe de neuroni sau deployproducție; API-ul online este serviciul existent. Nu a fost instalat/testat pe telefon aici. Descărcarea locală a fișei de proveniență a fost blocată de redirectul către release-assets; nu se pretinde inspecție locală suplimentară aAPK. Stările „fărăAPKnou” de mai jos sunt istorice, anterioare acestei livrări.

## Construire APK autorizată ulterior

După încheierea implementării, utilizatorul a autorizat explicit construirea și publicarea APK-ului prin GitHub, fără AI live. UI **1.0.182** reflectă această sursă, cu toate completările de mai jos. Gate nou `scripts/check_android_ro_exam_assets.mjs`, verificat local pe snapshot: identitate exactă cu 10 JSON-uri din sursă, două profiluri BAC și 17 fișe, EN și funcțiile UI; același gate este obligatoriu pe APK-ul semnat. Cele două suite browser noi sunt incluse în fluxul Android. Rezultatul noii rulări nu este încă înregistrat aici. Starea de mai jos este cea de la încheierea implementării, înaintea acestei autorizări.

## Starea implementării și livrării

Completările descrise mai jos sunt implementate în sursa curentă de pe `arena/9482b559-mypocketai`. Nu reprezintă finalizarea întregului catalog educațional sau certificarea tuturor itemilor istorici. Fără commit/push, deploy, workflow GitHub, build Android sau APK nou în această etapă. Ultimul APK livrat rămâne **502002 / UI 1.0.181**; nu conține aceste modificări.

Data sesiunii este 6 decembrie 2026; ceasul UTC al instrumentului folosit la consultări a raportat 2026-12-07. `checkedAt` păstrează această proveniență explicit, fără retrodatarea consultărilor și fără garanția disponibilității viitoare a linkurilor. Nu au fost apelate servicii AI live sau probe consumatoare de cote. Testele browser blochează rețeaua externă; eventualele răspunsuri API din regresii sunt simulate local.

## Sursele confruntate

URL-urile exacte sunt în `exam_bibliography_data.mjs`, în special `RO_EXAM_2027_SOURCES`. Nu sunt arhivate texte integrale protejate pentru modelele de română.

- **EN:** OMEC 5757/2026, programa de română standard din anexa 1, și OMEC 5815/2026, metodologia art. 16–17; copii publice ISJ Vaslui. Modelul și baremul CNCE 2027, consultate integral în copiile Edupedu, au 9 sarcini de lectură / 38 p, 8 de limbă / 32 p și compunere / 20 p (12 conținut + 8 redactare), plus 10 din oficiu; 120 minute. Portalul oficial al modelelor EN a returnat HTTP 500; copiile sunt etichetate cu gazda reală. Nu se pretinde auditarea integrală a anexelor pentru toate disciplinele EN.
- **BAC:** OMEC 5211/2026, copia Monitorului Oficial de pe site-ul CN Eudoxiu Hurmuzachi. Art. 3(4) reține programa 4923/2013 pentru română; alin. (5)–(7) separă secțiile maghiare. Recitite alin. (1)–(10): matematică — 4430/2014; fizică — 5610/2012; chimie — 5070/2016; celelalte discipline selectate — 4800/2010. Aplicabilitatea vine din ordinul anual, nu din anul imprimat pe PDF-ul istoric.
- **Modelele/baremele BAC 2027**, real/tehnologic și umanist/pedagogic, citite integral în copiile CNCE/Edupedu: 180 minute, I.A 30, I.B 20, II 10, III 30, oficiu 10. I.B are 14 p conținut și 6 p redactare; II 6+4, III 18+12; praguri 150/50/400 cuvinte. Modelul real cere poezie de Arghezi la III; cel umanist, personaj într-o dramă. Aceste teme sunt referințe pentru antrenament, nu predicții ale examenului.
- **Programe individuale BAC:** PDF-uri oficiale edu.ro pentru Matematică, Fizică, Chimie, Biologie, Istorie, Geografie, Informatică, Filosofie și engleză proba C; conținut și ramificări de profil/variantă distincte. Indexul din 2024 rămâne etichetat ca arhivă, nu dovadă pentru 2027.
- **UB Litere:** ghidul 2026 legat din pagina de admitere, art. 15 și anexa 1, confirmă concurs de dosare pentru toate programele: `(media BAC + nota scrisă la română)/2`, două zecimale fără rotunjire. Departajare la nota de română, apoi proba opțională BAC. Nu există în ghid o probă separată de literatură cu o listă de romane. Nu este certificare 2027.
- **ASE:** materialul informativ oficial pentru admiterea 2027 distinge programele selectate Economie / FABIZ de CSIE și Drept: eseu motivațional admis/respins, 70% BAC + 30% media liceului; pentru FABIZ engleză, competență lingvistică și excepțiile precizate. Document informativ, nu regulamentul Senatului. Modelele lingvistice MEFC și exemplul engleză din mai 2026 sunt pregătire, nu regulament de exceptare 2027.
- **UBB FMI:** tematica de Informatică redirecționează spre anexa 2025; nu a fost redenumită 2027. Paginile oficiale ale culegerilor 2026 oferă gratuit PDF-uri, circa 900 probleme Informatică / 1250 Matematică, soluții și erată; consultațiile și materialul de vectori sunt pentru 2027. Nu se prezintă culegerile ca regulament viitor sau promisiune de subiecte identice.
- **UMF Iași Medicină:** metodologia admiterii 2026 pentru anul universitar 2026–2027, cu Anatomie obligatorie și alternative Chimie organică/Fizică; bibliografiile sunt separate, cu ediții și excluderi în sursă. Nu se transferă variantele altor programe medicale asupra Medicinei.
- **UB Drept IF română:** tematici și bibliografii 2026 distincte Română / Economie / Gândire critică. **UAUIM Arhitectură română:** regulamentul 2026, anexa 3, bibliografie explicit orientativă/recomandată, nu obligatorie.

## Ce este implementat efectiv

### EN română

- **110 itemi**, dintre care **18 sarcini într-o singură lucrare fixă originală**, în ordinea redactată: 38+32+20+10 puncte / 120 minute.
- Două texte coerente: fragment autentic din *D-l Goe* și text explicativ original. Proveniențe separate, etichetă `mixed`; nu sunt atribuite lui Caragiale pasaje inventate.
- Barem cu praguri de cuvinte și criterii explicite. Compunerile vechi cu 30 p sunt doar antrenament, nu intră în simularea actuală de 20 p.

### BAC română

- **150 itemi**, dintre care 9 sarcini noi alcătuiesc **două variante fixe de câte 8 sarcini**, una real/tehnologic și una umanist/pedagogic. Cele 7 sarcini I–II sunt comune; III și baremul său sunt distincte.
- I: text original despre un atelier de scriere; II: fragment autentic *D-l Goe*, afișat ca sursă separată, cu analiză de caracterizare; III real: poezie de Arghezi; III umanist: construcția personajului într-o dramă. II este o sarcină originală în familia de analiză literară, nu reproducerea cerinței despre perspectivă din modelul oficial.
- Ambele variante: 30+20+10+30+10 puncte / 180 minute; I.B 14+6, II 6+4, III 18+12. Condițiile 150/50/400 cuvinte sunt explicit vizibile la corectare.
- Rubricile cumulative explică treptele. Criteriul de statut al personajului folosește numai 0/1/3/6 p; selecțiile intermediare se coboară la treapta permisă precedentă, inclusiv în motorul serializat. Schema respinge grupările de barem invalide.
- Profil necunoscut / secții maghiare: nu se lansează o variantă standard substituită. Alte sesiuni păstrează avertizarea privind anul de referință. Istoricul și greșelile BAC română sunt separate după profil și sesiune, fără reciclarea istoricului vechi nespecific ca progres valid pe noua variantă.
- Itemii anteriori sunt păstrați ca antrenament separat (`practiceOnly`); nu sunt declarați reauditați integral sau incluși în noile lucrări.
- **17 fișe originale de studiu**, câte una pentru fiecare autor canonic comun celor două programe. Fiecare: operă aleasă explicit ca exemplu, teză și comentariu, două repere concrete de verificat în text, analiză explicată, metodă, 5 întrebări și răspunsuri, exerciții de aprofundare, eroare de evitat. Titu Maiorescu și Eugen Lovinescu sunt tratați ca autori de critică, nu forțați într-o schemă de personaje.
- Fișele se încarcă din banca de conținut; se deschid în cititorul paginat cu export. Sunt **comentarii originale, nu fragmente autentice** și nu înlocuiesc lectura integrală legală. Cele 6 ghiduri anterioare cu fragmente autentice și cele 7 lecții instalate în 5 pachete naționale rămân distincte.

### Bibliografii și admitere universitară

- **50 referințe / 45 URL-uri distincte**, 7 combinații instituție/program în cele 6 domenii aprobate. Documente oficiale, bibliografie indicată, recomandări și aprofundare sunt grupuri distincte. Se afișează anul, sesiunea, data consultării și accesul legal; un link bibliografic nu promite cartea integrală.
- Cele 9 programe BAC individuale au link propriu și delimitări: cele 4 rute matematice, cele 2 module fizice alese, B1/B2, chimie organică/anorganică, variantele de informatică și engleză C distinctă de grilele generale. Nu se pretinde că programa engleză este programa tuturor limbilor moderne.
- Selectorul UB Litere afișează acum admiterea pe dosar și formula verificată, nu doar „bibliografie necunoscută”. Lectura suplimentară este marcată ca aprofundare/BAC, nu cerință de concurs.
- Intrările ASE au metoda informativă 2027 și scopul pregătirii, fără inventarea unui examen de Economie/Matematică pentru programele selectate. FABIZ are modele lingvistice separate.
- UBB are bibliografia selectivă datată corect, culegeri gratuite și materiale 2027 distincte. UMF Iași are și referința bibliografică a alternativei Fizică. Bibliografiile UB Drept și UAUIM sunt păstrate în contextul programului/anului exact.
- Admiterea nu este examen de curs sau licență. Nu există echivalare cu bibliografia unui profesor/universități nespecificate; modulul de pregătire universitară generală rămâne separat.

## Verificări locale executate pe starea actuală

- `npm run test:exams`: generare reproductibilă, **45 bănci / 3961 itemi**, motor și punctaje, informatică RO, sesiuni/programe europene, scope universitar și bibliografie — PASS.
- `tests_exam_ro_2027.mjs`: EN 18 sarcini, ambele variante BAC 8 sarcini, distribuții, praguri/rubrici, trepte fixe, paritate cu motorul serializat, 17 fișe, 9 programe de discipline, izolarea modelelor — PASS.
- `tests_literature_ro_alignment.mjs`, `scripts/build_ro_literature_alignment.mjs`, `tests_university_admissions.mjs`, `tests_education_pack_service.mjs`, `tests_education_review_2026.mjs`, `tests_frontend_boot_syntax.mjs` — PASS.
- Frontend compilat prin `wrangler deploy --dry-run`, **fără deploy efectiv**. Nameguard PASS; HTML generat de ultimul bundle **6.356.780 caractere**. Artefact local `.bundle-check/exam-2027/index.check.mjs`, neversionat.
- Chromium pe acest bundle, la **360/390/430 px**: literatură, parcurgerea tuturor celor 8 sarcini BAC pentru fiecare profil/lățime, fără barem prematur sau depășire orizontală, cititorul celor 17 fișe, izolarea progresului, gărzi de profil/sesiune — PASS; zero cereri AI.
- Bibliografie mobilă și suita generală hub (inclusiv toate cele 18 sarcini EN la cele trei lățimi și regresiile altor țări) — PASS pe bundle compilat; fără AI live.
- Verificările au depistat pe parcurs o sintaxă greșită într-o editare, o ipoteză veche de test despre un singur text BAC și o mapare prea strictă la URL-ul portalului după introducerea documentelor directe. Au fost corectate și suitele reluate; nu se folosesc rezultatele eșuate drept acceptare.

## Limite păstrate explicit

O singură lucrare EN și câte o lucrare BAC pentru fiecare profil standard nu înseamnă o colecție exhaustivă de variante. Corectarea deschisă este **autoevaluare manuală**, nu evaluator automat de calitate/cuvinte și nu notă oficială. Nu sunt implementate în această completare variantele română pentru secțiile maghiare, toate limbile moderne, toate cursurile/licențele universitare sau remedierea celor 495 de rânduri literare naționale. Economia de admitere UB Drept nu are încă un modul complet de pregătire. Documentele viitoare/nepublicate rămân de verificat la apariție. Aceste limite nu sunt înlocuite prin promisiuni de acoperire totală sau printr-un APK construit din sursă veche.
