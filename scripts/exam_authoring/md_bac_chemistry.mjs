// Republica Moldova · Bacalaureat — Chimia, profil real (disciplina la alegere).
// Bancă ORIGINALĂ de antrenament după structura testului ANCE 2025 (12 itemi, 100 de puncte, 180 de minute):
//   1 (5 × 1p alegeri) · 2 (6p formule) · 3 (7p redox) · 4 (6p completări) · 5 (14p problemă) · 6 (8p ecuații anorganice)
//   7 (6p formule de structură) · 8 (6p izomeri) · 9 (8p ecuații organice) · 10 (12p formula moleculară) · 11 (10p soluții, pH)
//   12 (12p identificare + ecuație ionică). Orice metodă corectă de rezolvare se punctează integral.
import {bankKit,lesson} from './_kit.mjs';
const {items,S,M,N,O,MA,OR}=bankKit('md-bac-c-');
const P=(part,o={})=>({part,...o});
const rows=(...r)=>r.map(x=>Array.isArray(x)?x:[x,1]);

// 1 · 5 × 1p — alegeri
const C1=(id,ch,prompt,choices,expl,d=1)=>S(id,ch,prompt,choices,0,expl,P('C1',{points:1,difficulty:d,time:60}));
C1('c1a','general','Elementul cu configurația electronică 1s² 2s² 2p⁶ 3s¹ este:',['sodiul','magneziul','neonul','potasiul'],'11 electroni → Z = 11, sodiul (grupa I A, perioada 3).');
C1('c1b','general','În molecula de clorură de sodiu, legătura chimică este:',['ionică','covalentă nepolară','covalentă polară','metalică'],'Între un metal tipic (Na) și un nemetal tipic (Cl) se formează legătură ionică.');
C1('c1c','general','Oxidul acid dintre următorii este:',['SO₃','Na₂O','CaO','Al₂O₃'],'SO₃ reacționează cu apa formând H₂SO₄; Al₂O₃ este amfoter.');
C1('c1d','general','Hidroxidul amfoter este:',['Al(OH)₃','NaOH','Ca(OH)₂','KOH'],'Al(OH)₃ reacționează și cu acizii, și cu bazele.');
C1('c1e','general','Soluția de acid clorhidric are mediul:',['acid (pH < 7)','neutru (pH = 7)','bazic (pH > 7)','puternic bazic (pH = 14)'],'HCl disociază total, eliberând ioni H⁺.');
C1('c1f','general','Numărul de oxidare al sulfului în H₂SO₄ este:',['+6','+4','−2','+2'],'2(+1) + x + 4(−2) = 0 ⇒ x = +6.',2);
C1('c1g','organic','Gruparea funcțională a alcoolilor este:',['–OH','–COOH','–CHO','–NH₂'],'Alcoolii conțin grupa hidroxil legată de un atom de carbon saturat.');
C1('c1h','organic','Reacția caracteristică alchenelor este:',['adiția','substituția exclusiv','neutralizarea','esterificarea'],'Legătura dublă C=C permite reacții de adiție (H₂, Br₂, H₂O, HX).');
C1('c1i','organic','Formula generală a alcanilor este:',['CₙH₂ₙ₊₂','CₙH₂ₙ','CₙH₂ₙ₋₂','CₙH₂ₙ₋₆'],'Alcanii sunt hidrocarburi saturate aciclice: CₙH₂ₙ₊₂.');
C1('c1j','organic','Glucoza este:',['o monozaharidă','o polizaharidă','o proteină','o grăsime'],'C₆H₁₂O₆ — monozaharidă (aldohexoză).');
C1('c1k','general','Metalul care NU reacționează cu acidul clorhidric diluat este:',['cuprul','zincul','fierul','magneziul'],'Cuprul este situat după hidrogen în seria activității metalelor.',2);
C1('c1l','general','Volumul ocupat de 1 mol de gaz în condiții normale este:',['22,4 L','11,2 L','1 L','44,8 L'],'Volumul molar al gazelor (c.n.) este 22,4 L/mol.');
// 2 · 6p — formule după caracteristică
MA('c2a','general','Asociază fiecare caracteristică cu formula substanței.',[['Gaz care întreține arderea','O₂'],['Bază alcalină folosită la fabricarea săpunului','NaOH'],['Sare insolubilă, principalul component al calcarului','CaCO₃'],['Acid volatil, prezent în sucul gastric','HCl'],['Oxid care provoacă ploile acide','SO₂'],['Gaz cu miros înțepător, soluția lui colorează fenolftaleina în roșu','NH₃']],'O₂ întreține arderea; NaOH — săpun; CaCO₃ — calcar; HCl — suc gastric; SO₂ — ploi acide; NH₃ — bazic.',P('C2',{difficulty:1,time:240}));
MA('c2b','general','Asociază fiecare caracteristică cu formula corespunzătoare.',[['Sare folosită în alimentație','NaCl'],['Gaz rezultat la fermentația alcoolică','CO₂'],['Hidroxid cu precipitat albastru','Cu(OH)₂'],['Acid oxigenat diprotic','H₂SO₄'],['Oxid bazic al unui metal alcalino-pământos','CaO'],['Substanță simplă, cel mai ușor gaz','H₂']],'NaCl — sare de bucătărie; CO₂ — fermentație; Cu(OH)₂ — albastru; H₂SO₄ — diprotic; CaO — var nestins; H₂ — cel mai ușor gaz.',P('C2',{difficulty:1,time:240}));
MA('c2c','general','Asociază fiecare efect observat în laborator cu formula substanței care îl produce.',[['Precipitat alb, insolubil în acizi, la identificarea ionului sulfat','BaSO₄'],['Precipitat alb-brânzos la identificarea ionului clorură','AgCl'],['Hidroxid brun-roșcat','Fe(OH)₃'],['Gaz care tulbură apa de var','CO₂'],['Oxid amfoter','ZnO'],['Acid folosit la fabricarea îngrășămintelor azotate','HNO₃']],'Reacții de identificare: BaSO₄ (sulfat), AgCl (clorură), Fe(OH)₃ (Fe³⁺), CO₂ tulbură apa de var.',P('C2',{difficulty:2,time:240}));
// 3 · 7p — redox
const RX=(id,eq,expl)=>O(id,'general','Stabilește coeficienții prin metoda bilanțului electronic: '+eq+'. Indică oxidantul, reducătorul și procesele de oxidare și reducere.',rows('Calcularea corectă a tuturor gradelor de oxidare',['Ecuațiile electronice (oxidare și reducere)',2],'Bilanțul electronic','Oxidantul și reducătorul','Procesele de oxidare și reducere','Egalarea corectă a ecuației'),expl,P('C3',{difficulty:2,time:600}));
RX('c3a','Cu + HNO₃(conc.) → Cu(NO₃)₂ + NO₂ + H₂O','Cu⁰ − 2e⁻ → Cu⁺² (oxidare; Cu reducător) | ×1; N⁺⁵ + 1e⁻ → N⁺⁴ (reducere; HNO₃ oxidant) | ×2. Ecuația: Cu + 4HNO₃ → Cu(NO₃)₂ + 2NO₂ + 2H₂O.');
RX('c3b','MnO₂ + HCl → MnCl₂ + Cl₂ + H₂O','Mn⁺⁴ + 2e⁻ → Mn⁺² (reducere; MnO₂ oxidant); 2Cl⁻¹ − 2e⁻ → Cl₂⁰ (oxidare; HCl reducător). Ecuația: MnO₂ + 4HCl → MnCl₂ + Cl₂ + 2H₂O.');
RX('c3c','KMnO₄ + HCl → KCl + MnCl₂ + Cl₂ + H₂O','Mn⁺⁷ + 5e⁻ → Mn⁺² | ×2 (reducere; KMnO₄ oxidant); 2Cl⁻¹ − 2e⁻ → Cl₂ | ×5 (oxidare; HCl reducător). Ecuația: 2KMnO₄ + 16HCl → 2KCl + 2MnCl₂ + 5Cl₂ + 8H₂O.');
// 4 · 6p — completări
const FILL=(id,ch,text,ans,expl)=>O(id,ch,'Completează spațiile libere: '+text,ans.map((a,i)=>['Completarea '+(i+1)+': '+a,1]),expl,P('C4',{difficulty:2,time:360}));
FILL('c4a','general','Elementul clor are numărul atomic ___, se află în grupa ___ și perioada ___. În compușii cu hidrogenul are numărul de oxidare ___, iar molecula Cl₂ are legătură ___. Clorul reacționează cu sodiul formând ___.',['17','VII A','3','−1','covalentă nepolară','NaCl (clorura de sodiu)'],'Cl: Z = 17, 3 straturi electronice, 7 electroni de valență; HCl: Cl⁻¹; Cl₂ — covalentă nepolară.');
FILL('c4b','general','Aluminiul are numărul atomic ___ și ___ electroni pe ultimul strat. Hidroxidul său are caracter ___. Cu acidul clorhidric formează sarea ___ și gazul ___, iar oxidul său are formula ___.',['13','3','amfoter','AlCl₃','H₂','Al₂O₃'],'Al: 2Al + 6HCl → 2AlCl₃ + 3H₂; Al(OH)₃ și Al₂O₃ sunt amfoteri.');
FILL('c4c','organic','Etena are formula moleculară ___ și face parte din clasa ___. Prin adiția apei formează ___, iar prin polimerizare — ___. Adiția bromului decolorează apa de ___, reacție care servește la identificarea legăturii ___.',['C₂H₄','alchenelor','etanolul','polietena (polietilena)','brom','duble C=C'],'Alchenele adiționează H₂O (etanol) și Br₂ (decolorarea apei de brom) și polimerizează.');
// 5 · 14p — problemă cu exces
const PB5=(id,text,expl)=>O(id,'calculations','Rezolvă problema: '+text,rows('Analiza și notarea datelor problemei',['Scrierea corectă a primei ecuații chimice',2],['Scrierea corectă a celei de-a doua ecuații chimice',2],['Calculul cantităților de substanță ale reactanților',2],'Determinarea și argumentarea excesului','Calculul cantității de produs intermediar',['Calculul produsului final (trei etape)',3],'Concluzia argumentată','Notarea și utilizarea corectă a unităților de măsură'),expl,P('C5',{difficulty:3,time:1200}));
PB5('c5a','Peste 13 g de zinc s-a turnat o soluție care conține 24,5 g de acid sulfuric. Gazul degajat a fost trecut peste oxid de cupru(II) încălzit, luat în exces. Calculează masa cuprului obținut și argumentează dacă ajunge pentru confecționarea unui obiect de 12 g.','Zn + H₂SO₄ → ZnSO₄ + H₂; CuO + H₂ → Cu + H₂O. ν(Zn) = 0,2 mol; ν(H₂SO₄) = 0,25 mol ⇒ acidul în exces, calculul după Zn. ν(H₂) = 0,2 mol ⇒ ν(Cu) = 0,2 mol ⇒ m(Cu) = 12,8 g > 12 g — ajunge.');
PB5('c5b','Peste 10,6 g de carbonat de sodiu s-a turnat o soluție cu 9,125 g de acid clorhidric. Gazul degajat a fost trecut prin apă de var în exces. Calculează masa precipitatului și argumentează dacă depășește 9 g.','Na₂CO₃ + 2HCl → 2NaCl + CO₂ + H₂O; CO₂ + Ca(OH)₂ → CaCO₃ + H₂O. ν(Na₂CO₃) = 0,1 mol; ν(HCl) = 0,25 mol (necesar 0,2) ⇒ HCl în exces. ν(CO₂) = 0,1 mol ⇒ m(CaCO₃) = 10 g > 9 g.');
PB5('c5c','Un amestec de 5,6 g de fier și 4,8 g de sulf a fost încălzit. Produsul reacției a fost tratat cu acid clorhidric în exces. Calculează volumul gazului degajat (c.n.) și argumentează dacă depășește 2 L.','Fe + S → FeS; FeS + 2HCl → FeCl₂ + H₂S. ν(Fe) = 0,1 mol; ν(S) = 0,15 mol ⇒ sulful în exces. ν(FeS) = 0,1 mol ⇒ ν(H₂S) = 0,1 mol ⇒ V = 2,24 L > 2 L.');
// 6 · 8p — lanț de transformări anorganice
const CH=(id,ch,part,chain,expl,d=2)=>O(id,ch,'Scrie ecuațiile reacțiilor pentru transformările: '+chain,[1,2,3,4].flatMap(i=>[['Ecuația '+i+': formulele substanțelor corecte',1],['Ecuația '+i+': coeficienții corecți',1]]),expl,P(part,{difficulty:d,time:600}));
CH('c6a','inorganic','C6','Ca → CaO → Ca(OH)₂ → CaCO₃ → CaCl₂','2Ca + O₂ → 2CaO; CaO + H₂O → Ca(OH)₂; Ca(OH)₂ + CO₂ → CaCO₃ + H₂O; CaCO₃ + 2HCl → CaCl₂ + CO₂ + H₂O.');
CH('c6b','inorganic','C6','S → SO₂ → SO₃ → H₂SO₄ → BaSO₄','S + O₂ → SO₂; 2SO₂ + O₂ ⇌ 2SO₃ (catalizator); SO₃ + H₂O → H₂SO₄; H₂SO₄ + BaCl₂ → BaSO₄↓ + 2HCl.');
CH('c6c','inorganic','C6','Fe → FeCl₃ → Fe(OH)₃ → Fe₂O₃ → Fe','2Fe + 3Cl₂ → 2FeCl₃; FeCl₃ + 3NaOH → Fe(OH)₃↓ + 3NaCl; 2Fe(OH)₃ → Fe₂O₃ + 3H₂O (t°); Fe₂O₃ + 3H₂ → 2Fe + 3H₂O (sau cu CO, Al).');
// 7 · 6p — formule de structură după caracteristici
const ST=(id,list,expl)=>O(id,'organic','Scrie formulele de structură (semidesfășurate) ale substanțelor și indică pentru fiecare caracteristica cerută: '+list,rows('Formula de structură 1','Formula de structură 2','Formula de structură 3','Caracteristica 1','Caracteristica 2','Caracteristica 3'),expl,P('C7',{difficulty:2,time:480}));
ST('c7a','1) un alcool primar cu 3 atomi de carbon — clasa; 2) aldehida cu 2 atomi de carbon — reacția de identificare; 3) acidul carboxilic cu 2 atomi de carbon — o utilizare.','1) CH₃–CH₂–CH₂–OH (propan-1-ol, alcool monohidroxilic); 2) CH₃–CHO (etanal; reacția „oglinzii de argint”); 3) CH₃–COOH (acid acetic; oțet alimentar, conservant).');
ST('c7b','1) alchena cu 3 atomi de carbon — tipul de reacție caracteristic; 2) alchina cu 2 atomi de carbon — o utilizare; 3) arena cu 6 atomi de carbon — tipul de reacție caracteristic.','1) CH₂=CH–CH₃ (propena; adiție); 2) HC≡CH (etina; sudură oxiacetilenică); 3) C₆H₆ (benzen, inel aromatic; substituție).');
ST('c7c','1) esterul format din acid acetic și etanol — o utilizare; 2) glicerina — clasa; 3) aminoacidul cel mai simplu — caracterul acido-bazic.','1) CH₃–COO–CH₂–CH₃ (acetat de etil; solvent, arome); 2) CH₂(OH)–CH(OH)–CH₂(OH) (alcool trihidroxilic); 3) H₂N–CH₂–COOH (glicina; amfoter).');
// 8 · 6p — izomeri
const IS=(id,formula,expl)=>O(id,'organic','Scrie formulele de structură a patru izomeri cu formula moleculară '+formula+' și denumește unul dintre ei după nomenclatura sistematică.',rows('Izomerul 1','Izomerul 2','Izomerul 3','Izomerul 4','Formula moleculară corectă a compușilor','Denumirea sistematică corectă a unui izomer'),expl,P('C8',{difficulty:3,time:600}));
IS('c8a','C₄H₈','Ex.: CH₂=CH–CH₂–CH₃ (but-1-enă); CH₃–CH=CH–CH₃ (but-2-enă); CH₂=C(CH₃)–CH₃ (2-metilpropenă); ciclobutan (sau metilciclopropan).');
IS('c8b','C₄H₁₀O (alcooli)','CH₃–CH₂–CH₂–CH₂–OH (butan-1-ol); CH₃–CH(OH)–CH₂–CH₃ (butan-2-ol); (CH₃)₂CH–CH₂–OH (2-metilpropan-1-ol); (CH₃)₃C–OH (2-metilpropan-2-ol).');
IS('c8c','C₄H₈O₂','CH₃–CH₂–CH₂–COOH (acid butanoic); (CH₃)₂CH–COOH (acid 2-metilpropanoic); CH₃–CH₂–COO–CH₃ (propanoat de metil); CH₃–COO–CH₂–CH₃ (etanoat de etil).');
// 9 · 8p — lanț organic
CH('c9a','organic','C9','CH₄ → C₂H₂ → C₂H₄ → C₂H₅OH → CH₃COOH','2CH₄ → C₂H₂ + 3H₂ (1500 °C); C₂H₂ + H₂ → C₂H₄ (Pd); C₂H₄ + H₂O → C₂H₅OH (H⁺); C₂H₅OH + O₂ → CH₃COOH + H₂O (enzime).');
CH('c9b','organic','C9','C₆H₁₂O₆ → C₂H₅OH → C₂H₄ → C₂H₄Br₂, plus esterificarea etanolului cu acid acetic','C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂ (fermentație); C₂H₅OH → C₂H₄ + H₂O (H₂SO₄, t°); C₂H₄ + Br₂ → CH₂Br–CH₂Br; CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O.');
CH('c9c','organic','C9','reacțiile benzenului: nitrare, clorurare (FeCl₃), hidrogenare, ardere','C₆H₆ + HNO₃ → C₆H₅NO₂ + H₂O (H₂SO₄); C₆H₆ + Cl₂ → C₆H₅Cl + HCl (FeCl₃); C₆H₆ + 3H₂ → C₆H₁₂ (Ni); 2C₆H₆ + 15O₂ → 12CO₂ + 6H₂O.',3);
// 10 · 12p — formula moleculară
const MF=(id,text,expl)=>O(id,'calculations','Rezolvă problema: '+text,rows('Analiza și notarea datelor problemei','Calculul masei molare după densitatea relativă','ν(CO₂) → ν(C)','ν(H₂O) → ν(H)','m(C) și m(H)','m(O) → ν(O)','Raportul ν(C) : ν(H) : ν(O) și rezolvarea lui',['Formula brută și masa ei molară',2],'Formula moleculară','Răspunsul aplicativ argumentat','Notarea și utilizarea corectă a unităților de măsură'),expl,P('C10',{difficulty:3,time:1200}));
MF('c10a','La arderea a 4,6 g de substanță organică s-au obținut 8,8 g de CO₂ și 5,4 g de apă. Densitatea vaporilor substanței față de hidrogen este 23. Determină formula moleculară și argumentează dacă substanța poate fi un alcool.','ν(C) = 0,2 mol (2,4 g); ν(H) = 0,6 mol (0,6 g); m(O) = 1,6 g ⇒ 0,1 mol. C : H : O = 2 : 6 : 1 ⇒ C₂H₆O, M = 46 = 2 · 23. Poate fi etanolul C₂H₅OH (sau eterul dimetilic).');
MF('c10b','La arderea a 3 g de substanță organică s-au obținut 4,4 g de CO₂ și 1,8 g de apă. Densitatea vaporilor față de hidrogen este 30. Determină formula moleculară și argumentează dacă substanța poate fi componentul principal al oțetului.','ν(C) = 0,1 mol (1,2 g); ν(H) = 0,2 mol (0,2 g); m(O) = 1,6 g ⇒ 0,1 mol. Formula brută CH₂O (M = 30); M = 60 ⇒ C₂H₄O₂ — acidul acetic, componentul oțetului.');
MF('c10c','La arderea a 2,9 g de substanță organică s-au obținut 6,6 g de CO₂ și 2,7 g de apă. Densitatea vaporilor față de hidrogen este 29. Determină formula moleculară și argumentează dacă substanța poate fi acetona.','ν(C) = 0,15 mol (1,8 g); ν(H) = 0,3 mol (0,3 g); m(O) = 0,8 g ⇒ 0,05 mol. C : H : O = 3 : 6 : 1 ⇒ C₃H₆O, M = 58 = 2 · 29 — acetona (propanona) are această formulă.');
// 11 · 10p — soluții și pH
const PH=(id,text,expl)=>O(id,'calculations','Rezolvă problema: '+text,rows('Analiza și notarea datelor problemei','m(soluție) → m(substanță dizolvată)','m → ν','ν → concentrația molară a soluției finale','Ecuația de disociere','Concentrația ionilor H⁺ (sau OH⁻)','Calculul pH-ului','Argumentarea răspunsului (mediul soluției)','Formularea răspunsului final','Notarea și utilizarea corectă a unităților de măsură'),expl,P('C11',{difficulty:3,time:900}));
PH('c11a','49 g de soluție de acid sulfuric cu partea de masă 2% s-au diluat cu apă până la 2 L. Calculează pH-ul soluției obținute și argumentează caracterul mediului.','m(H₂SO₄) = 0,98 g ⇒ ν = 0,01 mol ⇒ C = 0,005 mol/L; H₂SO₄ → 2H⁺ + SO₄²⁻ ⇒ [H⁺] = 0,01 mol/L ⇒ pH = 2 — mediu acid.');
PH('c11b','20 g de soluție de hidroxid de sodiu cu partea de masă 2% s-au diluat cu apă până la 1 L. Calculează pH-ul soluției obținute și argumentează caracterul mediului.','m(NaOH) = 0,4 g ⇒ ν = 0,01 mol ⇒ C = 0,01 mol/L; NaOH → Na⁺ + OH⁻ ⇒ [OH⁻] = 0,01 ⇒ pOH = 2 ⇒ pH = 12 — mediu bazic.');
PH('c11c','36,5 g de soluție de acid clorhidric cu partea de masă 1% s-au diluat cu apă până la 10 L. Calculează pH-ul soluției obținute și argumentează caracterul mediului.','m(HCl) = 0,365 g ⇒ ν = 0,01 mol ⇒ C = 0,001 mol/L; HCl → H⁺ + Cl⁻ ⇒ [H⁺] = 10⁻³ ⇒ pH = 3 — mediu acid.');
// 12 · 12p — identificare
const ID=(id,task,cells,expl)=>O(id,'inorganic','Completează tabelul de identificare și scrie ecuația reacției în formă moleculară, ionică completă și ionică redusă: '+task,[...cells.map(c=>[c,1]),['Ecuația moleculară (MM)',2],['Ecuația ionică completă (EIC)',2],['Ecuația ionică redusă (EIR) — toate formulele și coeficienții',1]],expl,P('C12',{difficulty:2,time:900}));
ID('c12a','identifică ionii Cl⁻, SO₄²⁻ și CO₃²⁻ din trei eprubete; ecuația — pentru ionul sulfat.',['Reactivul pentru Cl⁻: AgNO₃','Efectul: precipitat alb-brânzos (AgCl)','Reactivul pentru SO₄²⁻: BaCl₂','Efectul: precipitat alb (BaSO₄)','Reactivul pentru CO₃²⁻: un acid (HCl)','Efectul: degajare de gaz (CO₂)','Concluzia: ordinea substanțelor identificate'],'Na₂SO₄ + BaCl₂ → BaSO₄↓ + 2NaCl; 2Na⁺ + SO₄²⁻ + Ba²⁺ + 2Cl⁻ → BaSO₄↓ + 2Na⁺ + 2Cl⁻; Ba²⁺ + SO₄²⁻ → BaSO₄↓.');
ID('c12b','identifică ionii Cu²⁺, Fe³⁺ și NH₄⁺ cu același reactiv; ecuația — pentru ionul Cu²⁺.',['Reactivul comun: NaOH (o bază alcalină)','Cu²⁺: precipitat albastru','Formula precipitatului: Cu(OH)₂','Fe³⁺: precipitat brun-roșcat','Formula precipitatului: Fe(OH)₃','NH₄⁺: la încălzire, miros de amoniac','Formula gazului: NH₃'],'CuSO₄ + 2NaOH → Cu(OH)₂↓ + Na₂SO₄; Cu²⁺ + SO₄²⁻ + 2Na⁺ + 2OH⁻ → Cu(OH)₂↓ + 2Na⁺ + SO₄²⁻; Cu²⁺ + 2OH⁻ → Cu(OH)₂↓.');
ID('c12c','identifică soluțiile de NaCl, HCl și NaOH; ecuația — pentru ionul clorură din NaCl.',['Indicatorul pentru HCl: turnesol — roșu','Indicatorul pentru NaOH: fenolftaleină — zmeurie','NaCl: indicatorii nu-și schimbă culoarea (mediu neutru)','Reactivul pentru Cl⁻: AgNO₃','Efectul: precipitat alb-brânzos','Formula precipitatului: AgCl','Concluzia: identificarea celor trei soluții'],'NaCl + AgNO₃ → AgCl↓ + NaNO₃; Na⁺ + Cl⁻ + Ag⁺ + NO₃⁻ → AgCl↓ + Na⁺ + NO₃⁻; Ag⁺ + Cl⁻ → AgCl↓.');

