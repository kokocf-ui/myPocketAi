// Admitere licență · Matematică (UAIC Iași — test grilă la alegere; UPB — proba P1 „Algebră și
// Elemente de Analiză Matematică”; UVT — grilă pe programa bacalaureatului).
// Bancă ORIGINALĂ de antrenament (32 de itemi tip grilă, 24 în modelul de lucru).
// Tipare verificate din subiectul oficial UAIC iulie 2026 (numere complexe, logaritmi, funcții,
// vectori în plan, matrice, limite și asimptote) și din programa P1 UPB (algebră + analiză).
// Itemii sunt originali, cu valori proprii; nu sunt subiecte oficiale și nu certifică sesiunea 2027.
import {bankKit,lesson} from './_kit.mjs';
const {items,S,M,N,O,MA,OR}=bankKit('ro-uni-mate-');
const P=(part,o={})=>({part,difficulty:2,...o});

// ── Algebră: complexe, puteri, logaritmi, ecuații ──
S('a1','algebra','Care este partea reală a numărului (1 + i)⁴?',['-4','0','4','2'],0,'(1+i)² = 1+2i+i² = 2i; (2i)² = −4. Numărul −4 este real, deci partea reală este −4.',P('G',{points:1,difficulty:1}));
S('a2','algebra','Care este valoarea lui log₂8 + log₂4?',['5','6','4','7'],0,'log₂8 = 3 (2³ = 8) și log₂4 = 2 (2² = 4); 3 + 2 = 5.',P('G',{points:1,difficulty:1}));
S('a3','algebra','Care este forma simplificată a lui √48?',['4√3','2√12','6√2','3√6'],0,'48 = 16 · 3, iar √16 = 4 → √48 = 4√3.',P('G',{points:1,difficulty:1}));
S('a4','algebra','Care este modulul numărului complex 3 − 4i?',['5','7','25','1'],0,'|3−4i| = √(3² + (−4)²) = √(9+16) = √25 = 5.',P('G',{points:1,difficulty:1}));
S('a5','algebra','Care este suma rădăcinilor ecuației x² − 5x + 6 = 0?',['5','6','−5','1'],0,'Pentru x² − px + q = 0, suma rădăcinilor este p = 5 (rădăcinile sunt 2 și 3).',P('G',{points:1,difficulty:1}));
S('a6','algebra','Care este valoarea lui i¹⁴, unde i² = −1?',['-1','1','i','-i'],0,'14 = 4 · 3 + 2 → i¹⁴ = i² = −1.',P('G',{points:1,difficulty:1}));
S('a7','algebra','Care este valoarea lui x pentru care 2ˣ = 32?',['5','6','4','32'],0,'32 = 2⁵, deci x = 5.',P('G',{points:1,difficulty:1}));
S('a8','algebra','Care este descompunerea corectă a lui x² − 9?',['(x − 3)(x + 3)','(x − 9)(x + 1)','(x − 3)²','(x + 3)²'],0,'Diferența de pătrati: x² − 3² = (x − 3)(x + 3).',P('G',{points:1,difficulty:1}));

