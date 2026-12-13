# AGENTS.md — Evidența Proiectului & Continuitate între Sesiuni (`kokocf-ui/myPocketAi`)

## Stare curentă — 13 decembrie 2026: matematică NL livrată în release-ul de producție

- **Sursa autoritativă pentru continuare:** citește această secțiune și cea mai nouă intrare din `VERSION_JOB_AUDIT.md` și `VERSION_LOG.md`, apoi verifică GitHub PR-urile/commiturile/release-urile și testele existente înainte să schimbi codul. Jurnalele mai vechi sunt istorice, nu starea curentă. Verifică branch-ul real din nota Arena; nu relua o țară sau o materie deja marcată finalizată fără un eșec/regresie concretă.
- **Regula de livrare a utilizatorului (reafirmată 13 dec.):** pentru schimbări de produs, nu opri livrarea la branch, PR, build de debug sau prerelease de test. După teste: PR din branch-ul activ → merge în `main` → workflow-ul semnat de producție → verifică release-ul non-prerelease și linkul APK versionat. Prerelease-ul poate fi QA intermediar, nu livrarea finală, cu excepția unei cereri explicite de test. Menține toate schimbările deja integrate; verifică baza și proveniența înainte de a crea candidate.
- **Închisă pentru implementarea curentă: Matematica Țările de Jos (NL), primar–universitate.** PR #645 merged în `main`, merge commit `cbf979bc7e808d44c70ec3cf29cd77926071abff`. Rute: Basisschool G1–G8; Voortgezet onderwijs V1–V3; 21 rute superioare distincte — VMBO4-BB/KB/GLTL, HAVO4–5 A/B/D, VWO4–6 A/B/C/D; UU WO Wiskunde bachelor 1–3 + faza 4 consultativă. Sursele și granițele alinierii sunt în `math_netherlands_tracks_2027.mjs`, `math_netherlands_university_2027.mjs`, `math_netherlands_vmbo_2027.mjs`, `math_country_grade_areas.mjs` și testele NL. Pacing-ul anual SLO nu este unic; syllabus-urile upper-secondary și temele WO sunt referințe cu acoperire parțială, nu certificare de curs/manual integral.
- **Release de producție final:** run **49099843329 SUCCESS**, commit `cbf979bc7e808d44c70ec3cf29cd77926071abff`, tag **v1.0.2004**, versionCode **502047**, UI **1.0.207**, APK 57.332.762 bytes: https://github.com/kokocf-ui/myPocketAi/releases/download/v1.0.2004/myPocketAI-v1.0.2004.apk . Prerelease `education-test-49098022510` este numai QA și este supersedat pentru livrare de v1.0.2004.
- **Verificare:** suitele matematice fără browser și testele Netherlands/subject matrix/Android/pack service au trecut local; testele de acceptanță PR #645 (`mathematics`, `grade-curriculum`, `school-matrix`, `engine`, două `chromium`, `apk-debug`) au trecut; pack verify: 3.509, 79.890,4 KB, versiunea `1qedwzq`. `tests_math_curriculum_readiness.mjs` raportează încă 0 ani complet aprobați la nivelul global; nu transforma succesul de rutare în afirmație de aliniere curriculară completă.
- **Incident de continuitate:** sesiunea precedentă a verificat rutele, dar nu a consultat la început acest jurnal/GitHub-ul și a livrat prerelease-ul drept final. Utilizatorul a precizat că istoria trebuie consultată pentru a evita reluarea țărilor închise și că livrarea finală trebuie să fie release de producție integrat în aplicație. Această regulă are prioritate față de exemplele istorice de APK de test de mai jos.






## Actualizare 10 decembrie — APIv229 publicat, nu remediere imobiliară integrală

- Ultima cerere: extractor multi-format pentru căutări și filtre echilibrate/corecte. Backend **v229**, sursăa6de26d, deploy48629796806 **SUCCESS**; APK rămâne502015/UI1.0.198, fără reinstalare pentru fixurileserver.
- Ingress comunJSON-LD/microdata/RDFa/OpenGraphprodus, parserHTMLparse5fix7.3.0, integrat în property/commerce/vehicle. Nu suportați implicit oriceJSONproprietar, oriceformat sau site; păstrați adaptoarele și validările de identitate.
- `propertyAssessment`: matched/uncertain/rejected; candidații cu date numerice lipsă pot fi afișați separat NUMAI cu localitate/tip/operațiune stabilite; nu se numără ca potriviri. Bug „sub” prins în localitate reparat; bugete chirie week/month comparate52/12 cu explicație.
- Testele noi și Workerul cu fetchsimulat trec, dar **nu s-au rulat noi probe live după429** și nu se declară problema pieței/surselor rezolvată. Contoare/motive separate înAPI. Documentație: `docs/PROPERTY_INCIDENT_2026-12-10.md` secțiuneav229 și prima intrare `VERSION_JOB_AUDIT.md`.
- Fizică/astronomie universitară Austria încă nefinalizate. Utilizatorul a reproșat APK-ul prematur; nu se repetă o livrare declarată completă pe baza metadatelor sau a testelor simulate.


## PRIORITATE ACTUALĂ — 10 decembrie, după testarea APK502015: Asistent imobiliar ÎNCĂ NEVALIDAT

- Ultimul feedback al utilizatorului: toate căutările case/apartamente vânzare/închiriere au0rezultate; continuarea Asistentului autorizată. A reproșat explicit livrarea APK înaintea finalizării fizicii+astronomiei universitare. Nu repetați: metadatele de program nu sunt cursuri finalizate.
- **Backend curent v228**, commit5809e82, deploy48627014395 **SUCCESS**. APK rămâne502015/UI1.0.198; nu e nevoie de reinstalare pentru aceste schimbări server. Niciun APKnou în această etapă.
- **NU declarați remedierea încheiată.** Diagnoza live: v224 căuta54–70rezultate, citea0pagini. După configurare+adaptor PropertyHiveHTML, v227 citește11pagini, dar cererile exacte au tot0rânduri conforme. Cererile ulterioare auHTTP429. Extractorul public de control funcționează, dar nu există probă live pozitivă cap-coadă pentru cererile utilizatorului.
- V228 limitează la3citiri/host/cerere și respectăRetry-After prin cooldownpartajat; nu ocoliți429 și nu repetați probe în buclă. Nu schimbați IP/proxy/UA. Nu transformați ofertele din alte zone/tipuri sau paginile vândute în rezultate potrivite.
- Starea completă și pașii rămași: `docs/PROPERTY_INCIDENT_2026-12-10.md`, apoi prima intrare din `VERSION_JOB_AUDIT.md`. Urmează surse suficiente/utilizabile pentru ambele operațiuni, geografie verificabilă și validare live pozitivă după respectarea limitelor. Testele simulate sunt PASS, nu substituie această validare.


## Stare verificată — 10 decembrie 2026, livrare UI 1.0.198 / API v224 / APK 502015

- Evidența completă a zilei, rezultatele și limitele sunt în prima intrare 2026-12-10 din `VERSION_JOB_AUDIT.md`; intrările de mai jos sunt istorice.
- Ramură activă a sesiunii: `arena/f0ffc251-mypocketai`, bază `a365e9443fe7d073b26ad7ef17eb8ae19c800aa6`. Respectați însă întotdeauna nota de ramură din sesiunea activă.
- APK comun **502015 / UI1.0.198**, sursă `db0cfa5d13decaf06ea404dc01a659cedc1acdf4`, build **48620026871 SUCCESS**: https://github.com/kokocf-ui/myPocketAi/releases/download/education-test-48620026871/myPocketAI-signed-education-test.apk . Backend **v224**, sursă `2b6ebc4`, deploy **48619446125 SUCCESS**. Fără merge în main; fără probe AI live.
- Austria: **66 pachete / 1.958 lecții** disponibile în total; noul lot fizică școlară6–12 = **7pachete/195lecții**, manuale identificate, RG la9/10. Materiale originale parțiale, evaluare independentă neîncheiată. Astronomie fără ani școlari global; Viena Astronomie2023 și Fizică2026 sunt programe distincte, cu surse oficiale. **Lecțiile universitare AT încă nefinalizate**, nu raportați doar metadatele drept cursuri complete.
- Imobiliare: intervalul2–3 reparat pentru vânzare/închiriere, tabel/carduri etichetate și link individual asociat aceleiași dovezi; excludere stări retrase/expirate/pagini necitite. Fără dump de linkuri neverificate; în lipsa rândurilor se arată criteriile aplicate. Păstrate politica surselor aprobate și robots; nu promiteți disponibilitatea. Testele sunt simulate, nu dovadă live a pieței.
- Utilizatorul a cerut APK acum + jurnal după livrare, iar restul Austriei mâine. Dacă Asistentul nu funcționează corect la testarea pe telefon, remedierea continuă astăzi. Instalarea și confirmarea pe telefon sunt încă așteptate. Chimia rămâne în așteptare.
- Prima încercare APK48619451561 a eșuat pe assetul lazy physics; regenerat în db0cfa5, buildul reușit de mai sus îl înlocuiește. Artefactele locale `image-search/`, `package-lock.json` nu au fost incluse.


## Stare curentă — 7 decembrie 2026, opt loturi sursă (UI 1.0.190 / API v216) + APK de test lansat

- Sincronizat cu ultimele implementări (fast-forward până la 5ac56f1, inclusiv livrarea APK 502003/UI 1.0.182 de mai jos). Lucrat pe versiunile corecte: **backend v212** (`backend.js` API_VERSION) și frontend din sursa curentă; pachetele de conținut rămân în JSON-urile lazy (Faza 2b), fără dependențe noi și fără conținut reîncărcat în bundle.
- **Lot 8 — imobiliare reparate + listele indexate + icoană de salvare (UI 1.0.190 / API v216):** cauza regresiei imobiliare = parserul de preț (`unsupported` pentru „între X și Y”, „2 camere”, „maxim 3 dormitoare” → refuzuri/liste goale; „sub 2500 **de** lire” nu se potrivea deloc). Acum: `listingPriceConstraint` suportă **range/min**; property înțelege camere/maxim camere/intervale și „caut chirie”; fără oferte verificate → **fallback research** (linkuri, prețuri neverificate), niciodată „nimic”; listele ordonate **după preț crescător**; fiecare element cu **link+detalii** (coloane property: Proprietate | Zonă | Suprafață | Camere | Preț | Sursă); **compactDeep nu mai trunchiază** răspunsurile de research; refuzurile mecanice de buget eliminate; **buton 💾 în antetul „Răspuns complet”** (mereu vizibil) → „Documentele mele”. `tests_assistant_property_repair` (nou) + regresie 26 de teste + Android (1.0.190) PASS. **APK nou autorizat explicit de utilizator** → workflow `build-android-apk.yml`.
- **Lot 7 — fix-uri din capturile live (onestitatea listelor, API v215):** capturile utilizatorului de pe telefon (APK vechi) au arătat fabricație — 20 de modele cu preț uniform inventat 2.500£, „an necunoscut” masiv, boilerplate, referință falsă la buton „Descarcă PDF”, final tăiat, descrieri netraduse. Fix în prompt+directive: „never pad a list”, prețuri identice repetate = semnal de fabricație → rânduri șterse, element = listare verificată (nu nume de model gol), fără referințe la butoane/UI, boilerlistă neagră explicită, limbă pură, final întreg, liste comparative = tabel compact. UI **1.0.189** / **API v215**. Teste extinse + regresie 24 + Android (1.0.189) PASS. **Efectul pe telefon cere build APK + deploy backend (acceptul utilizatorului).**
- **Lot 6 — trigger-e de intenție din formulare naturale (fără dialog mecanic):** `assistant_intent_triggers.mjs` (nou) detectează „tabel”, „toate...”, criterii preț/an, comparație din ORICE formulare (RO/EN, tolerant la diacritice/articole); efecte automate: `research_report` forțat, criterii în query-urile de căutare, bloc „DIRECTIVELE UTILIZATORULUI” în system prompt (tabel obligatoriu, exhaustiv fără invenții, **hard-filter: exclude tot ce nu corespunde criteriului**, niciodată „reformulează”). UI **1.0.188** / **API v214**. Teste: `tests_assistant_intent_triggers` (nou, 8 grupuri) + regresie completă 22× tests_assistant_* + response quality/intent + recipe pagination + translation engine + boot + catalog + Android (UI 1.0.188) — PASS.
- **Regula de testare & livrare (actualizată de utilizator 2026-12-08):** interzise rămân doar rulările necerute/cron în background și consumul neautorizat de cotă AI live; testele locale rulate în loturi sunt **permise și necesare**; **după fiecare job terminat se livrează automat un APK nou de testare** (plus deploy backend atunci când jobul modifică logica din `backend.js`, pentru ca APK-ul de testare să poată fi testat real pe telefon).
- **Lot 1 — a doua lucrare fixă per profil BAC** (150 → 159 itemi) și **a doua lucrare fixă EN** (110 → 128 itemi): texte originale noi + fragmente autentice noi (*Moara cu noroc*, *Bubico*), bareme identice cu structura auditată, trepte 0/1/3/6 păstrate. **Inventar universitar extins** (`UNIVERSITY_RO_INVENTORY_2026-12-07.md`): 5 contexte noi confruntate (UBB Drept/Litere, UAIC, UPB ACS/CTI, UVT), bibliografie cu `reviewStatus` afișat în UI.
- **Lot 2 — patru bănci de antrenament pentru probele de admitere** (`RO/university-philosophy|computing|math|physics`, 128 itemi ORIGINALI): raționament logic UBB Drept, grile C/C++ UAIC/UVT, matematică UAIC/UPB P1/UVT, fizică UPB P2 — după structurile verificate din paginile și subiectele oficiale 2026 (legate în bănci). Se încarcă automat în fluxul Admitere al hub-ului; cele 4 contexte urcă la „material implementat/testat”. **Școala profesională + ucenicie: SCOASĂ din plan la cererea utilizatorului (2026-12-07)** — nu se raportează ca restanță și nu se lucrează la ea.
- **Lot 3 — finalizare RO pentru Medicină**: două bănci noi `RO/university-biology|chemistry` (40+40 itemi ORIGINALI, programele de bac + reperele UMF 2026), intrări de bibliografie `umfcd-medicina` (comunicat oficial umfcd.ro confruntat) și `umfcluj-medicina` (candidat, izolat de bibliografia Iași — teste întărite). Toate cele 6 domenii aprobate au material de probe sau criterii confruntate. Bibliografie **56 resurse / 14 mapări**.
- **Lot 4 — două modele fixe per admitere + secțiile maghiare**: cele 6 bănci `RO/university-*` urcă la **48 de itemi** cu `simulation.papers` — **Modelul 1 și Modelul 2**, 24+24 itemi fixi echilibrat pe capitole; bancă nouă `RO/bac-romanian-hu` (două lucrări fixe după modelul CNCE/Edupedu + programa OM 6.177/2024 anexa 2, cele șapte teme; 28 de itemi; pathway `RO:bac:romanian-hu`). **Lot 4b**: Regulamentul + Tematica oficială UMFCD 2026 și Anexa XI-4 UPB confruntate din surse primare și integrate (UMFCD „cerințe confruntate”; bibliografie **63 de resurse**). **Varianta EN pentru secțiile maghiare: RENUNȚATĂ DEFINITIV la cererea utilizatorului (2026-12-07)** — nu se raportează ca restanță.
- **Lot 5 — Asistentul Personal (research amplu, tabele, paginare)**: căutare amplificată bounded (`researchDetailQueries`: specificații + prețuri/oferte pentru produse/comparații; Tavily multi-query; Exa 6→10), buget `research_report` 2.300 tokens, prompt „ANSWER DEPTH, TABLES AND HONESTY” (ro+en: structură completă, tabele markdown `|---|`, „neconfirmat” în locul invențiilor, anti-fabricare explicit), ferestre paginate în answer-reader (`assistant_answer_pages_ui.mjs`: pagini pe blocuri, tabel nedespărțit, „Pagina X din Y”). UI **1.0.187** / **API v213**. `test:exams` 6 suite PASS (**52 de bănci**), 20 de teste assistant + `tests_assistant_answer_depth` (nou) + recipe pagination/response quality/intent/boot/window nav/ui polish/translation engine (reparat)/Android (UI 1.0.187) PASS. Fără AI live/deploy/workflow/APK nou — build-ul de APK cere acord explicit. Suitele browser rămân pe CI înaintea oricărei livrări.

## Ultima livrare de test verificată — APK `education-test-48084757734` / UI 1.0.194 (2026-12-08)

- **API v219 deployed** (accept utilizator „both”, run `48033710177`): cardurile de anunț din paginile de listare devin rânduri reale cu link propriu (`/itm/...`, `/dp/...`), paginile de categorie/promo (`/used-cars/under-4000`) nu mai devin niciodată rânduri, intervalele „sub/între X de lire sterline” rămân hard-filter pe prețurile cardurilor, rezultatele goale dau linkuri NEVERIFICATE (niciodată refuz sec, niciodată prețuri în lead-uri), redirect-urile same-host (eBay `/itm/`) sunt urmate.
- **APK de test (run `48084757734`, din commit `952f0fc`):** https://github.com/kokocf-ui/myPocketAi/releases/tag/education-test-48084757734 (`myPocketAI-signed-education-test.apk`, 85,6 MB) — conține **toate cele 343 de lecții cu conținut avansat + test grilă interactiv per lecție** (mecanism + seriile 1–7). La build, perechea server era API v219 (deploy run `48033710177`); băncile de examen sunt împachetate în APK (offline).
- ⚠️ REGULĂ GIT (din incident): înainte de `push --force` verifică `git merge-base --is-ancestor <SHA release> HEAD`; proveniența (`scripts/check_latest_test_base.mjs`) respinge candidații fără ultimul release de test în istorie.
- Livrări precedente: `education-test-47935527107` (UI 1.0.191); `education-test-47931838928` (UI 1.0.190); APK 502003 / UI 1.0.182 tag `education-test-47857065692`.

### ⚠️ PENTRU MÂINE (2026-12-08) — rămas de la testarea pe device seara
- ✅ CONFIRMAT din capturi (22:45): fereastra „Răspuns complet” se deschide (bug-ul reparat), 💾 e în antetul din dreapta; backend v216 deployed răspunde.
- ❌ **PROBLEMA DESCHISĂ: listele de anunțuri rămân GOALE** — query „Tabel cu mașini de vânzare în UK mai ieftine de 2000 de lire sterline” → „Căutarea a returnat 24 surse; 7 pagini au putut fi citite” → **0 anunțuri extrase** (`vehicle_listing_evidence.mjs:270` `vehicleEmptySearchDetails`). Două cauze:
  1. **REPARAT azi-noapte (în sursă, NEDEPLOYAT):** `listing_price_constraint.mjs` nu pricepea „mai ieftine de X de lire”, „nu mai mult de X”, „less/cheaper than X” (→ `kind:'none'`) — marker-e adăugate + 5 teste (`tests_listing_price_constraint` §final). **Necesită deploy backend** (modulele sunt importate doar de `backend.js`) — acceptul utilizatorului pentru un nou deploy.
  2. **NEDIAGNOSTICAT — 0 anunțuri din 7 pagini citite**: extragerea de anunțuri (`vehicle_listing_evidence.mjs` / `listingEvidenceFromText`) nu recunoaște anunțurile din paginile reale citite (format site-uri). Pași mâine: (a) cere utilizatorului screenshot la butonul „detalii” din răspuns (arată sursele/paginile citite) SAU (b) întărește semnăturile de anunțuri pentru formatele reale (AutoTrader/Motors/Mobile.de/OLX: rând cu titlu+preț+link în apropiere); testele de extragere rămân mock-based.
- Utilizatorul a încheiat ziua 2026-12-07 („continuăm mâine”); nu mai rula nimic neîntrebat până la acceptul lui.

- **Backend v216 deployat pe producție** (accept explicit utilizator; run `47935507484`) — toate fixările sunt ACTIVE în aplicație: imobiliare, filtre preț (max/min/interval), fără refuzuri mecanice, onestitatea listelor, prompt nou.
- **APK de test (UI 1.0.191, fereastra „Răspuns complet” reparată):** https://github.com/kokocf-ui/myPocketAi/releases/tag/education-test-47935527107 (`myPocketAI-signed-education-test.apk`, 85,5 MB).
- Livrări precedente: `education-test-47931838928` (UI 1.0.190, a revelat bug-ul ferestrei); APK 502003 / UI 1.0.182 tag `education-test-47857065692`.

- Autorizată explicit de utilizator: construire/publicare GitHub fărăAI live. Build **47857065692 SUCCESS**, job146760792347,5m39s; sursă exactă **a7b869e03b553445448ab7a6196a62885fab82bf**, include integral sursaAPK502002. Commitul documentar ulterior nu schimbă executabilul.
- APK: https://github.com/kokocf-ui/myPocketAi/releases/download/education-test-47857065692/myPocketAI-signed-education-test.apk ; release472526529;85.455.650bytes;digestGitHubSHA256 **3045f5e93cd2bc471088aa67ce1bbbed0ab4841abcf02d190c9ec9f909513f42**. Pagina: https://github.com/kokocf-ui/myPocketAi/releases/tag/education-test-47857065692 .
- Include completările de mai jos: EN110itemi/18sarcini, BAC150itemi/două variante8sarcini standard,17fișe de autori, bibliografie50referințe/45URL-uri și actualizările instituționale. UI1.0.182 din sursa actuală, nu simplu version-bump peste sursă veche.
- Fluxul a trecut validările snapshot/bundle/mobile (inclusiv noile două suite), compilareaAndroid, certificatul permanent, identitatea/versiunea și paritatea exactă peAPK cu10activeJSON+sursăUI. ProbeleAI sunt simulate local; fărăAI live/probe de neuroni, fărădeployproducție, fărăinstalare/testfizicpe telefon.
- Prima rulare47856582160 a eșuat înainte de semnare/publicare pe catalogulUI static neregenerat. Corectat și verificat; rularea de succes de mai sus este cea livrată. Descărcarea locală a fișei build a fost blocată de hostul redirectului release-assets; proveniența se bazează pe gate-urileCI și metadateleGitHub, nu pe o inspecție locală pretinsă a APK-ului.
- Secțiunile următoare sunt istoricul implementării și al autorizării; afirmațiile lor „fărăAPKnou” se referă la momentul respectiv și sunt înlocuite de această livrare.

## APK pentru completările RO — construire autorizată

Utilizatorul a răspuns „Da, de acord” la pornirea fluxului GitHub pentru construire/publicare APK, fără teste AI live. UI actualizată din sursa curentă la **1.0.182** (nu peste o sursă veche). Verificările locale de snapshot includ acum `scripts/check_android_ro_exam_assets.mjs`: paritate exactă a celor 10 JSON-uri relevante, ambele profile BAC, 17 fișe, EN și funcțiile de bibliografie/progres. Același gate rulează și pe APK înainte de publicare; CI include și cele două suite browser noi. Build-ul și publicarea nu sunt încă confirmate în această înregistrare; secțiunile de mai jos descriu starea anterioară autorizării. Ultima livrare verificată rămâne502002 până la succesul noii rulări. Fără deploy producție sau probe AI live.

Prima rulare APK `47856582160` s-a oprit înainte de semnare/publicare: catalogul static al etichetelor UI nu fusese regenerat după noile texte. Catalogul a fost regenerat local, fără AI, și adăugat verificării de paritate pe APK. Următoarea rulare trebuie confirmată separat; nu este publicat un APK din rularea eșuată.

## Starea curentă — completări EN/BAC 2027 și bibliografii (sursă, nu APK nou)

- Evidența actuală: `EXAM_RO_2027_ALIGNMENT.md`; înlocuiește concluziile istorice de mai jos despre 2027, lipsa variantei umaniste și admiterea Litere/ASE necunoscută.
- Bibliografie: **50 referințe / 45 URL-uri**, 7 contexte instituție/program în cele 6 domenii aprobate. Consultare UTC raportată de instrument **2026-12-07**, distinctă de data sesiunii. Fără garanție permanentă a linkurilor.
- EN: programa/metodologia 2027 + model/barem CNCE în copii publice etichetate; **110 itemi**, o lucrare originală fixă cu **18 sarcini**, 38+32+20+10 p / 120 min, fragment autentic + text original, nu subiect oficial.
- BAC: **150 itemi**, 9 sarcini noi alcătuiesc **două lucrări fixe de câte 8**, real/tehnologic vs. umanist/pedagogic: I–II comune, III/criteriile distincte, 30+20+10+30+10 / 180 min. I.B 14+6, II 6+4, III 18+12; praguri 150/50/400 explicite. Criteriul umanist de statut folosește numai 0/1/3/6 p. Restul băncii rămâne antrenament separat, nu reauditat integral. Motorul păstrează `part.itemIds`, validează rubrici/grupuri și ordine/punctaje; paritate serializată testată.
- **17 fișe originale de comentariu și studiu**, câte una pe autor canonic: teză, 2 repere, analiză, metodă, 5 întrebări/răspunsuri, exerciții și capcană; pentru critici cerințe de text argumentativ, nu personaje. Cititor paginat/export; nu fragmente literare inventate și nu înlocuiesc edițiile integrale legale. Păstrate cele 6 ghiduri autentice/7 lecții instalate în pachetele naționale.
- Profil BAC necunoscut sau secții maghiare: nu primește varianta standard ca substitut. Progres BAC română separat după profil/sesiune; anul neverificat afișează avertizare.
- Bibliografie adăugată pentru **9 discipline BAC**, cu profiluri/variante/proba C distincte și baza anuală OMEC5211/2026 art3(1)–(10) confruntată. UB Litere2026: dosar și formulă, fără probă separată sau romane obligatorii; ASE2027: metodă informativă eseu+70/30, FABIZengleză+competență, fără transplant CSIE/Drept; UBBtematică2025/culegeri2026/consultații2027 separate; UMFIași alternativa Fizică are bibliografie proprie.
- Teste locale PASS: `test:exams` (45 bănci/3961 itemi), RO2027/bibliografie/literatură/admitere/pachete/review/boot; Chromium pebundle compilat **6.356.780 caractere**, nameguardPASS: bibliografie/hub/literatură la360/390/430px, toate18sarcinileEN și8BAC×2profiluri,17fișe/progresizolat, fărăAI live. Răspunsurile API de regresie sunt locale simulate, nu probe de cotă.
- **Limite:** nu toate495lecțiile literare, nu toate cursurile/licențele universitare, nu toate limbile moderne/secțiile maghiare, nu modul complet EconomieUBDrept și nu colecție exhaustivă de variante. Baremul este autoevaluat manual, nu notă oficială.
- Fărăcommit/push/deploy/workflowGitHub/buildAndroid/APKnou. UltimulAPK livrat **502002/UI1.0.181** nu include modificările prezente. Nu modifica versiunea peste surse vechi și nu porni rutine GitHub/AI care consumă cote fără acordul cerut de utilizator.

### Înregistrări anterioare (cifrele/datele depășite sunt istorice)


## Bibliografii RO — implementare în sursă, fără APK nou

Cerere nouă: bibliografii cu linkuri valabile pentru admitere după facultatea/programul ales, și pentru BAC/EN. Vezi `EXAM_BIBLIOGRAPHY_2026-12-06.md`.
- `exam_bibliography_data.mjs` / `exam_bibliography.mjs`:23referințe/20URL-uri cu conținut consultat la2026-12-06; buton înworkspace RO și în admitere după alegerea facultății. Grupe:documente oficiale / bibliografie indicată / recomandări / aprofundare. Data/anul/limitele/accesul legal afișate; sursa bibliografiei nu este cartea integrală.
- Prima selecție:UBBInformatică,UBDreptIFromână,UMFIașiMedicină,UAUIMArhitectură,UBLitereLLR,ASEEconomieșicomunicareeconomicăînafaceri,ASEFABIZAdministrareaafacerilorînengleză. Șapte combinații instituție/program, nu șapte universități distincte. Noile intrări sunt directoare de surse, nu reguli de concurs certificate.
- Admiterea se mapează prin program + sursa înregistrării selectate (+idbibliografie); nu după un nume introdus liber și nu transferă bibliografiaIași laCluj. Sursele UB/UAUIM/Iași2026 sunt istorice; ASE2027 are regulamentul de confruntat după publicare; UBB2027 oferă materiale, nu bibliografie completă. Litere:nu inventa listă de romane de admitere. Bibliografia de curs/licență rămâne separată de admitere.
- BAC/EN:surse generale; laRomână și programeprofil/DOOM3/lecturi suplimentare. Pentru celelalte materii bibliografia pe capitole rămâne incompletă. IndexBAC2024 etichetat ca arhivă, nu certificat2027. Nu închide remediereaEN/BAC.
- Excluse din noile linkuriverificate:URLDreptcuids149(ducearevistă),manuale.edu.ro(500),rutele demodele subiecte.edu.ro(fetchnereușit),PDFbroșurăASE(extragerenereușită). PaginaASElicență afost consultatăefectiv. Nu pretinde că linkurilevechi din alte module aufost reverificate.
- Unit/admissions/scope/examroutes/boot/literaturealignment/reviewPASS. Dry-runbundle+nume browserPASS. Chromium pebundle:bibliografie360/390/430px, literatură și hubPASS; bibliografie0cereriAI. FărăAI/neuronlive/deploy/buildAndroid/APKnou. Sursa curentă păstrează toate modificările anterioare.

## Domeniu universitar România — decizie confirmată a utilizatorului

- **Șase domenii:** Informatică, Drept, Medicină, Arhitectură, Litere/Literatură, Studii economice. Ultimele două au fost adăugate explicit și lista finală a fost confirmată.
- O selecție de instituții mari și programe relevante din țară, nu toate specializările. Utilizatorul a delegat selecția; **nu îi cere din nou o singură facultate personală** ca premisă a întregii etape.
- `UNIVERSITY_RO_PRIORITY_SCOPE_2026-12-06.md`: limita aprobată și criteriile următoarei selecții. `university_ro_scope.mjs` filtrează acum selectorul de admitere RO pe cele șase domenii și programele aferente deja existente; alte țări/catalogul global sunt păstrate. Instituțiile mari nu sunt încă selectate/verificate integral.
- Separă admiterea / examenele de curs / licența și cerințele instituției/programului/cohortei. Un domeniu afișat nu dovedește curriculum verificat. Nu inventa rankinguri sau aplicabilitate2027.
- Testele locale scope/admissions/examroutes/boot/literaturealignment:PASS, fără AI/network/cote. Fără APK/build/deploy nou. Continuă și restanțele de literatură EN/BAC, nu le declara închise.

## Literatură România — remediere parțială implementată, 6 decembrie 2026

