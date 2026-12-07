// Admitere licență · Informatică (UAIC Iași și UVT Timișoara) — proba scrisă la alegere: Informatică.
// Bancă ORIGINALĂ de antrenament (32 de itemi tip grilă, 24 în modelul de lucru).
// Structuri verificate 2026: UAIC — test scris grilă de 3 ore, părți de cod în C/C++, Subiectul I
// 30p grilă; UVT — grilă cu 20–30 de probleme pe programa examenului de bacalaureat din anul curent,
// 3 ore (C/C++/Pascal/Python acceptate la subiectele publicate). UPB P2 Informatică este o alternativă
// la Fizică și are programă analitică proprie în regulamentul de admitere. Itemii sunt originali;
// nu sunt subiecte oficiale și nu certifică sesiunea 2027.
import {bankKit,lesson} from './_kit.mjs';
const {items,S,M,N,O,MA,OR}=bankKit('ro-uni-info-');
const P=(part,o={})=>({part,difficulty:2,...o});

// ── Tipuri de date, operatori, expresii (C/C++) ──
S('b1','basics','Ce afișează instrucțiunea printf("%d", 7/2); în C?',['3','3,5','4','3.5'],0,'Împărțirea a două numere întregi produce un rezultat întreg: 7/2 = 3 (fracția se taie).',P('G',{points:1,difficulty:1}));
S('b2','basics','Care este valoarea expresiei 5/2*2 + 5%2 în C (numere întregi)?',['5','6','4','5.5'],0,'5/2 = 2; 2*2 = 4; 5%2 = 1; 4+1 = 5. Împărțirea și înmulțirea au prioritate înaintea adunării.',P('G',{points:1,difficulty:1}));
S('b3','basics','Ce valoare are expresia de tip int \'C\' - \'A\' în C?',['2','1','67','3'],0,'Valorile codului ASCII: \'C\' = 67, \'A\' = 65; diferența este 2.',P('G',{points:1,difficulty:1}));
S('b4','basics','Fie int x = 10;. Ce afișează printf("%d", x >> 1);?',['5','2','10','4'],0,'Deplasarea la dreaptă cu 1 bit echivalează cu împărțirea la 2: 10 devine 5.',P('G',{points:1,difficulty:1}));
S('b5','basics','Care este valoarea expresiei (3 > 2) + (2 > 3) în C?',['1','0','5','Eroare'],0,'Comparațiile întregi produc 1 (adevărat) sau 0 (fals): 1 + 0 = 1.',P('G',{points:1,difficulty:1}));
S('b6','basics','Fie double d = 7/2;. Ce valoare are d?',['3','3,5','4','2,5'],0,'Mai întâi se evaluează 7/2 ca împărțire întreagă (3), apoi rezultatul se convertește în double: 3.0.',P('G',{points:1,difficulty:1}));
S('b7','basics','Fie int a = 12, b = 5;. Ce afișează printf("%d", a % b);?',['2','1','0','3'],0,'Operatorul % dă restul împărțirii: 12 = 2 · 5 + 2, deci restul este 2.',P('G',{points:1,difficulty:1}));
S('b8','basics','Ce afișează printf("%d", -7/2); în C99 și ulterior?',['-3','-4','3','-3.5'],0,'Împărțirea întreagă trunchiază spre zero: −7/2 = −3 (nu −4).',P('G',{points:1,difficulty:1}));

