# Bibliografie contextuală — România

> **Actualizare:** starea curentă este în `EXAM_RO_2027_ALIGNMENT.md`: **50 referințe / 45 URL-uri**, programe individuale pentru 9 discipline BAC, variante proprii distincte real/umanist, 17 fișe de autori, actualizarea admiterii Litere/ASE și resurselor UBB/UMF. Secțiunile de mai jos consemnează **prima etapă** (23/20), nu starea finală. Consultarea UTC raportată de instrument este 2026-12-07, distinctă de data sesiunii. Nu există APK nou.

## Cererea și implementarea

Utilizatorul a cerut bibliografii cu linkuri valabile, după programul facultății ales pentru admitere, și aceeași facilitate pentru BAC / Evaluarea Națională. Limita universitară rămâne lista de șase domenii aprobată, nu toate specializările.

Implementat în `exam_bibliography_data.mjs`, `exam_bibliography.mjs`, selectorul instituțiilor și `exam_ui.mjs`:

- Buton **„📚 Bibliografie și aprofundare”** în spațiul de pregătire RO pentru BAC, EN VIII și admitere. La admitere apare și înainte de alegerea materiei, după instituție/program.
- **23 de referințe, 20 de URL-uri distincte**, cu conținut consultat la 6 decembrie 2026. Sunt metadate și linkuri, nu cărți copiate în aplicație.
- Grupuri distincte: documente oficiale, bibliografie indicată de instituție, recomandări ale instituției, aprofundare suplimentară. Un dicționar sau o operă aleasă pentru studiu nu devine automat lectură obligatorie.
- Filtrare după țară, tip de examen, program, instituția selectată și profil BAC. Bibliografia de admitere nu este reutilizată drept bibliografie de curs/licență.
- Anul de referință și data consultării rămân vizibile. Materialele din alt an nu certifică sesiunea selectată. Referințele 2027 nu sunt automat regulamente aprobate.
- Acces explicit: pagină publică, document public sau **numai citare bibliografică**. În ultimul caz, linkul duce la sursa care numește cartea, nu la textul integral. Se recomandă biblioteca sau accesul legal; nu se inventează PDF-uri gratuite.
- Lista se poate deschide în cititorul paginat existent, cu funcțiile sale de export. Lista de linkuri este disponibilă și offline, însă paginile externe necesită internet. Nu se fac verificări automate sau cereri AI la deschidere.

## Prima selecție instituțională

| Context selectabil | Referințe și limite |
|---|---|
| UBB Cluj, FMI, Informatică | Consultațiile și materialul public „Algoritmi care lucrează cu tablouri unidimensionale” pentru pregătirea 2027. Material de aprofundare, nu regulament/bibliografie completă. |
| UB, Drept, IF în română | Pagina 2026 și cele trei documente de tematică/bibliografie: Română, Economie, Gândire critică. Nu se extrapolează la ID, engleză sau altă facultate. Economia nu are încă un modul complet de pregătire în aplicație. |
| UMF Grigore T. Popa Iași, Medicină | Referința admiterii 2026 pentru anul universitar 2026–2027. Bibliografia de Anatomie și referințele de Chimie organică; alternativa Fizică și toate excluderile se consultă în sursa instituției. Nu este certificare 2027. |
| UAUIM, Arhitectură în română | Regulament 2026 și anexa 3, explicit „bibliografie cu caracter orientativ, recomandată”. Titlurile nu sunt etichetate ca obligatorii. |
| UB, Litere, LLR / limbă modernă | Pagina de admitere licență și acces la ghid/regulament. Bibliografia de concurs nu este confirmată aici; nu inventăm o listă de romane pentru admitere. |
| ASE, Economie și comunicare economică în afaceri | Program identificat în oferta publicată; pagina anunță că informațiile despre concursul 2027–2028 se publică după aprobarea regulamentului. Bibliografia de concurs rămâne neconfirmată. |
| ASE, FABIZ, Administrarea afacerilor în engleză | Aceeași delimitare de regulament; nu primește bibliografia de la Drept UB sau de la alt program ASE. |