// ── Funcții: proprietăți, grafice, transformări ──
S('f1','functions','Fie f(x) = 2x + 1. Care este valoarea lui f(3)?',['7','6','8','5'],0,'f(3) = 2 · 3 + 1 = 7.',P('G',{points:1,difficulty:1}));
S('f2','functions','Care este domeniul de definiție al funcției f(x) = 1/(x − 2)?',['x ≠ 2','x > 2','Toate numerele reale','x ≥ 2'],0,'Fracția nu este definită când numitorul este zero: x − 2 ≠ 0 → x ≠ 2.',P('G',{points:1,difficulty:1}));
S('f3','functions','Fie f(x) = x² − 1. Cât este f(3) − f(2)?',['5','8','3','6'],0,'f(3) = 8, f(2) = 3; 8 − 3 = 5.',P('G',{points:1,difficulty:1}));
S('f4','functions','Care este vârful parabolei y = x²?',['(0, 0)','(1, 1)','(0, 1)','(−1, 1)'],0,'Pentru y = x² − 0x + 0, vârful este (−b/2a, −Δ/4a) = (0, 0).',P('G',{points:1,difficulty:1}));
S('f5','functions','Fie f(x) = |x − 3|. Care este valoarea lui f(1)?',['2','1','3','4'],0,'f(1) = |1 − 3| = |−2| = 2.',P('G',{points:1,difficulty:1}));
S('f6','functions','Care dintre funcțiile de mai jos este o funcție pară?',['f(x) = x²','f(x) = x³','f(x) = 2x + 1','f(x) = x + 1'],0,'O funcție este pară dacă f(−x) = f(x): (−x)² = x² pentru orice x.',P('G',{points:1,difficulty:1}));
S('f7','functions','Fie f(x) = 2ˣ. Care este valoarea lui f(3)?',['8','6','9','16'],0,'f(3) = 2³ = 8, deci valoarea căutată este 8.',P('G',{points:1,difficulty:1}));
S('f8','functions','Fie f(x) = (x − 1)/(x + 1). Care este valoarea lui f(0)?',['-1','0','1','2'],0,'f(0) = (0 − 1)/(0 + 1) = −1.',P('G',{points:1,difficulty:1}));

// ── Analiză: limite, derivate, asimptote ──
S('n1','analysis','Care este limita lui sin x / x când x → 0?',['1','0','∞','Nu există'],0,'Limita fundamentală: lim(x→0) sin x / x = 1.',P('G',{points:1,difficulty:1}));
S('n2','analysis','Care este limita lui (2x + 1)/(x − 3) când x → ∞?',['2','0','∞','1'],0,'La infinit rămân termenii de grad maxim: 2x/x = 2.',P('G',{points:1,difficulty:1}));
S('n3','analysis','Fie f(x) = x². Care este valoarea lui f′(3)?',['6','2','9','3'],0,'f′(x) = 2x; f′(3) = 6.',P('G',{points:1,difficulty:1}));
S('n4','analysis','Care este derivata funcției f(x) = 3x³?',['9x²','3x²','x²','12x²'],0,'(xⁿ)′ = n·xⁿ⁻¹ → (3x³)′ = 3 · 3x² = 9x².',P('G',{points:1,difficulty:1}));
S('n5','analysis','Care este asimptota orizontală a funcției f(x) = (3x + 2)/(x + 5)?',['y = 3','y = 0','y = 2','Nu are'],0,'Câtul coeficienților de grad maxim: 3/1 = 3 → y = 3.',P('G',{points:1,difficulty:1}));
S('n6','analysis','Fie f(x) = √x. Care este valoarea lui f′(4)?',['1/4','1/2','2','4'],0,'f′(x) = 1/(2√x); f′(4) = 1/(2·2) = 1/4.',P('G',{points:1,difficulty:1}));
S('n7','analysis','Care este derivata funcției f(x) = ln x (x > 0)?',['1/x','ln x','x','eˣ'],0,'(ln x)′ = 1/x pentru x > 0.',P('G',{points:1,difficulty:1}));
S('n8','analysis','Care este limita lui (x² − 1)/(x − 1) când x → 1?',['2','0','1','∞'],0,'x² − 1 = (x−1)(x+1); pentru x ≠ 1 fracția se reduce la x + 1 → limita este 2.',P('G',{points:1,difficulty:1}));

