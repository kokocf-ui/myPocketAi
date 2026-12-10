# Asistentul Personal — research amplu, răspunsuri structurate, tabele și paginare

**Data:** 7 decembrie 2026 · **UI 1.0.187** · **API v213** · fără APK, fără AI live (testare structurală)

## Ce a cerut utilizatorul

1. Căutările asistentului să fie **mult mai ample**.
2. Răspunsurile **detaliate și bine structurate**, „nu vorbe în gol”.
3. **Tabele** când se cer date (ex. comparație de produse/mașini).
4. **Zero invenții**: fără cifre/prețuri/specificații născocite ca să pară răspunsul mai amplu.
5. Răspunsurile lungi (text sau tabele) prezentate în **ferestre paginate**.

## Ce s-a implementat

### 1. Căutare amplificată, bounded (`backend.js`, API v213)

- Mecanism nou `researchDetailQueries` (maxim 2 interogări extra per cerere, pe lângă cea principală):
  - întrebările de **produse/comparație/comerț/mașini/prețuri** rulau deja o singură interogare; acum adaugă „specificații tehnice date detaliate comparație” și „prețuri oferte recenzii păreri” (sau echivalentul în limba conversației);
  - asistența practică își păstrează dubla căutare existentă (pași/materiale/unelte/specificații), integrată în același mecanism.
- **Tavily** rulează interogările de adâncime în paralel cu cea principală (merge + dedupe, ca înainte).
- **Exa** își lărgește rezultatele de la 6 la **10** când interogările de adâncime sunt active.
- Toate rămân **bounded** (maxim 3 căutări per cerere) — costul pe request nu explodează.

### 2. Buget de răspuns pentru research (`answer_focus.mjs`)

- Mod nou **`research_report`** (2.300 tokens) pentru întrebări de produs/comparație/preț/cercetare (mașini, electronice, „care merită”, „compară”, oferte) — răspunsul complet primește spațiu, nu un teaser.
- Chat-ul simplu rămâne la bugetele mici existente (320–768).

### 3. Instrucțiuni de sistem „ANSWER DEPTH, TABLES AND HONESTY” (ro + en)

- răspuns complet structurat: răspunsul direct în prima propoziție → secțiuni cu titluri scurte bolduite sau pași numerotați → concluzie/următor pas;
- **tabel markdown** (`| coloană | ... |` + separator `|---|`) ori de câte ori datele sunt natural tabulare (produse, prețuri, specificații, orare, opțiuni), cu coloane potrivite subiectului (ex. Model | Specificații cheie | Preț verificat | Sursă);
- celulă necunoscută = **„neconfirmat”**, niciodată o valoare inventată; interzis explicit: prețuri, ani de fabricație, versiuni, dotări, specificații, date, statistici, surse născocite;
- interzise: introduceri generice, concluzii de umplutură, repetarea întrebării, fraze goale „doar ca să pară cuprinzător”;
- estimările se marchează ca estimări; faptele din dovezi se separă de cunoștințele generale de domeniu.

### 4. Ferestre paginate pentru răspunsuri lungi (UI)

- Modul nou **`assistant_answer_pages_ui.mjs`**: `parseAnswerPages` împarte orice răspuns lung (≥1.600 caractere sau ≥30 de linii) în **pagini pe blocuri de conținut** (paragraf = bloc; un tabel întreg rămâne nedespărțit, chiar dacă depășește ținta de pagină); titlul paginii vine din heading-ul secțiunii („**Titlu**” sau `# Titlu`).
- `renderAnswerPages` în **answer-reader** (fereastra de citire existentă pentru răspunsuri lungi): navigare „← Anterioara / Următoarea →”, contor „Pagina X din Y”, butoane de secțiuni scrollabile orizontal, fiecare pagină începe sus; auto-scroll-ul (citirea automată) se dezactivează la conținutul paginat (ca la rețete).
- Bula de chat păstrează preview-ul de 4 linii + butonul „Citește” — deschide direct fereastra paginată; tabelele markdown din bule se randau deja (`.assistant-list-table`), se păstrează.
- Rețetele multi-plată își păstrează propria lor paginare (`renderRecipePages` are prioritate).

## Teste (toate locale, PASS)

- **`tests_assistant_answer_depth.mjs`** (nou, 8 grupuri): praguri de paginare, titluri de secțiuni, tabel mare nedespărțit (16 linii într-o singură pagină), ordinea paginilor, scriptul de navigare, modul `research_report` (comparații/preț/vehicule), wiring backend (interogări amplificate, `|---|`, anti-fabricare, Exa 10, Tavily depth, API v213), wiring frontend (`answerPaged`, `!answerPaged`, UI 1.0.187).
- Regresii: toate cele **20 de teste `tests_assistant_*`** (inclusiv `table_render`, `self_improvement`, `pdf_vehicle`), `tests_recipe_pagination_relevance`, `tests_response_quality`, `tests_response_intent`, `tests_frontend_boot_syntax`, `tests_window_nav`, `tests_ui_polish`, `tests_translation_engine_current` (reparat: eticheta de versiune nu mai e încuiată pe un număr fix, se compară cu `APP.version`), `tests_exam_engine` (52 de bănci) + snapshot Android `check_android_ro_exam_assets` (UI 1.0.187).

## Limite explicite

- **Regula de testare (corectată după precizarea utilizatorului):** interzise sunt rulările automate, independente, fără acceptul nostru (CI automat, cron, background) — testele locale rulate în loturi sunt permise. Verificarea efectivă pe generare (căutări ample în practică, tabele, absența invențiilor) se face la următorul test pe dispozitiv cu AI, cu acceptul pentru acel lot.
- Ferestrele paginate acoperă răspunsurile generale și cele cu tabele; fluxurile specializate (listări vehicule, știri, hărți) își păstrează prezentările proprii.
- Tabelele foarte late derulează orizontal în bulă (limita de lățime a ecranului).
