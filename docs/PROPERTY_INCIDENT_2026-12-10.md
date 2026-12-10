# Incident imobiliare după APK 502015 — 10 decembrie 2026

## Statut

**NEREZOLVAT integral.** Nu declarați funcționalitatea complet reparată și nu construiți un nou APK pretinzând rezolvarea. Utilizatorul a confirmat pe telefon că nici case/apartamente, nici vânzări/închirieri nu produc oferte. A cerut continuarea Asistentului și a reproșat explicit livrarea APK înaintea finalizării fizicii și astronomiei universitare. Nu repetați această practică.

APK curent: 502015 / UI 1.0.198 din db0cfa5. Modificările incidentului sunt backend-only; APK-ul nu trebuie reinstalat pentru ele. Austria universitară fizică/astronomie rămâne neterminată, în pofida existenței metadatelor de program.

## Dovezi live, nu simulări

- Run `48623695921`, API v224: toate cele patru cereri raportate au 54–70 rezultate brute, dar **0 pagini citite / 0 rânduri**. Deci căutarea providerilor rulează, însă accesul la pagini este blocat înaintea verificării.
- `PROPERTY_APPROVED_HOSTS` lipsea din configurația versionată. Politica explicită de host + robots rămâne; nu se ocolesc site-urile restricționate, captcha, autentificarea sau HTTP429.
- Inspecția publică a Colubrid confirmă PropertyHive fără JSON-LD. Pagina Pinfolds/Teviot Avenue/Aveley returnează HTTP200 și extractorul nou citește corect **flat / sale / 2 bedrooms / GBP180000**. Este un control al extractorului, NU un rezultat pentru West Thurrock și NU verificarea disponibilității finale de către agent.
- Pagina Dovestone Close/West Thurrock are stare Sold STC și este exclusă. Nu reciclați o pagină vândută pentru a umple lista.
- Deploy v225: run `48624164341`, commit `8380c5d`. Verificare `48624473818`: pagini citite și oferte HTML extrase, dar cererile exacte încă0 rânduri. Un răspuns a fost încăv224 în propagare; nu pretindeți că toate probele au rulat noua versiune.
- Deploy v226: run `48625333938`, commit `dd85bb1`; diagnostic `48625641484`. Raportul pe etape a depășit limita de annotations/step; raportarea următoare a fost compactată.
- Deploy v227: run `48626041948`, commit `21ac96e`; diagnostic `48626422699`: case2–3 West Thurrock = **11 pagini citite /0 rânduri**; apartamente2 West Thurrock = **11 pagini citite /0 rânduri**. Ofertele din alte zone sau cu alt tip/număr de dormitoare nu au fost introduse drept potriviri. La următoarele cereri, agenția a răspuns **HTTP429**; inclusiv controlul Aveley prin Worker a avut0 pagini citite și0 rezultate. Prin urmare **nu există un test live pozitiv cap-coadă al Workerului pentru cererile utilizatorului**. Opriți probele repetitive la429.

## Cod implementat

- `property_html_offer.mjs`: adaptor factual pentru pagina individuală PropertyHive. Necesită single-property, on-market-yes, departament și stare explicite, tip/dormitoare din heading, preț din heading dedicat; chiria necesită perioadă explicită. Respinge arhive, stări inactive, URL canonic diferit, preț ambiguu. Nu copiază descrieri/fotografii.
- `wrangler-backend.toml`: Colubrid și www configurate pentru citiri publice limitate de fapte; NU licență de feed/bulk scraping. robots obligatoriu în continuare. Suprafața de surse este în continuare foarte limitată; o agenție nu reprezintă piața.
- Căutare suplimentară direcționată către domeniile citibile; prioritizare în bugetul de fetch înaintea portalurilor necitibile. Intervalele de dormitoare și localitatea explicită influențează query/ranking, nu constituie dovezi de ofertă.
- Localitatea publicată în titlul documentului se poate folosi alături de adresa din H1 a aceleiași pagini canonice. Nu deduceți arbitrar West Thurrock din Grays sau dintr-un cod poștal aproximativ. Geografia administrativă mai largă rămâne o limită a filtrării textuale.
- Diagnostic opt-in `property_diagnostic:true`: URL, stare fetch, HTTP, număr de oferte, format și faptele rândului; fără chei sau date personale ale utilizatorului.
- `property_page_reader.mjs`: maximum3 citiri directe/host/cerere, fără retry după429. Respectă Retry-After prin cooldown partajat Cache API; nu schimbă IP/proxy/user-agent pentru a evita restricțiile. Un buget intern epuizat nu înseamnă că proprietatea nu există. Răspunsul fără oferte distinge limitarea de acces de absența ofertelor.
- v228, commit `5809e82`, deploy run `48627014395` **SUCCESS**, publicare confirmată prin GitHub. Nu se mai pornesc probe repetate de căutare în acest lot după429.

