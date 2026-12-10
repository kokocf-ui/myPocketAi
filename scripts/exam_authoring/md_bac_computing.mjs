// Republica Moldova · Bacalaureat — Informatica, profil real (disciplina la alegere).
// Bancă de antrenament (itemi originali) după structura testului ANCE 2025 (100 de puncte, 180 de minute):
//   Subiectul I (25): informație și codificare 9 · sisteme de numerație (și fracționare) 9 · funcții logice, circuite 7
//   Subiectul II (32): tipuri de date 9 · expresii 8 · decizie pe caractere 8 · ciclu cu coduri ASCII 7
//   Subiectul III (30): urmărirea unui program cu șiruri 7 · program cu fișiere și subprogram 15 · calcul numeric (integrare, bisecție) / formulă cu ciclu 8
//   Subiectul IV (13): interogare într-o bază de date (Access).
// Limbaj: testul ANCE 2025 cere bifarea limbajului — Pascal sau C/C++ (curriculumul din 2019 nu impune un limbaj, dar
//   la examen sunt acceptate doar acestea două). Programele-suport sunt date în ambele limbaje.
// Conținuturi verificate față de Curriculumul național Informatică X–XII (2019): XI — bazele aritmetice ale tehnicii de
//   calcul (funcții logice, circuite, bistabil); XII — subprograme, modelare și calcul numeric, baze de date (Access).
import {bankKit,lesson} from './_kit.mjs';
const {items,S,M,N,O,MA,OR}=bankKit('md-bac-i-');
const P=(part,o={})=>({part,...o});
const rows=(...r)=>r.map(x=>Array.isArray(x)?x:[x,1]);

// La examen (ANCE 2025) candidatul bifează limbajul: Pascal sau C/C++. Fiecare program este dat în ambele limbaje.
const both=(pas,cpp)=>'// Limbajul Pascal\n'+pas+'\n\n// Limbajul C++\n'+cpp;
const passages={
 s1:{code:true,title:'Programul 1 (Pascal și C++)',text:both(`program P1;
var s, t: string; i: integer;
begin
  readln(s);
  t := '';
  for i := length(s) downto 1 do
    if s[i] <> ' ' then
      t := t + s[i];
  writeln(t);
  writeln(length(t))
end.`,`#include <iostream>
#include <string>
using namespace std;
int main(){
  string s, t = "";
  getline(cin, s);
  for (int i = s.length() - 1; i >= 0; i--)
    if (s[i] != ' ')
      t = t + s[i];
  cout << t << endl;
  cout << t.length();
  return 0;
}`)},
 s2:{code:true,title:'Programul 2 (Pascal și C++)',text:both(`program P2;
var s: string; i, k: integer;
begin
  readln(s);
  k := 0;
  for i := 1 to length(s) do
    if s[i] in ['a','e','i','o','u'] then
    begin
      k := k + 1;
      s[i] := upcase(s[i])
    end;
  writeln(s);
  writeln(k)
end.`,`#include <iostream>
#include <string>
#include <cctype>
using namespace std;
int main(){
  string s; int k = 0;
  getline(cin, s);
  for (int i = 0; i < s.length(); i++)
    if (s[i]=='a' || s[i]=='e' || s[i]=='i' || s[i]=='o' || s[i]=='u'){
      k++;
      s[i] = toupper(s[i]);
    }
  cout << s << endl;
  cout << k;
  return 0;
}`)},
 s3:{code:true,title:'Programul 3 (Pascal și C++)',text:both(`program P3;
var s: string; i, k: integer;
begin
  readln(s);
  k := 0;
  for i := 1 to length(s) do
    if s[i] in ['0'..'9'] then
      k := k + ord(s[i]) - ord('0');
  writeln(k);
  delete(s, 1, 3);
  writeln(s)
end.`,`#include <iostream>
#include <string>
using namespace std;
int main(){
  string s; int k = 0;
  getline(cin, s);
  for (int i = 0; i < s.length(); i++)
    if (s[i] >= '0' && s[i] <= '9')
      k = k + s[i] - '0';
  cout << k << endl;
  s.erase(0, 3);
  cout << s;
  return 0;
}`)},
 s4:{code:true,title:'Programul 4 (Pascal și C++) · tip definit de utilizator și funcții',text:both(`program P4;
type vector = array[1..10] of integer;
var a: vector; n: integer;
function cifre(x: integer): integer;
var k: integer;
begin
  k := 0;
  repeat
    k := k + 1;
    x := x div 10
  until x = 0;
  cifre := k
end;
function numara: integer;
var i, r: integer;
begin
  r := 0;
  for i := 1 to n do
    if cifre(a[i]) mod 2 = 0 then r := r + 1
    else writeln(a[i]);
  numara := r
end;
begin
  n := 4;
  a[1] := 75; a[2] := 308; a[3] := 1024; a[4] := 6;
  write(numara)
end.`,`#include <iostream>
using namespace std;
typedef int vector_t[10];
vector_t a; int n;
int cifre(int x){
  int k = 0;
  do { k++; x = x / 10; } while (x != 0);
  return k;
}
int numara(){
  int i, r = 0;
  for (i = 0; i < n; i++)
    if (cifre(a[i]) % 2 == 0) r++;
    else cout << a[i] << endl;
  return r;
}
int main(){
  n = 4;
  a[0] = 75; a[1] = 308; a[2] = 1024; a[3] = 6;
  cout << numara();
  return 0;
}`)}
};

