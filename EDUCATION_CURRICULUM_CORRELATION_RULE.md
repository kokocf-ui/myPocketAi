# Regulă: Corelarea materiei cu curriculumul + anii de studiu + manualele folosite

**Statut:** Regulă generală de sistem, valid pentru **toate țările** și **toate materiile**.
**Data:** 2026-12-01

## Regulă

Pentru **fiecare țară**, după specificul școlar al ei, selecția clasă/an de studiu pentru
**o materie** trebuie să corespundă **curriculului școlar oficial + anilor de studiu +
manualele care există** pentru acel subiect.

**Dacă pentru un anumit an/ani de studiu nu există manual/materie (subiect nu este
predat ca disciplina separată la acel an), acel an/ani de studiu **NU TREBUIE** să mai
apare în meniul de selecție al materiei.**

## De ce

Se creează **confuzie** dacă apar ani de studiu pentru o materie care nu există la acel
nivel, și nu doresc **ani de studiu pentru o materie inventată/presupusa**.

## Exemple concrete

- **România — Fizică:** se preda ca disciplina separată doar din **clasa a 6-a**.
  Clasele 1–5 **nu trebuie** să apară în selecția de ani pentru Fizică.
- **România — Chimie:** se preda ca disciplina separată doar din **clasa a 7-a**.
  Clasele anterioare **nu trebuie** să apară.
- **Republica Moldova — Informatică:** începe din **clasa a VII-a**. Clasele 1–6
  (învățământul primar) **nu trebuie** să apară.
- **Germania — Informatik:** începe din **anul 7**. Anu le 1–6 **nu trebuie** să apară.
- **Polonia — Informatika:** începe din **klasa IV**. Klasele I–III **nu trebuie** să apară.
- **Franța — SNT/Informatică:** începe din **CM1**. CP/CE1/CE2 **nu trebuie** să apară.
- **Biologie:** la **primar** nu este disciplina separată (este integrată în Științe /
  Science / Scienze) — gradele primare **nu trebuie** să apară în selecția Biologie.
- **Astronomie:** dacă este predată (chiar integrat în Geografie/Science/Fizică) doar
  la anumite grade (ex. doar din anul 11 la liceu), **ceilalți ani nu trebuie să apară**.

## Implementare în sistem

Mecanismul generic: **`EDU_SUBJECT_ABSENT_YEAR_KEYS`** (în `education_country_ui.mjs`).
- Pentru fiecare subiect, construiște un set de chei `"cod|stage|grade"` ale anilor
  unde subiectul **nu este predat ca disciplina separată**.
- Filtru în `eduYearOptions()` exclude aceste ani din selecție pentru **fiecare**
  `moduleKey` (fiecare materie), nu doar science.
- Subirecte acoperite: **fizică, chimie, biologie, informatică, astronomie**.
- Token-uri existente `EDU_PHYSICS_ABSENT_YEAR_KEYS` / `EDU_CHEMISTRY_ABSENT_YEAR_KEYS`
  păstrate intacte pentru testele existente.

## Principiu pentru viitor

Educația pentru fiecare țară se construiește **de la clasele primare până la
universitate**, **după manualele care există** — **nu inventate, nu presupuse**.
În momentul în care se adaugă o materie sau un an de studiu pentru o țară, se verifică
întotdeauna: **există manual/programă oficială pentru acel an și materie?** Dacă nu,
anul respectiv nu se adaugă în selecție.
