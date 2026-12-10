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
