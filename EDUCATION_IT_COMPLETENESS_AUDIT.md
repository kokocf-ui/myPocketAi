# Audit completitudine educație — Italia (IT)

Dată: 29.11.2026. Obiectiv: materia pentru Italia, completă la același standard
cu România, Anglia, Republica Moldova și Franța — „după programă, manuale, clase specifice țării”.

## Inventar înainte de intervenție

| Materie | Stare înainte | Verdict |
|---|---|---|
| Matematică | track complet Primaria 1–5, Secondaria I 1–3, Secondaria II 1–5 + Laurea (Batch 3, 2026-11-23), surse Indicazioni Nazionali | completă |
| Examene | esame-primo + maturita + universitate existau, dar cu chei-literal „3 Secondaria I”/„5 Superiore” care nu se potriveau niciodată cu ID-urile reale de an (M3/S5) | chei reparate |
| Literatură | verificată Primaria 1–5 + Secondaria I 1–3 (sursă D.M. 221/2025 normattiva); Secondaria II neverificată onest | păstrată + gol documentat |
| Istorie/Geografie | doar capitolul general (13 unități generice), zero clase specifice, fără sursă | gol → construit |

## Surse oficiale verificate (extrase din documente, nu presupuse)

- **Primul ciclu** — Indicazioni nazionali per il curricolo, **D.M. 9 dicembre 2025 n. 221**
  (G.U. Serie generale n. 21 del 27.01.2026, normattiva 26G00021):
  - Primaria: „l'insegnamento della storia vera e propria inizia il III anno”; P1–P2 =
    familiarizare cu dimensiunea timpului (succesiune, contemporaneitate, durată).
    Obiective „al termine della classe terza” (profunditatea timpului, primele culturi,
    civilizațiile mediteraneene și Vicinul Orient). Obiective „al termine della classe
    quinta” (fapte istorice italiene/europene, **codificarea lui Giustiniano**,
    **expansiunea islamică**, hărți geostorice cu date).
    Geografie: clasa III — lectură hărți cu legendă la scară locală/italiană, geografia
    fizică italiană, peisaj/teritoriu, Italia în Europa/Mediterana; clasa V — cartografie
    pe planisfere/hărți regionale, geografia fizică europeană și mondială, puncte
    forte/de slăbiciune ale teritoriului.
  - Secondaria I: competențe + obiective „al termine della classe terza” (nexuri interne,
    specificitate vs actualitate, hărți geostorice; orientare cu hărți digitale/busole/
    coordinare; transcalaritate; cartografie istorică și tematică; organizare teritorială).
  - Fazele de aplicare (circolare 2026): clasa I primar + primul an de secondaria I urmează
    IN 2025 din 2026/27; celelalte cohorte rămân pe IN 2012 (D.M. 254/2012) până la
    schimbarea treptată — nota onestă păstrată în module.
- **Licee** — **D.M. 7 ottobre 2010 n. 211**, profilo unico „Storia e Geografia”
  (indire.it, PDF integral verificat):
  - Storia primo biennio (S1–S2): civiltà antiche e altomedievale — Vicinul Orient,
    civiltà giudaica, Grecia, Roma, Cristianesimo, Europa romano-barbarică, societate/
    economie altomedievală, Biserica, nașterea Islamului, Impero e regni, particolarismo
    signorile e feudale + reflecția asupra fontelor (arheologie, epigrafie, paleografie).
  - Storia secondo biennio (S3–S4): formarea Europei, XI secol → pragurile 1900 (rinascita
    XI, puteri universale, comuni/monarchie, scoperte geografice, criza unității religioase,
    state moderne și absolutism, revoluțiile Sei-Settecento, Napoleone, Risorgimento,
    state-națiune, chestiunea socială, imperialism, dezvoltarea statului italian).
  - Storia quinto anno (S5): epoca contemporană — societatea de masă, era Giolitti, WWI,
    revoluțiile ruse, fascism, criza '29, nazism, Shoah și genocidurile secolului XX, WWII,
    războiul rece/ONU/SUA/URSS, Italia fascism→Rezistență→democrație republicană, UE,
    decolonizare, ascensiunea Chinei și Indiei, informatizare și globalizare.
  - Geografia: **doar primo biennio** (pianeta contemporaneo tematic+regional; paesaggio,
    urbanizzazione, globalizzazione, diversità culturali, migrazioni, demografia,
    economie-teritoriu; cartografie→GPS, indicatori statistici) — în trienniul liceal
    geografia nu e disciplină → S3–S5 rămân onest general-learning.
  - Notă de fazare: noile Indicazioni pentru licee sunt doar schemă de decret (CSPI
    iulie 2026, Cons. Stato n. 2070 din 20.11.2026) — **în 2026/27 rămâne în vigoare
    D.M. 211/2010**; nu atribuim reforma nefinalizată.

## Construit

1. `education_grade_lessons_it.mjs` — 171 capitole bilingve EN/RO (9 per clasă):
   Istorie P3,P4,P5,M1,M2,M3,S1,S2,S3,S4,S5 (11 clase) + Geografie P3,P4,P5,M1,M2,M3,S1,S2
   (8 clase), fiecare cu focus didactic; înregistrate în HG_SCHOOL_PLANS['IT'] + surse
   per clasă în HG_SCHOOL_SOURCES (normattiva D.M. 221/2025 pentru primul ciclu; indire
   D.M. 211/2010 pentru licee).
