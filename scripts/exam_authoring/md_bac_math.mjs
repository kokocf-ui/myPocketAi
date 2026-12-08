// Republica Moldova · Bacalaureat — Matematica, profil real (proba de profil).
// Bancă ORIGINALĂ de antrenament după structura testului ANCE 2025 (100 de puncte, 180 de minute):
//   1 (5p) calcul cu radicali/puteri · 2 (5p) ecuație exponențială · 3 (8p) numere complexe · 4 (8p) trigonometrie
//   5 (8p) inecuație logaritmică · 6 (5p) corpuri · 7 (8p) distanțe în spațiu · 8 (8p) geometrie plană
//   9 (5p) progresii · 10a/10b/10c (8p fiecare) extreme, asimptote, integrale · 11 (8p) probabilități · 12 (8p) binom
import {bankKit,lesson} from './_kit.mjs';
const {items,S,M,N,O,MA,OR}=bankKit('md-bac-m-');
const P=(part,o={})=>({part,...o});

// 1 · 5p
N('i1a','algebra','Calculează: (√12 − √3)² + 2⁻¹ · 4.',5,'√12 = 2√3, deci √12 − √3 = √3 și (√3)² = 3; 2⁻¹ · 4 = 2; rezultat 3 + 2 = 5.',P('I1',{points:5,difficulty:1}));
N('i1b','algebra','Calculează: ∛27 + (1/2)⁻² − √0,25 · 6.',4,'∛27 = 3; (1/2)⁻² = 4; √0,25 = 0,5 și 0,5 · 6 = 3; rezultat 3 + 4 − 3 = 4.',P('I1',{points:5,difficulty:1}));
N('i1c','algebra','Calculează: 8^(2/3) − (√5 − 1)(√5 + 1) + 3⁰.',1,'8^(2/3) = (∛8)² = 4; (√5 − 1)(√5 + 1) = 5 − 1 = 4; 3⁰ = 1; rezultat 4 − 4 + 1 = 1.',P('I1',{points:5,difficulty:2}));
// 2 · 5p
N('i2a','algebra','Rezolvă în ℝ ecuația 2^(x+1) = 32. Scrie soluția.',4,'32 = 2⁵, deci x + 1 = 5 și x = 4 (funcția exponențială este injectivă).',P('I2',{points:5,difficulty:1}));
N('i2b','algebra','Rezolvă în ℝ ecuația 3^(2x−1) = 1/27. Scrie soluția.',-1,'1/27 = 3⁻³, deci 2x − 1 = −3, adică x = −1.',P('I2',{points:5,difficulty:2}));
O('i2c','algebra','Rezolvă în ℝ ecuația 4ˣ − 3 · 2ˣ − 4 = 0.',[['Substituția t = 2ˣ, t > 0, și ecuația t² − 3t − 4 = 0',2],['Rădăcinile t = 4 și t = −1; respingerea t = −1 (t > 0)',2],['Soluția x = 2',1]],'Cu t = 2ˣ > 0: t² − 3t − 4 = 0 ⇒ (t − 4)(t + 1) = 0; doar t = 4 convine, deci 2ˣ = 4 ⇒ x = 2.',P('I2',{difficulty:2,time:420}));
// 3 · 8p
O('i3a','algebra','Fie z = det[[2 + i, i], [1, 1 − i]]. Determină modulul numărului z.',[['Formula determinantului de ordinul 2: (2 + i)(1 − i) − i · 1',2],['Calculul (2 + i)(1 − i) = 3 − i',2],['z = 3 − 2i',2],['|z| = √(9 + 4) = √13',2]],'(2 + i)(1 − i) = 2 − 2i + i − i² = 3 − i; z = 3 − i − i = 3 − 2i; |z| = √13.',P('I3',{difficulty:2,time:600}));
O('i3b','algebra','Fie z = det[[1 + i, 2], [i, 3]]. Calculează z · z̄.',[['Formula determinantului: 3(1 + i) − 2i',2],['z = 3 + i',3],['Conjugatul z̄ = 3 − i',1],['z · z̄ = 9 + 1 = 10',2]],'z = 3 + 3i − 2i = 3 + i; z · z̄ = |z|² = 3² + 1² = 10.',P('I3',{difficulty:2,time:600}));
O('i3c','algebra','Scrie în formă algebrică numărul complex z = (1 + i)² / (1 − i).',[['(1 + i)² = 2i',2],['Amplificarea cu conjugatul numitorului (1 + i)',2],['Calculul 2i(1 + i) / 2 = i(1 + i)',2],['z = −1 + i',2]],'(1 + i)² = 1 + 2i + i² = 2i; 2i/(1 − i) = 2i(1 + i)/2 = i + i² = −1 + i.',P('I3',{difficulty:2,time:600}));
// 4 · 8p
O('i4a','geometry','Știind că sin α = 3/5 și α ∈ (π/2, π), calculează cos α și tg 2α.',[['Formula fundamentală sin²α + cos²α = 1',2],['cos α = −4/5 (cadranul II, cosinus negativ)',2],['tg α = −3/4',1],['Formula tg 2α = 2tg α / (1 − tg²α)',2],['tg 2α = −24/7',1]],'cos²α = 16/25, cos α < 0 ⇒ −4/5; tg α = −3/4; tg 2α = (−3/2)/(7/16) = −24/7.',P('I4',{difficulty:3,time:600}));
O('i4b','geometry','Simplifică expresia E(x) = sin 2x / (1 + cos 2x) și calculează E(π/3).',[['sin 2x = 2 sin x cos x',2],['1 + cos 2x = 2cos²x',2],['E(x) = tg x',2],['E(π/3) = √3',2]],'E(x) = 2 sin x cos x / (2cos²x) = sin x / cos x = tg x; tg(π/3) = √3.',P('I4',{difficulty:2,time:600}));
O('i4c','geometry','Calculează cos 75°.',[['Scrierea 75° = 45° + 30°',2],['Formula cos(a + b) = cos a cos b − sin a sin b',2],['Valorile funcțiilor pentru 45° și 30°',2],['cos 75° = (√6 − √2)/4',2]],'cos 75° = (√2/2)(√3/2) − (√2/2)(1/2) = (√6 − √2)/4.',P('I4',{difficulty:2,time:600}));
// 5 · 8p
O('i5a','algebra','Rezolvă în ℝ inecuația log₂(x − 1) < 3.',[['DVA: x − 1 > 0, adică x > 1',2],['Funcția log₂ este crescătoare ⇒ x − 1 < 2³',3],['x < 9',1],['S = (1; 9)',2]],'Baza 2 > 1 păstrează sensul: x − 1 < 8 ⇒ x < 9; intersectat cu x > 1 ⇒ S = (1; 9).',P('I5',{difficulty:2,time:600}));
O('i5b','algebra','Rezolvă în ℝ inecuația log₁/₃(2x + 1) ≥ −2.',[['DVA: 2x + 1 > 0, adică x > −1/2',2],['Baza 1/3 < 1 ⇒ funcția este descrescătoare, sensul se schimbă: 2x + 1 ≤ 9',3],['x ≤ 4',1],['S = (−1/2; 4]',2]],'(1/3)⁻² = 9; schimbăm sensul: 2x + 1 ≤ 9 ⇒ x ≤ 4; cu DVA: S = (−1/2; 4].',P('I5',{difficulty:3,time:600}));
O('i5c','algebra','Rezolvă în ℝ inecuația lg x + lg(x − 3) ≤ 1.',[['DVA: x > 3',2],['lg[x(x − 3)] ≤ lg 10 ⇒ x² − 3x − 10 ≤ 0',2],['Rezolvarea: x ∈ [−2; 5]',2],['S = (3; 5]',2]],'Suma logaritmilor = logaritmul produsului; (x − 5)(x + 2) ≤ 0 ⇒ x ∈ [−2; 5]; cu x > 3 ⇒ S = (3; 5].',P('I5',{difficulty:3,time:600}));
// 6 · 5p
N('i6a','geometry','O sferă are raza 3 cm. Volumul ei este kπ cm³. Determină k.',36,'V = (4/3)πR³ = (4/3)π · 27 = 36π.',P('I6',{points:5,difficulty:1}));
N('i6b','geometry','Un cilindru are raza bazei 2 cm și înălțimea 5 cm. Aria laterală este kπ cm². Determină k.',20,'Al = 2πRh = 2π · 2 · 5 = 20π.',P('I6',{points:5,difficulty:1}));
N('i6c','geometry','Un con are raza bazei 3 cm și înălțimea 4 cm. Aria laterală este kπ cm². Determină k.',15,'Generatoarea g = √(9 + 16) = 5; Al = πRg = 15π.',P('I6',{points:5,difficulty:2}));
// 7 · 8p
O('i7a','geometry','Cubul ABCDA′B′C′D′ are muchia de 6 cm. Calculează distanța de la punctul A la dreapta B′D′.',[['AB′ = AD′ = B′D′ = 6√2 cm (diagonale ale fețelor)',3],['Triunghiul AB′D′ este echilateral',1],['Distanța este înălțimea triunghiului: l√3/2',2],['d = 3√6 cm',2]],'Înălțimea triunghiului echilateral cu latura 6√2: 6√2 · √3/2 = 3√6.',P('I7',{difficulty:3,time:900}));
O('i7b','geometry','Piramida patrulateră regulată VABCD are latura bazei 6 cm și înălțimea VO = 4 cm. Calculează distanța de la O la planul (VBC).',[['OM = 3 cm, unde M este mijlocul lui BC',2],['Apotema VM = √(16 + 9) = 5 cm',2],['Distanța este înălțimea din O în triunghiul dreptunghic VOM',2],['d = VO · OM / VM = 12/5 = 2,4 cm',2]],'În triunghiul VOM dreptunghic în O, înălțimea pe ipotenuză = produsul catetelor / ipotenuză = 4 · 3/5.',P('I7',{difficulty:3,time:900}));
O('i7c','geometry','Triunghiul ABC este echilateral cu latura 6 cm, iar AM ⊥ (ABC), AM = 5 cm. Calculează distanța de la M la dreapta BC.',[['AD ⊥ BC, AD = 3√3 cm (înălțimea triunghiului echilateral)',2],['Teorema celor trei perpendiculare ⇒ MD ⊥ BC',2],['Teorema lui Pitagora în triunghiul MAD',2],['MD = √(25 + 27) = 2√13 cm',2]],'MD² = AM² + AD² = 25 + 27 = 52 ⇒ MD = 2√13.',P('I7',{difficulty:3,time:900}));
// 8 · 8p
O('i8a','geometry','În triunghiul ABC, AB = 5 cm, AC = 8 cm și m(∠A) = 60°. Calculează BC și aria triunghiului.',[['Teorema cosinusului: BC² = AB² + AC² − 2·AB·AC·cos A',2],['BC = 7 cm',2],['Aria = ½·AB·AC·sin A',2],['Aria = 10√3 cm²',2]],'BC² = 25 + 64 − 40 = 49; A = ½ · 5 · 8 · √3/2 = 10√3.',P('I8',{difficulty:2,time:600}));
O('i8b','geometry','În triunghiul ABC, BC = 6 cm și m(∠A) = 30°. Calculează raza cercului circumscris și aria discului delimitat de el.',[['Teorema sinusurilor: BC / sin A = 2R',3],['R = 6 cm',2],['Aria discului = 36π cm²',3]],'2R = 6 / (1/2) = 12 ⇒ R = 6; aria = πR² = 36π.',P('I8',{difficulty:2,time:600}));
O('i8c','geometry','Laturile unui triunghi au lungimile 7 cm, 8 cm și 13 cm. Determină măsura celui mai mare unghi.',[['Cel mai mare unghi se opune laturii de 13 cm',2],['Teorema cosinusului pentru acest unghi',2],['cos = (49 + 64 − 169)/(2 · 7 · 8) = −1/2',2],['Unghiul are 120°',2]],'cos = −56/112 = −1/2 ⇒ 120°.',P('I8',{difficulty:2,time:600}));
// 9 · 5p
N('i9a','algebra','Progresia geometrică (bₙ) are b₁ = 3 și rația q = 2. Calculează b₅.',48,'b₅ = b₁ · q⁴ = 3 · 16 = 48.',P('I9',{points:5,difficulty:1}));
N('i9b','algebra','Progresia geometrică (bₙ) cu termeni pozitivi are b₂ = 6 și b₄ = 24. Calculează suma primilor 5 termeni.',93,'q² = 24/6 = 4, q = 2, b₁ = 3; S₅ = 3(2⁵ − 1)/(2 − 1) = 93.',P('I9',{points:5,difficulty:2}));
N('i9c','algebra','Calculează suma 1 + 3 + 9 + … + 243.',364,'Progresie geometrică cu b₁ = 1, q = 3, 6 termeni (243 = 3⁵): S = (3⁶ − 1)/2 = 364.',P('I9',{points:5,difficulty:2}));
// 10a · 8p
O('i10a1','analysis','Determină punctele de extrem ale funcției f: ℝ → ℝ, f(x) = x³ − 3x + 2, și valorile extreme.',[['f′(x) = 3x² − 3',2],['f′(x) = 0 ⇔ x = −1 sau x = 1',2],['Tabelul de semne al derivatei',2],['Maxim f(−1) = 4, minim f(1) = 0',2]],'f′ > 0 pe (−∞; −1) și (1; +∞), f′ < 0 pe (−1; 1): x = −1 punct de maxim, x = 1 punct de minim.',P('I10a',{difficulty:2,time:600}));
O('i10a2','analysis','Determină punctul de extrem al funcției f: ℝ → ℝ, f(x) = x · eˣ, și valoarea extremă.',[['f′(x) = (x + 1)eˣ',2],['f′(x) = 0 ⇔ x = −1',2],['Semnul derivatei: negativ înainte, pozitiv după',2],['Minim f(−1) = −1/e',2]],'eˣ > 0, deci semnul lui f′ este semnul lui x + 1; x = −1 este punct de minim.',P('I10a',{difficulty:2,time:600}));
O('i10a3','analysis','Determină punctul de extrem al funcției f: (0; +∞) → ℝ, f(x) = x² ln x.',[['f′(x) = 2x ln x + x = x(2 ln x + 1)',2],['f′(x) = 0 ⇔ x = e^(−1/2) = 1/√e',2],['Semnul derivatei (x > 0)',2],['Minim f(1/√e) = −1/(2e)',2]],'Pe (0; +∞), semnul lui f′ este al lui 2 ln x + 1; f(1/√e) = (1/e) · (−1/2).',P('I10a',{difficulty:3,time:600}));
// 10b · 8p
O('i10b1','analysis','Determină asimptota oblică a graficului funcției f(x) = (x² + 1)/(x − 1).',[['m = lim f(x)/x',2],['m = 1',2],['n = lim [f(x) − x] = lim (x + 1)/(x − 1)',2],['n = 1, asimptota y = x + 1',2]],'f(x) − x = (x² + 1 − x² + x)/(x − 1) = (x + 1)/(x − 1) → 1.',P('I10b',{difficulty:2,time:600}));
O('i10b2','analysis','Determină asimptota oblică a graficului funcției f(x) = (2x² − 3x)/(x + 1).',[['m = lim f(x)/x',2],['m = 2',2],['n = lim [f(x) − 2x] = lim (−5x)/(x + 1)',2],['n = −5, asimptota y = 2x − 5',2]],'f(x) − 2x = (2x² − 3x − 2x² − 2x)/(x + 1) = −5x/(x + 1) → −5.',P('I10b',{difficulty:2,time:600}));
O('i10b3','analysis','Determină asimptota oblică spre +∞ a graficului funcției f(x) = √(x² + 4x).',[['m = lim √(x² + 4x)/x = 1',2],['n = lim [√(x² + 4x) − x]',2],['Amplificarea cu conjugata: 4x/(√(x² + 4x) + x)',2],['n = 2, asimptota y = x + 2',2]],'4x/(√(x² + 4x) + x) → 4/2 = 2 când x → +∞.',P('I10b',{difficulty:3,time:600}));
// 10c · 8p
O('i10c1','analysis','Calculează ∫₀¹ (3x² + 2x) dx.',[['O primitivă: x³ + x²',4],['Formula Leibniz–Newton',2],['Rezultatul 2',2]],'(1 + 1) − 0 = 2.',P('I10c',{difficulty:1,time:420}));
O('i10c2','analysis','Calculează ∫₁ᵉ (1/x + 2x) dx.',[['O primitivă: ln x + x²',4],['Formula Leibniz–Newton',2],['Rezultatul e²',2]],'(1 + e²) − (0 + 1) = e².',P('I10c',{difficulty:2,time:420}));
O('i10c3','analysis','Calculează aria figurii delimitate de graficele funcțiilor f(x) = x și g(x) = x².',[['Punctele de intersecție: x = 0 și x = 1',2],['Aria = ∫₀¹ (x − x²) dx (x ≥ x² pe [0; 1])',2],['O primitivă: x²/2 − x³/3',2],['Aria = 1/6',2]],'1/2 − 1/3 = 1/6 unități de arie.',P('I10c',{difficulty:3,time:600}));
// 11 · 8p
O('i11a','combinatorics','O urnă conține 5 bile albe și 3 bile negre. Se extrag simultan 2 bile. Calculează probabilitatea ca ambele să fie albe.',[['Numărul cazurilor posibile: C(8,2) = 28',3],['Numărul cazurilor favorabile: C(5,2) = 10',3],['P = 10/28 = 5/14',2]],'Extragere simultană ⇒ combinări; P = 5/14.',P('I11',{difficulty:2,time:480}));
O('i11b','combinatorics','Se aruncă două zaruri. Calculează probabilitatea ca suma numerelor apărute să fie 7.',[['Numărul cazurilor posibile: 36',3],['Cazurile favorabile: (1,6), (2,5), (3,4), (4,3), (5,2), (6,1) — 6',3],['P = 6/36 = 1/6',2]],'Perechile ordonate cu suma 7 sunt 6.',P('I11',{difficulty:1,time:480}));
O('i11c','combinatorics','Se alege la întâmplare un număr de două cifre. Calculează probabilitatea ca el să fie divizibil cu 5.',[['Numărul cazurilor posibile: 90',3],['Cazurile favorabile: numerele care se termină în 0 sau 5 — 18',3],['P = 18/90 = 1/5',2]],'De la 10 la 99 sunt 90 de numere; câte 9 se termină în 0 și în 5.',P('I11',{difficulty:1,time:480}));
// 12 · 8p
O('i12a','combinatorics','Determină numărul termenilor raționali ai dezvoltării (√3 + ∛2)⁶.',[['Termenul general T(k+1) = C(6,k) · 3^((6−k)/2) · 2^(k/3)',3],['Condițiile: k divizibil cu 3 și 6 − k par',2],['k ∈ {0, 6}',2],['Doi termeni raționali',1]],'k ∈ {0, 3, 6} pentru 2^(k/3); dintre acestea, 6 − k par doar pentru k = 0 și k = 6.',P('I12',{difficulty:3,time:600}));
O('i12b','combinatorics','Determină termenul care nu conține x din dezvoltarea (x + 1/x²)⁶.',[['Termenul general T(k+1) = C(6,k) · x^(6−k) · x^(−2k)',3],['Condiția 6 − 3k = 0',2],['k = 2',1],['Termenul este C(6,2) = 15',2]],'Exponentul lui x este 6 − 3k; se anulează pentru k = 2, adică T₃ = 15.',P('I12',{difficulty:2,time:600}));
O('i12c','combinatorics','Suma coeficienților binomiali ai dezvoltării (2x + 1)ⁿ este 64. Determină termenul din mijloc.',[['2ⁿ = 64',2],['n = 6',2],['Termenul din mijloc este T₄ (k = 3)',2],['T₄ = C(6,3)(2x)³ = 160x³',2]],'Suma coeficienților binomiali este 2ⁿ; pentru n = 6 există 7 termeni, cel din mijloc este al 4-lea.',P('I12',{difficulty:2,time:600}));

