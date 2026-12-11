# Jurnal imobiliare — 11 decembrie 2026

Jurnal complet al zilei: ce s-a livrat, ce s-a dovedit pe internetul real, ce a rămas deschis și exact cu ce începem mâine. Scris ca să poată fi reluat fără nicio altă conversație.

---

## 1. Starea la închiderea zilei

| lucru | valoare |
|---|---|
| `main` | **`5c9727e` + acest PR** (PR #627–#635, toate merged) |
| UI | **1.0.206** (neschimbată azi) |
| API | **v239** (`API_VERSION` în `backend.js`) |
| Deploy final | 48865154455 SUCCESS (doar documentație; codul v239 e din 48855866434) |
| APK curent | **release `v1.0.1983`**, versionCode **502029**, 57.332.762 bytes, interfață 1.0.206 |
| APK pe telefon | **NEinstalat / NETESTAT** — de aici începe ziua de mâine |
| Jurnal | acest fișier (`IMOBILIARE_JURNAL_2026-12-11.md`) + copie în Drive |

Link APK (nume unic, nu se poate confunda cu unul vechi):

https://github.com/kokocf-ui/myPocketAi/releases/download/v1.0.1983/myPocketAI-v1.0.1983.apk

Cum se verifică instalarea: în app trebuie să scrie **UI 1.0.206 / API v239**; Android raportează **versionCode 502029**. Dacă apare 502028, e încă fișierul de la `v1.0.1980`.

## 2. Ce s-a livrat azi (8 PR-uri)

| PR | commit | conținut |
|---|---|---|
| #627 | `a89449b` / `1dcd7e4` | probă live: workflow `property-live-probe.yml` + `scripts/property_live_probe.py`; robots.txt, HTTPS, buget de citiri, cooldown 429, consimțământ explicit per rulare (`approve_live_quota: true`) |
| #628 | `55c9152` / `3325f09` | `extractVisiblePropertyAdvert()` — extractor generic pentru pagini fără schema.org; potrivire de localitate fără cratime/diacritice; chirie pe noapte ≠ chirie lunară; API v238 |
| #629 | `1c0737f` / `aab563e` | titlul anunțului **doar confirmă** zona; afișarea titlului când pagina nu are adresă; diagnostic per pagină în probă (`host:status/o<offers>/<formate>`) |
| #630 | `03c196a` / `32a3e68` | „N camere” ≠ N dormitoare; interogări cu unitatea cerută (`2 camere`, `2 room`); API **v239** |
| #631 | `c651b7c` / `03320f5` | documentație: `VERSION_LOG.md` + `VERSION_JOB_AUDIT.md` (proveniența livrării) |
| #632 | `d202deb` | primul jurnal de continuare |
| #633 | `3baf925` | APK cu nume de fișier versionat + ambele linkuri directe în notele release-ului |
| #634 | `5c9727e` | jurnalul actualizat la v1.0.1983 |
| #635 | final | jurnalul complet al zilei + nota de livrare APK versionat în `VERSION_LOG` / `VERSION_JOB_AUDIT` |

## 3. Ce a dovedit proba live (4 rulări, aceleași 3 cereri)

| rulare | cod la momentul rulării | rezultat |
|---|---|---|
| 48848516390 | înainte de extractor (v237) | `olx.ro` 200 cu 3 JSON-LD dar **0** `RealEstateListing`; `imobiliare.ro`/`publi24.ro` **403**; `storia.ro`/`romimo.ro` 404; toate cererile **rows=0** |
| 48851139932 | #628 (v238) | candidați 2→3 și 3→4, tot 0 confirmate; motive fără explicație |
| 48853585490 | #629 (v238) | **primele anunțuri reale confirmate:** `£1.250 pcm` și `£1.550 pcm` în Grays (rentola.co.uk), `110.000 EUR` în Florești (imopedia.ro) |
| 48857382342 | #630 (v239) | `sale-floresti` **2 confirmate**; `rent-cluj` **0 respingeri pe „zonă”, 2 de confirmat** (înainte 4 respingeri) |

Matricea portalurilor (rula 48848516390): `imobiliare.ro` robots permite dar răspunde 403; `publi24.ro` 403; `olx.ro` 200 fără date structurate; `storia.ro` și `romimo.ro` 404 pe URL-urile de probă. UK: `dexters.co.uk`, `onthemarket.com`, `rightmove.co.uk`, `primelocation.com` se citesc dar dau `fetched/o0`.

Concluzia zilei: nu lipsea rețeaua — lipsea citirea paginilor fără date structurate, plus trei reguli de interpretare greșite (cratimă, titlu folosit ca respingere, camere confundate cu dormitoare).

## 4. Reguli noi în cod (cu locul lor)

`property_listing_evidence.mjs`:
- `placeTokens` / `placeMatches` — potrivire fără punctuație, cratime, diacritice (`Cluj-Napoca` = `Cluj Napoca`).
- `factsFromText` — tip, **camere separat de dormitoare**, suprafață, perioadă, din titlul/slugul paginii.
- `extractVisiblePropertyAdvert` — un anunț, un singur preț cerut; refuză listele (două prețuri), anunțurile retrase și paginile fără titlu; exclude depozitul și taxa notarială; se folosește doar când JSON-LD/microdata/PropertyHive nu dau nimic.
- `moneyValue` — `550.000 RON` → 550000, `1.500,50 EUR` → 1500.5.
- Assessment: titlul **doar confirmă** zona (fără adresă structurată, un titlu care nu numește orașul lasă rândul „de confirmat”, nu îl respinge); `rooms` comparat cu camerele paginii sau cu dormitoarele ca `rooms-1`; preț pe noapte vs cerere lunară = contradicție.
- `propertyNameCell` / `propertyAnswer` — afișează ce a scris omul și titlul anunțului când pagina nu are adresă.
- Faptele luate din pagină rămân urmăribile prin `derivedFacts`.

`scripts/property_live_probe.py`: publică `stages_offers` (`host:status/o<offers>/<formate>`) — de aici se citește de ce o pagină dă 0.

`LISTING_EVIDENCE_POLICY.md`: actualizat cu regulile de mai sus (titlu doar confirmă, camere vs dormitoare, extractor generic).

## 5. Peripeția APK-ului (importantă pentru mâine)

S-a crezut că nu există APK nou; de fapt exista, dar **fiecare release folosea același nume de fișier** (`myPocketAI-signed-release.apk`), iar telefonul avea deja fișierul în Downloads → browserul reda fișierul vechi. Confuzia a costat un build complet.

Ce s-a schimbat (#633):
- release-ul publică **două** asset-uri: numele stabil `myPocketAI-signed-release.apk` (obligatoriu, workflow-ul care calculează următorul versionCode îl descarcă din ultimul release) **și** copia cu versiunea în nume `myPocketAI-v1.0.<run>.apk`;
- notele release-ului conțin **ambele linkuri ca text**, plus `versionCode` și versiunea de interfață.

Release-uri create azi: `v1.0.1978` (502026, #628), `v1.0.1979` (502027, #629), `v1.0.1980` (502028, #630), `v1.0.1982` și `v1.0.1983` (ambele 502029 — gemene, construite în paralel din push + dispatch manual). **Se folosește v1.0.1983.**

## 6. Ce rămâne deschis și cu ce începem mâine

**Pasul 0 (utilizator, 2 minute).** Instalează v1.0.1983 și spune ce vezi pentru cele trei cereri:
1. `Apartament sau flat de închiriat în zona Grays, cu 2 dormitoare, tabel`
2. `Apartament 2 camere de vânzare în Florești, maxim 120.000 euro`
3. `Apartament 2 camere de închiriat în Cluj-Napoca, maxim 500 euro pe lună`

**Pasul 1 — UK `fetched/o0`** (`dexters`, `onthemarket`, `rightmove`, `primelocation`).
Ipoteză de verificat: sunt pagini de listă (hub), nu anunțuri — atunci refuzul e corect și problema e la **descoperire**, nu la extractor.
- De făcut: în probă, pe fiecare stage, `classifyPropertyUrl(url)` (există deja) + numărul de linkuri de detaliu găsite pe pagină.
- Dacă ies `hub` → schimb selecția către URL-uri `detail` (nu lărgesc extractorul).
- Dacă ies `detail` cu `o0` → extind extractorul pe structura lor; am nevoie de o schiță structurală a paginii (există `<h1>`? câte prețuri? câte blocuri de anunț?), publicată de runner, pentru că din sandbox portalurile nu sunt accesibile.

**Pasul 2 — perioada lipsă la `rentola.ro`** (motivele `period` din `rent-cluj`). De verificat dacă pagina scrie „pe lună” într-un alt bloc (descriere/subsol); dacă da, se ia ca dovadă; dacă nu, rămâne corect „de confirmat”.

**Pasul 3 — variabilitatea.** `rent-grays` a dat 2 rânduri într-o rulare și 0 în alta (7–13 pagini citite, în funcție de ce întoarce motorul de căutare). De măsurat pe 3 rulări consecutive înainte de a schimba bugetul de citiri.

**Coada amânată după imobiliare (P0):** #480, #481, #479, #482, #86, #214/#212, #165, #182.

## 7. Capcane tehnice (să nu le repetăm)

- `\b` nu există între `£`/`€` și cifră — nu ancora regexul de monedă cu `\b`.
- `moneyValue` cu `replace(/,/g,'')` transformă `550.000` în 550 — testează ramurile de grupare (punct și virgulă).
- `extractPropertyOffers` întoarce `[]` când ofertele structurate sunt inconsistente (±40%); fallback-ul generic rulează doar când nu supraviețuiește nimic.
- Depozitul cu aceeași sumă ca chiria e indistinguibil — sigur e doar „un singur preț distinct în blocul anunțului”.
- Proba live se declanșează **doar pe `main`** (pe alt branch → 404).
- Logurile de runner nu se pot citi — folosește adnotările `check-runs/<job>/annotations`.
- `gh release list --json` nu există — folosește `gh api repos/.../releases`.
- `gh pr view --json merged` nu există — folosește `mergedAt`.
- `grade-curriculum` («Install supported Chromium») pică ocazional din infrastructură — `gh run rerun <id> --failed`.
- Sandboxul nu poate descărca asset-uri de release (`release-assets.githubusercontent.com` blocat); verificarea linkului se face cu `curl -o /dev/null -w '%{http_code}'` pe `github.com` (302 = există).
- Nu `git add -A`; push doar pe branch-ul sesiunii.

## 8. Comenzi pentru mâine

```bash
# proba live (necesită aprobare explicită de cotă)
gh api --method POST repos/kokocf-ui/myPocketAi/actions/workflows/property-live-probe.yml/dispatches \
  -f ref=main -F inputs[approve_live_quota]=true

R=$(gh run list --workflow=property-live-probe.yml --limit 1 --json databaseId -q '.[0].databaseId')
J=$(gh api repos/kokocf-ui/myPocketAi/actions/runs/$R/jobs --jq '.jobs[0].id')
gh api "repos/kokocf-ui/myPocketAi/check-runs/$J/annotations" --paginate \
  --jq '.[]|select(.title|startswith("PROP-API"))|.title+"\n"+.message'

# suita imobiliară locală
for t in tests_property_visible_advert_20261211.mjs tests_property_listing_evidence.mjs \
         tests_property_search_rework_20261211.mjs tests_property_regression_20261211.mjs \
         tests_property_device_20261210.mjs tests_structured_offer_formats.mjs \
         tests_property_html_offer.mjs tests_property_live_probe_20261211.mjs; do
  node $t >/dev/null 2>&1 && echo "OK $t" || echo "FAIL $t"
done

# APK nou, dacă e nevoie
gh api --method POST repos/kokocf-ui/myPocketAi/actions/workflows/build-android-signed-release.yml/dispatches -f ref=main
```

## 9. Limite declarate, nu ascunse

- `imobiliare.ro`, `publi24.ro` răspund 403 către runner → rămân linkuri și se spune „limită de acces”, niciodată „nu există anunțuri”.
- `olx.ro` servește pagini fără date structurate; extractorul generic e singura cale.
- Rezultatele depind de ce întoarce motorul de căutare la fiecare rulare; nu sunt inventar complet de piață.
- Termenii fiecărui portal citit rămân în responsabilitatea operatorului.
- Verificarea pe telefon rămâne la utilizator; sandboxul nu are Chromium și nu poate accesa portalurile.

## 10. Teste atinse azi

- nou: `tests_property_visible_advert_20261211.mjs` (8 blocuri) — în `npm test`, `deploy-cloudflare.yml`, `build-android-apk.yml`;
- actualizate: `tests_property_regression_20261211`, `tests_property_search_rework_20261211`, `tests_property_listing_evidence`, `tests_property_live_probe_20261211`;
- verzi local: suita imobiliară (13 fișiere), `tests_sourced_commerce_listings`, `tests_vehicle_listing_evidence`, `tests_open_surface_runtime`, `tests_release_provenance`, `tests_ci_workflow_dependencies` (40 workflow-uri / 915 rulări).
