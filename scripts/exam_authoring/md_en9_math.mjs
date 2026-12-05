// Republica Moldova · Examenul de absolvire a gimnaziului (clasa a IX-a) — Matematică.
// Bancă ORIGINALĂ de antrenament după structura testelor ANCE (12 itemi, 50 de puncte, 120 de minute):
//   1 (3p) · 2 (2p) · 3 (2p) răspuns scurt · 4 procente (5p) · 5 puteri/radicali (5p) · 6 ecuație de gradul II (4p)
//   7 geometrie plană (5p) · 8 problemă cu sistem (5p) · 9 inecuații/DVA (5p) · 10 corpuri (4p)
//   11 expresii raționale (6p) · 12 funcții (4p).
// Nota se estimează după un barem de convertire orientativ (ANCE publică baremul exact pentru fiecare sesiune).
import {bankKit,lesson} from './_kit.mjs';
const {items,S,M,N,O,MA,OR}=bankKit('md-en9-m-');
const P=(part,o={})=>({part,difficulty:2,...o});

// ── Itemul 1 (3p): calcule, câte 1p pentru fiecare casetă ──
MA('p1a','numbers','Asociază fiecare expresie cu valoarea ei.',[['(−3)² − 12','−3'],['2⁵ : 8','4'],['−4 · 3','−12']],'(−3)² = 9, deci 9 − 12 = −3; 2⁵ = 32, 32 : 8 = 4; −4 · 3 = −12.',P('P1',{points:3,difficulty:1}));
MA('p1b','numbers','Completează: asociază fiecare calcul cu valoarea obținută.',[['√49 − 10','−3'],['1,2 · 5','6'],['(−2)⁴','16']],'√49 = 7, 7 − 10 = −3; 1,2 · 5 = 6; (−2)⁴ = 16 (exponent par, rezultat pozitiv).',P('P1',{points:3,difficulty:1}));
MA('p1c','numbers','Asociază fiecare calcul cu rezultatul lui.',[['3/4 + 1/4','1'],['0,25 · 20','5'],['−7 + 2 · 3','−1']],'3/4 + 1/4 = 4/4 = 1; 0,25 · 20 = 5; înmulțirea se face înaintea adunării: −7 + 6 = −1.',P('P1',{points:3,difficulty:1}));
// ── Itemul 2 (2p) ──
S('p2a','numbers','Ce semn completează corect relația 0,(3) … 1/3?',['=','<','>','≠'],0,'0,(3) = 3/9 = 1/3, deci numerele sunt egale.',P('P2',{points:2,difficulty:1,time:60}));
S('p2b','numbers','Care dintre numerele de mai jos este irațional?',['√7','√9','0,(6)','−2/5'],0,'√9 = 3 este natural, 0,(6) = 2/3 și −2/5 sunt raționale; 7 nu este pătrat perfect, deci √7 este irațional.',P('P2',{points:2,difficulty:1,time:60}));
S('p2c','numbers','Cel mai mare divizor comun al numerelor 24 și 36 este:',['12','6','72','4'],0,'24 = 2³ · 3, 36 = 2² · 3²; c.m.m.d.c. = 2² · 3 = 12 (72 este c.m.m.m.c.).',P('P2',{points:2,difficulty:1,time:60}));
// ── Itemul 3 (2p) ──
N('p3a','geometry','Într-un triunghi, două unghiuri au 47° și 63°. Care este măsura celui de-al treilea unghi (în grade)?',70,'Suma unghiurilor unui triunghi este 180°: 180° − 47° − 63° = 70°.',P('P3',{points:2,difficulty:1,time:60}));
N('p3b','geometry','Un dreptunghi are lungimea de 9 cm și lățimea de 4 cm. Calculează aria lui (în cm²).',36,'Aria dreptunghiului = L · l = 9 · 4 = 36 cm².',P('P3',{points:2,difficulty:1,time:60}));
N('p3c','geometry','Un cerc are raza de 5 cm. Care este lungimea diametrului (în cm)?',10,'Diametrul este dublul razei: d = 2r = 10 cm.',P('P3',{points:2,difficulty:1,time:60}));
// ── Itemul 4 (5p): procente ──
O('p4a','numbers','Prețul unui telefon a fost de 4 500 de lei. După o reducere, telefonul costă 3 825 de lei. Cu câte procente s-a redus prețul?',[['Calculul reducerii: 4 500 − 3 825 = 675 de lei',1],['Scrierea raportului (proporției) 675 / 4 500 · 100 %',2],['Calculul: 15 %',1],['Răspuns corect: prețul s-a redus cu 15 %',1]],'Procentul de reducere = reducerea / prețul inițial · 100 % = 675 / 4 500 · 100 % = 15 %.',P('P4',{time:420}));
O('p4b','numbers','Într-o școală învață 640 de elevi, iar 35 % dintre ei practică un sport. Câți elevi nu practică niciun sport?',[['Calculul: 35 % din 640 = 0,35 · 640',1],['Obținerea a 224 de elevi care practică sport',1],['Calculul: 640 − 224',2],['Răspuns corect: 416 elevi',1]],'Se poate calcula și direct 65 % din 640 = 416.',P('P4',{time:420}));
O('p4c','numbers','Un depozit bancar de 12 000 de lei aduce o dobândă anuală de 6 %. Ce sumă va fi în cont după un an?',[['Calculul dobânzii: 6 % din 12 000 = 0,06 · 12 000',2],['Obținerea dobânzii de 720 de lei',1],['Calculul: 12 000 + 720',1],['Răspuns corect: 12 720 de lei',1]],'Suma finală = 12 000 · 1,06 = 12 720 de lei.',P('P4',{time:420}));
// ── Itemul 5 (5p): puteri și radicali ──
O('p5a','numbers','Calculează: 2⁷ · 4⁻² + (1/3)⁻².',[['Scrierea 4⁻² = 2⁻⁴',1],['Calculul 2⁷ · 2⁻⁴ = 2³ = 8',2],['Calculul (1/3)⁻² = 9',1],['Rezultatul corect: 17',1]],'La înmulțirea puterilor cu aceeași bază se adună exponenții; o putere cu exponent negativ se inversează.',P('P5',{time:360}));
O('p5b','numbers','Calculează: (√12 + √27) · √3.',[['Scrierea √12 = 2√3',1],['Scrierea √27 = 3√3',1],['Obținerea 5√3',1],['Calculul 5√3 · √3 = 15',2]],'Se scot factorii de sub radical, se adună termenii asemenea, apoi √3 · √3 = 3.',P('P5',{time:360}));
O('p5c','numbers','Calculează: (5³)² : 5⁴ − 3⁰.',[['Calculul (5³)² = 5⁶',1],['Calculul 5⁶ : 5⁴ = 5² = 25',2],['Scrierea 3⁰ = 1',1],['Rezultatul corect: 24',1]],'Puterea unei puteri: se înmulțesc exponenții; la împărțire se scad; orice număr nenul la puterea 0 este 1.',P('P5',{time:360}));
// ── Itemul 6 (4p): ecuația de gradul II ──
O('p6a','algebra','Rezolvă în ℝ ecuația x² − 5x + 6 = 0 și determină suma pătratelor soluțiilor.',[['Calculul Δ = 25 − 24 = 1',1],['Obținerea x₁ = 2',1],['Obținerea x₂ = 3',1],['Răspuns: 2² + 3² = 13',1]],'x = (5 ± 1) / 2, deci soluțiile sunt 2 și 3.',P('P6',{time:360}));
O('p6b','algebra','Rezolvă în ℝ ecuația 2x² + 3x − 2 = 0 și indică produsul soluțiilor.',[['Calculul Δ = 9 + 16 = 25',1],['Obținerea x₁ = 1/2',1],['Obținerea x₂ = −2',1],['Răspuns: produsul este −1',1]],'x = (−3 ± 5) / 4; verificare cu Viète: x₁ · x₂ = c / a = −2 / 2 = −1.',P('P6',{time:360}));
O('p6c','algebra','Rezolvă în ℝ ecuația x² − 4x − 5 = 0 și determină modulul diferenței soluțiilor.',[['Calculul Δ = 16 + 20 = 36',1],['Obținerea x₁ = 5',1],['Obținerea x₂ = −1',1],['Răspuns: |5 − (−1)| = 6',1]],'x = (4 ± 6) / 2, deci soluțiile sunt 5 și −1.',P('P6',{time:360}));
// ── Itemul 7 (5p): geometrie plană ──
O('p7a','geometry','Triunghiul ABC este dreptunghic în C, cu catetele AC = 6 cm și BC = 8 cm. Calculează lungimea ipotenuzei AB și a înălțimii CH.',[['Aplicarea teoremei lui Pitagora: AB² = 6² + 8²',1],['Obținerea AB = 10 cm',1],['Calculul ariei: A = 6 · 8 / 2 = 24 cm²',1],['Scrierea CH = 2A / AB (sau CH = AC · BC / AB)',1],['Obținerea CH = 4,8 cm',1]],'Înălțimea din unghiul drept = produsul catetelor / ipotenuză = 48 / 10 = 4,8 cm.',P('P7',{time:480}));
O('p7b','geometry','Un romb are diagonalele de 10 cm și 24 cm. Calculează aria și perimetrul rombului.',[['Formula ariei: A = d₁ · d₂ / 2',1],['Obținerea A = 120 cm²',1],['Pitagora în triunghiul cu semidiagonalele 5 cm și 12 cm',1],['Obținerea laturii de 13 cm',1],['Obținerea perimetrului P = 52 cm',1]],'Diagonalele rombului sunt perpendiculare și se înjumătățesc: latura² = 5² + 12² = 169.',P('P7',{time:480}));
O('p7c','geometry','Trapezul isoscel ABCD are bazele AB = 14 cm, CD = 6 cm și laturile neparalele de 5 cm. Calculează înălțimea și aria trapezului.',[['Proiecția laturii neparalele pe bază: (14 − 6) / 2 = 4 cm',1],['Pitagora: h² = 5² − 4²',1],['Obținerea h = 3 cm',1],['Formula ariei: A = (B + b) · h / 2',1],['Obținerea A = 30 cm²',1]],'A = (14 + 6) · 3 / 2 = 30 cm².',P('P7',{time:480}));
// ── Itemul 8 (5p): problemă rezolvată cu un sistem ──
const SYS=[['Prima ecuație a sistemului',1],['A doua ecuație a sistemului',1],['Determinarea primei necunoscute',1],['Determinarea celei de-a doua necunoscute',1],['Răspuns corect formulat',1]];
O('p8a','algebra','La un concert s-au vândut 120 de bilete, unele cu 50 de lei, altele cu 80 de lei, încasându-se 7 200 de lei. Câte bilete de fiecare fel s-au vândut?',SYS,'x + y = 120 și 50x + 80y = 7 200 ⇒ x = 80 de bilete a câte 50 de lei, y = 40 de bilete a câte 80 de lei.',P('P8',{time:480}));
O('p8b','algebra','Într-o curte sunt găini și iepuri: în total 30 de capete și 84 de picioare. Câte găini și câți iepuri sunt?',SYS,'g + i = 30 și 2g + 4i = 84 ⇒ i = 12 iepuri, g = 18 găini.',P('P8',{time:480}));
O('p8c','algebra','Suma a două numere este 47, iar diferența lor este 13. Află cele două numere.',SYS,'x + y = 47, x − y = 13 ⇒ 2x = 60, x = 30, y = 17.',P('P8',{time:420}));
// ── Itemul 9 (5p): inecuații și DVA ──
O('p9a','algebra','Determină domeniul valorilor admisibile (DVA) al expresiei E(x) = √(x + 2) / √(10 − 2x).',[['Condiția x + 2 ≥ 0',1],['Condiția 10 − 2x > 0 (radicand pozitiv la numitor)',1],['Rezolvarea: x ≥ −2',1],['Rezolvarea: x < 5',1],['Răspuns: x ∈ [−2; 5)',1]],'La numitor radicandul trebuie să fie strict pozitiv, la numărător doar nenegativ.',P('P9',{time:420}));
O('p9b','algebra','Rezolvă în mulțimea numerelor naturale inecuația 3(x − 2) − 5 ≤ 2x + 1.',[['Desfacerea parantezei: 3x − 6 − 5 ≤ 2x + 1',1],['Gruparea termenilor: 3x − 2x ≤ 1 + 11',1],['Obținerea x ≤ 12',1],['Restricția x ∈ ℕ',1],['Răspuns: S = {0, 1, 2, …, 12}',1]],'După rezolvarea în ℝ (x ≤ 12) se păstrează doar numerele naturale.',P('P9',{time:420}));
O('p9c','algebra','Rezolvă în ℝ sistemul de inecuații: 2x − 3 > 1 și 5 − x ≥ −2.',[['Rezolvarea primei inecuații: 2x > 4',1],['Obținerea x > 2',1],['Rezolvarea celei de-a doua: −x ≥ −7',1],['Obținerea x ≤ 7 (schimbarea sensului la împărțirea cu −1)',1],['Răspuns: x ∈ (2; 7]',1]],'Soluția sistemului este intersecția soluțiilor celor două inecuații.',P('P9',{time:420}));
// ── Itemul 10 (4p): corpuri geometrice ──
O('p10a','geometry','Un cub de ceară cu muchia de 6 cm este topit și turnat în cuburi mici cu muchia de 2 cm. Câte cuburi mici se obțin?',[['Volumul cubului mare: 6³ = 216 cm³',1],['Volumul unui cub mic: 2³ = 8 cm³',1],['Împărțirea 216 : 8',1],['Răspuns: 27 de cuburi',1]],'Volumul se păstrează la topire: numărul de cuburi = raportul volumelor.',P('P10',{time:360}));
O('p10b','geometry','Un acvariu în formă de paralelipiped dreptunghic are dimensiunile 50 cm, 30 cm și 40 cm (înălțimea). Câți litri de apă conține dacă este umplut până la 3/4 din înălțime?',[['Volumul acvariului: 50 · 30 · 40 = 60 000 cm³',1],['Transformarea: 60 000 cm³ = 60 L',1],['Calculul 3/4 din 60 L',1],['Răspuns: 45 L',1]],'1 L = 1 dm³ = 1 000 cm³; se poate calcula și direct cu înălțimea apei de 30 cm.',P('P10',{time:360}));
O('p10c','geometry','Un cilindru are raza bazei de 3 cm și înălțimea de 10 cm. Calculează volumul cilindrului (în funcție de π).',[['Formula V = πr²h',1],['Calculul r² = 9',1],['Calculul π · 9 · 10',1],['Răspuns: 90π cm³',1]],'Volumul cilindrului = aria bazei · înălțimea.',P('P10',{time:300}));
// ── Itemul 11 (6p): expresii raționale ──
O('p11a','algebra','Se dă expresia E(x) = (x² − 9) / (x² + 3x). Simplifică expresia și rezolvă ecuația E(x) = 1/2.',[['DVA: x ≠ 0 și x ≠ −3',1],['Descompunerea x² − 9 = (x − 3)(x + 3)',1],['Descompunerea x² + 3x = x(x + 3)',1],['Obținerea E(x) = (x − 3) / x',1],['Rezolvarea ecuației: 2(x − 3) = x, x = 6',1],['Verificarea apartenenței la DVA',1]],'x = 6 aparține DVA, deci este soluție.',P('P11',{difficulty:3,time:600}));
O('p11b','algebra','Se dă expresia E(x) = (x² − 4x + 4) / (x² − 4). Simplifică expresia și calculează E(4).',[['DVA: x ≠ 2 și x ≠ −2',1],['Scrierea x² − 4x + 4 = (x − 2)²',1],['Scrierea x² − 4 = (x − 2)(x + 2)',1],['Obținerea E(x) = (x − 2) / (x + 2)',1],['Înlocuirea x = 4',1],['Răspuns: E(4) = 1/3',1]],'E(4) = (4 − 2) / (4 + 2) = 2/6 = 1/3.',P('P11',{difficulty:3,time:600}));
O('p11c','algebra','Adu la forma cea mai simplă expresia E(x) = 1/(x − 1) − 1/(x + 1) și determină valorile lui x pentru care E(x) = 1/4.',[['DVA: x ≠ 1 și x ≠ −1',1],['Aducerea la numitor comun (x − 1)(x + 1)',1],['Obținerea E(x) = 2 / (x² − 1)',1],['Obținerea ecuației x² − 1 = 8',1],['Rezolvarea: x = ±3',1],['Verificarea apartenenței la DVA',1]],'Numărătorul: (x + 1) − (x − 1) = 2; ambele soluții, 3 și −3, aparțin DVA.',P('P11',{difficulty:3,time:600}));
// ── Itemul 12 (4p): funcții ──
O('p12a','functions','Funcția f: ℝ → ℝ, f(x) = x² − 6x + m. Determină m știind că f(1) = 0, apoi află valoarea minimă a funcției.',[['Scrierea ecuației f(1) = 1 − 6 + m = 0',1],['Obținerea m = 5',1],['Abscisa vârfului: x = −b / 2a = 3',1],['Valoarea minimă: f(3) = −4',1]],'Valoarea minimă se poate calcula și cu −Δ / 4a = −16 / 4 = −4.',P('P12',{difficulty:3,time:420}));
O('p12b','functions','Determină coordonatele punctelor de intersecție ale graficului funcției f(x) = x² − 2x − 3 cu axele de coordonate.',[['Intersecția cu Oy: (0; −3)',1],['Scrierea ecuației x² − 2x − 3 = 0',1],['Rezolvarea: x = 3 și x = −1',1],['Intersecțiile cu Ox: (3; 0) și (−1; 0)',1]],'Pentru Oy se calculează f(0); pentru Ox se rezolvă f(x) = 0.',P('P12',{time:420}));
O('p12c','functions','Graficul funcției f(x) = ax + b trece prin punctele A(1; 5) și B(−1; 1). Determină a și b, apoi calculează f(3).',[['Scrierea sistemului a + b = 5 și −a + b = 1',1],['Obținerea b = 3',1],['Obținerea a = 2',1],['Calculul f(3) = 9',1]],'f(x) = 2x + 3, deci f(3) = 2 · 3 + 3 = 9.',P('P12',{time:420}));