// Antrenament rapid
const T=(id,ch,prompt,choices,expl,d=1)=>S(id,ch,prompt,choices,0,expl,{difficulty:d,time:60});
T('t01','inorganic','Ce culoare are precipitatul de Cu(OH)₂?',['albastru','alb','brun-roșcat','galben'],'Hidroxidul de cupru(II) este un precipitat albastru.');
T('t02','inorganic','Ce gaz se degajă la reacția zincului cu acidul clorhidric?',['hidrogenul','oxigenul','clorul','dioxidul de carbon'],'Zn + 2HCl → ZnCl₂ + H₂↑.');
T('t03','inorganic','Ce reactiv se folosește pentru identificarea ionului sulfat?',['clorura de bariu','azotatul de argint','fenolftaleina','hidroxidul de sodiu'],'Ba²⁺ + SO₄²⁻ → BaSO₄↓ (alb).');
T('t04','organic','Cum se numește CH₃–CH₂–OH?',['etanol','metanol','etanal','acid acetic'],'Alcool cu 2 atomi de carbon: etanol.');
T('t05','organic','Ce tip de reacție are loc între un acid carboxilic și un alcool?',['esterificare','neutralizare','polimerizare','hidrogenare'],'Acid + alcool ⇌ ester + apă.',2);
N('t06','calculations','Calculează masa molară a acidului sulfuric H₂SO₄ (g/mol). Ar: H = 1, S = 32, O = 16.',98,'M = 2 · 1 + 32 + 4 · 16 = 98 g/mol.',{difficulty:1,time:90});
N('t07','calculations','Câți moli conțin 4,4 g de CO₂? (M = 44 g/mol)',0.1,'ν = m / M = 4,4 / 44 = 0,1 mol.',{difficulty:1,time:90});
N('t08','calculations','Ce volum (L, c.n.) ocupă 0,5 mol de hidrogen?',11.2,'V = ν · 22,4 = 0,5 · 22,4 = 11,2 L.',{difficulty:1,time:90});