// ── Antrenament rapid (nu intră în simulare) ──
const T=(id,ch,prompt,choices,expl,d=1)=>S(id,ch,prompt,choices,0,expl,{difficulty:d,time:60});
T('t01','algebra','Care este valoarea lui log₂ 8?',['3','4','2','8'],'2³ = 8, deci log₂ 8 = 3.');
T('t02','algebra','Care este partea imaginară a numărului z = 4 − 5i?',['−5','5','4','−5i'],'Partea imaginară este coeficientul lui i, adică −5 (fără i).');
T('t03','geometry','Cât este sin 30°?',['1/2','√3/2','√2/2','1'],'Valoare tabelară: sin 30° = 1/2.');
T('t04','geometry','Volumul unui cub cu muchia de 3 cm este:',['27 cm³','9 cm³','18 cm³','54 cm³'],'Volumul cubului este V = a³ = 3³ = 27 cm³.');
T('t05','analysis','Derivata funcției f(x) = x³ este:',['3x²','x²','3x','x⁴/4'],'(xⁿ)′ = n·xⁿ⁻¹.');
T('t06','analysis','O primitivă a funcției f(x) = 2x este:',['x²','2','2x²','x²/2'],'Verificare prin derivare: (x²)′ = 2x.');
T('t07','analysis','Cât este lim (x→∞) (3x + 1)/(x − 2)?',['3','1','0','+∞'],'Raportul coeficienților termenilor de grad maxim: 3/1.',2);
T('t08','combinatorics','Cât este C(5,2)?',['10','20','5','25'],'Combinări: C(5,2) = 5!/(2!·3!) = 10.');
T('t09','combinatorics','Câte permutări are mulțimea {a, b, c, d}?',['24','16','12','4'],'Permutări de 4 elemente: P₄ = 4! = 24.');
T('t10','combinatorics','Câți termeni are dezvoltarea (a + b)⁸?',['9','8','16','7'],'Dezvoltarea (a + b)ⁿ are n + 1 termeni.');
T('t11','combinatorics','Probabilitatea apariției unei fețe pare la aruncarea unui zar este:',['1/2','1/3','1/6','2/3'],'Fețele pare sunt 2, 4, 6: 3 din 6.');