// ── Antrenament suplimentar (nu intră în simulare) ──
const X=(id,ch,prompt,answer,expl,d=1)=>N(id,ch,prompt,answer,expl,{difficulty:d,time:90});
X('f1','functions','Pentru f(x) = 3x − 4, calculează f(2).',2,'f(2) = 3 · 2 − 4 = 2.');
X('f2','functions','Care este zeroul funcției f(x) = 2x − 10?',5,'2x − 10 = 0 ⇒ x = 5.');
X('f3','functions','Pentru f(x) = x² − 4x + 1, care este abscisa vârfului parabolei?',2,'x_v = −b / 2a = 4 / 2 = 2.',2);
S('f4','functions','Graficul funcției f(x) = −2x + 3 intersectează axa Oy în punctul:',['(0; 3)','(3; 0)','(0; −2)','(1,5; 0)'],0,'Intersecția cu Oy are abscisa 0: f(0) = 3.',{difficulty:1,time:60});
S('f5','functions','Funcția f(x) = −x² + 4 are:',['valoarea maximă 4','valoarea minimă 4','valoarea maximă −4','valoarea minimă 0'],0,'Coeficientul lui x² este negativ, deci parabola are un maxim, atins în x = 0: f(0) = 4.',{difficulty:2,time:60});
X('a1','algebra','Rezolvă ecuația 3x − 7 = 11. x = ?',6,'3x = 18 ⇒ x = 6.');
X('a2','algebra','Dacă x + y = 10 și x − y = 4, atunci x = ?',7,'Adunând ecuațiile: 2x = 14 ⇒ x = 7.');
X('g1','geometry','Un pătrat are diagonala de 6√2 cm. Câți centimetri are latura?',6,'Diagonala pătratului este l√2, deci l = 6 cm.',2);