## Teste

PASS local: `tests_property_listing_evidence.mjs`, `tests_property_html_offer.mjs` (inclusiv Worker cu30portaluri înaintea unei surse citibile), `tests_property_page_reader.mjs` (buget, cooldown inter-request, Retry-After), `tests_property_device_20261210.mjs`, `tests_assistant_property_repair.mjs`, randarea reală a tabelelor, descoperire europeană, politica robots. Aceste teste nu înlocuiesc proba live negativă.

## Continuare necesară

1. Extinderea către surse/fluxuri de inventar utilizabile pentru vânzări ȘI închirieri, cu condiții de acces verificate, fără a ocoli restricțiile publisherului. Nu se rezolvă prin eliminarea filtrelor sau repunerea dumpului de linkuri neverificate.
2. Acoperire geografică verificabilă: localitate/arie administrativă și adresa poștală pot diferi. Nu lărgiți căutarea în alte zone fără etichetare și acord.
3. După expirarea limitelor și cu probe strict limitate, demonstrați cel puțin un rezultat live cap-coadă potrivit și excluderi corecte pentru ambele operațiuni/tipuri. Dacă nu există potriviri în inventarul accesibil, arătați explicit acoperirea verificată, nu pretindeți absența întregii piețe.
4. Doar apoi solicitați confirmarea pe telefon; nu considerați un nou APK drept remediere a accesului serverului la surse.

## Continuare autorizată — formate comune și filtre cu trei stări, API v229

Utilizatorul a cerut explicit suport multi-format și o cale de mijloc a filtrelor: strict nu trebuie să însemne eliminarea tuturor ofertelor prin interpretări greșite.

