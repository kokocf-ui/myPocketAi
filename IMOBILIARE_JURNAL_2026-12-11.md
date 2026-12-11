# Jurnal imobiliare — 11 decembrie 2026

Jurnal de continuare: ce s-a livrat azi, ce s-a dovedit pe internetul real, ce a rămas deschis și exact cu ce începem mâine.

---

## 1. Unde suntem acum

| lucru | stare |
|---|---|
| `main` | `c651b7c` (PR #627–#631, toate merged) |
| UI | 1.0.206 (neschimbată azi) |
| API | **v239** (`backend.js`, `API_VERSION`) |
| Deploy | 48855866434 SUCCESS |
| APK | release **v1.0.1983** (latest), versionCode **502029**, 57.332.762 bytes, interfață 1.0.206 |
| APK pe telefon | **NEinstalat / NETESTAT** — de aici începe ziua de mâine |

Descărcare (nume unic, fără ciocnire în cache): https://github.com/kokocf-ui/myPocketAi/releases/download/v1.0.1983/myPocketAI-v1.0.1983.apk

> **De ce s-a schimbat aici:** fiecare release folosea același nume de fișier (`myPocketAI-signed-release.apk`), deci telefonul putea redea fișierul vechi din Downloads — „nu am APK nou” însemna „am instalat tot fișierul vechi”. Din PR #633 fiecare release publică și o copie cu versiunea în nume, iar notele conțin ambele linkuri directe ca text. Numele stabil a fost păstrat, pentru că workflow-ul care calculează următorul versionCode îl descarcă din ultimul release.
> Release-urile v1.0.1982 și v1.0.1983 au fost construite în paralel (push + dispatch manual) din același cod; folosește **v1.0.1983**.

## 2. Ce s-a livrat azi

| PR | commit | ce face |
|---|---|---|
| #627 | `1dcd7e4` | probă live: workflow + `scripts/property_live_probe.py`, robots.txt, HTTPS, buget, cooldown 429, consimțământ per rulare |
| #628 | `3325f09` | `extractVisiblePropertyAdvert()` — extractor generic pentru pagini fără schema.org; potrivire de localitate fără cratime/diacritice; chirie pe noapte ≠ chirie lunară |
| #629 | `aab563e` | titlul anunțului doar confirmă zona (nu o respinge); afișarea titlului când nu există adresă; diagnostic per pagină în probă (v238) |
| #630 | `32a3e68` | „N camere” ≠ N dormitoare; interogări cu unitatea cerută (v239) |
| #631 | `03320f5` | documentație: `VERSION_LOG.md` + `VERSION_JOB_AUDIT.md` |
| #632 | — | jurnalul de continuare (acest fișier) |
| #633 | `3baf925` | APK cu nume de fișier versionat + linkuri directe în notele release-ului |

## 3. Ce a dovedit proba live (4 rulări, aceleași 3 cereri)

| rulare | cod | rezultat |
|---|---|---|
| 48848516390 | înainte de extractor | `olx.ro` 200 cu 3 JSON-LD dar **0** `RealEstateListing`; `imobiliare.ro`/`publi24.ro` **403**; `storia.ro`/`romimo.ro` 404; toate cererile **rows=0** |
| 48851139932 | după #628 | candidați 2→3 și 3→4, tot 0 confirmate; motive fără explicație |
| 48853585490 | după #629 | **primele anunțuri reale confirmate:** `£1.250 pcm` și `£1.550 pcm` în Grays (rentola.co.uk), `110.000 EUR` în Florești (imopedia.ro) |
| 48857382342 | după #630 | `sale-floresti` **2 confirmate**; `rent-cluj` **0 respingeri pe „zonă”, 2 de confirmat** (înainte 4 respingeri) |

Ce s-a dovedit: portalurile nu lipseau din rețea — lipsea citirea paginilor fără date structurate, plus trei reguli de interpretare greșite (cratimă, titlu, camere).

## 4. Reguli noi în cod (unde se află)

`property_listing_evidence.mjs`:
- `placeTokens` / `placeMatches` — potrivire fără punctuație, cratime, diacritice.
- `factsFromText` — tip, camere/dormitoare (separat!), suprafață, perioadă, din titlu/slug.
- `extractVisiblePropertyAdvert` — un anunț, un singur preț cerut; refuză liste, anunțuri retrase, pagini fără titlu; exclude depozit/taxă.
- `moneyValue` — `550.000 RON` → 550000, `1.500,50` → 1500.5.
- Assessment: titlul **doar confirmă** zona; `rooms` comparat cu camerele paginii sau cu dormitoarele ca `rooms-1`; noapte vs lună = contradicție.
- `propertyAnswer` / `propertyNameCell` — afișează ce a scris omul și titlul anunțului când nu există adresă.

`scripts/property_live_probe.py`: adună `stages_offers` (`host:status/o<offers>/<formate>`) — de aici se citește de ce o pagină dă 0.

## 5. Ce rămâne deschis și cu ce începem mâine

**Pasul 0 (utilizator, 2 minute):** instalează v1.0.1980 și spune ce vezi pentru cele trei cereri:
1. `Apartament sau flat de închiriat în zona Grays, cu 2 dormitoare, tabel`
2. `Apartament 2 camere de vânzare în Florești, maxim 120.000 euro`
3. `Apartament 2 camere de închiriat în Cluj-Napoca, maxim 500 euro pe lună`

**Pasul 1 — UK `fetched/o0`.** `dexters.co.uk`, `onthemarket.com`, `rightmove.co.uk`, `primelocation.com` se citesc dar nu dau ofertă. Ipoteză de verificat: sunt pagini de listă (hub), nu anunțuri — și atunci refuzul e corect, iar problema e în *descoperire*, nu în extractor.
- Mâine: adaug în probă, pe fiecare stage, `classifyPropertyUrl(url)` (există deja) + numărul de linkuri de detaliu găsite pe pagină. Dacă majoritatea sunt `hub`, schimb selecția către URL-uri `detail` în loc să lărgesc extractorul.
- Dacă ies `detail` cu `o0`, atunci extind extractorul pe structura lor reală (am nevoie de HTML-ul lor; din sandbox nu pot accesa portalurile — proba rulează pe runner, deci adaug un mod care publică doar o *schiță structurală*: există `<h1>`? câte prețuri? câte blocuri de anunț?).

**Pasul 2 — `rent-cluj` „perioada”.** Rândurile rentola.ro au preț fără perioadă în blocul citit → „de confirmat”. De verificat dacă pagina scrie „pe lună” în alt bloc (ex. subsol/descriere) și, dacă da, de luat ca dovadă; dacă nu, rămâne corect „de confirmat”.

**Pasul 3 — variabilitate.** `rent-grays` a dat 2 rânduri într-o rulare și 0 în alta (7–13 pagini citite). De măsurat pe 3 rulări consecutive înainte de a schimba bugetul de citiri.

**Coada amânată după imobiliare (P0):** #480, #481, #479, #482, #86, #214/#212, #165, #182.

## 6. Capcane tehnice (să nu le repetăm)

- `\b` nu există între `£`/`€` și cifră — nu ancora regexul de monedă cu `\b`.
- `moneyValue` cu `replace(/,/g,'')` transformă `550.000` în 550 — testează ramurile de grupare.
- `extractPropertyOffers` întoarce `[]` când ofertele structurate sunt inconsistente (±40%) — fallback-ul generic rulează doar când nu supraviețuiește nimic.
- Depozitul cu aceeași sumă ca chiria e indistinguibil — sigur e doar „un singur preț distinct în blocul anunțului”.
- Proba se declanșează **doar pe `main`**; pe alt branch → 404.
- Logurile de runner nu se pot citi — folosește adnotările `check-runs/<job>/annotations`.
- `gh pr view --json merged` nu există — folosește `mergedAt`.
- `grade-curriculum` («Install supported Chromium») pică ocazional din infrastructură — `gh run rerun <id> --failed`.
- Nu `git add -A`; nu push altundeva decât pe branch-ul sesiunii.

## 7. Comenzi pentru mâine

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
```

## 8. Limite declarate, nu ascunse

- `imobiliare.ro`, `publi24.ro` răspund 403 către runner → rămân linkuri, se spune „limită de acces”, nu „nu există anunțuri”.
- `olx.ro` servește pagini fără date structurate; extractorul generic e singura cale.
- Rezultatele depind de ce întoarce motorul de căutare la fiecare rulare; nu sunt inventar complet de piață.
- Termenii fiecărui portal rămân în responsabilitatea operatorului.
