# România — limitele etapei universitare aprobate

## Decizia utilizatorului

Etapa privește o selecție de instituții mari din România și programe relevante din **șase domenii**, nu toate facultățile sau specializările:

1. Informatică
2. Drept
3. Medicină
4. Arhitectură
5. Litere / Literatură
6. Studii economice

Literele și studiile economice au fost adăugate explicit după lista inițială de patru domenii. Decizia nu elimină pregătirea literară pentru Evaluarea Națională și BAC. Nu restrânge automat catalogul altor țări.

## Ce este implementat acum

`university_ro_scope.mjs` delimitează selectorul de **admitere** pentru România la cele șase domenii. În catalogul existent, eticheta generală „Umaniste” devine aici „Litere / Literatură”, fără a include automat Istoria. Arhitectura nu include automat Designul. Programele internaționale și datele lor nu sunt șterse.

Programele afișate în această primă delimitare sunt cele deja existente în catalog: Informatică/Inginerie software, Drept, Medicină, Arhitectură, Litere, Economie/Administrarea afacerilor. Aceste nume sunt opțiuni de selecție, **nu dovada existenței unui program cu acest titlu la fiecare instituție și nici a acoperirii lui**. Specializări economice suplimentare se adaugă numai după identificarea programului și a cerințelor instituției.

Nu a fost încă finalizată selecția instituțiilor mari și nici auditată fiecare înregistrare istorică din catalog. Această schimbare de selector nu certifică admiterea 2027, cursurile sau bibliografiile.

## Cum se construiește lista restrânsă

- Se aleg instituții și programe concrete, nu toate combinațiile posibile instituție × domeniu.
- „Mari” și „căutate” sunt criterii de prioritizare ale utilizatorului, nu un clasament statistic deja demonstrat. Nu publicăm afirmații despre popularitate fără surse.
- Pentru fiecare intrare: numele instituției/facultății, denumirea exactă a programului, forma/limba de studiu când schimbă cerințele, tipul examenului, sesiunea/cohorta și documentele oficiale aplicabile.
- **Admitere:** regulament, probe obligatorii/opționale, tematică/bibliografie și barem/model, dacă există. Nu se extrapolează de la alt program sau alt an.
- **Examen de curs:** an/semestru, disciplină și fișă/bibliografie; nu se confundă cu admiterea.
- **Licență/finalizare:** regulamentul și tematica formei respective de finalizare; nu se presupune că sunt identice cu examenele de curs.
- Atelierele generale existente pot rămâne accesibile ca metodă, fără a ține loc de pregătire verificată pentru un examen universitar.

## Ordinea imediată și limitele livrării

Se păstrează modificările deja realizate pentru literatura școlară și examenele România. Nu se abandonează restanțele lor pentru a extinde toate cele șase domenii simultan. Urmează inventarul restrâns al instituțiilor și surselor, cu stări distincte „candidat”, „sursă identificată”, „cerințe confruntate” și „material implementat/testat”.

Nu se declară etapa completă și nu se livrează un APK doar pentru schimbarea acestei liste. Ultimul APK livrat rămâne 502002/UI1.0.181 până la o livrare nouă verificată. Fără teste AI live sau rutine consumatoare de neuroni fără acord explicit pentru rularea respectivă.

## Actualizare — bibliografii contextuale

Prima selecție de directoare de surse este acum integrată în selector și în noua secțiune de bibliografie: UBB Informatică, UB Drept, UMF Iași Medicină, UAUIM Arhitectură, UB Litere, ASE (două programe economice). Lista nu certifică integral cerințele 2027 și nu reprezintă toate instituțiile mari din țară. Bibliografiile confruntate, recomandările și lipsurile sunt documentate separat în `EXAM_BIBLIOGRAPHY_2026-12-06.md`.
