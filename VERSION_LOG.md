## 2026-12-12 — Jurnal de predare: fizică până la universitate — implementare parțială, APK retras

- **Decizia utilizatorului:** lucrul la cerința de completare a întregii materii de fizică se oprește aici. Acest jurnal consemnează starea și limitele; nu certifică finalizarea curriculumului și nu autorizează livrarea unui APK.
- **Lucrări deja împinse pe branch înaintea acestei opriri:** `b4e1b7f` (`Complete European physics pathways through university`) a adăugat/extins trasee și date europene de fizică, inclusiv exemple universitare instituționale; `eedcd95` (`Refresh UI labels for Dutch physics year notes`) a regenerat catalogul etichetelor UI necesar validării bundle-ului. Testele structurale și navigația acestor trasee nu certifică integralitatea pedagogică.
- **Modificări locale înregistrate odată cu acest jurnal:** `physics_nl_textbook_courses.mjs` extinde ruta editorială VMBO-BK 1–2 de la 6 la 8 module, adăugând „Natuur- en scheikunde doen” și „Stoffen”; adaugă subsecțiunile verificabile din preview-ul Noordhoff pentru primele două module, fără a inventa cuprinsul indisponibil pentru celelalte șase. Ruta VMBO-T/HAVO primește liste de subsecțiuni pentru cele 8 module și referințe suplimentare către liste de capitole/rezumate terțe și produse Noordhoff. Sursele și statutul de traseu editorial, nu programă națională, sunt păstrate explicit.
- **Teste și instrumente locale:** `tests_nl_physics_textbook_courses.mjs` actualizat pentru cele 8 module VMBO-BK și pentru a verifica explicit că subsecțiuni neconfirmate nu sunt etichetate ca fiind din manual. `scripts/audit_nl_physics_curriculum.mjs` inventariază rutele școlare, lungimile notelor și modulele fără subsecțiuni; include și măsurători pentru exemplul NL-UvA–VU. Instrumentul este de audit structural, nu certificare de completitudine.
- **Verificare la oprire:** `npm run test:physics-nl` a trecut (testele cursurilor NL, traseelor NL și fizicii universitare europene); `node --check scripts/audit_nl_physics_curriculum.mjs`, rularea auditului și `git diff --check` au trecut. Ultimul tree înainte de comitere cuprindea modificări în `physics_nl_textbook_courses.mjs`, `tests_nl_physics_textbook_courses.mjs` și fișierul nou `scripts/audit_nl_physics_curriculum.mjs`.
- **Lacune confirmate, deci cerința rămâne NEÎNDEPLINITĂ:** VMBO-BK are liste de subsecțiuni doar pentru 2 din 8 module în excerptul accesibil; notele din traseele școlare sunt rezumate scurte (aprox. 183–415 caractere), nu lecții complete și seturi de evaluare. Ruta universitară NL-UvA–VU conține 20 module/46 componente, dar media materialului de orientare este aproximativ 141 caractere pentru focus, 95 pentru exemplu și 93 pentru exercițiu; sunt schițe, nu cursuri universitare complete. Exemplul UvA–VU nu reprezintă programa universitară națională. Traseele școlare, framework-urile naționale, exemplele de instituții și materiile universitare complete trebuie păstrate ca distincții separate.
- **APK-ul publicat prematur și retras:** workflow-ul Actions `49333118605` a produs un APK de test semnat (`versionCode 502048`, interfață `1.0.207`, 86.771.374 bytes). Lansarea GitHub `education-test-49333118605` și artefactul `16780256599` au fost șterse; workflow-ul rămâne în istoricul Actions. APK-ul nu este disponibil prin acea lansare. Nu s-a pornit alt build și nu există APK nou de livrat.
- **Starea de livrare:** notele și modificările aferente opririi sunt înregistrate pe branch-ul curent `arena/6ad65975-mypocketai`; nu s-a schimbat branch-ul. Niciun commit nou nu este prezentat ca finalizare a materiei. Nu se reia implementarea, nu se declanșează APK build și nu se publică release.

## 2026-12-13 — Release de producție Matematică NL — v1.0.2004 / versionCode 502047

- PR #645 merged în `main` la `cbf979bc7e808d44c70ec3cf29cd77926071abff`; rutele Matematică NL sunt incluse în aplicație: G1–G8, V1–V3, 21 rute distincte VMBO/HAVO/VWO și WO UU 1–3 + fază 4 consultativă.
- Sursă completă pentru implementare, teste și limite curriculare: `VERSION_JOB_AUDIT.md` (intrarea 2026-12-13). SLO nu stabilește pacing anual uniform; nu se afirmă acoperire anuală integrală sau aprobare oficială.
- Release semnat non-prerelease: run 49099843329 SUCCESS; APK versionat 57.332.762 bytes: https://github.com/kokocf-ui/myPocketAi/releases/download/v1.0.2004/myPocketAI-v1.0.2004.apk . Versiunea interfeței 1.0.207. Prerelease-ul 49098022510 este intermediar, nu livrarea finală.
- Regula utilizatorului: verifică jurnalul GitHub/PR-urile/istoricul și starea `main` înainte de lucru; nu relua țări închise. Pentru livrări de produs, nu te opri la branch sau test prerelease: merge + APK signed production verificat.