Utilizatorul a aprobat remedierea de conținut, nu doar etichete. Raportul actualizat:
`LITERATURE_RO_EXAM_ALIGNMENT_AUDIT_2026-12-06.md` (include inventarul inițial separat de implementare).
- BAC2026: OMEC6059/2025 art.3(4) → OMEN4923/2013. **17 autori canonici în ambele profile**; lista veche de12 și excluderea Preda/Stănescu/Sorescu erau eronate și sunt corectate. Nu afirma validitate2027.
- `_ro_literature_study.mjs`:6ghiduri pe4opere autentice, comentarii/metode/teste/răspunsuri originale; instalate în7lecții din5pachete RO. Structură/proveniență/limite; nu opere sau programe integrale.
- `exam_ro_literature_alignment.mjs`:recapitulare/teste scrise mapate pe teme; lipsurile sunt afișate, nu umplute automat cuIX–XII. Ghidurile se încarcă din aceleași pachete versionate, fără fragmente/comentarii înHTML. Rendererul/workspace afișează proveniența; AI primește fragmentul doar la acțiune explicită.
- Banca BAC136→141itemi; corectată și confuzia persoanaIII=omnisciență. Blochează prezentarea simulării real drept umanistă; avertisment2027.
- Teste locale de conținut/mapare, pachete, examengine, rutare, cititor, boot:PASS. Chromium pe bundle dry-run:flux nou la360/390/430px + regresii workspace/hubPASS, toateAPI simulate; fluxul nou local are0cereriAI.
- Staging4537activePASS după corectarea restricțieiGB-ENG înservice/stager. Fără publicare/deploy/AIlive/neuron/buildAndroid/APKnou; ultimulAPK rămâne502002/UI1.0.181.
- **NEÎNCHEIAT:**programa2027, model/baremEN(fără a certifica12grile+redactare), restul acopeririiBAC/variantăumanistă, universitate pefișa facultății/programului/anului/disciplinei. Nu declara modulul complet și nu livraAPK peste surse vechi. Următorulpas:documentele și materialul lipsă, nu încă un simpluavertisment.

## Livrare verificată — APK502002 / UI1.0.181, examene România

- Sursă exactă **8488b485cdfa083e25f932bba29f924b3c07c6a7**, build **47838415684 SUCCESS**,
  job146695371819/5m55s. Proveniență, snapshot integral (inclusiv noua suită C++), browser pe bundle
  compilat (inclusiv hubul examene), compilare Android, keystore permanent, certificat, identitate,
  versiune și conținut snapshot: toateSUCCESS; pașii și metadatele release recitite prin API GitHub.
- Release public prerelease **education-test-47838415684**, ID472398449, draft=false.
  APK **85.397.254 bytes**, SHA256GitHub **a17f86c77c4fd4885d2436a290f221122f8df303af0ffb2c4bbf647efb844283**.
  Build-info657bytes, SHA256 **aeec8695a593e3bd464102fdcc1a8f7a92ead731a2d5c24fc2ced81547eb97a6**.
- APK: https://github.com/kokocf-ui/myPocketAi/releases/download/education-test-47838415684/myPocketAI-signed-education-test.apk
- Include lotul BAC Informatică C/C++ documentat mai sus și integralAPK502001/6e78f49;
  backendv212/b508a98a neschimbat. Notele release precizează conținutul, testele și limitele.
- Fără descărcare/rehash local alAPK sau instalare pe telefon; fără probe AI/cote live ori deploy.
  Rularea47837594922 a eșuat înaintea semnării pe aserțiunea de versiune veche, nu a livratAPK.


## Educație în lucru — România, BAC Informatică C/C++, UI1.0.181

Utilizatorul a ales România pentru continuarea „Pregătire pentru examene”. Lot implementat:
RO/bac-computing 58→66 itemi; minimul pentru suma cifrelor pare zero corectat111→100;
13 referințe C++ complete, explicate și compilate/rulate local; codul afișat inert lângă barem,
ascuns până la verificare/predare. Corecție race close/refresh la raport→repetarea greșelilor.
45bănci/3929itemi total (RO14,MD12,GB-ENG19); jurnalul anterior nu inventaria Anglia.
`npm run test:exams` PASS, 100simulări/13compilări/143execuții; browser hub sursă+bundle
nou PASS (360/390/430, barem, cod, simulare, review transition), boot/preview/snapshotPASS.
Detalii și restanțe în `EXAM_HUB_2026-12-04.md`, secțiunea2026-12-06. Nu pretinde audit
oficial nou, Pascal, toate profilurile sau test fizic. Fără AI/cote live/deploy. APK candidat
încă nepublicat; ultima livrare confirmată mai jos rămâne502001 până la verificarea noului build.

## Ultima livrare — APK502001 / UI1.0.180, voce la pornire + N↑ eliminat

Sursă exactă **6e78f492c3c5de058ee045d221514c4880a1064e**, build **47828859033 SUCCESS**, signed job146662140444/5m22s; release public prerelease `education-test-47828859033`/ID472331054. APK **85,394,414bytes**, SHA256GitHub **2392b9d288ac6d20f992c551c600820eaeb604bb594671d6cc77649253ec47b9**. GateurileProveniență/snapshot complet/JVM1257/browser compilat/compilareAndroid/keystore permanent/certificat/identitate/versiuneSUCCESS, metadate recitite prin API. Restabilește distanța+prima manevră dupăGPSvalid și la staționare; prioritate virajimediat și retryTTSinițial limitat. Include eliminareaN↑ și toate sursele502000, fără a readuce vocea lungă/QUEUE_FLUSH. Fără test fizic audio/GPS sauAI/furnizori live, fărădeploy/backend/main. Recalcularea rămâneforeground-only. Secțiunilecandidat/Nnepublicat/ultimul502000 de mai jos sunt istorice, acum depășite de această livrare. Rularea47827345156 a eșuat pe izolarea traducerii automate înfixture, nu a publicatAPK; noulbuild a trecut întregulgate cu mockoffline explicit pentru traducere. Detalii la finalulVERSION_JOB_AUDIT.md.

## Candidat UI1.0.180 — confirmare vocală la pornire, inclusiv staționare

Utilizatorul nu a plecat încă; raportează căAPK502000 nu spune distanța și prima manevră laStart. **Regresie introdusă de eliminarea introducerii auto în corecția anterioară**, nu dovadă nouă de eșecTTS/giratoriu. Bază25cd733 (toate fișierele restaurate comparate prin hash cuHEADremote înaintea editării, apoi metadateleGit realiniate fără schimbarea fișierelor). Include integralAPK502000/f1ee7e18 și eliminareaN↑ nepublicată.

`DrivingVoicePolicy.guidance`: dupăGPS valid/on-route, un singur mesaj scurt cu distanța rămasă și prima manevră, și la viteză0, fără a aștepta pragul de apropiere. Manevra scurtă apropiată din mesajul inițial contează ca rostită, nu se repetă la fixuri staționare/oscilații. Pentru prima manevră depărtată, previewul inițial nu suprimă atenționarea finală. La manevră imediată în mers se prioritizează indicația și se amână distanța până la un interval sigur. DacăGPS apropiat e imprecis, se poate spune doar distanța, nu un viraj neverificat. Fără pași se spune distanța cunoscută fără inventarea unei manevre. Funcția explicitRO/EN, restul păstrează politica precedentă.

TTS se poate inițializa după primulfix când mașina stă; serviciul păstrează copia fixului și are maximum12reîncercări locale la1s, fără a reîmprospăta timestampul (fix>30s respins). Retry oprit după acceptarea mesajului/Stop/shutdown; relansarea nu dublează vocea. Gateul antiîntrerupere/QUEUE_ADD și compactarea giratoriilor rămân. SnapshotAPK complet localPASS (~85s), JVM1257assertPASS (inclusiv1000oscilații existente, pornire staționară/fix înainte deTTS/mesaj o dată/prioritate imediată/ROEN). Nu este test audio sau instalare pe telefon; build/semnare urmează separat, fără probeAI/furnizori live/deploybackend.

## Schimbare nepublicată — eliminare buton N↑ din antet

După captura utilizatorului, butonulN↑ eliminat din `openRouteMap`, stilurile cu patru coloane eliminate/refăcute la3; antetul are doarÎnapoi/titlu/Închide. Se păstrează north-up auto și resetul real al rotației laStop/ieșire. Teste sursă și bundleWrangler/Leaflet real/rețea blocată la4viewporturiPASS, inclusiv două butoane și un singur rând. Catalog64466șiruri regenerat; fără versiune nouă/build/deploy/probeAI sau furnizori live. **Nu este încă în APK502000.** Deși schimbarea e frontend, APK-urile de test folosesc `TOOLS_UI_PREVIEW=true`: MainActivity interceptează pagina principală și servește `tools-ui-preview.html` dinAPK, nu frontendul web curent. Un deploy web nu o poate elimina dinAPK instalat; păstrată pentru următorulAPK, fără pornirea automată a încă unui build doar pentru acest buton. UltimulAPK public rămâne502000/f1ee7e18; această cerere nu autorizează ocolirea snapshotului cu hotpatch remote.

## Ultima livrare — voce în giratorii, APK502000 / UI1.0.179

Sursă exactă **f1ee7e1824708ef8a7b630755690561a8d6d11e2**, build **47685668438 SUCCESS**, job146196516015/5m12s, release public prerelease `education-test-47685668438`. **85,394,554bytes**, SHA256GitHub **b617ac91c7391c56afc0b673b5f1e64b097626b2674b71560a9603fafbced60e**. Include integral501999/56954491 și corecția vocală nativăJava: instrucțiuniRO/EN compacte, giratoriu/manevre apropiate o dată, prag în funcție de viteză, fărăQUEUE_FLUSH/repetarea fazelor vechi și fără blocarea primei manevre cu destinație lungă. Toate gateurileActions (inclusivJava/JVM1040assert, browser compilat, compilareAndroid, cheie permanentă/certificat/identitate/versiune/snapshot)SUCCESS; metadate/pași recitiți prin API. Fără dovadă fizică audio/GPS/giratoriu; nu e dovedit că vocea a provocat deriva markerului. **NecesităAPK nou**, fiindJava, nu patch de backend. Nicio probăAI/neuron/furnizor live/deploy/main. Recalcularea rămâneforeground-only, separată de vocea serviciuluiAndroid; backendv212/b508a98a neschimbat. Secțiunile „candidat” ori „ultima501999/501998” de mai jos sunt istorice; audit final în VERSION_JOB_AUDIT.md.

## Candidat după feedback vocal în giratoriu — UI1.0.179

Bazăf8a53e8b, păstrează integral APK501999/56954491. Utilizatorul precizează că incidentul s-a produs în giratoriu: indicație de ieșire prea lungă, reluată trunchiat; cere anunțuri scurte și o singură dată la manevre apropiate. Identificat `QUEUE_FLUSH` cu pauză fixă3.5s, faze800/200/100 independente și `announced.clear()` la schimbarea tronsonului GPS; sunt mecanisme plauzibile, NU reproducere a incidentului fizic. Vocea nativă nu scrie în GPS/marker, deci nu susține că a provocat direct devierea vizuală. **Corecția e Java în APK, nu poate fi aplicată doar pe backend** (utilizatorul presupunea că poate nu e nevoie deAPK; i s-a explicat).

`DrivingVoicePolicy.java`: compactare localăRO/EN cu număr de ieșire păstrat, fără nume de drum/paragraf la manevre scurte; short dacă segment<180m/următoarea manevră<100m/giratoriu. O singură fază pentru acestea, prag clamp(viteză×6s,30–120m), precizie<=15m. Manevre izolate: avertizare clamp(v×20s,200–800m), apropiere clamp(v×8s,70–200m), final clamp(v×3s,20–70m); GPS fără viteză folosește13.9m/s, nu oracol fizic. Faza acceptată e monotonă perID, nu se repetă la fluctuații GPS ori schimbarea tronsonului. Distanța rostită e cea curentă rotunjită, nu „100m” la8m.

`NavigationSpeechGate.java` + listener TTS: protejează și sinteza încă neîncepută, nu doar isSpeaking; QUEUE_ADD fără întreruperea frazei normale, fără backlog de instrucțiuni, watchdog numai pentru motor silențios blocat>15s. Stop/mute/recalcularea intenționată pot opri vorbirea. Se elimină introducerea lungă cu destinația/distanța la auto și salutul care ar bloca prima manevră. Bridgeul auto transmite text până la1200caractere ca numărul de ieșire de după180 să nu fie tăiat; compactarea e nativă. Niciun deploy/backend/probeAI/live. JVM local cu compilerECJ/JRE izolate în/tmp:1040assertPASS (1000oscilații incluse), plus bridge test. Snapshot APK completPASS înaintea ultimei eliminări a salutului auto; build semnat și verificările finale urmează. Nu este validare audio/GPS pe telefon.

## Ultima livrare — auto / mixt ascuns / indicii simple, 6 decembrie 2026

**APK501999 / UI1.0.178**, sursa exactă **56954491ffa9755d5e7063577ab55b2b0171eaa7**, build **47683479527 SUCCESS**, signed job146189672390/6m14s, release public prerelease `education-test-47683479527`.85,378,162bytes, SHA256 GitHub **db99ad606820dab0a0381f4bdedd9fec6d5bafd0e96418181db866561308f8ed**. Proveniență/snapshot complet/browser compilat/cheie permanentă/certificat/identitate/versiune: toate SUCCESS în Actions și metadate recitite prin API. Mixt ascuns, mașină păstrată, GPS/rotație/recalculare foreground și numere+săgeți simple integrame RO/EN. **Recalcularea NU funcționează cu WebView absent/în fundal/ecran blocat.** Via cere recalculare manuală sigură. Fără test fizic în mers, fără verificare actualitate hărți, fără probeAI/furnizori live/deploy/main. Backendul rămânev212/b508a98a. Secțiunile „candidat” și „ultimul501998” de mai jos sunt istorice. Detalii finale în VERSION_JOB_AUDIT.md.

## Candidat după feedback fizic APK501998 — navigație auto / mixt ascuns

Candidat **UI1.0.178**, pe sursa7a7332b4 care include integral APK501998/e1f0d8e6; APK nou încă nepublicat la această înregistrare. Utilizatorul a cerut ascunderea temporară a opțiunii mixte, păstrarea mașinii și repararea GPS/recalculării/hărții răsturnate; integramele sunt mai apropiate de model dar săgețile frânte derutează. `driving_tracking.mjs`: validare înaintea markerului, poziții precise/proaspete/ordonate fără salturi imposibile, aliniere limitată la geometria rutei, abaterea reală nu e ascunsă prin lipire forțată. Recalculare după3fixuri precise/6s, single-flight/timeout18s/cooldown30s/60s la eroare, coordonate explicite fără AI; păstrează destinația și actualizează sesiunea nativă. **Recalcularea este numai cu harta WebView deschisă; serviciul Android în fundal NU recalculează.** Rutele cu opriri intermediare cer oprire sigură/recalculare manuală, nu pierd opririle tacit.

Auto north-up, reset real `setBearing(0)` la ieșire și buton `N ↑`. Mixt ascuns în selectorul real cu două câmpuri și cel legacy, plus descrierea landing; transportul național/pietonal/backendul mixt nu sunt eliminate. Integrame: ID unic pe definiție și pe prima literă, săgeată simplă→/↓; geometrii/dicționare RO/EN păstrate. Oracle600+240 și browser3dimensiuni/bilingv/IDs pe ținte reale PASS. Regresii GPS/contract backend real cu furnizor simulat/timeout/cancel/native snapshot și browser Leaflet real PASS; gate snapshot complet PASS și toate testele browser compilate au raportatPASS (comanda cumulată a atins limita sandbox după ultimulPASS, nu s-a pretins exit0 pentru acea comandă). Fără probe AI/furnizori live, fără deploy backend, fără dovadă fizică în mers și fără verificare a actualității hărților. Detalii în finalul VERSION_JOB_AUDIT.md. Livrarea501998 de mai jos rămâne cea publică până la confirmarea noului build.

## Ultimul APK public — model de revistă RO/EN, 6 decembrie 2026

**UI1.0.177 / APK501998**, sursa exactă `e1f0d8e6100da4e82e31b958d140b83340ad156e`, build **47679893228 SUCCESS**, release public `education-test-47679893228` (nu latest production).85,375,266bytes; SHA256 raportat de GitHub `820fc5f6a75e8e3065886a0dc569eb5a487bb84191cdc360d850ddfbf88df62f`. Cheie permanentă/certificat/identitate/versiune/snapshot și browser compilat RO/EN/schimbare limbă verificate SUCCESS în Actions; fără test fizic pe telefon. Integrame mai mari, definiții interioare, fără bare; săgeți drepte și frânte de un pas. Vocabular nativeRO/EN, alte limbi indisponibile; Rebus separat rămâneRO. Backend/deploy/main neatinse, interjudețean nereparat/neconfirmat. Nicio probă AI/furnizor live. Secțiunile cu „candidat” ori livrări501997/501996 de mai jos sunt înregistrări istorice, nu starea livrării actuale. Evidența completă la sfârșitul VERSION_JOB_AUDIT.md.

## Cerință nouă / candidat după fotografia de revistă — 6 decembrie 2026

Utilizatorul a confirmat modelul clasic de revistă și generarea în limba aplicației, apoi a cerut implementare. CandidatulUI1.0.177 este în lucru, încă nu reprezintă livrarea publică de mai jos. **Integrame native RO/EN**, nu traduceri ale unui careu RO;3339cuvinte EN proprii,16geometriiRO/7EN plus transpunere, structură8×8minimum cu definiții interioare. Săgeți drepte și frânte de un pas, ținte explicite și ID stabil, maximum2definiții/celulă. Oracle-ul fizic păstrează cuvinte reale pe ambele axe/>=90%litere în două cuvinte/graf conectat;600bilingve+240fallbackPASS. Alte limbi indisponibile explicit; **nu sunt44limbi de integrame, nici Rebus separat în EN**. Panou/editor protejate de traducere automată; applyUiLanguage regenerează careul în loc să îi traducă răspunsurile. Test browser compilat3dimensiuni/ambele limbi/schimbare limbă cu editor deschis/unsupportedPASS; snapshot APK integralPASS. Doar teste locale simulate/rețea blocată; fără cote AI, deploy sau investigații live transport. Detalii în ultima secțiune VERSION_JOB_AUDIT.md. Vechea soluție mini-careu501997 nu mai este reperul vizual acceptat.

## Ultima livrare verificată — 6 decembrie 2026, corecție fizică integrame

APK **501997 / UI1.0.176**, sursă exactă `58e13ef17ec12c7cef6edab263163ad40820fbc1`, build **47675876056 SUCCESS**, release public `education-test-47675876056`.85,279,314bytes; SHA256 din API GitHub `1d1314c0b426aef6d414bed62790479df411cbc9fec6d92a143b0dd75d4ed4ad`. Permanent signature/identity/version/snapshot verification SUCCESS în Actions. Backendul public rămânev212/b508a98a; fără redeploy sau probe AI/transport live în această lucrare. Protecția de cote e în sursa acestei ramuri, nu extinsă automat în main. Oracle-ul nou respinge explicit vechiul model cu bare501996. Nu spune că incidentul interjudețean al utilizatorului a fost reparat. Detalii și limite în `VERSION_JOB_AUDIT.md`; înregistrările de mai jos despre501996 sunt istorice.

## Restricție explicită de cote / feedback fizic nou — 6 decembrie 2026

**Nu porni teste LIVE care consumă neuroni sau cote de furnizor fără acordul explicit al utilizatorului pentru acea rulare.** Un build APK, deploy, push, PR sau o cerere generală de reparare NU este acest acord. Folosește teste offline cu fetch/AI simulate; nu executa smoke_translation_live/smoke_eva_weather_release/canary direct fără aprobare. Guardul `scripts/live_quota_approval.mjs` refuză implicit; în Actions cere workflow_dispatch + approve_live_quota=true, local cere flag explicit numai după acord uman. Workflowurile standalone live din sursa acestei ramuri sunt manual-only, post-deploy probes opt-in. **Modificările de workflow nu protejează automat main sau sursele istorice înainte de integrare/dezactivare administrativă.** Nu promite protecție globală doar pentru că aceste fișiere au fost editate pe ramură.

Feedback telefon APK501996: interjudețean eșuat din nou; nu considera testele sintetice dovezi pentru ruta utilizatorului. Cere ruta/data/eroarea înaintea investigației specifice; nu dezactiva opțiunea fără decizia lui. Integrame: barele ascundeau șiruri arbitrare. Candidatul UI1.0.176 folosește intersecții reale, fiecare șir vizual alăturat de2+ litere pe ambele axe are definiție. >=90% dintre litere în două cuvinte, axe40–60%, graf unic conectat; fără bare. Careuri mai compacte, nu umpluturi pentru a păstra dimensiunea. Colț unic cu legenda→↓. Test independent respinge explicit fixture-ul generatorului livrat501996. La această înregistrare candidatul încă nu este publicat; versiunile publice de mai jos rămân valabile până la confirmarea buildului nou.

## Livrare după feedback fizic APK 501995 — 6 decembrie 2026

**APK public actual: UI1.0.175 / Android501996**, sursa exactă `70b7311c615fd4d36e79d8742543aa7aa923e199`, build **47671025059 SUCCESS**, release `education-test-47671025059`. Include întreaga linie a APK501995, nu doar un număr mărit. SHA-256 `27c1d753ba80526849847891c859c140f394e3507270d17ce65fbd075a05f321`. Semnătură permanentă/certificat/identitate/snapshot și browser compilat verificate. S-a prins înainte de publicare o eroare sed care reutiliza501995; parserul nou ia toate mențiunile și codul501996 este verificat prin digestul build-info. Draftul cu cod repetat a fost șters, nu livrat.

**Backend public v212**, sursa `b508a98ab0bc90e37e4b63c0fd00da46bee36bb9`, deploy/verify **47669765909 SUCCESS**, floor actualizat. Corecții: până la șase candidați înaintea filtrării de acces și limitei finale; diversitate mod/coridor; cache pietonal per căutare; păstrarea manevrelor în prima/ultima etapă. APK-ul îmbogățește și traseele vechi fără instrucțiuni, fără dublarea cererii de acces. Integrame fără Complexitate/celule moarte, bare vizibile și două definiții acționabile;600 generări și browser mobil compilat trecute. Sudoku separat neschimbat.

Live sintetic **47670064417** pe v212: Oradea local/mixt fiecare4/4 complete, toate4 cu autobuz,2–4 instrucțiuni pietonale per etapă. **Nu dovedește alternative pe traseul fizic al utilizatorului.** Test fizic propriu nerulat. Imaginea Oracle modificată/testată dar NEPUBLICATĂ; backendul public corectează selecția candidaților serviciului existent. Fără deploy frontend web/main merge/plan plătit. **Aerian/internațional rămâne nerezolvat**; contextul istoric de mai jos nu descrie noul APK ca testat fizic sau transportul ca reparat global. Detalii finale/run/hash/limite în ultima înregistrare VERSION_JOB_AUDIT.md.

## Stare verificată — incident transport, 6 decembrie 2026

Ramura lucrării `arena/9482b559-mypocketai` (baza sesiunii a365e944). Nu reveni la această bază pentru builduri: a fost integrată fast-forward sursa APK 501994 (`ae4c9bfb`) înainte de remedieri. APK nou public **interfață 1.0.174 / Android versionCode 501995**, `education-test-47666658061`, sursa exactă `9043a5ae432f4bca0fb98439530c8de14cd3032b`. Buildul original a trecut semnarea/certificatul/browserul mobil; publicarea Actions a eșuat 403, apoi **același artefact** a fost recuperat în 47667206351 și publicat prin conexiunea GitHub a sesiunii. Nu confunda eșecul pasului de release cu un build eșuat. SHA-256 în VERSION_JOB_AUDIT.md și release.

Backend public **v211**, sursa `fe9aa52116c014e3ddd11fa20a88d0ddeae08935`, pas deploy reușit 47667644758; verificare separată **47667867248 success, verify-only, fără redeploy**. Frontendul web de producție NU a fost publicat și nu s-a făcut merge în main. Floor backend actualizat. Contul Cloudflare este **Free**, plafonul 50 subrequests rămâne: un `[limits]` custom a fost respins API 100328 și a fost eliminat, fără schimbare de abonament.

Remedieri: accesul pietonal verificat se include efectiv în `legs` (și compatibilitate APK cu vechiul răspuns); transferurile GTFS legacy la același stop_id sunt validate fără coordonate inventate; accesul neverificat/cronologia imposibilă rămân respinse. Îmbogățirea RO încearcă fiecare clasă de vehicul înaintea altor variante mai rapide din aceeași clasă. AbortSignal.any nu este presupus disponibil în Workers; folosim combinatorul portabil din transit_deadline.mjs. Zborurile pentru distanțe locale sunt `not_applicable_local`, nu global `disabled`; candidații aerieni fără conexiuni nu sunt declarați inexistenți sau promovați în trasee complete.

**Rezultat live final 47667828589:** local Oradea 4/4 complete; Cluj→Brașov 7 primite, **5 complete (2 rail + 3 road)**. **Aerian/internațional NEFINALIZAT:** 1 candidat, 0 conexiuni complete, `airport_time_zone_unavailable`, eroare de plafon subrequests încă prezentă; MOTIS internațional neconectat. Reducerea fan-out la 6 graph / 8 local / 2 air-enrich nu este o garanție că toate căutările încap în 50. Următorul pas necesită separarea bugetată a etapelor în invocări distincte și surse autorizate pentru conexiunile lipsă, nu activarea tacită a unui plan plătit și nu relaxarea validării. Test fizic pe telefon nerulat. Detalii, eșecuri intermediare și probe în VERSION_JOB_AUDIT.md.

## REGULĂ PRIORITARĂ — proveniență și jurnal după fiecare lucrare

La începutul fiecărei lucrări citește `VERSION_JOB_AUDIT.md`, verifică ramura curentă și modificările locale (`git status`, `git log`) și compară cea mai recentă versiune APK de test publicată pe GitHub cu sursa curentă. `main` sau numele unei ramuri istorice din acest fișier nu este automat cea mai recentă versiune folosită de utilizator. Respectă ramura sesiunii, nu schimba ramura și nu suprascrie munca existentă. Dacă sursele diverg sau proveniența nu poate fi demonstrată, oprește publicarea și verifică diferențele; nu presupune că un `versionCode` mai mare dovedește cod mai nou.

La sfârșitul **fiecărei lucrări**, adaugă în `VERSION_JOB_AUDIT.md` o înregistrare datată: cererea, ramura, commitul de bază, sursa exactă a buildului/deployului (dacă există), versiunea UI și versionCode, linkurile run/release, teste trecute/eșuate/nerulate, limitele reale și ce urmează. Menționează separat starea codului local, a backendului publicat și a APK-ului; nu numi o lucrare finalizată dacă un build/deploy a eșuat. Publică jurnalul pe ramura sesiunii atunci când utilizatorul cere rezultat pe GitHub; nu stoca chei, mesaje private sau date ale utilizatorilor. Nu pretinde că instrucțiunile garantează automat actualizarea de către toate sesiunile viitoare.

**Bază minimă obligatorie, verificată la 2026-11-30:** ultimul APK de test semnat 1.0.164 `education-test-46479074447` din `78c932baa84f1bd7b19d4c516e20f3a8975d48e5`, backendul v209 publicat din `4adc1349cb61cf0a79f14ee2f4d2e0135bc3985b`, cu auditul rezultatului în această ramură. Înainte de orice lucrare nouă verifică starea Git/GitHub, ultimul release semnat și ultimul **pas de deploy efectiv** (un run eșuat poate totuși să fi publicat, iar verify-only nu publică). Compară prin GitHub commiturile respective cu sursa candidatului; dacă nu sunt strămoși sau nu poți demonstra proveniența, oprește build/deploy și explică divergența. Nu presupune că un număr de versiune superior înseamnă surse mai noi; nu ocoli prin redenumire sau resetarea versiunii. Nu schimba ramura Arena pentru a rezolva divergența.

`scripts/check_latest_test_base.mjs` verifică sursa celui mai recent APK de test și un **prag fix** pentru backendul v209; candidatul semnat și backend-only manual folosesc controlul. Modificarea din această ramură adaugă același control înainte de deployul frontend și backend pe `main`, dar el **nu protejează main până când modificările sunt integrate acolo**; workflowurile vechi de pe alte ramuri pot să nu aibă acest control. Pragul backend NU se actualizează singur și NU detectează toate publicările ulterioare: după fiecare deploy verificat actualizează-l și jurnalul, iar la început verifică GitHub independent. Fiecare APK de test publicat include `myPocketAI-build-info.txt` cu commit, versiune, hash și run. Aceste controale nu certifică funcționarea live sau pe telefon și nu protejează publicări făcute în afara workflowurilor. Pentru linii divergente, compară și integrează explicit înainte de publicare.

## Etapa curentă — UI: cadru fix și navigare ✕/‹ (2026-12-01, ramura `arena/436a0587-mypocketai`)