2. Istorie/geografie IT: `official-framework` pentru clasele acoperite; P1–P2 (istoria
   propriu-zisă începe în clasa a III-a per IN 2025) și geografia S3–S5 rămân onest
   `general-learning`.
3. Examene IT: cheile reparate la ID-urile reale de an — esame-primo pe „M3”,
   maturita pe „S5” (înainte nu se potriveau niciodată în picker).
4. Ghiduri de studiu offline: regenerate (975 generate, 0 nepotrivite, fără duplicate).
5. Raportul de acoperire regenerat; matricea actuală (după universitate): **199
   verified-framework / 658 grade-content unverified / 6671 general** (7528 combinații).

## Universitate (ciclu Bologna, ani I–III) — adăugat la cererea utilizatorului

- Scara „din clasele primare până la studii universitare” este acum completă: cele 5 țări
  finalizate (RO, GB-ENG, MD, FR, IT) au scări universitare per an în etapa advanced
  (Licență Anul I–III / BA-BSc Year 1–3 / Licence L1–L3 / Laurea anul I–III).
- **Italia**: `education_university_hg_europe.mjs` — Istorie și Geografie pe clasele de
  laurea **L-06** (D.M. 270/2004), cu domeniile disciplinare oficiale (SSD): L-ANT/02-03
  (storia greca/romana), M-STO/01-04 (medievale/moderna/Europa orientale/contemporanea),
  M-GGR/01-02 (geografia/geografia economico-politica); master-ul indicat spre LM-84
  Scienze storiche (D.M. 16.03.2007). Sursă: mur.gov.it.
- **RO/MD**: ARACIS / MECC (Bologna) — istorie (metodă/istoriografie → antichitate-medieval →
  modern-contemporan + disertație) și geografie (fizică/cartografie/SIG → umană/regională →
  aplicată + disertație); **GB-ENG**: QAA Subject Benchmark Statements (History/Geography);
  **FR**: cadrul ministerial de licence (enseignementsup-recherche.gouv.fr).
- Onestitate: planurile anuale aparțin universităților; marcajul `official-framework` se
  referă la cadrul național de ciclu/discipline, iar notele precizează că ordinea anuală
  e orientativă („ordine indicativo”/„planurile de învățământ sunt instituționale”).
- Matematica, științele și literatura IT aveau deja acoperire universitară
  (Banche matematica Laurea 1–3/LM 1; module știință universitare; literatură
  higher-education neverificată onest).

## Pregătirea pentru examene (esame-primo / maturita) — adăugată la cererea utilizatorului

- **Paritate cu RO**: traseul RO primește „testele cu rezolvare scrisă” din pachetele authored
  naționale; Italia primește acum același mecanism pentru **esame-primo** (subiectul „italiano”,
  clasa M3 = fine del primo ciclo):
  - pachet authored nou `public/education/literature/authored/IT/it-m3.json` — **10 secțiuni**
    (parcurs, înțelegere, narativ, poezie, dialog, vocabular, gramatică, producție, interpretare,
    verificare) în **limba italiană**, format tutor complet (9 etichete: theory/sample/worked +
    5 exerciții + 5 teste + steps + 5 răspunsuri per secțiune = 50 itemi originali);
  - înscris în catalogul national packs (`62 years → 63`), verificat de
    `scripts/build_literature_national_packs.mjs` (80 packs, același contract ca toate);
  - `exam_lesson_practice.mjs` — rută nouă `italyPractice()`: subiectul „italian” → literatură,
    se cuplează la catalogul authored și deschide workspace-ul de lecție (eduLessonWorkspace);
  - sursă citată: Indicazioni nazionali (normattiva D.M. 221/2025), competențele al termine
    del primo ciclo; status onest „original-independent-review-pending”.
- **Grilă de diagnostic „italiano”**: banca locală pentru subiectul `italian` înlocuită —
  cele 5 itemi generici de limbă străină („Ce înseamnă «buongiorno»”) erau greșiți pentru
  traseul de limbă maternă; acum **20 itemi originali în italiană** la nivel esame-primo
  (concordanza, struttura narrativa, figure retoriche, tipologie testuali, ecc.).
  Doar IT folosește subiectul `italian` (verificat în EXAM_SPECS), deci nicio altă țară
  nu pierde conținut.
- **Maturita**: rămâne onest fără pachet authored superior (Secondaria II nu are un program
  național prescriptiv per an); are însă grile pentru math/history/biology/chemistry/physics
  (băncile comune) + AI, și tracks reale în record (like FR bac).
- Teste: `tests_education_country_first.mjs` (seria italyPractice + catalog + format tutor +
  sursă normattiva) și `tests_exam_curriculum_europe.mjs` (banca italiană ≥20, id-uri
  esame-primo, fără diacritice românești, acoperă concordanza/narratore/argomentativ).

## Ce NU s-a atins (onestitate, la fel ca la celelalte țări)

- Literatura IT pentru Secondaria II 1–5 rămâne neverificată explicit (marcajele oneste
  rămân; verifcarea ar cere D.M. 211/2010 allegato „Italiano” + traseele per liceo).
- Științele IT rămân la standardul global all-50 (advisory onest; IN 2025 citează deja
  competențele integrate de științe; fizica ca disciplină separată în liceu depinde de
  traseu) — nu se pretinde altceva.
- Ordinea anuală (manuali): unde programa națională nu impune distribuția pe ani
  (triennii, biennii), notele precizează că distribuția e decisă de școală și că secvența
  cronologică e convențională de manuale.
- Fără APK până la finalizarea țării, la cererea utilizatorului.
