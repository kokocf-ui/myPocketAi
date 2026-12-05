// Republica Moldova · Bacalaureat — Informatica, profil real (disciplina la alegere).
// Bancă ORIGINALĂ de antrenament după structura testului ANCE 2025 (100 de puncte, 180 de minute):
//   Subiectul I (25): unități de informație 9 · sisteme de numerație 9 · logică 7
//   Subiectul II (32): tipuri de date 9 · expresii 8 · decizie pe caractere 8 · ciclu cu coduri ASCII 7
//   Subiectul III (30): urmărirea unui program cu șiruri 7 · program cu fișiere și subprogram 15 · formulă cu ciclu 8
//   Subiectul IV (13): interogare într-o bază de date (Access).
// Programele sunt scrise în Pascal; răspunsurile se acceptă în orice limbaj studiat (Pascal, C++, Python).
import {bankKit,lesson} from './_kit.mjs';
const {items,S,M,N,O,MA,OR}=bankKit('md-bac-i-');
const P=(part,o={})=>({part,...o});
const rows=(...r)=>r.map(x=>Array.isArray(x)?x:[x,1]);

const passages={
 s1:{code:true,title:'Programul 1 (Pascal)',text:"program P1;\nvar s, t: string; i: integer;\nbegin\n  readln(s);\n  t := '';\n  for i := length(s) downto 1 do\n    if s[i] <> ' ' then\n      t := t + s[i];\n  writeln(t);\n  writeln(length(t))\nend."},
 s2:{code:true,title:'Programul 2 (Pascal)',text:"program P2;\nvar s: string; i, k: integer;\nbegin\n  readln(s);\n  k := 0;\n  for i := 1 to length(s) do\n    if s[i] in ['a','e','i','o','u'] then\n    begin\n      k := k + 1;\n      s[i] := upcase(s[i])\n    end;\n  writeln(s);\n  writeln(k)\nend."},
 s3:{code:true,title:'Programul 3 (Pascal)',text:"program P3;\nvar s: string; i, k: integer;\nbegin\n  readln(s);\n  k := 0;\n  for i := 1 to length(s) do\n    if s[i] in ['0'..'9'] then\n      k := k + ord(s[i]) - ord('0');\n  writeln(k);\n  delete(s, 1, 3);\n  writeln(s)\nend."}
};