// ── Matrice și vectori în plan ──
S('m1','matrices','Care este determinantul matricei [[1, 2], [3, 4]]?',['-2','2','10','5'],0,'det = 1 · 4 − 2 · 3 = 4 − 6 = −2.',P('G',{points:1,difficulty:1}));
S('m2','matrices','Care este determinantul matricei [[2, 0], [0, 5]]?',['10','7','0','-10'],0,'Pentru matrice diagonală, determinantul este produsul elementelor de pe diagonala principală: 2 · 5 = 10.',P('G',{points:1,difficulty:1}));
S('m3','matrices','Fie A = [[1, 2], [3, 4]] și B = [[5, 6], [7, 8]]. Care este elementul din prima linie și a doua coloană a sumei A + B?',['8','6','12','14'],0,'(A + B)[0][1] = 2 + 6 = 8.',P('G',{points:1,difficulty:1}));
S('m4','matrices','Care sunt coordonatele vectorului AB pentru A(1, 2) și B(4, 6)?',['(3, 4)','(4, 6)','(5, 8)','(1, 2)'],0,'AB = B − A = (4 − 1, 6 − 2) = (3, 4).',P('G',{points:1,difficulty:1}));
S('m5','matrices','Care este lungimea vectorului (3, 4)?',['5','7','1','12'],0,'|(3, 4)| = √(3² + 4²) = √25 = 5.',P('G',{points:1,difficulty:1}));
S('m6','matrices','Ce se obține la înmulțirea oricărei matrice A cu matricea unitate I (dimensiuni potrivite)?',['A','O (matricea nulă)','A²','I'],0,'Matricea unitate este elementul neutru al înmulțirii: A · I = I · A = A.',P('G',{points:1,difficulty:1}));
S('m7','matrices','Fie A = [[1, 1], [0, 1]]. Care este elementul din prima linie și a doua coloană a lui A²?',['2','1','0','3'],0,'A² = [[1, 1], [0, 1]] · [[1, 1], [0, 1]] = [[1, 2], [0, 1]]; (A²)[0][1] = 2.',P('G',{points:1,difficulty:1}));
S('m8','matrices','Care sunt coordonatele mijlocului segmentului AB pentru A(0, 0) și B(6, 8)?',['(3, 4)','(6, 8)','(3, 8)','(2, 3)'],0,'Mijlocul are coordonatele mediilor: ((0+6)/2, (0+8)/2) = (3, 4).',P('G',{points:1,difficulty:1}));

// ── Extindere bazin (2 modele fixe): itemi noi ──
S('x1','algebra','Care este valoarea lui (1 + i)², unde i² = −1?',['2i','1 + i','−2','2'],0,'(1+i)² = 1 + 2i + i² = 1 + 2i − 1 = 2i.',P('G',{points:1,difficulty:1}));
S('x2','algebra','Care este valoarea lui log₂32?',['5','6','16','32'],0,'2⁵ = 32, deci log₂32 = 5.',P('G',{points:1,difficulty:1}));
S('x3','algebra','Care este discriminantul ecuației x² − 4x + 3 = 0?',['4','−4','16','2'],0,'Δ = b² − 4ac = 16 − 12 = 4.',P('G',{points:1,difficulty:1}));
S('x4','algebra','Care este modulul numărului complex 3 − 7i?',['√58','4','10','√10'],0,'|a + bi| = √(a² + b²) = √(9 + 49) = √58.',P('G',{points:1,difficulty:2}));
S('x5','functions','Fie f(x) = 2x − 1. Care este valoarea lui f(3)?',['5','6','7','2'],0,'f(3) = 2 · 3 − 1 = 5.',P('G',{points:1,difficulty:1}));
S('x6','functions','Care este domeniul funcției f(x) = 1/(x − 2)?',['ℝ ∖ {2}','ℝ','(−∞, 2)','(2, +∞)'],0,'Fracția nu are sens numitor zero: x − 2 ≠ 0 → x ≠ 2.',P('G',{points:1,difficulty:1}));
S('x7','functions','Funcția f(x) = x² este:',['Pară','Impară','Nici pară, nici imară','Constantă'],0,'f(−x) = (−x)² = x² = f(x) pentru orice x → funcție pară.',P('G',{points:1,difficulty:1}));
S('x8','functions','Care sunt coordonatele vârfului parabolei y = x² − 4x + 3?',['(2, −3)','(−2, 3)','(2, 3)','(4, 3)'],0,'xv = −b/(2a) = 4/2 = 2; yv = 4 − 8 + 3 = −3.',P('G',{points:1,difficulty:2}));
S('x9','analysis','Care este limita lui (3x² + 1)/(x² + 2) când x → ∞?',['3','1','∞','0'],0,'Împărțim cu x²: (3 + 1/x²)/(1 + 2/x²) → 3/1 = 3.',P('G',{points:1,difficulty:2}));
S('x10','analysis','Care este derivata funcției f(x) = x³?',['3x²','x²','3x','x³/3'],0,'(xⁿ)′ = n·xⁿ⁻¹; pentru n = 3: 3x².',P('G',{points:1,difficulty:1}));
S('x11','analysis','Care este limita lui (2x + 1)/x când x → ∞?',['2','0','∞','1'],0,'(2x+1)/x = 2 + 1/x → 2 + 0 = 2.',P('G',{points:1,difficulty:2}));
S('x12','analysis','Care este derivata funcției f(x) = ln(x²) (x > 0)?',['2/x','1/x','x/2','2x'],0,'ln(x²) = 2·ln x pentru x > 0, iar (ln x)′ = 1/x → derivata este 2/x.',P('G',{points:1,difficulty:2}));
S('x13','matrices','Care este determinantul matricei [[2, 1], [1, 3]]?',['5','6','7','1'],0,'det = 2 · 3 − 1 · 1 = 5.',P('G',{points:1,difficulty:1}));
S('x14','matrices','Care este determinantul matricei [[3, 0], [0, 3]]?',['9','0','3','6'],0,'Pentru o matrice diagonală, determinantul este produsul elementelor de pe diagonală: 3 · 3 = 9.',P('G',{points:1,difficulty:1}));
S('x15','matrices','Care este mijlocul segmentului cu extremitățile A(1, 2) și B(5, 6)?',['(3, 4)','(2, 3)','(4, 4)','(6, 8)'],0,'Mijlocul: ((1+5)/2, (2+6)/2) = (3, 4).',P('G',{points:1,difficulty:1}));
S('x16','matrices','Care este produsul scalar al vectorilor (2, 1) și (3, 4)?',['10','6','4','24'],0,'Produsul scalar: 2 · 3 + 1 · 4 = 10.',P('G',{points:1,difficulty:1}));