Baza corectă este linia `caa7978e` (`ed35b952`, conține APK-ul 1.0.164 `78c932b` de pe telefonul utilizatorului și backendul v209), NU `main` și NU `arena/7548acf3` (redesign-ul cu Înapoi/✕ în antetul global, `57f7bf3`…`e1a8dcc`, considerat defect; release-urile 501943/501944 provin de acolo; cu acordul utilizatorului din 1 dec. 2026 sunt excluse explicit (tag + commit) în `REJECTED_TEST_RELEASES` din `scripts/check_latest_test_base.mjs`). Deciziile UI: vezi „CADRU FIX AL APLICAȚIEI”, „NAVIGARE ✕ / ‹ ÎN HOTELURI ȘI HĂRȚI”, „NAVIGARE ✕ / ‹ ÎN EDUCAȚIE”, „NAVIGARE ✕ / ‹ ÎN ORGANIZARE PERSONALĂ”, „MAI MULTE INSTRUMENTE: ✕ / ‹ ȘI CADRE” și „PAGINILE BAREI DE JOS” mai jos; jurnal în `VERSION_JOB_AUDIT.md`. APK de test semnat cu toate modificările UI: **1.0.169, versionCode 501949, `education-test-46866802567` din `882ffca`** (2 dec. 2026; = `main` după merge-ul aprobat #560–#562 și deploy-ul Cloudflare `46866414933`; motorul de traducere pentru întreaga aplicație, Matematica universitară păstrează anii 1–N, peste 1.0.167: ✕/‹ centrate, cadrele Educației până la dock, filele Creează imagini) — noua bază minimă pentru lucrările următoare pe această linie. **Regula traducerii (2 dec. 2026): aplicația este pentru toată Europa — orice text vizibil nou trebuie să ajungă în catalogul generat (`node scripts/build_ui_literal_catalog.mjs`, extrage și din documentul randat) sau, dacă e editorial/dinamic (bancuri, maxime, lecții), să fie tradus explicit prin `eduTranslateMaterial` cu cache; datele/numerele cu `pocketSpeechLocale(state.language)`, nu ro/en. Conținutul utilizatorului nu se trimite niciodată. Test: `tests_translation_coverage_20261202.mjs`.** Merge în `main` doar la cererea utilizatorului (ultimul: 2 dec. 2026, aprobat; push în `main` = deploy live).

Ferestrele (dialog/section.answer-reader/role=dialog) care nu țin de Educație/Instrumente/Hărți-Hoteluri primesc ✕/‹ prin `window_nav_ui.mjs` (`pocket-win-back`/`pocket-win-x`); recunoașterea butoanelor e multilingvă (44 de limbi) — nu reveni la liste doar ro/en. Anunțul de nepotrivire a limbii (`assistant_language_gate.mjs`) este text fix în limba detectată, fără model și marcat `translation_status:'localized'`.

Ecranele cu grupuri de carduri (≤6 în Instrumente/Sarcini, ≤8 în Educație) umplu spațiul până la dock prin `card_group_fill_ui.mjs`; paginile de lucru Organizare au cadru unic. Mesajele doar de politețe (`assistant_social_turns.mjs`) nu ajung la căutare/model; dovezile web se trimit separat de mesajul utilizatorului.

**Educație — clase/ani (2 dec. 2026, UI 1.0.173):** o materie arată DOAR clasele în care se predă oficial (programă + manual) ȘI pentru care există lecții naționale scrise, plus Universitate. Sursa unică: `education_teaching_years.mjs` (`EDUCATION_TEACHING_YEARS` = ani oficiali verificați — RO: mate 1–12, lit. 1–12, ist./geo. 4–12, informatică 5–12, fizică 6–12, chimie 7–12, biologie 3–12 cu 3–4 „Științe ale naturii”, astronomie fără ani școlari; `EDUCATION_AUTHORED_YEARS` = cataloagele `authored/` + fișierele literatură FR/CP, HU/1–4 + lecțiile ist./geo. DE/ENG/FR/IT/MD/PL). Filtrul e aplicat în `eduYearOptions` (`eduTaughtYearsOnly`), `computing_ui` (`taughtLevels`), `scienceGroups`, `hgGroups`, `litGradeIdsFor`. Fără „în pregătire”, fără lecții generice pentru ani nescriși; Matematica nu e încă filtrată pentru alte țări. Când adaugi lecții noi pentru o țară/clasă, completează registrul și `tests_education_teaching_years.mjs`. Nu repara doar conținutul — selectorul de ani trebuie filtrat (eșec repetat al agenților anteriori). **Regula utilizatorului (2 dec. 2026, după 1.0.173): doar lecții după manual — fișe de lucru sau opționale fără manual NU interesează** (Astronomie RO rămâne doar Universitate, deși există opționalul de liceu OMEC 4414/2026). Structura RO de gimnaziu confirmată de utilizator: Fizică din clasa a VI-a, Chimie din a VII-a, Biologie V–VIII — corect așa.

Semnele ✕/‹ ale butoanelor compacte se desenează DOAR prin `nav_glyph_css.mjs` (`NAV_X_GLYPH`/`NAV_BACK_GLYPH` + `NAV_GLYPH_HOST` pe buton): mască SVG centrată absolut. Nu reveni la `content:'✕'`/`'‹'` (caracterele de font stăteau decentrate pe telefon, 2 dec. 2026). În Educație, ultimul cadru trebuie să ajungă la dock (fără `padding-bottom` de 112px).

## Etapa recentă — fabricație auto și surse europene (2026-11-30)

Backend v209 este publicat din `4adc134` și verificat ulterior fără redeploy; UI/APK rămâne 1.0.164 din `78c932b`. Criteriul explicit de fabricație cere date de producție, nu an de model, an afișat sau prima înmatriculare; cazul live UK a avut 0 rezultate explicite față de 12 pentru cererea generică. Aceasta nu dovedește absența ofertelor și recunoașterea formulărilor nu este universală. DealerMAX MCP italian a răspuns live, dar nu este integrat: căutarea semantică nu filtrează modelul exact, există valori zero/TVA, iar drepturile de afișare/export în aplicație necesită clarificare. Trellistate HTTP 500, Domoleo drepturi și acces neconfirmate; nu afirma acoperire europeană completă. Linkuri, teste și limite în `VERSION_JOB_AUDIT.md`.

Textele de mai jos sunt **istorice**; orice „branch activ” vechi nu înlocuiește nota de ramură a sesiunii curente și nici auditul actual.


> **CITEȘTE ACEST FIȘIER LA ÎNCEPUTUL ORICĂREI SESIUNI NOI.**
> Istoricul conversațiilor dintr-un chat anterior NU se transferă automat într-un chat nou, dar acest fișier + fișierele de audit din repository + `git log` pe `main` păstrează evidența exactă a ceea ce este gata și a ceea ce urmează. **Actualizează acest fișier la finalul fiecărei etape majore înainte de merge în `main`.**

---

## 1. Reguli permanente de lucru cu utilizatorul

**ULTIMA ETAPĂ — CORECȚII FEEDBACK TELEFON LIVE (CĂUTARE POI MULTI-ORAȘ, DEDUPLICARE GĂRI, VICTORIA STATION, PARITATE „TRASEU PE HARTĂ” ȘI UI TRANSPORT):**
Branch activ `arena/9d2fdd81-mypocketai`.
Rezolvat în `backend.js`, `index.js`, `journey_suggestion_rank.mjs`, `one_field_journey_ui.mjs`, `national_public_transport_ui.mjs`, `ro_urban_walking.mjs`, `transit_viewport_ui.mjs`:
1) POI fără localitate explicită (`muzeul țării crișurilor`): suprimare bias GPS extern + interogare UTF-8 `/v1/geocode/search` + extindere regională `/v2/places` (cerc îngust pe categorie + `populated_place.city` 15 km) cu păstrarea denumirii localizate (`name:ro` / `name`) în etichetă → returnează live atât **Oradea** (`Muzeul Țării Crișurilor, Calea Matei Basarab, 410464 Oradea, Romania`), cât și **Beiuș** (`Muzeul Țării Crișurilor, Aleea Moților, 415200 Beiuș, Romania`).
2) Eliminat triplicarea `Gara Centrală, Piața București, 410730 Oradea, Romania` (deduplicare după etichetă/cod poștal/stradă în `journey_suggestion_rank.mjs`, `one_field_journey_ui.mjs` și `national_public_transport_ui.mjs`).
3) `London Victoria Station` în transport public național UK: potrivire multi-token normalizată pe `[p._name, p.label, p.city]` + includere tokeni oraș în `journey_suggestion_rank.mjs` → returnează live `Victoria, London, United Kingdom`.
4) Paritate afișare traseu final mixt cu coordonate (`Traseu pe hartă`): `directMap` extins la `mappedJourney` în `index.js` (`verifyAccess()` + `openTransitJourneyMap`), coordonate complete pe segmentele pietonale în `ro_urban_walking.mjs` și etapă pietonală inițială verificată în `openTransitJourneyMap`.
5) Buton localizat `Șterge` (`.journey-clear-field-btn`) sub câmpul de căutare în `Deplasare spre…` și în transportul național; înălțime normală (`min-height:48px`, override padding zero) pe `Actualizează plecările`; aliniere flex centrată pe `Caută trasee`.
Publicat cu acordul utilizatorului (fără merge în `main`, fără deploy frontend producție, fără modificări Oracle/HERE/paid):
- Deploy backend Worker (`deploy-cloudflare.yml` `backend_only=true`): run `46135942708` SUCCESS din `b5e6db1`.
- Live geocoder & station smoke (`test-journey-live-city-prefix.yml`): run `46136056225` SUCCESS (confirmat live: `muzeul țării crișurilor` → Oradea + Beiuș, `gara, Oradea` → o singură `Gara Centrală`, `London Victoria Station` → `Victoria, London, United Kingdom`, plus prefixele `O`..`Oradea`).
- APK semnat de test pe branch (`build-android-apk.yml` `publish_signed_apk=true`): run `46134762713` SUCCESS (inclusiv testele Playwright din CI), `versionCode 501896`, prerelease `education-test-46134762713` (`7c1d99a`).

**ETAPA ANTERIOARĂ — RAFINARE CĂUTARE ADRESE, POI ȘI „DE LA A LA B” ÎN „DEPLASARE SPRE…”:**
Rezolvat în `backend.js` (`journey_suggest`), `journey_suggestion_rank.mjs`, `one_field_journey_ui.mjs`, `assistant_bare_destination.mjs`:
1) POI + localitate explicită (`Muzeul Țării Crișurilor, Oradea`): `/v1/geocode/search` + retry UTF-8 + fallback strict Geoapify `/v2/places` în cerc 15 km filtrat pe localitate (zero apeluri AI/Exa; nu substituie cu *Beiuș* sau *Sântandrei*).
2) Eliminat wrapperele metropolitane (`Oradea Metropolitan Area` / `Zona Metropolitană`) din `candidates`, `completions` și etichete (`isSupraLocalLocality`, `specificLocality`, `stripSupraLocal`).
3) Suprimat completările redundante când localitatea tastată este deja confirmată exact (`Strada Nufărului 12, Oradea`), păstrând prefixele parțiale (`O`..`Orade` → `Oradea`).
4) Deduplicat `stradă + număr + localitate` (clădire pură preferată față de magazine de la parter; coduri poștale contradictorii eliminate când nu s-a căutat după cod poștal).
5) În UI, destinațiile verificate sunt afișate înaintea completărilor și diferențiate vizual; fluxul „de la A la B” păstrează expresia la completare/editare și rezolvă coordonatele verificate ale plecării (inclusiv când GPS-ul telefonului este în UK).
Run-uri: backend `46130762241` SUCCESS, smoke `46130922875` SUCCESS, APK `46130492331` SUCCESS (`versionCode 501895`).

**ETAPA ANTERIOARĂ — ORADEA DIAGNOSTIC READ-ONLY (NUfix/NUdeploy):**
User „Ok, continuăm” aprobă diagnosticul Oradea înainte de schimbări.
Raport ORADEA_READONLY_DIAGNOSTIC.md. Workflow existent mixed-live-diagnostic
inputnou probe_oradea_readonly → jobizolatfărăsecrets; live-mixed SKIPPED,
chiar dacăalteinputs sunttrue. Run46000807025/check140511665049 SUCCESS:
un singurdownloadpublicZIP înmemorie, fărăimport/republicare/rawartifact;
HTTP200/676657bytes, SHA57721d7640cbc0d60f0711d96e75bb68ee4c1d5aac94f6c660e9ae73f4cb2a68,
555stops/60routes/6365trips, calendar20261125–20270220, 1serviceID activDec3/Dec5,
Europe/Bucharest, feedversion3.47. NUlicențăaprobată/validaretoatestoptimes/rutăreală.
2cererilocale sinteticeaceleașipuncte47.043244,21.95854→47.0612,21.9473:
Dec3 10:00+02 șiDec5 02:05+02 ambele HTTP200/ro_urban_feed_unavailable/
providerstatusfeed_not_loaded/regionromania,0journeys. Controlunicsuplimentar
fărăcountryhints, fărăredownload:46001120517/check140512720538 SUCCESS,
Dec3 10:00+02 → regionoradea,aceeașieroare. Total1ZIP+3localrequests, noflight/
search/walk/HERE/paid. 7PythonreadonlysafetytestsPASS. scripts/diagnose_oradea_readonly.py
implicitOFF; --legacy-control-only separăcontrolulfărărepetare.
CAUZA PRIVATĂ EXACTĂ NECONFIRMATĂ: ro_urban_client mapeazăORICEHTTP503 la
feed_not_loaded;reproduslocal JSONmissingfeed și plain503outage→acelașistatus.
Nuafirmaoradea.jsonlipseștefărăinventarprivat; healthz=livenesschiar0feeds.
LoaderciteșteJSONonce/startup; nudescarcăZIPautomat. Sourcepublicexistă și calendar
acoperădatele; problema nu e explicatădoarprinnighttime sau dispatchromania.
Volumulprivat/mount/fișiere/permisiuni/raw503/serviceversion neinspectatedinaceastă
sesiune. RaportincludecomandăDOARcitireîncontainer existent, tokenfolositintern
nicilogat/cerutînchat; NEEXECUTATĂ. Nurestart/reimport/permchange/VPCchange/deploy/
APK/mainmerge/Oracleoperations. Modificatnumaidiagnostic+docs, nuruntime/configlive.

**ULTIMA ETAPĂ — SURSE FĂRĂ API KEY IMPLEMENTATE, INACTIVE:**
User: „Implementăm ce avem deocamdată”. Raport KEYLESS_PUBLIC_TRANSPORT.md.
NO: Entur existent păstrat, lowercase ET-Client-Name + atribuire NLOD în rezultate;
nu activat. BE: irail_national_transit.mjs + registry/policy/Worker dispatch,
rail-only stație→stație, direct+transfer same-station >=2min; walking vias refuzate,
endpoints <=150m, toate punctele/stops reverse-country verified. Fără fare/seats/
geometry/door-to-door/realtime blanket. Necesită flags+terms+User-Agent real și
IRAIL_RATE_LIMITER.limit global; binding/infrastructură NUprovisionate/activate.
GTFS pentru DE/FR/IE/LU/CZ(PID)/CH: keyless_gtfs_sources.json comun Python/JS,
compiler offline scripts/build_keyless_gtfs_index.py, runtime keyless_gtfs_transit,
registry intercity/public + backend; NU urban/airport/crossborder autoselect.
Source-specific optin PUBLIC_GTFS_ENABLED/REVIEWED_SOURCES/ASSETS, OFF implicit.
GTFS local noon-minus12 elapsed UTC (DST/25h), calendar+exceptions, <=7zile
snapshot freshness, fereastră2–7localdays, directridesonly/24hquery/150m/100ms;
nu transfergraph/walk/frequency/on-demand/realtime. Operator/route selection
explicit păstreazăTOATEintermediatestops chiarstrăine. Index<=5MiB/10ktrips/
100kcalls, oneparsedsourcecache, nicidescărcareZIP peruser, niciproviderfallback.
NU freeWorker CPU/memory acceptance; fullcountryfeeds potdepășibuget și sunt
refuzate până laselecțieexplicită+profilare. Nuafirmafeednațional/coverage completă.
Noile surse au numai synthetic/local contract proof, NUnewactualGTFS/liveprobe.
PASS npm test:keyless-transport (9PythonCLI+6iRail+5GTFS+3actualWorker fixtures),
npm test:national-transport, npm test:mixed-orientation, check/boot/diffcheck,
Wranglerbackenddryrun. Test Entur countryguard actualizat pentru noul BEadapter;
nu relaxare countryvalidation. Configlive nemodificat, no flags/assets/limiternoi,
nodeploy/APK/HERE/paid/Oracle/newserver/mainmerge. APK501894/backendv187 neschimbate.
Rămân: reuse/licence/privacy review, limiterglobal real, feedsactuale+refresh/
distribuire și resursefree, rute reale+backendmatching înainteactivare/release.

**CERERE NOUĂ — TRANSPORT PUBLIC ÎN REGISTRUL ȚĂRILOR:**
User: „Hai să băgăm și în registrul țărilor transportul public”. Implementat
SmartRegistryv3 public_transport/transportpublic + EuropeanSourceCatalogv2.
49profile păstreazăurban/domesticadapters; open_surface_gtfs înregistrează
supplementary/international candidates distinct, NUcountrywide/urbancoverage.
public_transport_sources.mjs centralizeazăID, modes coach/train, licence/gates,
observedcountriesGB/FR/CZ/DE/RO (NUlistăcompletădeservită), configuredpredicate
comun loader+registry(flagtrue + callableassetsbinding). OFFimplicit, fărăload/
providerrequests la citireregistry. MetadataAPI arată supplementary_sources/
international_sources/public_transport_registered, domestic supported/configured
nemodificate. Nu transformăFlix în plannernațional, nuactiveazăFR/DE/HERE etc.
Selectarea exclude flight/ferry/walk/drive/airport/urban și țăridinscopînexterior;
publiccrossborder nu apeleazărețeleurbanedouățări. Local/coach/trainstage separate.
PASS new49profile/config/realWorker-metadata fixture; npm national-transport
(inclusivHERE/DE/FI/EE/NO/RO/GB), mixedorientation, check, boot, backenddryrun.
Testfixturecalendarnationalexpansion clockfrozen prin t.mock, NUrelaxaredateprod.
Raport PUBLIC_TRANSPORT_COUNTRY_REGISTRY.md. Fărăliveprobes/deploy/APK/paid/
HERE/Oracle/mainmerge. ReleasegatesfreeWorker+ODbL/PAN rămân; APK501894/livev187
f7ab634 neschimbate. Înregistrare≠activare/acoperire/acceptarepe telefon.

**ULTIMUL REZULTAT — ORAR + AMBELECAPETE + REPLAY REAL (OFF, fără deploy/APK):**
Run45992442387/check140483405966SUCCESS,sourcee3f3aee: replay offline al
răspunsurilorREALE din45991954687, ZEROproviderrequests; toate live/healthsteps
SKIPPED. Purecomposer verifică traseulsintetic9legs: Dec3 06:22UTC→Dec5
00:59:16.628UTC. ModeSignature train→metro→coach→coach→coach (+walking),
fareCompletefalse/transferProtectionfalse. Wrongdayegressmutant REJECTED.
Nu este noulivefetch/seats/fare/phoneacceptance. Detalii OPEN_SURFACE_RUNTIME.md.
Compiler+runtime sunt integratebranch dar OPEN_SURFACE_ENABLED/ASSETS inexistente
în configlive. Niciodeploy/APK/HERE/Oracle/paid/mainmerge. APK501894/backendv187
f7ab634 neschimbate. RELEASEGATES: fullindex8.6MBNodeheap72–74MiB/search75–103ms
NU Worker/freeCPUacceptance. Reduce queryfootprint/indexing sau clientcompute;
nuactivaplanplătit/servernou caocolire. ODbL/PAN redistribuireformatoriginal/
registrare+refresh încădeînchis înaintepublic. Apoi backendmatching+signedAPK.
FinalPASS: mixedorientation/reportedfailures, actualWorker contracts+walking/
TfLgeometry/date,11Python, wranglerB+Fdryrun/nameguard, compiledmobilemixed+
streamedprogress360/393/430, navheading/fullscreen/maneuvermodel. Fullnpmtest
rămâne cunoscut blocat la tests.mjs:27 hotelradius5000vs2000 (nu fullsuiteverde).

**ISTORICUL ETAPEI — INTEGRARE ORAR OPEN-SURFACE (OFF, fără deploy/APK):**
User: „Dacă mai este de rezolvat, eu zic sa continui”. Sursa oficială intră în
runtimebranch prin searchMixedIndicativeOptions independent de zbor/Exa/Brave.
Compiler Python→JSONasset, plannerJS UTC-only feed, calendar+exceptions,3rides/
72h/45m same-sourceID. NoZIPdownload perrequest. max2candidates, sharedlocal12cap,
2accesssamples+1egress/candidate; ordinaryplanner reused. UI păstrează orar/
stații reale+gaps; complet numai după ambelelocale și verificări geografie/orar.
Flag OPEN_SURFACE_ENABLED + OPEN_SURFACE_ASSETS NEACTIVATE; nicio configlive nouă.
LicențăODbL/PAN republicareformatoriginal/registrare încă de închis înaintepublic.
OPEN_SURFACE_RUNTIME.md: contract/activare/limite. Manual workflow nou
mixed-live-diagnostic.yml (prove_surface_runtime=true) pentru actual-source JS/resource proof și opțional
TfLpublic cu sourcebackend + un singur egressROdomestic. Run45991226188/check140479263073SUCCESS: index8.63MB/41,327validtrips,
72.1MiBNodeheap/169.5MiBRSS,search103ms. NU Worker/freeCPUacceptance; featureOFF.
AccesLIVE branchTfL Dec3 06:22→07:46UTC,boarding08:30. EgressHTTP200 clar
ro_urban_feed_unavailable/feed_not_loaded/oradea. Nufulljourney.
Etapanouă: optional shortwalking fallback folosește standalonewalking existent,
75m endpoints/providerduration+geometry, estimateflag/shared12cap/noquotaoverride.
TfLlineStringJSON nu encodedPolyline; parsernou+endpointcheck reparăcoords
aproapezero. Run45991954687/check140481713942SUCCESS: TfLgeometrypoints21/476/30/198/36,
Londoncoords corecte. ROwalkingreal3469m/3256.628s/95points,75mends verified,
Dec5 00:05→00:59:16.628UTC estimated. 2accessqueries/6TfLHTTP +1ROtransit
+1standalonewalkingHTTP, noflight/HERE/Exa/Brave. Ambelecapete verifieddar
completefalse: graph dubla marginile în itineraryTfL validat deja. Fixnou
localItineraryId/localLegIndex numai adjacency sameprovider/nonflight,
nu modifică marjeîntresurse/45mcoach/15mboarding/10megress. Purecomposer
composeOpenSurfaceOption permite replayartifact existent fără cererinoi.
Offlineworkflow surface_replay_run=45991954687 finalizatSUCCESS45992442387; veziultimulrezultat.
ResurseNode222ms/heap74MiB/RSS162MiB NUWorkerfreeCPUproof. FlagOFF încontinuare.
PASS runtimefixture Pythoncompiler→JS, mixedorientation, unifiedresults, boot,
compiled browser360/393/430 inclusiv sourcepartial/stops/Back/complete details.
Nu confunda fixtures/UI cu proba live. Nu activa HERE/paid/Oracle/main/deploy/APK.

**ETAPĂ OPEN-GTFS + DATA LEGĂTURILOR LOCALE (fără deploy/APK):**
Feed oficial FlixBus/FlixTrain descărcat efectiv prin Actions, nu fixture:
2072 stops / 1224 routes / 41333 trips, valabil 20261123–20270523.
Runs45985222438(topologie),45985522457(orar),45985736746(2endpointchecks).
Pentru test sintetic 2026-12-03T06:00Z, sursa dă Victoria→Paris→Prague→Oradea
și Victoria→Hamburg→Oradea. Orare UTC, transferuri la același source stop ID,
min45m; NU locuri/preț/protecție transfer/door-to-door. Python diagnostic ONLY,
NU runtime integrat. Licență ODbL+condițiiPAN, atribuire/redistribuire de tratat.
Ultimul live accessTfL a întors Nov27 în loc de Dec3: NU legătură validă.
Egress NECUNOSCUT: annotation4096truncated; fără rerun doar pentru logging.
Cauză source confirmată: departureAt/effectiveDepartureAt inițializate numai
în branch regional/internațional. Acum validate înainte de branching; duplicate
eliminate. TfL London walltime→UTC canonic; DST ambiguous/gap rămâne null.
TfL arrivalPoint coordonat păstrat, fallback legacy arrivalLatLon în connector.
Noul tests_mixed_tfl_endpoint_date verifică realWorker dispatch cu PROVIDER MOCK:
data/ora viitoare, DST, coords și refuzul răspunsului de azi. NU probă livefix.
Probe local compact+per-end notices+artifact7zile pentru rulari viitoare.
PASS check, mixed-orientation, transit-reported-failures, sharedTfL/calendar/
flightconnector, 11Python. npm test se oprește în tests.mjs:27 hotel radius
expected5000 actual2000 (în afara transportului); NU fullsuite verde.
Raport complet în MIXED_ENDPOINT_GROUND_FOLLOWUP_2026-11-26.md.
Rămân: integrare sursăorar/refresh+licență în runtime, egressOradea real,
validare temporală/geografică ambelorcapete cu backendmatching, geometrieTfL
suspectă de investigat. Backendlivev187f7ab634/APK501894 neschimbate;
HERE0/max2, nopaid/Oracle/mainmerge. Nu declara mixtul rezolvat.

**CERERE CURENTĂ —501894 ACCEPTAT UI; REVENIRE LA MIXT:**
User: „Da, este bine acum.” Acceptă recentele corecțiiUI/Back/săgeți, NUconfirmare
GPSfundal/cronologietransit. Cere acceslocație→aeroport și aeroport→destinație,
și căutare tren/autocar independentă; mixtul pare încă blocat pe aeroporturi.
Raport `MIXED_ENDPOINT_GROUND_FOLLOWUP_2026-11-26.md`.
FixuriBRANCH: multilegflights nu mai sar complet peste legăturilelocale, primul/
ultimul aeroport sunt puncteleexacte; airtransfers rămânunverified,nufulljourney.
Connector20s max+parent21s cancel înlocuiesc7.5/8.5s, progres pervariantă păstrează
rezultatele bune dacă altăvariantăîntârzie. Wizardpăstreazăcity; GPSlabelslocalizate
nu sunt localități. SourceErrorsground propagate+UIquota/access;HTTP402oprește
coridor ca401/403/429; eroare=>incomplete. Fărănoi furnizori/cote/cityhardcode.
DiagnosticLIVEfărăsearchcreditsrun45981812790/check140447330009SUCCESS:
GEO/Exa/Brave/Serp/TfL/TransCAPI/ROurbanprezente,MOTISabsent,HEREOFF/registryON;
flighthealthfree_active/noSearchCredits. NUpobăsoldExa/Brave/routecoverage.
Hourlyaggregate37success/162subreq și13disconnect/28subreq,0errors,nuusertrace.
Modelnouactualprefetch/connector8.1s+multileg+partialabortPASS; mixedorientation/
transitaudit/check/bootPASS; compiledmobilemixed+wizardcity/progress/Back/cancel,
Leafletnav4viewporturi+nationalBackPASS; F+Backenddryrun/nameguard6896882PASS.
Nuconcluziefizică/livejourneys. Niciodeploy/APKnou; ultim501894/backendv187f7ab634.
NueliberaAPKdoarpentrufixtureverde: necesarbackendmatching+probărelevantăsurse.
Gapsrămase: internaționaldatedproviderabsent,quotas/coveragegroundnecunoscute,
localmax12calls/timezonesmayblocklateroptions. HERE0/max2,nopaid/Oracle/mainmerge.

**ACTUALIZARE — FEEDBACK501893 / SĂGEȚI ȘI CĂUTARE NOUĂ:**
User: „Este mult mai bine”; revenirea din alternative naționale păstrează vechea
selecție (capturi100252/100256). Cere săgeți jos și casetă semitransparentă în
colțul hărții. `restartNationalTransitSearch` golește destinație/datǎ/răspuns/
route context și invalidează generațiile/refresh; toolbar + Android Back folosesc
aceeași cale. Calendar Back păstrează destinația intenționat.
`pocketManeuverSymbol` comun, săgeți în ambele rânduri; badge dreapta-jos cu
fundal rgba .58 și distanță, doar în navigare cu instrucțiune recunoscută.
GPS slab/vechi/offroute/sosire ascunde badge; Start așteaptă poziție nouă.
Source+compiled realLeaflet nav PASS4viewporturi+rotație; compiled nationalBack/
coverage/viewport/walking/input PASS; calendar/native/boot/model PASS.
Raport `NAVIGATION_ARROWS_NATIONAL_BACK.md`. APK501894 PUBLICAT, sursă976876b,
run45980243484/job140442019810SUCCESS (3m4s),debugSKIPPED; compiled navigation/
nationalBack/walking/input/viewport + permanentcert/identity/version/snapshotPASSCI.
https://github.com/kokocf-ui/myPocketAi/releases/download/education-test-45980243484/myPocketAI-signed-education-test.apk
Release460439551/asset799983907,77,663,460B,GitHubSHA256metadata:
aa79d2b773f264a00c661f728dd158aade9a69af27dc7bf9c0aacb02e74bee27.
Updatefărădezinstalare/dateșterse; nuinspecțielocalăAPK. UserconfirmăacumUIbine;
GPSfundal/cronologietransit neconfirmate.
Aspect501893 apreciat, NU acceptare background
sau cronologie transport. Fără backend/deployprod/HERE/paid/mainmerge/Oracle.

**CERERE CURENTĂ — RETEST501892: PRIMA PORNIRE / ANTET FIX / DOUĂ MANEVRE:**
User: „arată mult mai bine”, dar navigația necesită2porniri pentru hartămare.
Capturi094441/094523/094535: antet/comenzi suprapuse,primamaphostmic+golmare.
Cere antetfixDEASUPRAhărții și jos2rânduri: prima manevrăevidențiată+următoarea.
CAUZĂCONFIRMATĂ: inlineheightclamp165/28dvh!important înopenTransitJourneyMap
bateCSS100%;Stopîlșterge,explică2apornire. Eliminatinlineheight,sharedCSSowners.
Navgridheader+commands+maprest+2rows;prima bold/bg/cyanborder,a2a„Apoi:”.
LeafletpostlayoutdoubleRAF+ResizeObserver,cancel/disconnectlaclose,nonewsearch.
TestbrowseractualizatcuLeaflet1.9.4+rotation0.3.0REALE,tileslocaleSVG,GPS/native
mock. Source+compiledPASS4viewporturi+rotationlive,1ststartwalk/drive/transit,
cacheLeafletsize==DOM,nogap/overlap,2maneuvers/GPSguard/stop/resume/nosearch.
NegativecontrololdbundleFAILheaderoverlap;faultinjectoldinlineheightFAILgap
PEPRIMApornire. Browsernameguard6892447charsPASS;compiledtransitviewport/
walkingparity+boot/model/native/heading/check/AndroidpreviewPASS.
Raport `NAVIGATION_FIRST_START_HEADER_TWO_MANEUVERS.md`.
APK501893 PUBLICAT, sursă245ee23d27e28de56330e2513eab22220a7cd0ba,
run45977801782/job140433827291SUCCESS,debugSKIPPED;compiledrealLeafletnav+
model/walking/input/viewport+certificat/identity/version/snapshot/publicarePASSCI.
https://github.com/kokocf-ui/myPocketAi/releases/download/education-test-45977801782/myPocketAI-signed-education-test.apk
Release460421031/asset799923741,77,662,548B,GitHubSHA256metadata:
2cfeb98b71fca6f9e6c722b6381b95cbaffd480ef362bfdd016adbe14f799675.
Updatepesteexistentfărădezinstalare/dateșterse. Fizicprimapornire/aspect/GPS
pending;nuinspecțielocalăAPK. Transitaudit+reportedfailurebrowser+compilededuinputPASS.
AcceptareuserDOARaspectîmbunătățit501892,NUbackground/cronologietransit.
Fărăbackend/prodfrontenddeploy/HERE/paid/Oracle/mainmerge.

