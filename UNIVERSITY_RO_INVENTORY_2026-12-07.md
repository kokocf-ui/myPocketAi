# Inventar universitar România — instituții mari, stări explicite

Dată: 2026-12-07 (ceas UTC al instrumentului de consultare, sesiunea 2026-12-07).
Delimitarea de domenii rămâne cea aprobată în `UNIVERSITY_RO_PRIORITY_SCOPE_2026-12-06.md`:
Informatică, Drept, Medicină, Arhitectură, Litere/Literatură, Studii economice.

## Stările folosite

- **candidat** — instituție propusă în selecția de instituții mari; sursa nu este încă identificată/confruntată.
- **sursă identificată** — pagina oficială există și a fost găsită; conținutul nu a fost confruntat cerință cu cerință.
- **cerințe confruntate** — criteriile de selecție publicate au fost citite și confruntate (pondere probe, acte, calendar); tematica de conținut poate rămâne incompletă.
- **material implementat/testat** — conținut de pregătire pentru contextul respectiv există în aplicație și este testat.

O stare nu certifică sesiunea viitoare: documentele 2026 rămân istorice pentru 2027 până la publicarea regulamentelor noi.

## Inventarul curent (12 contexte selectabile + 2 candidați)

| Instituție / program | Stare | Cerințe confruntate (rezumat) | Resurse în bibliografie |
|---|---|---|---|
| UBB Cluj — FMI — Informatică | cerințe confruntate | tematica 2025 (anexa 3B), culegeri 2026 gratuite, consultații 2027 | ubb-prep, ubb-vectors, ubb-syllabus, ubb-computing-book, ubb-math-book |
| UB București — Drept IF română | cerințe confruntate | tematici/bibliografii 2026: Română, Economie, Gândire critică | law-home, law-ro, law-econ, law-logic, doom |
| UMF Iași — Medicină | cerințe confruntate | metodologie 2026: Anatomie + Chimie organică/Fizică, ediții și excluderi | iasi-rules, iasi-biology, iasi-chemistry, iasi-physics |
| UAUIM București — Arhitectură | cerințe confruntate | regulament 2026, anexa 3 bibliografie orientativă | arch-home, arch-rules, arch-books |
| UB București — Litere LLR | cerințe confruntate | ghid 2026: dosar, (BAC + română)/2, fără probă de literatură | letters-home, letters-guide, letters-reading |
| ASE — Economie și comunicare | cerințe confruntate | metodă informativă 2027: eseu + 70/30; fără probă Economie/Matematică | ase-home, ase-method |
| ASE — FABIZ engleză | cerințe confruntate | aceeași metodă + competență lingvistică; modele MEFC | ase-home, ase-method, ase-language, ase-english |
| UBB Cluj — Drept IF | **material implementat/testat** | probă raționament logic 50% + media BAC 50%; 60 grile/60 min; subiecte+bareme publicate (orientativ) | ubb-drept-home |
| UBB Cluj — Litere | cerințe confruntate (2026) | scrisoare de intenție Admis/Respins + 50% BAC + 50% liceu | ubb-litere-home |
| UAIC Iași — Informatică | **material implementat/testat** | test grilă 3h mate SAU info (C/C++), 50% + 25% + 25%; subiecte+bareme oficiale 2026 | uaic-info-home |
| UNST POLITEHNICA — ACS, CTI | **material implementat/testat** | P1 Matematică + P2 Fizică/Informatică, grilă; sesiuni martie/iulie; programe analitice în regulament | upb-cti-home |
| UVT Timișoara — Informatică | **material implementat/testat** | probă scrisă mate/info 3h, grilă 20–30 probleme pe programa BAC; media ≥ 6, proba ≥ 5 | uvt-info-home |
| UMF Iuliu Hațieganu Cluj — Medicină | **candidat** (material de antrenament disponibil) | presă secundară 2026: teză unică 2h Biologie + Chimie organică, grilă A–E, computerizat; pagina oficială umfcluj.ro nu a putut fi confruntată; nu i se atribuie resurse „confruntate” | — |
| UMF Carol Davila București — Medicină | **cerințe confruntate** (material de antrenament disponibil) | comunicat oficial + Regulamentul de admitere (Senat 22.01.2026) + Tematica oficială a Facultății de Medicină 2026, confruntate direct din umfcd.ro: probă grilă; Biologie obligatorie (manual cl. XI, Corint, OMEC 4742/2006) + Fizică SAU Chimie organică (60+40 de întrebări); bibliografia de chimie: Vlădescu cl. X cap. 1–4 + Alexandrescu C1 cl. XI cap. 1–5 | umfcd-home, umfcd-tematica-2026, umfcd-regulament-2026 |

## Materiale de pregătire implementate (7 decembrie 2026, 2 loturi)

Șase bănci de antrenament originale (`public/education/exams/RO/university-*.json`, în fluxul Admitere → domeniu → program → universitate → materie), cu micro-lecții pe capitole și **două modele de lucru fixe (Modelul 1 și Modelul 2) a câte 24 de itemi fiecare**, dintr-un bazin de 48 de itemi per bancă (prima jumătate din fiecare capitol în Modelul 1, a doua în Modelul 2):