// I.1 · 9p — unități de informație
const U=(id,q,ans,expl,d=2)=>O(id,'data','Rezolvă: '+q,rows('Formula de calcul (volum = număr de elemente · biți pe element)',['Calculul în biți',2],'Transformarea în octeți (1 octet = 8 biți)',['Rezultatul în octeți',2],'Transformarea în unitatea cerută (1 KiB = 1024 octeți)',['Rezultatul final: '+ans,2]),expl,P('I1',{difficulty:d,time:420}));
U('i1a','calculează volumul de memorie necesar pentru o imagine de 1024 × 768 pixeli, cu 24 de biți pe pixel, exprimat în KiB.','2304 KiB (2,25 MiB)','1024 · 768 = 786 432 pixeli; · 24 = 18 874 368 biți = 2 359 296 octeți = 2304 KiB.');
U('i1b','calculează volumul unei imagini de 800 × 600 pixeli, cu 16 biți pe pixel, exprimat în KiB.','937,5 KiB','800 · 600 = 480 000 pixeli; · 2 octeți = 960 000 octeți; 960 000 / 1024 = 937,5 KiB.');
U('i1c','un text are 2 pagini, fiecare cu 40 de rânduri a câte 64 de caractere, codificat în Unicode pe 16 biți. Calculează volumul în KiB.','10 KiB','2 · 40 · 64 = 5120 caractere; · 2 octeți = 10 240 octeți = 10 KiB.',1);
// I.2 · 9p — conversii
const B=(id,tasks,expl)=>O(id,'data','Efectuează conversiile, arătând calculele: '+tasks.map((t,i)=>String.fromCharCode(97+i)+') '+t[0]).join('; ')+'.',tasks.flatMap((t,i)=>[[String.fromCharCode(97+i)+') Metoda (împărțiri succesive / dezvoltare după puteri)',1],[String.fromCharCode(97+i)+') Calculele',1],[String.fromCharCode(97+i)+') Rezultatul: '+t[1],1]]),expl,P('I2',{difficulty:2,time:420}));
B('i2a',[['45₁₀ → baza 2','101101₂'],['11011₂ → baza 10','27₁₀'],['2F₁₆ → baza 10','47₁₀']],'45 = 32 + 8 + 4 + 1 = 101101₂; 11011₂ = 16 + 8 + 2 + 1 = 27; 2F₁₆ = 2 · 16 + 15 = 47.');
B('i2b',[['100₁₀ → baza 2','1100100₂'],['1010101₂ → baza 10','85₁₀'],['255₁₀ → baza 16','FF₁₆']],'100 = 64 + 32 + 4; 1010101₂ = 64 + 16 + 4 + 1 = 85; 255 = 15 · 16 + 15 = FF₁₆.');
B('i2c',[['57₁₀ → baza 8','71₈'],['1A₁₆ → baza 2','11010₂'],['111111₂ → baza 10','63₁₀']],'57 = 7 · 8 + 1 = 71₈; 1A₁₆ = 26 = 11010₂; 111111₂ = 64 − 1 = 63.');
// I.3 · 7p — logică
const L=(id,vals,exprs,expl)=>O(id,'types','Pentru '+vals+', calculează valoarea expresiilor logice: '+exprs.map((e,i)=>(i+1)+') '+e[0]).join('; ')+'.',[...exprs.map((e,i)=>['Expresia '+(i+1)+': '+e[1],e[2]||1])],expl,P('I3',{difficulty:2,time:360}));
L('i3a','A = true, B = false, C = true',[['A and B','false'],['A or B','true'],['not A or C','true'],['(A or B) and not C','false'],['not (A and B) and C','true',2],['A xor C','false']],'and — adevărat doar dacă ambii operanzi sunt adevărați; or — dacă cel puțin unul; xor — dacă diferă.');
L('i3b','x = 5, y = 8',[['(x > 3) and (y < 5)','false'],['(x > 3) or (y < 5)','true'],['not (x = y)','true'],['(x mod 2 = 1) and (y mod 2 = 0)','true',2],['(x + y > 12) xor (y > x)','false'],['not ((x < y) or (y < 0))','false']],'x > 3 adevărat, y < 5 fals; x impar și y par — adevărat; 13 > 12 și 8 > 5 — xor dă fals.');
L('i3c','A = false, B = true, C = false',[['A or B and C','false'],['(A or B) and C','false'],['not A and B','true'],['not (A or C)','true',2],['A or not B or C','false'],['(A = C) and B','true']],'Prioritate: not, apoi and, apoi or; A or (B and C) = false or false = false.');
// II.1 · 9p — tipuri de date
O('ii1a','types','Pentru fiecare valoare, indică tipul de date Pascal potrivit: a) 2025; b) −3,75; c) \'M\'; d) true; e) \'Chișinău\'. Apoi răspunde: f) Poate fi atribuită o valoare integer unei variabile real? g) Dar invers? h) Ce funcție transformă un real în integer prin rotunjire? i) Ce domeniu are tipul byte?',rows('a) integer','b) real','c) char','d) boolean','e) string','f) Da, tipurile sunt compatibile la atribuire (integer → real)','g) Nu, este necesară conversia (trunc / round)','h) round','i) 0..255'),'integer se poate atribui unei variabile real; invers — doar prin trunc sau round.',P('II1',{difficulty:2,time:420}));
O('ii1b','types','Se dau declarațiile: var a: integer; x: real; c: char; s: string; b: boolean. Indică dacă fiecare atribuire este corectă (C) sau greșită (G): 1) x := a; 2) a := x; 3) c := \'AB\'; 4) s := c; 5) b := a > 3; 6) a := length(s); 7) c := s[1]; 8) a := 7 / 2; 9) a := 7 div 2.',rows('1) C','2) G (real nu se atribuie la integer)','3) G (char conține un singur caracter)','4) C','5) C','6) C','7) C','8) G (/ dă rezultat real)','9) C'),'Operatorul / întoarce mereu real; div și mod lucrează cu întregi.',P('II1',{difficulty:2,time:420}));
O('ii1c','types','Completează tabelul: pentru tipurile integer, real, char, boolean și string indică câte o operație permisă; apoi pentru char, boolean, integer și byte — câte un exemplu de valoare validă.',rows('integer — div, mod, +, −, *','real — /, sqrt, +','char — ord, succ, pred, comparare','boolean — and, or, not','string — concatenarea (+), length, copy','char — exemplu: \'z\'','boolean — exemplu: false','integer — exemplu: −120','byte — exemplu: 200'),'Fiecare tip are operațiile lui; byte acceptă doar valori 0..255.',P('II1',{difficulty:2,time:420}));
// II.2 · 8p — expresii
const EX=(id,exprs,expl)=>O(id,'types','Calculează valorile expresiilor Pascal: '+exprs.map((e,i)=>(i+1)+') '+e[0]).join('; ')+'.',exprs.map((e,i)=>['Expresia '+(i+1)+': '+e[1],1]),expl,P('II2',{difficulty:2,time:360}));
EX('ii2a',[['17 div 5','3'],['17 mod 5','2'],['sqr(3) + sqrt(16)','13.0'],['trunc(7.8)','7'],['round(7.5)','8'],['(5 > 3) and (2 > 4)','false'],['ord(\'A\')','65'],['chr(66)','\'B\'']],'div — câtul întreg; mod — restul; sqrt dă real; trunc taie zecimalele; round(7.5) = 8.');
EX('ii2b',[['25 div 4 * 2','12'],['25 mod 4 + 3','4'],['abs(−7) + 2','9'],['round(2.4)','2'],['length(\'informatica\')','11'],['copy(\'Moldova\', 2, 3)','\'old\''],['succ(\'c\')','\'d\''],['not (3 = 3)','false']],'25 div 4 = 6, · 2 = 12; 25 mod 4 = 1; copy extrage 3 caractere de la poziția 2.');
EX('ii2c',[['100 div 7','14'],['100 mod 7','2'],['ord(\'a\') − ord(\'A\')','32'],['pos(\'a\', \'banana\')','2'],['upcase(\'q\')','\'Q\''],['10 / 4','2.5'],['odd(9)','true'],['pred(10)','9']],'Între literele mari și mici diferența de cod ASCII este 32; pos dă prima apariție.');
// II.3 · 8p — decizie pe caractere
const IF=(id,task,expl)=>O(id,'programming','Scrie un program care citește un caracter și '+task,rows('Declararea variabilei de tip char','Citirea caracterului',['Condiția pentru primul caz',2],['Condiția pentru al doilea caz',2],'Ramura „altfel”','Afișarea mesajelor'),expl,P('II3',{difficulty:2,time:480}));
IF('ii3a','afișează „cifră” dacă este cifră, „literă” dacă este literă latină (mare sau mică), altfel „alt simbol”.',"if c in ['0'..'9'] then writeln('cifră') else if c in ['A'..'Z','a'..'z'] then writeln('literă') else writeln('alt simbol').");
IF('ii3b','afișează „vocală” dacă este vocală (mare sau mică), „consoană” dacă este altă literă latină, altfel „nu este literă”.',"Folosește upcase(c) in ['A','E','I','O','U'] pentru vocale; restul literelor A..Z sunt consoane.");
IF('ii3c','afișează caracterul transformat: literele mici devin mari, literele mari devin mici, celelalte rămân neschimbate.',"if c in ['a'..'z'] then c := chr(ord(c) − 32) else if c in ['A'..'Z'] then c := chr(ord(c) + 32); writeln(c).");
// II.4 · 7p — ciclu ASCII
const AS=(id,task,expl)=>O(id,'programming','Scrie un program care '+task,rows('Declararea variabilelor','Instrucțiunea repetitivă corectă (limitele)',['Utilizarea funcțiilor ord / chr',2],'Condiția sau calculul cerut','Afișarea rezultatului','Program corect global'),expl,P('II4',{difficulty:2,time:420}));
AS('ii4a','afișează literele mari de la A la Z, fiecare urmată de codul ei ASCII.','for c := \'A\' to \'Z\' do writeln(c, \' \', ord(c)); — codurile sunt de la 65 la 90.');
AS('ii4b','afișează caracterele cu codurile ASCII de la 48 la 57 și suma acestor coduri.','for i := 48 to 57 do begin write(chr(i)); s := s + i end; — se afișează cifrele 0..9, suma = 525.');
AS('ii4c','citește un cuvânt și afișează suma codurilor ASCII ale literelor lui.','for i := 1 to length(s) do suma := suma + ord(s[i]); — de exemplu „AB” dă 65 + 66 = 131.');
// III.1 · 7p — urmărirea unui program (pasaj)
const TR=(id,p,inp,out,expl)=>O(id,'programming','Studiază programul. Ce se afișează pentru datele de intrare „'+inp+'”? Explică pe scurt ce face programul.',rows(['Primul rând afișat: '+out[0],2],['Al doilea rând afișat: '+out[1],2],'Urmărirea corectă a instrucțiunii repetitive','Explicarea rolului condiției','Formularea scopului programului'),expl,P('III1',{passage:p,difficulty:3,time:480}));
TR('iii1a','s1','ana are mere',['eremeraana','10'],'Programul parcurge șirul de la sfârșit și păstrează doar caracterele diferite de spațiu: inversul fără spații, „eremeraana”, de lungime 10.');
TR('iii1b','s1','BAC 2025',['5202CAB','7'],'Șirul inversat fără spațiu: „5202CAB”, de lungime 7.');
TR('iii1c','s2','informatica',['InfOrmAtIcA','5'],'Vocalele mici sunt transformate în majuscule și numărate: i, o, a, i, a — 5.');
TR('iii1d','s2','bacalaureat',['bAcAlAUrEAt','6'],'Vocalele a, a, a, u, e, a devin mari — 6 vocale.');
TR('iii1e','s3','12a7b3',['13','7b3'],'Suma cifrelor: 1 + 2 + 7 + 3 = 13; delete(s, 1, 3) șterge primele 3 caractere.');
TR('iii1f','s3','abc999',['27','999'],'Cifrele 9 + 9 + 9 = 27; după ștergerea primelor 3 caractere rămâne „999”.');
// III.2 · 15p — fișiere + subprogram
const FP=(id,task,expl)=>O(id,'files','Scrie un program care '+task,rows('Declararea fișierelor text',['Antetul corect al subprogramului (parametri, tip)',2],['Corpul subprogramului',3],'Asocierea și deschiderea fișierului de intrare (assign, reset)','Asocierea și deschiderea fișierului de ieșire (rewrite)',['Citirea datelor până la sfârșitul fișierului (eof)',2],'Apelul corect al subprogramului',['Scrierea rezultatelor în fișier',2],'Închiderea fișierelor','Program corect global'),expl,P('III2',{difficulty:3,time:1200}));
FP('iii2a','citește din fișierul NUMERE.IN numere naturale (câte unul pe rând) și scrie în fișierul PRIME.OUT doar numerele prime. Verificarea se face cu o funcție Prim(n): boolean.','function Prim(n: integer): boolean — împărțiri prin d = 2..trunc(sqrt(n)); n < 2 nu e prim. În program: while not eof(f) do begin readln(f, x); if Prim(x) then writeln(g, x) end.');
FP('iii2b','citește din fișierul DATE.IN numere naturale și scrie în fișierul SUME.OUT, pentru fiecare număr, suma cifrelor lui, calculată cu o funcție SumaCifre(n): integer.','function SumaCifre(n): while n > 0 do begin s := s + n mod 10; n := n div 10 end. Pentru fiecare număr citit se scrie SumaCifre(x).');
FP('iii2c','citește din fișierul CUVINTE.IN cuvinte (câte unul pe rând) și scrie în PALIN.OUT doar palindroamele, verificate cu o funcție Palindrom(s: string): boolean.','Palindrom compară s[i] cu s[length(s) − i + 1] pentru i = 1..length(s) div 2. Exemple de palindroame: „cojoc”, „rotor”.');
// III.3 · 8p — formulă cu ciclu
const FM=(id,f,expl)=>O(id,'programming','Scrie un program care citește de la tastatură un număr natural n și calculează '+f,rows('Declararea variabilelor (tip real pentru rezultat)','Citirea lui n','Inițializarea sumei / produsului',['Instrucțiunea repetitivă corectă',2],['Calculul termenului general',2],'Afișarea rezultatului'),expl,P('III3',{difficulty:2,time:600}));
FM('iii3a','S = 1 + 1/2 + 1/3 + … + 1/n.','s := 0; for i := 1 to n do s := s + 1/i; writeln(s:0:4). Pentru n = 4: S ≈ 2,0833.');
FM('iii3b','P = 1 · 3 · 5 · … · (2n − 1).','p := 1; for i := 1 to n do p := p * (2*i − 1). Pentru n = 4: P = 105.');
FM('iii3c','S = 1² + 2² + … + n² și verifică rezultatul cu formula n(n + 1)(2n + 1)/6.','s := 0; for i := 1 to n do s := s + sqr(i). Pentru n = 5: S = 55 = 5 · 6 · 11 / 6.');
// IV · 13p — baze de date
const DB=(id,table,tasks,expl)=>O(id,'files','Tabelul '+table+' Răspunde: '+tasks.map((t,i)=>String.fromCharCode(97+i)+') '+t[0]).join(' '),tasks.map((t,i)=>[String.fromCharCode(97+i)+') '+t[1],t[2]]),expl,P('IV',{difficulty:2,time:900}));
DB('iva','ELEVI(Nume, Prenume, Clasa, DataNașterii, Media) dintr-o bază de date Access.',[['Indică tipul de date potrivit pentru câmpurile Nume, DataNașterii și Media.','Text (Short Text), Date/Time, Number (zecimal)',3],['Propune o cheie primară și argumentează.','Un câmp nou IdElev (AutoNumber), unic pentru fiecare elev',2],['Scrie criteriul pentru elevii cu media cel puțin 9.','>= 9 în câmpul Media',2],['Scrie interogarea SQL care afișează numele și prenumele elevilor din clasa 12A, ordonați alfabetic după nume.','SELECT Nume, Prenume FROM ELEVI WHERE Clasa = \'12A\' ORDER BY Nume;',4],['Ce tip de interogare calculează media pe clase?','O interogare cu grupare (Totals / GROUP BY Clasa cu AVG)',2]],'Cheia primară identifică unic fiecare înregistrare; criteriile se scriu în rândul Criteria al grilei QBE.');
DB('ivb','CARTI(Cod, Titlu, Autor, An, Preț) al unei biblioteci, în Access.',[['Indică tipul de date pentru Cod, An și Preț.','AutoNumber / Number, Number, Currency',3],['Care câmp poate fi cheie primară? De ce?','Cod — este unic pentru fiecare carte',2],['Scrie criteriul pentru cărțile apărute între 2000 și 2020.','Between 2000 And 2020 în câmpul An',2],['Scrie interogarea SQL care afișează titlul și prețul cărților lui Ion Creangă, de la cea mai scumpă.','SELECT Titlu, Preț FROM CARTI WHERE Autor = \'Ion Creangă\' ORDER BY Preț DESC;',4],['Ce obiect Access se folosește pentru tipărirea listei de cărți?','Raportul (Report)',2]],'Between include limitele; ORDER BY … DESC sortează descrescător.');
DB('ivc','PRODUSE(Id, Denumire, Categorie, Cantitate, Preț) al unui magazin, în Access.',[['Indică tipul de date pentru Denumire, Cantitate și Preț.','Text, Number (întreg), Currency',3],['Explică rolul cheii primare.','Identifică unic fiecare produs și permite relațiile între tabele',2],['Scrie criteriul pentru produsele a căror denumire începe cu litera „M”.','Like "M*" în câmpul Denumire',2],['Scrie interogarea SQL care afișează denumirea și valoarea stocului (Cantitate · Preț) pentru categoria „Lactate”.','SELECT Denumire, Cantitate * Preț AS Valoare FROM PRODUSE WHERE Categorie = \'Lactate\';',4],['Ce tip de interogare mărește toate prețurile cu 10%?','Interogarea de actualizare (Update): Preț = Preț * 1,1',2]],'Like cu * caută după șablon; câmpurile calculate se definesc cu AS.');