**ISTORIC501892 — HARTĂ COMPACTĂ / NAVIGAȚIE CU MANEVRĂ GPS:**
User aprobă o singură hartă cu toți pașii dedesubt, NU pagini pentru etape.
Hartă mică la previzualizare; DOAR navigația fullscreen, una-două linii pentru
următoarea manevră actualizată GPS. Lista preview rămâne statică. Cerința nouă
supersedează interpretarea veche fără scrollvertical pentru detaliile traseului;
acum lista completă poate derula intern, nu fereastra întreagă.
Implementat `route_navigation_ui.mjs`+index: previews walk/drive/transit24dvh,
full continuous transit stages + instrucțiuni walk verificate, fărăstagepager.
Navigationfullmap,controlsoverlay,strip2liniiGPS;progressdoarînnavigare;
stoprestabileștepreviewstatic. Accuracy>35m/stale/error/offroute=>warning,
no-fix20s,arrival18m/accuracy15m. Native serviceunchanged;snapshotresume
fărănewsearch/Start. NUcronologiecompletăîmbarcare/coborâre,NUfizicvalidated.
Sursă+compiledbrowsernou360/393/430+landscape640x360PASS(walk/drive/transit,
GPSsuccesiune,stop,bad/stale/offroute,resumefărăquery);continuous13stages/
Romanianfares/categories/tickets/Back/rotationPASS;walking8.5s+native+audit+
heading+input/boot/Androidpreview+mixedorientationPASS. Bundle6888889chars.
Raport `MAP_PREVIEW_LIVE_NAVIGATION_DELIVERY.md`.
APK501892 PUBLICAT, sursă26030c900e97ecbbe9eb89dc2699addd27a0cd32,
run45975242408/job140425232055SUCCESS,debugSKIPPED. Modelnou+compilednav/
walking/input/viewport+certificatpermanent/identity/version/snapshot/publicare
PASSînCI. FizicGPS/aspect/backgroundpending;nuinspecțielocalăAPK.
https://github.com/kokocf-ui/myPocketAi/releases/download/education-test-45975242408/myPocketAI-signed-education-test.apk
Release460401171/asset799866851,77,661,848B,GitHubSHA256metadata:
e844e844bb53fc4f05a68c7530bc3f66312a553324206aab4e5c9f26e5d8851b.
Updatepesteexistentfărădezinstalare/ștergeredate.
Fărăbackend/prodfrontenddeploy/HERE/paid/Oracle/mainmerge.

**ISTORIC501891 — ELIMINARE STYLUS + PIETONAL TRANSPORT PUBLIC:**
User confirmă din capturi: poate desena, transcrierea eșuează; cere eliminare
scriere de mână/stylus DE PESTE TOT. Eliminat buton/dialog/codupload/initializer
browser+Back selector, inclusiv Science/exams/limbi; tastatura/simboluri/șabloane/
acoladăpreview/wraprămân. LegacyAPIpăstratpentruAPKvechi, fărădeploy/activare.
Raport `STYLUS_REMOVAL_TRANSIT_WALKING_PHONE_FEEDBACK.md`.
User: standalonepietonalfuncționează, transportpublicnu; întreabădecepagini.
DefecteconfirmateÎNSURSĂ(nucauzătelefon100%dovedită): boardingabort8s vs
backend12s/calcul+alternative; cutoffmap35scomun; plecareinfezabilăpierdegeometrie.
Fix: helpercomunwalkingcontextorigin/destinationexplicit,45s/request+cancel,
matchingalternativeambelecapete150m,fărămetadataexact2m;2transferworkers/max12,
fărăretry;boardingrequestreused;geometriepăstratădacăvehicululnupoatefiprins,
navigareîncăblocată;duratanullNUzero. Eroarefirststopetichetatăexplicit.
PaginareaNUredesenată; explicație: alegereanterioarăpentrufărăscrollsus/jos,
NUcerințăderutare,NUacceptareUX. Mixtîncontinuarenerezolvat.
Browsernou8.5sreal/mockHTTP3viewporturi+misseddeparture+alternate+cancelPASS;
inputbrowser8materii+Science/exams/limbifărăstylusPASS;realbackenddispatcher
walkingcontext/providersmockPASS;transitaudit/viewport/reportedfailures/
compact/input/mathreview/boot/AndroidpreviewPASS. Compilednames6881089chars,
compiledfinalrerun+fullworkspace+mixedorientation PASS.
APK501891 PUBLICAT: sursăecce8eb (fixapp538e130, restulCI), run45971650296 /
job140413269742 SUCCESS; compiledwalking/input/viewport + certificatpermanent /
identity / versionCode / snapshot / publication PASSînCI. Debugskipped.
https://github.com/kokocf-ui/myPocketAi/releases/download/education-test-45971650296/myPocketAI-signed-education-test.apk
Release460375146/asset799786801,77,660,220B,GitHubSHA256metadata:
7029928faa887be513e2e7c7cf389ebeb053dc19b86e68d55285eb7007aa01a2.
Updatepesteexistentfărădezinstalare/ștergeredate. Fizicpending, nuinspecțielocalăAPK.
Primele2builduri45971185117/45971441853auopritÎNAINTEdesemnare: Playwright1.56
nusupUbuntu26.04latest; annotationsAPIaudovedit;runnerpin24.04rezolvă,nugatebypass.
Fărăbackend/prodfrontenddeploy/HERE/paid/mainmerge.

**ISTORIC — FOLLOW-UP DUPĂ RETEST501889 (supersedat de501891 mai sus):** user spune „arată mult mai bine” (acceptare
aspectcompact, NUvalidareatuturorfuncțiilor). Stylusraportatnefuncțional; discută
eliminareaîn favoareasimbolurilor/previzualizării, NUdeclaraeliminatîncă.
Cerințănouă: rândurilelungi din câmpurilede scriere sărămânăvizibile.
Corecție: soft/pre-wrap+breakwordexplicitînceledouăeditoarecompacte, fără
overfloworizontal; tastareala sfârșit urmăreștecursorulvertical, fărărescrierea
valorii/formulei. Testeprozălungă+formulefărăspații, ambelecâmpuri,3viewporturi,
source+WranglerbundlePASS; noilecaractere+textulpăstrateexact.
APK501890 ELIBERAT: sursă5d9bc89, run45967985425/job140401202955SUCCESS,
certificat/identity/version/snapshot/publicarePASSînCI; fysiskretetîncăpending.
https://github.com/kokocf-ui/myPocketAi/releases/download/education-test-45967985425/myPocketAI-signed-education-test.apk
Release460346304/asset799688909,77,661,652B; GitHubSHA256metadata
21eee77015f32ef4cbb88fc65595f719b4d88eca165bea26ae4c5effd004643e.
Updatepeste501889fărădezinstalare/dateșterse. Fărăbackend/prodfrontenddeploy,
transportchanges/paidactivation/stylusremovalînacestbuild.

**APK501889 ELIBERAT — fereastra de lucru compactă, cerere explicită user:**
User a corectat pe drept lipsa APK-ului: nu poate verifica doar sursa pe telefon.
Run45965463970/job140392969235SUCCESS; debugSKIPPED. Sursă92e844bf41842bef412ca6f78964db73e636d490.
CI a verificat build/certificat permanent/package/versionCode501889/snapshot.
https://github.com/kokocf-ui/myPocketAi/releases/download/education-test-45965463970/myPocketAI-signed-education-test.apk
Release460329771/asset799624363,77,661,520B; GitHubSHA256metadata
 e8bb78a21c3f1ddfa53f254963b39b6f927696c8b40f0a0212f224b6ebbaa336.
Instalare peste501888fărădezinstalare/ștergeredate. Includecompactworkspace,
NUaltăreparațietransport. Fizică/chimie/astronomieexcluse dinlayoutnou.
Validarefizică501889încăîn așteptare. Backendv187/prodfrontend/Oracle/HERE/
paidservicesneschimbate. Mainnemerged. AcestAPKsupersedeazănotelesource-onlydejos.

**PRIORITATE NOUĂ — FEREASTRA DE LUCRU, după capturile fizice 0800–0804:**
Utilizatorul respinge fereastra comună prea lungă/confuză (matematică, istorie,
literatură, informatică etc.); fizica/chimia/astronomia sunt explicit EXCEPȚII,
NU le redesena. Transportul este amânat. APK501888 a fost retestat NEGATIV de
utilizator („nu ai rezolvat ... ai complicat”), NU este soluție validată.
Corecție de sursă: `education_compact_workspace.mjs`, integrat în scriptul și
stilul ferestrei comune. Un singur titlu, Enunț + Rezolvarea mea în formular
limitat la ecran, un rând activ de instrumente (nu două copii), trei acțiuni
vizibile Verifică/Rezolvă/Metoda, secundare la Alte opțiuni. Selectarea opțională
a lecției și ciornele/contextul/requesturile/asistentul rămân. Viewportul vizual
ține comenzile deasupra tastaturii; fizică/chimie/astronomie excluse explicit.
Browsernou: 6 materii, intrări reale an+lecție, 360×640/393×817/430×932, fără
scroll de formular, acțiuni hit-test, ciorne/result/Back, erori/anulare/late reply,
simboluri și tastatură vizuală PASS. Suitele existente workspace/input/mobile
și contractele tutor/review/input/math/science PASS. Frontend dry-run + bundled
browser names + noile teste și workspace suite contra bundle PASS. Fix esbuild
la inițializatorul input-tools exportat explicit prin globalThis.
Raport `EDUCATION_COMPACT_WORKSPACE_PHYSICAL_FEEDBACK.md`. DOAR sursă, fără APK/
deploy nou; acceptare fizică încă în așteptare. Arborele de lucru avea deja
numeroase modificări anterioare, păstrate; nu reseta/commita totul la grămadă.

**APK501888 ELIBERAT PENTRU ASPECTUL TRANSPORTULUI PUBLIC — 26 nov 2026:**
User: mixtul îl lăsăm pe mâine; cere APK să vadă transportul public.
Aprobă exclusiv APKsemnatbranch cuUI nou, NUbackenddeploy/main/prodfrontend.
Run45900192177/job140183808611SUCCESS, debugSKIPPED; build/certificat/package/
versionCode/snapshot/publicareprereleasePASSînCI. Sursă9966a438913d0926a3a938c081f2fe4dcf6d9554.
APK501888 (updatepeste501887FĂRĂdezinstalare):
https://github.com/kokocf-ui/myPocketAi/releases/download/education-test-45900192177/myPocketAI-signed-education-test.apk
Release459932169/asset797823872, 77,659,548B, GitHubdigestSHA256
6f8cd574fc4a1dfa2590f5215d2cf91b00fd59676210132196f341faf6fc942c (metadata;
nuinspecțielocalăAPK). NotesreleaseactualizatepentrutestPUBLIC, nureparațiemixt.
DoarUIbranchinclusînAPK; backendv187neschimbat. Nicioactivarepaid/HERE/Oracle/
prodfrontend. Testfizic501888NEGATIV(user:complică,nurezolvă). Mixtnerezolvat, amânatpentr mâine.
Etapele de mai jos care spun „fără APK nou” descriu starea anterioară acestei
cereri explicite; versiunea nouă de test este cea de aici.

**CORECȚIE PUBLIC VIEWPORT — DOAR BRANCH, 26 nov 2026:**
`transit_viewport_ui.mjs` + `index.js`: opțiune public→hartă+detalii imediat,
pagini măsurate după spațiul real (nu scroll/trunchiere), Back/pagini/navigare
fixe. Verificările accesului pietonal/fezabilității continuă înfundal; inițialwalk
refolosit, GPS+fetchbounded, anulare+late-replyguards. Selecția NUporneșteGPS/native.
Start/Stop și rotație înacelașiviewport; finalwalkshortcutrămâneînaceeașihartă.
CategoriiRO+tarife+localități+operatori păstrate; regexidentificareBilo/MOTIS
reparatînHTMLgenerat (wordboundaryescapes). Mixtîșipăstreazăfluxulseparat,onest.
Browserfixtures360×640/794,393×817,430×932 + hartălandscape640×360 PASS;
aceleașitestecontraWranglerbundle PASS; transit-audit/mixed-orientation/check/
boot/Androidpreview/ROrail PASS. DOARtesteautomatizatecumap/provider mock,
NUvalidarefizică/live. FĂRĂdeploy/APKnou; v187/501887neschimbat. Detaliiînraportul
`TRANSIT_APK501887_PHYSICAL_FAILURE_2026-11-26.md`. Mixtrealîncănerezolvat.

**RETEST FIZIC501887 NEGATIV (2026-11-26,21:07–21:08):**
User7screenshots: public Grays→LiverpoolStreet list21:18→22:35, detaildestination
4–6DevonshireRow, bus73boarding21:20/localwalk2min103m, c2c→FenchurchStreet și
walk17min; clarificareuser: problemaPUBLICesteUX, NUdefectrutareconfirmat.
Selectarevariantădeschideapaginălungăinfo; hartadoardupăscroll+alttap. Cerință:
opțiuni→DIRECTdetalii+hartă, totulînviewporttelefon, FĂRĂscrollsus/jos.
NUdeclaraopublicsuccessdinlistă. Mixt03dec202603:07GPS→PiataUnirii1Oradea:
progressfărăopțiuni, finalflightproviderunusable+groundincomplete+airportlist,
zerovariante. APK501887NUrezolvătransportulreal. Nucere încăunretestidentic.
Investigheazăcauzaexecuție/surse, nudoarwarnings/UI. IpotezălimiteCFsubrequests/
quota/requestsairportsinvalidenecunoscute, NUconfirmate. Nicioactivarepaid/HERE.
Workflowmanualexistent `mixed-live-diagnostic.yml` (run_live=false): DOARprezențăbindings/
flags+aggregateCFhourlyoutcomes+flighthealthaccountfărăsearchcredits; fără
Exa/Brave/transport/livejourneyqueries/expunerikeys. Rezultatesanitizatenotices
încheckannotations(artefacte/logredirectsblocate). Noulworkflowseparatnuputea
fi dispatch-uit înainte deprezențapedefaultbranch(404); mutatînexistent, nu
crea/schimbaaltebranchuri. RULAT45896433916/check140171374773SUCCESS19dea1c:
flightfree_active/freePlan/hasQuotatrue,nocreditsconsumed; NUexhaustioncauzădovedită.
MOTIS_API_BASE_URLabsent; GEO/Exa/Brave/Serp/TfL/TransCAPI/ROurbanbindingspresent.
Hourlyaggregate50success/384subreq/0errors,33clientDisconnected/71subreq/0errors;
NUeatribuireutilizator, NUconfirmăsubrequestlimit. Standardusage_model,noreadkeys.
Raport `TRANSIT_APK501887_PHYSICAL_FAILURE_2026-11-26.md` cuceștim/necunoscut.
FixDOARBRANCH: excludeexplicitmilitary/RAF/private/scheduled_service=no airport;
invalidairporterrorsseparate(HTTP200/400), continuăNUMAIaltequeryplanificateîn
bugetulexistent/norepeat; quota/auth/unknownstop. Offlinemixed/transitaudit/check
+airport/providerfixturesPASS, NUprobarealăcăastaa fostcauzauser. Niciodeploy/APK
nou, prodrămânef7ab634v187/501887negativfizic; HEREOFF0/max2. Diagnosticground
exactîncănecunoscut; nuconsumaExa/Bravefărăcotăgratuităconfirmată.
Nu elibera altAPK doar pentruverdeCI/mock; întâicauzareală și dovadărelevantă.


**AUTORIZARE NOUĂ APKTEST + PREGĂTIRE v187 (2026-11-26, cea mai nouă etapă):**
User: „Hai sa rezolvăm ce mai avem de făcut și să eliberăm un apk pentru testare”.
Permite backendmatching+APKsemnatdetest pebranch, NUmainmerge/prodfrontend/Oracle/
paidservices/HERE. Raportnou `MIXED_PROGRESSIVE_APK_TEST_RELEASE_2026-11-26.md`.
- Protocolopt-inbody `mixed_progressive:true` pe/api/chat -> NDJSONstarted/progress/
  result/error, unasingurăcăutare; compatJSONlegacy. Proxyfrontendexistent transmite
  streamfărădeployfrontend. HTMLsnapshotnouînAPK.
- progressground/graph/air -> client; opțiuniutilizabileînaintefinal; detailselectat
  nuresetat deprogres/final; Backlaultimalistă; Backcalendarabort+generationguard.
  Partialstreaminterruptedpăstreazăevidence+mesaj, nufalsnoconnection.
- parentsignalinair/graph/groundhub/flightgroundenrichment; nomenclaturăFlixBusH1
  cheapbusticketsfromcorectată; diagnosticmixed_ground_onlyopreșteair.
- TestsNOIprotocolactualproxy+Worker2calls/gate+UTF8fragment/interrupt/cancel și
  browserHTTPstream360/393/430(detalii/back/latechunks)PASS; înmixedgates.
  Mixed/transitaudit/national/check/bootsyntax/Androidpreview/bothbrowsersuites/
  frontendbackenddryrun/bundlednames6860903PASSoffline. NUfizicLIVEcoverage.
- PublicFlixBusglobalroutepageLondontoOradeachunks0/1există, include listăstații
  orașe+mapcoords; UKredirectgeneric. ListaNUe îmbarcare/schimbconfirmatpentrudată,
  NUhardcodateînapp. Relatareuser+sourceevidenceNUinventarAPIlicențiat.
- Backendversionpregătitv187 și CIassertionssync; no-providerprotocolsmokenou
  prinfrontenddupădeploy (emptyinvalidmessage, result400v187). CIexistentEva/
  weather/location/FI/EEsmokesneschimbatcaacoperire. HEREOFF0/max2.
ELIBERATsourcef7ab634b276c3486e50ba6979993a77d78dad67b:
Backendv187 deploy45894584636/job140165222413SUCCESS, frontendSKIPPED;
progressprotocolzero-provider/legacy410/Evaweatherlocation/FI+EEsmokestepsSUCCESS.
GETrootpublicindependentv187onlineconfirmat.
APK501887 run45894780817/job140165885178SUCCESS, debugSKIPPED; CIcertmatch/
identity/version/snapshotsSUCCESS. Release459896683/asset797677062/77654992bytes,
GitHubdigestSHA256 8be969d1e8d6d7d27fa29eb5986215e5ad06b06975d95979d04d90dc6cd794ad.
Download https://github.com/kokocf-ui/myPocketAi/releases/download/education-test-45894780817/myPocketAI-signed-education-test.apk
Installupdatefărăuninstall/cleardata, închide-redeschide. ChecklistROactualizat.
SandboxblockredirectAzure/actions.githubusercontent.com -> CIartifact/logdownload
EOF; rezultatestepsprinGHAAPI, digestdinassetmetadataNUrehashlocal, certCI-only.
ÎncăNUtestfizic501887/NUliveitinerarFlixBusdatat; HEREOFF0/max2, Oracle/prodfrontend/
mainneschimbate, PR558DRAFT. Notelemai vechi„prodrămânev186”sunthistoriceacum.
Nuconfunda progresulUIrezolvat cuorare/transferuricompleteFlixBusverificate.

**IMPLEMENTARE INCREMENTALĂ MULTIRAMURĂ (2026-11-26, după confirmarea user):**
User a cerut deja afiliereOmio; ei i-au cerut maimulțiabonați (relatareauser).
Cerința e căutare+armonizareproprie: FlixBus UK→Oradea poate fi ofertă cu schimb,
nu doar autocar direct; caută cap-coadă laoperator ȘI compuneriîntreoperatori.
Implementare NOUĂDOARBRANCH, raport `MIXED_PARALLEL_BRANCHES_2026-11-26.md`:
- înlocuit2queriesgenerice cu coach/rail explicite și paralele; Bravefallbackidem;
- corridor pornește alături decitypair, nu după; eliminat earlyreturn careanula
  corridorcândcitypairfail; progressperresponsepăstrat fărăașteptarecelălaltmod;
- max6operatorcards intercalatecoach/train; citypairroute_scopeexplicit, schimburi
  unknown, direct_service_verified/through_ticket_verified=false. UIexplicăcă
  poateincludeschimburi; NUextragepuncteintermediareimaginate dinexcerpt;
- aircandidateenrichmentparalelcuground, nu dupăterminareaground;
- încăUNSINGURrăspunsagregatcătretelefon, NUstreamingUI. NicioprobăliveFlixBus,
  ore/data/stații/conexiunecompletă, nicioaplicațieAPKnouă/deploy/HERE.
Bugeteleexistente:2Exainitial+max2Bravefallback+6corridor; singleprovidermax8,
ambii+fallbackmax10; max4corridorworkers+2citypair. NUgaranteazăcotăgratuităcont.
Testnou `tests_mixed_parallel_branches.mjs` inclusînmixedgate: barriersconcurență,
citypairfail/corridorsuccess, coachprogressînainteRail, modefairnessmax6,
throughofferincert+enrichmentindependentPASS. Fullmixed/transitaudit/national/check/
bootsyntax+browser360/393/430+2WranglerdryrunsPASSoffline. Raportcudistincțiiclar.
Prodrămânev186+APK501886; HEREOFF0/max2; nuconfundaacestincrementcuplanificare
completăRome2Rio sau localconnectionsverificatepentruoriceoperatorroutepage.

**ROMЕ2RIO STUDIAT CA REPER DE CĂUTARE MULTIRAMURĂ (2026-11-26):**
User a reiterat că sugestia Rome2Rio era să studiem cum explorează/afișează
mai multe combinații simultan, NU doar link afiliat/alt furnizor de zboruri.
Cercetare publică efectuată cu web_search+fetch_page, fără modificări de cod,
fără scrape automat/integrări/cereri către furnizorii noștri/deploy/APK nou.
Surse primare citite:
- https://www.rome2rio.com/s/Grays/Oradea chunks0,2: pagina publică listează12
  variante INCLUSIV mașină/tunel/feribot, nu12variantepublice și nu probădatată.
  Exemple: trenLondonStPancras→Brussels→Liège+autocarOradea; autocarviaMaidstone
  sauLondon; zborviaBudapest+bus; Luton→Cluj+bus; Luton→Debrecen+tren.
  Sunt EXEMPLEATRIBUITER2R, NUorareverificatepentru04dec04:00, NUlista noastră
  fixă de huburi/rute și NUdate autorizate automat pentru integrarea aplicației.
- https://help.rome2rio.com/en/support/solutions/articles/22000280935-how-to-search-with-rome2rio :
  inițial opțiuni+durate+prețuri ESTIMATE; apoi detalii/operatori/data/pasageri.
- https://www.rome2rio.com/about/ : declară că este parteOmioGroupdin2019,
  nu doar presupunerea unui simplu afiliat plătit. Nu am verificat contracte/API
  disponibile nouă și nu recomand acces pe baza ofertelor vechi2014/2015.
Nu deduce algoritmul intern/concurența HTTP/cache dintr-o pagină cu12rezultate!
Comparare cu repo: există deja paralelism air/ground (Promise.all), dar răspunsul
unic așteaptă rezultatul agregat și apoi prepareflight; graph colectează înainte
compose. Progresul intern NUeste încă livrare incrementală pe ecran. Nu spune
că avem deja comportamentRome2Rio fiindcă am paralelizat câtevaapeluri.
Direcție de proiectare, ÎNCĂNEIMPLEMENTATĂînaceastăetapă: familii independente
train/coach/train+coach/air+ground; explorare huburi după conectivitate nu exclusiv
proximitate; bugete separate+concurență limitată+cache; rezultate progresive
fără a aștepta toate sursele; estimat vsdatat vsrezervare clar separate. Reutilizează
local la ambelecapete pentru orice familie; nu crește cereri/plăți fărăcontrol.
CodHEADfad871c neschimbat de cercetare; prodrămânev186/APK501886; HEREOFF0/max2.

**CERINȚĂ CLARIFICATĂ: LEGĂTURI LOCALE + TREN/AUTOCAR, NU AEROPORT OBLIGATORIU (2026-11-26):**
User NU a cerut încăpublicare/nouAPK, ci lucrureal la legături existente înlocal,
laambelecapete și pe rutier/feroviar. Nu mai prezenta UI/back/2zboruri ca rezolvare.
ModificărinoiDOARBRANCH, prodrămânev186+APK501886:
- `mixed_local_planner.mjs` refolosește handlerulnormaldeterministic ÎNPROCES,
  puncte+dată, historygol, mixed=false/composition=false, cachepersearch,max12delegări.
  GB/RO samepipeline; alteperechidomesticecuțarăfolosescregistrulgated existent,
  fărăactivaredețări/HERE. Handlernumit `handleBackendRequest`, default{fetch:...}.
- ambelecapetezbor + endpointdetalii folosesc localplanner, nu TC-only/MOTIS-only;
  graph sourceLocalTransit pentruacces/continuaregară/autogară/port înacoperire.
- surfacegraphfărăaeroporturiobligatorii;3nodurisurfacefiecarecapăt,18sdeadline,
  păstreazădirectresultsdacăaltproviderslow; contorrealcallspornite.
- fixarrivalPoint vsarrivalLatLon + query-scopedIDs care nu depășesclimitacând
  IDgeograficelungi; nu relaxastopidentity/cross-providerproof.
- corridorExaexistent utilizabildacăBravelipsește; max2localitățigeografice,
  max6queriescorridor înplus2directe, stop401/403/429/nopaidtier. Limitapersearch
  NUgaranteazăsoldgratuitcont. Geografieparalelă, countryfilterdupădovadă,
  accepteddirect+partialcorridor emiseînaintefinal, păstrate la20stimeoutouter.
- UIaratăterestruînainteairportcoverage, mesajdesine dacătrains/coachnoreturn;
  no_connection_before_boarding doar cu orar verificat, nupentruquota/sourcefail.
Raport `MIXED_SHARED_LOCAL_SURFACE_LINKS_2026-11-26.md` cu limiteclare.
PASSoffline newtest `tests_mixed_shared_local_surface.mjs`: ACTUALnormalWorker
cuTfLmock, inverslocalcontinuare, regionalLutonTCmock, nicioAI/airrecursion;
buslocal→coachgraphfărăaeroport; arrivalPoint/longIDs; Exa-onlytrain→coachcorridor;
partialfail/deadline, registrygates. Addedtotransit-reported-failuresgate+mixedsuite.
Browser360/393/430 confirmă și train/coachONLYcardsfărăzbor, details/back/noextranetwork.
National/transit/mixed/check/boot+dryruns/bundlednamesPASS. NUprobeLIVE/providercoverage.
ÎncăfărădovadăliveGraysLTN/DEBOradea, fărăAPKnou/deploy/main/Oracle/HERE;0/max2HERE.
Paginioperatorcity-to-city NUidentificăautomatgara/autogara/transfer/data; fără
coordonate/stopproofnuinventa lastmile și nu numi chainpages itinerarconfirmat.


**RETEST FIZIC APK501886: LATENȚĂ + MIXT INCOMPLET (2026-11-26, CEL MAI NOU):**
User a trimis 9capturi19:20–19:26: opțiuniGraysVictoria întârzie, selectare1intermitent,
3walkingerror; mixt04dec04:00 afișează LTNDEB61GBP/STNCLJ81GBP, fărăgroundșiBack.
Acestea sunt observațiiFIZICE. NU declara501886gata pentruRO sau door-to-doorrezolvat.
Corecții noi DOARPEBRANCH, NEnoudeploy/NEnouAPK înaceastăetapă:
- renderlocaldetailsSINCRON înaintewalk;8sbackground vs25s; numapautomat la success;
  updatepreservescroll, Backanulează/stalelateAPI, legtableînainteerror/refresh.
- TfLdeadlinecomun12s, extrasmax1.8sdupăprimary; nu promite12sendtoend!
- quicktransit nu așteaptă BODS12s+RTT10+10s, marknot_requested_for_itinerary.
- mixed stickytoolbar+scrollTop0+nativeBackselector; childnoshink; dailyquotehidden
  câttransitopen (browser a depistat bannerinterceptândtapulBack).
- airportdiscoveryreuse; ground7.5spercandidate sub8.5souter; independentaccess/egress,
  primulaccesssamplepăstratdacăal2leatimeout; signalsUK/geo/timezone/MOTIS.
- UIexplicăboardingdeadline/providerabsent/timeout, nu presupunenoconnection.
04:00start/06:05flight cu90minbuffer =>04:35deadline, NUprobadetransferimposibil.
Raport `TRANSIT_APK501886_RETEST_FIXES_2026-11-26.md` cu detalii/limite.
PASSoffline:transit-audit(inclnoulatencytestfullWorker),national,mixed,check,boot,
Victoria,flight-ground,fixedpoint; browserreported+mixed360/393/430;2dryruns+bundlednames.
Browserregressioncorectat săinterceptezesameoriginPOST:acumrequesthold+503/200realmock,
nu doarHTML→JSONparseerror. Pendingwalkdetails/success/fail/latecancel/sticky/nativeBackPASS.
Niciolivesearch/publish/HERE/Oracle/mainmerge. Prodrămânev186+501886. HEREOFF0/max2.
LegăturiterealeGraysLTN/DEBOradea și performanțafizică dupăfix încăNEVERIFICATE;
nu prezenta fixuriledeUI/partialpreservation ca groundjourneysconfirmate.


**CORECȚII LIVRATE: BACKENDv186 + APK501886 (2026-11-26):**
User a aprobat publicarea pentru a retesta. Codecommit ee3f68fb6921f36a21892eb819001a376dd9e1c1.
Deployworkflow45882292516/backendjob140124312964 SUCCESS; frontendjobSKIPPED.
GEThttps://lifewise-ai-api.kokocf.workers.dev/ confirmă onlinev186 prinfetch_page.
Offlinepredeploy+Eva/weather/locationlive+legacy410+FI/EEsmokePASS. AnnotationsAPI:
Helsinkilocal3, HelsinkiTampere2, Tallinnlocal3, TallinnTartu3; FI→EEreject0, toatev186.
Artifacts15147856888digitransit/15147467283evaweather; nu le confunda cu v185evidence.
HERE_TRANSIT_ENABLED=false explicitremote via configdeploy; infrastructuraDOHERE
(binding+migrare) acumpublicată INACTIVĂ. Secretuserpăstrat, fărăvaloarecitită/logată.
ZEROcereriHERE deagent, max2total încăneconsumat; niciolivesearchzborGraysOradea.
APK501886workflow45882296441/job140124325664 SUCCESS, aceeașisemnăturăvsreferință,
version/snapshotchecksPASS, debugskipped, prereleaseNOTlatest:
https://github.com/kokocf-ui/myPocketAi/releases/download/education-test-45882296441/myPocketAI-signed-education-test.apk
Asset797350941/77652220bytes/SHA256dinGitHubmetadata:
9c0ff03fbdc096f00c96eac6f1cd83a778490383cf74c4e236cf3b1b03957061.
Nu pretinde inspecțiebinarălocală; cert/version verificateCI. Update fărădezinstalare.
Raport `TRANSIT_V186_APK501886_DELIVERY_2026-11-26.json`. Corecțiile8a63fd7+sursăAPK
sunt acumlivrate; PROBAFIZICĂdupăfix și ruta exactăGraysOradea încăNECONFIRMATE.
PR#558rămâneDRAFT/nonmerged; main/Oracle/frontendprodneschimbate. APK501885 e vechi,
nu mai trimite linkulvechi pentru retest. Nu spune că zborurile/număropriricomplete
sunt garantate; cere repetareacazurilor și screenshotcuetape/stareprovider.