const chapters=[
 {id:'algebra',title:'Algebră: radicali, ecuații, numere complexe, progresii',lesson:lesson('Primii itemi verifică calculul cu puteri și radicali, ecuațiile exponențiale, numerele complexe (inclusiv determinanți de ordinul 2), inecuațiile logaritmice și progresiile geometrice.',['a^(m/n) = ⁿ√(aᵐ); a⁻ⁿ = 1/aⁿ.','Ecuație exponențială: aceeași bază sau substituția t = aˣ > 0.','Logaritm: DVA + monotonie (bază < 1 schimbă sensul).','bₙ = b₁qⁿ⁻¹; Sₙ = b₁(qⁿ − 1)/(q − 1).'],['|a + bi| = √(a² + b²)','det[[a, b], [c, d]] = ad − bc'],'log₁/₂ x > 1 ⇔ 0 < x < 1/2 (sensul se schimbă).',{points:['Relațiile lui Vieta: pentru x² + px + q = 0, x₁ + x₂ = −p și x₁·x₂ = q; permit rezolvarea problemelor fără calculul rădăcinilor.','Inegalitatea |x − a| < b echivalează cu a − b < x < a + b (b > 0); |x − a| ≥ b are soluția x ≤ a − b sau x ≥ a + b.','Polinoame: împărțirea P(x):(x − a) dă restul P(a) (teorema lui Bézout); x − a este factor ⇔ P(a) = 0.'],example:'Dacă x₁ și x₂ sunt rădăcinile lui x² − 5x + 6 = 0, atunci 1/x₁ + 1/x₂ = (x₁+x₂)/(x₁x₂) = 5/6 — calculul prin Vieta este instantaneu.'})},
 {id:'geometry',title:'Trigonometrie și geometrie',lesson:lesson('Itemii de geometrie cer formule trigonometrice, teoremele sinusurilor și cosinusului, arii și volume ale corpurilor și distanțe în spațiu (teorema celor trei perpendiculare).',['sin²x + cos²x = 1; semnul după cadran.','a² = b² + c² − 2bc·cos A; a/sin A = 2R.','Sferă: V = 4πR³/3; con: Al = πRg; cilindru: Al = 2πRh.','Distanța punct–dreaptă în spațiu: teorema celor trei perpendiculare.'],['cos(a ± b) = cos a cos b ∓ sin a sin b','A = ½·b·c·sin A'],'Triunghi 7–8–13: cel mai mare unghi are cos = −1/2 ⇒ 120°.',{points:['Ecuația dreptei în plan: y = mx + b (m = pantă); distanța dintre două puncte A(x₁,y₁), B(x₂,y₂) este √((x₂−x₁)² + (y₂−y₁)²).','În spațiu, volumul prismei = aria bazei × înălțimea; piramida = (1/3) × aria bazei × înălțimea; cilindrul = πR²h, conul = (1/3)πR²h.','Asemănarea triunghiurilor (AA): raportul ariilor este pătratul raportului de similitudine; se aplică la umbre, înălțimi indirecte și hărți.'],example:'Un triunghi dreptunghic cu catetele 6 și 8 are ipotenuza 10 (Pitagora); aria este 24, iar raza cercului înscris r = (a+b−c)/2 = 2.'})},
 {id:'analysis',title:'Analiză matematică',lesson:lesson('Itemul 10 are trei părți a câte 8 puncte: extreme cu derivata, asimptote oblice și integrale definite (inclusiv arii).',['Extrem: f′ = 0 și schimbarea semnului derivatei.','Asimptota oblică y = mx + n: m = lim f/x, n = lim (f − mx).','Leibniz–Newton: ∫ₐᵇ f = F(b) − F(a).','Aria între grafice: ∫ |f − g|.'],['(uv)′ = u′v + uv′','(eˣ)′ = eˣ; (ln x)′ = 1/x'],'f(x) = x·eˣ: f′ = (x + 1)eˣ ⇒ minim în x = −1.',{points:['Derivata: (xⁿ)\' = n·xⁿ⁻¹; f\'(x) > 0 ⇔ f crește; punctele de extrem se găsesc din f\'(x) = 0 cu schimbare de semn.','Limite: lim(x→∞) (ax+b)/(cx+d) = a/c; formele nedeterminate (0/0) se rezolvă prin factorizare sau conjugare.','Interpretarea derivatei: dacă s(t) este distanța, atunci s\'(t) = viteza; dacă C(x) este costul, C\'(x) este costul marginal.'],example:'Pentru f(x) = x³ − 3x, f\'(x) = 3x² − 3 = 0 la x = ±1; f\' schimbă semnul de la + la − în x = −1 (maxim local) și de la − la + în x = 1 (minim local).'})},
 {id:'combinatorics',title:'Combinatorică, probabilități, binomul lui Newton',lesson:lesson('Itemii 11 și 12 cer calculul probabilităților (cazuri favorabile / cazuri posibile) și lucrul cu termenul general al binomului lui Newton.',['P = cazuri favorabile / cazuri posibile.','Extragere simultană ⇒ combinări C(n,k).','T(k+1) = C(n,k)·aⁿ⁻ᵏ·bᵏ.','Suma coeficienților binomiali = 2ⁿ.'],['C(n,k) = n!/(k!(n − k)!)'],'Termenul liber: exponentul lui x din termenul general = 0.',{points:['Formule: aranjamente A(n,k) = n!/(n−k)!, combinații C(n,k) = n!/(k!(n−k)!); combinațiile nu țin cont de ordine, aranjamentele da.','Probabilitatea condiționată P(A|B) = P(A∩B)/P(B); regula înmulțirii pentru evenimente independente, regula adunării pentru evenimente incompatibile.','Media, dispersia și abaterea standard descriu distribuțiile; abaterea standard mare = date răspândite în jurul mediei.'],example:'Dintr-un grup de 8 elevi se aleg 3 pentru o echipă: C(8,3) = 56 de posibilități; dacă ordinea (cine este căpitan) contează, atunci A(8,3) = 336.'})},
 {id:'revision',title:'Teste complete',lesson:lesson('Testul are 14 itemi (inclusiv 10a, 10b, 10c), 100 de puncte, 180 de minute. Orice metodă corectă se punctează integral; punctele se acordă numai întregi.',['Scrie toate etapele rezolvării — baremul punctează pașii.','Verifică DVA la logaritmi și radicali.','Lasă timp pentru itemul 10 (24 de puncte).'],[],'Notă estimată după un barem de convertire orientativ (100 de puncte).',{points:['Strategie BAC matematică: subiectul I (grile), II (probleme de nivel mediu), III (problemă de sinteză); timpul se împarte proporțional, iar subiectul I se rezervă pentru verificare rapidă.','La fiecare problemă se scrie formula, apoi înlocuirea, apoi răspunsul; parțialele se punctează, deci merită scris orice raionament corect.','Erori frecvente: uitarea condițiilor de existență (radical ⇒ x ≥ 0, numitor ≠ 0), derivate greșite la puteri negative și răspunsuri fără unitate sau fără domeniu.'],example:'Simulare: 180 de minute, 3 subiecte; se rezervă ultimele 20 de minute pentru verificarea condițiilor de existență și a calculelor elementare (acestea „costă" cele mai multe puncte pierdute inutil).'})}
];