## 2026-12-11 — Imobiliare: probă live pe internetul real, extractor generic de anunț, camere românești — UI 1.0.206 / API v239 / APK v1.0.1980
- **CERINȚĂ:** după reparația #625, dovada că merge pe portaluri reale și un extractor generic pentru paginile fără schema.org („ambele, în ordine: probă live, apoi extractor”).
- **PROBĂ LIVE (workflow nou `property-live-probe.yml` + `scripts/property_live_probe.py`, PR #627):** citește robots.txt, respectă HTTPS, bugetul de citiri și cooldown-ul 429, cere consimțământ explicit per rulare (`approve_live_quota: true`) și publică rezultatul doar ca adnotări pe job. Rulările: **48848516390** (înainte), **48851139932** (#628), **48853585490** (#629), **48857382342** (#630).
- **CE A ARĂTAT PRIMA RULARE:** `imobiliare.ro` 403, `publi24.ro` 403, `storia.ro`/`romimo.ro` 404 pe URL-urile de probă; `olx.ro` **200 cu 3 blocuri JSON-LD și 20 de prețuri, dar 0 `RealEstateListing`**; cele trei cereri ale Worker-ului returnau `rows=0` (motive: `location`, `kind`, `bedrooms`, `period`, `price`). Deci nu lipsea rețeaua, lipsea citirea paginilor fără date structurate.
- **COD (PR #628):** `extractVisiblePropertyAdvert()` — un singur anunț citit din blocul din jurul titlului propriu, doar când JSON-LD/microdata/PropertyHive nu dau nimic; refuză listele (două prețuri), anunțurile retrase și paginile fără titlu; exclude depozitul/ taxa (eticheta e înainte de sumă, perioada după), cu separator corect (`550.000 RON` → 550000, `1.500,50`); faptele lipsă din datele structurate se completează din titlu/slug (`kind`, `bedrooms`, `area`, `period`) cu `derivedFacts`; potrivirea localității ignoră cratima/diacriticele; prețul pe noapte contrazice o cerere lunară.
- **COD (PR #629):** titlul anunțului **doar confirmă** zona, nu o respinge (anunțuri din Cluj cu titlul „zona Eugen Ionesco” erau respinse); rândul afișează titlul când pagina nu are adresă; proba publică diagnostic per pagină (`host:status/o<offers>/<formate>`), ca „0 rânduri” să fie atribuit robots/403/HTML fără date structurate.
- **COD (PR #630):** „N camere” în RO/IT **nu** înseamnă N dormitoare (anunțuri reale „apartament 2 camere … 1 dormitor” erau respinse). Cererea ține `rooms` și `bedrooms`, comparația folosește camerele paginii sau dormitoarele ca `rooms-1`, iar interogările trimise portalurilor păstrează unitatea cerută (`apartamente de inchiriat 2 camere Cluj-Napoca`, `2 room flats …`).
- **REZULTATE LIVE, ÎN ORDINE:** înainte `rent-grays` 0 rânduri / 0 oferte pe 7 pagini; după #628 primele rânduri reale (`£1.250` și `£1.550` pcm în Grays, `EUR 110.000` în Florești); după #630 `sale-floresti` **2 confirmate** și `rent-cluj` **0 respingeri, 2 de confirmat** (înainte 4 respingeri pe „zonă”). `rent-grays` variază între rulări (7–13 pagini citite) în funcție de ce întoarce motorul de căutare.
- **LIMITE REALE, NEDISIMULATE:** `dexters.co.uk`, `onthemarket.com`, `rightmove.co.uk` se citesc dar dau `fetched/o0` — structura lor nu e prinsă încă; `imobiliare.ro` și `publi24.ro` răspund 403 către runner și rămân linkuri; `olx.ro` nu expune date structurate. Rezultatele nu sunt inventar complet de piață.
- **TESTE:** nou `tests_property_visible_advert_20261211.mjs` (8 blocuri: depozit vs preț, RON cu separatori, liste refuzate, anunț retras, titlu-doar-confirmă, Turda vs Cluj-Napoca, camere RO, chirie pe noapte) în `npm test`, deploy și APK; actualizate `tests_property_regression_20261211`, `tests_property_search_rework_20261211`, `tests_property_listing_evidence`. Verzi local suita imobiliară (13 fișiere), `sourced_commerce`, `vehicle_listing_evidence`, `open_surface_runtime`, `ci_workflow_dependencies` (40 workflow-uri / 915 rulări).
- **APK / livrare (aceeași zi, #633–#634):** s-a raportat „nu am APK nou” deși release-urile 1978–1980 existau; cauza a fost că **fiecare release folosea același nume de fișier**, iar telefonul reda fișierul deja salvat în Downloads. Acum fiecare release publică, lângă numele stabil `myPocketAI-signed-release.apk` (necesar pentru calculul următorului versionCode), o copie cu versiunea în nume `myPocketAI-v1.0.<run>.apk`, iar notele conțin ambele linkuri directe ca text, plus versionCode și versiunea de interfață. Release-uri: `v1.0.1978` (502026), `v1.0.1979` (502027), `v1.0.1980` (502028), `v1.0.1982` și `v1.0.1983` (ambele 502029, gemene din push + dispatch). Jurnal de continuare: `IMOBILIARE_JURNAL_2026-12-11.md`.
- **LIVRARE:** #627 → `1dcd7e4`; #628 → `55c9152` (deploy 48850102509, APK 48850102393 → v1.0.1978); #629 → deploy 48852308975, APK 48852309009 → v1.0.1979; #630 → **deploy 48855866434 SUCCESS (API v239)**, **APK 48855866417 SUCCESS → release `v1.0.1980`, 57.332.762 bytes, SHA-256 `2914ff28615ec1086a325ce3470993bc6cfe9764811d9df7709058e1cfe7a19c`, versionCode 502028**: https://github.com/kokocf-ui/myPocketAi/releases/download/v1.0.1980/myPocketAI-signed-release.apk

## Frontend 1.0.152 — motor UI, etapă parțială nepublicată — 2026-11-30

- Snapshot-ul pornește de la `main` 1e54022; versiunea afișată și configurația clientului sunt 1.0.152. Motorul scanează periodic etichete UI cunoscute, folosește ruta existentă `/api/chat`, cache-ul Educație și protejează mesajele și datele personale împotriva scanării globale. Starea activă indică pornirea observatorului, nu confirmă conectivitatea serviciului.
- Asistentul primește politica limbii selectate inclusiv pe traseul separat Eva, inclusiv pe retry. Backendul din preview-ul APK rămâne serverul public: modificările locale de backend nu sunt live până la deploy.
- Validat local: sintaxă, suită localizare 44, traseul Educație și teste simulate motor/asistent. NU s-au validat WebView, serviciul live, răspunsul real al modelului sau actualizarea APK pe dispozitiv.
- Nu este o remediere completă: lista UI acoperită este limitată; rămân implicitări RO/EN, conținutul și payloadurile mari necesită verificare/soluție, precum și verificarea end-to-end pe dispozitiv și deploy-ul backend. Nu publica un APK drept soluție completă înainte de aceste verificări. Austria urmează după remediere.

## Pocket AI — backend v177 (corecție culinară) / frontend 1.0.130 — 2026-11-03

- **Cauză identificată în capturile cu ciorbă de perișoare:** modelul producea introduceri lungi, traduceri nefirești (de tip „bulion tangajos”), blocuri repetate și ingrediente duplicate („3 linguri orez” / „3 linguri de orez”). Nu este o eroare a listei sau a ferestrei „Răspuns complet”.
- **Din sursa originală, fără halucinații:** dacă un editor culinar publică date structurate schema.org `Recipe` în limba selectată, backendul folosește direct ingredientele și pașii publicați, fără o nouă generare AI. Nu sunt stabilite manual rețete pentru anumite feluri de mâncare.
- **Pagini fără `Recipe` complet:** modelul primește doar dovezi din cea mai relevantă pagină, nu o amestecătură de pagini. Răspunsul trebuie să aibă titlu, o singură secțiune „Ingrediente”, pași numerotați și sursa. Introducerile lungi și dublurile de cantități echivalente sunt eliminate; dacă lipsesc ingrediente/pași structurați, răspunsul este respins.
- **Păstrăm interfața:** nu s-au schimbat frontendul, lista de rețete, transportul, cazarea ori navigația inferioară. Testul `tests_recipe_structure_regression.mjs` se execută prin `npm test`.
- **Validare:** simularea backend cu rețetă structurată a returnat ingredientele și pașii, fără apel la model. Lansarea CI completă, verificarea live și publicarea Cloudflare trebuie confirmate separat.

## Pocket AI — backend v176 (ramură de test, nepublicată) / frontend 1.0.130 — 2026-11-03

- **Rețetele nu mai sunt fixe:** eliminat răspunsul local pentru balmoș și fallback-urile fixe pentru sarmale/ciorbă de burtă. Orice cerere recunoscută ca rețetă declanșează căutare în surse culinare accesibile, independent de țară.
- **Rețete din surse:** sunt căutate paginile editorilor culinari; se citesc secțiunile cu ingrediente și preparare și, când există, datele structurate schema.org `Recipe`. Răspunsul folosește dovezile găsite, include surse, iar dacă nu pot fi accesate suficiente instrucțiuni nu inventează rețeta.
- **Corectitudine:** bugetul de generare se adaptează numărului cerut, iar verificarea respinge ingrediente improbabile și metode majore de gătire neidentificate în surse (de exemplu prăjirea propusă fără prăjire în metoda publicată). Redactarea cere română naturală și păstrarea ordinii autentice de preparare.
- **Interfața rămâne neschimbată:** cititorul cu mai multe rețete, listele, navigația și funcțiile de transport/cazare nu sunt modificate.
- **Stadiu:** sintaxa backend și simularea unei cereri cu sursă Exa + pagină culinară au trecut. Testele complete CI, rezultatele reale de pe internet și publicarea Cloudflare sunt încă neconfirmate.

## Pocket AI — backend v175 / frontend 1.0.130 — 2026-11-03

- **Balmoș tradițional, nu desert:** rețeta standard folosește jintiță sau lapte gras, mălai, unt, smântână și brânză de oaie/burduf. Când sunt cerute 2–3 rețete tradiționale, sunt furnizate tot atâtea variante complete, fiecare cu propriile ingrediente și pași. Cererile explicite de adaptări (vegan, fără lactoză, traducere etc.) nu sunt înlocuite automat cu varianta clasică.
- **Calitate culinară generală:** instrucțiunile modelului includ natura sărată a balmoșului; verificarea respinge ingredientele de prăjitură pentru o rețetă tradițională. Pentru rețetele generate dinamic, bugetul de ieșire se scalează cu numărul de rețete cerute în loc de limita fixă de 620 de tokenuri.
- **Fereastra „Răspuns complet”:** rețetele sunt afișate în secțiuni distincte, cu titluri, ingrediente și pași, fără marcaje Markdown `**` vizibile. Textul complet rămâne derulabil în aceeași fereastră, cu navigația de jos fixă.
- **Regresie:** `tests_balmos_recipe_regression.mjs` inclus în `npm test`, rulabil separat prin `npm run test:balmos`; verifică exact trei rețete, ingredientele tradiționale, excluderea cacao/zahăr, bugetul generării și cele trei secțiuni în modal. Sintaxa backend și frontend (inclusiv JavaScript-ul generat) și testele pure ale rețetei/afișării au trecut. Testele complete CI și rezultatele live se confirmă separat.
- **Neschimbate:** motorul de cazare funcțional, filtrarea dublurilor, fluxul de transport, butoanele de navigație și bara de jos.

## Pocket AI — backend v174 / frontend 1.0.129 — 2026-11-03

- **Cazări: eliminarea dublurilor și a adreselor false.** Pentru căutările de hoteluri/hosteluri/moteluri/pensiuni/apartamente, Geoapify nu mai folosește `address_line1` drept numele unui hotel. Sunt excluse înregistrările ce conțin doar numele unei străzi (ex. „Strada Dunării”), fără a exclude locațiile reale cu „Apartament”, „Hotel”, „Hostel” etc. Filtrul există în backend și ca verificare suplimentară în modalul frontend.
- **Deduplicare:** același nume și aceeași adresă sunt prezentate o singură dată, chiar dacă furnizorii returnează coordonate puțin diferite; două hoteluri cu același nume, dar aflate la adrese sau poziții diferite, rămân distincte.
- **Păstrăm căutarea restabilită:** motorul de cazare Geoapify + Photon/OpenStreetMap, tipurile de cazare și ancorarea la atracția aleasă nu se schimbă. Notificarea de 2 secunde apare doar la zero rezultate mapate după filtrare; o eroare tehnică nu se afișează ca lipsă de cazare.
- **Verificare:** sintaxa backendului și a scriptului generat din frontend este validă; testele simulate ale filtrului au trecut. Testul automat `tests_accommodation_recovery.mjs` acoperă și strada falsă, dubluri, cazări reale și continuitatea traseului. Publicarea versiunii finale și CI complet rămân de confirmat; alte verificări generale Actions pot eșua independent.

## Pocket AI — backend v174 / frontend 1.0.128 — 2026-11-02

- **Reparare cazare:** atracțiile turistice folosesc din nou motorul comun de căutare Geoapify + Photon/OpenStreetMap, cu aceleași categorii păstrate pentru hotel, motel, hostel, pensiune, apartament de vacanță și chalet. Nu mai folosesc `__nearby_accommodation__` din fluxul nou de atracții.
- **Ancorare geografică:** către motorul existent se trimit coordonatele atracției selectate ca centru de căutare, nu GPS-ul fizic al utilizatorului și nici o căutare nouă după numele atracției; raza standard a căutării comune rămâne 5 km.
- **Continuitate:** dacă furnizorul are o problemă tehnică, se continuă la alegerea transportului fără afirmația falsă că nu există cazări. Când căutarea funcționează dar nu găsește locații cartografiate, notificarea este plutitoare, neblocantă, timp de 2 secunde. După lista de cazări există opțiunea „Continuă fără cazare”.
- **QA:** JavaScript-ul browserului generat a fost validat. Testele simulate au confirmat liste mixte hotel/apartament/hostel/motel, centrare pe Sagrada Família, lipsa notificării la succes, notificarea temporară la zero și continuarea traseului la eroare. `tests_accommodation_recovery.mjs` a fost adăugat la `npm test` și poate fi rulat separat cu `npm run test:accommodation`. Rezultatele live și testele GitHub Actions nu sunt încă confirmate.

## Pocket AI — backend v173 / frontend 1.0.127 — 2026-11-02

- **Obiective turistice pentru întreaga țară:** noua cercetare Geoapify caută în limita națională verificată prin `place_id`, nu doar într-un cerc în jurul capitalei. Rezultatele nominale, cu coordonate și țara verificată, sunt combinate cu obiectivele Wikidata și diversificate pe orașe/regiuni, fără a promite o listă exhaustivă. Când lipsesc surse naționale, obiectivele din zona capitalei sunt etichetate explicit drept atare. Interogările Wikidata, Geoapify și datele generale ale țării sunt executate în paralel acolo unde sunt independente.
- **Localități:** Geoapify returnează coordonatele exacte ale obiectivelor găsite în zona localității (nu doar numele și adresa). Lista poate oferi „Traseu” pentru fiecare obiectiv; dacă nu există date validate, secțiunea afișează explicit indisponibilitatea.
- **Flux de călătorie:** de la fișa unei țări, după identificarea orașului/destinației se solicită mai întâi alegerea cazării, apoi mijlocul de transport; contextul țării nu mai este șters prematur când backendul returnează mai multe locații. Fluxul existent din fișa unui oraș rămâne compatibil.
- **Revenire contextuală:** utilizatorul poate reveni la fișa țării/localității din dialogul de destinație, selecția cazării sau din navigare, fără a repeta interogarea. Acțiunea „Creează traseu” se găsește atât deasupra imaginii cât și la finalul fișei.
- **Durate în hartă:** eticheta de durată folosește funcția existentă de formatare a zilelor, orelor și minutelor; exemplu `1773 min → 1 zi 5 ore 33 de minute`.
- **Regresii:** validarea sintaxei fișierelor backend și frontend, precum și a scriptului generat, a trecut. Simulările în JavaScript au confirmat distribuția obiectivelor în patru orașe distincte, filtrarea altor țări, ambele butoane de traseu, întoarcerea la prezentare și durata localizată. `tests_country_profile_regression.mjs` a fost extins și inclus în scriptul `npm test`. Rularea completă Node în CI, publicarea Cloudflare și testele live pe telefon rămân neconfirmate.
- **Fără modificări deliberate:** barei inferioare fixe, modurilor de traseu existente, filtrului de rețete și calendarului de evenimente.

## Pocket AI — backend v172 / frontend 1.0.126 — 2026-11-02

- **Prezentări geografice pe telefon:** fereastra de informații folosește secțiuni/carduri separate, paragrafe scurte, imagini mai mici, date rapide, orașe, obiective și surse la final. Se înlătură marcajul editorial „(d)” din extrasele Wikipedia. Navigația de jos rămâne fixă.
- **Țări:** datele rapide afișează capitala, moneda, limbile, suprafața și fusurile UTC din baza de date pentru țări, atunci când sursa este disponibilă. Nu se pretinde că populația are o valoare actualizată dacă nu există an de referință.
- **Orașe și obiective:** se caută puncte cu coordonate în Wikidata, legate explicit de țara cerută (P17), și se afișează sursa fiecărui obiectiv. În caz de lipsă a datelor Wikidata, Geoapify poate furniza obiective verificate din jurul capitalei, etichetate separat drept „zona capitalei”, fără a pretinde o listă reprezentativă pentru întreaga țară. Dacă nici acestea nu pot fi verificate, utilizatorul este informat, fără inventarea unor obiective.
- **Trasee:** obiectivele și orașele cu coordonate oferă acțiunea de traseu aferentă. Pentru țară ca întreg, butonul cere o destinație concretă, fără a naviga spre centrul geografic al țării. Orașele nu sunt confundate cu țările.
- **Internaționalizare:** noile titluri și etichete sunt disponibile în cele 10 limbi existente. Designul celorlalte module, cronologia variantelor de transport și corecțiile culinare nu au fost modificate.
- **Verificări efectuate:** sintaxa ambelor fișiere JavaScript și sintaxa scriptului generat al interfeței au fost validate. Este adăugat `tests_country_profile_regression.mjs` pentru verificări simulate; rularea efectivă a testului Node și comportamentul live al furnizorilor nu au fost confirmate.
- **De verificat pe telefon:** deploy Cloudflare, prezentare „Spania” (inclusiv obiective și surse), prezentare oraș (nu țară), deschiderea traseului unui obiectiv și aspectul la derulare.

## Pocket AI — backend v171 / frontend 1.0.125 — 2026-11-02

- **Regresie rețete tradiționale:** în teste reale de pe telefon, modelul rapid a confundat „ficat de vită (burtă)” cu burtă de vită și a propus cantități neverosimile (de ex. o cană de sare). Filtrul culinar v171 respinge confuzia ficat/burtă, burta de porc și cantitățile evident improprii de sare/piper/muștar, pentru ciorba de burtă tradițională; în caz de eroare, folosește rețeta sigură existentă fără al doilea apel AI. Variantele vegetariene ori reinterpretate rămân distincte și nu sunt înlocuite automat.
- **Transport – sortare cronologică:** variantele TfL se ordonează după **data și ora începutului întregii călătorii** (inclusiv mersul către prima stație), nu după plecarea primului vehicul. La ore de plecare egale, se preferă **sosirea mai devreme**; se folosesc timestampuri complete, inclusiv la trecerea peste miezul nopții. Același criteriu se aplică rezultatelor MOTIS și, defensiv, listei afișate în frontend. Sunt păstrate până la patru opțiuni, iar accesul către prima stație este verificat în continuare.
- **Teste de regresie:** `tests_route_count_recipe_network_regression.mjs` acoperă cronologia efectivă observată 22:04 / 22:34 / 22:26 / 22:56, egalitatea plecărilor cu sosiri diferite, trecerea de miezul nopții și reacția la „ficat de vită (burtă)” într-o rețetă tradițională. Verificări simulate ale Workerului: un singur apel AI, corecție locală, fără ficat; JavaScriptul generat a trecut testul sintactic.
- **Nu s-au schimbat:** modelul rapid, căutarea evenimentelor, logica de rezolvare a stațiilor, poziția navigației inferioare sau numărul de variante de transport.
- **Neconfirmat:** publicarea efectivă în Cloudflare și testul live TfL pe dispozitiv după v171/1.0.125. Nu se pretinde verificare live a orarelor din capturi.

## Pocket AI — backend v170 / frontend 1.0.124 — 2026-11-02

- **Observații din testele Android:** backend v169 / frontend 1.0.123 a răspuns la sarmale în **3,5 secunde** (Worker 3,2 s, AI 3,2 s, fără cercetare web); cererea de evenimente Oradea în decembrie 2026 a durat **7,0 secunde** (cercetare 4,2 s, AI 2,3 s), dar a inclus rânduri cu perioade necoroborate. Întrebarea cu „anul curent” era uneori interpretată ca obiectiv geografic.
- **Clasificare:** cererile de calendar de evenimente sunt excluse din căutarea GPS a unui obiectiv cu nume și din identificarea unei adrese. Expresia „anul curent” este transformată în anul calendaristic curent în interogarea web. Întrebările despre un eveniment singular continuă să folosească asistentul generalist.
- **Sursă pentru fiecare eveniment:** tabelul de evenimente este construit din titluri/pasaje ale surselor externe cu dată, an și localitate corespunzătoare; modelul AI nu mai poate adăuga rânduri inventate în calendar. Se extrag mai multe evenimente din pasaje de tip calendar, se elimină duplicatele și se sortează cronologic. Fiecare rând include un link către sursa sa, afișat de frontendul v1.0.124.
- **Viteză:** pentru listele de evenimente cu căutare web, construcția rândurilor este deterministă și nu necesită un apel suplimentar de generare AI. Cele trei motoare de căutare rămân opționale și paralele; limita comună de așteptare nu a crescut. Rezultatele sunt etichetate ca *neexhaustive*, iar datele din căutări trebuie confirmate de organizator.
- **Teste:** `tests_events_source_grounding.mjs` acoperă două formulări ale întrebării, sursele individuale, două evenimente găsite pe o pagină de calendar, deduplicarea și respingerea unei locații nerelevante. În simulări V8: 3 rânduri distincte din 4 rezultate, 0 apeluri AI și 0 interogări greșite de geocodare; codul HTML generat a trecut verificarea sintactică.
- **Neconfirmat:** publicarea efectivă în Cloudflare, comportamentul furnizorilor reali pentru o căutare amplă și numărul total de evenimente documentate din Oradea. Nu se poate promite exhaustivitate sau confirmare independentă doar din rezultate indexate.

## Pocket AI — backend v169 / frontend 1.0.123 — 2026-11-02

- **Cauză confirmată cu cronometrul de pe telefon:** cererile de 32,5 s și 59,6 s au petrecut 32,2 s și 54,9 s în apelul principal Workers AI; web/GPS nu explică latența.
- **Optimizare model:** generarea principală și traducerile din răspunsurile non-AI folosesc implicit modelul Cloudflare `@cf/meta/llama-3.1-8b-instruct-fast`, în loc de `@cf/meta/llama-3.1-8b-instruct-fp8`. Acest model este documentat ca variantă rapidă, dar viteza și calitatea trebuie confirmate în mediul live; nu presupunem automat o țintă de 3–5 s.
- **Revenire controlată:** se poate seta variabila Worker `POCKET_AI_TEXT_MODEL=@cf/meta/llama-3.1-8b-instruct-fp8` pentru întoarcere la modelul anterior; sunt acceptate exclusiv valori din lista explicită de modele. Nu se folosește o valoare furnizată de utilizator în prompt.
- **Diagnostic:** backendul include în `latency_breakdown.ai_model` modelul efectiv ales; frontend v1.0.123 îl arată la detaliile timpului de răspuns.
- **Testări:** sintaxa surselor și a JavaScriptului generat este validă. Simulările apelurilor reale prin Worker cu AI substituit confirmă modelul nou implicit, configurarea de rollback și un singur apel pentru o rețetă obișnuită.
- **Neschimbate:** logica traseelor, listele și componentele de interfață, limitele de evenimente și regulile de selecție a preparatelor. Workflowul `deploy-cloudflare.yml` lansează deploy la push pe main, dar nu am confirmat finalizarea și nici timpii live după deploy.

## Pocket AI — backend v168 / frontend 1.0.122 — 2026-11-02

- **Diagnosticul telefonului:** 79,5 s pentru sarmale tradiționale: GPS 0,0 s, cercetare web 0,0 s, primul apel AI 36,8 s, al doilea apel AI pentru corectarea rețetei 42,5 s. Corectarea a eșuat și a produs un mesaj de imposibilitate a verificării.
- **Rezolvare v167–v168:** la rețete nu se mai lansează al doilea apel AI pentru validarea ingredientelor. Dacă sunt detectate materiale neverosimile, pentru sarmale sau ciorbă de burtă uzuală în română este disponibilă o rețetă de rezervă convențională; pentru alte cazuri nesigure nu se inventează. O variantă vegană, vegetariană, de post sau reinterpretată nu este suprascrisă cu rețeta tradițională. Primul apel AI rămâne dinamic și acum are plafon de 620 tokenuri pentru rețetele obișnuite.
- **Testare fără furnizori live:** simulările pentru ambele rețete au returnat răspuns corect într-un singur apel AI și fără cercetare web. Testele de regresie existente au fost actualizate și includ verificări pentru variante culinare explicite.
- **Limitare:** primul apel AI poate dura încă zeci de secunde. Îmbunătățirea totală trebuie măsurată în Cloudflare după publicare. Nu s-a schimbat modelul AI fără test comparativ, iar frontendul rămâne v1.0.122.

## Pocket AI — backend v167 / frontend 1.0.122 — 2026-11-02

- **Confirmed phone latency root cause:** 79.5 s for traditional Romanian sarmale: 0.0 s GPS, 0.0 s web, 36.8 s primary Workers AI generation, 42.5 s second recipe correction. The second inference still returned a recipe validation failure. These values came from the user's live frontend timing panel.
- **Backend v167:** removes the second AI correction call on culinary quality failure. For the repeatedly problematic traditional sarmale and beef tripe soup, a deterministic conventional recipe fallback is used when the model's output is rejected. This is a limited safety fallback, not a global rule for world cuisines. Other unverified recipe ingredients are not blindly delivered.
- **Primary generation:** first AI call remains necessary for dynamic recipes. It has a smaller 620-token ceiling for ordinary recipe questions, a more focused sampling temperature, and excludes a duplicated last user message in history. This may help, but no real latency improvement is claimed without measurements.
- **Diagnostics:** the expandable timing panel remains in frontend 1.0.122; `recipe_fallback_used`, `recipe_correction_ms=0` and estimated AI calls in backend response explain when a deterministic safety fallback was used.
- **Regression tests:** existing `tests_route_count_recipe_network_regression.mjs` now simulates incorrect ingredients in both sarmale and beef-tripe soup and asserts one model call per request; other tests were adjusted to the v167 generation parameters.
- **Still unresolved:** the first AI model call alone took 36.8 s in the supplied live measurement. Reducing duplicate inference is not enough to reach the 3–5 second goal. Next investigate/model-benchmark inference speed and output length on live Cloudflare; avoid claiming the Worker or UI can fix intrinsic model latency without evidence. Cloudflare deployment and GitHub Actions outcome have not yet been confirmed.

## Pocket AI — backend v163 / frontend 1.0.119 — 2026-11-02

- **Cercetare web:** un singur buget de colectare a furnizorilor (6 s general / 7 s evenimente), cu răspuns anticipat când există suficientă evidență de la furnizori independenți. Apelurile de căutare rămân paralele; pagina originală și generarea AI au timpi separați. Sursele care nu sosesc la timp pot lipsi: lista nu este garantat exhaustivă.
- **Rețete:** întrebările culinare independente nu mai așteaptă GPS în frontend și nu mai trec prin verificarea generalistă redundantă a răspunsului; rămâne verificarea țintită a ingredientelor. Istoricul transmis modelului pentru rețete uzuale este redus la ultimele patru mesaje.
- **Diagnostic:** API raportează `version: v163`, `research_elapsed_ms`, `ai_execution_ms` și `latency_breakdown`, inclusiv corecția propozițiilor. Frontend 1.0.119 înregistrează în consolă `total_ms`, `gps_ms` și `backend_round_trip_ms`, fără să înregistreze textul întrebării.
- **Teste:** `tests_request_pipeline_regression.mjs` verifică identificarea rețetelor, codul JavaScript generat, măsurătorile și cazul în care doi furnizori au rezultate, iar al treilea este blocat. Testele rulează automat în workflowul generalist.
- **Neconfirmat:** publicarea în Cloudflare, timpii reali de răspuns și completitudinea evenimentelor. Acestea necesită teste live; modificarea codului nu reprezintă dovada unei îmbunătățiri măsurate.

## Pocket AI — backend v154 / frontend 1.0.118 — 2026-11-02

Rezultatele Android au scos în evidență trei regresii: evenimentele din Oradea au eșuat uneori cu browser `Failed to fetch`; o cerere cu trei variante de transport a afișat patru; o rețetă de sarmale a recomandat „frunze de lemn sau țelină”.

- **Trasee**: backendul parsează acum numărul explicit cerut (1–4, numerale românești și engleze), folosind această limită la alegerea alternativelor. Frontendul păstrează numărul din întrebarea inițială prin dialogul Asistent → Transport public și prin „Actualizează plecările”. Nu sunt inventate alternative când furnizorul are mai puține. În HTML-ul generat de frontend, expresiile regulate sunt escapate corect și testate după generare (regresie observată și remediată înainte de lansare).
- **Rețete**: promptul de gătit cere ingrediente comestibile, tradiționale și o metodă compatibilă cu preparatul. Pentru răspunsuri evident neverosimile despre foile de sarmale, există o singură încercare suplimentară de reformulare și validare; dacă rămâne neverosimilă, nu se livrează instrucțiunea greșită. Rețetele obișnuite păstrează răspunsul rapid într-un singur apel AI. Aceasta este o verificare de calitate, nu un filtru care limitează categoriile de întrebări.
- **Evenimente / rețea**: etapa de cercetare pentru evenimente folosește limite mai scurte la apelurile paralele și context de surse mai concis, pentru a reduce probabilitatea întreruperii. Dacă browserul primește un eșec de conexiune, interfața afișează mesaj lizibil și controlul „Reîncearcă întrebarea” declanșat de utilizator, fără repetarea automată a unui POST costisitor. **Cauza exactă a mesajului `Failed to fetch` nu este confirmată** fără loguri live/Network DevTools: poate fi conexiune, CORS, expirarea unei execuții sau indisponibilitatea Workerului. Nu marca evenimentele ca funcționale până la test live.
- **Teste**: `tests_route_count_recipe_network_regression.mjs` introdus și workflowul `.github/workflows/test-generalist-mixed.yml` extins. Verificări izolate V8: cod sursă compilabil, HTML JavaScript generat compilabil, parsare 3/2/1 variante, păstrare prin UI, controlul ingredientelor, limitele de cercetare și reacția la eroare au trecut.
- **De verificat după deploy Cloudflare**: evenimente Oradea decembrie 2026 cu tabel datat, linkuri și fără eroare de conexiune; „Vreau trei variante cu transportul public până la West Dulwich, Londra” exact 3 (sau mai puține când există numai atâtea variante reale), inclusiv după Actualizează plecările; rețeta de sarmale fără frunze nepotrivite, cu timpi autentici și măsurarea latenței.
- **Neconfirmat**: publicarea în Cloudflare, starea GitHub Actions și calitatea rezultatelor furnizorilor live. Traseele mixte internaționale au în continuare nevoie de provider autorizat.

## Backend v153 / frontend 1.0.117 — 2026-11-02

- Evenimente: răspunsurile cu liste de spectacole, concerte și festivaluri sunt transformate în `structured_list.type=events` cu rânduri datate, sortate cronologic. O interogare pentru o lună anume exclude evenimentele strict din alte luni, dar păstrează evenimentele care traversează intervalul (ex.: târg 27 noiembrie–26 decembrie). Orele existente sunt preluate fără inventare. Evenimentele fără dată confirmabilă nu sunt prezentate drept program verificat.
- Frontend: afișare tabelară responsive în fereastra suprapusă de răspuns, coloane pentru dată/oră și denumire/loc; listele structurate vor putea folosi același renderer. Linkurile la sursele găsite sunt afișate ca piste de verificare, nu ca dovezi pentru fiecare eveniment. Alte tipuri de liste structurate au nevoie de adaptări separate.
- TfL: elimină alternativele care au aceeași plecare/sosire și aceeași semnătură vizibilă; variantele cu ore diferite sunt păstrate. În cărțile opțiunilor se văd și mijloacele/stațiile intermediare. Ora din antet reprezintă începutul întregii călătorii, incluzând accesul pietonal; îmbarcarea rămâne afișată separat.
- Rețete culinare: cererile obișnuite fără cercetare web folosesc un system prompt mult mai scurt, fără renunțarea la ingredientele, cantitățile, pașii și siguranța preparării. Câmpul de diagnostic `ai_execution_ms` permite comparații reale de latență. Nu se promite o anumită reducere înainte de măsurători.
- Prezentări geografice: după identificarea țării, adaugă monedele oficiale și limbile oficiale din setul deschis mledoze/countries, cu cache Worker pe 24h și afișare doar dacă furnizorul răspunde. Pentru orașe, codul țării se determină prin geocodificare, nu prin GPS-ul utilizatorului. Datele despre limbi nu reprezintă o listă exhaustivă a tuturor limbilor vorbite local. Set de date: https://github.com/mledoze/countries (ODbL / atribuire).
- Regresie: `tests_events_transport_facts_regression.mjs` și actualizarea workflowului `.github/workflows/test-generalist-mixed.yml`.
- Verificări efectuate separat: sintaxă backend/frontend, filtrare calendaristică și evenimente peste limita lunii, alternativa TfL duplicată, metadate ISO simulate (România: RON, română), integrare HTML. GitHub Actions, API-urile externe, performanța reală și publicarea Cloudflare rămân neconfirmate.

## Backend v152 — 2026-11-02: ordonare liste și verificare West Dulwich

- Ordonarea cronologică nu mai depinde de cererea explicită „în ordine cronologică”: listele numerotate și cu marcatori sunt sortate după datele calendaristice detectate, inclusiv când data este în interiorul descrierii. Intrările identice cu aceeași dată sunt eliminate. Instrucțiunile secvențiale din rețete și navigație nu sunt reordonate.
- Selecțiile generale respectă în continuare ordonarea proprie domeniului: plecări după oră, localuri în apropiere după distanță, răspunsuri generale după relevanță; fără un criteriu sigur nu impunem ordine artificială.
- Pentru cereri de transport către locuri precum „West Dulwich, London”, backendul caută mai întâi stația prin TfL, inclusiv când utilizatorul omite cuvântul „station”. Căutarea secundară cere o potrivire exactă a numelui și nu poate înlocui destinația cu creșe/magazine.
- Rețetele cu blocuri de ingrediente identice repetate sunt curățate înainte de afișare, fără să fie deduplicați pașii de gătire.
- Teste adăugate în `tests_response_lists_station_regression.mjs` și workflowul `test-generalist-mixed.yml` extins.
- Verificări izolate ale sintaxei și formatării: trecute. Încă necesare: rezultatul GitHub Actions, publicarea în Cloudflare, test live TfL West Dulwich, audit surse legislative și confirmarea pe Android. Nu considera traseul West Dulwich rezolvat înaintea testului cu orare reale.

## Work in progress — backend v151 / frontend 1.0.116 (2026-11-02)

- Fixed 34 under-escaped regular-expression tokens in the frontend Worker HTML template, affecting Wikipedia text and speech transcript normalization. This specifically addresses the missing letter “s” (e.g. “cunoscută”).
- Generalist research no longer depends only on a question mark or a fixed subject category; explicit searches work across subjects. International legal queries use the multi-language country table. Source-aware rules added for political news and detailed culinary recipes.
- Journey durations are displayed in minutes, hours/minutes, and days/hours/minutes across ten languages without changing internal route timings. International mixed itinerary legs retain departure and arrival time zones.
- Optional adapter for a licensed/authorized MOTIS v6 route provider (`MOTIS_API_BASE_URL`) accepts verified walking + train/subway/bus/coach/ferry legs, validates times/cancelled services and maps to existing transit UI. No provider configured by default. Transitous public API is explicitly not used because its usage policy prohibits commercial use. This is not a complete international flight itinerary planner.
- Added focused tests: `tests_generalist_mixed_regression.mjs` and `.github/workflows/test-generalist-mixed.yml`. CI outcome and Android validation still require confirmation; do not mark production deployment or international end-to-end routing verified.
- Local TfL and existing driving route calculation is preserved. International itineraries remain unavailable until a suitable permitted routing service is connected and tested.

## 2026-11-02 — Backend v150 / frontend 1.0.115 (partial feature update)

Wikipedia summary endpoint integration (no paid provider), assistant encyclopedia overlay, destination selection on route creation, accommodation categories and tourist-centre intent, optional accommodation prompt after route response. Existing local business category expansion retained. Live international air/rail/ferry itinerary verification, lodging availability and comprehensive small business coverage remain outstanding. Previous navigation accepted by user; deployment and test verification pending.

## 2026-11-01 — Backend v147 / frontend 1.0.114

Validare a obiectivului înainte de alegerea transportului; TfL pentru stații, Geoapify pentru alte obiective; numele uzuale de stadion sunt căutate cu denumirea oficială, fără coordonate introduse manual. Nu se acceptă un rezultat îndepărtat și fără legătură cu cererea. Distanta verificată controlează afișarea modului pietonal. Adăugate teste dedicate pentru Arsenal și păstrarea căilor TfL. Problema preexistentă Brave Search din testul general rămâne separată.


## Frontend 1.0.112 — dialoguri generale pentru opțiuni și liste

Listele de opțiuni care nu încap confortabil în conversație sunt mutate într-un dialog suprapus cu închidere și revenire. Se păstrează elementele interactive originale și bara inferioară. Stilurile roșii din 1.0.111 rămân incluse. Testare vizuală pe telefon necesară.

## v1.0.111 — butoane roșii uniforme (2026-11-01)

Butonul Acasă, în toate secțiunile, și panoul extensibil Transport ales folosesc acum același gradient roșu, chenar și umbră ca Selecții rapide. Butoanele Acasă și Selecții rapide au lățimi egale și înălțimi coordonate. Nu se modifică backend-ul sau logica traseelor.

## UI styling update — frontend 1.0.110 (2026-11-01)
Home buttons in all views match Quick Selections gradient, equal-width paired actions sized to longest label; selected transport details in the route map use the same visible gradient. No route or backend logic changed.

v146 / frontend 1.0.109 — new museum/park/zoo quick searches, combined bars/cafes/pubs, button styling and persistent walking directions. GPS-backed 5km searches; no invented results. Live QA pending.

# Version log

## 2026-11-01 — Backend v143 / Frontend 1.0.108

- Generic chain name ("Decathlon") presents up to eight verified nearby branches when multiple locations are available, with the first four shown immediately. Qualifiers (e.g. "Lakeside") still narrow the result; no location is invented.
- TfL itineraries retain the final destination POI and support a separate on-demand pedestrian map route from the last non-walking vehicle alighting stop to that POI. The live backend verified a 596 m final walk to Decathlon.
- Restaurants no longer automatically absorb cafés/tea rooms, fast food, pubs or bars. Café query is kept separate; grocery search includes convenience shops as well as supermarkets.
- In live public-area fixture around West Thurrock: 40 restaurant and 40 café results with no identical place in both; grocery sample included Lidl, Longdan, Londis, Tesco Express and other markets.
- Dedicated destination, last-mile and category fixture tests pass; full legacy suite still reports a separate Brave/news test failure. Do not claim comprehensive green CI until that separate discrepancy is investigated.
- Frontend 1.0.108 preserves fixed bottom navigation; new final-mile button uses verified stop and POI geometry. Live in-app visual validation remains to be performed.


## 2026-11-01 — Source audit, backend v142 + frontend 1.0.105

- Verified the exact file tree on `main`. Every `tests*.mjs` is used by `npm test`; the two Wrangler configs and GitHub Actions workflows are active configuration and must not be deleted.
- Removed the obsolete `SHA256SUMS.txt` file: its digests described earlier code and documentation, not the current release. Updated both README files; the history remains intact.
- Live GitHub Actions run 41320428179: Cloudflare v141 resolved all three Decathlon name forms by Photon and retained a working transit route; `London Liverpool Street` still failed during station resolution.
- Backend v142 reads TfL `StopPoint/Search` results using `SearchMatch.name`, validates the operator station and uses the matched ID for public-transport routing. The historical v141 run is **not** proof of v142 live success.
- `tests.mjs` no longer pins obsolete backend v136; the Liverpool Street fixture now uses the actual TfL `name` field. The named-venue and transit regression tests remain part of the test suite.
- Rule for routing: the place name entered by the user is the primary lookup key. Terms like "Street" inside an official station name must not be used alone to force a street-address category. Provider-verified coordinates or a clarification are required before navigating.


## 2026-10-31 — backend v114 + frontend 1.0.83
2026-10-31 — backend v114 / frontend 1.0.83: expanded Romanian local food, market and pharmacy intent; nearby 'în jurul meu'; removed automatic chat-module handoff; exposed New conversation in module conversation header. Static inspection only; automated/live regression tests pending.


## 2026-10-28 — Frontend v1.0.33 + backend v89
- Corrected frontend `APP.version` from 1.0.32 to 1.0.33.
- Kept `CLIENT_CONFIG.version` at 1.0.33.
- Kept the known existing backend endpoint `https://lifewise-ai-api.kokocf.workers.dev/api/chat`; no speculative endpoint change.
- Preserved backend v89 source unchanged.
- Added explicit Wrangler configurations for the existing frontend and backend Worker names.


## 2026-10-28 — Frontend v1.0.34 + backend v90 (prepared replacement)
- Frontend: results panel fills the available mobile sheet; result list scrolls independently; added layered gradients, inset highlights, and depth/pressed states to the results surface and controls.
- Backend: added a distinct `pub` search category ahead of the general restaurant category; separated Geoapify category classification and Photon filtering so pub/bar/biergarten results are not intentionally mixed into restaurant searches.
- Preserved API endpoint, GPS payload handling, 5 km radius, routing, and existing provider architecture.
- Validation: syntax checks and static checks performed before packaging. Live provider result quality and Cloudflare deployment still require runtime testing.

## 2026-10-30 — Backend v96 + Frontend 1.0.48
- Rebuilt from the latest `main` branch snapshot fetched directly from GitHub; version numbers in previous README files were not used as source-of-truth.
- Backend: parallel Exa, Brave Search and Tavily adapters using `EXA_API_KEY`, `BRAVE_API_KEY`, and `TAVILY_API_KEY`.
- Provider failures are isolated; successful providers continue to contribute results.
- Canonical URL deduplication removes common tracking parameters; excerpts and provider provenance are merged.
- Added per-provider diagnostics to `web_search_diagnostics.providers`.
- Strengthened grounding instructions for jurisdiction, official primary sources, publication dates and limitations of search snippets.
- Frontend: version identifiers only updated to 1.0.48; no UI or behavior changes.
- README_RO.md, README_ROMANA.txt and VALIDATION.txt rewritten to match the actual delivered code and exact upload list.
- Automated mock tests and syntax checks pass; live Cloudflare API validation remains pending deployment.

## 2026-10-31 — Backend v108 + frontend 1.0.77
- Dedicated Open-Meteo forecasts; replace city on follow-ups and preserve day, never infer temperatures with the language model.
- Weather context survives client history truncation, clears with new conversations/topics and is restored with archived chats.
- Validate dates, timezones, units, missing/null values and provider failures. Source attribution and retrieval time included.
- Merge repeated Paris settlement labels with equivalent administrative tokens while retaining geographically distinct towns.
- Add missing tests_reader.mjs and new tests_weather.mjs to match npm test; include README.md and synchronized Romanian documentation.
- Validation: automated mocked backend/client regression tests and syntax checks pass. Live Open-Meteo HTTP 200 verified. Physical phone QA remains pending.

## 2026-10-31 — Backend v109 + frontend 1.0.78
- Based on GitHub main 3531b287807da5f0b5bdef136c2f740f98048e1f, matching v108/1.0.77 source hashes.
- Unified pedestrian quick/chat intent; GPS confirmation resumes a pending route. Recover route intent from user history without assistant geography.
- Local name/category search for unqualified shopping centres before constrained geocoding; explicit country retains worldwide lookup.
- Provider street instructions with map, exact selected hotel coordinates, and user-activated Google Maps navigation links.
- Backend module recommendation and frontend handoff preserve conversation, GPS and generation without reset/archive.
- Preserve v108 weather behavior. Add missing client/weather tests plus route regressions; update documentation.
- Validation: mocked backend/DOM regression suites and generated client syntax pass. Real Geoapify responses and phone navigation still require post-deployment verification.

## 2026-10-31 — Backend v110 + frontend 1.0.79
- Based on GitHub main e718d609971995e7393661eaf8d8dd661eb31da5, matching uploaded v109 source hashes.
- Normalize metric unit casing instead of rejecting valid provider-style distance_units: meters.
- Preserve retry context after route errors; full destination clarifications replace repeated names and do not fall through to the LLM.
- Separate trailing town qualifiers from shopping-centre name validation. Handle legacy pending:null route contexts.
- Add controlled route diagnostics and regression fixtures for lowercase/uppercase metric units, incompatible units, and failure -> destination clarification -> retry.
- Existing weather, place, GPS, client, navigation-link and module-handoff regression suites pass; syntax checks pass. Live post-deployment route check pending publication.


## 2026-10-31 — Backend v111 + frontend 1.0.80
- Based on GitHub main b3880eb61a8c56b3bc2ad036497edde143cc8a63, deployed v110/1.0.79.
- Compute supported balanced/short pedestrian choices plus an explicitly requested waypoint route; deduplicate identical geometry and isolate individual failures.
- Preserve destination/profile during waypoint name, numbered-choice and precise-address clarifications. Form sends structured waypoint intent in all ten UI languages.
- Compact selector synchronizes selected geometry, street directions and navigation; Google Maps URLs retain the chosen waypoint.
- No walking traffic/safety/quietness claims or motor-vehicle-only avoidance settings; disclose a single distinct result or failed waypoint calculation.
- Normalize known English stairs/crosswalk phrases in Romanian; retain floor numbers and street names.
- Backend/client tests and generated-script/syntax checks pass; live deployment validation recorded after publication. Physical phone QA remains necessary.


## 2026-10-31 — Backend v112 + frontend 1.0.81
- Replace the waypoint form with automatic pedestrian access discovery and a simple repeat-search action; retain same endpoints and clear old waypoint constraints.
- Discover mapped footpaths/railway entrances, calculate bounded walking alternatives, reject detours/private access/ignored waypoints and collapse substantially overlapping corridors.
- Require OSM bridge geometry matching before labeling a route as using a footbridge; isolate optional provider failures.
- Show selected blue / alternative grey geometries; choosing a path synchronizes directions and Google Maps navigation.
- Keep all ten UI languages and existing weather/GPS/hotel/shared-chat regressions. New automatic-alternative regressions and generated client syntax pass.
- Live public-place route validation follows deployment; physical phone QA remains necessary.


## 2026-10-31 — Backend v113 + frontend 1.0.81
- Label automatic routes by their number and differing provider street names instead of common approach roads or generic footbridge labels.
- Live v112 validation between public Grays Station and Lakeside found automatic Mill Lane/Mayflower Road walking geometry; discovery and both Worker deployments succeeded. Device-origin quality still requires phone QA.


## 2026-10-31 — Frontend 1.0.82 (backend v113 unchanged)
- Primary route-follow action stays in Pocket AI, with explicit GPS start/stop, one live marker, map following/recenter and approximate remaining distance.
- Report low accuracy/stale GPS/off-route states; clean watches/timers/markers on stop, close, view/route change and reset; ignore late callbacks.
- Keep Google Maps as a separately labeled optional external link. No new tabs or app handoff from the primary action.
- Foreground visual following only: no voice, automatic maneuver selection, arrival confirmation or automatic rerouting.
- Mocked actual-client GPS/Leaflet lifecycle tests and all existing backend/client suites pass; generated-script/syntax checks pass. Physical phone GPS QA remains necessary.


## 2026-11-01 — Backend v128 + frontend 1.0.97 (manual-update package)
- Based on main 9fca0a7f1e32284250c57322ba4d4cac1b78e778; preserve v127 transit destination validation and the final Londra/London UI clarification.
- Retain exact first boarding stop ids, coordinates, line, indicator and supplied direction; resolve missing coordinates only by an operator stop id.
- Selecting a journey requests a verified pedestrian route to its boarding stop and opens the existing in-app map/navigation controls. Keep the selected itinerary on the map and remain in the current section.
- Validate endpoint/mode, check walking time plus the five-minute departure margin, reject stale selection responses and disclose missing stops/times.
- Support both quick-selection and chat/reader entry points, all ten UI languages, and structured walking intent even when international stop names contain bus/rail terms.
- Synchronize APP and CLIENT_CONFIG to 1.0.97. All automated suites and syntax checks pass. Live deployment/phone QA pending manual upload; no new global timetable or closure provider added.


## 2026-11-01 — Backend v129, frontend 1.0.97 unchanged

- Fix the exact assistant test request: retain Victoria Station in central London, rather than geocoding “comun” or London alone.
- Parse the destination independently of transport mode, city qualifiers and comparison instructions; ask for a destination when only an origin is supplied.
- Correct overescaped regex boundaries in operator station lookup and name validation.
- Add end-to-end mocked provider tests for Romanian/English chat requests, verified station id routing and missing destination.
- Publish directly to GitHub under the user's confirmed update workflow.


## 2026-11-01 — Backend v130, frontend 1.0.97 unchanged

- Recognize “primul mijloc de transport” and “prima stație de autobuz” as boarding access within a transit trip, ahead of walking/driving dispatch.
- Preserve Lakeside from the immediately relevant user history; reject stale trip recovery after another topic.
- Keep the final destination distinct from the first boarding stop. Missing destination asks for clarification without global stop geocoding.
- Extend mocked integration tests with both exact screenshot turns, actual itinerary boarding-stop selection, missing GPS and topic boundaries. All suites and syntax checks pass.


## 2026-11-01 — Backend v131 + frontend 1.0.98

- Replace the long first transport reader with an accessible three-column journey step table (step, action, local time), preserving station and line names. All ten UI languages have table and return controls.
- Keep compact alternatives with departure/arrival, boarding station, access walk and transfer count. Repeated departures along one corridor no longer hide a distinct route; retain the shortest boarding walk among returned feasible options. No Grays service is fabricated or forced.
- Add a visible back-to-options button to boarding-access maps. Closing the map also returns to cached journey options without repeating GPS/provider calls.
- Remove BODS/RTT checks and unrelated vehicle lists from the itinerary text, retaining structured diagnostic metadata. Fix literal newline escapes and show short clock times.
- Synchronize frontend identifiers to 1.0.98. Tests cover semantic tables, automatic first-reader data readiness, cached return, corridor diversity, short-access retention and existing routing/navigation.


## 2026-11-01 — Backend v132, frontend 1.0.98 unchanged

- Preserve venue and city in “în Tilbury la restaurant Zani” and “la restaurantul Zani din Tilbury”, without treating “ce opțiuni am” as part of the destination.
- Walking/driving and public-transport geocoders now reject named venue matches that do not also match the explicitly requested town. Missing matches ask for details; no unrelated restaurants are substituted.
- Include public transport in the mode clarification and retain the final destination across short mode replies, using structured route context or the immediately relevant user history.
- Extend natural travel-intent wording and recognize inflected transportul public/metroul forms.
- Add mocked integration tests for both screenshot word orders, sequential walking and transit replies, fresh/history-based context, rejected wrong-country same-name restaurants, and an explicit foreign-city destination. All eight suites and syntax checks pass.


## 2026-11-01 — Backend v133 + frontend 1.0.99

- Add a three-button walking/public transport/driving mode table in chat and answer reader, localized in all ten UI languages. Send the selected mode as structured data, retain the final destination, request GPS and reject obsolete controls. Typed mode answers remain supported.
- Resolve named places missing from geocoding by simplified name, then a named Places search inside the explicitly resolved town. Do not substitute the phone's town for an explicit foreign destination.
- When EXA_API_KEY is configured and map POIs are missing, require address agreement from two distinct domains and map confirmation of house number, street and locality before using returned coordinates. No coordinates are inferred from prose and origin GPS is not sent to web search.
- Use the same resolver for pedestrian/driving and public transport. If a named town is already known, ask for street/postcode rather than requesting the same town again.
- Tests cover click-to-backend flow in multiple languages, actual chat payload and GPS intent, missing-map-POI fallbacks, address agreement/conflicts, inadequate geocodes and shared transit resolution. All ten suites and syntax checks pass. The live restaurant route still requires phone/provider validation after deployment.


## 2026-11-01 — Backend v134, frontend 1.0.99 unchanged

- Classify travel destinations into street/postcode addresses, named POIs and geographic places. Keep category, business name and explicit locality separate.
- Support store, restaurant, cafe, accommodation, pharmacy, museum, park, healthcare, education and entertainment prefixes; names with explicit towns also work without a category.
- Reject generic “Magazin” matches and same-name streets for a named-store request. Verify street, house number and locality for an explicit address, including common street abbreviations.
- Route named fallback searches to the appropriate provider category, or a broad named-POI search when category is unknown, inside the explicit town. Preserve station-specific and shopping-mall handling.
- Tests reproduce both Europa/Grays screenshot formulations, city-first phrasing, typed walking continuation, rejected foreign results, rejected same-name streets, town-bound fallback, exact addresses and transit. All eleven suites and syntax checks pass. Real provider/store validation remains separate.


## 2026-11-01 — Backend v135 + frontend 1.0.100

- Reproduce the missing Zani destination in the live UI using a public origin.
- Replace the single-town gate with ranked town candidates; broaden restaurant POI search to catering and rely on the verified spatial search area when town labels vary.
- Replace the two-domain address consensus gate with ranked address evidence, map house/street/locality verification and normal ambiguity choices.
- Request bounded page text as well as highlights to retrieve addresses that snippets omit. Add count/status diagnostics without query, origin, keys or page contents.
- Automated suites pass; live post-deployment validation is pending.


## 2026-11-01 — Backend v136, frontend 1.0.100 unchanged

- Live v135 tracing confirmed: the web request succeeded and supplied address candidates, but no house-level map match was usable.
- For towns explicitly resolved to Great Britain, query the public FSA establishment directory by business name and town to obtain the named business address and recorded coordinates when the general geocoder omits it. No business/location names are hardcoded.
- Do not expose ratings or other unrelated fields. Directory failures remain isolated and existing named-POI/web resolution continues. This directory covers UK food establishments; it is not worldwide coverage.
- Add fixture coverage for a directory result and its coordinate/source mapping. Live validation pending deployment.

## 2026-12-06 — UI 1.0.174 / APK 501995 / API v211 — transport, rezultat parțial
- Bază APK 501994 (`ae4c9bfb`) inclusă; fără revenire la sursa main mai veche.
- Reparat contractul etapelor pietonale/transferurilor GTFS și prioritatea îmbogățirii rail/road. Mesaje corecte pentru zboruri locale/neconectate; anulare portabilă Workers.
- APK semnat din `9043a5ae432f4bca0fb98439530c8de14cd3032b`: https://github.com/kokocf-ui/myPocketAi/releases/download/education-test-47666658061/myPocketAI-signed-education-test.apk . Build și browser mobile trecute; recuperare release 47667206351 după 403 la crearea tagului în Actions.
- API v211 din `fe9aa52116c014e3ddd11fa20a88d0ddeae08935`, verify-only 47667867248 success. Live: Oradea 4 complete; Cluj–Brașov 2 rail + 3 road complete.
- Aerian/internațional încă parțial: 1 zbor candidat, 0 complete, limita Free 50 subrequests încă atinsă și MOTIS internațional neconectat. Fără abonament nou, fără promisiune de acoperire completă, fără test fizic. Detalii în VERSION_JOB_AUDIT.md / AGENTS.md.

## 2026-12-07 — UI 1.0.183 / fără APK nou / API v212 neschimbat — a doua lucrare fixă BAC/EN + inventar universitar
- Sincronizare: fast-forward pe ramura de lucru peste ultimele implementări (inclusiv livrarea APK 502003/UI 1.0.182). Lucrat pe versiunile corecte: backend v212, frontend sursă curentă; conținutul de date rămâne în JSON-urile lazy (Faza 2b), fără pachete noi în bundle.
- BAC română: a doua pereche de lucrări fixe per profil („Vocea din cabinetul de radio” original / *Moara cu noroc* autentic; III: Bacovia real, comedie umanist), 150 → 159 itemi, `simulation.papers` cu două carduri per profil.
- EN română: a doua lucrare fixă („Bubico” autentic / „Muzeul din sertar” original), 110 → 128 itemi, 38+32+20+10 / 120 min.
- Inventar universitar RO: UBB Drept/Litere, UAIC Informatică, UPB ACS/CTI, UVT Informatică adăugate cu criterii confruntate (2026) și stări explicite; bibliografie 55 resurse, 12 mapări; „Stadiu inventar” în UI. UMF Cluj/Carol Davila candidați fără resurse.
- Teste: test:exams (45 bănci / 3.988 itemi, mocks 100 p pe toate lucrările), literatură, pachete, boot, profil, traducere, universitate, bibliografie, snapshot Android + paritate APK gate — PASS local. Catalog UI 64.905 șiruri regenerat. Fără AI live/deploy/APK; browser suites pe CI. Detalii: EXAM_RO_2027_ALIGNMENT.md / UNIVERSITY_RO_INVENTORY_2026-12-07.md.

## 2026-12-07 — UI 1.0.184 / fără APK nou / API v212 neschimbat — materiale de admitere (4 bănci)
- Patru bănci de antrenament originale pentru probele scrise de admitere (`RO/university-philosophy|computing|math|physics`, 128 itemi): raționament logic UBB Drept, grile C/C++ UAIC/UVT, matematică UAIC/UPB P1/UVT, fizică UPB P2 — după structurile verificate din paginile/subiectele oficiale 2026 (legate în bănci), cu micro-lecții și modele cronometrate. Se încarcă automat în fluxul Admitere al hub-ului.
- Inventar: 4 contexte la „material implementat/testat”; Școala profesională SCOASĂ din plan (decizie utilizator). 49 bănci / 4.116 itemi în test:exams; catalog UI 64.948 șiruri; snapshot + gate Android PASS; fără AI/deploy/APK. Detalii: EXAM_RO_2027_ALIGNMENT.md / UNIVERSITY_RO_INVENTORY_2026-12-07.md.

## 2026-12-07 — UI 1.0.185 / fără APK nou / API v212 neschimbat — finalizare RO: băncile UMF (2 bănci noi)
- Două bănci noi pentru probele de medicină (`RO/university-biology|chemistry`, 40+40 itemi ORIGINALI): biologie (celulă, genetică, anatomie, ecologie) și chimie organică (hidrocarburi, compuși cu oxigen/azot, polimeri) — repere UMF Iași 2026 (120/120, A–E), UMF Cluj (teză unică 2h bio+chimie organică, din presă), UMF Carol Davila (proba scrisă 26.07.2026, comunicat oficial umfcd.ro).
- Bibliografie: 56 resurse / 14 mapări — `umfcd-medicina` (sursă identificată, comunicat oficial confruntat) + `umfcluj-medicina` (candidat, izolare față de bibliografia Iași verificată de teste întărite). Toate cele 6 domenii aprobate au material de probe sau criterii confruntate.
- 51 bănci / 4.196 itemi în test:exams (6 suite PASS); catalog UI regenerat; snapshot + gate Android PASS (UI 1.0.185); admissions/literature/boot PASS. Fără AI/deploy/APK. Detalii: EXAM_RO_2027_ALIGNMENT.md / UNIVERSITY_RO_INVENTORY_2026-12-07.md.

## 2026-12-07 — UI 1.0.186 / fără APK nou / API v212 neschimbat — două modele fixe per admitere + secțiile maghiare
- Cele 6 bănci de admitere (`RO/university-*`) trec la 48 de itemi fiecare, cu `simulation.papers`: **Modelul 1 și Modelul 2** a câte 24 de itemi fixi (grilă, 60 min, 24p), echilibrat pe capitole; antrenamentul aleatoriu rămâne pe 24 de puncte.
- Bancă nouă `RO/bac-romanian-hu` — BAC română pentru secțiile cu predare în limba maghiară: două lucrări fixe după modelul oficial CNCE (Edupedu, 180 min, 30+30+30+10p) și programa OM 6.177/2024 anexa 2 (cele șapte teme oficiale); 28 de itemi (16 eseuri + 12 grile recapitulare); pathway `RO:bac:romanian-hu`.
- Bibliografie: 60 de resurse — `bac-hu-model-2027`, `bac-hu-programme` (OM 6.177/2024), `ubb-fmi-math-2026` (culegerea oficială de grile mate, PDF gratuit), `ubb-fmi-info-2026`. Varianta EN pentru secțiile maghiare rămâne nestructurată din sursă → nefăcută explicit.
- 52 de bănci în test:exams (6 suite PASS); gate-uri build/lazy/ui-catalog/admissions/literature/boot/Android (UI 1.0.186) PASS. Fără AI/deploy/APK. Detalii: EXAM_RO_2027_ALIGNMENT.md.

## 2026-12-07 — UI 1.0.186 (continuare) / API v212 neschimbat — UMFCD + Anexa XI UPB REZOLVATE, EN hu renunțat
- **UMFCD rezolvat**: Regulamentul de admitere (Senat 22.01.2026) + Tematica oficială a Facultății de Medicină 2026 confruntate direct din umfcd.ro și integrate (Biologie obligatorie manual cl. XI Corint + Fizică SAU Chimie organică 60+40 grile; bibliografia de chimie exactă). Resurse `umfcd-tematica-2026`, `umfcd-regulament-2026`; `umfcd-medicina` → „cerințe confruntate”.
- **Anexa XI UPB rezolvată**: Anexa XI-4 (Informatică) confruntată integral (11 capitole, Pascal sau C, grafuri; programa = bac OMECTS 4800/2010) — resursă `upb-anexa-xi-info`; cuprinsul Anexei XI confirmat în regulamentul 2026; notate în băncile computing/math/physics.
- **Varianta EN pentru secțiile maghiare: renunțare definitivă la cererea utilizatorului (2026-12-07)** — nu se implementează, nu se mai raportează ca restanță.
- Bibliografie **63 de resurse**; gate-uri re-verify complet (test:exams 6 suite, bibliography/admissions/literature/boot/lazy/Android PASS).

## 2026-12-07 — UI 1.0.187 / API v213 — Asistentul Personal: research amplu, răspunsuri structurate, tabele, paginare
- **Căutare amplificată (bounded)**: `researchDetailQueries` (maxim 2 interogări extra: specificații/date + prețuri/oferte/recenzii) pentru produse, comparații, comerț și prețuri; Tavily le rulează în paralel cu query-ul principal (merge+dedupe); Exa 6→10 rezultate când adâncimea e activă.
- **Buget `research_report`** (2.300 tokens) în `answer_focus.mjs` pentru întrebări de produs/comparație/preț — răspunsul complet primește spațiu.
- **Prompt „ANSWER DEPTH, TABLES AND HONESTY” (ro+en)**: structură completă (răspuns direct → secțiuni bolduite → concluzie), **tabel markdown `| ... |` + `|---|`** pentru date tabulare, celule necunoscute = „neconfirmat”, interdicție explicită de a inventa prețuri/ani/versiuni/dotări/specificații/surse, fără umplutură.
- **Ferestre paginate**: modul nou `assistant_answer_pages_ui.mjs` — răspunsurile lungi (≥1.600 caractere) se împart în pagini pe blocuri (tabelul întreg nedespărțit), navigare „← Anterioara / Următoarea →” + „Pagina X din Y” + butoane de secțiuni în answer-reader; auto-scroll dezactivat la paginare.
- Teste: `tests_assistant_answer_depth.mjs` (nou, 8 grupuri) + regresii complete: 20 de teste assistant, recipe pagination, response quality/intent, boot, window nav, UI polish, translation engine (reparat), exam engine, Android (UI 1.0.187) — PASS. Fără AI live/deploy/APK.

## 2026-12-07 (2) — UI 1.0.188 / API v214 — Trigger-e de intenție din formulare naturale (fără dialog mecanic)
- **Corecția regulii de testare (utilizator):** interzise sunt rulările automate/independente fără acceptul nostru (CI automat, cron, background) — testele locale în loturi sunt permise; niciun workflow automat închis nu se redeschide.
- **`assistant_intent_triggers.mjs` (nou — „fișierul cu instrucțiuni”):** trigger-e din ORICE formulare naturală (RO/EN, diacritice/typo tolerant) — „tabel” (10 forme), „toate...”/lista completă (rădăcini flexibile cu articol: „toate modelele”), criterii preț max/min/interval (RON/EUR/USD/GBP, „până în 10.000 de lei”, „under 5k”) + an („din 2020”), comparație, surse.
- **Efecte automate:** `planAnswerFocus` forțează `research_report` (2300/2600 tokens) la trigger-e; criteriile se duc în query-urile de căutare („pret sub 5000 EUR”); blocul „DIRECTIVELE UTILIZATORULUI” în system prompt — tabel obligatoriu, listă exhaustivă fără rânduri inventate, **„aruncă la o parte ORICE rezultat care nu corespunde criteriului”**, niciodată „reformulează”.
- Teste: `tests_assistant_intent_triggers.mjs` (nou, 8 grupuri) + regresie completă: 22× tests_assistant_*, response quality/intent, recipe pagination, translation engine, boot; catalog regenerat; Android PASS UI 1.0.188. Fără rulări automate/deploy/APK.

## 2026-12-07 (3) — UI 1.0.189 / API v215 — Fix-uri din capturile live: onestitatea listelor (fără fabricație)
- **Capturi live de pe dispozitiv** (APK vechi 502003/UI 1.0.182 + backend vechi): listă de 20 de modele cu prețuri uniforme inventate (2.500£ pentru toate), „an necunoscut” masiv, descrieri netraduse, boilerplate, referință falsă la buton „Descarcă PDF”, final tăiat, fără tabel/paginare.
- **v215 (prompt EN+RO + blocul de directive):** list honesty — „never pad a list”; element = listare verificată, nu nume de model gol; **prețuri identice repetate = semnal de fabricație → șterse**; criteriu verificat individual per rând; **fără referințe la butoane/descărcări/PDF UI**; boilerplate interzis explicit („prețurile pot varia”, „contactați vânzătorul”, „înainte de a prezenta lista”); limbă pură (fără fragmente netraduse); final cu propoziție întreagă; liste comparative = tabel markdown compact.
- Teste extinse (intent_triggers + answer_depth: 8 verificări noi) + regresie completă 24 de teste + catalog + Android (UI 1.0.189) — PASS. Verificarea efectivă pe telefon necesită build APK + deploy backend (acceptul utilizatorului).

## 2026-12-07 (4) — UI 1.0.190 / API v216 — Imobiliare reparate, listele indexate, icoană de salvare
- **Regresia imobiliară (chirii + vânzări) — CAUZĂ GĂSITĂ ȘI REPARATĂ:** „între X și Y”, „2 camere”, „maxim 3 dormitoare” erau `unsupported` → refuz mecanic sau **listă goală**; fără `PROPERTY_APPROVED_HOSTS` → refuz „nu am sursă autorizată”. Acum: `listingPriceConstraint` suportă **range/min** („între 2500 și 3000 de lire”, „de la 300€”, „peste 2000 lei”, cu articolul „de” între număr și monedă); `propertyRequest` înțelege camere („2 camere”), „maxim N dormitoare”, intervale de camere, „caut chirie” fără tip de locuință; fără oferte verificate → **cadere pe ruta de research** (rezultate cu linkuri, prețuri neverificate), niciodată „nimic găsit” sau „precizează…”.
- **Indexare:** vehiculele și listele comparative se ordonează **după preț crescător** (apoi an); fiecare element poartă **linkul sursei + detaliile cheie** (coloane property: Proprietate | Zonă | Suprafață | Camere | Preț | Sursă).
- **Trunchiere reparată:** `compactDeep` nu mai strivește bugetul răspunsurilor de research (2300/2600 tokens) la 2100 — cauza directă a finalurilor tăiate („Vă rog să…”).
- **Icoana de salvare 💾** în dreapta antetului ferestrei „Răspuns complet” (mereu vizibilă, inclusiv paginată) → salvează în **„Documentele mele”** (biblioteca PDF din aplicație) prin `eduOpenPrint('save')`.
- **Fără dialog mecanic:** refuzurile „Nu pot interpreta sigur bugetul” / „precizează limita maximă” eliminate de pretutindeni (vehicule + comerț + property).
- Teste: `tests_assistant_property_repair.mjs` (nou, 5 grupuri) + `tests_assistant_language_gate` actualizat la contractul nou + regresie completă 26 de teste + catalog + Android (UI 1.0.190) — PASS.

## 2026-12-10 — UI 1.0.198 / API v224 / APK 502015
- Livrare comună semnată: https://github.com/kokocf-ui/myPocketAi/releases/download/education-test-48620026871/myPocketAI-signed-education-test.apk (run48620026871 SUCCESS, db0cfa5; backend48619446125 SUCCESS, 2b6ebc4).
- Evoluții ale zilei: geografie și informatică Austria; matematică15pachete/436lecții; fizică școlară7pachete/195lecții; astronomie numai universitate global; programele distincte Viena Astronomie2023/Fizică2026 documentate, fără a pretinde că lecțiile universitare sunt terminate. Meteo zilnic/carduri + orar separat și remedieri Asistent surse/etichete.
- Corecție imobiliare vânzare/închiriere: interval2–3, case versus apartamente și zonă, URL individual legat de dovada rândului, stări retrase/expirate excluse; fără liste de linkuri neverificate. Tabele/carduri cu câmpuri etichetate. Teste simulate, verificarea pe telefon încă așteptată, disponibilitatea finală nu este garantată.
- Jurnal detaliat: `VERSION_JOB_AUDIT.md`, intrarea2026-12-10. Restul Austriei mâine; eventualele regresii Asistent raportate după instalare se remediază astăzi.

## 2026-12-10 — API v228, incident imobiliar după APK502015
- Backend-only5809e82/run48627014395 SUCCESS. Adaptor PropertyHiveHTML, configurare și prioritizare surse citibile, diagnostic HTTP/localitate, plafon3citiri/host și cooldownRetry-After. FărăAPKnou.
- **Nerezolvat integral:** probele live au trecut de la0 la11pagini citite, dar0rânduri conforme pentru cererile exacte; apoiHTTP429. Nu există validare live pozitivă cap-coadă. Detalii și continuare: `docs/PROPERTY_INCIDENT_2026-12-10.md`.
- Corecție de statut: fizica+astronomia universitare Austria NU sunt finalizate. Utilizatorul a reproșat livrarea prematură; nu se raportează drept complete.

## 2026-12-10 — APIv229, fărăAPKnou
- Ingress comun JSON-LD/microdata/RDFa/OpenGraphprodus; separare property matched/uncertain/rejected, candidați etichetați și numărați separat. Bugul localitate+„sub” și echivalența bugetului săptămânal/lunar reparate.
- Deploy48629796806 SUCCESS, a6de26d; teste noi multi-format/Worker și regresii PASS. Fără noi probe live; limitarea surselor și validarea reală WestThurrock NU sunt declarate rezolvate. Detalii în jurnal și docs/PROPERTY_INCIDENT_2026-12-10.md.


## 2026-12-10 — Închidere zi: APK 1.0.199 publicat, backend v230
- La cererea explicită a utilizatorului de a încheia azi cu un APK: publicat prerelease `education-test-48631125746`, sursă aplicație `604a3d36679a22bdc9059659980093ba43711ee7`. APK semnat permanent, 86.392.769 bytes: https://github.com/kokocf-ui/myPocketAi/releases/download/education-test-48631125746/myPocketAI-signed-education-test.apk . API GitHub confirmă draft=false și asset uploaded.
- Build48631125746: validare/bundle, verificări mobile, semnare, certificat/identitate/versiune/snapshot și artifact upload reușite; publicarea inițială a eșuat 403. Recovery48632824647 SUCCESS a recuperat exact artifactul, fără rebuild, după verificarea ramurii, ancestralității, etapelor originale și draftului cu aceeași sursă; publicare finală prin gh owner. Fișier de proveniență `myPocketAI-build-info.txt` inclus în release.
- Backend v230 deploy48631120329 SUCCESS: prioritizare lead-uri după localitate/tip/dormitoare; citiri serializate per host și oprire după publisher429; diagnostic distinge limita internă de citire de429 al publisherului. Testele de ranking/reader și regresiile țintite au trecut. Parser multi-format și separarea matched/uncertain/rejected din v229 păstrate.
- Control live unic48631632298 SUCCESS tehnic: HTTP200/v230, 73raw/71unique, 2pagini citite, **0 potriviri**. Pagina Aveley fără oferte; apartament South Ockendon exclus corect pentru altă zonă. Alte citiri oprite de buget intern. Acceptanța funcțională imobiliară NU este îndeplinită; nu promitem reparare completă sau disponibilitate neverificată.
- Fizica și astronomia universitare Austria rămân NEFINALIZATE; metadatele nu reprezintă lecții complete. APK livrat acum numai în baza autorizării explicite de final de zi. Nu se inventează manuale pentru anii lipsă; chimia rămâne amânată.

## 2026-12-11 — Chimia austriacă: 8./11./12. Schulstufe + Wien BSc 033 662 — UI 1.0.204, APIv235, APK v1.0.1967
- Austria era ultima materie științifică fără pachete proprii. Publicate 6 pachete noi: `de-8` (36 lecții), `de-11` (37), `de-12` (37) și `de-uni-ba-{1,2,3}` (8+9+8=25), fiecare lecție cu teorie, exemplu propriu, 5 exerciții, 5 întrebări de test și 5 răspunsuri cu rezolvare pas cu pas.
- Anii școlari sunt doar cei din Stundentafel: 4. Klasse MS/AHS-Unterstufe (8. Schulstufe, Lehrplan 2023, manual „Chemie verstehen 4”, GZ 2025-0.258.945) și AHS-Oberstufe 7./8. Klasse (11./12. Schulstufe, Lehrplan 2018, EL-MO I Elemente 320910739 / EL-MO II Moleküle 320910740). **Nu** există pachete pentru 5–7, 9, 10, 13; wRG, formele de 9 ani și stundentafele autonome sunt declarate ca posibile abateri, nu inventate.
- Universitate: Universität Wien, BA Chemie **UA 033 662, Version 2024** (180 ECTS, 6 semestre, Aufnahmeverfahren), împărțire pe ani după anexa „Empfohlener Pfad” din curriculum; pachetele sunt exerciții suplimentare, nu cursuri sau examene oficiale, iar Wahlbereich/EC nu sunt prezentate ca module obligatorii.
- Cod: `SUBJECT_KNOWN.chemistry.AT` = lower 8 / medium 11,12 / advanced uni-ba-1..3; catalog de chimie regenerat (91 pachete, 2213 lecții); constructor documentat `scripts/national_pack_authoring/au/build_at_chemistry_sources.py` (+ `--check`) și sursele `at_chemistry_uni_{1,2,3}.py`.
- Teste: nou `tests_austria_chemistry.mjs`; `tests_science_national_packs.mjs` și `tests_science_year_cards.mjs` extinse cu Austria (benzi reale 8 / 11,12 / univ-1..3); `tests_account_profile.mjs` nu mai fixează UI 1.0.196, ci citește versiunea curentă (eroare locală veche eliminată). Sweep complet: 532 fișiere, 476 PASS; restul sunt eșecurile preexistente de browser/rețea. `build_curriculum_packs.mjs --verify` 3.491, `build_science_shared_packs.mjs --verify` 4.
- Livrare: PR **#618** → merge `d0b636d`; run main **48802423762** = `deploy-backend` + `deploy-frontend` **SUCCESS**; APK run **48802424194** = **SUCCESS**, release **`v1.0.1967`**, `myPocketAI-signed-release.apk`, **57.332.762 bytes**, SHA-256 `6c838232669bc702114ea5e728439d8b2bbafff7a12d73bd333de44b7c3f8fc4`, **versionCode 502021** (UI 1.0.204): https://github.com/kokocf-ui/myPocketAi/releases/download/v1.0.1967/myPocketAI-signed-release.apk
- Roșu în CI, nelegat de livrare: `Chemistry real mobile browser`, `Astronomy real mobile browser`, `Translation engine CI`, `Math Whisper Android pilot`, `Smart Country Registry`, `Education study packs — lazy content safety`; „Mathematics country and school-year acceptance” e intermitent (a căzut și pe `main` la 10:15/10:50 azi) și a trecut pe `main` la 12:56.
- Limite: pachetele sunt material didactic propriu, fără texte sau exerciții din manuale, fără acoperire completă a cărții; verificarea independentă pe materie rămâne de făcut. APK-ul nu a fost instalat în sandbox.

## 2026-12-11 — Biologia austriacă completă: 5.–12. Schulstufe + Wien BSc 033 630 — UI 1.0.205, APIv236, APK v1.0.1967→v1.0.1969
- Austria nu mai are nicio materie științifică fără pachete. Publicate 8 pachete școlare (30 de lecții fiecare = **240**) și 3 ani universitari (9+9+8 = **26**): `public/education/biology/authored/AT/de-{5..12}.json` și `de-uni-ba-{1,2,3}.json`.
- Ani școlari exact cei din Stundentafel: 5.–8. Schulstufe (MS/AHS-Unterstufe, Lehrplan 2023), 9., 10., 12. (AHS-Oberstufe, Lehrplan 2018) și **11.** (7. Klasse — doar Realgymnasium; în Gymnasium stundentafela arată Biologie 2/2/–/2, deci fără Biologie în 7. Klasse). Fiecare pachet de Oberstufe spune explicit acest lucru și că stundentafele autonome pot diferi; nu se pretinde obligativitate universală. Nu există pachete pentru 1.–4. (Sachunterricht, fără manual propriu) sau 13 (BHS).
- Manuale citate: **einfach bio 1** (Buch-Nr. 170.190, Schulbuchliste MS 2025/26, „Lehrplan 2023”), **einfach bio 2**, **einfach bio 3** (SBN 220398, ISBN 978-3-209-11559-1, GZ 2023-0.754.259, 11.10.2024), **einfach bio 4**; **bio@school 5** (SBN 207.279, ultimul an 2026/27, ediție nouă SBN 230.553 din 2027/28), **6** (232.727), **7** (210.039), **8** (207.365). Unde editura nu publică un GZ, pachetul spune exact asta, fără numere inventate.
- Conținut: 173 de lecții din banca germană, selectate pe secvența austriacă, + 67 de lecții austriece noi (specii locale, ape austriece, prim ajutor, vaccinare, grupe de sânge, imagine corporală, parcuri naționale, turbării, Alpi). Nicio lecție din bancă nu apare în doi ani austrieci, nicio întrebare repetată în același pachet, fără texte din manual.
- Universitate: Universität Wien, BA Biologie **UA 033 630**, Curriculum Version 2015 (Stand Juli 2021), 180 ECTS / 6 semestre, Aufnahmeverfahren (1.030 locuri), durată medie publicată **8,4 semestre** (decembrie 2024). StEOP 16 (BIO 1–2), Pflichtmodulgruppe 44 (BIO 3–10), 120 ECTS grup alternativ cu unul din 7 schwerpunkte, Wahlfächer 10, Bachelorarbeit 10, WZB 15. Gruparea pe ani este declarată didactică, nu alocare oficială de semestre.
- Cod: `SUBJECT_KNOWN.biology.AT` (lower 5–8, medium 9–12, advanced uni-ba-1..3); catalog regenerat (107 pachete / 2623 lecții); constructor `build_at_biology_sources.py` (+ `--check`) și lecțiile noi în `at_biology_extra_a/b/c.py`; `at_meta.uni_bio_meta()`.
- Teste: nou `tests_austria_biology.mjs` (ani, vizibilitate 1–4/13 ascunse, citate 033 630/180 ECTS/StEOP, GZ/SBN, excepția Gymnasium, 30 lecții/an, 5/5/5, unicitate, acoperire unități, fără reutilizare între ani, `--check`, selector univ-1..3); `tests_science_national_packs` și `tests_science_year_cards` extinse. Sweep: 533 fișiere, 477 PASS, aceleași 56 eșecuri de browser/rețea. `build_curriculum_packs.mjs --verify` 3.491, `build_science_shared_packs.mjs --verify` 4.
- Livrare: PR **#620** → merge `2e5ab07`; deploy **48807907213** SUCCESS (backend v236 + frontend 1.0.205 împreună); APK **48807907117** SUCCESS, release **`v1.0.1969`**, `myPocketAI-signed-release.apk`, **57.332.762 bytes**, SHA-256 `1786265e8b363854918ee736bf585edc04ece91651d124f94d8dcd846c846401`, **versionCode 502022**: https://github.com/kokocf-ui/myPocketAi/releases/download/v1.0.1969/myPocketAI-signed-release.apk
- Roșu în CI, nelegat de livrare: `Chemistry real mobile browser`, `Astronomy real mobile browser`, `Translation engine CI`, `Math Whisper Android pilot`, `Smart Country Registry`, `Education study packs — lazy content safety`; „Mathematics country and school-year acceptance” a trecut de această dată (e intermitent).
- Limite: material didactic propriu, fără acoperire completă a manualului și fără verificare independentă pe materie; APK-ul nu a fost instalat în sandbox.

## 2026-12-11 — CI roșu reparat: 7 workflow-uri verzi, catalog de etichete stabil, cititor cu Back la stânga — UI 1.0.206, API v236, APK v1.0.1974
- **CERERE UTILIZATOR:** „Repară CI-ul roșu" — nu conținut nou, ci workflow-urile care picau de zile întregi: `Chemistry real mobile browser`, `Astronomy real mobile browser`, `Translation engine CI`, `Math Whisper Android pilot`, `Smart Country Registry`, `Education study packs — lazy content safety` (job `mobile-safety`, 11 cititoare mobile) și „Mathematics country and school-year acceptance".
- **CAUZA REALĂ (nu o regresie de produs):** workflow-urile rulau teste de produs (sau `wrangler deploy --dry-run`) pe un checkout fără `node_modules`. `backend.js` → `assistant_language_gate.mjs` → pachetul `franc` arunca `ERR_MODULE_NOT_FOUND` înainte de orice aserțiune. Reparat uniform: fiecare workflow care execută JavaScript de produs instalează acum dependențele din `package.json` (25 de fișiere), inclusiv cele care rulau doar `node --check`.
- **A DOUA CAUZĂ:** `scripts/build_ui_literal_catalog.mjs` recolta documentul *randat*, care conține un token de boot aleator (`data-pocket-ui-version="7pvewe"`) și versiunea interfeței în linia de setări. Catalogul se schimba la fiecare rulare și la fiecare bump de versiune, deci `--check` nu putea fi verde niciodată (`Translation engine CI`). Generatorul fixează acum un instant de referință (`Date.UTC(2026,0,5,9,0,0)` + `TZ=UTC`) și neutralizează tokenul aleator și versiunea: catalogul e identic la două rulări consecutive **și** după un bump de versiune.
- **CHEMISTRY (produs):** cititorul paginat de lecție mai avea regula `order:99;margin-left:auto` care împingea butonul Back în dreapta, contrar regulii Education (‹ la stânga, închidere/print la dreapta). Înlocuită cu `order:-1;margin-right:auto`. Poarta trece acum cu 49 de țări × capitole × 4 lecții + 4 investigații românești.
- **ASTRONOMY (aserțiune învechită, cu dovadă):** ecranul anilor nu mai afișează nota generică „Clasele apar doar unde materia se predă..." pentru astronomie (exclusă intenționat la 2b6ebc4), ci avertismentul specific: „Astronomia poate fi integrată în alte discipline; o programă mai veche nu încetează automat să fie valabilă." Poarta verifică acum acest text **și** absența claselor IX–XII pentru România (nu s-a slăbit nicio cerință: anii școlari rămân interziși fără manual).
- **EDUCATION STUDY PACKS (11 cititoare mobile):** pasul unic a fost împărțit în 11 pași, fiecare rulat prin `scripts/ci_run_annotated.mjs`, care publică eșecul ca adnotare de check-run (logurile runner-ului nu sunt accesibile din sandbox: `gh run view --log-failed` întoarce EOF). Prima problemă reală găsită astfel: geometria compozitorului cu tastatura deschisă (430 px) era măsurată înainte ca lista de mesaje să se așeze → flapping. Acum se măsoară după `scrollIntoViewIfNeeded` + o buclă de așezare, iar cerința rămâne: compozitorul trebuie să încapă complet deasupra tastaturii.
- **REGISTRY PREVIEW (infra):** jobul `preview` nu mai e mascat de `registry` roșu și a dezvăluit o problemă proprie: Wrangler **3.90** nu poate parsa atributele de import (`import ... with {type:'json'}` din `keyless_transport_sources.mjs`, esbuild „Expected \";\" but found \"with\""). Preview-ul se deployează acum cu versiunea de Wrangler declarată în repo (4.168.0), ca deploy-ul de producție.
- **MATEMATICĂ (intermitent):** pasul „Verify actual mobile Chromium navigation" a fost împărțit în 6 pași adnotați, ca o cădere viitoare să numească testul; rulările de pe `main` și de pe ramură sunt verzi după această modificare.
- **GARDĂ NOUĂ:** `tests_ci_workflow_dependencies.mjs` (în `npm run test:ui`) pică dacă un workflow execută JavaScript de produs fără să instaleze pachetele din `package.json` sau dacă generatorul de catalog nu mai fixează ceasul/tokenul/versiunea. Astfel clasa de eșec nu poate reveni tăcut.
- **TESTE LOCALE:** `npm run check`, `test:ui`, `test:android`, `test:education-study`, `test:science-source`, `build_curriculum_packs --verify` (3.491), `build_science_shared_packs --verify` (4), `build_ui_literal_catalog --check` (65.457 etichete, stabil la două rulări și după bump) — toate verzi.
- **LIVRARE:** PR **#622** → merge `161c3cf` (26 de check-uri verzi pe PR, 5 sărite intenționat); deploy **48825408275** SUCCESS (frontend 1.0.206 + backend v236 împreună); APK **48825408334** SUCCESS, release **`v1.0.1974`**, `myPocketAI-signed-release.apk`, **57.332.762 bytes**, SHA-256 `ad23f613f6149eda76ff9d25836544d28feaa1d9232af6f202199a4348aaf743`, **versionCode 502023**: https://github.com/kokocf-ui/myPocketAi/releases/download/v1.0.1974/myPocketAI-signed-release.apk
- **LIMITE:** rulările de browser au fost făcute exclusiv în GitHub Actions (sandbox-ul nu are Chromium: `npx playwright install chromium` e blocat, iar `@sparticuz/chromium` nu poate porni fără `libnss3`). Verificarea pe telefon a APK-ului rămâne la utilizator. „Live journey city-prefix smoke" (eșec din 5 decembrie, dependență de rețea) nu face parte din acest set și nu a mai rulat.
- **ADENDUM (aceeași zi):** al doilea val a reparat și singurul eșec care mai apărea intermitent pe `main`: `tests_math_az_reader_browser.mjs` (și cele două teste literature care pornesc Chromium direct) ștergea profilul temporar imediat după `SIGKILL`, iar Chromium mai scria în el → `ENOTEMPTY: directory not empty, rmdir .../Default`, după ce toate aserțiunile trecuseră. Nou `scripts/browser_profile_cleanup.mjs` (așteaptă ieșirea browserului + reîncercări pe `ENOTEMPTY/EBUSY/ENOENT/EPERM`). Verificat: `math-country-year-acceptance` și `literature-50-grade-depth` rulate pe ramură și apoi pe `main` — verzi. PR **#623** → merge `1fe0dee`; deploy **48829584744** SUCCESS; APK **48829584754** SUCCESS → release **`v1.0.1976`**, **57.332.762 bytes**, SHA-256 `415db87ea8120580fc46ea28a3ae568c58904e03ed28372413b219a85a7f48fe`, **versionCode 502024**, UI **1.0.206**: https://github.com/kokocf-ui/myPocketAi/releases/download/v1.0.1976/myPocketAI-signed-release.apk

## 2026-12-11 — Imobiliare: listă de hosturi ștearsă, interpretare nouă a căutărilor, toate anunțurile reale afișate — UI 1.0.206, API v237, APK v1.0.1977

- **RAPORT (telefon):** căutările imobiliare arătau doar tabelul „Criteriu | Căutare aplicată” cu **0 anunțuri**. Cerința utilizatorului: șterge toate filtrele puse și interpretează din nou toate căutările pe care le poate face Asistentul.
- **CAUZE REALE ÎN COD (nu regresie de model):** (1) `PROPERTY_APPROVED_HOSTS = "colubrid.co.uk,www.colubrid.co.uk"` limita citirea paginilor la un singur portal UK — orice alt domeniu primea `source_not_authorized`; (2) `propertyAssessment` muta orice anunț cu un fapt lipsă în `uncertain`, iar `propertyCandidateReply` afișa maximum 5 rânduri doar pentru câteva motive, restul fiind ascuns; contradicțiile mergeau în `rejected`, niciodată afișat; (3) `readablePropertyQuery` lipea `site:host` pe o singură interogare engleză, iar selecția pentru citire lua primele 12 rezultate — frecvent toate de pe același portal.
- **POLITICĂ NOUĂ DE SURSE:** orice portal public HTTPS este citit dacă `robots.txt` permite, cu buget per host (2 citiri), cooldown 429 + `Retry-After`, fără redirect cross-host, fără ocolirea autentificării/captcha. Fără allow-list, fără bonus de domeniu, fără `site:`. `LISTING_EVIDENCE_POLICY.md` rescris; `wrangler-backend.toml` nu mai conține `PROPERTY_APPROVED_HOSTS`.
- **INTERPRETARE NOUĂ:** `propertySearchQueries()` produce până la 4 interogări — limba pieței (RO/GB/DE/AT/FR/ES/IT/PT/NL, cu camerele cerute), cuvintele utilizatorului, engleză simplă, anunț individual („property details”); fără piață cunoscută, engleza e prima. Parserul înțelege garonieră/studio, camere simplu/interval/minim/maxim, băi, suprafață (peste/sub), buget cu monedă și perioadă (vânzare = total), RO+EN, plus locație finală de tip „…de închiriat Cluj”; întrebările de drept/impozit/contract nu intră pe ruta de anunțuri. Extractorul JSON-LD recunoaște modul și tipul și în română (închiriat/vânzare, apartament/casă/teren/spațiu comercial).
- **AFIȘARE:** `propertyAnswer()` arată mereu trei grupe, cu numărătoare în fraza de titlu („N confirmate, M de confirmat, K care nu corespund” + pagini citite): tabelul confirmatelor, secțiunea „De confirmat” (anunț real, cu faptul lipsă numit) și „Nu corespund cerinței” (cu motivul). Tabel compact cu 3 coloane — `Proprietate | Preț | Sursă` — fără prefixe „Tip:/Adresă:”, preț formatat (`GBP 1.400/lună`, `EUR 450`), linkul fiecărui anunț. Paginile reale necitite (robots/429/4xx) rămân listate ca linkuri, iar nota de acces apare o singură dată. `sources` păstrează sensul „anunț verificat pe pagina lui”.
- **SELECȚIE:** shortlist-ul pentru citire este round-robin pe hosturi înainte de tăiere, ca un portal mare să nu ocupe toate cele 12 sloturi; un portal fără listă este citit efectiv (test end-to-end).
- **TESTE:** nou `tests_property_search_rework_20261211.mjs` (intenție RO/EN, fără `site:`, portal ne-listat citit integral, cele trei grupe afișate, robots respectat, buget fără monedă neaplicat) — adăugat în `deploy-cloudflare.yml`, `build-android-apk.yml` și `npm test`. Actualizate la contractul nou: `tests_property_listing_evidence`, `tests_structured_offer_formats`, `tests_property_device_20261210`, `tests_property_regression_20261211`, `tests_property_html_offer`, `tests_property_discovery_links_20261211`, `tests_device_captures_20261208_evening`, `tests_request_failure_contract_20261211`. `npm run check`, `tests_release_provenance`, `tests_ci_workflow_dependencies` (40 workflow-uri / 912 rulări) verzi.
- **LIVRARE:** PR **#625** → merge `58c8610` (20 check-uri verzi, 2 sărite); deploy **48835760802** SUCCESS (frontend 1.0.206 + backend v237); APK **48835761209** SUCCESS, release **`v1.0.1977`**, `myPocketAI-signed-release.apk`, **57.332.758 bytes**, SHA-256 `40e313cd03595e271cf093e4a9f92ff574a0c94cc751797e9e59f5960a3507cb`, **versionCode 502025**: https://github.com/kokocf-ui/myPocketAi/releases/download/v1.0.1977/myPocketAI-signed-release.apk
- **LIMITE:** sandbox-ul nu are Chromium (`npx playwright install` blocat, `@sparticuz/chromium` fără `libnss3`), deci testele de browser rulează doar în Actions; sandbox-ul are acces de rețea doar către GitHub/npm/PyPI, deci comportamentul portalurilor reale (robots permise/refuzate, HTML fără schema.org) nu a fost verificat live — este verificat pe pagini sintetice și trebuie confirmat pe telefon. Politica nu acordă licență de conținut: termenii fiecărui portal rămân în responsabilitatea operatorului.