// I.1 · 9p — unități de informație
const U=(id,q,ans,expl,d=2)=>O(id,'data','Rezolvă: '+q,rows('Formula de calcul (volum = număr de elemente · biți pe element)',['Calculul în biți',2],'Transformarea în octeți (1 octet = 8 biți)',['Rezultatul în octeți',2],'Transformarea în unitatea cerută (1 KiB = 1024 octeți)',['Rezultatul final: '+ans,2]),expl,P('I1',{difficulty:d,time:420}));
U('i1a','calculează volumul de memorie necesar pentru o imagine de 1024 × 768 pixeli, cu 24 de biți pe pixel, exprimat în KiB.','2304 KiB (2,25 MiB)','1024 · 768 = 786 432 pixeli; · 24 = 18 874 368 biți = 2 359 296 octeți = 2304 KiB.');
U('i1b','calculează volumul unei imagini de 800 × 600 pixeli, cu 16 biți pe pixel, exprimat în KiB.','937,5 KiB','800 · 600 = 480 000 pixeli; · 2 octeți = 960 000 octeți; 960 000 / 1024 = 937,5 KiB.');
U('i1c','un text are 2 pagini, fiecare cu 40 de rânduri a câte 64 de caractere, codificat în Unicode pe 16 biți. Calculează volumul în KiB.','10 KiB','2 · 40 · 64 = 5120 caractere; · 2 octeți = 10 240 octeți = 10 KiB.',1);
// I.1 · codificare binară și imagini cu niveluri de luminanță
const CODE=(id,n,k,unused,img,bits,res,expl)=>O(id,'data','Rezolvă: a) '+n+' obiecte sunt codificate cu cuvinte binare de aceeași lungime minimă. Determină lungimea minimă a cuvintelor. b) Câte cuvinte binare de această lungime rămân neutilizate? c) '+img,[['a) Relația 2^k ≥ N și lungimea minimă k = '+k,2],['b) Calculul 2^k − N = '+unused,2],['c) Biți pe pixel: i = log₂(numărul de niveluri) = '+bits,1],['c) Formula volumului: număr de pixeli · i',1],['c) Calculul în biți și în octeți',1],['c) Rezultatul: '+res,2]],expl,P('I1',{difficulty:2,time:480}));
CODE('i1d',90,7,38,'O imagine digitală are 256 × 128 pixeli și 64 de niveluri de luminanță. Calculează volumul ei în KB (1 KB = 1024 octeți).',6,'24 KB','a) 2⁶ = 64 < 90 ≤ 128 = 2⁷, deci k = 7; b) 128 − 90 = 38 de cuvinte neutilizate; c) 64 = 2⁶ → 6 biți pe pixel; 256 · 128 = 32 768 pixeli · 6 = 196 608 biți = 24 576 octeți = 24 KB.');
CODE('i1e',300,9,212,'O imagine digitală are 64 × 64 pixeli și 256 de niveluri de luminanță. Calculează volumul ei în KB (1 KB = 1024 octeți).',8,'4 KB','a) 2⁸ = 256 < 300 ≤ 512 = 2⁹, deci k = 9; b) 512 − 300 = 212; c) 256 = 2⁸ → 8 biți = 1 octet pe pixel; 64 · 64 = 4096 octeți = 4 KB.');
// I.2 · 9p — conversii
const B=(id,tasks,expl)=>O(id,'data','Efectuează conversiile, arătând calculele: '+tasks.map((t,i)=>String.fromCharCode(97+i)+') '+t[0]).join('; ')+'.',tasks.flatMap((t,i)=>[[String.fromCharCode(97+i)+') Metoda (împărțiri succesive / dezvoltare după puteri)',1],[String.fromCharCode(97+i)+') Calculele',1],[String.fromCharCode(97+i)+') Rezultatul: '+t[1],1]]),expl,P('I2',{difficulty:2,time:420}));
B('i2a',[['45₁₀ → baza 2','101101₂'],['11011₂ → baza 10','27₁₀'],['2F₁₆ → baza 10','47₁₀']],'45 = 32 + 8 + 4 + 1 = 101101₂; 11011₂ = 16 + 8 + 2 + 1 = 27; 2F₁₆ = 2 · 16 + 15 = 47.');
B('i2b',[['100₁₀ → baza 2','1100100₂'],['1010101₂ → baza 10','85₁₀'],['255₁₀ → baza 16','FF₁₆']],'100 = 64 + 32 + 4; 1010101₂ = 64 + 16 + 4 + 1 = 85; 255 = 15 · 16 + 15 = FF₁₆.');
B('i2c',[['57₁₀ → baza 8','71₈'],['1A₁₆ → baza 2','11010₂'],['111111₂ → baza 10','63₁₀']],'57 = 7 · 8 + 1 = 71₈; 1A₁₆ = 26 = 11010₂; 111111₂ = 64 − 1 = 63.');
B('i2d',[['(101,101)₂ → baza 10','5,625₁₀'],['(12,5)₁₀ → baza 2','1100,1₂'],['(3B,8)₁₆ → baza 10','59,5₁₀']],'(101,101)₂ = 4 + 1 + 0,5 + 0,125 = 5,625; 12 = 1100₂, iar 0,5 · 2 = 1,0 → partea fracționară ,1; (3B,8)₁₆ = 3 · 16 + 11 + 8/16 = 59,5.');
B('i2e',[['(17,25)₁₀ → baza 2','10001,01₂'],['(47,4)₈ → baza 10','39,5₁₀'],['(A,4)₁₆ → baza 2','1010,01₂']],'17 = 10001₂; 0,25 · 2 = 0,5 → 0; 0,5 · 2 = 1,0 → 1, deci ,01; (47,4)₈ = 4 · 8 + 7 + 4/8 = 39,5; fiecare cifră hexazecimală → 4 biți: A = 1010, 4 = 0100 → 1010,0100₂ = 1010,01₂.');
// I.3 · 7p — logică
const L=(id,vals,exprs,expl)=>O(id,'types','Pentru '+vals+', calculează valoarea expresiilor logice: '+exprs.map((e,i)=>(i+1)+') '+e[0]).join('; ')+'.',[...exprs.map((e,i)=>['Expresia '+(i+1)+': '+e[1],e[2]||1])],expl,P('I3',{difficulty:2,time:360}));
L('i3a','A = true, B = false, C = true',[['A and B','false'],['A or B','true'],['not A or C','true'],['(A or B) and not C','false'],['not (A and B) and C','true',2],['A xor C','false']],'and — adevărat doar dacă ambii operanzi sunt adevărați; or — dacă cel puțin unul; xor — dacă diferă.');
L('i3b','x = 5, y = 8',[['(x > 3) and (y < 5)','false'],['(x > 3) or (y < 5)','true'],['not (x = y)','true'],['(x mod 2 = 1) and (y mod 2 = 0)','true',2],['(x + y > 12) xor (y > x)','false'],['not ((x < y) or (y < 0))','false']],'x > 3 adevărat, y < 5 fals; x impar și y par — adevărat; 13 > 12 și 8 > 5 — xor dă fals.');
L('i3c','A = false, B = true, C = false',[['A or B and C','false'],['(A or B) and C','false'],['not A and B','true'],['not (A or C)','true',2],['A or not B or C','false'],['(A = C) and B','true']],'Prioritate: not, apoi and, apoi or; A or (B and C) = false or false = false.');
// I.3 · funcții logice, circuite combinaționale, bistabil (Curriculum XI — bazele aritmetice ale tehnicii de calcul)
const LF=(id,f,tasks,expl)=>O(id,'types','Fie funcția logică '+f+' (¬ — negație, & — conjuncție, ∨ — disjuncție). '+tasks.map((t,i)=>String.fromCharCode(97+i)+') '+t[0]).join(' '),tasks.map((t,i)=>[String.fromCharCode(97+i)+') '+t[1],t[2]]),expl,P('I3',{difficulty:2,time:480}));
LF('i3d','Y(x₁, x₂, x₃) = x₁ & ¬x₂ ∨ x₃',[['Scrie toate seturile de valori (x₁, x₂, x₃) pentru care Y = 0.','(0,0,0), (0,1,0), (1,1,0)',2],['Scrie formula numărului de funcții logice de n variabile și calculează-l pentru n = 3.','2^(2ⁿ); pentru n = 3: 2⁸ = 256',2],['Câte ieșiri are bistabilul asincron RS?','2 ieșiri (Q și ¬Q)',1],['Descrie circuitul combinațional care materializează funcția (ce porți și cum sunt legate).','NOT pe x₂; AND între x₁ și ¬x₂; OR între ieșirea porții AND și x₃',2]],'Y = 0 doar dacă x₃ = 0 și x₁ & ¬x₂ = 0, adică nu avem simultan x₁ = 1, x₂ = 0: rămân (0,0,0), (0,1,0), (1,1,0). Conjuncția are prioritate față de disjuncție.');
LF('i3e','Y(x₁, x₂, x₃) = ¬(x₁ ∨ x₂) ∨ x₁ & x₃',[['Scrie toate seturile de valori pentru care Y = 1.','(0,0,0), (0,0,1), (1,0,1), (1,1,1)',2],['Câte seturi de valori are o funcție logică de 4 variabile?','2⁴ = 16',1],['Câte funcții logice de 2 variabile există?','2^(2²) = 16',1],['Ce circuit secvențial păstrează un bit de informație?','bistabilul (de exemplu, bistabilul RS)',1],['Descrie circuitul combinațional al funcției.','OR(x₁, x₂) urmat de NOT; AND(x₁, x₃); OR între cele două ieșiri',2]],'¬(x₁ ∨ x₂) = 1 doar pentru x₁ = x₂ = 0 (x₃ oarecare); x₁ & x₃ = 1 pentru (1,0,1) și (1,1,1).');
LF('i3f','Y(x₁, x₂, x₃) = (x₁ ∨ ¬x₂) & ¬x₃',[['Scrie toate seturile de valori pentru care Y = 1.','(0,0,0), (1,0,0), (1,1,0)',2],['Scrie formula numărului de funcții logice de n variabile și calculează-l pentru n = 2.','2^(2ⁿ); pentru n = 2: 16',2],['Ce rol au intrările S și R ale bistabilului RS?','S (set) înscrie 1, R (reset) înscrie 0',1],['Descrie circuitul combinațional al funcției.','NOT pe x₂ și pe x₃; OR(x₁, ¬x₂); AND între ieșirea OR și ¬x₃',2]],'Y = 1 cere x₃ = 0 și (x₁ = 1 sau x₂ = 0): (0,0,0), (1,0,0), (1,1,0); pentru (0,1,0) paranteza este 0.');
// II.1 · 9p — tipuri de date
O('ii1a','types','Pentru fiecare valoare, indică tipul de date Pascal potrivit: a) 2025; b) −3,75; c) \'M\'; d) true; e) \'Chișinău\'. Apoi răspunde: f) Poate fi atribuită o valoare integer unei variabile real? g) Dar invers? h) Ce funcție transformă un real în integer prin rotunjire? i) Ce domeniu are tipul byte?',rows('a) integer','b) real','c) char','d) boolean','e) string','f) Da, tipurile sunt compatibile la atribuire (integer → real)','g) Nu, este necesară conversia (trunc / round)','h) round','i) 0..255'),'integer se poate atribui unei variabile real; invers — doar prin trunc sau round.',P('II1',{difficulty:2,time:420}));
O('ii1b','types','Se dau declarațiile: var a: integer; x: real; c: char; s: string; b: boolean. Indică dacă fiecare atribuire este corectă (C) sau greșită (G): 1) x := a; 2) a := x; 3) c := \'AB\'; 4) s := c; 5) b := a > 3; 6) a := length(s); 7) c := s[1]; 8) a := 7 / 2; 9) a := 7 div 2.',rows('1) C','2) G (real nu se atribuie la integer)','3) G (char conține un singur caracter)','4) C','5) C','6) C','7) C','8) G (/ dă rezultat real)','9) C'),'Operatorul / întoarce mereu real; div și mod lucrează cu întregi.',P('II1',{difficulty:2,time:420}));
O('ii1c','types','Completează tabelul: pentru tipurile integer, real, char, boolean și string indică câte o operație permisă; apoi pentru char, boolean, integer și byte — câte un exemplu de valoare validă.',rows('integer — div, mod, +, −, *','real — /, sqrt, +','char — ord, succ, pred, comparare','boolean — and, or, not','string — concatenarea (+), length, copy','char — exemplu: \'z\'','boolean — exemplu: false','integer — exemplu: −120','byte — exemplu: 200'),'Fiecare tip are operațiile lui; byte acceptă doar valori 0..255.',P('II1',{difficulty:2,time:420}));
// II.2 · 8p — expresii
const EX=(id,exprs,expl)=>O(id,'types','Calculează valorile expresiilor Pascal: '+exprs.map((e,i)=>(i+1)+') '+e[0]).join('; ')+'.',exprs.map((e,i)=>['Expresia '+(i+1)+': '+e[1],1]),expl,P('II2',{difficulty:2,time:360}));
EX('ii2a',[['17 div 5','3'],['17 mod 5','2'],['sqr(3) + sqrt(16)','13.0'],['trunc(7.8)','7'],['round(7.5)','8'],['(5 > 3) and (2 > 4)','false'],['ord(\'A\')','65'],['chr(66)','\'B\'']],'div — câtul întreg; mod — restul; sqrt dă real; trunc taie zecimalele; round(7.5) = 8.');
EX('ii2b',[['25 div 4 * 2','12'],['25 mod 4 + 3','4'],['abs(−7) + 2','9'],['round(2.4)','2'],['length(\'informatica\')','11'],['copy(\'Moldova\', 2, 3)','\'old\''],['succ(\'c\')','\'d\''],['not (3 = 3)','false']],'25 div 4 = 6, · 2 = 12; 25 mod 4 = 1; copy extrage 3 caractere de la poziția 2.');
EX('ii2c',[['100 div 7','14'],['100 mod 7','2'],['ord(\'a\') − ord(\'A\')','32'],['pos(\'a\', \'banana\')','2'],['upcase(\'q\')','\'Q\''],['10 / 4','2.5'],['odd(9)','true'],['pred(10)','9']],'Între literele mari și mici diferența de cod ASCII este 32; pos dă prima apariție.');
// II.2 · ce se afișează — secvențe în Pascal și în C++
const SQ=(id,init,rowsPC,expl)=>O(id,'programming','Variabilele au valorile inițiale '+init+'. Fiecare secvență se execută separat, pornind de la aceste valori. Scrie ce se afișează (rezolvă în limbajul ales):\n'+rowsPC.map((r,i)=>(i+1)+') Pascal: '+r[0]+'\n   C++: '+r[1]).join('\n'),rowsPC.map((r,i)=>['Secvența '+(i+1)+': '+r[2],2]),expl,P('II2',{difficulty:2,time:420}));
SQ('ii2d','x = 4, y = 9, s = 0, q = 1, c = \'B\' (char), i întreg',[['write(chr(ord(c) + 3));','cout << char(c + 3);','E'],['if (x > y) or (y mod x = 1) then write(x) else write(y);','if (x > y || y % x == 1) cout << x; else cout << y;','4'],['while x < y do begin q := q * 2; x := x + 2 end; write(q);','while (x < y) { q = q * 2; x = x + 2; } cout << q;','8'],['for i := 1 to 4 do s := s + i * i; write(s);','for (i = 1; i <= 4; i++) s = s + i * i; cout << s;','30']],'1) codul lui B + 3 → E; 2) 9 mod 4 = 1, condiția e adevărată → 4; 3) x = 4, 6, 8 → q = 2, 4, 8, apoi x = 10 oprește ciclul; 4) 1 + 4 + 9 + 16 = 30.');
SQ('ii2e','x = 7, y = 3, s = 0, q = 1, c = \'d\' (char), i întreg',[['write(upcase(c));','cout << char(toupper(c));','D'],["if not (x < y) and (x mod y = 2) then write('DA') else write('NU');",'if (!(x < y) && x % y == 2) cout << "DA"; else cout << "NU";','NU'],['repeat s := s + x; x := x - 2 until x < 0; write(s);','do { s = s + x; x = x - 2; } while (x >= 0); cout << s;','16'],['for i := y downto 1 do q := q * i; write(q);','for (i = y; i >= 1; i--) q = q * i; cout << q;','6']],'1) majuscula lui d → D; 2) 7 mod 3 = 1 ≠ 2 → NU; 3) s = 7, 12, 15, 16 (x = 5, 3, 1, −1); 4) 3 · 2 · 1 = 6.');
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
// III.1 · analiza unui program cu tip definit de utilizator și funcții
O('iii1g','programming','Analizează programul 4 (în limbajul ales) și răspunde: a) Scrie numele tipului de date structurat definit de utilizator. b) Câte variabile locale are funcția numara? c) Ce valoare returnează funcția cifre la primul apel? d) Scrie numele parametrului formal al funcției cifre. e) Ce se afișează la executarea programului? f) Ce calculează funcția cifre?',[['a) vector (Pascal) / vector_t (C++)',1],['b) 2 (i și r)',1],['c) 2 (numărul 75 are două cifre)',1],['d) x',1],['e) 308, 6 (pe rânduri separate), apoi 2',2],['f) numărul de cifre ale argumentului',1]],'Numerele cu număr impar de cifre (308 — 3 cifre, 6 — o cifră) sunt afișate în funcție; cele cu număr par (75, 1024) sunt numărate, deci la final se afișează 2.',P('III1',{passage:'s4',difficulty:3,time:600}));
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
// III.3 · calcul numeric (Curriculum XII — modelare și calcul numeric)
const INT=(id,task,expl)=>O(id,'programming','Elaborează un program care '+task,rows('Declararea variabilelor (tip real)','Atribuirea extremităților a, b și a numărului de divizări n','Calculul pasului h = (b − a) / n',['Instrucțiunea repetitivă corectă (i de la 1 la n sau de la 0 la n − 1)',2],['Calculul punctelor xᵢ și însumarea ariilor h · f(xᵢ)',2],'Afișarea rezultatului'),expl,P('III3',{difficulty:3,time:720}));
INT('iii3d','calculează aproximativ aria figurii delimitate de graficul funcției f(x) = x² + 1, axa Ox și dreptele x = 0, x = 2, prin metoda dreptunghiurilor de dreapta, cu n = 20 de divizări.','h = 0,1; xᵢ = a + i·h, i = 1..n; S = Σ h · f(xᵢ) = 0,1 · (0,01 · 2870 + 20) = 4,87 (valoarea exactă a integralei este 14/3 ≈ 4,667).');
INT('iii3e','calculează aproximativ integrala funcției f(x) = 1/x pe segmentul [1; 2] prin metoda dreptunghiurilor de stânga, cu n = 10 divizări.','h = 0,1; xᵢ = a + i·h, i = 0..n − 1; S ≈ 0,7188 (valoarea exactă este ln 2 ≈ 0,6931; metoda de stânga supraestimează o funcție descrescătoare).');
O('iii3f','programming','Elaborează un program care determină, prin metoda bisecției, cu precizia ε = 0,001, rădăcina ecuației x³ + x − 3 = 0 pe segmentul [1; 2].',rows('Declararea variabilelor reale','Definirea funcției f(x) = x³ + x − 3','Atribuirea a = 1, b = 2, ε = 0,001',['Ciclul cât timp b − a > ε, cu mijlocul c = (a + b) / 2',2],['Alegerea subsegmentului după semnul produsului f(a) · f(c)',2],'Afișarea rădăcinii aproximative'),'f(1) = −1 < 0, f(2) = 7 > 0, deci există o rădăcină; la fiecare pas se păstrează jumătatea în care f își schimbă semnul. Rezultat ≈ 1,213.',P('III3',{difficulty:3,time:720}));
// IV · 13p — baze de date
const DB=(id,table,tasks,expl)=>O(id,'files','Tabelul '+table+' Răspunde: '+tasks.map((t,i)=>String.fromCharCode(97+i)+') '+t[0]).join(' '),tasks.map((t,i)=>[String.fromCharCode(97+i)+') '+t[1],t[2]]),expl,P('IV',{difficulty:2,time:900}));
DB('iva','ELEVI(Nume, Prenume, Clasa, DataNașterii, Media) dintr-o bază de date Access.',[['Indică tipul de date potrivit pentru câmpurile Nume, DataNașterii și Media.','Text (Short Text), Date/Time, Number (zecimal)',3],['Propune o cheie primară și argumentează.','Un câmp nou IdElev (AutoNumber), unic pentru fiecare elev',2],['Scrie criteriul pentru elevii cu media cel puțin 9.','>= 9 în câmpul Media',2],['Scrie interogarea SQL care afișează numele și prenumele elevilor din clasa 12A, ordonați alfabetic după nume.','SELECT Nume, Prenume FROM ELEVI WHERE Clasa = \'12A\' ORDER BY Nume;',4],['Ce tip de interogare calculează media pe clase?','O interogare cu grupare (Totals / GROUP BY Clasa cu AVG)',2]],'Cheia primară identifică unic fiecare înregistrare; criteriile se scriu în rândul Criteria al grilei QBE.');
DB('ivb','CARTI(Cod, Titlu, Autor, An, Preț) al unei biblioteci, în Access.',[['Indică tipul de date pentru Cod, An și Preț.','AutoNumber / Number, Number, Currency',3],['Care câmp poate fi cheie primară? De ce?','Cod — este unic pentru fiecare carte',2],['Scrie criteriul pentru cărțile apărute între 2000 și 2020.','Between 2000 And 2020 în câmpul An',2],['Scrie interogarea SQL care afișează titlul și prețul cărților lui Ion Creangă, de la cea mai scumpă.','SELECT Titlu, Preț FROM CARTI WHERE Autor = \'Ion Creangă\' ORDER BY Preț DESC;',4],['Ce obiect Access se folosește pentru tipărirea listei de cărți?','Raportul (Report)',2]],'Between include limitele; ORDER BY … DESC sortează descrescător.');
DB('ivc','PRODUSE(Id, Denumire, Categorie, Cantitate, Preț) al unui magazin, în Access.',[['Indică tipul de date pentru Denumire, Cantitate și Preț.','Text, Number (întreg), Currency',3],['Explică rolul cheii primare.','Identifică unic fiecare produs și permite relațiile între tabele',2],['Scrie criteriul pentru produsele a căror denumire începe cu litera „M”.','Like "M*" în câmpul Denumire',2],['Scrie interogarea SQL care afișează denumirea și valoarea stocului (Cantitate · Preț) pentru categoria „Lactate”.','SELECT Denumire, Cantitate * Preț AS Valoare FROM PRODUSE WHERE Categorie = \'Lactate\';',4],['Ce tip de interogare mărește toate prețurile cu 10%?','Interogarea de actualizare (Update): Preț = Preț * 1,1',2]],'Like cu * caută după șablon; câmpurile calculate se definesc cu AS.');
O('ivd','files','În baza de date Access a unui liceu, tabelul ELEVI are câmpurile Cod, Nume, Clasa (Number), Bursa (Currency) și Premiant (Yes/No). a) Ce tip de interogare modifică datele existente? b) Completează, pentru regimul Design View, rândurile Field și Table ale interogării care afișează Nume, Clasa și Bursa. c) Ce scrii în rândul Update To, astfel încât bursa să crească cu 10%? d) Ce criteriu pui și pe ce câmp, pentru ca modificarea să-i privească doar pe premianți? e) Pentru câmpul Clasa, completează proprietățile: mărimea Byte, valoarea prestabilită 10, valori între 1 și 12, denumirea la afișare „Clasa elevului”.',[['a) Interogare de actualizare (Update Query)',2],['b) Field: Nume, Clasa, Bursa (și Premiant pentru criteriu); Table: ELEVI',2],['c) Update To (pe Bursa): [Bursa]*1,1',3],['d) Criteria: Yes (True) pe câmpul Premiant',2],['e) Field Size: Byte',1],['e) Default Value: 10',1],['e) Validation Rule: Between 1 And 12',1],['e) Caption: Clasa elevului',1]],'O interogare Update modifică valorile câmpului din rândul Update To doar pentru înregistrările care satisfac criteriul; proprietățile câmpului se stabilesc în Design View al tabelului.',P('IV',{difficulty:3,time:900}));
O('ive','files','O bază de date Access a unei biblioteci are tabelele CITITORI(CodCititor, Nume, Elev — Yes/No) și IMPRUMUTURI(CodI, CodCititor, Carte, Zile — Number). a) Ce relație există între tabele și prin ce câmp? b) Ce tip de interogare folosești pentru a modifica numărul de zile? c) Completează Field și Table pentru o interogare care afișează Nume, Carte și Zile. d) Ce scrii în Update To pentru ca toate împrumuturile cititorilor care nu sunt elevi să aibă 14 zile? e) Ce criteriu pui și pe ce câmp? f) Pentru câmpul Zile: mărimea Integer, valoarea prestabilită 14, valori între 1 și 60, denumirea la afișare „Zile de împrumut”.',[['a) Relație unu-la-mai-mulți (1:∞) prin CodCititor',2],['b) Interogare de actualizare (Update Query)',1],['c) Field: Nume (CITITORI), Carte și Zile (IMPRUMUTURI), Elev (CITITORI)',2],['d) Update To (pe Zile): 14',2],['e) Criteria: No (False) pe câmpul Elev',2],['f) Field Size: Integer',1],['f) Default Value: 14',1],['f) Validation Rule: Between 1 And 60',1],['f) Caption: Zile de împrumut',1]],'Un cititor poate avea mai multe împrumuturi → relație 1:∞ pe CodCititor; interogarea Update pune 14 în Zile doar pentru înregistrările cu Elev = No.',P('IV',{difficulty:3,time:900}));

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
 {id:'data',title:'Informația și sistemele de numerație',lesson:lesson('Subiectul I începe cu volumul informației (texte, imagini) și conversii între bazele 2, 8, 10 și 16.',['1 octet = 8 biți; 1 KiB = 1024 octeți.','Imagine: pixeli · biți pe pixel.','Text: caractere · biți pe caracter (Unicode 16 biți).','10 → 2: împărțiri succesive; 2 → 10: puteri ale lui 2.'],['V = lățime · înălțime · adâncime de culoare'],'1024 · 768 · 24 biți = 2304 KiB.',{points:['Conversia binar–zecimal: fiecare poziție este o putere a lui 2 (…16, 8, 4, 2, 1); 1011₂ = 8+0+2+1 = 11₁₀. Hexazecimalul grupează biții câte 4 (F = 1111₂ = 15₁₀).','Complementul față de 2 reprezintă numerele negative pe 8 biți: se inversează biții și se adaugă 1; 5 = 00000101, −5 = 11111011.','Capacitatea: 1 octet = 8 biți = 256 de valori (0–255); un text de n caractere ocupă n octeți în ASCII, iar în UTF-8 caracterele românești pot ocupa 2 octeți.'],example:'Pentru a stoca un număr între 0 și 1000 sunt suficienți 10 biți (2¹⁰ = 1024 valori); pe 8 biți (maxim 255) numărul 1000 s-ar depăși — criteriu de alegere a tipului.'})},
 {id:'types',title:'Logică, tipuri de date și expresii',lesson:lesson('Itemul I.3 verifică funcțiile logice (seturi de valori, numărul de funcții 2^(2ⁿ), circuite combinaționale, bistabilul RS); II.1 și II.2 — tipurile de date, compatibilitatea la atribuire, valorile expresiilor și secvențe de cod în Pascal sau C++.',['Prioritate: ¬ (not) > & (and) > ∨ (or).','Numărul de funcții logice de n variabile: 2^(2ⁿ); bistabilul RS are 2 ieșiri (Q, ¬Q).','C++: / între întregi dă câtul, % dă restul; Pascal: div, mod.','integer → real este permis; real → integer cere round / trunc.','div, mod — doar întregi; / — rezultat real.','ord, chr, succ, pred, length, copy, pos.'],[],'17 div 5 = 3; 17 mod 5 = 2.',{points:['Tipurile de bază (întreg, real, boolean, șir) au operatori specifici; împărțirea întreagă (div) și restul (mod) funcționează doar cu întregi.','Conversiile implicite pierd precizie: 7/2 = 3 la întregi, 3,5 la reali; conversia explicită (cast) se folosește pentru a controla pierderea.','Matricele (tablouri bidimensionale) se parcurg cu două bucle imbricate; accesul este O(1), parcurgerea completă O(n·m).'],example:'Pentru media a n note stocate într-un tablou, se folosește un acumulator (sumă) și un contor; dacă notele sunt întregi, media se convertește la real înainte de împărțire pentru a nu pierde zecimalele.'})},
 {id:'programming',title:'Programare: decizii, cicluri, șiruri',lesson:lesson('Itemii II.3, II.4, III.1 și III.3 cer programe cu decizii pe caractere, cicluri cu coduri ASCII, urmărirea unui program cu șiruri sau cu funcții definite de utilizator și calcul numeric (metoda dreptunghiurilor, bisecția).',["Mulțimi de caractere: c in ['0'..'9'].",'Literă mică → mare: chr(ord(c) − 32) sau upcase.','Suma armonică: s := s + 1/i (s de tip real).','Integrare prin dreptunghiuri: h = (b − a)/n, S = Σ h · f(xᵢ); bisecția înjumătățește segmentul după semnul lui f.','La urmărire, notează valorile variabilelor la fiecare pas.'],[],'Pentru „BAC 2025”, inversul fără spații este „5202CAB”.',{points:['Structurile de control: secvență, selecție (if–else), repetiție (for/while); orice algoritm se construiește din aceste trei — principiul structurării.','Recursivitatea: o funcție se apelează pe sine cu o problemă mai mică și are un caz de bază; factorial(n) = n × factorial(n−1), factorial(0) = 1.','Complexitatea: căutarea liniară este O(n), cea binară (pe tablou sortat) O(log n); alegerea algoritmului contează la volume mari.'],example:'Pentru a găsi maximul dintr-un tablou: se pornește cu primul element ca maxim curent, se parcurge restul și se actualizează când se găsește unul mai mare — O(n) comparații, nici una în plus.'})},
 {id:'files',title:'Fișiere, subprograme și baze de date',lesson:lesson('Itemul III.2 cere un program complet cu fișiere text și o funcție; subiectul IV — o bază de date Access și o interogare.',['assign, reset (citire), rewrite (scriere), close.','while not eof(f) do readln(f, x).','Cheia primară identifică unic înregistrarea.',"SQL: SELECT … FROM … WHERE … ORDER BY …."],[],'SELECT Nume FROM ELEVI WHERE Media >= 9 ORDER BY Nume;',{points:['Operațiile cu fișiere: deschidere (citire/scriere/adaugare), parcurgere linie cu linie, închidere; resursele se eliberează chiar și la erori.','Structurile de date: stiva (LIFO — ultimul intrat, primul ieșit) pentru parantezare/expresii, coada (FIFO) pentru programări, lista pentru colecții dinamice.','Validarea intrărilor: datele din fișier pot fi incomplete sau incorecte; un program robust verifică tipul și domeniul înainte de calcul.'],example:'La procesarea unui fișier cu note (câte una pe linie), se citește fiecare linie, se convertește la număr, se sare peste valorile incorecte și se calculează media doar a valorilor valide.'})},
 {id:'revision',title:'Teste complete',lesson:lesson('Testul are patru subiecte, 100 de puncte, 180 de minute: I (25), II (32), III (30), IV (13).',['Scrie programele complet: declarații, citire, prelucrare, afișare.','La examen bifezi limbajul: Pascal sau C/C++.','Testează mental programul pe un exemplu.'],[],'Notă estimată după un barem de convertire orientativ (100 de puncte).',{points:['Strategie probă practică: se citește întregul enunț, se scrie pseudocodul pe hârtie, apoi se codifică; testarea cu date mici (3–5 valori) prinde majoritatea erorilor.','Cazuri de frontieră: tablou gol, un singur element, valori egale, valori negative — acestea sunt cele care „strică" soluțiile aparent corecte.','Erori frecvente: condiții cu < în loc de ≤, bucle infinite (contor neincrementat), indexare de la 0 vs 1 și confuzia atribuirii (=) cu egalitatea (==).'],example:'Simulare: se rezolvă un subiect de tip „suma elementelor pare dintr-un tablou" — condiția (x mod 2 = 0), acumulatorul și testul cu tabloul [1,2,3,4] (rezultat 6) confirmă soluția.'})}
];

