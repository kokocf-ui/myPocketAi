# Educație — inventar reproducibil al acoperirii curriculare

Acest raport descrie registrele existente, nu certifică manuale complete, competențe ale elevilor sau verificare pedagogică. Reproduce-l cu `node scripts/audit_education_curriculum_coverage.mjs --markdown`. Anii universitari sunt incluși în matricea pe materii, dar nu în rutele școlare Literatura. Sursele și programele se pot schimba; nu deduce valabilitatea lor doar din existența unui link.

## Imagine de ansamblu

- Matematică: 816 pachete în 50 sisteme; auditul enumeră 832 trasee, 4 candidați anuali și 7 încadrări parțiale. Câmpul fullyApproved=0 este implicit în cod, nu un rezultat al verificării independente a fiecărui an și nu demonstrează că acoperirea generală lipsește.
- Fizică, Chimie, Biologie, Astronomie: 2711 pachete în total. Indicatorul fullyApproved=0 este stabilit implicit în cod, nu o măsurătoare a lipsei conținutului sau un audit al tuturor anilor. Materialele și notele comune rămân parțial în HTML și Worker.
- Matricea generală: 50 sisteme, 11 materii, 7645 selecții valide: 243 încadrări de tip cadru verificat, 670 cu conținut pe clasă neverificat și 6732 generale; 695 selecții fără unități. Clasificarea este cea a matricei, nu un audit complet al pachetelor sau al cititoarelor. Pentru Matematică și cele patru Științe, matricea atribuie eticheta generală prin construcție: aceste numere nu dovedesc lipsa acoperirii generale sau lipsa pachetelor.
- Literatura: 624 rute școlare. Auditul marchează implicit toate țările reviewed=false; aceasta nu dovedește că ele nu au fost revizuite, ci că auditul nu conține evidența unei aprobări individuale. Eticheta de material exact este un rezultat tehnic de rutare, nu o aprobare curriculară.

| Materie Științe | Sisteme cu pachet | Pachete școlare | Pachete universitare | Lecții în pachete | Flag implicit fullyApproved |
|---|---:|---:|---:|---:|---:|
| physics | 50 | 335 | 201 | 7383 | 0 |
| chemistry | 50 | 351 | 201 | 6600 | 0 |
| biology | 50 | 612 | 200 | 6087 | 0 |
| astronomy | 50 | 612 | 199 | 4613 | 0 |

## NL: inventarul pe materii și limitele rutelor

Inventarul de mai jos numără selecții, unități de plan și înregistrări de pachete din registrele aplicației pentru Groep 1–8, secundar și cele patru faze HBO/WO orientative; Matematica include și selecția separată VMBO4. O selecție sau o unitate nu dovedește un curriculum național complet. „Pachete/lecții” numără materialul din catalogul decuplat: unele lecții sunt originale în neerlandeză pe an/etapă, altele sunt generale; niciuna nu certifică singură o secvență oficială anuală. Pentru Istorie, Geografie, Informatică, Literatură, Limbi străine și Examene pot exista trasee inline fără pachete decuplate.

| Materie | Selecții | Selecții fără unități | Unități listate | Pachete / lecții în catalog | Statutul matricei |
|---|---:|---:|---:|---:|---|
| mathematics | 36 | 0 | 149 | 36 / 417 | general-learning 36 |
| physics | 18 | 0 | 105 | 18 / 133 | general-learning 18 |
| chemistry | 18 | 0 | 90 | 18 / 111 | general-learning 18 |
| biology | 18 | 0 | 92 | 18 / 130 | general-learning 18 |
| astronomy | 18 | 0 | 87 | 18 / 96 | general-learning 18 |
| history | 18 | 0 | 214 | 0 / 0 | general-learning 18 |
| geography | 18 | 0 | 214 | 0 / 0 | general-learning 18 |
| computing | 18 | 0 | 91 | 0 / 0 | general-learning 18 |
| literature | 18 | 0 | 172 | 0 / 0 | grade-content-unverified 18 |
| foreign_languages | 18 | 0 | 144 | 0 / 0 | general-learning 18 |
| exams | 18 | 18 | 0 | 0 / 0 | general-learning 18 |

