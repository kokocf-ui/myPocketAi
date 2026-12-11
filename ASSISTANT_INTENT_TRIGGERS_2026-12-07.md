# Asistentul Personal — trigger-e de intenție din formulare naturale (fără dialog mecanic)

**Data:** 7 decembrie 2026 (2) · **UI 1.0.188** · **API v214** · fără APK, fără rulări automate

## Regula utilizatorului (formulată explicit)

1. **Despre teste:** NU sunt interzise testele — sunt interzise **testele care rulează independent, automat, fără voința noastră** (workflow-uri CI care pornesc la push, cron, rulări în background). Testele locale, rulate de noi în loturi cu acceptul pentru lotul respectiv, sunt normale și necesare.
2. **Despre asistent:** fără dialog mecanic. Utilizatorul **nu este obligat** să se adreseze într-un anumit fel, cu un număr de cuvinte sau cuvinte-cheie. Trebuie să existe **trigger-e care declanșează automat** căutări și prezentări din orice formulare naturală:
   - spune **„tabel”** (în orice formă) → răspunsul conține obligatoriu un tabel;
   - spune **„toate...”** („toate modelele”, „lista completă”) → listă exhaustivă;
   - dă un **criteriu („după preț...”, „sub 5000€”, „până în 10.000 lei”) → căutarea și răspunsul **aruncă la o parte tot ce nu corespunde** solicitării.

## Ce s-a implementat

### Fișierul cu instrucțiuni: `assistant_intent_triggers.mjs` (nou)

Hartă declarativă de trigger-e, cu sinonime bogate, tolerante la diacritice și typo-uri, RO + EN:

| Trigger | Exemple de formulări acceptate (orice formulare naturală) | Efect automat |
|---|---|---|
| **Tabel** | „fă-mi un tabel”, „într-un tabel”, „sub formă de tabel”, „table”, „side by side”, „comparație pe coloane” | tabel markdown complet obligatoriu în răspuns |
| **Exhaustiv** | „toate modelele/variantele/ofertele...”, „lista completă”, „all options”, „every model”, „nu te limita” | listă completă a tot ce e confirmat în surse, fără exemple trunchiate, fără rânduri inventate |
| **Criterii (filtru ferm)** | „sub 5000€”, „până în 10.000 de lei”, „maxim 3000”, „între 2000 și 5000”, „de la 2000 în sus”, „under 5k”, „din 2020 încoace” | **exclude orice nu corespunde** (max/min/interval preț cu RON/EUR/USD/GBP; an); ce nu trece de filtru nu apare în răspuns |
| **Comparație** | „compară X cu Y”, „care e mai bun”, „vs”, „diferența dintre” | organizare comparativă, aceleași criterii pentru fiecare variantă |
| **Surse** | „cu surse”, „link”, „unde găsesc” | atribuire sursă per fapt verificabil |

### Integrare

- **`answer_focus.mjs`**: trigger-ele (tabel / exhaustiv / criterii / comparație) forțează modul `research_report` (2.300 tokens, 2.600 pentru liste exhaustive) — răspunsul complet primește spațiu din orice formulare.
- **`backend.js` (v214)**:
  - `detectAnswerDirectives(message)` în pipeline;
  - **criteriile se duc direct în query-urile de căutare** („preț sub 5000 EUR”) — căutarea respectă din start filtrul;
  - blocul `DIRECTIVELE UTILIZATORULUI` se adaugă la instrucțiunile de sistem: tabel obligatoriu, listă exhaustivă, **„aruncă la o parte ORICE rezultat care nu corespunde criteriului — nu îl include nici măcar cu mențiuni”**, fără inventări, **„fără să-i ceri reformulări” niciodată**.
- Anti-fabricare neschimbat (lotul anterior): „neconfirmat” în locul cifrelor inventate.

## Teste (locale, rulate în acest lot cu acceptul pentru lot — PASS)

- **`tests_assistant_intent_triggers.mjs` (nou, 8 grupuri):** trigger-e de tabel din 10 formulări; exhaustive din 12 formulări (inclusiv „toate modelele de...” cu articol atașat; fără fals pozitiv pe „toată lumea”); criterii preț max/min/interval + RON/EUR/USD + an; comparație/surse; contractul blocului de directive (hard-filter, anti-inventare, „niciodată reformulări”); fragmentul de query filtrat; forțarea `research_report` (2300/2600) cu păstrarea chat-ului ușor; wiring backend + versiuni.
- **Regresie completă:** toate cele **22 de teste `tests_assistant_*`** (incl. răspunsuri/plan/intenție/vehicule/știri), `tests_response_quality` + `tests_response_intent`, `tests_recipe_pagination_relevance`, `tests_translation_engine_current`, `tests_frontend_boot_syntax`; catalog UI regenerat + `--check`; Android preview + `check_android_ro_exam_assets` **PASS (UI 1.0.188)**.

## Regula de testare (conform corecției utilizatorului)

- **Interzis:** orice test/rulare automată, independentă, fără acceptul nostru explicit (workflow-uri CI automate, cron, rulări programate în background).
- **Normal și necesar:** testele locale, rulate de noi în loturi, anunțate în raport — cum s-a făcut în acest lot.
- Fără APK/deploy fără cerere explicită (neschimbat).

## Fix-uri din capturile live de pe dispozitiv (7 dec. 2026, 21:02–21:05) — API v215

Utilizatorul a testat live (APK 502003 / UI 1.0.182 + backend vechi deployed) și a trimis 6 capturi cu două căutări de mașini UK. Problemele observate și fixate în sursă:

| Problema din capturi | Fix (v215) |
|---|---|
| Lista 2: 20 de modele faimoase (BMW/Mercedes/Audi…) toate cu **exact 2.500£** și „anul de producție necunoscut” — umplere inventată a unei liste exhaustive | **List honesty:** „never pad a list to look complete”; un element = listare reală verificată, nu nume de model gol; **prețuri identice repetate = semnal de fabricație** → rândurile se șterg; „unknown year” masiv = fabricație |
| Lista 1: 9 din 10 prețuri la exact 1.200£ | Fiecare rând trebuie să aibă criteriul (prețul propriu) **verificat individual**, nu un preț uniform repetat |
| Text de umplutură („prețurile pot varia”, „contactați vânzătorul”, „înainte de a prezenta lista…”) | Boilerplate interzis **explicit**, cu aceste fraze incluse pe lista neagră |
| „Puteți descărca lista… butonul Descarcă PDF” — buton inventat | **Fără referințe la butoane/descărcări/funcții UI** care nu există în răspuns |
| Descrieri în engleză într-un răspuns românesc („Timing belt changed”) | Răspuns **integral în limba conversației**, valorile citate din surse se traduc |
| Final tăiat („Vă rog să…”) | „Încheie cu o propoziție întreagă: scurtează secțiunile anterioare în loc să tai la mijloc” |
| Listă în proză numerotată, fără tabel | La liste comparative produse/mașini/prețuri: **tabel markdown compact** (Model \| An \| Specificații \| Preț \| Sursă) — adăugat în blocul de directive |
| Fără paginare în fereastră | Paginarea există în cod (UI 1.0.187+) dar **nu e pe dispozitiv** — capturile confirmă APK vechi; e nevoie de build APK nou + deploy backend (cu acceptul utilizatorului) pentru verificarea efectivă |

Teste: `tests_assistant_intent_triggers` (extins: red-flag prețuri uniforme, tabel compact la exhaustive) + `tests_assistant_answer_depth` (extins: 6 regex-uri pentru noile reguli) + regresie completă 24 de teste + catalog + Android (UI 1.0.189) — PASS.