// ── Structuri de control, funcții ──
S('c1','control','Ce valoare are s după for (int i = 1; i <= 5; i++) s += i; (pornind de la s = 0)?',['15','10','5','20'],0,'Suma 1+2+3+4+5 = 15.',P('G',{points:1,difficulty:1}));
S('c2','control','Fie int s = 0, i = 1; while (i < 5) { s += i; i++; }. Ce valoare are s?',['10','15','5','6'],0,'Bucla adună 1+2+3+4 (i = 5 oprește): s = 10.',P('G',{points:1,difficulty:1}));
S('c3','control','Câte iterații execută for (int i = 0; i < 3; i++) for (int j = 0; j < 2; j++) n++;?',['6','5','8','3'],0,'Bucla interioară se execută de 2 ori pentru fiecare dintre cele 3 iterații exterioare: 3 · 2 = 6.',P('G',{points:1,difficulty:1}));
S('c4','control','Funcția void schimba(int a, int b) { int t = a; a = b; b = t; } este apelată cu schimba(x, y). Ce se întâmplă cu x și y în C?',['Rămân neschimbate — argumentele se transmit prin valoare','Se schimbă între ele','Se resetează la zero','Programul se blochează'],0,'În C argumentele se transmit prin valoare: funcția schimbă doar copiile locale a și b.',P('G',{points:1,difficulty:1}));
S('c5','control','Fie int x = -3, y; if (x > 0) y = 1; else y = 2;. Ce valoare are y?',['2','1','0','-3'],0,'Condiția x > 0 este falsă pentru x = −3, deci se execută ramura else: y = 2.',P('G',{points:1,difficulty:1}));
S('c6','control','Fie int f(int n) { return n <= 1 ? 1 : n * f(n - 1); }. Ce returnează f(4)?',['24','4','10','1'],0,'f(4) = 4 · f(3) = 4 · 3 · f(2) = 4 · 3 · 2 · f(1) = 24.',P('G',{points:1,difficulty:1}));
S('c7','control','Câte iterații execută for (int i = 1; i <= 4; i *= 2) c++;?',['3','4','2','5'],0,'i ia valorile 1, 2, 4 — trei iterații (următoarea valoare, 8, depășește 4).',P('G',{points:1,difficulty:1}));
S('c8','control','Fie int s = 0; for (int i = 1; i <= 10; i++) if (i % 3 == 0) s += i;. Ce valoare are s?',['18','12','15','21'],0,'Multiplii lui 3 din intervalul 1…10 sunt 3, 6, 9; suma lor este 18.',P('G',{points:1,difficulty:1}));

// ── Șiruri, vectori, matrice ──
S('a1','arrays','Fie int v[] = {1, 2, 3, 4};. Ce afișează printf("%d", v[2]);?',['3','2','4','1'],0,'Indexarea începe de la 0: v[0]=1, v[1]=2, v[2]=3.',P('G',{points:1,difficulty:1}));
S('a2','arrays','Care este suma elementelor vectorului int v[] = {2, 4, 6, 8};?',['20','18','24','16'],0,'2 + 4 + 6 + 8 = 20.',P('G',{points:1,difficulty:1}));
S('a3','arrays','Fie matricea int m[2][2] = {{1, 2}, {3, 4}};. Care este suma elementelor de pe diagonala principală?',['5','7','4','6'],0,'Elementele de pe diagonala principală sunt m[0][0] = 1 și m[1][1] = 4; suma este 5.',P('G',{points:1,difficulty:1}));
S('a4','arrays','Fie char s[] = "info";. Ce valoare are expresia sizeof(s) - 1?',['4','5','3','6'],0,'„info” are 4 caractere, plus terminatorul \'\\0\' → sizeof(s) = 5; 5 − 1 = 4.',P('G',{points:1,difficulty:1}));
S('a5','arrays','Fie int v[] = {5, 10, 15, 20};. Ce afișează printf("%d", v[v[0] / 5]);?',['10','5','20','15'],0,'v[0] = 5; 5/5 = 1; v[1] = 10.',P('G',{points:1,difficulty:1}));
S('a6','arrays','Care este valoarea maximă din vectorul int v[] = {3, 9, 4, 9};?',['9','4','3','12'],0,'Elementele sunt 3, 9, 4, 9; maximul este 9 (apare de două ori, dar valoarea este unică).',P('G',{points:1,difficulty:1}));
S('a7','arrays','Câte elemente are matricea int m[2][3];?',['6','5','8','2'],0,'O matrice cu 2 linii și 3 coloane are 2 · 3 = 6 elemente.',P('G',{points:1,difficulty:1}));
S('a8','arrays','Fie char s[] = "bac";. Ce returnează strlen(s)?',['3','4','2','6'],0,'„bac” are 3 caractere; strlen nu numără terminatorul \'\\0\'.',P('G',{points:1,difficulty:1}));