Înregistrările noi din selector sunt **directoare de surse**, nu reguli noi de concurs certificate. Înregistrările istorice anterioare pentru Medicină Iași/Cluj sunt păstrate. Pentru Cluj nu se substituie automat bibliografia Iași; este afișată lipsa mapării bibliografice.

## BAC și EN VIII

- BAC: pagina ministerului și indexul oficial al programelor pe discipline din arhiva **2024**, cu etichetare de arhivă. Pentru Română: programele real/uman verificate anterior prin ordinul BAC 2026, DOOM3 și lecturi suplimentare autentice. Profilul ales filtrează programa; pentru profil necunoscut se afișează ambele domenii de aplicare, fără certificare.
- EN: pagina oficială EN VIII. La Română se adaugă DOOM3 și reproduceri Wikisource pentru lectură suplimentară, nu titluri unice impuse de examen.
- La alte materii, facilitatea oferă deocamdată sursele generale ale examenului și avertizează că bibliografia pe capitole trebuie completată. Nu prezentăm portalul ministerului drept bibliografie exhaustivă.
- Nu se certifică prin această funcție programa EN/BAC 2027 sau fidelitatea simulării EN existente.

## Controlul linkurilor și al conținutului

Sursele URL și constatările sunt păstrate în datele de authoring. Verificarea a inclus conținutul paginii/documentului, nu doar faptul că un URL răspunde:

- URL-ul aparent de admitere `https://drept.unibuc.ro/Admitere-licenta-s149-ro.htm` returnează o pagină de revistă juridică; **exclus**. Se folosește pagina reală `https://drept.unibuc.ro/Admitere-2026-s1528-ro.htm` și PDF-urile identificate acolo, confruntate separat.
- `https://manuale.edu.ro/` nu a putut fi verificat (eroare HTTP 500); **nu** a fost etichetat drept link valid în noua listă.
- Rutele de modele EN/BAC 2026 de pe `subiecte.edu.ro` nu au putut fi descărcate; nu au fost introduse între noile resurse „content-reviewed”. Linkurile din alte module preexistente nu sunt declarate reverificate prin această lucrare.
- Broșura ASE 2027 nu a putut fi extrasă; noua listă leagă pagina oficială licență consultată efectiv, nu pretinde că a confruntat broșura.
- Disponibilitatea la data consultării nu garantează că site-ul nu va muta ulterior pagina. Nu se ascunde acest lucru și nu se lansează scanări automate în fundal.

## Teste și livrare

PASS local:
- `node tests_exam_bibliography.mjs`: schemă, 23 de resurse, izolarea instituției/programului/profilului/materiei, lipsuri explicite, categorii și drepturi de acces, serializare browser.
- `node tests_university_admissions.mjs`, `tests_university_ro_scope.mjs`, `tests_exam_curriculum_europe.mjs`, `tests_frontend_boot_syntax.mjs`, `tests_literature_ro_alignment.mjs`, `tests_education_review_2026.mjs`.
- Frontend Worker dry-run și verificarea numelor funcțiilor serializate: PASS, fără deploy.
- Chromium pe bundle compilat: `tests_exam_bibliography_browser.mjs` la **360/390/430 px**, cu alegerea efectivă Drept UB din selector, filtre, avertismente, linkuri, cititor/export și lipsuri; **0 cereri AI**.
- Regresiile browser pentru alinierea literaturii și hubul de examene: PASS, servicii simulate, fără AI live.

Nu există încă APK nou sau deploy. Ultimul APK livrat rămâne 502002/UI1.0.181. Bibliografiile sunt o funcție implementată și testată în sursă; remedierea curriculară completă rămâne deschisă, inclusiv programa 2027, acoperirea tuturor materiilor și modelul oficial EN.