const chapters=[
 {id:'numbers',title:'Numere și calcule',lesson:lesson('Itemii 1, 2, 4 și 5 verifică ordinea operațiilor, numerele raționale și iraționale, divizibilitatea, procentele, puterile cu exponent întreg și radicalii. Scrie fiecare pas: punctajul se acordă pe etape.',['Ordinea operațiilor: paranteze, puteri, înmulțiri/împărțiri, adunări/scăderi.','a⁻ⁿ = 1/aⁿ; aᵐ · aⁿ = aᵐ⁺ⁿ; (aᵐ)ⁿ = aᵐⁿ.','√(a²b) = a√b pentru a ≥ 0.','p % din N = p · N / 100.'],['p % din N = p·N/100','aᵐ · aⁿ = aᵐ⁺ⁿ','√a · √a = a'],'Reducere de 675 din 4 500 → 675/4 500 · 100 % = 15 %.')},
 {id:'algebra',title:'Ecuații, inecuații și expresii',lesson:lesson('Itemii 6, 8, 9 și 11 cer rezolvarea ecuațiilor de gradul II, a problemelor prin sisteme, a inecuațiilor și simplificarea expresiilor raționale (cu DVA). Începe întotdeauna cu DVA când apar numitori sau radicali.',['Δ = b² − 4ac; x = (−b ± √Δ) / 2a.','Viète: x₁ + x₂ = −b/a; x₁ · x₂ = c/a.','La înmulțirea/împărțirea unei inecuații cu un număr negativ se schimbă sensul.','Formule: a² − b² = (a − b)(a + b); (a ± b)² = a² ± 2ab + b².'],['Δ = b² − 4ac','a² − b² = (a − b)(a + b)'],'x² − 9 / (x² + 3x) = (x − 3)/x, cu x ≠ 0 și x ≠ −3.')},
 {id:'geometry',title:'Geometrie',lesson:lesson('Itemii 3, 7 și 10 verifică unghiurile triunghiului, teorema lui Pitagora, ariile figurilor plane și volumele corpurilor. Fă un desen și notează pe el datele.',['Suma unghiurilor triunghiului: 180°.','Pitagora: c² = a² + b² în triunghiul dreptunghic.','Arii: triunghi b·h/2, romb d₁·d₂/2, trapez (B + b)·h/2.','Volume: cub a³, paralelipiped L·l·h, cilindru πr²h.'],['c² = a² + b²','A_trapez = (B + b)·h/2','V_cilindru = πr²h'],'Catete 6 și 8 → ipotenuza 10, înălțimea 6 · 8 / 10 = 4,8.')},
 {id:'functions',title:'Funcții',lesson:lesson('Itemul 12 verifică funcția liniară și funcția de gradul II: valori, zerouri, intersecții cu axele, vârful parabolei și valoarea minimă/maximă.',['Intersecția cu Oy: (0; f(0)); cu Ox: f(x) = 0.','Vârful parabolei: x = −b/2a, y = −Δ/4a.','a > 0: minim; a < 0: maxim.','Graficul trece prin A(x; y) ⇔ f(x) = y.'],['x_v = −b/2a','y_v = −Δ/4a'],'f(x) = x² − 6x + 5: vârful (3; −4).')},
 {id:'revision',title:'Teste complete',lesson:lesson('Simularea are structura testului ANCE: 12 itemi, 50 de puncte, 120 de minute. Nota se obține din punctaj după un barem de convertire (aici orientativ).',['Rezolvă întâi itemii 1–3 (răspuns scurt).','Lasă 25–30 de minute pentru itemii 11 și 12.','Verifică DVA și unitățile de măsură.'],[],'50 de puncte: 48–50 → nota 10; 13–20 → nota 5 (orientativ).')}
];