// ── Algoritmi, complexitate, recursivitate ──
S('d1','algorithms','Câte comparații maxim face căutarea binară pe un vector sortat cu 16 elemente?',['4','16','8','2'],0,'Căutarea binară împarte intervalul la fiecare pas: log₂16 = 4 comparații în cel mai defavorabil caz.',P('G',{points:1,difficulty:1}));
S('d2','algorithms','Care este complexitatea în timp a căutării secvențiale într-un vector neordonat?',['O(n)','O(log n)','O(1)','O(n²)'],0,'Căutarea secvențială poate parcurge toate cele n elemente → O(n).',P('G',{points:1,difficulty:1}));
S('d3','algorithms','Care este complexitatea în timp a căutării binare pe un vector sortat?',['O(log n)','O(n)','O(n log n)','O(1)'],0,'La fiecare pas intervalul se înjumătățește → log₂n pași.',P('G',{points:1,difficulty:1}));
S('d4','algorithms','Care este complexitatea în timp a algoritmului de sortare prin bule (bubble sort)?',['O(n²)','O(n)','O(log n)','O(n log n)'],0,'Sortarea prin bule compară toate perechile în cel mai defavorabil caz: n(n−1)/2 comparații → O(n²).',P('G',{points:1,difficulty:1}));
S('d5','algorithms','Fie f(0) = 1 și f(n) = f(n - 1) + 2 pentru n ≥ 1. Ce valoare are f(3)?',['7','5','6','9'],0,'f(1) = 3, f(2) = 5, f(3) = 7.',P('G',{points:1,difficulty:1}));
S('d6','algorithms','Fie int f(int n) { if (n == 0) return 0; return 1 + f(n - 1); }. Ce returnează f(5)?',['5','6','0','1'],0,'Fiecare apel adaugă 1 până la n = 0: f(5) = 5.',P('G',{points:1,difficulty:1}));
S('d7','algorithms','Care este cel mai mare divizor comun al numerelor 12 și 18 (algoritmul lui Euclid)?',['6','3','12','9'],0,'18 = 12 · 1 + 6; 12 = 6 · 2 + 0 → c.m.m.d.c. = 6.',P('G',{points:1,difficulty:1}));
S('d8','algorithms','Câte iterații execută while (n > 1) { n /= 2; } pentru n = 64 (împărțire întreagă)?',['6','7','5','64'],0,'n devine 32, 16, 8, 4, 2, 1 — 6 iterații până la n = 1.',P('G',{points:1,difficulty:1}));

// ── Extindere bazin (2 modele fixe): itemi noi ──
S('x1','basics','Ce afișează printf("%d", 10/3*3); în C?',['9','10','3','9.9'],0,'10/3 = 3 (împărțire întreagă), apoi 3*3 = 9.',P('G',{points:1,difficulty:1}));
S('x2','basics','Ce valoare are expresia \'B\' - \'A\' + 1 în C?',['2','1','66','67'],0,'Codurile ASCII: \'B\' = 66, \'A\' = 65; 66 − 65 + 1 = 2.',P('G',{points:1,difficulty:1}));
S('x3','basics','Care este valoarea expresiei !0 + 1 în C?',['2','1','0','-1'],0,'!0 este 1 (adevărat); 1 + 1 = 2.',P('G',{points:1,difficulty:1}));
S('x4','basics','Ce valoare are expresia 7 & 3 în C (pe biți)?',['3','4','1','7'],0,'7 = 0111 și 3 = 0011 pe biți; ȘI pe biți dă 0011 = 3.',P('G',{points:1,difficulty:1}));
S('x5','control','Fie int s = 0; for (int i = 0; i < 4; i++) if (i % 2 == 0) s += i;. Ce valoare are s?',['2','0','6','4'],0,'Pentru i = 0, 1, 2, 3 se adaugă doar valorile pare din buclă: 0 + 2 = 2.',P('G',{points:1,difficulty:1}));
S('x6','control','Fie int f(int n) { return n == 0 ? 0 : 1 + f(n / 10); }. Ce returnează f(1234)?',['4','3','10','1234'],0,'Funcția numără cifrele: fiecare apel taie ultima cifră; 1234 are 4 cifre.',P('G',{points:1,difficulty:1}));
S('x7','control','Fie int s = 0; while (s < 10) s += 3;. Câte iterații execută bucla?',['4','3','5','10'],0,'s devine 3, 6, 9, 12 — a patra iterație depășește 10 și oprește bucla.',P('G',{points:1,difficulty:2}));
S('x8','control','Câte iterații execută for (i = 1; i <= 3; i++) for (j = i; j <= 3; j++) n++;?',['6','9','3','4'],0,'Pentru i = 1: j = 1, 2, 3 (3); i = 2: j = 2, 3 (2); i = 3: j = 3 (1); total 6.',P('G',{points:1,difficulty:2}));
S('x9','arrays','Fie int v[5] = {1, 2, 3};. Ce valoare are v[4]?',['0','3','1','Eroare'],0,'Inițializarea parțială setează elementele rămase la 0: v[3] = v[4] = 0.',P('G',{points:1,difficulty:1}));
S('x10','arrays','Ce întoarce strlen("a\\nb") în C?',['3','2','4','1'],0,'Șirul conține trei caractere: \'a\', \'\\n\' (un singur caracter de control) și \'b\'.',P('G',{points:1,difficulty:2}));
S('x11','arrays','O matrice int m[3][4] are câte elemente?',['12','7','16','3'],0,'O matrice 3×4 are 3 · 4 = 12 elemente.',P('G',{points:1,difficulty:1}));
S('x12','arrays','Într-un vector sortat crescător cu n elemente (indexare de la 0), v[n-1] conține:',['Cel mai mare element','Cel mai mic element','Elementul din mijloc','Un element oarecare'],0,'Sortarea crescătoare plasează cel mai mare element pe ultima poziție: indexul n−1.',P('G',{points:1,difficulty:1}));
S('x13','algorithms','Care este complexitatea în timp a sortării prin inserție în cel mai defavorabil caz?',['O(n²)','O(n)','O(log n)','O(n log n)'],0,'Pentru fiecare element se face o inserție care poate parcurge toată lista sortată: 1+2+…+(n−1) comparații → O(n²).',P('G',{points:1,difficulty:2}));
S('x14','algorithms','Care este cel mai mare divizor comun al numerelor 84 și 30 (algoritmul lui Euclid)?',['6','12','3','18'],0,'84 = 2 · 30 + 24; 30 = 1 · 24 + 6; 24 = 4 · 6 + 0 → c.m.m.d.c. = 6.',P('G',{points:1,difficulty:2}));
S('x15','algorithms','Câte comparații face căutarea binară în cel mai rău caz într-un vector sortat cu 15 elemente?',['4','3','15','5'],0,'Fiecare comparație înjumătățește intervalul: ⌈log₂(16)⌉ = 4 pași maximi.',P('G',{points:1,difficulty:2}));
S('x16','algorithms','Fie f(1) = 1 și f(n) = 2 · f(n - 1) pentru n ≥ 2. Ce valoare are f(5)?',['16','8','32','10'],0,'Progresie geometrică de rație 2: f(2) = 2, f(3) = 4, f(4) = 8, f(5) = 16.',P('G',{points:1,difficulty:2}));