- Matematica: există rute separate VMBO4-BB/KB/GLTL, HAVO4–5 Wiskunde A/B/D și VWO4–6 Wiskunde A/B/C/D. Pentru VMBO, HAVO A/B și VWO A/B/C se atașează paginile CvTE 2027; pentru fiecare rută se leagă titlul părților Getal & Ruimte 13e corespunzătoare anului, prin cuprinsul editorului. Lecțiile sunt originale și parțiale; Wiskunde D este școlar, fără syllabus CE separat.
- Fizică și Chimie au lecții originale în neerlandeză și repere tematice pentru anii/grupele afișate; ordinea rămâne o rută orientativă, nu o succesiune anuală oficială verificată.
- Biologie: 14 pachete școlare + 4 pachete universitare (18 total) și 130 lecții în catalog; material original în neerlandeză pentru Groep 1–8, V1–V3 și V4–V6. La primar/onderbouw, ruta este integrată sau organizată de școală; în bovenbouw, VMBO, HAVO și VWO au carduri de ani distincte, dar lecțiile comune rămân consultative. Secvența anuală și distribuția specifică filierei nu sunt verificate.
  - SLO: [kerndoelen primar](https://www.slo.nl/thema/meer/actualisatie-kerndoelen-examenprogramma/actualisatie-kerndoelen/mens-natuur/@25212/kerndoelen-primair-onderwijs/) · [kerndoelen VO](https://www.slo.nl/thema/meer/actualisatie-kerndoelen-examenprogramma/actualisatie-kerndoelen/mens-natuur/@25214/kerndoelen-voortgezet-onderwijs/) · [Mens en Natuur](https://www.slo.nl/thema/meer/actualisatie-kerndoelen-examenprogramma/actualisatie-kerndoelen/mens-natuur/). Acestea oferă obiective largi, nu o ordine anuală de Biologie; proiectul actualizat pentru Mens en Natuur nu este încă lege.
  - Trasee superioare: VMBO (V4), HAVO (V4, V5), VWO (V4, V5, V6); [Examenblad 2027 · Biologie](https://www.examenblad.nl/2027/vakken/exacte-vakken/biologie) este punctul de intrare către cerințele pe rută/cohortă, nu o distribuire comună a temelor pe ani.
- Astronomia rămâne un traseu școlar general; pachetele ei nu sunt prezentate ca aliniere la un syllabus național NL.
- Istorie și Geografie expun unități de plan, nu pachete de lecții naționale verificate. Informatică și Limbi străine au conținut general/orientativ. Literatura include acum materiale originale în neerlandeză pentru Groep 1–8 și VO jaar 1–6; acestea sunt orientative, în așteptarea revizuirii independente, nu programe anuale oficiale sau liste obligatorii de lecturi.
- Examene are zero unități în inventarul NL pentru toate selecțiile curente; selectorul disponibil nu trebuie confundat cu o bancă de examene NL.
- Pentru Matematică, selecțiile avansate păstrează anii 1–3 ai bachelor-ului WO Wiskunde UU ca rută distinctă; faza 4 este suplimentară și consultativă, fără să fie prezentată drept an de bachelor sau drept program HBO. Catalogul celorlalte materii continuă să folosească fazele educaționale generale.

## 50 de sisteme: Istorie, Geografie, Informatică și Literatură

Istorie/Geografie/Informatică: `C/N/G` înseamnă număr de selecții în matrice cu cadru identificat / conținut de clasă neverificat / parcurs general (inclusiv universitate). Această clasificare nu este un audit exhaustiv al tuturor lecțiilor și nici nu dovedește absența conținutului național din alte surse. Pentru Literatură: `E/R/S/F/O` sunt capitole școlare rutate în limba română către material exact / material românesc pe an / practică europeană comună / suport general / numai online; nu sunt ani compleți, nu includ toate limbile sau universitatea și nu măsoară calitatea lecțiilor.

| Sistem | Istorie C/N/G | Geografie C/N/G | Informatică C/N/G | Literatură: rute școlare | Literatură E/R/S/F/O |
|---|---:|---:|---:|---:|---:|
| AD | 0/0/13 | 0/0/13 | 0/0/13 | 12 | 0/0/120/0/0 |
| AL | 0/0/13 | 0/0/13 | 0/0/13 | 12 | 0/0/120/0/0 |
| AT | 0/0/16 | 0/0/16 | 0/0/16 | 13 | 0/0/10/192/0 |
| BA | 0/0/14 | 0/0/14 | 0/0/14 | 13 | 0/0/130/0/0 |
| BE | 0/0/13 | 0/0/13 | 0/0/13 | 12 | 0/0/120/0/0 |
| BG | 0/0/13 | 0/0/13 | 0/0/13 | 12 | 0/0/120/0/0 |
| BY | 0/0/12 | 0/0/12 | 0/0/12 | 11 | 0/0/110/0/0 |
| CH | 0/0/13 | 0/0/13 | 0/0/13 | 12 | 0/0/120/0/0 |
| CY | 0/0/13 | 0/0/13 | 0/0/13 | 12 | 0/0/120/0/0 |
| CZ | 0/0/14 | 0/0/14 | 0/0/14 | 13 | 0/0/130/0/0 |
| DE | 11/0/5 | 12/0/4 | 0/0/16 | 13 | 0/0/130/0/0 |
| DK | 0/0/13 | 0/0/13 | 0/0/13 | 12 | 0/0/120/0/0 |
| EE | 0/0/13 | 0/0/13 | 0/0/13 | 12 | 0/0/120/0/0 |
| ES | 0/0/13 | 0/0/13 | 0/0/13 | 12 | 0/0/120/0/0 |
| FI | 0/0/13 | 0/0/13 | 0/0/13 | 12 | 0/0/120/0/0 |
| FR | 12/0/3 | 12/0/3 | 0/0/15 | 12 | 10/0/110/8/0 |
| GR | 0/0/13 | 0/0/13 | 0/0/13 | 12 | 0/0/120/0/0 |
| HR | 0/0/13 | 0/0/13 | 0/0/13 | 12 | 0/0/10/176/0 |
| HU | 0/0/14 | 0/0/14 | 0/0/14 | 13 | 12/0/0/196/0 |
| IE | 0/0/15 | 0/0/15 | 0/0/15 | 14 | 0/0/140/0/0 |
| IS | 0/0/15 | 0/0/15 | 0/0/15 | 14 | 0/0/140/0/0 |
| IT | 14/0/2 | 11/0/5 | 0/0/16 | 13 | 0/0/130/0/0 |
| LI | 0/0/14 | 0/0/14 | 0/0/14 | 13 | 0/0/130/0/0 |
| LT | 0/0/13 | 0/0/13 | 0/0/13 | 12 | 0/0/120/0/0 |
| LU | 0/0/14 | 0/0/14 | 0/0/14 | 13 | 0/0/130/0/0 |
| LV | 0/0/13 | 0/0/13 | 0/0/13 | 12 | 0/0/120/0/0 |
| MC | 0/0/13 | 0/0/13 | 0/0/13 | 12 | 0/0/120/0/0 |
| MD | 11/0/4 | 11/0/4 | 0/0/15 | 12 | 0/0/30/144/0 |
| ME | 0/0/14 | 0/0/14 | 0/0/14 | 13 | 0/0/130/0/0 |
| MK | 0/0/14 | 0/0/14 | 0/0/14 | 13 | 0/0/130/0/0 |
| MT | 0/0/14 | 0/0/14 | 0/0/14 | 13 | 0/0/130/0/0 |
| NL | 0/0/18 | 0/0/18 | 0/0/18 | 14 | 0/0/140/0/0 |
| NO | 0/0/14 | 0/0/14 | 0/0/14 | 13 | 0/0/130/0/0 |
| PL | 12/0/3 | 9/0/6 | 0/0/15 | 12 | 0/0/30/144/0 |
| PT | 0/0/13 | 0/0/13 | 0/0/13 | 12 | 0/0/120/0/0 |
| RO | 11/0/4 | 12/0/3 | 0/0/15 | 12 | 0/158/0/0/0 |
| RS | 0/0/13 | 0/0/13 | 0/0/13 | 12 | 0/0/10/176/0 |
| RU | 0/0/12 | 0/0/12 | 0/0/12 | 11 | 0/0/110/0/0 |
| SE | 0/0/13 | 0/0/13 | 0/0/13 | 12 | 0/0/120/0/0 |
| SI | 0/0/14 | 0/0/14 | 0/0/14 | 13 | 0/0/130/0/0 |
| SK | 0/0/14 | 0/0/14 | 0/0/14 | 13 | 0/0/130/0/0 |
| SM | 0/0/14 | 0/0/14 | 0/0/14 | 13 | 0/0/130/0/0 |
| TR | 0/0/13 | 0/0/13 | 0/0/13 | 12 | 0/0/10/176/0 |
| UA | 0/0/13 | 0/0/13 | 0/0/13 | 12 | 0/0/120/0/0 |
| VA | 0/0/13 | 0/0/13 | 0/0/13 | 12 | 0/0/120/0/0 |
| XK | 0/0/13 | 0/0/13 | 0/0/13 | 12 | 0/0/120/0/0 |
| GB-ENG | 16/0/0 | 16/0/0 | 9/0/7 | 13 | 0/0/130/0/0 |
| GB-SCT | 0/0/14 | 0/0/14 | 0/0/14 | 13 | 0/0/130/0/0 |
| GB-WLS | 0/0/14 | 0/0/14 | 0/0/14 | 13 | 0/0/130/0/0 |
| GB-NIR | 0/0/15 | 0/0/15 | 0/0/15 | 14 | 0/0/140/0/0 |

## Limitări și următorii pași

- Nu considera domeniile închise doar pentru că există un selector, un cadru sau un pachet; sunt necesare verificări pe surse oficiale, an/cohortă, limbă, capitol, exerciții și cititor.
- Literatura: materiale originale naționale există pentru HU I–IV, FR CP și NL Groep 1–8 / VO jaar 1–6. Pachetele NL sunt orientative, nu o secvență oficială anuală sau pregătire specifică VMBO/HAVO/VWO; toate aceste materiale necesită revizuire pedagogică și lingvistică independentă.
- Istorie, Geografie și Informatică necesită conținut național/anual și integrarea cititorului. Limbi străine, examene și cursuri practice rămân și ele în scopul Educației.
- Pachetele coexistă cu conținut încorporat; publicarea independentă este un pilot local, nu funcționalitate activată în producție. Cache-ul nu demonstrează pornirea complet offline.