export default {
 schema:'mypocket-exam-bank/v1',country:'MD',exam:'bac12',subject:'math',language:'ro',
 title:'Bacalaureat — Matematica (profil real)',status:'review-pending',
 source:'https://ance.gov.md/sites/default/files/12_mat_barem_r_ro_ss25.pdf',
 official:[{type:'test',url:'https://ance.gov.md/sites/default/files/12_mat_test_r_ro_ss25.pdf'},{type:'barem',url:'https://ance.gov.md/sites/default/files/12_mat_barem_r_ro_ss25.pdf'}],
 notice:'Itemi ORIGINALI după structura testului ANCE la matematică, profil real (14 itemi, 100 de puncte). Orice metodă corectă se punctează integral. Nota se estimează cu un barem de convertire orientativ.',
 simulation:{minutes:180,office:0,total:100,formulaSheet:false,
  gradeScale:[[0,1],[1,2],[9,3],[17,4],[25,5],[42,6],[58,7],[74,8],[87,9],[96,10]],
  parts:[
  {id:'I1',label:'Itemul 1 · 5 puncte',take:1,points:5,types:['numeric']},
  {id:'I2',label:'Itemul 2 · 5 puncte (ecuație exponențială)',take:1,points:5,types:['numeric','open']},
  {id:'I3',label:'Itemul 3 · 8 puncte (numere complexe)',take:1,types:['open']},
  {id:'I4',label:'Itemul 4 · 8 puncte (trigonometrie)',take:1,types:['open']},
  {id:'I5',label:'Itemul 5 · 8 puncte (inecuație logaritmică)',take:1,types:['open']},
  {id:'I6',label:'Itemul 6 · 5 puncte (corpuri)',take:1,points:5,types:['numeric']},
  {id:'I7',label:'Itemul 7 · 8 puncte (geometrie în spațiu)',take:1,types:['open']},
  {id:'I8',label:'Itemul 8 · 8 puncte (geometrie plană)',take:1,types:['open']},
  {id:'I9',label:'Itemul 9 · 5 puncte (progresii)',take:1,points:5,types:['numeric']},
  {id:'I10a',label:'Itemul 10a · 8 puncte (extreme)',take:1,types:['open']},
  {id:'I10b',label:'Itemul 10b · 8 puncte (asimptote)',take:1,types:['open']},
  {id:'I10c',label:'Itemul 10c · 8 puncte (integrale)',take:1,types:['open']},
  {id:'I11',label:'Itemul 11 · 8 puncte (probabilități)',take:1,types:['open']},
  {id:'I12',label:'Itemul 12 · 8 puncte (binomul lui Newton)',take:1,types:['open']}
 ]},
 chapters,items
};