**PUBLICARE CORECȚII + APK NOU APROBATE (2026-11-26, nou):**
User: „Hai să facem corecțiile, să verific dacă este ok acum”. Aprobată livrarea
controlată backend+APKsemnat pentru corecțiile raportate, NUmerge/main/frontendprod/
Oracle/plată sau activareHERE. APIv186 pregătit, HERE_TRANSIT_ENABLED=false explicit
înconfig deproducție (Secretuserpăstrat), FI/EE păstrate. Workflowbackend adaugă
regresiilefixtures noi înainte de deploy; smokeversionv186. Buildsemnat nou trebuie
>501885, aceeașicheie. Stareînaceastăintrare: pregătire, nu succes înainte Actions.
PR#558 rămâneDRAFT. Testele/consumulHERE rămânZERO; nu probăliveflightGraysOradea.

**PR DRAFT DESCHIS PENTRU REVIEW (2026-11-26):**
PR#558 https://github.com/kokocf-ui/myPocketAi/pull/558, headcurrentbranch,
base main, DRAFT, fărămerge. Include întregdiffcumulativ303+fișiere, nu doar
ultimele remedieri; body explică scope, testeoffline, APK501885nerecomandat,
backendv185neschimbat, nicio cerereHERE/zborlive. Commitfix8a63fd7 împinscurrentbranch.
Nu transforma draftînready/merge și nu porni deploy/APKnou fără etapa de verificare
și aprobarea relevantă. PR nu înseamnă rezolvareliveGraysOradea.

**RAPORT FIZIC APK501885 / CORECȚII LOCALE (2026-11-26, ulterior):**
User a oprit deschiderea PR pentru a raporta capturi: Grays→Victoria lista există,
selectarea cade în eroarepietonală+revine listă, mersulpejosincomplet/neclar pehartă,
număropririabsent; mixtGrays→Oradea28nov fărădatezbor și fărăalternativeutile.
NU declara APK501885 pregătit de trimis în RO/validat fizic! Nu dezinstalare.
Remedieri locale: failure păstrează selecteditinerary+detalii/eroare, invalidează
accessWalkVerified, CTAhartătoateetape chiar fărăaccesverificat/orar; hartă+finalwalk
acceptă arrivalPoint și arrivalLatLon, rejectnullcoords, toatewalksinbounds, statiimarkers,
walkstatus explicit și fără falsăverificare la timeout/limita12, reuseaccessdoarendpoints.
TfLstopcount compară naptanId/id/icsId; fărăcapete/ambiguitate rămânenecunoscut,
NU numără partiallist și NU declararezolvatăacoperireTfLlive.
Zboruri: outer25s putea pierde results în timp ce până9cereri secvențiale continuau!
Deadlinecomun22s propagat aeroport/quota/search, partialflightspăstrate, abortrest;
fără mărire plafoncereri. Taildestairports6..12 verificate și în scenariucrossborder,
nu prioritizaexclusiv primulborderairport. EmptyexactGoogleFlightsresponse e rezultatgol,
nu autherror; quota/authfail tot opresc. UIarată aeroporturigeografice+timeout/plafon,
nu ruteconfirmate. Groundenrichmentfail nu ascunde flightsprimite.
Raport `TRANSIT_PHYSICAL_REPORT_FIXES_2026-11-26.md`; test7noi și mobile360/393/430
`tests_transit_reported_failures{,_browser}.mjs`. PASStransit-audit/national/mixed/check,
browsernaționale5+mixed+regresienouă, frontend/backenddryruns+browsernames.
NUconfirmareliveGraysOradea și NU promite existăzboranumit. Niciun APIHERE sauzborlive,
ZEROHERE/max2total încăneconsumate. Backendv185neschimbat, APKcurent501885fărăacestefixuri.
Nu altAPK/deploy/Oracle/mainmerge înaceastăetapă. Cererea anterioară PR este
îndeplinită prin DRAFT#558 pentru review, nu acorddemerge.

**APK ROMÂNIA LIVRAT 501885 (2026-11-26, etapă încheiată):**
Commit cod e7ee4d0e723eef7a96e7283957f011579994bde6, împins DOAR currentbranch.
Workflowmanual build-android-apk.yml run45879014303 job140113297567 SUCCESS,
signed-branch-preview; debugskipped. Verifică cheia/certificatidenticcuAPKpublicat,
packageai.mypocket.mobile/versionCode501885 (mai mare501884 și testelepublicate),
UIramură+3496packsEducation/lecții/cursuri. ReleaseprereleaseNOTlatest:
https://github.com/kokocf-ui/myPocketAi/releases/download/education-test-45879014303/myPocketAI-signed-education-test.apk
Asset797267170,77650828bytes,SHA256dinGitHubRESTmetadata:
1f3cccdb9333d65a8f6d943eb9890334ebd6dde684e0434cdf5de13aa9624485.
Stepscert/version/snapshot și publish/upload toateSUCCESS confirmateprinJobsAPI.
Downloadbinary și logs în sandbox blocate de hostallowlistrelease-assets/results-
receiver; NU afirma analizăindependentălocalăAPK/cert. Metadata/APIjobconfirmate.
Raport `ROMANIA_APK_501885_VERIFICATION_2026-11-26.json`, checklist românesc
`ROMANIA_APK_TEST_CHECKLIST_2026-11-26.md`. InstaleazăupdateFĂRĂdezinstalare.
LocalPASSnational-transport/transit-audit/check/Androidpreviewgen și browser5suite
360/393/430; synthetic/offlineHERE, ZEROrequestsHERE. Nu probăfizicăRO încă.
Producțiebackendrămânev185, FI/EEactive, DE/NOOFF; APKnuactiveazăHERE și nuinclude
cheia/adaptorserver; nofrontendproddeploy/noOracle/nomainmerge/noachiziție.
HEREfreecycle/eligibility gates rămânnerezolvate, nu seta fictivtrue. Limitauser2
încercăriHEREtotalfărăretry rămâneneconsumată. Nu confunda APKnoucuactivarebackend.

**APK PENTRU TESTARE ROMÂNIA — APROBAT EXPLICIT (2026-11-26, nou):**
User cere APK cu TOATE modificările curente pentru a-l trimite prietenului din RO.
Aceasta înlocuiește vechea restricție fărăAPK DOAR pentru build semnat de test și
link prerelease non-latest; nu autorizează merge main/frontendprod/Oracle/plată.
Folosește workflow build-android-apk.yml / signed-branch-preview, currentbranch,
publish_signed_apk=true, aceeași cheie permanentă, versionCode>501884 și>toate
prereleaseurile publicate. Nu construi debug ca update. UI ramură+Educationassets
bundled; backendul rămâne remote, codul HERE server nu intră în APK, nici cheia.
CapturaUsage a userului: CurrentMonth2026-11-01..26, DatesUTC, NoResults și întârziere
până2zile. Este intervalul raportului, NU expirareazi și NU dovadă completă reset/
consumzero. LimitaHERE2încercăritotal FĂRĂretry rămâne; pânăacumZEROliveHERE.
Istoric lansare build; rezultatul SUCCESS și APK501885 sunt consemnate deasupra.

**ACCES HERE CREAT DE USER / ACORD LIMITAT LIVE (2026-11-26, ulterior):**
User a creat cont HERE și aplicația myPocketAI Public, apoi a confirmat salvarea
cheii în Cloudflare; NU am citit/verificat secretul și NU îl cerem în chat.
Capturile userului confirmă subscripție activă BasePlan + SelfServeAccount0EUR,
PublicTransitMonthlyTieredPricingquantity0 și prețuri0/0.00233/0.00187EURunit.
Cota publică oficială5000free/lună rămâne referință; resetareaUTC și eligibilitatea
concretă sub restricțiile BasePlan NU au fost confirmate de aceste capturi.
User a aprobat backend-only + teste live CONDIȚIONAT de protecția cotei gratuite;
a cerut explicit mai PUȚINE teste decât6. Asistentul a redus limita la MAXIMUM2
ÎNCERCĂRI HERE ÎN TOTAL (una locală, una interurbană), incl.erori, FĂRĂ retry.
Aceasta NU autorizează câte2 la fiecare rerun, workflow sau tură! Restul offline.
Încercări HERE efectuate de agent până aici: ZERO. Niciun deploy/workflow nou.
Nu seta fictiv gates review=true și nu activa4500/lună fără verificarea ciclului,
soldului, utilizatorilor cotei și drepturilor. Consultație oficială repetată:
base-plan-restrictions definește larg Asset, incl.userapp; nu prezenta planul
ca eligibilitate GPScomercială garantată. Dacă nu pot fi confirmate condițiile,
acordul userului cere explicit să NU trimitem nici cele2cereri.
GitHub auth localOK; `gh secret list` a dat403ResourceNotAccessibleByIntegration,
NU dovadă că secretul Cloudflare lipsește, NU cere valoarea și nu loga credentiale.
Această permisiune GitHub nu confirmă starea contului Cloudflare.
Producția rămânev185+APK501884. Restricția veche „niciun cont/cheie creat” de mai
jos descrie DOAR etapa de pregătire, nu starea actuală raportată de utilizator.

**DECIZIE NOUĂ HERE / GRATUIT ÎNAINTE DE PLATĂ (2026-11-26, după a53953e):**
Această intrare ÎNLOCUIE recomandarea istorică de mai jos. User a ales HERE și
acceptă trasee A→B furnizate de API fără orar confirmat: linie, stații, transferuri,
număr opriri numai dacă furnizat/verificabil; fără ore/stații inventate. Orar real
unde există (UK neschimbat), altfel orientativ + avertisment că nu poate fi garantat.
User cere servicii/cote GRATUITE implicit, FĂRĂ abonamente până la profitabilitate
și aprobare explicită; la epuizare oprire, NU depășire/plată/fallback automat.
Pregătit local HERE DE-only `here_national_transit.mjs`, registry/policy/backend,
OFF implicit, fără APIkey/live/cont/card/contract/deploy/APK/Oracle/merge main.
MOTIS păstrat separat. Un singur GET oficial /v8/routes per căutare, alternative
în același apel, return=intermediate, fără retry/bus fallback/redirect. Schema
oficială https://transit.router.hereapi.com/v8/openapi verificată documentar:
sections[].notices noSchedule => estimated, lipsătime => unavailable/route_only,
altfel program furnizat, NU garanție/realtime. Nu routingMode=estimated inventat!
Toate punctele returnate verificate DE prin mecanism comun; nu frontieră continuă.
UI fără limitarea atribuirii700char, păstrează toate textele+URL; aici și în lista
HERE. Nulltime nu produce1970, nu calculează catchability/leaveby/sosire-vs-walk
pentru orientativ; detaliile rămân accesibile. Fără geometrie/locuri/tarife inventate.
Hardcap persistent separat `HereTransitBudget`, SQLite DO singleton fix,
rezervare atomică ÎNAINTE de fetch, incl.erori/noresult, fără refund. Default4500
cereri/lunăUTC, configurabil1..4500, failclosed indisponibil/corupt/epuizat.
Binding+migration here-transit-budget-v1 DOAR în fișier local Wrangler, nu remote;
namespacecomunicare păstrat. Gates HERE_TRANSIT_ENABLED, TERMS_REVIEWED,
FREE_TIER_REVIEWED, EXCLUSIVE_ACCOUNT, UTC_MONTH_REVIEWED (toate prefixHERE_TRANSIT_)
+SecretHERE_TRANSIT_API_KEY+bindingobligatoriu. Nicio variabilă HERE remote.
Contorul NU garantează costzero pe întregcontul: consumextern/cheialteapp/cicludiferit/
consumanterior/ștergerenamespace sunt în afara lui. Înainte de activare verifică
eligibilitatea reală BasePlan, soldul gratuit și reducerea plafonului inițial,
exclusivitate/aliniereUTC, limiteleCloudflare/geocoding. Dacă nu se pot îndeplini
GRATUIT, rămâneOFF. NU cere cheia în chat. Nu activare/deploy fără aprobare separată.
Ghid complet `HERE_GERMANY_PREPARATION_2026-11-26.md`; comparația veche e istorică.
PASS7adaptor+2Worker+2budget, inclusiv runtimeWorkerslocal60concurente→7permise/
53blocate la plafontest7, blocat și dupărestart. BrowserHERE360/393/430 cu lipsăorar+
estimated și atribuirelungă. national-transport/transit-audit/check/browser5suite
PASS, backend+frontendwranglerdryrunPASS. Nu validareJSONschema completă, nu probălive
sau fizicăHERE; acoperirea/contul/ciclul/eligibilitatea rămân neverificate.
Producția rămâne **backendv185 + APK501884**, FI/EEactive, DE/NOOFF.

**ISTORIC — COMPARAȚIE SERVICII/COSTURI DE (2026-11-26, după 4be7e8f):**
User aprobă comparația găzduire proprie vs comercială, NU achiziție/activare.
Raport nou `GERMANY_PROVIDER_COMPARISON_2026-11-26.md`: surse oficiale, scenarii
cost și email englezesc pregătit către triptix, NETRIMIS. Nu a fost modificat
codul produsului/configurația, nu teste API/live/deploy/workflow/Oracle/APK/merge.
Livrat v185+APK501884 neschimbat, DE OFF. Niciun cont/card/cheie/contract creat.
triptix: hosting MOTIS/consultanță confirmate în declarația fondatorului
https://github.com/public-transport/transitous/pull/2606#discussion_r4415897799
(2026-10-29); spune filtrează NC sau obține acorduri. Contact confirmat oficial
https://triptix.tech/legal/imprint/ felix@triptix.tech. Nu deduce acoperire DE,
APIv6 sau licență pentru myPocketAI. Pricing/docs au eșuat la fetch; PREȚNECUNOSCUT.
Cifra1000€/lună din alt comentariu e infrastructura comunitară, NU oferta DE!
HERE public pricing citit3chunks: Public Transit5000free/lună apoi2.33€/1000
în5001–200000; 1.87€/1000 la200001–1M; estimări supuse acordului. O cerere=o
tranzacție PT; Intermodal/RoutingBus au alt sens/preț. Scenarii2calls/search:
5000căutări=10000requests→11.65€,10000→34.95€,50000→221.35€, fărăalteAPI/taxe.
HERE nou candidat, NU implementat/compatibil MOTIS. Necesită adaptor separat,
identificare/reject scheduled-vs-estimated (documentează realtime/timetable/
estimated!), copii integrale sections[].attributions (UI700charNUgarantează).
BasePlan are excluderi AssetManagement/UBI/Optimization+AppID rules; trebuie
clarificat cazul aplicației GPS, nu declara automat eligibil sau interzis.
Coverage-transit e tabel paginat, citite doar primele rânduri; DE indicat în
recent-changes-transit, NU acoperire integrală verificată. Nicio probă ruteHERE.
Prețuri hardware NBG1 citite Hetzner regular-performance: CPX42 8sharedvCPU/
16GB/320GB=69.99€net/lună, CPX62 16shared/32GB/640GB=130.49€net. Sunt referințe,
NU sizing validat/totalTCO/garanție stoc (pagina include unavailable). Nu cita
prețul fromHEL1 ca prețGermania. Trebuie benchmark import/RAM/disc/refresh etc.
Navitia pricing a redirecționat Hove fără tarifDE verificabil; NU99€dinagregator.
Recomandare: ofertă triptix + clarificări HERE înainte de server/plată. User
încă NU a ales furnizor/buget/trimis oferta; continuă de aici fără alte scaffolduri
sau deploy automat. SecretDigitransitNUsefoloseșteDE. Aritmetica verificată offline,
raport/docs only; nu afirma teste software noi în această etapă.


**ETAPĂ GERMANIA / PREGĂTIRE, NU LIVE (2026-11-26, după afc0153):**
User a aprobat continuarea cu DE, fără publicări până la explicarea accesului.
Am verificat politica oficială Transitous: comercial INTERZIS; nu ocoli prin
staging/aliasuri/internal și nu folosi serviciul public nici ca fallback.
Sursă pinuită public-transport/transitous b1ce91355f2f200ff26c6bc3025297eb7eedba24,
website/content/api.html. MOTIS motor MIT != permisiune serviciu/date!
Pregătit `germany_national_transit.mjs` pentru instanță proprie sau furnizor
contractat, GET/api/v6/plan după MOTIS v2.11.4 / e020e64d048d66d076078f900bade368a58b3b22.
Fără endpoint implicit/achiziție/instalare/date importate; Germania NU conectată.
Secretele FI NU se aplică DE. Ghid GERMANY_TRANSPORT_SETUP_2026-11-26.md descrie
opțiuni și catalogul DELFI; nu inventa portal/cheie națională de rutare.
Config viitoare: GERMANY_NATIONAL_ENABLED+GERMANY_MOTIS_TERMS_REVIEWED+
GERMANY_MOTIS_DATA_REVIEWED true, GERMANY_MOTIS_BASE_URL HTTPS origin fără
cale/query/credențiale, GERMANY_MOTIS_ATTRIBUTION max500 obligatoriu. Token Secret
opțional GERMANY_MOTIS_API_TOKEN, numai Bearer dacă gatewayul ales îl suportă;
MOTIS de bază NU emite cheie. Nimic DE setat în Wrangler sau remote.
Registry6profilecuadaptor RO/GB/NO/FI/EE/DE,43fără; DE/NO OFF. DE fără config
not_connected, nu apare ca disponibilă numai fiindcă există cod. Planifică DOAR
DE→DE după GPS+destinație independente; reverifică toate opririle (max36/6.5s/4),
nu frontiera continuă a șinei/șoselei. Query moduri explicite fără avion/flex;
manual redirect fără leak token; etapizare/crono/stopuri/date/anulări; refuză
loopedCalendarSince și rezervări obligatorii. intermediateStops e fărăcapete,
spredeosebire de FIstopCalls. Fără fares/stock/geometrie/acces inventate.
PASS8adaptor+4Worker; schema request/enums/câmpuri după OpenAPI (NU fullJSONschema),
national/transit19/orientation11/check/dryruns2/browser4suite360/393/430,
HTML6991306B. Schema/parseryaml2.8.1 ignorate.bundle-check fărădependencyapp.
Script verify_national_transport_live extins DE, rulat DOAROFFLINE statusnot_run,
live_requestsfalse. Nicio probă DE publică/sintetică prezentată ca live.
**NUdeploy/NUworkflow/NUAPK/NUOracle/NUcost/NUmerge** în această etapă. Livrat
rămâne v185+APK501884. Urmează alegere infrastructură/furnizor+date+licențe+
acoperire înainte de activare; nu porni MOTIS greu în Worker/Oracle existent
fără acord/dimensionare. Austria/Elveția sunt separate, neimplementate aici.


**REZULTAT LIVE DIGITRANSIT — 2026-11-26 (prevalează asupra notelor vechi):**
User a creat abonament comercial, a salvat cheia în Worker și a autorizat explicit
backend+activare+teste live și termenii. Backend **v185**, cod publicat
9a8e50d7391dfc642416fbc66925a5c9d7792925 prin workflow backend_only
**45865953463 SUCCESS**. Cheia rămâne numai în Cloudflare, nu a fost accesată.
FI+EE ENABLED și TERMS_REVIEWED true în wrangler; NO încă OFF. Teste live public
Worker prin workflow autorizat: Helsinki local3 (tram/bus), Helsinki–Tampere3
(train), Tallinn local3 (bus/tram), Tallinn–Tartu3 (bus/train); fiecare verifică
țară, stop_countries_verified, fus, atribuire și date. FI→EE refuzat corect.
Toate pe v185, probe folosesc coordonate de test, NU prezență GPS fizică.
Regresii Eva/weather/location LIVE PASS; legacycommunication410 PASS. Fără
frontend/APK/Oracle/merge. APK existent501884 rămâne; UI din telefon NU este
actualizat prin deploy backend. Nu promite selector FI/EE în APK vechi!
Rapoarte: DIGITRANSIT_LIVE_VERIFICATION_2026-11-26.json (metadate extrase din
check annotations140068713407), DIGITRANSIT_CONNECTION_SETUP_2026-11-26.md.
Artifact live15139533771 și Eva15139558554 în runul de succes. Doar probe limitate,
nu acoperire națională integrală/Android acceptat. Registry păstrează conservator
validation_status contract_tests_only; evidența live este în raport, nu afirmă
că orice configurație viitoare a abonamentului are aceleași rezultate.
Istoric: run45865084267 oprit ÎNAINTE deploy de fixture RO vechi; actualizat test
subset+asertări metadata. Test culinary evalua ${...} ca JS: injectate funcțiile
farewell în fixture (nu schimbat produsul). Toate verificările predeploy PASS.
Run45865489809 publicat v184, prima probă vedeav183 (propagare); verify-only
45865666864 confirmă v184+EvaPASS, dar FI/EE network_error. Schimbat redirect:error
în manual, respingere3xx fără urmărire, compatibil CF; 10teste adaptorPASS inclusiv
no-key-forward/diagnostic fărămesaje brute. v185 confirmat4rute+frontierăPASS.
Nu s-a făcut request direct din sandbox către hosturi nepermise; testele sunt
workflow-ul de release autorizat către Workerul public, cu cheia folosită intern.
Următor: continuare țări; frontend/APK separat numai cu acord. Nu repeta deploy
pentru documentație. Fișiere/rapoarte vechi sunt istorice când spun defaultOFF.


**ACTUALIZARE ACTIVARE AUTORIZATĂ DIGITRANSIT (2026-11-26):**
Utilizatorul a confirmat că a salvat DIGITRANSIT_API_KEY în Cloudflare, a autorizat
publicarea backendului/testele live FI+EE („Da, mergem mai departe”) și apoi a
confirmat explicit revizuirea/acceptarea termenilor+limitelor comerciale („Da”).
Aceasta înlocuiește interdicția veche NUMAI pentru backend+activare FI/EE+probe.
FĂRĂ frontend/APK/Oracle/merge/activare NO. Cheia nu a fost citită sau cerută.
wrangler-backend: ENABLED+TERMS_REVIEWED true, backend v184; workflow existent
backend_only pe ramura curentă, fără merge. Adăugate regresii naționale înainte
și probe public Worker locale+interurbane FI/EE+frontieră refuzată după deploy.
Script smoke_digitransit_worker_live.mjs cere --allow-network, raportează numai
metadate allowlist; nu exportă secrete. Cheia este folosită de Worker, nu runner.
Verificări locale national/check/dryrun PASS. Rezultatul remote ÎNCĂ NECUNOSCUT
la scrierea acestui paragraf; vezi intrarea ulterioară înainte de afirmații live.



**ETAPĂ ACTUALĂ / DIGITRANSIT FI+EE ȘI CHEI API (2026-11-26, după78091ff):**
User cere continuarea conectărilor și linkuri/pași ca să obțină cheia și să o
introducă el în Cloudflare. NU cere cheia în chat/capturi/GitHub/APK. Nu a
revocat refuzul publicării. Raport+ghid `DIGITRANSIT_CONNECTION_SETUP_2026-11-26.md`.
Portal dat în conversație: https://portal-api.digitransit.fi/ ; Sign up/email/2FA
→ Products → produs care include Routing API → Subscribe/formular/termeni →
Profile/Subscriptions/Show. Numele exact al produsului nu e confirmat: cere
captură Products FĂRĂ chei/date personale dacă e neclar. Secret exact
`DIGITRANSIT_API_KEY` în backend **lifewise-ai-api**, nu frontend. Cloudflare
Workers & Pages → Worker → Settings → Variables and Secrets → Add → Secret.
Documentația indică Deploy ca ultim pas de aplicare; avertizat să NU îl apese
încă sub interdicția publicării. Poate obține și păstra privat cheia, apoi spune
numai „am cheia”. `wrangler secret put` poate publica: nu ocoli interdicția.
Cloudflare connector lookup: unsupported; nicio operație remote prin connector.
Cod: `digitransit_national_transit.mjs` Routing v2/planConnection, endpoint
/routing/v2/finland/gtfs/v1 documentat OFICIAL pentru Finlanda ȘI Estonia. Profile
FI/EE distincte, fus Helsinki/Tallinn, același secret și adaptor; interțări
respinse și toate stațiile verificate în țara cererii. Nu e adaptor Entur copiat;
query verificat după schema HSL UI d036f3cc710c005ec244c092a489722165311ea9,
fără câmpuri depreciate. Docs HSL site7ec6fbb56eaee2b37429086c9d5ac220b7bb1f7b.
Necesită separat KEY + DIGITRANSIT_NATIONAL_ENABLED=true +
DIGITRANSIT_TERMS_REVIEWED=true; DEFAULT OFF, nimic setat în Wrangler/remote.
Termenii/limitele produsului trebuie acceptate/revizuite, nu seta singur review.
Secret numai în headerul digitransit-subscription-key; niciodată URL/body/UI;
erorile furnizorului nu sunt expuse. StopCalls complet cu capete validate,
cronologie/anulări/moduri/goluri, bus-only local, fără fare/stock/transferuri false.
Atribuire ©Digitransit+data/oră+CCBY4.0 și OSM/ODbL în date/reply/detalii UI
(opțional, textContent, wrap). `national_transport_validation.mjs` comun NO/FI/EE
max36puncte/6.5s/4concurent; doar stații, nu frontiera continuă a șinei/șoselei,
rute complexe/flex pot fi excluse. NO regresii păstrate.
PASS9 adaptor+5 Worker noi; test:national-transport17comenzi, transit19,
orientation11/check, scheme FI șiNO, dryruns2, browser3suite360/393/430 inclusiv
FI/EE atribuire/timestamp/licențe și NO. HTML6991306B. Scheme/tooling ignorate
.bundle-check, fără dependency nouă. Scriptlive extins FI/EE, rulat DOAR OFFLINE
statusnot_run/live_requestsfalse; sandbox nu permite api.digitransit.fi/Geoapify.
Nu afirma conectat live; 5profileimplementate RO/GB/NO/FI/EE, ultimele3 OFF;
44intrări fărăadaptor. **NUDEPLOY/NUAPK/NUOracle/NUworkflow/NU PR/merge**;
ultimlivrat501884/backendv183. Urmează ajutor portal/secret în cadru autorizat,
probe reale+următoarele țări; nu publica implicit pentru a verifica cheia.


**ETAPĂ ACTUALĂ / CONECTARE PE FIECARE ȚARĂ (2026-11-26, după b707204):**
Utilizatorul cere conectări pe țări; poate verifica fizic numai Anglia și un
prieten România. Nu promite că formatul UK garantează funcționarea altor țări.
Raport/matrice 49 țări: `NATIONAL_TRANSPORT_CONNECTIONS_2026-11-26.md`.
Primul adaptor nou este NO/Entur (`entur_national_transit.mjs`), HTTP GraphQL
real implementat și integrat în gate/Worker național, dar **default OFF și
NEVERIFICAT LIVE**. Activare numai cu ENTUR_NATIONAL_ENABLED=true +
ENTUR_TERMS_REVIEWED=true + ENTUR_CLIENT_NAME valid; nicio valoare remote/în
wrangler nu a fost setată. Termenii/atribuirea/limitele/privacy încă de revizuit;
fixture-urile cu flagul true NU sunt aprobare de utilizare. Registry: implementări
RO/GB/NO, celelalte46 încă fără adaptor; `validation_status:contract_tests_only`
NO și `countrywide_coverage_verified:false`. Nu spune „toate țările conectate”.
Local + interurban NO, autobuz alternativ la <=80km; timpi/moduri/anulări/goluri
validate; opriri intermediare + capete geoverificate NO (max36 puncte/6.5s/4 în
paralel), fără cache persistent de GPS. Rute complexe pot fi respinse; verifică
stațiile, NU frontiera continuă dintre ele. Fără geometrii/transferuri/tarife/
locuri inventate. Răspuns național generic `national_transport_response.mjs`,
UI comun existent, nu suplimente Directions/UK/RO pentru noul adaptor.
Surse: repo oficial Entur MCP bb688c10d473f639411ab05faa50972e74f1d80a,
schema Entur Tavla1b117d48af5f25a0a85aefa188e2617d658a4573. Interogare validată
cu graphql16.12.0 față de schema publicată (nu API live), script offline
`scripts/check_entur_schema_contract.mjs`; schema/tooling ignorate .bundle-check.
Sandbox permite GitHub/npm, NU api.entur.io/Geoapify; nu ocoli prin workflows.
PASS9 adaptor +3 Worker; test:national-transport15 comenzi, transit19,
orientation11/check/2dryruns, browser360/393/430 coverageRO/GB/NO + detaliiEntur
sintetice. HTML6990923B. Probe live pregătite în
`scripts/verify_national_transport_live.mjs` (NO local+interurban), rulat numai
OFFLINE: statusnot_run/live_requestsfalse. Necesită acces real și config
revizuită; nu îl activa singur. **NUDEPLOY/NUAPK/NUOracle/NUworkflow/NU PR/merge**,
refuz publicare încă în vigoare; ultimlivrat501884/backendv183. Pasul următor:
condiții + live NO, surse/adaptoare/importuri pentru celelalte țări, probe reale
RO/GB; nu depinde de prieteni în fiecare țară pentru teste automate, dar nu
înlocui proba live cu fixture. Testul sourceassert city_choice_resume istoric
rămâne separat, nu declara toată suita repo verde.


**ETAPĂ ACTUALĂ / TRANSPORT NAȚIONAL PE ȚĂRI (2026-11-26, după 5aa5336):**
User vrea Transport public adaptat țării GPS, local + interurban în aceeași țară,
nu transfrontalier; România dincolo de București, o singură aplicație într-un loc
necunoscut. Raport `NATIONAL_TRANSPORT_FOUNDATION_2026-11-26.md`.
`national_transport_registry.mjs`: 49 de fișe ale catalogului european existent,
adaptoare implementate numai RO/GB; configurația separată de acoperirea efectivă,
`countrywide_coverage_verified:false`, țările neconectate NU devin suportate prin
înregistrare. Registry + Worker folosesc aceeași configurație. Notice RO/GB UI.
RO: selecție automată `romania` după verificarea țării; toate cele 42 de sloturi
județene + 4 legacy + agregat opțional încărcabile (47), stații importate reale
lângă ambele capete, planificare separată per feed, fără legături ghicite între
feeduri, bus-only păstrat, limită cumulată 150MiB JSON. În afara razelor legacy,
prag local 18km; rural/regional complet NU rezolvat. Docker dependency closure
reparată; README actualizat fără a pretinde starea remote. Național folosește
originea GPS/codul verificat, nu contexte mixte vechi; țări diferite blocate;
flagul mixt accidental nu lansează suplimente transfrontaliere. Bilo național
folosește localitatea rezolvată din GPS + destinația selectată, nu text/stale origin.
PASS `test:national-transport`13 comenzi incluzând 9 teste noi, transit-audit19,
mixed-orientation11, mixed-indicative/check/dryruns frontend+backend; browser
bundle360/393/430 RO/GB notice + DE neconectat + viewport redus. Snapshot6990923B.
Date sintetice, NU date/operatori/licențe noi sau probă de acoperire live.
Test suplimentar `tests_country_city_choice_resume.mjs` are aserțiune textuală
veche `place_context:state.placeSearchContext||null` față de condiția preexistentă
assistantGeoAllowed în index.js (nemodificat); nu slăbi protecția. Nu se declară
toată suita repo verde. Urmează surse/drepturi/importuri/validări reale pe țară și
operator, nu doar fișe. **Încă NU publicare, NU APK, NU operare Oracle, NU PR/merge**;
ultimul livrat rămâne501884/backendv183. Commit+push doar pe branch curent.


