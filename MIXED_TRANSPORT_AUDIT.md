# Audit modul Transport mixt — 2026-11-29 (după retestarea education-test-46256699302)

## Metodă
Urmărit fluxul complet: UI (two-field editor → fereastră mod → renderMixedUnifiedResults) →
backend (branch RO național `planRomanianNationalJourney`/Bilo + `enrichRomanianDoorToDoorJourneys`
+ `searchMixedIndicativeOptions`) → planificatorii urbani (`planDirectRomanianUrbanSegment`,
`planOsmUrbanTransitSegment`, `resolveRomanianIntercityStop`) → compunerea itinerariilor.

## Cauze rădăcină găsite (și reparate în acest commit)

### A. Itinerariile feroviare se terminau la gară („după tren la Gara de Nord nu mai apare nimic")
1. **Sufixele de peron CFR otrăveau potrivirea stațiilor.** `parseBiloStopLabel` păstra tokenuri
   ca `gr.a` (din „București Nord Gr.A") în lista de tokenuri distinctive. Nicio rezultat Geoapify
   nu poate conține tokenul `gr.a`, deci tier 1a/1b eșuau mereu pentru „București Nord Gr.A",
   în timp ce „Oradea" (oraș gol) se rezolva. Stația de sosire rămânea fără coordonate →
   `alightingPt = null` → egress-ul returna `[]` → itinerariul se termină la gară.
   **Fix:** tokenurile de peron (Gr.A / Grupa A / h.m. / hc / Peron N / Linia N) sunt scoase
   din tokenurile de potrivire înainte de derivarea `distinctive` (eticheta afișată rămâne intactă).
2. **Pierderea tăcută a etapei de ușă.** Când nici un fallback nu găsea coordonatele, egress-ul
   dispărea complet. **Fix (garanție never-strand):** dacă stația nu se rezolvă, se încearcă
   centrul real al orașului de sosire (geocodat, marcat `unverifiedStop`); dacă nici asta nu e
   posibil, etapa supraviețuiește ca legătură neverificată doar-cu-etichete („Transport local ·
   încă neverificat", cu marcajul ⚠) până la adresa destinației. Identic și pe partea de acces.
   Ancora de căutare a centrului orașului este intenționat `null` — adresa ușii nu poate fi
   refolosită drept „centru de oraș" (colapsa etapa la distanță 0 și o ștergea din nou).

### B. Nu apăreau variante de autocar (nu doar Flixbus)
- Descoperirea de operatori pe sol (`discoverMixedGroundOperators`) depinde de EXA/BRAVE
  (chei în stare 402 → `search_providers_not_configured`) → zero carduri de autocar.
- Bilo `mode:'all'` + interogările `mode:'bus'` au inventar subțire pentru multe perechi RO.
- **Fix (alt mod de a ajunge la rezultate, fără chei plătite):** modul nou
  `autogari_coach_discovery.mjs` — interoghează pagina publică de rută Autogari.RO
  (`autogari.ro/Transport/{Plecare}-{Destinație}?zi=+N`, sluguri PascalCase fără diacritice)
  și preia plecările REALE listate: operator (Olteanu Travel, Dacos etc.), oră plecare/sosire,
  preț RON. Călătoriile au exact forma normalizată Bilo (dedupe, grouping `road`, ranking,
  annotare, randare — neschiimbate), rulează **în paralel** cu Bilo + enrichment (fără latență
  suplimentară), filtrate după ora cerut și după ziua finală selectată (trecerea la ziua următoare).
  Pagina care nu se poate parsa → card onest cu link direct către agregator — niciodată orare inventate.

### C. Rezultate goale la aer (etape de sol neverificate)
- compunerea aer acceptă etape ⚠ explicite (contractul onest din runda 3–4);
- verificarea OTP→destinație depinde de planificatorii urbani/Geoapify — aceleași cauze ca la A.1
  afectau și aici; fix-urile A cresc șansa etapelor verificate. Nota trenului OTP↔Gara de Nord
  (sursă oficială) rămâne atașată. Restanță documentată: acoperirea GTFS-ului local al relaiului
  MOTIS pentru București — necesită decizie de licență/cheie (vezi Parked).

### D. Percepția de viteză
- Căutarea Bilo + detalii + autocaruri + enrichment + aer rulează deja în paralel; în plus:
  ecranul de așteptare e acum gol cu un singur cuvânt pulsant (fără butoane/texte), auto-refresh
  din runda 5 completează tăcut până la două re-întrebări, iar notița „Căutarea continuă în
  paralel" pulsează. Coach discovery nu adaugă latență (paralel).

### E. Ecranul de așteptare (cerință explicită: „fereastră complet goală, doar Caut…/Așteptați…")
- `renderMixedUnifiedResults` returnează acum devreme, înainte de orice header/butoane/texte,
  cu un singur cuvânt pulsant „Caut…" (.mixed-wait-word + route-search-breathe).

## Parked / decizii proprietar (neschimbate)
- EXA/BRAVE 402 — descoperirea generică de operatori rămâne oprită până la chei funcționale;
  Autogari.RO acoperă autocarurile fără aceste chei.
- Acoperirea urbană GTFS a relaiului MOTIS (București STB) pentru egress-urile verificate.
- OMR access rămâne nerezolvat.

## Teste
- `tests_autogari_coach_discovery.mjs` (nou): sluguri/offset zile (iarnă +03/+02? verificat:
  2026-12-03 → zi=+4, UTC+2 iarnă; vară UTC+3), parsare reală (2 operatori, preț, sosire a doua
  zi), fallback link la pagină imposibilă, filtru după ora cerută.
- `tests_ro_door_to_door.mjs` (+2): tokenuri de peron scoase („București Nord Gr.A" → distinctive
  ['nord'], eticheta afișată intactă); never-strand cu rețea complet căzută → ultima etapă ajunge
  la destinație.
- `tests_mixed_unified_results.mjs`: fereastra de așteptare goală cu „Caut…", return devreme.
- `tests_assistant_file_export.mjs` (nou): butoane .txt/.pdf doar la cereri de fișiere; PDF
  generat on-device valid (xref exact, transliterare ă/ș/ț, paginare).
- Matrice: backend gate + APK gate complet verzi.

## Supliment 30.11.2026 (retest education-test-46264793766 — „la avioane nu s-a rezolvat")
Cauze găsite în compozitorul național și în fluxul progresiv:
1. Filtrul compozitorului respingea plecările de cu o seară înainte (`departure<earliestMs`,
   `arrival<earliestMs`) — exact varianta cerută de contractul „plecare mai devreme de acasă".
   Acum singurele constrângeri sunt „nu în trecut" (departure ≥ now) și „sosire ≤ deadline check-in".
2. Ziua precedentă se căuta doar când fereastra >10 h — acum se caută întotdeauna ambele zile.
3. Legătura de la ușă spre stație era ancorată la ora cerută — acum ancorată la „acum".
4. Fluxul progresiv publica `flight_candidates` NEFILTRATE (varianta finală filtrată nu le putea
   elimina din UI). Acum filtrul strict se aplică la FIECARE publicație + flag-ul
   `strict_air_door_connection` călătorește pe fiecare mesaj + randarea re-aplică filtrul.
Blocare rotire: MainActivity + AvatarLaunchActivity → `screenOrientation="portrait"`
(rotirea recrea activitatea și arunca utilizatorul în interfața principală).