// Antrenament rapid
const T=(id,ch,prompt,choices,expl,d=1)=>S(id,ch,prompt,choices,0,expl,{difficulty:d,time:60});
N('t01','data','Câți biți are un octet?',8,'1 octet (byte) = 8 biți.',{difficulty:1,time:45});
N('t02','data','Convertește 1101₂ în baza 10.',13,'8 + 4 + 0 + 1 = 13.',{difficulty:1,time:60});
N('t03','data','Câți octeți are 1 KiB?',1024,'1 KiB = 2¹⁰ = 1024 octeți.',{difficulty:1,time:45});
T('t04','types','Ce valoare are expresia 7 mod 3?',['1','2','2.33','0'],'7 = 2 · 3 + 1, restul este 1.');
T('t05','types','Ce tip de date memorează valorile true și false?',['boolean','char','integer','string'],'Tipul logic boolean.');
T('t06','programming','Ce instrucțiune Pascal repetă un bloc de un număr cunoscut de ori?',['for','if','case','readln'],'for i := 1 to n do … are un număr fix de repetări.');
T('t07','programming','Ce cod ASCII are litera „a”?',['97','65','48','32'],'Literele mici încep de la 97, cele mari de la 65.');
T('t08','files','Ce funcție indică sfârșitul unui fișier text în Pascal?',['eof','eoln','close','rewrite'],'eof(f) devine true după ultima înregistrare.');
T('t09','files','În Access, obiectul care stochează datele este:',['tabelul','raportul','formularul','macroul'],'Tabelele conțin datele; interogările, formularele și rapoartele le folosesc.');
T('t10','files','Ce clauză SQL filtrează înregistrările?',['WHERE','ORDER BY','SELECT','FROM'],'WHERE păstrează doar înregistrările care satisfac condiția.',2);
T('t11','programming','Ce funcție întoarce lungimea unui șir în Pascal?',['length','pos','copy','ord'],'length(s) dă numărul de caractere.');
T('t12','types','Rezultatul expresiei 10 / 5 în Pascal este de tip:',['real','integer','byte','boolean'],'Operatorul / întoarce întotdeauna real (2.0).',2);
T('t13','data','Câte valori diferite pot fi codificate pe 8 biți?',['256','255','128','512'],'2⁸ = 256 combinații (0..255).',2);
T('t14','programming','Ce afișează writeln(copy(\'Chișinău\', 1, 3))?',['Chi','Chiș','hiș','Ch'],'copy(s, 1, 3) extrage primele 3 caractere.');
T('t15','files','Ce instrucțiune Pascal deschide un fișier text pentru scriere?',['rewrite','reset','assign','eof'],'rewrite creează (sau golește) fișierul și îl deschide pentru scriere.');