// ── Două modele fixe de lucru (24 + 24, disjuncte, din bazinul de 48) ──
const groups=['basics','control','arrays','algorithms'].map(id=>items.filter(x=>x.chapter===id).map(x=>x.id));
const model1Ids=[],model2Ids=[];
groups.forEach(ids=>{const mid=Math.ceil(ids.length/2);model1Ids.push(...ids.slice(0,mid));model2Ids.push(...ids.slice(mid));});
const grade=[[0,1],[2,2],[5,3],[8,4],[11,5],[14,6],[17,7],[20,8],[22,9],[23,10]];

export default {
 schema:'mypocket-exam-bank/v1',country:'RO',exam:'university',subject:'computing',language:'ro',
 title:'Informatică — Admitere (grilă C/C++: model UAIC și UVT 2026)',status:'review-pending',
 source:'https://info.uaic.ro/admitere-licenta/',
 official:[{type:'test',url:'https://admitere.uvt.ro/wp-content/uploads/listing-uploads/modele-subiecte-prob-admitere-su/2023/05/Admitere2022-Informatica-subiectebarem.pdf'},{type:'methodology',url:'https://admitere.uaic.ro/avada_portfolio/informatica-admitere-licenta-nou/'},{type:'syllabus',url:'https://upb.ro/wp-content/uploads/2020/03/Informatica.pdf'}],
 notice:'Itemi ORIGINALI de antrenament după tiparele subiectelor publicate: UAIC — test scris grilă de 3 ore, părți de cod în C/C++, Subiectul I 30p din grile; UVT — grilă cu 20–30 de probleme pe programa bacalaureatului din anul curent, 3 ore; UPB P2 Informatică este alternativa la Fizică, cu programa analitică Anexa XI-4 confruntată integral (algoritmi și pseudocod, Pascal sau C la alegere, tablouri/șiruri/înregistrări, fișiere text, ordonări/căutări/complexitate, recursivitate, backtracking, combinatorică, grafuri și arbori; urmează programa de bacalaureat OMECTS 4800/2010 anexa 2). Aici: două modele fixe de lucru, câte 24 de itemi fiecare, dintr-un bazin de 48. Subiectele oficiale rămân reperul; verifică paginile facultăților pentru sesiunea curentă.',
 simulation:{minutes:45,office:0,total:24,marks:24,formulaSheet:false,
  gradeScale:grade,
  parts:[{id:'G',label:'Modelul 1 — grilă, 24 de itemi',take:24,itemIds:model1Ids}],
  papers:[
   {id:'model-1',label:'Modelul 1 — grilă, 24 de itemi',minutes:45,office:0,marks:24,total:24,gradeScale:grade,parts:[{id:'G',label:'Grilă — 24 de itemi',take:24,itemIds:model1Ids}]},
   {id:'model-2',label:'Modelul 2 — grilă, 24 de itemi',minutes:45,office:0,marks:24,total:24,gradeScale:grade,parts:[{id:'G',label:'Grilă — 24 de itemi',take:24,itemIds:model2Ids}]}
  ]},
 chapters:[
  {id:'basics',title:'Tipuri de date, operatori, expresii',lesson:lesson('La grila de admitere, expresiile C/C++ se evaluează cu reguli fixe: împărțirea întreagă taie fracția, % dă restul, iar valorile booleene devin 1 sau 0. Ordinea de evaluare și conversiile implicite (int → double) produc adesea capcane. Execută fiecare pas pe hârtie în ordinea priorității operatorilor.',['7/2 = 3, iar 7.0/2 = 3.5 — tipul operanzilor decide.','a % b dă restul; pentru negative, rezultatul are semnul lui a.','Comparațiile întregi valorează 1 sau 0 și pot fi adunate.','Deplasarea x >> 1 echivalează cu x/2 pentru numere pozitive.'],[],'Exemplu: 5/2*2 + 5%2 = 2*2 + 1 = 5.')},
  {id:'control',title:'Structuri de control și funcții',lesson:lesson('Bucla for se citește prin valorile pe care le ia variabila de control (inițializare, condiție, pas), iar apelurile recursive se desfășoară până la cazul de oprire. În C, argumentele funcțiilor se transmit prin valoare: schimbările din interior nu se văd afară. Numără iterațiile enumerând explicit valorile.',['Scrie valorile variabilei de control: adesea se evită o greșeală de limită.','Bucla i *= 2 generează o progresie geometrică, nu aritmetică.','Recursivitatea are nevoie de un caz de bază care oprește apelurile.','Parametrii funcțiilor C sunt copii — „swap-ul” clasic nu schimbă variabilele apelantului.'],[],'Exemplu: for (i = 1; i <= 4; i *= 2) → i = 1, 2, 4 → 3 iterații.')},
  {id:'arrays',title:'Șiruri, vectori și matrice',lesson:lesson('Vectorii C se indexează de la 0, iar matricele se citesc linie cu linie. Șirurile de caractere sunt vectori de char terminați cu \'\\0\': strlen numără caracterele fără terminator, iar sizeof include terminatorul. Pentru matrice, m[i][j] înseamnă linia i, coloana j, ambele numerotate de la 0.',['Primul element are indexul 0, ultimul n−1.','sizeof("abc") = 4 (include \'\\0\'), strlen("abc") = 3.','O matrice m[a][b] are a · b elemente.','Diagonala principală = elementele m[i][i].'],[],'Exemplu: v = {1, 2, 3, 4} → v[2] = 3.')},
  {id:'algorithms',title:'Algoritmi, complexitate, recursivitate',lesson:lesson('Complexitatea descrie cum crește timpul odată cu dimensiunea n: căutarea secvențială este O(n), căutarea binară O(log n), sortarea prin bule O(n²). Algoritmul lui Euclid pentru c.m.m.d.c. repetă împărțirea cu rest până la rest 0. Funcțiile recursive se evaluează urcând din cazul de bază.',['Căutarea binară cere vector sortat și taie intervalul la fiecare pas.','log₂n pași pentru n = 16 → 4 comparații.','Euclid: c.m.m.d.c.(a, b) = c.m.m.d.c.(b, a % b).','O funcție recursivă fără caz de bază produce apeluri infinite.'],[],'Exemplu: f(0)=1, f(n)=f(n−1)+2 → 1, 3, 5, 7.')},
  {id:'revision',title:'Recapitulare',lesson:lesson('Pentru grila de informatică, lucrează în pași mici și verificabil: scrie fiecare atribuire intermediară, notează valorile variabilelor de control și verifică indexurile. Timpul oficial este de 3 ore pentru un subiect întreg; acest model de 24 de itemi se rezolvă în aproximativ 45 de minute. Rezolvă întâi itemii direcți (valori, complexități), apoi pe cei cu urmărire de cod.',['Rezolvă mai întâi itemii de calcul direct și de complexitate.','Pentru urmărirea codului, tabelul cu variabile elimină erorile.','Verifică întotdeauna limitele buclelor (i < n vs i <= n).','Împărțirea întreagă și restul sunt cele mai frecvente capcane.'],[],'Modelul de lucru din această bancă: 24 de itemi în 45 de minute.')}]
 ,items
};