const chapters=[
 {id:'general',title:'Noțiuni generale: structură, legături, redox',lesson:lesson('Primii itemi verifică structura atomului, tipurile de legături, clasele de compuși anorganici și reacțiile de oxido-reducere egalate prin bilanț electronic.',['Configurația electronică indică grupa și perioada.','Legătură ionică: metal + nemetal; covalentă: nemetale.','Oxidare = cedare de electroni; reducere = acceptare.','Oxidantul se reduce, reducătorul se oxidează.'],['Σ numerelor de oxidare dintr-o moleculă = 0'],'Cu + 4HNO₃(conc.) → Cu(NO₃)₂ + 2NO₂ + 2H₂O.')},
 {id:'inorganic',title:'Chimie anorganică: transformări și identificare',lesson:lesson('Itemii 6 și 12 cer lanțuri de transformări anorganice și identificarea ionilor, cu ecuații moleculare și ionice.',['Cl⁻ + Ag⁺ → AgCl↓ (alb-brânzos).','SO₄²⁻ + Ba²⁺ → BaSO₄↓ (alb).','Cu²⁺ + 2OH⁻ → Cu(OH)₂↓ (albastru); Fe³⁺ → Fe(OH)₃ (brun).','CO₃²⁻ + 2H⁺ → CO₂↑ + H₂O.'],[],'Ecuație: 2p moleculară, 2p ionică completă, 1p ionică redusă.')},
 {id:'organic',title:'Chimie organică',lesson:lesson('Itemii 7–9 cer formule de structură, izomeri cu denumiri sistematice și ecuațiile reacțiilor compușilor organici.',['Alcani CₙH₂ₙ₊₂ (substituție), alchene CₙH₂ₙ (adiție).','Alcooli –OH, aldehide –CHO, acizi –COOH, esteri –COO–.','Izomeri: aceeași formulă moleculară, structură diferită.','Fermentația alcoolică: C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂.'],[],'C₄H₁₀O: patru alcooli izomeri.')},
 {id:'calculations',title:'Probleme de calcul',lesson:lesson('Itemii 5, 10 și 11 sunt probleme: exces de reactant, determinarea formulei moleculare din arderea substanței și calculul pH-ului.',['Excesul: compari ν reactanților cu raportul din ecuație.','Formula moleculară: ν(C), ν(H), m(O), raport, M din densitate.','pH = −lg[H⁺]; pH + pOH = 14.','Unitățile de măsură se punctează separat.'],['ν = m/M = V/22,4','C = ν/V(soluție)','M = d(H₂) · 2'],'0,01 mol HCl în 10 L ⇒ [H⁺] = 10⁻³ ⇒ pH = 3.')},
 {id:'revision',title:'Teste complete',lesson:lesson('Testul are 12 itemi, 100 de puncte, 180 de minute. Problemele (5, 10, 11) valorează 36 de puncte.',['Scrie mereu datele problemei și unitățile de măsură.','Orice metodă corectă se punctează integral.','O eroare de calcul se penalizează o singură dată.'],[],'Notă estimată după un barem de convertire orientativ (100 de puncte).')}
];