const chapters=[
 {id:'data',title:'Informația și sistemele de numerație',lesson:lesson('Subiectul I începe cu volumul informației (texte, imagini) și conversii între bazele 2, 8, 10 și 16.',['1 octet = 8 biți; 1 KiB = 1024 octeți.','Imagine: pixeli · biți pe pixel.','Text: caractere · biți pe caracter (Unicode 16 biți).','10 → 2: împărțiri succesive; 2 → 10: puteri ale lui 2.'],['V = lățime · înălțime · adâncime de culoare'],'1024 · 768 · 24 biți = 2304 KiB.')},
 {id:'types',title:'Logică, tipuri de date și expresii',lesson:lesson('Itemii I.3, II.1 și II.2 verifică expresiile logice, tipurile de date Pascal, compatibilitatea la atribuire și valorile expresiilor.',['Prioritate: not > and > or.','integer → real este permis; real → integer cere round / trunc.','div, mod — doar întregi; / — rezultat real.','ord, chr, succ, pred, length, copy, pos.'],[],'17 div 5 = 3; 17 mod 5 = 2.')},
 {id:'programming',title:'Programare: decizii, cicluri, șiruri',lesson:lesson('Itemii II.3, II.4, III.1 și III.3 cer programe cu decizii pe caractere, cicluri cu coduri ASCII, urmărirea unui program cu șiruri și formule calculate cu cicluri.',["Mulțimi de caractere: c in ['0'..'9'].",'Literă mică → mare: chr(ord(c) − 32) sau upcase.','Suma armonică: s := s + 1/i (s de tip real).','La urmărire, notează valorile variabilelor la fiecare pas.'],[],'Pentru „BAC 2025”, inversul fără spații este „5202CAB”.')},
 {id:'files',title:'Fișiere, subprograme și baze de date',lesson:lesson('Itemul III.2 cere un program complet cu fișiere text și o funcție; subiectul IV — o bază de date Access și o interogare.',['assign, reset (citire), rewrite (scriere), close.','while not eof(f) do readln(f, x).','Cheia primară identifică unic înregistrarea.',"SQL: SELECT … FROM … WHERE … ORDER BY …."],[],'SELECT Nume FROM ELEVI WHERE Media >= 9 ORDER BY Nume;')},
 {id:'revision',title:'Teste complete',lesson:lesson('Testul are patru subiecte, 100 de puncte, 180 de minute: I (25), II (32), III (30), IV (13).',['Scrie programele complet: declarații, citire, prelucrare, afișare.','Orice limbaj studiat este acceptat.','Testează mental programul pe un exemplu.'],[],'Notă estimată după un barem de convertire orientativ (100 de puncte).')}
];