export default {
 schema:'mypocket-exam-bank/v1',country:'MD',exam:'en9',subject:'math',language:'ro',
 title:'Examen de absolvire a gimnaziului — Matematică',status:'review-pending',
 source:'https://ance.gov.md/',
 official:[{type:'test',url:'https://ance.gov.md/sites/default/files/09_mat_test_ro_sb25.pdf'}],
 notice:'Itemi ORIGINALI de antrenament după structura testelor ANCE (12 itemi, 50 de puncte). Nota se estimează cu un barem de convertire orientativ; ANCE stabilește baremul exact pentru fiecare sesiune.',
 simulation:{minutes:120,office:0,total:50,formulaSheet:false,
  gradeScale:[[0,1],[1,2],[5,3],[9,4],[13,5],[21,6],[29,7],[37,8],[44,9],[48,10]],
  parts:[
  {id:'P1',label:'Itemul 1 · 3 puncte',take:1,types:['match']},
  {id:'P2',label:'Itemul 2 · 2 puncte',take:1,types:['single']},
  {id:'P3',label:'Itemul 3 · 2 puncte',take:1,types:['numeric']},
  {id:'P4',label:'Itemul 4 · 5 puncte (procente)',take:1,types:['open']},
  {id:'P5',label:'Itemul 5 · 5 puncte (puteri, radicali)',take:1,types:['open']},
  {id:'P6',label:'Itemul 6 · 4 puncte (ecuația de gradul II)',take:1,types:['open']},
  {id:'P7',label:'Itemul 7 · 5 puncte (geometrie plană)',take:1,types:['open']},
  {id:'P8',label:'Itemul 8 · 5 puncte (problemă)',take:1,types:['open']},
  {id:'P9',label:'Itemul 9 · 5 puncte (inecuații, DVA)',take:1,types:['open']},
  {id:'P10',label:'Itemul 10 · 4 puncte (corpuri)',take:1,types:['open']},
  {id:'P11',label:'Itemul 11 · 6 puncte (expresii raționale)',take:1,types:['open']},
  {id:'P12',label:'Itemul 12 · 4 puncte (funcții)',take:1,types:['open']}
 ]},
 chapters,items
};