export default {
 schema:'mypocket-exam-bank/v1',country:'MD',exam:'bac12',subject:'chemistry',language:'ro',
 title:'Bacalaureat — Chimia (profil real)',status:'review-pending',
 source:'https://ance.gov.md/sites/default/files/12_chi_barem_r_ro_sb25.pdf',
 official:[{type:'test',url:'https://ance.gov.md/sites/default/files/12_chi_test_r_ro_sb25.pdf'},{type:'barem',url:'https://ance.gov.md/sites/default/files/12_chi_barem_r_ro_sb25.pdf'}],
 notice:'Itemi ORIGINALI după structura testului ANCE la chimie, profil real (12 itemi, 100 de puncte). Orice metodă corectă de rezolvare se punctează integral. Nota se estimează cu un barem de convertire orientativ.',
 simulation:{minutes:180,office:0,total:100,formulaSheet:false,
  gradeScale:[[0,1],[1,2],[9,3],[17,4],[25,5],[42,6],[58,7],[74,8],[87,9],[96,10]],
  parts:[
  {id:'C1',label:'Itemul 1 · 5 puncte (5 alegeri)',take:5,points:1,types:['single']},
  {id:'C2',label:'Itemul 2 · 6 puncte (formule după caracteristici)',take:1,points:6,types:['match']},
  {id:'C3',label:'Itemul 3 · 7 puncte (oxido-reducere)',take:1,types:['open']},
  {id:'C4',label:'Itemul 4 · 6 puncte (completări)',take:1,types:['open']},
  {id:'C5',label:'Itemul 5 · 14 puncte (problemă)',take:1,types:['open']},
  {id:'C6',label:'Itemul 6 · 8 puncte (transformări anorganice)',take:1,types:['open']},
  {id:'C7',label:'Itemul 7 · 6 puncte (formule de structură)',take:1,types:['open']},
  {id:'C8',label:'Itemul 8 · 6 puncte (izomeri)',take:1,types:['open']},
  {id:'C9',label:'Itemul 9 · 8 puncte (transformări organice)',take:1,types:['open']},
  {id:'C10',label:'Itemul 10 · 12 puncte (formula moleculară)',take:1,types:['open']},
  {id:'C11',label:'Itemul 11 · 10 puncte (soluții, pH)',take:1,types:['open']},
  {id:'C12',label:'Itemul 12 · 12 puncte (identificare)',take:1,types:['open']}
 ]},
 chapters,items
};
