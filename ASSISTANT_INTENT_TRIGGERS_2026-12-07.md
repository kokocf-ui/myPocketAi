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
