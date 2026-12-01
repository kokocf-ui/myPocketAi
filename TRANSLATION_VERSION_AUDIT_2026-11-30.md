# Audit versiunii și integrarea lucrărilor recente — 30 noiembrie 2026

## Proveniență verificată

- `main` la verificare: `1e540226549c7ac9d69bba474a39e339aa95e12b` (26 noiembrie, PR #557).
- Cel mai recent APK de test găsit la momentul auditului: `education-test-46390099113`, versionCode **501930**, construit din `8cde4a915216db7b1a1a96bb65318e124ea33af1`, ramura `arena/9d2fdd81-mypocketai`. Release-ul indică și un deploy backend separat din același commit; acest lucru nu dovedește starea actuală a serviciului live.
- GitHub compare: commitul APK-ului este cu **166 commituri înainte**, zero în urmă față de `main`. Cele 300 fișiere afișate de compare sunt trunchiate de API, deci auditul complet a folosit listele recursive Git tree pentru ambele commituri: **279 adăugate, 214 modificate, 7 eliminate**. Dimensiunea totală a conținutului adăugat/modificat este aproximativ 9,45 MB, fără a descărca istoricul Git.

## Conținut relevant

- Transport: rute mixte și ultimele legături, transport public cu detaliile etapelor și bilete, căutare adresă/POI, alternative aeriene cu conexiuni la sol, rutare RO și teste bazate pe capturi. Starea surselor naționale și a serviciilor live rămâne conform documentelor/testelor din snapshot, nu se presupune activarea lor.
- Educație: ferestre de lucru, resurse și exerciții, pachete de studiu/examene, trasee pentru Anglia, Moldova, Franța, Italia, Polonia și Germania. Gradele și acoperirea rămân supuse limitărilor din auditurile de țară și programelor; nu sunt certificate prin copierea fișierelor.
- Motor: snapshot-ul avea o implementare generală și traducere de payload mare, dar observerul trimitea automat text vizibil și putea include date utilizator sau locații. Nu este acceptabil să fie activat fără protecții; motorul este adaptat separat.

## Integrare pe ramura curentă

S-a transferat snapshot-ul fișierelor sursă direct, fără fetch de istoric. SHA-1 Git al fiecărui blob nou sau modificat este verificat față de arborele commitului sursă; excepții rezolvate explicit: `index.js`, `backend.js`, `translation_engine_ui.mjs`, workflow-ul APK și testul de versiune, pentru a păstra atât funcțiile snapshot-ului cât și corecțiile de pe ramura curentă. `VERSION_LOG.md` păstrează nota de lucru din această sesiune. Fișierele eliminate în snapshot au fost eliminate și aici.

Teste locale trecute după integrare: `tests_mixed_international_regression.mjs`, `tests_mixed_route_quality.mjs`, `tests_ro_screenshot_regressions_20261128.mjs`, `tests_literature_seven_country_library.mjs`, `tests_education_source_translation.mjs`, `tests_44_language_localization_2026.mjs`, `tests_translation_engine_current.mjs`. Nu confirmă pe cont propriu comportamentul live sau pe Android. Modificările nu sunt publicate în `main` și nici deployate în serviciul live.

## Motor după integrare

Catalogul de texte statice pentru scanare este generat automat din sursele UI (`scripts/build_ui_literal_catalog.mjs`) și este servit ca asset frontend, inclus în previzualizarea Android. Nu implică traducerea manuală a etichetelor. Observerul nu trimite text arbitrar: doar potriviri exacte cu texte statice generate, excluzând conversații și controale cu date personale. Lecțiile și pasajele protejate folosesc căile Educație existente. Payloadurile Educație plate mari sunt separate fără recursie infinită și reasamblate, iar structurile necunoscute sunt respinse.

Aceasta este o etapă, nu dovada traducerii întregii aplicații: texte asamblate dinamic, atribute, conținut extern și încrederea în contextul exercițiilor necesită acoperire și teste suplimentare; disponibilitatea AI și a rețelei rămâne necesară pentru traducerile necached. Catalogul static este o măsură de confidențialitate, dar nu acoperă arbitrar orice text. Testul de browser real este inclus în CI și nu a fost rulat încă local; pe dispozitiv și pe backendul live nu a fost verificat. Publicarea automată a previzualizării APK este dezactivată până la verificarea cap-coadă.

Test suplimentar: `tests_education_study_packs.mjs` eșuează la limita istorică de 7.100.000 bytes pentru HTML; același test eșuează identic pe snapshot-ul nealterat `8cde4a9`. HTML-ul curent are 7.590.449 bytes, sub limita preview de 8.000.000 bytes, dar reducerea cerută de test rămâne nerezolvată.

## Verificare CI — snapshot 2e7c9af

- [Build Android și browser #46399814130](https://github.com/kokocf-ui/myPocketAi/actions/runs/46399814130) a trecut: teste de UI în Chromium, inclusiv o etichetă tradusă prin răspuns AI simulat și excluderea conversației, teste mobile de transport/Educație, build și verificare certificat APK semnat. Testul de browser simulează API-ul, nu verifică serviciul live.
- Artefactul CI semnat a fost creat; publicarea automată este dezactivată, deci nu s-a lansat un APK drept remediere finală. Backendul nu a fost deployat de acest workflow; testul pe WebView/dispozitiv și răspunsul real la conversație rămân neefectuate.
- Catalogul automat protejează datele prin filtrarea după surse statice și nu acoperă încă toate construcțiile dinamice, atributele și datele externe. Nu se revendică localizare completă a aplicației.

## APK de test 1.0.153 — 30 noiembrie

- APK semnat `education-test-46401956264`, commit `35c1f770f92b8acf26874f9d4b1e1a320eb9458a`, versionCode **501931**, mai mare decât testul anterior 501930. Build-ul CI a verificat identitatea pachetului, semnătura și existența catalogului în APK.
- Backendul aceluiași commit a fost publicat prin workflow backend-only [#46401952184](https://github.com/kokocf-ui/myPocketAi/actions/runs/46401952184), cu verificări de transport și sănătate. Cazul AI cu obiect JSON în `response` este serializat corect; JSON-ul invalid este acum respins, nu returnat ca `[object Object]`.
- Proba live prin același URL `/api/chat` folosit de WebView a tradus `Place details` în `Detalls del lloc`. La `Ce faci?` cu limba catalană asistentul a răspuns în catalană, dar **nu a inclus îndrumarea către Setări** în acea probă. Aceasta nu constituie verificare a aplicației pe telefon sau o garanție de acoperire completă.
- Etichetele `placeholder`, `title` și `aria-label` se traduc dacă sunt identificabile ca text UI static; valorile din câmpuri și conversațiile rămân excluse. Mesajul compus de căutare este randat ca fragmente UI individuale. Textele dinamice sau conținutul extern care nu pot fi deosebite sigur de datele utilizatorului nu sunt acoperite automat de acest mecanism.
- Testul vechi care cere HTML sub 7.100.000 bytes rămâne eșuat, la fel ca în snapshot-ul inițial 8cde4a9; plafonul APK de 8.000.000 bytes este respectat. Verificarea fizică Android rămâne de făcut de utilizator.