export default {
 schema:'mypocket-exam-bank/v1',country:'MD',exam:'bac12',subject:'computing',language:'ro',
 title:'Bacalaureat — Informatica (profil real)',status:'review-pending',
 source:'https://ance.gov.md/sites/default/files/12_inf_barem_r_ro_sb25.pdf',
 official:[{type:'test',url:'https://ance.gov.md/sites/default/files/12_inf_test_r_ro_sb25.pdf'},{type:'barem',url:'https://ance.gov.md/sites/default/files/12_inf_barem_r_ro_sb25.pdf'}],
 notice:'Itemi ORIGINALI după structura testului ANCE la informatică, profil real (4 subiecte, 100 de puncte). Programele sunt în Pascal; răspunsurile se acceptă în orice limbaj studiat. Nota se estimează cu un barem de convertire orientativ.',
 simulation:{minutes:180,office:0,total:100,formulaSheet:false,
  gradeScale:[[0,1],[1,2],[9,3],[17,4],[25,5],[42,6],[58,7],[74,8],[87,9],[96,10]],
  parts:[
  {id:'I1',label:'Subiectul I · 1 · 9 puncte (volumul informației)',take:1,types:['open']},
  {id:'I2',label:'Subiectul I · 2 · 9 puncte (sisteme de numerație)',take:1,types:['open']},
  {id:'I3',label:'Subiectul I · 3 · 7 puncte (expresii logice)',take:1,types:['open']},
  {id:'II1',label:'Subiectul II · 1 · 9 puncte (tipuri de date)',take:1,types:['open']},
  {id:'II2',label:'Subiectul II · 2 · 8 puncte (expresii)',take:1,types:['open']},
  {id:'II3',label:'Subiectul II · 3 · 8 puncte (decizie pe caractere)',take:1,types:['open']},
  {id:'II4',label:'Subiectul II · 4 · 7 puncte (coduri ASCII)',take:1,types:['open']},
  {id:'III1',label:'Subiectul III · 1 · 7 puncte (urmărirea unui program)',take:1,passage:true,passageItems:1,types:['open']},
  {id:'III2',label:'Subiectul III · 2 · 15 puncte (fișiere și subprogram)',take:1,types:['open']},
  {id:'III3',label:'Subiectul III · 3 · 8 puncte (formulă cu ciclu)',take:1,types:['open']},
  {id:'IV',label:'Subiectul IV · 13 puncte (bază de date)',take:1,types:['open']}
 ]},
 passages,chapters,items
};