export default {
 schema:'mypocket-exam-bank/v1',country:'MD',exam:'bac12',subject:'computing',language:'ro',
 title:'Bacalaureat — Informatica (profil real)',status:'review-pending',
 source:'https://ance.gov.md/sites/default/files/12_inf_barem_r_ro_sb25.pdf',
 official:[{type:'test',url:'https://ance.gov.md/sites/default/files/12_inf_test_r_ro_sb25.pdf'},{type:'barem',url:'https://ance.gov.md/sites/default/files/12_inf_barem_r_ro_sb25.pdf'}],
 notice:'Itemi originali de antrenament după structura testului ANCE la informatică, profil real (4 subiecte, 100 de puncte). Programele-suport sunt date în Pascal și în C++ (la examen bifezi unul dintre ele). Nota se estimează cu un barem de convertire orientativ.',
 simulation:{minutes:180,office:0,total:100,formulaSheet:false,
  gradeScale:[[0,1],[1,2],[9,3],[17,4],[25,5],[42,6],[58,7],[74,8],[87,9],[96,10]],
  parts:[
  {id:'I1',label:'Subiectul I · 1 · 9 puncte (volumul informației)',take:1,types:['open']},
  {id:'I2',label:'Subiectul I · 2 · 9 puncte (sisteme de numerație)',take:1,types:['open']},
  {id:'I3',label:'Subiectul I · 3 · 7 puncte (funcții logice și circuite)',take:1,types:['open']},
  {id:'II1',label:'Subiectul II · 1 · 9 puncte (tipuri de date)',take:1,types:['open']},
  {id:'II2',label:'Subiectul II · 2 · 8 puncte (expresii și secvențe de cod)',take:1,types:['open']},
  {id:'II3',label:'Subiectul II · 3 · 8 puncte (decizie pe caractere)',take:1,types:['open']},
  {id:'II4',label:'Subiectul II · 4 · 7 puncte (coduri ASCII)',take:1,types:['open']},
  {id:'III1',label:'Subiectul III · 1 · 7 puncte (urmărirea unui program)',take:1,passage:true,passageItems:1,types:['open']},
  {id:'III2',label:'Subiectul III · 2 · 15 puncte (fișiere și subprogram)',take:1,types:['open']},
  {id:'III3',label:'Subiectul III · 3 · 8 puncte (calcul numeric)',take:1,types:['open']},
  {id:'IV',label:'Subiectul IV · 13 puncte (bază de date)',take:1,types:['open']}
 ]},
 passages,chapters,items
};