// ── Două modele fixe de lucru (24 + 24, disjuncte, din bazinul de 48) ──
const groups=['algebra','functions','analysis','matrices'].map(id=>items.filter(x=>x.chapter===id).map(x=>x.id));
const model1Ids=[],model2Ids=[];
groups.forEach(ids=>{const mid=Math.ceil(ids.length/2);model1Ids.push(...ids.slice(0,mid));model2Ids.push(...ids.slice(mid));});
const grade=[[0,1],[2,2],[5,3],[8,4],[11,5],[14,6],[17,7],[20,8],[22,9],[23,10]];

export default {
 schema:'mypocket-exam-bank/v1',country:'RO',exam:'university',subject:'math',language:'ro',
 title:'Matematică — Admitere (grilă: model UAIC și P1 UPB 2026)',status:'review-pending',
 source:'https://admitere.uaic.ro/avada_portfolio/informatica-admitere-licenta-nou/',
 official:[{type:'test',url:'https://cdn-1.info.uaic.ro/info-uaic-ro/admitere/2026/licenta/subiecte/2026-subiect-mate-iul-ro.pdf'},{type:'methodology',url:'https://acs.pub.ro/admitere/licenta/'}],
 notice:'Itemi ORIGINALI de antrenament după tiparele subiectelor oficiale: UAIC — test scris grilă de 3 ore la alegere Matematică sau Informatică, 10p din oficiu, Subiectul I 30p din grile (complexe, logaritmi, funcții, vectori, matrice, analiză); UPB — proba P1 „Algebră și Elemente de Analiză Matematică”, cu programa analitică Anexa XI-1 în regulamentul de admitere (cuprinsul Anexei XI confirmat în regulamentul 2026: XI-1 AAM, XI-2 Fizică, XI-3/XI-4 Informatică); UVT — grilă cu 20–30 de probleme pe programa bacalaureatului. Aici: două modele fixe de lucru, câte 24 de itemi fiecare, dintr-un bazin de 48. Reperul rămâne subiectul oficial publicat; verifică pagina facultății pentru sesiunea curentă.',
 simulation:{minutes:45,office:0,total:24,marks:24,formulaSheet:true,
  gradeScale:grade,
  parts:[{id:'G',label:'Modelul 1 — grilă, 24 de itemi',take:24,itemIds:model1Ids}],
  papers:[
   {id:'model-1',label:'Modelul 1 — grilă, 24 de itemi',minutes:45,office:0,marks:24,total:24,gradeScale:grade,parts:[{id:'G',label:'Grilă — 24 de itemi',take:24,itemIds:model1Ids}]},
   {id:'model-2',label:'Modelul 2 — grilă, 24 de itemi',minutes:45,office:0,marks:24,total:24,gradeScale:grade,parts:[{id:'G',label:'Grilă — 24 de itemi',take:24,itemIds:model2Ids}]}
  ]},
 chapters:[
  {id:'algebra',title:'Algebră: complexe, puteri, logaritmi',lesson:lesson('Numerele complexe se aduc în forma a + bi, iar puterile lui i se reduc cu ciclul i, −1, −i, 1. Logaritmii folosesc log₂2ᵏ = k și transformarea logaritmilor pe baze diferite. Radicalii se simplifică scoțând pătrații perfecți, iar ecuațiile de gradul II se rezolvă prin factorizare sau formule.',['i² = −1 și ciclul puterilor lui i se repetă la fiecare 4.','logₐ(aᵏ) = k; log₂8 + log₂4 = 3 + 2.','√(a²b) = a√b pentru a ≥ 0.','Suma și produsul rădăcinilor lui x² − px + q = 0 sunt p și q.'],[],'Exemplu: (1+i)² = 2i, deci (1+i)⁴ = (2i)² = −4.',{points:['Modulul unui număr complex |a + bi| = √(a² + b²), iar (a + bi)(a − bi) = a² + b² — conjugarea elimină imaginarul din numitor.','Logaritmii cer domeniu: log(x − 2) cere x > 2; logₐb = ln b / ln a pentru a, b > 0, a ≠ 1.','Puterile cu exponenți raționali: x^(1/2) = √x numai pentru x ≥ 0 în problemele cu numere reale.'],example:'Exemplu avansat: (1 + i)³ = (1 + i)²(1 + i) = 2i(1 + i) = 2i + 2i² = −2 + 2i; verificarea prin modul: |1 + i|³ = (√2)³ = 2√2 = |−2 + 2i| ✓.'})},
  {id:'functions',title:'Funcții: proprietăți și grafice',lesson:lesson('O funcție se citește prin domeniu, valori particulare și simetrii. Funcția este pară dacă f(−x) = f(x) și impară dacă f(−x) = −f(x). Valorile particulare se obțin prin substituție directă, iar domeniul exclude valorile care anulează numitorii sau radicalii negativi.',['Înlocuiește direct valoarea cerută și calculează pas cu pas.','Domeniul: numitor ≠ 0 pentru fracții, x ≥ 0 pentru √x.','f pară ⇔ graficul este simetric față de axa Oy.','Vârful parabolei y = ax² + bx + c este în x = −b/2a.'],[],'Exemplu: f(x) = x² − 1 → f(3) − f(2) = 8 − 3 = 5.',{points:['Paritatea se verifică pe domeniu simetric: f(−x) = f(x) → pară; f(−x) = −f(x) → impară; orice altceva → niciuna.','Funcțiile compuse (f ∘ g)(x) = f(g(x)) au domeniul lui g restrâns la valorile pentru care g(x) cade în domeniul lui f.','Inversa unei funcții monotone se obține din y = f(x) → x = f⁻¹(y) și se verifică prin compunere.'],example:'Exemplu avansat: f(x) = 2x + 3 → y = 2x + 3 → x = (y − 3)/2, deci f⁻¹(x) = (x − 3)/2; verificare: f(f⁻¹(5)) = f(1) = 5 ✓.'})},
  {id:'analysis',title:'Analiză: limite, derivate, asimptote',lesson:lesson('Limitele la infinit se reduc la raportul coeficienților de grad maxim, iar derivatele folosesc puterea: (xⁿ)′ = n·xⁿ⁻¹. Asimptota orizontală este limita la infinit; cea oblică apare când gradul numărătorului depășește cu unu pe cel al numitorului. Pentru forme nedeterminate 0/0, factorizează și simplifică.',['(xⁿ)′ = n·xⁿ⁻¹; (ln x)′ = 1/x; (√x)′ = 1/(2√x).','lim(x→0) sin x / x = 1.','La x → ∞, păstrează termenii de grad maxim.','Forme 0/0: factorizează diferențele de pătrați înainte de a înlocui.'],[],'Exemplu: (x² − 1)/(x − 1) = x + 1 pentru x ≠ 1 → limita la 1 este 2.',{points:['Limitele de tip 0/0 se rezolvă prin factorizare sau conjugare înainte de orice regulă: (x² − 1)/(x − 1) = x + 1 pentru x ≠ 1.','Derivata funcției compuse: (f(g(x)))′ = f′(g(x))·g′(x) — nu uita factorul g′.','Asimptotele orizontale se iau din limita la infinit; cele verticale din punctele în care funcția explodează.'],example:'Exemplu avansat: d/dx [(3x² + 1)⁵] = 5(3x² + 1)⁴·6x = 30x(3x² + 1)⁴ — lanțul de derivare aplicat corect.'})},
  {id:'matrices',title:'Matrice și vectori în plan',lesson:lesson('Determinantul unei matrice 2×2 este ad − bc; matricele diagonale au determinantul egal cu produsul elementelor de pe diagonala principală. Vectorul AB are coordonatele B − A, iar lungimea lui este rădăcină pătrată din suma pătraților coordonatelor. Înmulțirea cu matricea unitate păstrează matricea.',['det([[a, b], [c, d]]) = ad − bc.','AB = (x_B − x_A, y_B − y_A).','|(x, y)| = √(x² + y²).','Mijlocul lui AB: mediile coordonatelor.'],[],'Exemplu: A(1, 2), B(4, 6) → AB = (3, 4), |AB| = 5.',{points:['Determinantul 2×2: ad − bc; o linie proporțională cu alta dă determinant 0 (matrice singulară).','Doi vectori sunt colineari dacă unul este multiplu al celuilalt; produsul scalar (x₁x₂ + y₁y₂) măsoară proiecția.','Un sistem 2×2 are soluție unică exact când determinantul matricei coeficienților este nenul.'],example:'Exemplu avansat: A = [[1, 2], [3, 4]] → det = 1·4 − 2·3 = −2 ≠ 0 → sistemul Ax = b are soluție unică pentru orice b.'})},
  {id:'revision',title:'Recapitulare',lesson:lesson('Grila de matematică se rezolvă prin pași scurți și verificabili: scrie formula, înlocuiește valorile, calculează, verifică ordinul de mărime. Timpul oficial este de 3 ore pentru subiectul complet; acest model de 24 de itemi se rezolvă în circa 45 de minute. Rezolvă mai întâi itemii de calcul direct, apoi pe cei cu funcții și limite.',['Notează formula folosită înainte de calcul.','Verifică semnele la complexe și puteri negative.','La limite, simplifică înainte de a înlocui.','Rezolvă grilele directe (valori, derivate) întâi.'],[],'Modelul de lucru din această bancă: 24 de itemi în 45 de minute.',{points:['Rezolvă prin substituție înapoi în enunț: orice răspuns care nu verifică enunțul este greșit.','Pentru funcții, schița grafică (2–3 puncte + asimptote) depistează imediat erorile de semn.','Ține minte valorile uzuale: i² = −1, ln e = 1, 0! = 1, √(a²) = |a|.'],example:'Exemplu avansat: la ecuația 2ˣ = 16, scrie 16 = 2⁴ → x = 4; verificare: 2⁴ = 16 ✓ — transformarea pe aceeași bază evită logaritmii.'})}]
 ,items
};