- **`university-philosophy` — Raționament logic (Admitere Drept UBB)**: 48 de itemi grilă pe cele două tipare din subiectele publicate (jocuri logice/ordonare, grupări, silogisme, propoziții); model redus de 24 de itemi/32 de minute față de reperul oficial 60/60.
- **`university-computing` — Informatică (UAIC/UVT)**: 48 de itemi C/C++ (expresii, control, vectori, algoritmi, complexități); reper oficial: grilă 3h cu cod C/C++ (UAIC) sau 20–30 grile pe programa BAC (UVT).
- **`university-math` — Matematică (UAIC/UPB P1/UVT)**: 48 de itemi pe tiparele subiectului oficial UAIC 2026 (complexe, logaritmi, funcții, matrice/vectori, limite, derivate) și ai probei P1 UPB (Algebră și Analiză).
- **`university-physics` — Fizică (UPB P2)**: 48 de itemi pe temele variantelor „Fizică F” (mecanică, termodinamică, electricitate, optică); P2 se dă la alegere în locul Informatică.
- **`university-biology` — Biologie (probele UMF Cluj/Iași/Carol Davila)**: 48 de itemi pe programa de bacalaureat (celulă, genetică, anatomie, ecologie/botanică + recapitulare); modele de 24/40 de minute; reper oficial: UMF Iași 120 itemi/120 min (biologie obligatorie 80), UMF Cluj teză unică 2h cu chimie organică.
- **`university-chemistry` — Chimie organică (probele UMF Cluj/Iași/Carol Davila)**: 48 de itemi (hidrocarburi, compuși cu oxigen/azot, polimeri/glucide + recapitulare); modele de 24/40 de minute; reper oficial: UMF Iași manual cl. X (40 itemi la alegere între chimie organică și fizică), UMF Cluj teză unică 2h cu biologie.

Toate băncile sunt marcate `review-pending`, cu itemi ORIGINALI, legături către paginile oficiale și subiectele publicate, și avertisment explicit că nu sunt subiecte oficiale și nu certifică sesiunea 2027.

## Reguli păstrate

- Fiecare context are resursele lui; nu se transferă bibliografia Iași la Cluj sau a UBB la UAIC/UPB/UVT.
- Admiterea rămâne distinctă de examenele de curs și de licență; un criteriu de selecție citat nu este tematica completă a probei.
- Paginile noi (UBB Drept/Litere, UAIC, UPB, UVT) au conținutul confruntat la 2026-12-07 (cerințe: pondere probe, acte, calendar); nu se promite disponibilitatea permanentă a linkurilor.
- UMF Cluj rămâne „candidat” fiindcă pagina oficială nu a putut fi deschisă la verificare; nu i se atribuie resurse „conținut confruntat” și nu i se copiază bibliografia Iași.
- Stările sunt afișate în „Bibliografie și aprofundare” („Stadiu inventar”), cu sursa și anul fiecărui document.
- Nu se inventează rankinguri, tematici de concurs sau aplicabilitate 2027; materialele ASE/UBB rămân informative până la regulamentele noi.

## Ce rămâne de făcut

1. ~~Confruntarea paginii oficiale UMF Cluj când este accesibilă (umfcluj.ro și cdn.umfcluj.ro nu au putut fi deschise la verificare); apoi resurse proprii și starea „cerințe confruntate”.~~ **RENUNȚAT DEFINITIV la cererea utilizatorului (2026-12-07)** — pagina nu a putut fi accesată niciodată la verificare; obiectiv închis ca renunțare (nu ca finalizare), intrarea `umfcluj-medicina` rămâne „candidat”. ~~UMF Carol Davila: confruntarea materiilor și a ponderii din metodologia de admitere~~ **REZOLVAT 2026-12-07**: Regulamentul (Senat 22.01.2026) și Tematica oficială 2026 confruntate direct din umfcd.ro — Biologie obligatorie + Fizică SAU Chimie organică (60+40 de întrebări grilă), bibliografii cu manuale și capitole exacte (`umfcd-tematica-2026`, `umfcd-regulament-2026`; intrarea a urcat la „cerințe confruntate”).
2. ~~Programele analitice detaliate ale probelor: Anexa XI a regulamentului UPB (AAM, Fizică, Informatică)~~ **REZOLVAT 2026-12-07**: Anexa XI-4 (Informatică) confruntată integral din `upb.ro/.../Informatica.pdf` (11 capitole: algoritmi, Pascal sau C, tipuri structurate, fișiere, complexitate, recursivitate, backtracking, combinatorică, grafuri; urmează programa de bac OMECTS 4800/2010 anexa 2); cuprinsul complet al Anexei XI (XI-1 AAM, XI-2 Fizică, XI-3/XI-4 Informatică, XI-4 BAFU) confirmat în regulamentul 2026. ~~tematica logică UBB rămâne de completat~~ — culegerea oficială de grile mate 2026 și pagina de informatică sunt confirmate (`ubb-fmi-math-2026`, `ubb-fmi-info-2026`); rămâne doar detalierea tematicii logice pentru Drept din subiectele publicate.
3. Extinderea la alte programe economice (Cibernetică, Contabilitate, Marketing) numai după identificarea programului și a cerințelor.
4. Actualizarea la regulamentele 2027 la publicare; starea „material implementat/testat” se acordă numai după conținut efectiv în aplicație și teste (acordată la 7 decembrie 2026 pentru cele patru contexte cu bănci de antrenament din primul lot; cele două contexte UMF au material, dar rămân la stările „sursă identificată”/„candidat”).
5. ~~Variante fixe suplimentare pentru probele de admitere (acum: un model de lucru per bancă; bazine: 32 de itemi la primele patru bănci, 40 la băncile UMF).~~ **REZOLVAT 2026-12-07 (lot 4)**: toate cele șase bănci au acum două modele fixe (Modelul 1/Modelul 2, 24+24 itemi) dintr-un bazin de 48; culegerea oficială de grile mate UBB 2026 și pagina de informatică sunt în bibliografie (`ubb-fmi-math-2026`, `ubb-fmi-info-2026`).