**CERERE ACTUALĂ / TRANSPORT MIXT ORIENTATIV (2026-11-26, dupăd7d9ba8):** user„Încănu”publicare/APK; cereDirections→mixtGPS→destinațiecamRome2Rio, mijloacegăsite,fărăcondițielocuriconfirmate,linkbiletepertren/autocar/avion. Raport `MIXED_INDICATIVE_PLANNING_2026-11-26.md`. Nueraînprincipiugatestoc,ci orare/continuitate+earlyreturn+GPSgeneric+selectdependentaacces. Serviciunou`mixed_indicative_search.mjs`surseindependenteterestre/aeriene,șidomestic>=30kmterestru/>=150kmaer(oriinternațional), memoizat+timeout25/20s+enrichment8.5s,păstreazăcandidați/transferslipsă. BackendincludealternativescândrevinruteRO/UK/MOTIS/TfL; nationalpublictransportindependentneactivat. OrașGPSreverseînainteasearchweb,numaicitycătreweb. `transport_ticket_links.mjs`URLsurse→siteoficialcunoscut→căutareOmioetichetată(NUofertă/inventatdeeplink);URLpăstrateînnormalizări/compactare. Detaliimixtimediatefărănetwork/GPS/navigareautomată; hartăaccesacțiuneseparată;Backrestituietoatealternativele;linkvizibilpersegmentrelevant,inclusivflight+airportground. Lipsurileorare/terminale/transferurirămânmarcate,nurutecompleteinventate. PASS26mixednonbrowser+11orientationsubset+19transit+6Eva/check/dryrunfront/backend/browserbundle360/393/430coexistențătraincoachflight/linkuri/Back; snapshot6990711B. Providerisimulați,nulive,nucertificareRome2Rio/global/stock. Nicioactivarekey/licență/feednou. **NUDEPLOY/NUAPK/PR/MERGE, nuîntrebainsistentpublicare:** refuztemporarexplicitînaceastăcerere,ultimlivrat501884/v183,următor>501884numaidupăacord. GTFSrouterseparatnepublicat. ToateschimbărilelocaleanterioareEva/Maps/transporttrebuiepăstrateînviitoarealivrare.


**CAPTURI EVA PRIMITE / DESPĂRȚIRE (2026-11-26, dupăetapa695b8d4):** cele4capturi15:26dovedesc„Bine,ne auzim mai târziu”→eseunesolicitatdespresurseprimare/secundare,8.3s,întrebareanterioarăvremeOradeaparțialvizibilă. Raport `EVA_FAREWELL_SCREENSHOTS_2026-11-26.md`. Lipsăreprodusă: clasificatorulrecunoșteaneauzimnumaifărăprefixBine. `eva_farewell.mjs`detectorcomunfullutterance,prefixe/adresare,sarcinicitate/urmatecererinoninterceptate; actfarewellseparatnuexit; fărăistoriaanterioarălamodel,scurt/variatAI+validareîntregdraft+fallbacklocalizatlaeseu/indisponibilitate. Clientfărăistoric/GPS/contextevechișiprotecțiechiarservervechitextnepotrivit. Nupretindeasocieregreșitădecereri: coduldejaarebusygate+generationguard,capturanuconfirmărace. PASS6comenzifarewell+11conversation+19transit/check/dryrunfront/backend/browserbundle360/393/430exactfraza+servereseusimulat. Snapshot6985618B<8MB. **NUDEPLOY/NUAPKNOU:** useraatasatcapturile,NUaconfirmatîncăpublicareaetapelorMaps/transport+Eva; ultimlivrat501884/backendv183,următor>501884. Incidentdemonstratreparatlocalpefixtures,NUîncătelefon/live. GTFSrouterseparatnepublicat. Cerereaatasamenteloresteacumîndeplinită;nuceredinnoiaceste4capturi.


**ETAPĂ NOUĂ / MAPS + TRANSPORT PUBLIC (2026-11-26, după501884):** raport `TRANSIT_MAPS_AUDIT_2026-11-26.md`. Transportpublicprimul, Directionsdescrieretransportmixt+mașinădintraducerileselectorului, motorseparatpăstrat. TfLapelbus-onlyconcomitentcontrolat+dedup+rezervăalternativăbusvalidată; TransCAPIpubliclocal<=80kmcereșibus-only; GTFSlocalpăstreazăalternativărutieră. `transit_stop_counts.mjs`: numărpervehiculincluzândcoborârea,numaiGTFScomplet/TfLcuambelecapete; neprecizatdefurnizoraltfel(fărăestimăriBilo/TransCAPI). Detaliicomune/feroviare/hartăinclușinumăr; merspietonal/transfer/navigare/reluarenativăpăstrate. PASS19comenzitest:transit-audit/check/dryrunfront+backend/browserbundle360/393/430; snapshot6982621B<8MB. Providerisimulați,nuprobăserviciirealetoatețările/navigațiefizică. Regexharnessnationalactualizatsemnăturăpreexistentă3argumente,nuschimbatgeocodare. **NUDEPLOY/NUAPKNOU/PR/merge**; ultimlivrat501884/backendv183. Noilemodificărinecesităacordpublicare+APK>501884; GTFSrouterseparatnepublicat. **IncidentEvaNOUîncănereprodus:** fărăatașamentenoiidentificabile; cerutretrimisîntrebarea+răspunsul/captura, nupretinderezolvat. TraducereaAPKîncontinuareamânată.


**CERERE ACTUALĂ AUTORIZATĂ / EVA+METEO+CREATOR (2026-11-26):** utilizatorul AUTORIZEAZĂ explicit publicarea backendului și cere APK finaltoatemodificările>501883. Captură: „Cum vrei tu,dar Costi,cred căesteperfect” dupăîntrebareanume NUtrebuiecercetarecântăreț. Eva feminină. Vremesfatdupăcondițiireale/umbrelălaploaie, orașGraysfărăSouthStifford; locațiefărăcoduripoștalecandidate; atingereavataropreștevoceașiînchideavatarulpestelocație. Creatorul: domeniiseparatepensiune/hotel/restaurant/cafenea/barșipaginiprofesionale.
- Raport `EVA_WEATHER_CREATOR_2026-11-26.md`; moduleidentity/weather și gatecomun+APIv183, numepreferatconfirmatfărăAI/search, sfaturinumericeînurmătoareleore, candidatpostcodeascuns(textșipayload), tap/×stopvoice/nativ/browser/animație+închidefărăaînchidelocația. Surfațaavatarpointer-eventsactiv, buton×accesibil, exitconfirmationpăstrat.
- Creator:10scheme×4grupuridatedistincte,sursăunică`creator_business_profiles.mjs`, editorseparatscroll/focus/Back, drafturipesubtipdoarînsesiune; galerie/previewHTML/AItyped, contactmailto/tel, compozițiimaisobreșiilustrațiidistincteetichetateconcept. CâmpurileîntregiînHTML,rezumatlimitatcătreAI; nunumepreț/stele/reviewsinventate. RezultateAIîntârziateinvalidatelamodificări. NupromiteStudio/rezervăriplătifuncționalenou; Studioindependentnuredeployat, niciunsiteclientpublicatautomat.
- PASSunități+57/57preflightbackend; mobilebundle360/393/43010domenii/drafturi/400pxkeyboard+tap/×vocebridgesimulat. Metodefiziceîncănevalidate. Testtutorharnessactualizatbuget3200PREEXISTENTșidependențăeducationExerciseInstruction, numaitest. VecheaeroareStudioimageFULLSCENEneatinsă. Deploymentbackend-onlyworkflowmanual+liveprobespregătit. **LIVRAT501884+BACKENDv183PUBLICAT:** deploypasSUCCESSrun45846296656sursă9ae99ac; runîntregFAILdinsmokecereagrayspentrupunctGPSsinteticcereversearatăSouthOckendon(NUforțaniciodatăGrays). Verificare-only45847046647SUCCESS, fărăredeploy, Costinopersonsearch/meteoactual/codurineconfirmateascunse/socialPASS;frontendSKIPPED. Appcommit85fec9de682848b8ac94f41c9e6b7975a4ea6753, APKrun45847070121SUCCESS(certificat/identitate/versiune/snapshotverificate,debugSKIPPED),prereleaseeducation-test-45847070121NUlatest,asset796461877/77647460B,digestGitHubsha256:a670b078ee824e100a4d42c4b439353eaa350eca1f0c2d362eb0212b353c4d1e. Direct https://github.com/kokocf-ui/myPocketAi/releases/download/education-test-45847070121/myPocketAI-signed-education-test.apk . Updateaceeașicheiefărădezinstalarepeste501883. Snapshotfinal6981550B;browserfinal4suitesPASS;UI100/102numaicele2istorice. Raportliveartifactexistă,dardownloadeșuatEOFhostBlobextern;asserțiuni/concluziipașiverificateAPI,nurecitatextulAInevăzut. AșteaptăfeedbackfizicAPK;următorul>501884.** FărăPR/merge/frontenddeploy/latest, fărăOracle/schema/translatoramânat.


**CORECȚIE NOUĂ MAXIME / BANCURI / ASISTENT (2026-11-26, după acceptare vizuală501882):** capturile sunt EXEMPLIFICATIVE, nu listă de copiat/atribuit. Numele autorului singur, fără „autorul este”/„De…”. `fun_editorial_content.mjs` înlocuiește cele365maximesintetice:36intrări verificate (25atribuite/6autori +11proverbe fără autor); pasajul popular „Unde-s doi…” atribuit corect luiVasileAlecsandri. Original/operă/localizator/link/drepturi/traducereproprie stocate; sursa pliabilă, explicația separată editorial. Rotație36zile, NU365unice. Bancuri30dialoguricomplete cu umor cotidian românesc, fără combinare de fragmente; selecție fixată/listă separată păstrate.
- `assistant_understanding.mjs`: gateconservatorcomunclient/server, sensneclar≠adresă; expresii/metafore/corecții/sarciniinformative înaintea doveziigeografice; nuGPS/contexttraseuvechipentrucereregenerală; controale/locuri/cererilocaleexplicitspatialepăstrate. Promptultimulmesaj+oîntrebareclarificare, varietateexemple/perspectivefărăinventarefapte; detectareaproximativăultimele3răspunsuri, retryAImaxim1. ModificăriserverNUpublicate, vor necesitadeployseparatautorizat; APKconținefrontendnou, darfoloseșteAPIremoteexistent.
- Raport `EDITORIAL_ASSISTANT_2026-11-26.md`. Unităținoi+conversation+16regresiifocalizate, surse36/30; mobilebundle393/360toate36surse/nume+5cererifărăGPS/stalefields; regresieDivertisment393/360/430PASS. `npm run check`, dryrunfrontend/backend/nameguard/snapshotPASS; snapshot6960616B<8MB. AI/provideri simulați, nuprobăcalitativămodeldeployed. `tests.mjs:27`2000!=5000 identicpeHEAD1866535; nureparatcolateral. **LIVRAT501883:** appcommit `b448f2b9516412c1771719a0140af364cb2b740f`, run45841412388SUCCESS, semnare/certificat/identitate/versionCode/snapshotverificate,debugSKIPPED; prerelease `education-test-45841412388`NUlatest,asset796329101/77641360B,digestGitHub `sha256:1f26d943e70e508270c235113d5ec24cd174b3852488a52c25029d5feaa1fe27`. Direct https://github.com/kokocf-ui/myPocketAi/releases/download/education-test-45841412388/myPocketAI-signed-education-test.apk . Aceeașicheie,updatepeste501882fărădezinstalare. Buildintermediar45841006585aREUTILIZAT501882dinmarkerreleaseabsent,NUlivrat; release marcat superseded, markerrestaurat+allocatorrobustAPK/versionCode. `test:ui`100/102 dupăactualizareharnessVMculinar(noiledependențestate/helper),numaicele2istorice; suitefocalizateși testconversationPASS. **Serverul NUeste deployed**, solicităacordseparatpentruactivarecompletă. FărăPR/merge/deploy/latest; așteaptăfeedbackAPK. UrmătorulAPK>501883.


**CORECȚII NOI DIN CAPTURI FIZICE APK501881 (2026-11-26):** vocalul vechi încă „Așteaptă livrarea”; nu fabrica receipt. Fotografiile trebuie direct în conversație; salvarea Android trebuie funcțională. Revizuire TOATE opțiunile Divertisment: interpretare astrogramă, bancuri coerente cu selecție fixată/listă separată, Sudoku/integrame; scoate Rebus; definiția →/↓ selectează direcția și introduce cuvânt întreg, nu literă cu literă. Implementat în `communication_media_ui.mjs`, `PocketAttachmentExport.java`, modulele `extra_fun_*`: inline images E2EE/cache curățat; export SAF first-party11MiB cu rezultat salvat/anulat/eroare; receipt și din conversație preluată (pending_messages nu mai singura cale), batch80/inflight/dedup/zeroackrespins, diagnosticvizibil, niciun receipt fabricat. Incidentul real NUeste demonstrat rezolvat. Bancuri22dialoguricomplete (fărărecombinare), selecțiefixată; maxime365variatecu24temeexplicațielegate; astrogramă156combinațiisimbolice+legendă/limite; horoscopzilecutemetextcoerente; Rebusascuns, Sudoku/integrameînferestrededicate, tastaturănumericăinternă+undo, definițieeditorcuvântîntreg+intersecții+normalizarediacritice. AndroidBack/visualViewport/Tab/Escape.
- Raport `CHAT_MEDIA_ENTERTAINMENT_2026-11-26.md`. PASSbrowserebundle393/360/430toate4opțiuni+chatWebCryptoreal+imaginiambele sensuri+SAFsimulatcu3rezultate+receiptfărăpending501; unitățimedia/astro156+Divertisment+chat/Oracle/e2e/check/snapshotPASS. FărătestfizicSAF/Oracledouătelefoane, geocodersimulat. **LIVRAT501882:** appcommit `ea16a87290ab3950a30a3dbf2e0d93e9ac003a22`, run45835785202SUCCESS(compileJava/semnare/verificarecertificat+identitate+versiune+snapshotSUCCESS,debugSKIPPED),prerelease `education-test-45835785202`NUlatest,asset796190334uploaded77634768B,digestGitHub `sha256:315e0c05bad0c76919f77619da912353aa4add5cad11619aacc4e7c11fb747e3`. Direct https://github.com/kokocf-ui/myPocketAi/releases/download/education-test-45835785202/myPocketAI-signed-education-test.apk . Updateaceeașicheiefărădezinstalare,peste501881. HTMLprod7011578B/Worker7348378B/rawsnapshot6936845B. Regresiibrowsercontainment+practice19PASS;109/111UIaceleași2istorice. `test:android`areîncăofailureregulăglobalăshopping:window.confirmPREEXISTENTînpractical_workshop_ui(doveditîn4817108),celelalte7comenziAndroidPASS. LogbrutCIhostexternEOF; concluziipași/noterelease/assetverificateAPI. AșteaptăfeedbackfizicSAF+confirmarevocalvechi; următorulAPK>501882. FărăPR/merge/deploy/latest. Nu pretinde livrarea vocalului vechi reparată și nu repara traducerea amânată în această etapă.


**CERERE ACTUALĂ / MOTOR LIMBI PENTRU TOATE VARIANTELE + CHAT VOCALE (2026-11-26):** utilizatorul vrea aceleași funcționalități la toate limbile, preferă propoziții create de asistent după situație (aeroport/bucătărie/restaurant/cumpărături/saluturi), nu numai șabloane statice. Captura chat arată vocale fără oră/trimis/primit/citit/redat; întreabă despre întârziere. Implementate `foreign_language_practice{,_ui}.mjs`: motor comun14limbi/19variante, nivel+situație/proprie+obiectiv(conversație/gramatică/vocabular/ascultare),6exemple+exerciții înfereastrăpaginată, încă6explicit/evitareduplicate/TTStarget0.8/0.4/checkdupăreperAI/cancel/Back/cacheultimsetvalidmarcatoffline. Accesprimarcapitole+toatetaburileresurse. Limbiclasice: contextistoric/lectură,nuaeroportantic. FoloseșteAPIeducațieexistent `foreign_language/practice`, fărăbackendnounicideploy. JSONnevalid/incomplet/identitategreșită/duplicatrespins,timeout60s/staleguard; conținutAIorientativ,nucertificare/verificarelingvistică. Pacheteleresursestaticerămânintroductive,numaien-GB/USauextindereastaticăanterioară; NUpretindeegalareaconținutuluistaticpentrutoatelimbile.
- Chat: footerullipseatotaldin`buildInlineVoice`deșireceipturiexistau; restaurateora/direcție/staresubbarăfărăbutoanesuplimentaresauoverlap. `played_at`confirmăÎNCEPEREAredării,nuaudițieintegrală: etichetă„Redareconfirmată”,legendaexplicităînmeniuchat; Citit≠Ascultat. Playerulpăstratlapoll,propriavocalăNUconfirmăredareladestinatar;receipturieșuatecuretry/batch80.
- `communication_delivery_ui.mjs`:pendingrowvizibilcriptare/trimitere/secunde/confirmare/fărăconfirmarepentruTEXT/AUDIO/FIȘIERE, timpclientpânălaconfirmareSERVER(nulivrare);POST60s/probe4s;timeout/lostack=rezultatnecunoscut,nufals„netrimis”. RetryexplicitacelașiID/payloadcriptat+dEdUPOracleexistent; mainSendpentrutextneschimbatrefoloseștejob,voice/filela fel; nuștergeciornanouăscrisăîntretimp. Joburinumaiînmemoriasesiunii,nunououtboxdurabil. Chatdeschisvizibilpoll3s(anteriormesaje8s),contacte/liste8s/background16spăstrate; statusultimcheck/eșec/timptrimitereselectată. **NUesteinstant/WebSocket,nuafirmatbenchmarkreal**. FărăschimbareOracle/schema/deploy; criptare/semnătură/permisiunipăstrate,nuchatprivattrimislaAI.
- Raport `ADAPTIVE_LANGUAGES_CHAT_RECEIPTS_2026-11-26.md`. Testenoibrowserpebundle:19variante×2seturi/toate4obiective/scenarii/cache/eșec/cancel/430px;chat393/360/430WebCrypto+audiorealcuOraclesimulat,footergeometrie/receipt/ownplay/retry/poll3s/pending/lostackidempotent/draftnou/fișiere/legendă. Regresiiresurse/containment/workspace/inputșiunitpacksPASS;108/110comenziUI(102istorice+8comunicare)aceleași2eroriistorice. Snapshotraw6911637B<8MB. FărăAI/TTSfizic/Oracledouădispozitiveverificat,traducereaAPKnedecalaratăreparată. UrmeazăbuildsemnataceeașicheieversionCode>501880,ramuracurentă; fărăPR/merge/deploy/latest. **APK501881LIVRAT:** appcommit962cb3272680113e0d4938692210dec90e5ac61b,run45830522404success(certificat/identitate/versiune/snapshotverificate,debugskipped),prerelease `education-test-45830522404`NUlatest,asset796055249uploaded77627300B,digestGitHub `sha256:48a0873c6af8123b86839be5f32fe6951fb82eb464e23fa4f0777cf0de37889f`. Direct https://github.com/kokocf-ui/myPocketAi/releases/download/education-test-45830522404/myPocketAI-signed-education-test.apk . Updateaceeașicheiefărădezinstalare,peste501880. HTMLprod6986371B/Worker7322860B. Așteaptăfeedbackfizic; nuafirmaAIlingvisticperfect,chatinstant/măsurareOraclelive/ascultareintegrală. MotorulfoloseșterutaAIexistentă,nuestenecesardeploybackendnou.


**CORECȚIA NOUĂ / SUPRASEDEAZĂ DESIGNUL INLINE DIN APK501879 (2026-11-26):** utilizatorul a instalat501879 și a trimis8capturi: cartonașeLimbi/search încăsuprapuse, ghid4fraze/gramatică2teme/audioopțiuninumere+lentaproapeidentic; workspace nu trebuie amestecatcuteme, rezultateNUsubformular. Regula explicită: **un ecran, ferestre delimitate/derulabile sau paginate, fără căutare prin derularea paginii principale**. Implementat `education_lesson_workspace.mjs`: lansator → dialogseparat, intrareprima dupăclasă la8materiinaționale, cerințăproprie fărătemăobligatorie+selectoropțional, cheidraftvechi păstrate. Reperlocal+AIverificare/metodă/soluție încititorpaginat, revenirelaciornă/redeschiderezultat/cancelclose/Back. Toateuneltelecomune păstrate. Nu mai considera vechiul panoucomunMath acceptat.
- CartonașeLimbi:blockflow (vechiulflexcolumn+wrap+basis100%creacoloaneorizontale); navigareLimbi cusingurpanoudelimitatdeasupradockului; search/metadate înfluxfărăcompresie. Gramatică/ghid: unmaterialodată, anterior/următor/finalexplicit, explicațiepliabilăpăstrată. Audio: denumire+sens/context+poziție, toateintrările+formelepachetului, săgeți; NUMAIcomparațietextuală.
- **Extindereconținutnumaien-GB/en-US**: fiecare36intrări,12temegramaticale,6situațiighid,50rânduriforme,86modeleaudio; conținutulvechipăstrat exact. Alte17variante rămânintroductive, nu pretindeextindereegală/cursCEFRcomplet. JSONcanonice,hashrefreshnumai, sursăunică/traducerecomunăpăstrate. Total19pachete132904B (260intrări/47teme/230forme/55grupuri însumatepevariante).
- AudioJSbrowser+Android0.80normal/0.40lent; Javaclamp0.30–1.15 înlocuiește0.65–1.15, invalidează/opreșteenunțulvechi înaintearatei, verificăeroareasetSpeechRate. PASSbridgepayload/contractJava nu înseamnăpronunțiesauvitezăverificatepe telefon. APKtraducererămâneamânată/deschisă.
- Raport **`EDUCATION_SEPARATE_WINDOWS_2026-11-26.md`**. PASSbundle+touchgeometry393/360/430, cartonașerealefărăoverlap,8materiimenurian/clasă+modal+paginarerezultat+drafts,19variante/audio86+bridge0.8/0.4/12teme,8input,36practical,study/sciencebrowsere,check/hash/contracts/snapshot. UI100/102 aceleași2eroriistorice, rezultatelocale `.bundle-check/mobile-window-ui-results.json`. HTMLprod6957968B/rawsnapshot6883618B/Worker7293518B. FărăfizicAI/TTS/stylusverificat. UrmeazăAPKcorectivsemnataceeașicheie,versionCode>501879,dinramuracurentă; fărăPR/merge/deploy/latest. Nu pretindebuildreușitînainteaconfirmăriiCI. **LIVRAT501880:** aplicațiecommit8b7fa58ea787e839376e082aa7dd567469f30300, run45826031309success (certificat/identitate/versiune/snapshotverificate,debugskipped); prerelease `education-test-45826031309`NUlatest,asset795945895uploaded77619232B,digestGitHub `sha256:20170c72304f6881e12dca9ff96f3b71ada16c67bece7e94d1b36862e348589a`. Linkdirect https://github.com/kokocf-ui/myPocketAi/releases/download/education-test-45826031309/myPocketAI-signed-education-test.apk . Aceeașicheie,updatefărădezinstalare,peste501879. Așteaptăacceptarepe telefon; viteză/pronunție/traducereNUverificatefizic.


**CORECȚIE ACTUALĂ DUPĂ TEST APK FIZIC (2026-11-26):** utilizatorul a trimis3capturi: resurse Limbi vișinii și taburi aparent inerte; profesor AI câmp/butoane comprimate; Matematică RO VIII intervale, activități/workspace suprapuse. Nu considera testele browser anterioare dovadă că APK-ul arăta corect. Implementate: paletăalbastră generală; resurse cu headercompact/taburi2×2/corpderulabil unic, titluactiv, scrollreset, notepliabile păstrate; taburiinactive până la packvalid (evitănull). Tutor cu headersingur și corpderulabil, textarea104px minimum, unelte/acțiuni în flux fărăcompresie; busy/controller locale, cancelclose și retry. Mathnationalpanel cu workspace are scrollunic, listă+workspace fărăflexshrink/overlap. Stilfinal restrâns `education_mobile_containment.mjs`; fără schimbaredock/motoare/date. AndroidBack închide customtopmodal înaintea modulului.
- Nou `tests_education_mobile_containment_browser.mjs`: **tap() + elementFromPoint + dreptunghiuri**,393×817/360×640 și430pxtastatură, toate4taburi vizibile/paletă/TTSsimulat, packîntârziat, tutorlung/inputtools/acțiuni/send/eșec/anulare/Back, exact lecția RO8intervale, teorie+reper+verificare. PASS bundle și capturiChromiuminspectate; NU telefon fizic. BrowsereLimbi19variante/workspace8materii/input8/practical36 și check/contracte/study/science/Android/snapshot/gărzi PASS. UI100/102 aceleași2eroriistorice. HTMLprod **6.944.852B**, raw/snapshot6.871.477B, Worker7.280.175B.
- Raport `EDUCATION_MOBILE_CONTAINMENT_2026-11-26.md`. Se pregătește APKcorectiv semnat de test din ramura curentă, aceeașicheie/snapshot, fărămerge/deploy. Joburilepreviewserializate, versionCodepeste stabil ȘI prereleaseurileeducaționale anterioare (utilizatorul are501878). **APKcorectiv livrat:** run45818418399 success, aplicațiecommit19aafa8, versionCode501879 (pesteanterior501878), prerelease `education-test-45818418399` NUlatest,77.610.304B, certificat/identitate/versiune/snapshotverificate înCI, debugskipped. Linkdirect https://github.com/kokocf-ui/myPocketAi/releases/download/education-test-45818418399/myPocketAI-signed-education-test.apk . DigestGitHub `sha256:d3fb36652847855d6fa9452f9a81d01f1e9133e631dd51bcf3373108a61a2565`. Așteaptăconfirmareutilizatorpe dispozitiv, nu pretinde testfizic. La viitorul release stabil trebuie de asemenea versionCode peste ultimul test instalat. TraducereaAPK/audiofizic/AI live rămândeschise; nu declara reparate de layout.



**ETAPA ACTUALĂ / CURSURI PRACTICE ȘI APK CERUT (2026-11-26):** utilizatorul consideră cursurile insuficient gândite și cere APK după îmbunătățire. Implementate **36 ateliere distincte / 6 cursuri** orientate pe livrabile: scenariu, structură, materiale, siguranță, greșeală, întrebare locală cu explicație, transfer și checklist. Caiete locale separate țară/curs/capitol, draft/autoevaluare distincte de citire și grilă; grila NU mai marchează completed. Șablon intact nu trece, editarea invalidează review; completitudine declarată, NU evaluare semantică/certificare. Șase parcursuri și proiecte finale editabile, portofoliu PDF numai lucrările proprii; proiectul cere6review-uri și se invalidează la revizia capitolelor. AI opțional separat, fără upload automat. Traducere comună numai instrucțiuni, nu ciorne. Ateliere de meserii numai simulări pe hârtie, fără execuții periculoase.
- **Decuplate materialele practice existente și noi:**6JSON-uri canonice `public/education/practical/course-v1/`271.439B, încărcare selectivă/cache/retry/protecție la navigare. Cele5exporturi de date vechi au paritate exactă prin adaptoare Node, fără copie în HTML/Worker. Hash-uri editoriale: `node tests_practical_workshops.mjs --refresh-hashes` (numaihash, nu generare). Rute/staging aditive. HTML producție **6.937.763B**, raw/snapshot6.864.388B; Worker7.272.957B; staging3.791asseturi/92.625.161B. Nu este măsurare de spațiu pe telefon.
- PASS check/practical/limbi/study/science/input, browser producție toate36ateliere, stări/ciorne/portofoliu/payloadPDF/traducere simulată/cache/race, browsere limbi/input/study. UI100/102 aceleași2erori istorice. Testul science-container-translation avea delimitatorul semnăturii vechi; actualizat numai delimitatorul, testul trece; NU dovadă de reparare APK. Raport `PRACTICAL_COURSES_REDESIGN_2026-11-26.md`.
- **Autorizare nouă explicită: APK după această etapă.** Se pregătește manual pe ramura activă prin `build-android-apk.yml`, job `signed-branch-preview`: assembleRelease cu cheia permanentă, certificat comparat cu release stabil, UI și toate pachetele în snapshot. Input nou `publish_signed_apk` implicitfalse → true numai pentru cererea utilizatorului; publică prerelease de test cu link direct `.apk`, NU latest/producție. Fără schimbare de ramură/merge/deploy. **APK livrat:** run45815458856 success, commitaplicație24c2db8; verificarea certificatului/identității/versiunii/snapshoturilor success, debugskipped. Prerelease `education-test-45815458856` (NUlatest), versionCode501878,77.608.928B. Linkdirect: https://github.com/kokocf-ui/myPocketAi/releases/download/education-test-45815458856/myPocketAI-signed-education-test.apk . DigestGitHub `sha256:32b879b1eb22cab1b5cc21e52e039d0cefd199856e01b7460050d125c3050026`. Fără instalare locală pe telefon; confirmăriCI/API, logul integral blocat de host sandbox. Traducerea APK și audio fizic rămân neverificate/deschise; nu promite rezolvare din simulări.