- `structured_offer_data.mjs` folosește parserul HTML real parse5, fixat la7.3.0: JSON-LD (inclusiv atribute HTML neîncadrate în ghilimele), microdata schema.org, RDFa cu vocabular/IRI schema.org și OpenGraph explicit de produs. Nu execută scripturi și nu transformă orice număr vizibil în preț. Nu este suport universal pentru orice site sau orice dialect RDFa/JSON proprietar. Există în continuare adaptoare specifice, de ex.PropertyHive.
- Același ingress este folosit de `property_listing_evidence.mjs`, `sourced_commerce_listings.mjs` și `vehicle_listing_evidence.mjs`; validările specifice domeniului rămân. Așa se evită repararea izolată doar pentru o agenție.
- Imobiliare/produse: formatele multiple trebuie să concorde pentru aceeași ofertă; contradicțiile de preț/tip/monedă/camere nu se rezolvă prin „primul parser câștigă”. Starea structurată inactivă prevalează asupra unei codificări aparent active. Identitatea URL a entității rămâne obligatorie; nu se atribuie URL-ul paginii produselor recomandate fără legătură.
- `propertyAssessment`: potriviri confirmate / date lipsă / contradicții. `propertyRows` rămâne compatibil și returnează numai potrivirile. Lipsa dormitoarelor nu mai este clasificată drept număr greșit. Lipsa dovezii geografice nu înseamnă automat o contradicție, dar nici nu autorizează sugerarea altor zone.
- O secțiune separată, maximum5anunțuri, arată „criterii de confirmat, NU potriviri confirmate” numai pentru pagini citite cu operațiune, tip cerut și localitate stabilite și doar date numerice/bugetare lipsă. Casele cu4dormitoare nu intră drept candidate la cererea2–3; paginile necitite și alte zone rămân excluse.
- Răspunsul API are `commerce_listing_candidate_count` separat de `commerce_listing_count`, plus `commerce_filter_summary` cu motivele. Nu se umflă numărul potrivirilor confirmate prin includerea candidaților.
- Bug real reparat: după „în West Thurrock sub £1300”, cuvântul „sub” putea fi inclus în numele localității și elimina potriviri valide.
- Bugetele de chirie săptămânale/lunare sunt comparate la echivalent mediu anual52/12, cu explicație în răspuns; nu se refuză automat doar pentru că perioadele publicate diferă și nu se presupune luna de4săptămâni. Nu se inventează o monedă lipsă și nu se convertesc monede fără curs verificat.
- Teste noi `tests_structured_offer_formats.mjs`: microdataimobil, RDFaprodus, OpenGraphprodus, microdatavehicul, aceeași entitate/URL, contradicții între codificări, inactive-veto, lipsădormitoare versus4dormitoare, geografie neconfirmată, buget1299/1300£ și echivalent300£/săptămână; Workerul real cu fetchsimulat confirmă separarea matched/candidate/rejected în tabel, surse și contoare. Regresiile existente pentru property/commerce/vehicle/carduri/robots/boot sunt PASS.
- **Publicat APIv229**, sursă `a6de26d` (implementare8428fd5 + întărire cheimetadate/dependențăfixată), deploy `48629796806` **SUCCESS**. Deployul precedent48629396110 a trecut și el; a fost înlocuit de sursa întărită.
- **Nicio probă nouă de piață live, niciunAPKnou** în această continuare. Aceste verificări de logică nu rezolvă disponibilitatea/acoperirea surselor, HTTP429 sau geografia administrativă. Cererile reale ale utilizatorului NU sunt declarate reparate integral. APIv229 primește în continuare limitele și cooldown-ulv228.


## 2026-12-10 — Închidere zi: APK 1.0.199 publicat, backend v230
- La cererea explicită a utilizatorului de a încheia azi cu un APK: publicat prerelease `education-test-48631125746`, sursă aplicație `604a3d36679a22bdc9059659980093ba43711ee7`. APK semnat permanent, 86.392.769 bytes: https://github.com/kokocf-ui/myPocketAi/releases/download/education-test-48631125746/myPocketAI-signed-education-test.apk . API GitHub confirmă draft=false și asset uploaded.
- Build48631125746: validare/bundle, verificări mobile, semnare, certificat/identitate/versiune/snapshot și artifact upload reușite; publicarea inițială a eșuat 403. Recovery48632824647 SUCCESS a recuperat exact artifactul, fără rebuild, după verificarea ramurii, ancestralității, etapelor originale și draftului cu aceeași sursă; publicare finală prin gh owner. Fișier de proveniență `myPocketAI-build-info.txt` inclus în release.
- Backend v230 deploy48631120329 SUCCESS: prioritizare lead-uri după localitate/tip/dormitoare; citiri serializate per host și oprire după publisher429; diagnostic distinge limita internă de citire de429 al publisherului. Testele de ranking/reader și regresiile țintite au trecut. Parser multi-format și separarea matched/uncertain/rejected din v229 păstrate.
- Control live unic48631632298 SUCCESS tehnic: HTTP200/v230, 73raw/71unique, 2pagini citite, **0 potriviri**. Pagina Aveley fără oferte; apartament South Ockendon exclus corect pentru altă zonă. Alte citiri oprite de buget intern. Acceptanța funcțională imobiliară NU este îndeplinită; nu promitem reparare completă sau disponibilitate neverificată.
- Fizica și astronomia universitare Austria rămân NEFINALIZATE; metadatele nu reprezintă lecții complete. APK livrat acum numai în baza autorizării explicite de final de zi. Nu se inventează manuale pentru anii lipsă; chimia rămâne amânată.