**ETAPA ACTUALĂ / LIMBI STRĂINE (2026-11-26):** utilizatorul cere dicționare, teme (conjugări etc.), transcriere, ascultare/audio și ghid de conversație. Implementată zonă nouă „Dicționar · conjugări · ghid · audio” din capitole și lecții, fără eliminarea cursului/AI/dictării existente. **14 limbi / 19 variante**, pachete canonice `public/education/languages/resources-v1/`100.524B, încărcate doar la deschidere. 212intrări,27teme,154rânduri de forme,49grupuri **însumate pe variante, nu distincte**;12intrări/pachet modern,8/clasic. Resurse introductive, NU dicționare exhaustive/cursuri A1–C2 certificate. Forme de „a fi” + modele regulate unde există; rusa/mandarina/japoneza tratate după sistemul propriu. LA/EL veche/Koine au lexic de lectură, nu ghid modern. IPA/Pinyin/Rōmaji/transliterare etichetate separat. Nu s-au copiat vechile carduri JS în pachetele noi.
- `foreign_language_resource_loader.mjs`, UI separat; validare schemă/identitate/variante/ID/referințe, format hash runtime/digest staging, cache distinct și retry/quota. Editorul modifică JSON apoi `scripts/check_foreign_language_resources.mjs --refresh-hashes` NUMAI hash, nu regenerează conținutul. Rute/staging aditive; noul payload absent HTML/Worker.
- Explicații RO; sensuri RO (EN pentru cuvintele românești). Buton explicit **Tradu/reîncearcă explicațiile** → `eduTranslateMaterial` comun, proiecție numai explicații/sensuri/note, NICIODATĂ forme/enunțuri/răspunsuri/transcrieri țintă. Original vizibil și păstrat la eșec; fără fișe traduse duplicate. Nu este reparare verificată a APK-ului.
- Ascultare TTS normal/lent, voce regională instalată selectată explicit; fallback avertizat, LA cu voceIT/ELveche cu voceELmodern numai aproximativ. Laborator cu text ascuns și verificare textuală, NU scor fonetic. Înregistrare/redare proprie prin MediaRecorder dacă suport/permisiune: max45sec/4MiB, doar memoria dialogului, fără upload, stop/delete/cleanup la secțiune/exemplu/închidere/pagehide, permisiune întârziată invalidată. Suport WebView fizic neverificat; nu pretinde universal.
- PASS `npm run check`, `test:foreign-resources`, noile teste browser mobile pe bundle pentru19variante/căutare/gramatică/răspuns/ghid/TTS/traducere simulată/MediaRecorder real cu microfonChromiumsimulat/refuz/curse/cleanup/cache/retry, regresii study/science/input și browserele lor. Toate102comenzi UI executate individual:100PASS, aceleași2restanțe istorice. Staging3.785asseturi/92.353.722B. HTML brut6.992.354B, **producție7.065.132B** (<8MB, marjă934.868B), Worker7.449.864B/7.275,26KiB. Raport `FOREIGN_LANGUAGES_RESOURCES_2026-11-26.md`. Fără AI/TTS live/APK fizic, PR/merge/deploy/APK nou; traducerea APK rămâne amânată. Asset-uri înaintea frontendului la publicarea viitoare autorizată; păstrează planul legacy din decuplare.


**CONTINUARE ACTUALĂ / DECUPLARE ÎN SIGURANȚĂ PENTRU SPAȚIU (2026-11-26):** utilizatorul recomandă să continuăm unde este sigur. Implementate încă **631 fișe originale** în 4 pachete canonice `public/education/study-v1/`: Matematică RO V–VIII182, completări RO Fizică107/Chimie14/Biologie134, Biologie liceală90, Fizică gimnazială originală engleză104. Banca EN este original independent declarat, nu o copie tradusă; nu o șterge prin deducție din limbă. Texte/ordine/ID/formule/proveniență păstrate exact; comparate toate exporturile de date din25module. Modulele-fragment sunt adaptoare după ID la același JSON, nu alte copii de lecții. Suplimentele brute Biology upper/Physics English extensions au fost retrase după absorbție integrală.
- `education_study_pack_loader.mjs`: identitate/schemă/limbă/ani/câmpuri/ID-uri validate, rețea→cache, quota fără pierderea conținutului online, retry; încărcare Math numaiRO și Științe numai materia selectată, atomic după toate dependențele și verificarea navigării. Lipsa noului pachet offline NU deschide cititor/an gol. Prima descărcare e necesară chiar dacă referințele vechi sunt cached. Cache-ul nu este stocare garantată.
- **Eliminate și datele tranzitive din Worker pentru aceste 8 pachete:** 4study noi +4shared-v2 anterioare. `education_study_node_source.mjs` citește fișiere numai în Node prin `process.getBuiltinModule`; fără import static JSON/`node:*`, structuri goale în Worker, hidratare reală în browser. Nu generaliza la tot Workerul. Constanta HTML nefolosită de numărare Chimie a fost scoasă; exportul Node rămâne56.
- HTML brut **6.969.173B**, producție **7.041.362B** (−449.984B producție față de540bd5b); marjă958.638B până la8.000.000. Worker **7.251,47KiB / gzip2.023,24KiB** (−aprox537,91KiB). Nu este măsurare de spațiu liber pe telefon/APK: conținutul separat/cache-ul consumă stocare, APK nou nu există. Staging3.766asset-uri/92.253.198B.
- Validat: `test:education-study`, `test:science-source`, input/tutor, regresii focalizate, paritate25exporturi, staging, dry-run/gărzi; noubrowser pe bundle (RO-only/lazy, cititoare V–VIII/Biologie, update fără frontend nou, cursă de navigare, offline lipsă/retry), browsere producție8materii/input, browsere Fizică/Chimie/Astronomie/Matematică. `test:ui`100/102 aceleași2restanțe istorice; vechiul test de predicat HTML RO rămâne restanță documentată, nu pretins trecut. Workflow nou `education-study-packs.yml` numai verificări/dry-run, NU deploy.
- Rămân MATH_DEPTH_STAGES, teoria comună, HG/Informatică, Fizică liceu RO/EN și alte bănci universitare. Auditul mai găsește59constante mari (unele UI/metadate); NU sunt59pachete didactice și nu indică duplicate semantice. **Decuplare generală nefinalizată.** Raport complet: `EDUCATION_SAFE_DECOUPLING_2026-11-26.md`. Rute aditive, publică asset-urile înaintea frontendului când va exista autorizare; păstrează planul legacy v1/v2 anterior. Fără deploy/APK/PR/merge în această etapă, fără AI live/APK fizic; traducerea APK rămâne amânată.

**CERERE ACTUALĂ / SURSA UNICĂ ȘI DECUPLARE (2026-11-26):** utilizatorul cere verificarea pachetelor rămase cuplate, decuplarea lor și eliminarea fișelor RO/EN traduse duplicate/triplicate; numai originalul, traducere exclusiv prin motorul comun. Increment implementat: `public/education/science/shared-v2/{physics,chemistry,biology,astronomy}.json`, schema v2, **33 fișe comune + 92 legi/referințe + 28 cursuri de bază Chimie universitară**, numai sursa română explicită. JSON-urile sunt sursa editorială; modulele vechi sunt adaptoare Node, nu bănci bilingve. Legile/cursurile sunt încărcate la alegerea materiei, nu mai sunt în HTML; cititorul și titlurile folosesc motorul comun inclusiv pentru EN. Traducerile UI și materialele naționale distincte rămân. Paritate exactă a celor 153 surse vs `d3fa0b8`. Vechiul modul de aprofundări și asset-urile bilingve shared/v1 retrase din repo; `build_science_shared_packs` validează JSON/recalculează numai hash, nu regenerează conținut JS.
- Cache/rute v2 separate, validare strictă fără câmpuri EN, rețea apoi cache; cache-ul bilingv v1 al materiei este șters numai după salvarea v2. Offline nu garantează traducere la prima vizită. **Nu publica staging-ul peste clienții vechi**: rutele v1 ar dispărea; pentru deploy ulterior păstrează artifacte/rute legacy separat până la retragerea clienților, apoi rollback și upgrade testate. Niciun deploy/APK/PR/merge în etapă.
- **Migrare generală NEFINALIZATĂ.** Rămân în HTML Matematică, teorie comună, planuri HG, Informatică, cazuri Fizică liceu RO/EN, bănci universitare și alte ghiduri bilingve. `scripts/audit_education_coupling.mjs` este inventar euristic reproductibil, NU listă de ștergere automată. 3.762 JSON-uri scanate fără obiecte cu ambele chei exacte ro/en după migrare; nu este dovada eliminării duplicatelor semantice sau din JS. Nu șterge surse originale englezești / țări distincte pe baza limbii.
- Verificat: `test:science-source`, input/tutor, progresie, universitar, pachete/legi europene, 49 trasee Chimie, Fizică VI–XII, Astronomie 12 ani, browser nou source-only pe bundle de producție (RO→EN cu motor simulat, eșec/original/retry și cache), ferestrele și uneltele la 8 materii, staging, dry-run și garda numelor. `test:ui` 100/102, aceleași două eșecuri istorice. Testul suplimentar `tests_science_ro_course_quality.mjs:75` are predicat HTML vechi absent și în baseline; nu declara trecut. HTML brut7.420.048 octeți, producție7.491.346 (<8.000.000). Raport complet și restanțe: `EDUCATION_SOURCE_PACKS_2026-11-26.md`. Fără AI live / Android fizic; problema traducerii APK rămâne amânată, nu declarată rezolvată.

**IMPLEMENTARE INTRARE EDUCAȚIE (2026-11-26, înlocuiește lipsurile din auditul de mai jos):** utilizatorul a autorizat implementarea simbolurilor/acoladelor și scrierii cu deget/stylus pentru toate materiile cu editor. `education_input_tools.mjs` montează unelte comune pe textarea editabile din Educație și dialogurile ei: simboluri, șabloane editabile (sisteme/funcții pe cazuri/fracții), inserare la selecție, previzualizare SVG cu acoladă ce crește la Enter. Textul rămâne simplu/editabil, NU editor WYSIWYG. Blocurile cu acolade nu mai sunt separate de `mathSplitExercises`; dispatcherul local admite numai motoarele de sisteme care parsează blocul întreg; graficul local refuză funcțiile pe cazuri, fără grafic parțial inventat.
- Tabla Pointer Events are pen/touch/mouse, undo/clear/download PNG, desen păstrat în memoria aceluiași câmp până la reîncărcare/schimbare lecție, nu ciornă persistentă a cernelii. Trimitere explicită către Cloudflare Workers AI, transcriere editabilă, confirmare obligatorie, inserare separată, nicio rezolvare automată. Schimbarea desenului/câmpului invalidează rezultatul; erorile păstrează desenul. Simbolurile și șabloanele nu cer AI.
- `education_ink_api.mjs`, `/api/education-ink`, proxy same-origin fără dublă inferență; PNG max1MB, corp max1,5MB citit limitat, consimțământ, fără stocare/log imagini. Un singur model moondream3.1, fără fallback plătit; consumă cota Workers AI. Flag `POCKET_EDUCATION_INK_ENABLED="true"` în `wrangler-backend.toml` pentru PUBLICAREA VIITOARE, nu activare live făcută acum; fără flag/AI răspunde503. Nu folosește codul pilotului foto și nu adaugă auth/rate-limiting distribuit față de API-ul public existent.
- Verificat: `npm run check`, `test:education-input`, 21 regresii focalizate, browser mobil real pe bundle (8 materii, Enter, pointer pen/touch, touchscreen emulat, ciornă, verificare/inserare, erori/răspuns întârziat, ecrane generale și Limbi străine), browserul vechi, dry-run frontend/backend + garda numelor. Testele AI sunt simulate, **nu inferență live sau stylus/APK fizic**. `test:ui`:100/102 după rerularea Limbi străine; aceleași două restanțe istorice de mai jos. Raport exact: `EDUCATION_INPUT_TOOLS_2026-11-26.md`. Fără PR/merge/deploy/APK. Traducerea APK rămâne amânată. Nu declara recunoașterea perfectă, cost garantat zero, WYSIWYG complet sau grafic nou pe cazuri.

**ULTIMA CERERE / AUDIT INTRARE MATEMATICĂ (2026-11-26):** utilizatorul a refuzat publicarea/APK și a cerut verificarea paletei de simboluri și a introducerii cu deget/stylus, inclusiv acolade la funcții. Audit efectuat, **nu implementare**: în ambele spații de Matematică (general și lecții naționale) lipsesc paleta matematică și tabla de scriere. În ecranele generale Fizică/Chimie, paleta funcționează (inserare √ verificată în Chromium mobil real). `mathSplitExercises` separă greșit în două sarcini funcția pe cazuri `f(x) = {\n x^2, dacă x < 0\n 2x+1, dacă x ≥ 0\n}`; graficul local nu o suportă. Nu confunda fotografia/ML Kit/pilotul opțional pentru text tipărit cu recunoașterea scrierii de mână, nici gesturile figurilor cu o tablă. Niciun stylus/APK fizic testat. Raport: `MATH_INPUT_AUDIT_2026-11-26.md`; reproducere: `scripts/audit_math_input_browser.mjs` pe bundle nou/curent. Rămân de implementat paleta+șabloanele, păstrarea sistemelor/funcțiilor ca un singur enunț și un flux complet scriere→transcriere verificată→rezolvare. Nu declara acestea gata pe baza testelor foto/voce existente. Fără PR/merge/deploy/APK în acest audit.

**CERERE NOUĂ ȘI STARE (2026-11-26, explicații pe exercițiul concret):** utilizatorul reclamă teorie generală multă și aplicare prea scurtă în „Rezolvă pas cu pas” și „Metoda de lucru”. Implementat contract comun `education_exercise_tutor.mjs`: operație/dovadă din enunț + de ce + rezultat intermediar, teorie introductivă minimă, verificare concretă. Integrat browser/backend pentru matematică, științe, informatică, literatură, istorie/geografie, admitere/examene. Eliminată interdicția aplicării numerice la metoda matematică și contextul cu teoria/exemplul altei probleme. Ferestrele naționale au solve/method fără încercare obligatorie; corectarea cere încercare. Metoda matematică locală din UI folosește rezolvarea deterministă concretă. Intrări educaționale max32.000 caractere, chat obișnuit tot4.000. Cel mult o extindere AI pentru răspunsuri foarte scurte/nestructurate; euristică, NU certificat de corectitudine, poate adăuga latență/consum. Motoarele locale specializate de Științe rămân existente, uneori compacte; nu pretinde rescriere universală. Raport: `EDUCATION_EXERCISE_TUTOR_2026-11-26.md`.
- Validat: contract/API cu AI simulat (12 trasee), 26 comenzi focalizate, browser mobil real pe bundle nou (8 materii, 3 acțiuni, ciorne, erori, universitar/examene), dry-run frontend/backend, garda numelor. HTML7.571.254 octeți UTF-8. Fără AI live sau APK instalat, PR/merge/deploy/APK.
- `test:ui`: 100/102 comenzi trecute; cele două eșecuri reproduse identic pe baseline `ee71518`: `tests_education_ui_locales.mjs` (traducere statică lipsă pentru noul test scris de examene), `tests_extra_tools_workspace.mjs` (așteaptă24 materii, catalogul are25). Nu ascunde aceste restanțe și nu declara suita integral verde. Depanarea traducerii APK rămâne amânată.

**CERERE ACTUALĂ ȘI CONTINUITATE (2026-11-26, revizie spații de lucru / științe / examene):** utilizatorul a cerut să continuăm după pachetele RO, înlocuind oprirea istorică de mai jos: restaurarea ferestrei de lucru dispărute, verificarea nivelului universitar la Științe și a Astronomiei, teste rezolvate de elev/student cu metodă și soluție pas cu pas la greșeli, unificarea Bac XII/XIII. Implementat pe ramura activă, **fără PR/merge/deploy/APK în această etapă**. Raport exact: `EDUCATION_REVIEW_2026-11-26.md`.
- Cauză: ecranele naționale noi montau doar butoanele de citire, nu editorul. `education_lesson_workspace.mjs` este comun celor 8 materii naționale (Matematică, Literatură, Istorie, Geografie, Informatică, Fizică, Chimie, Biologie): cerință separată, încercare, ciorne per context, corectare online cu reper și pași, referință locală fără verdict automat fals. Nu elimina cititorul separat.
- Științele universitare și Astronomia aveau deja cursuri în motorul anterior (test comun: 30 specializări / 189 capitole / 612 subteme). Sunt păstrate, **nu declarate acreditate sau complete pe programele facultăților**. `public/education/science/review/RO.json` este singura sursă pentru 28 aplicații originale noi: 24 universitare (2/materie/an I–III, cele 4 științe), plus 4 Astronomie IX–XII. UI `science_review_supplements.mjs`: secțiune suplimentară la lista capitolelor, încărcare separată, cache și fereastră de lucru. Suplimente orientative, nu pachete naționale anuale de 30–36 lecții; revizie independentă încă necesară.
- Examene: `exam_lesson_practice.mjs` reutilizează testele pachetelor existente pentru EN VIII/Bac/Licență (nu duplică textele); la științe universitare folosește suplimentul, nu pretinde testarea întregii facultăți. Filtrare pe capitole la matematică; la celelalte materii, alegere explicită a lecției. Asistentul dezvoltă automat metoda pentru grilele greșite fără a modifica scorul local. Grilele vechi sunt diagnostic de bază, nu simulări complete de Bac. Enunț separat obligatoriu pentru corectarea unei probleme proprii. Reparat `refreshRomanian` nedeclarat. O singură intrare Bac XII/XIII (seral), păstrând diferențele de profil/probă. Examene universitare I–III separate de admitere.
- Publicare conținut: `stage_education_pack_assets.mjs` și `education_pack_service.mjs` acceptă acum pachetele naționale pentru toate cele 8 discipline + suplimentul de Științe; **nu mai este valabil restul istoric „nu publică încă math/științe”**. Staging validat local, serviciul separat încă neactivat live.
- Verificări: `tests_education_review_2026.mjs`, suitele naționale/universitare/Astronomie/examene, dry-run Wrangler + garda de nume și `tests_education_workspace_browser.mjs` în Chromium real (390×844), inclusiv bundle de producție. AI este simulat controlat în testul browser; nu afirma evaluare live a calității răspunsurilor sau confirmare pe APK. Workflow: `education-workspace-review.yml`. Rămân revizia academică, universități naționale complete, simulări complete pe profile/probe și traducerea amânată.


**Prioritatea actualizată de utilizator:** în APK-ul signed de test, problema traducerii persistă (textul apare în română). Nu considera localizarea rezolvată pe baza testelor simulate sau a secțiunii istorice de mai jos. Utilizatorul dorește să amânăm depanarea traducerii până după Educație și să continuăm acum implementarea Literaturii. Lecțiile noi rămân în pachete, cu o singură sursă; nu pretinde finalizare sau revizuire unde lipsesc. Nu oferi APK debug; numai signed release, cu aceeași cheie și fără a cere dezinstalarea aplicației existente.

**AUSTRIA (AT), 4 dec. 2026 — țară-cu-țară la nivel de manual (cererea utilizatorului: toți anii unde materia există anual, toate materiile pe rând):** ani = Schulstufe 1–13 (VS 1–4, MS/AHS 1.–4. Klasse = 5–8, AHS-Oberstufe 9–12, BHS 13), denumiri reale în `education_worldwide_paths.mjs`. `EDUCATION_OFFICIAL_YEARS.AT` (Stundentafeln: Deutsch/Mathe 1–12, GPB 6–12, GWB 5–12, DGB 5–8 + Informatik 9, Physik 6–12, Chemie 8/11/12, Biologie 5–12, Astronomie —); `EDUCATION_TEACHING_YEARS.AT` = oficial ∩ scris (anul apare automat când pachetul există; Mathe AT rămâne pe pachetele vechi până la primul an scris). Gata: Deutsch VS 1–4 după Deutsch Sprachbuch 2/3/4 (öbv, SBNr 215757/220422/225270) și Deutsch 5–8 (1.–4. Klasse MS/AHS) după Vielfach Deutsch 1–4 (öbv, SBNr 210250/215254/220647/225347); Deutsch 9 (5. Klasse AHS-Oberstufe, stage `medium`, Lehrplan AHS-Oberstufe 2018) după sprachreif 1 (öbv, SBNr 205280); Deutsch 10 (6. Klasse) după sprachreif 2 (SBNr 210201; titlurile unităților sunt descriptive, epocile Mittelalter→Sturm und Drang în ordinea cărții); Deutsch 11 (7. Klasse) după prima jumătate din sprachreif 3/4 (SBNr 215558, capitolele până la Semestercheck 2: Lass die Gedanken frei! … Ist die Kunst frei?); Deutsch 12 (8. Klasse) după a doua jumătate din sprachreif 3/4 (Nie wieder Krieg!, Nicht nur Geld!, unitatea 3 cu titlu descriptiv „Sprache, Geschlecht und Stereotype” pentru S. 202–231, plus SRDP/mündliche Reifeprüfung) — 31 lecții; universitatea: uni-ba-1..3 după Universität Wien, BA Deutsche Philologie (UA 033 617, Curriculum 2011 i. d. F. 2023, modulele M-01…M-05 în ordinea Studienpfad; meta `uni_germ_meta` în at_meta.py, surse `at_literature_uni_N.py`; 31+32+30 lecții) — Deutsch AT complet; GPB AT complet: 6–8 după Zeitbilder 2–4, 9–12 după Zeitbilder 5–8 (meta `gpb_sek_meta`/`gpb_os_meta`, surse `at_history_6…12*.py`), uni-ba-1..3 după Universität Wien BA Geschichte (UA 033 603, Curriculum 2019, meta `uni_hist_meta`, surse `at_history_uni_N.py`; 26+25+25 lecții); urmează GWB 5–12, DGB/Informatik, Mathematik, Physik, Chemie, Biologie; utilizatorul (4 dec.): fără APK nou până nu sunt gata toți anii AT până la universitate; meta Sekundarstufe I în `au/at_meta.py` (`sek_deutsch_meta`). Audit și ordinea următoare: `EDUCATION_AT_AUDIT_2026-12-04.md`; test `tests_austria_education.mjs`.

**Regulă generală pentru toate materiile (decizia utilizatorului, nov. 2026):** regulile stabilite la Literatură se aplică la orice materie din Educație: programa oficială + manualele țării ca surse (fără teme inventate, fără text copiat din manuale), limba națională de școlarizare ca sursă unică, toate limbile oficiale la țările multilingve, densitate după manual (~30–36 lecții pe an, grupate pe unitățile manualului/programei), rol de „dascăl înțelegător” (explicație pas cu pas + greșeala frecventă la fiecare lecție, răspunsuri la test). Ordinea (confirmată prin ask_user): întâi se termină Literatura pentru **toți anii** (primar → liceu) și toate țările, pe lățime (anul 1 peste tot, apoi anul 2 etc.), apoi Istorie → Geografie → Informatică.

**Literatură, pachete naționale (nov. 2026):** limba națională de școlarizare, pe lățime (primar pentru toate țările întâi), toate limbile oficiale la țările multilingve; doar commit + push pe ramura activă, fără PR/merge/APK până la alt semnal. Vaticanul (VA) a fost eliminat din Educație la cererea utilizatorului (49 de jurisdicții selectabile); regula veche „VA păstrează external-curriculum” privește doar datele rămase în cod. AT/HR/MD/PL/RS/TR: lecțiile urmează programa oficială + manualele (fără teme inventate); anii cu pachet național sunt în `LIT_NATIONAL_PACK_YEARS` (ascund cele 16 rânduri generice). Densitate: fiecare an urmează unitățile manualului (~30–36 lecții, format `units` + `l01..lNN`); întâi se extind țările deja făcute. Rol de „dascăl înțelegător”: fără text copiat din manuale, dar materia acoperită integral; fiecare lecție `units` are pași simpli + greșeala frecventă (`steps`) și răspunsuri la test (`answers`), `labels` cu 9 elemente — obligatoriu pentru orice pachet nou. Stare (nov. 2026): toate cele 28 de pachete de anul 1 existente sunt în secvența manualului cu strat de dascăl (954 de lecții); urmează anul 1 pentru țările fără pachet, apoi anul 2. Starea și limbile decise: secțiunea „Literatură: pachete naționale pe an” din `PRIORITATE_EDUCATIE_DECOUPLARE.md`. RO clasa I: pachet `RO/ro-1.json` (36 de lecții, strat de dascăl), făcut la cererea utilizatorului („Dacă nici România nu respectă programa armonizată cu materia, facem și la ea modificări”); clasele 2–12 RO urmează aceeași regulă mai târziu. Nu adăuga RO în `LIT_NATIONAL_PACK_YEARS`: pachetul preia planul în `litProgram` când e încărcat, iar rândurile vechi rămân rezervă offline (testul android_corrections cere 9 lecții offline la clasa 1). Anul 1, țări noi (nov. 2026): SM, AD, MC (CP), LU (E1), GB-WLS en, MT en, GB-SCT P1/GB-NIR Y1/IE JI (pachet englez de prim an școlar), XK sr, BA hr/bs/sr, ME cnr/sr, RU, BY ru. Derivatele se fac din JSON-ul construit (script `derive_json.py` în /tmp, nepersistent) cu înlocuiri verificate prin assert; listele rămase sunt în PRIORITATE. Tot la anul 1 (nov. 2026) au fost scrise original CZ cs, SK sk, SI sl, UA uk, BG bg, MK mk, AL sq, GR el, NL nl G1 (grădiniță, fără citire formală) BY be, EE et, LV lv, LT lt, GB-WLS cy (Y1), MT mt și IE ga (JI); XK sq și MK sq sunt derivate din AL, iar CY el din GR (doar sursă, etichetă, orașe/râuri). Total 65 de pachete / 2070 de lecții: anul 1 este acoperit în toate țările și limbile oficiale din scop (FR CP și HU rămân pachete vechi, nereconstruite). Pachetele et, lv, lt, cy, mt și ga sunt scrise de agent fără verificare nativă și trebuie revizuite de un vorbitor nativ. Următorul pas: anul 2, breadth-first.

**ORDINE NOUĂ (decizia utilizatorului, 25 nov. 2026, înlocuiește breadth-first):** „mergem cu o țară odată, de la 1 la universitate”. Pentru fiecare țară se fac TOATE cele 4 materii rămase (Literatură, Istorie, Geografie, Informatică), de la clasa 1 la universitate; la Literatură, universitatea = Facultatea de Litere/Filologie, Licență anii I–III (cursurile principale: teorie literară, istoria literaturii naționale și universale, pe planurile universităților mari din țară; fără Master). Prima țară: **România**; apoi țările după mărime (DE, FR, IT, ES, PL, …). Stare RO Literatură: clasa 1 (`RO/ro-1.json`, 36), clasa 2 (`RO/ro-2.json`, 34, CLR OMEN 3418/2013), clasa 3 (`RO/ro-3.json`, 33), clasa 4 (`RO/ro-4.json`, 33; LLR OMEN 5003/2014) — ciclul primar complet —, clasa 5 (`RO/ro-5.json`, 32), clasa 6 (`RO/ro-6.json`, 32), clasa 7 (`RO/ro-7.json`, 32) și clasa 8 (`RO/ro-8.json`, 32; stage lower, OMEN 3393/2017) — gimnaziul complet —, clasa 9 (`RO/ro-9.json`, 37; stage medium, NOUA programă MEC 2026, MO 141 bis/2026, în vigoare din 2026–2027, 5 module + limbă) și clasa 10 (`RO/ro-10.json`, 33; programa OMECI 5099/2009, în vigoare până la noua programă din 2027–2028), clasa 11 (`RO/ro-11.json`, 35; OMEdC 3252/2006), clasa 12 (`RO/ro-12.json`, 33; OMEdC 5959/2006) gata — liceul complet; Licență anul I (`RO/ro-uni-ba-1.json`, 32; stage advanced, id `uni-ba-1`; sinteză comună ARACIS + planurile UB/UBB/UAIC, doar Română A — ales de utilizator) gata; Licență anul II (`RO/ro-uni-ba-2.json`, 30: morfologie, istoria limbii și filologie, literatura secolului XIX, literatura universală Ev Mediu–romantism, comparatistică și teorii ale textului) gata; Licență anul III (`RO/ro-uni-ba-3.json`, 31: interbelic, postbelic și contemporan, literatura universală modernă, sintaxă, pragmatică și stilistică, critică literară, metodologia licenței) gata — Literatura RO completă 1–Licență III; urmează Istorie, Geografie, Informatică RO. Testul `tests_literature_national_packs.mjs` caută acum intrarea din catalog după țară+etapă+clasă (o țară are mai mulți ani).

**ISTORIE RO (2026-11, decizii utilizator):** același motor ca Literatura (țară → clasă → unități → lecții cu teorie, pas cu pas, exemple, exerciții, test cu răspunsuri); începe din clasa a IV-a (în RO nu există Istorie în clasele 1–3); universitate = Licență I–III Facultatea de Istorie, sinteză comună ARACIS verificată pe planurile UB/UBB/UAIC. Pachete: `public/education/history/authored/<CC>/<lang>-<an>.json` + `catalog.json` (schema `mypocket-literature-authored/v2`), verificate/scrise cu `node scripts/build_literature_national_packs.mjs --subject=history [--write]`; încărcare cu `literatureLoadAuthoredCatalog/literatureLoadNationalYear({subject:'history'})`; UI în `education_national_subject_packs.mjs` (hgWithNationalYear la alegerea clasei, hgRenderNationalChapters/hgRenderNationalLesson, cititorul comun `litShowMaterialReader`); fără pachet rămân capitolele existente. Test: `tests_history_national_packs.mjs`. Stare: clasele IV–XII gata (9 pachete / 273 lecții): IV OMEN 5003/2014 (33); V–VIII OMEN 3393/2017 (35, 28, 27, 40); IX noua programă OMEC 6930/2025 (27); X OMEC 4598/2004 (30); XI OMECI 5099/2009 (26, cu temele (*) pentru 2 ore); XII OMECI 5099/2009 — istoria românilor, temele programei de bacalaureat (27). Programele noi X–XII (OMEC 4106/2026) se aplică din 2027–2028 pentru X, deci pachetele X–XII trebuie revăzute atunci. Licență I–III (`RO/ro-uni-ba-1..3.json`, câte 26 lecții, 6 unități; sinteză ARACIS verificată pe planurile UB/UBB/UAIC: I – introducere și științe auxiliare, preistorie, antichitate, Ev Mediu occidental și Bizanț, spațiul românesc sec. XIV–XVIII, istoriografie; II – modernă universală, relații internaționale XVIII–XIX, modernă a României, Transilvania și Sud-Estul european; III – contemporană universală și a României, integrare europeană, ONU, teoria istoriei, istoriografie română, metodologie, istorie publică). Selectorul universitar RO (`hgYearGroups` în `index.js`) arată Licență I–III (`uni-ba-N`); la celelalte țări rămâne o singură intrare. **Istoria RO completă: 12 pachete / 351 lecții (IV → Licență III).** Urmează Geografie și Informatică RO; după Informatică ne oprim din Educație și se livrează APK semnat.

**GEOGRAFIE RO (2026-11):** același motor (`public/education/geography/authored/`, `--subject=geography`, test `tests_geography_national_packs.mjs`, inclus în workflow-ul `literature-50-grade-depth.yml`); începe din clasa a IV-a. Stare: clasa a IV-a (`RO/ro-4.json`, 32 lecții, cele 4 unități sugerate de programa OMEN 5003/2014 Anexa 2) V–VIII după programa OMEN 3393/2017 (V 30, VI 30, VII 31, VIII 30), IX după OMEC 6930/2025 (30), X după OMECT 4598/2004 – geografie umană (29), XI după OMEdC 3252/2006 – probleme fundamentale ale lumii contemporane (30), XII după OMEdC 5959/2006 – Europa, România, UE (30) și Licență I–III (30, 29, 30; sinteză ARACIS verificată pe planurile UB/UBB/UAIC, `ro-uni-ba-1..3.json`). **Geografia RO completă: 12 pachete / 361 lecții.** Programele noi 2025 pentru X–XII se aplică ulterior (de reautorizat când intră în vigoare). Informatica RO a urmat (vezi mai jos).

**INFORMATICĂ RO (2026-11):** același motor (`public/education/computing/authored/`, `--subject=computing`, test `tests_computing_national_packs.mjs`, în workflow-ul `literature-50-grade-depth.yml`); UI: `computing_national_packs.mjs` (injectat în `index.js` înainte de `COMPUTING_UI_SCRIPT`), alegerea clasei din `computing_ui.mjs` trece prin `computingWithNational`; fără pachet rămân ramurile/capitolele vechi. Începe din clasa a V-a (decizia utilizatorului). Pachete: V–VIII OMEN 3393/2017 (`ro-5..8`, 28/28/28/24); IX–XII matematică-informatică intensiv informatică (`ro-9..12`, 35/28/32/28; IX OMEC 3716/2026 Anexa 49, X–XII OMECI 5099/2009 Anexa 5); TIC pentru celelalte profiluri, pachet separat (`ro-tic-9..12`, 26/24/24/24; variantele de specializare de la XI–XII sunt unități etichetate „Filologie · …”, „Științele naturii · …”); la IX–XII apare ecranul de alegere a traseului. Licență I–III Informatică (`ro-uni-ba-1..3`, 30/30/29; sinteză ARACIS verificată pe planurile UB FMI, UBB Informatică română, UAIC Informatică; opționalele nu sunt acoperite); la Avansat apare „Alege anul de studiu”. **Informatica RO completă: 15 pachete / 418 lecții** (statut `partial-original-material-independent-review-pending`). Mesaje de commit cu numere greșite: `5ddde426` (scrie 35, real 32), `c56ed460` (scrie 25, real 24). **Educația se oprește aici (decizia utilizatorului):** urmează PR → main → release semnat cu link direct `.apk`; DE și celelalte țări rămân amânate până la un nou semnal.
**MATEMATICĂ + ȘTIINȚE RO (2026-11-26):** același motor de pachete autorizate (`--subject=math|physics|chemistry|biology`), lecții originale în format de dascăl (pași, ultimul „Greșeala frecventă”, test cu răspunsuri, fără secțiune pentru părinți), 30–36 lecții/an impuse de teste. **Matematică** (`public/education/math/authored/RO/`, UI `math_national_packs.mjs`, test `tests_math_national_packs.mjs`): I–IV OMEN 3418/2013 + 5003/2014, V–VIII OMEN 3393/2017 (rescriere completă; vechile `math_ro5_*`/`math_ro678_*` rămân doar fallback), IX–XII doar mate-info M1 (IX OMEC 2025, aplicabilă din 2026–2027; X 4598/2004, XI 3252/2006, XII 5959/2006), Licență I–III Matematică (sinteză ARACIS) — 15 pachete / 479 lecții. **Științe** (UI `science_national_packs.mjs`, test `tests_science_national_packs.mjs`): Științe ale naturii III–IV în Biologie → Primar (Biologie Primar 1–2 ascunsă pentru RO), un singur traseu profil real la IX–XII: Fizică IX–XII (124 lecții), Chimie IX–XII (125), Biologie IX (OMEC 6930/2025), X plante și animale (4598/2004), XI anatomia și fiziologia omului (3252/2006), XII genetică și ecologie umană (5959/2006) — biologie 6 pachete / 187 lecții. Generic rămân capitolele vechi pentru alte țări. Noile programe X–XII de Biologie (OMEC 4106/2026, anexele 75–76) nu sunt încă aplicate, deoarece intră în vigoare ulterior. Statut `partial-original-material-independent-review-pending`; nu se declară verificare capitol-cu-capitol pe manuale. Rămase: `scripts/stage_education_pack_assets.mjs` nu publică încă pachetele math/fizică/chimie/biologie în serviciul separat; DE și celelalte țări urmează după semnalul utilizatorului.

**CITITOR PACHETE NAȚIONALE (2026-11-25):** cauza reală a „Materialul nu a putut fi pregătit” / a textului AI la Literatură: wrangler (esbuild) redenumește la bundling declarațiile de modul folosite și ca globale în browser (`literatureNationalYearMaterial`→`…2`, `renderStudyBlocks`→`…2`, `eduNationalShowMaterial`→`…2`); funcțiile serializate cu `.toString()` nu mai definesc numele apelat. Testele locale (Node, fără bundling) treceau. Regula: o funcție serializată apelată din alt script se emite ca `var nume=`+fn.toString() (ca `literatureLoadNationalYear`). Gardă: `scripts/check_bundled_browser_names.mjs` rulează în `deploy-cloudflare.yml` pe `wrangler deploy --dry-run` înainte de deploy. Local: `wrangler deploy --config wrangler-frontend.toml --dry-run --outdir /tmp/x && node scripts/check_bundled_browser_names.mjs /tmp/x/index.js`. Cititor: `education_national_reader.mjs` (dialog paginat Educație → overlay → în pagină). Frontendul vine live din Cloudflare: nu e nevoie de APK nou. **Confirmat de utilizator pe telefon (2026-11-25): Istorie/Geografie/Informatică/Literatură funcționează.**

**Divertisment (Mai multe instrumente → Divertisment, nov. 2026):** a dispărut pe telefon pentru că un APK signed de previzualizare de ramură a fost construit din `arena/256bd60a` (ramură fără fișierele Divertisment) și a înghețat un snapshot fără modul. Codul (`extra_tools_six_nav.mjs` grupul `fun`, `extra_fun_ui.mjs`, `extra_fun_core.mjs`, `extra_fun_generator.mjs`) există pe `main` din `a45f2bfe` și pe ramura de integrare. Garda `tests_divertisment_frontend_presence.mjs` verifică HTML-ul servit (același pe care îl împachetează previzualizările) și rulează în build-android-apk (signed-branch-preview), signed release, deploy Cloudflare și Tools menu regression. Nu construi previzualizări din ramuri fără Divertisment; categoria este a 4-a carte (sub pliu, se derulează), nu reveni la grila pe 2 coloane. Restaurat în producție prin PR #552 (merge `ab3946b8`): deploy Cloudflare OK, APK signed **v1.0.1867** (versionCode 501867, peste previzualizarea 501865), link: https://github.com/kokocf-ui/myPocketAi/releases/download/v1.0.1867/myPocketAI-signed-release.apk. Check-ul `four-subject-course` (traducere DE în scienceJourney) rămâne roșu, preexistent, amânat odată cu traducerea.

**CADRU FIX AL APLICAȚIEI (decizia utilizatorului, 1 dec. 2026):** antetul (`.app-header`) și bara de navigare de jos (`.bottom-nav`) rămân fixe; orice ecran lucrează doar în spațiul dintre ele. Implementare: ultimul bloc CSS din `htmlDocument()` (`/* Fixed app frame (2026-12-01) */`, chiar înainte de `</body>`): `main.page` este singurul scroller, se termină la marginea de sus a barei (`margin-bottom:var(--pocket-dock-space)`, măsurat la rulare de scriptul de lângă, cu ResizeObserver/resize/visualViewport), iar `.view.active` are `min-height:100%`. Asistent: cardul „Conversație” umple tot cadrul (doar mesajele derulează); „＋ Conversație nouă” e în stânga, iar butonul Acasă (`[data-back]`) e în dreapta, compact, afișat ca „✕” prin `::before` (textul localizat rămâne în DOM pentru accesibilitate, deoarece traducerile rescriu `textContent`). Conversații: lista istoricului umple cadrul. Nu reintroduce înălțimi fixe (`calc(100dvh - …)`, `clamp(…)`) pentru aceste ecrane și nici `padding-bottom:110px` pe `main.page`. Test: `tests_app_frame_layout.mjs` (în `test:ui`). Ecranele din modul (`#view-module`) moștenesc cadrul; potrivirea cardurilor lor la înălțimea cadrului se face pe pași următori, la cererea utilizatorului.

**NAVIGARE ✕ / ‹ ÎN HOTELURI ȘI HĂRȚI (decizia utilizatorului, 1 dec. 2026):** în modulele `travel` și `maps`, fostul „Acasă” este un ✕ în dreapta (iese la interfața principală), iar orice „Înapoi / Revenire / Anterior” este o săgeată minimalistă „‹” în stânga (clasa `pocket-step-back`), care revine exact un ecran (hartă → alege traseul → „Cum dorești să ajungi?” → detalii → rezultate → pagina modulului). Butoanele transformate păstrează înălțimea originală (50px). „Detalii locație” nu are Înapoi sus, doar „Înapoi la rezultate” jos. `returnToNavigationSource()` primește opțional `{toModeChoice:true}` prin `arguments[0]` (semnătura fără parametri e verificată de teste). Regulile CSS folosesc `:not(#pocket-frame-a):not(#pocket-frame-b)` ca să bată `navigation_return_accent.mjs`. Test: `tests_maps_travel_step_back.mjs`.

**NAVIGARE ✕ / ‹ ÎN EDUCAȚIE (decizia utilizatorului, 1 dec. 2026):** aceeași regulă în „Învățare și educație”, în toate ecranele și ferestrele (toate cele 8 materii). Implementare separată, fără a rescrie codul materiilor: `education_step_nav_ui.mjs` (`EDUCATION_STEP_NAV_STYLE` la finalul CSS-ului, `EDUCATION_STEP_NAV_SCRIPT` după scriptul cadrului). Scriptul pune `pocket-edu-nav` pe `#view-module` când e activ `learning-active`/`learning-choose`; antetul devine `[‹][titlu][✕]` (înălțime `clamp(50px,7dvh,60px)`, cea a perechii vechi Acasă/Înapoi); conținutul derulează doar în cadru. „← Acasă” = `pocket-edu-close` (✕ dreapta); butonul Înapoi extras de `navigation_return_accent.mjs` (`pocket-inline-back`) primește `pocket-step-back pocket-edu-back`; un Înapoi rămas sus în conținut e mutat în antet (același nod/handler, cu un `span.pocket-edu-back-slot` ca să dispară odată cu ecranul). „Revenire” de navigare (`#returnToSearchSource`) e ascuns în Educație. Ferestrele (`dialog[open]` și ferestrele proprii `[role=dialog][aria-modal=true]`, ex. Dicționar/Gramatică rapidă la Literatură) stau între antet și bară; Înapoi/Revenire din antetul ferestrei — și „Închide” în ferestrele de conținut educațional — devin ‹ în stânga cu înălțimea originală (`--pocket-orig-h`). Paginarea „← Anterior · Pagina x/y · Următor →” NU se schimbă (navigare între pagini, nu între ecrane). Textele butoanelor rămân în DOM (traduceri, accesibilitate). „Fereastra de lucru” își calculează inline înălțimea (`education_lesson_workspace.mjs`): fără tastatură folosește cadrul, cu tastatura deschisă tot ecranul vizibil. Test: `tests_education_step_back.mjs`.

**NAVIGARE ✕ / ‹ ÎN ORGANIZARE PERSONALĂ (decizia utilizatorului, 1 dec. 2026):** aceeași regulă în toate cele 8 module și secțiunile lor. Implementare separată: `organize_step_nav_ui.mjs` (`ORGANIZE_STEP_NAV_STYLE` după stilul Educației, `ORGANIZE_STEP_NAV_SCRIPT` după scriptul Educației). Clasa `pocket-org-nav` pe `#view-module` la `organize-active`/`organize-choose`; antet `[‹][titlu ⓘ][✕]`, pagina de start doar ✕. Înapoi-ul modulului (toolbar-ele `.tasks-toolbar`, `.organize-voice-controls`, `.shop-navigation` sau `pocket-inline-back` la Agenda) devine ‹ cu handlerul original (secțiune → modul → Organizare). **Dictarea = buton rotund 🎙️ ca în Asistent** (44×44, stil `.round-control`), centrat **sub ✕**, cu starea vocală live în stânga pe același rând (`.pocket-org-voice`); rămân `aria-pressed`/`is-listening`/„■”. Noduri mutate cu `span.pocket-org-slot`, nu clonate. Nu reintroduce rândurile duble Înapoi+Dictare, plăcile Sarcini întinse sau câmpul „Sumă” de 150px. Codul de stare caută microfonul la nivel de document (`.tasks-dictation`, `.agenda-microphone`, `.shop-voice-button`). „← Rezumat financiar” de jos din Buget rămâne. Test: `tests_organize_step_back.mjs`.

**MAI MULTE INSTRUMENTE: ✕ / ‹ ȘI CADRE (decizia utilizatorului, 1 dec. 2026):** fără ⓘ (ghidul vocal aparține doar Organizării; `openModule()` curăță `.pocket-voice-info` rămas). `tools_step_nav_ui.mjs`: antet `[‹][titlu 💾 🖨][✕]`, pagina de start doar ✕ (marcaj `extra-tools-v2-main`), ‹ = `.extra-work-nav-back`/`.pocket-docs-back` cu handlerul original. Toate componentele pe un singur ecran de telefon: carduri 2 pe rând, ecranele de lucru = un cadru de la antet la bară cu derulare internă, câmpul principal de text se adaptează; ferestrele Divertisment (bancuri, Sudoku, Integrame) între antet și bară, închiderea lor = ‹ în stânga. Nu se aplică ecranelor de chat (`extra-tools-chat`). Test: `tests_tools_step_back.mjs`.

**PAGINILE BAREI DE JOS: ACASĂ, ISTORIC CONVERSAȚII, COMUNICARE, SETĂRI (decizia utilizatorului, 1 dec. 2026):** `bottom_nav_step_ui.mjs` (CSS și script după cele din Mai multe instrumente). Fostul „← Acasă” = ✕ în dreapta rândului de titlu (Setări: `[Setări Cont ✕]`, Comunicare: `[Comunicare ⚙ ✕]`), „← Înapoi” = ‹ în stânga (Cont, Conectare parteneri, Liste partajate, conversația privată), înălțimea originală, handlerele originale. Cont: se schimbă DOAR culoarea „Salvează modificările” (albastrul aplicației, nu roșu). Comunicare: fără texte explicative (`#commLead`, `#commPrivacyNote`, confirmările pozitive `#commInlineFeedback[data-good=true]`; erorile rămân), panoul = un cadru până la bară. „Conversații” → titlul paginii „Istoric conversații” (`historyTitle`; eticheta din bară rămâne „Conversații”), fără subtitlu, rânduri titlu/dată + „Deschide” compact, „Șterge istoricul” pe toată lățimea jos. Acasă: cele 6 carduri în 3 rânduri egale × 2 pe toată zona de lucru. Test: `tests_bottom_nav_step.mjs`.

1. **Utilizatorul lucrează exclusiv de pe telefonul mobil:**
   - Execută direct toate verificările (`npm run check`, testele `tests_*.mjs`, `node scripts/build_curriculum_packs.mjs --verify`), commit-urile, `git push` pe ramura activă a sesiunii, deschiderea și merge-ul Pull Request-ului în `main`, precum și verificarea rulărilor GitHub Actions.
   - Când se generează un **APK Signed Release** (`.github/workflows/build-android-signed-release.yml` pe `main`), oferă linkul direct `.apk` din **GitHub Releases** (`myPocketAI-signed-release.apk`) astfel încât utilizatorul să îl poată descărca cu o singură atingere pe telefon (fără dezarhivare `.zip`).
2. **Evidență permanentă pe GitHub (`kokocf-ui/myPocketAi`):**
   - Fă commit + `git push origin <ramura-activă>` după fiecare sub-etapă importantă ca nimic să nu se piardă dacă sesiunea se întrerupe.
3. **Constrângeri tehnice critice:**
   - **Plafon HTML offline `< 8.000.000 bytes` (`tests_education_hg_theory_coverage.mjs`):** tot conținutul curricular nou se stochează în **pachete statice decuplate** în `./public/packs/p-<sha256_24>.json` (servite prin `/api/curriculum-pack` din Cloudflare Workers Static Assets, cu `0 KB` adăugați în Worker JS / HTML).
   - **Onestitate curriculară și drepturi de autor (`EDUCATION_COMPLETION_POLICY.md`):**
     - `0` text/exerciții copiate din manuale comerciale protejate; în `textbooks[]` și `manualExample` se stochează exclusiv metadate bibliografice și ordine/registre oficiale.
     - Nu marca un an drept certificat integral (`fullyApproved`) fără verificare capitol-cu-capitol pe programa și manualele oficiale ale anului respectiv.
     - Cetatea Vaticanului (`VA`) păstrează `external-curriculum` pentru stagiile preuniversitare (fără inventarea unei programe școlare K–12 vaticane).

---

## 2. Ce este DEJA FINALIZAT și LIVE pe `main` (nu reface de la zero!)

### A. Matematică (`Educație`) — 50 / 50 jurisdicții europene în pachete decuplate (24 nov 2026, PR #542, Release `v1.0.1820`)
- **Acoperire:** **50 / 50 jurisdicții** din `EDUCATION_EUROPE_COUNTRIES` (`799` pachete decuplate în `./public/packs/`, `21.176,0 KB`, versiune `13n6kwc`):
  - **Batch 1 (`RO`):** Clasele I–XII (`1..12` + `9-SCI`) + Universitate Licență 1–3 (`math_romania_full_2026.mjs`, `math_ro5_*`, `math_ro678_*`, `math_ro9_science_2026.mjs`).
  - **Trasee dedicate / Batch 2–4 (`18` țări):** `HU, ES, IT, PT, PL, MD, GB-ENG, FR, DE, AT, CH, BE, NL, LU, IE, GB-SCT, GB-WLS, GB-NIR`.
  - **Batch 5 (`8` țări — Nordic & Baltic):** `DK, FI, IS, NO, SE, EE, LV, LT` (`math_batch5_nordic_baltic_2026.mjs` — `1.899` lecții).
  - **Batch 6 (`8` țări — Central & Med):** `CZ, SK, SI, HR, BG, GR, CY, MT` (`math_batch6_central_med_2026.mjs` — `1.901` lecții).
  - **Batch 7 (`8` țări — SE & Est):** `BA, ME, MK, RS, AL, XK, UA, BY` (`math_batch7_southeast_east_2026.mjs` — `1.888` lecții; include nota de pilot 2026/27 pentru clasa a 12-a din Ucraina).
  - **Batch 8 (`7` țări — Turcia, Rusia & Microstate):** `TR, RU, AD, LI, MC, SM, VA` (`math_batch8_microstates_eurasia_2026.mjs` — `1.423` lecții; include tranziția pe cohorte TYMM în Turcia și `VA` universitar `univ-1..univ-4`).
- **Corelare pe manuale / registre oficiale (`602 / 602` pachete școlare + `197 / 197` pachete universitare):**
  - `math_ro_textbook_correlation_2026.mjs` (manuale aprobate reale RO I–XII) + `math_textbook_correlation_all_2026.mjs` (celelalte 48 jurisdicții preuniversitare).
  - Documentat complet în `MATH_50_COUNTRIES_COMPLETION_BOARD_2026.md` și `MATH_TEXTBOOK_CURRICULUM_AUDIT_2026-11-24.md`.
- **Ultimul APK Signed Release verificat:** actualizat la fiecare merge pe `main` (vezi `gh release list --limit 1`).

### B. Localizare completă în toate cele 44 de limbi (`POCKET_LANGUAGES`) — UI, Cont, Voce, Educație & Backend AI (24 nov 2026)
- **Toate cele 44 de limbi din `language_first_install.mjs`** (`ro..rm`, inclusiv `hy`, `ka`, `az` în `#languageSelect` și în căutarea de limbă):
  - **Interfață statică & Cont (`european_app_locales.mjs`, `account_settings_ui.mjs`, `index.js`):** toate cele 34 limbi europene suplimentare + top-10 au carduri, titluri, etichete Setări/Versiune/Confidențialitate, fereastra `Cont` (`POCKET_ACCOUNT_TUPLES` × 44 limbi) și locale BCP-47 pentru dictare/sinteză vocală (`POCKET_BCP47_LOCALES` + `pocketSpeechLocale`).
  - **Educație static + cititor paginat + toate disciplinele (`education_country_ui.mjs`, `math_reader_locale_ui.mjs`, `index.js`):** pâlnie unificată `eduUiLabel` / `learningLabel` pe 44 limbi, pre-traducere pe loturi în `educationOpenPagedLesson` (`data-edu-translated`, TTS pe pagina tradusă și export PDF tradus), localizare la cerere fără pierderi (`node.__pocketOrigText`) pentru `#educationPagedLessonDialog` și `#moduleContent` pe toate materiile și verificare răspunsuri în Științe (`scienceAttachLessonReview`).
  - **Backend AI (`backend.js`):** `POCKET_LANGUAGE_NAMES` (44 limbi), rută dedicată `education_translate` (până la `24.000` caractere, `llama-3.3-70b-instruct-fp8-fast` cu fallback, fără trunchiere la `4.000` caractere) și suport pe toate cele 44 de limbi în toate cele 8 rute (`assistant`, `learning`, `education_study`, creativ, știri).
  - **Buget HTML Worker:** `7.915.857` caractere (`> 84 KB` sub plafonul de `8.000.000`), verificat automat prin `tests_44_language_localization_2026.mjs`.

### C. Pachete naționale non-literatură (Literature engine) — 7 materii, 7 țări (3 dec. 2026, ramura `arena/436a0587-mypocketai`)
- **Motor comun:** schema `mypocket-literature-authored/v2`, loader `literatureLoadAuthoredCatalog({subject})` / `literatureLoadNationalYear`, renderer `education_national_subject_packs.mjs`, cititor comun `eduNationalShowMaterial`. Pachetele naționale non-literatură (Matematică, Istorie, Geografie, Informatică, Fizică, Chimie, Biologie) urmează acelasi motor ca Literatura, dar cu **24 de lecții per pack** (3 unități × 8 lecții), în limba națională de școlarizare, fără text copiat din manuale. Wiring: `node scripts/build_literature_national_packs.mjs --subject=<subject> --country=<CC> --write` (verifică titluri unice, titluri ≥4 caractere, lint CLEAN); sursele se acordă în `scripts/national_pack_authoring/au/{cc}_{subject}_*.py`.
- **Subiectele și țările completate (commit + push pe ramura activă, fără merge/APK până la alt semnal):**
  - **IT** (8 materii): Matematică, Istorie, Geografie, Informatică, Fizică, Chimie, Biologie + Literatură — commits `d3a0d7f`…`3dc1910`. Gradii: P1–P5, M1–M3, S1–S5, uni-ba-1..3 (Sapienza lauree triennali).
  - **ES** (7 materii): Math, History, Geography, Computing, Physics, Chemistry, Biology — commit `bab574c` (113 packs, 2712 lecții). Gradii: P1–P6, ESO1–ESO4, B1–B2, uni-ba-1..3. **Literatura ES NU este în acest model** (folosește `expandLiteratureEuropeanGrades` multilingv).
  - **PL** (7 materii): Math, History, Geography, Computing, Physics, Chemistry, Biology — commit `9f0d561` (105 packs, 2520 lecții). Gradii: I–IV, V–VIII, L1–L4, uni-ba-1..3 (Licencjat). **Literatura PL NU este în acest model** (pl-i/pl-viii/pl-l4 existente).
  - **MD** (7 materii): Matematică, Istorie, Geografie, Informatică, Fizică, Chimie, Biologie — commit `6a9a5bf` (105 packs, 2520 lecții), limba română. Gradii: primar 1–4, gimnaziu 5–9, liceu 10–12, Licență uni-ba-1..3. **Literatura MD NU este în acest model** (ro-1/ro-9/ro-12 existente).
  - **GB-ENG** (7 materii): Math, History, Geography, Computing, Physics, Chemistry, Biology — commit `8123ac4` (71 packs, 1704 lecții), limba engleză. Gradii: Y1–Y13 (Math/History/Geography), Y1–Y11 (Computing, Key Stage 1–4), Y7–Y13 (Physics/Chemistry/Biology, de la Key Stage 3).
- **Reguli de build:** titlurile dintr-un pack trebuie să fie unice (altfel wiring își refuză pack-ul); titluri <4 caractere (ex. `pH`, `DNA`, `Apa`) sunt refuzate — înalungerale (ex. `pH and equilibrium`). Lint: `/tmp/lint.py` CLEAN = doar `lessons 24`. Teste: `tests_{math,history,geography,computing,science}_national_packs.mjs` + `tests_education_teaching_years.mjs` — toate PASS. În testele științelor, eticheta începeri pentru biologie este `Sciences et technologie` (FR), `Scienze della natura` (IT), `Ciencias naturales` (ES), `Biologia` (PL), `Biologie` (MD).
- **Surse oficiale (per țară):** IT — Indicazioni nazionali DM 221/2025, DM 254/2012, DM 211/2010 + Sapienza corsidilaurea; ES — RD 157/2022 LOMLOE + UNED; PL — MEN podstawa programowa 2026 (Dz.U. 2026 poz. 378) + MEN szkolnictwo wyższe; MD — MECC/MEC curricula (edu.gov.md); GB-ENG — National Curriculum for England (gov.uk) + QAA Subject Benchmark Statements.

---

## 3. Ce MAI ESTE DE FĂCUT (Backlog ordonat pentru sesiunile următoare)

**Prioritate stabilită de utilizator:** verificarea acoperirii și continuarea Literaturii, în paralel cu decuplarea completă Educație; ulterior Istorie, Geografie și Informatică. Obiectivul este nivelul general/național: utilizatorul nu dorește aprofundare sau selectoare obligatorii pe landuri/cantoane/regiuni. Preferă un motor comun de traducere în limba selectată, indiferent de țara de studiu, în locul multiplicării manuale a lecțiilor în trei limbi; păstrează originale lingvistice în exerciții și explică pierderea disponibilității offline inițiale când traducerile pre-scrise sunt eliminate și asigură un înlocuitor testat. Vezi `PRIORITATE_EDUCATIE_DECOUPLARE.md` și `EDUCATION_CURRICULUM_COVERAGE_REPORT.md` pentru starea exactă. Extragerile de Literatură, Științe și Matematică sunt parțiale; pilotul serviciului separat (`EDUCATION_PACK_PUBLICATION.md`) este testat local, nu activat în producție. Nu certifică decuplarea completă sau finalizarea curriculară.

1. **Matematică — Selector regional și pe tip de școală / filieră** (plan istoric în `MATH_50_COUNTRIES_COMPLETION_BOARD_2026.md`; nu este prioritar și nu trebuie implementat ca cerință a utilizatorului, care dorește acum nivelul general fără aprofundare regională):
   - **Spania (`ES`):** cele 17 comunități autonome (+ Ceuta/Melilla), cu decretele regionale LOMLOE (Primaria / ESO / Bachillerato).
   - **Germania (`DE`):** cele 16 *Länder* + tipul de școală (*Gymnasium, Realschule/Mittelschule, Gesamtschule*, Grundschule 6 ani în Berlin/Brandenburg, G8/G9, Grund-/Leistungskurs).
   - **Italia (`IT`):** tipul de școală secundară superioară (*liceo scientifico / scienze applicate / classico / linguistico / scienze umane / artistico, istituto tecnico, istituto professionale*).
   - **Extindere pe același mecanism:** cantoane `CH`, comunități `BE`, tipuri `AT` (AHS vs BHS), entități/cantoane `BA`.
   - *Arhitectură:* refolosește tiparul selectorului GCSE tier + overlay-uri în `./public/packs/` (`0 KB` în Worker HTML).

2. **Matematică — Verificare aprofundată capitol-cu-capitol pe manualele naționale aprobate:**
   - Acolo unde `mathCurriculumReadiness()` marchează încă `partial-source-review` (`fullyApproved === 0`), revizuirea detaliată pe ordinea exactă a unităților din manualele aprobate per an/filieră.

3. **Celelalte discipline din `Educație` pe toate cele 50 de jurisdicții** (vezi `EDUCATION_ALL_50_COMPLETION_BOARD_2026-11-20.md`, `EDUCATION_TEXTBOOK_CURRICULUM_AUDIT_2026-11-20.md`, `EDUCATION_COMPLETION_POLICY.md`, `PHYSICS_ACCEPTANCE_2026-11-21.md`):
   - **Științe (`Fizică`, `Chimie`, `Biologie`, `Astronomie`):** verificare pe țară/clasă/cohortă + decuplare în `./public/packs/` pentru orice extindere de conținut (deoarece HTML-ul offline este la ~`7,99 MB` / plafon `8,00 MB`). Notă: există PR draft `#512` pentru Astronomie.
   - **Istorie și Geografie** (`history`, `geography`): extindere dincolo de `RO`/`GB-ENG` cu epoci, spațiu și surse specifice fiecărei țări în pachete decuplate.
   - **Limbă și literatură**, **Informatică**, **Limbi străine** (mod școlar vs CEFR), **Pregătirea examenelor**: aliniere pe cele 50 de sisteme + corelare onestă cu programele/manualele oficiale.

---

## 4. Comenzi rapide de diagnostic la deschiderea unei sesiuni noi
```bash
git log -5 --oneline
node scripts/build_curriculum_packs.mjs --verify
node tests_math_ro_textbook_correlation_2026.mjs
node tests_math_curriculum_readiness.mjs
node tests_44_language_localization_2026.mjs
node tests_education_hg_theory_coverage.mjs
gh release list --limit 3
```


## 2026-12-10 — Închidere zi: APK 1.0.199 publicat, backend v230
- La cererea explicită a utilizatorului de a încheia azi cu un APK: publicat prerelease `education-test-48631125746`, sursă aplicație `604a3d36679a22bdc9059659980093ba43711ee7`. APK semnat permanent, 86.392.769 bytes: https://github.com/kokocf-ui/myPocketAi/releases/download/education-test-48631125746/myPocketAI-signed-education-test.apk . API GitHub confirmă draft=false și asset uploaded.
- Build48631125746: validare/bundle, verificări mobile, semnare, certificat/identitate/versiune/snapshot și artifact upload reușite; publicarea inițială a eșuat 403. Recovery48632824647 SUCCESS a recuperat exact artifactul, fără rebuild, după verificarea ramurii, ancestralității, etapelor originale și draftului cu aceeași sursă; publicare finală prin gh owner. Fișier de proveniență `myPocketAI-build-info.txt` inclus în release.
- Backend v230 deploy48631120329 SUCCESS: prioritizare lead-uri după localitate/tip/dormitoare; citiri serializate per host și oprire după publisher429; diagnostic distinge limita internă de citire de429 al publisherului. Testele de ranking/reader și regresiile țintite au trecut. Parser multi-format și separarea matched/uncertain/rejected din v229 păstrate.
- Control live unic48631632298 SUCCESS tehnic: HTTP200/v230, 73raw/71unique, 2pagini citite, **0 potriviri**. Pagina Aveley fără oferte; apartament South Ockendon exclus corect pentru altă zonă. Alte citiri oprite de buget intern. Acceptanța funcțională imobiliară NU este îndeplinită; nu promitem reparare completă sau disponibilitate neverificată.
- Fizica și astronomia universitare Austria rămân NEFINALIZATE; metadatele nu reprezintă lecții complete. APK livrat acum numai în baza autorizării explicite de final de zi. Nu se inventează manuale pentru anii lipsă; chimia rămâne amânată.
