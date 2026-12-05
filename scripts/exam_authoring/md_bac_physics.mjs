// Republica Moldova · Bacalaureat — Fizica, profil real (disciplina la alegere).
// Bancă ORIGINALĂ de antrenament după structura testului ANCE 2025 (12 itemi, 100 de puncte, 180 de minute):
//   1 (completări, 5 × 2p) · 2 (unități de măsură, 10p) · 3 (adevărat/fals, 5 × 2p) · 4–12 probleme: 4, 6, 5, 7, 9, 9, 11, 11, 8 puncte.
// Barem ANCE: câte 1p pentru fiecare formulă, 1p formula finală, 1p valoarea numerică, 1p unitatea de măsură.
import {bankKit,lesson} from './_kit.mjs';
const {items,S,M,N,O,MA,OR}=bankKit('md-bac-f-');
const P=(part,o={})=>({part,...o});
const rows=(...r)=>r.map(x=>Array.isArray(x)?x:[x,1]);

// 1 · completări (2p fiecare)
const F1=(id,ch,prompt,choices,expl,d=1)=>S(id,ch,'Completează enunțul: '+prompt,choices,0,expl,P('F1',{points:2,difficulty:d,time:90}));
F1('f1a','mechanics','Mărimea fizică egală cu produsul dintre masă și viteză se numește ___.',['impuls','energie cinetică','putere','forță'],'p = m·v — impulsul corpului.');
F1('f1b','mechanics','Mișcarea în care viteza corpului rămâne constantă în modul și direcție se numește mișcare ___.',['rectilinie uniformă','uniform accelerată','circulară uniformă','oscilatorie'],'Viteză constantă (vector) ⇒ mișcare rectilinie uniformă.');
F1('f1c','thermo','Procesul care decurge la presiune constantă se numește ___.',['izobar','izoterm','izocor','adiabatic'],'Izo-bar = aceeași presiune.');
F1('f1d','thermo','Energia internă a gazului ideal depinde doar de ___ lui.',['temperatura','volumul','presiunea','forma vasului'],'Pentru gazul ideal U = (i/2)·νRT.',2);
F1('f1e','electricity','Raportul dintre sarcina de pe o armătură a condensatorului și tensiunea dintre armături se numește ___.',['capacitate electrică','rezistență electrică','intensitate a curentului','inductanță'],'C = q/U, unitatea — faradul.');
F1('f1f','electricity','Fenomenul apariției curentului electric într-un contur străbătut de un flux magnetic variabil se numește ___.',['inducție electromagnetică','autoinducție','electroliză','efect fotoelectric'],'Legea lui Faraday: e = −ΔΦ/Δt.',2);
F1('f1g','optics','Emisia electronilor de pe suprafața unui metal sub acțiunea luminii se numește ___.',['efect fotoelectric','difracție','interferență','dispersie'],'Efectul fotoelectric extern, explicat de Einstein prin fotoni.');
F1('f1h','optics','Ocolirea obstacolelor de către unde se numește ___.',['difracție','reflexie','refracție','polarizare'],'Difracția este evidentă când obstacolul are dimensiuni comparabile cu lungimea de undă.');
// 2 · unități de măsură (10p)
MA('f2a','mechanics','Asociază fiecare mărime fizică cu unitatea ei de măsură în SI.',[['Forța','newton (N)'],['Lucrul mecanic','joule (J)'],['Puterea','watt (W)'],['Presiunea','pascal (Pa)'],['Impulsul','kg·m/s']],'N, J, W, Pa sunt unități derivate; impulsul se măsoară în kg·m/s (= N·s).',P('F2',{difficulty:1,time:180}));
MA('f2b','electricity','Asociază fiecare mărime electrică cu unitatea ei de măsură în SI.',[['Sarcina electrică','coulomb (C)'],['Tensiunea electrică','volt (V)'],['Rezistența electrică','ohm (Ω)'],['Capacitatea electrică','farad (F)'],['Inducția magnetică','tesla (T)']],'C, V, Ω, F, T — unități ale electromagnetismului.',P('F2',{difficulty:1,time:180}));
MA('f2c','thermo','Asociază fiecare mărime din fizica moleculară și oscilații cu unitatea ei de măsură în SI.',[['Temperatura absolută','kelvin (K)'],['Cantitatea de substanță','mol'],['Căldura specifică','J/(kg·K)'],['Frecvența','hertz (Hz)'],['Masa molară','kg/mol']],'K și mol sunt unități fundamentale; căldura specifică — J/(kg·K).',P('F2',{difficulty:2,time:180}));
// 3 · adevărat / fals (2p fiecare)
// Fiecare variantă: corectul primul (evaluarea „Adevărat” sau „Fals” cu corectarea potrivită).
const AF=(id,ch,stmt,choices,expl,d=1)=>S(id,ch,'Adevărat sau fals? „'+stmt+'” Alege evaluarea corectă (pentru „Fals” — cu corectarea afirmației).',choices,0,expl,P('F3',{points:2,difficulty:d,time:90}));
AF('f3a','mechanics','Accelerația căderii libere nu depinde de masa corpului.',['Adevărat','Fals: corpurile mai grele cad cu accelerație mai mare','Fals: corpurile mai ușoare cad cu accelerație mai mare','Fals: accelerația depinde de volumul corpului'],'În absența rezistenței aerului toate corpurile cad cu aceeași accelerație g.');
AF('f3b','mechanics','Energia cinetică a unui corp se dublează când viteza lui se dublează.',['Fals: energia cinetică crește de 4 ori','Adevărat','Fals: energia cinetică rămâne aceeași','Fals: energia cinetică se reduce la jumătate'],'Ec = mv²/2: la viteză dublă energia cinetică crește de 4 ori.');
AF('f3c','thermo','La comprimarea izotermă a gazului ideal presiunea lui crește.',['Adevărat','Fals: presiunea scade','Fals: presiunea rămâne constantă','Fals: crește temperatura, nu presiunea'],'pV = const: dacă V scade, p crește (legea Boyle–Mariotte).');
AF('f3d','electricity','La legarea în serie a rezistoarelor, rezistența echivalentă este mai mică decât cea mai mică rezistență.',['Fals: în serie rezistența echivalentă este suma rezistențelor','Adevărat','Fals: în serie rezistența echivalentă este egală cu cea mai mică rezistență','Fals: în serie rezistența echivalentă este media rezistențelor'],'În serie rezistențele se adună; în paralel echivalentul este mai mic decât cea mai mică rezistență.');
AF('f3e','electricity','Liniile câmpului magnetic al unui magnet permanent sunt curbe închise.',['Adevărat','Fals: ele pornesc de la polul nord și se termină în aer','Fals: ele sunt drepte paralele','Fals: ele pornesc din sarcini electrice pozitive'],'Câmpul magnetic este turbionar — liniile lui nu au început și sfârșit.',2);
AF('f3f','optics','Viteza luminii în sticlă este mai mare decât în vid.',['Fals: în sticlă viteza luminii este mai mică, v = c/n','Adevărat','Fals: viteza luminii este aceeași în orice mediu','Fals: în sticlă lumina nu se propagă'],'v = c/n, iar n > 1 pentru sticlă.');
AF('f3g','optics','Energia unui foton este direct proporțională cu frecvența radiației.',['Adevărat','Fals: energia este invers proporțională cu frecvența','Fals: energia depinde doar de intensitatea luminii','Fals: energia fotonului nu depinde de frecvență'],'Formula lui Planck: E = h·ν, deci energia crește proporțional cu frecvența.');
// 4 · 4p — fizică cuantică / atomică
const R4=(id,prompt,ans,expl,d=2)=>O(id,'optics','Rezolvă: '+prompt,rows('Formula de bază','Formula de calcul finală','Valoarea numerică: '+ans,'Unitatea de măsură'),expl,P('F4',{difficulty:d,time:300}));
R4('f4a','Calculează energia fotonului emis de atomul de hidrogen la trecerea electronului de pe nivelul n = 3 pe nivelul n = 2 (Eₙ = −13,6 eV / n²).','≈ 1,89','E = E₃ − E₂ = 13,6·(1/4 − 1/9) = 13,6 · 5/36 ≈ 1,89 eV.');
R4('f4b','Calculează lungimea de undă a fotonului cu energia de 3 eV (h = 6,63·10⁻³⁴ J·s, c = 3·10⁸ m/s, 1 eV = 1,6·10⁻¹⁹ J).','≈ 4,14·10⁻⁷ (414 nm)','λ = hc/E = 6,63·10⁻³⁴ · 3·10⁸ / (3 · 1,6·10⁻¹⁹) ≈ 4,14·10⁻⁷ m.');
R4('f4c','Lucrul de extracție al unui metal este 2 eV. Calculează energia cinetică maximă a fotoelectronilor la iradierea cu fotoni de 3,5 eV.','1,5','Ecuația lui Einstein: hν = L + Ec ⇒ Ec = 3,5 − 2 = 1,5 eV.',1);
// 5 · 6p — cinematică
const R5=(id,prompt,expl)=>O(id,'mechanics','Graficul vitezei (descris): '+prompt,rows('a) Formula accelerației','a) Valoarea numerică','a) Unitatea de măsură','b) Formula distanței (aria de sub grafic)','b) Valoarea numerică','b) Unitatea de măsură'),expl,P('F5',{difficulty:2,time:420}));
R5('f5a','viteza unui automobil crește uniform de la 0 la 10 m/s în 5 s, apoi rămâne constantă încă 5 s. a) Calculează accelerația în primele 5 s. b) Calculează distanța parcursă în 10 s.','a = Δv/Δt = 10/5 = 2 m/s²; s = 10·5/2 + 10·5 = 25 + 50 = 75 m.');
R5('f5b','un tren frânează uniform de la 20 m/s până la oprire în 4 s. a) Calculează accelerația. b) Calculează distanța de frânare.','a = (0 − 20)/4 = −5 m/s² (modul 5 m/s²); s = (20 + 0)/2 · 4 = 40 m.');
R5('f5c','viteza unui biciclist crește uniform de la 4 m/s la 12 m/s în 4 s. a) Calculează accelerația. b) Calculează distanța parcursă în acest timp.','a = (12 − 4)/4 = 2 m/s²; s = (4 + 12)/2 · 4 = 32 m.');
// 6 · 5p — impuls
const R6=(id,prompt,expl,d=2)=>O(id,'mechanics','Rezolvă: '+prompt,rows('Legea / formula de bază','A doua formulă','Formula finală','Valoarea numerică','Unitatea de măsură'),expl,P('F6',{difficulty:d,time:360}));
R6('f6a','o minge de 0,2 kg care zboară cu 10 m/s este oprită de portar în 0,05 s. Calculează forța medie de frânare.','Δp = m·v = 2 kg·m/s; F = Δp/Δt = 2/0,05 = 40 N.');
R6('f6b','un glonț de 10 g iese din pușca de 4 kg cu viteza de 500 m/s. Calculează viteza de recul a puștii.','Conservarea impulsului: 0 = m·v − M·V ⇒ V = m·v/M = 0,01·500/4 = 1,25 m/s.');
R6('f6c','un cărucior de 2 kg care se mișcă cu 3 m/s ciocnește un cărucior de 1 kg aflat în repaus; după ciocnire se mișcă împreună. Calculează viteza comună.','m₁v₁ = (m₁ + m₂)v ⇒ v = 2·3/3 = 2 m/s.',1);
// 7 · 7p — proces izobar
const R7=(id,prompt,expl)=>O(id,'thermo','Rezolvă: '+prompt,rows('a) Legea procesului','a) Formula finală','a) Valoarea numerică cu unitatea','b) Formula lucrului mecanic','b) Transformarea unităților în SI','b) Valoarea numerică','b) Unitatea de măsură'),expl,P('F7',{difficulty:2,time:600}));
R7('f7a','un gaz ocupă 2 L la 300 K și este încălzit izobar până la 450 K, la presiunea de 10⁵ Pa. a) Calculează volumul final. b) Calculează lucrul efectuat de gaz.','V₁/T₁ = V₂/T₂ ⇒ V₂ = 2·450/300 = 3 L; A = p·ΔV = 10⁵ · 10⁻³ = 100 J.');
R7('f7b','un gaz la presiunea de 2·10⁵ Pa se dilată izobar de la 3 L la 5 L; temperatura inițială este 300 K. a) Calculează temperatura finală. b) Calculează lucrul efectuat de gaz.','T₂ = T₁·V₂/V₁ = 300·5/3 = 500 K; A = 2·10⁵ · 2·10⁻³ = 400 J.');
R7('f7c','0,5 mol de gaz ideal sunt încălziți izobar cu 40 K (R = 8,31 J/(mol·K)). a) Scrie ecuația care leagă lucrul de variația temperaturii. b) Calculează lucrul efectuat de gaz.','A = p·ΔV = ν·R·ΔT; A = 0,5 · 8,31 · 40 = 166,2 J.');
// 8 · 9p — legea lui Ohm
const R8=(id,prompt,expl)=>O(id,'electricity','Rezolvă: '+prompt,rows('a) Formula rezistenței echivalente','a) Valoarea cu unitatea','b) Legea lui Ohm (pentru circuit / porțiune)','b) Valoarea numerică','b) Unitatea de măsură','c) Formula cerută','c) Calculul intermediar','c) Valoarea numerică','c) Unitatea de măsură'),expl,P('F8',{difficulty:2,time:720}));
R8('f8a','o sursă cu t.e.m. 12 V și rezistența interioară 1 Ω alimentează două rezistoare de 3 Ω și 6 Ω legate în paralel. a) Rezistența exterioară. b) Intensitatea curentului din circuit. c) Puterea consumată în circuitul exterior.','R = 3·6/(3+6) = 2 Ω; I = ε/(R + r) = 12/3 = 4 A; U = I·R = 8 V ⇒ P = U·I = 32 W.');
R8('f8b','o sursă cu t.e.m. 9 V și rezistența interioară 1 Ω alimentează două rezistoare de 2 Ω și 6 Ω legate în serie. a) Rezistența exterioară. b) Intensitatea curentului. c) Tensiunea pe rezistorul de 6 Ω.','R = 2 + 6 = 8 Ω; I = 9/(8 + 1) = 1 A; U₂ = I·R₂ = 6 V.');
R8('f8c','două rezistoare de 10 Ω și 15 Ω sunt legate în paralel la tensiunea de 12 V. a) Rezistența echivalentă. b) Intensitatea curentului total. c) Intensitatea curentului prin rezistorul de 10 Ω.','R = 10·15/25 = 6 Ω; I = 12/6 = 2 A; I₁ = U/R₁ = 1,2 A.');
// 9 · 9p — dinamică
const R9=(id,prompt,expl,d=3)=>O(id,'mechanics','Rezolvă (g = 10 m/s²): '+prompt,rows('Desenul forțelor (descris în cuvinte)','Legea a II-a a lui Newton (vectorial)','Proiecția pe axa mișcării','Proiecția pe axa perpendiculară','Formula forței de frecare','Formula finală','Calculul','Valoarea numerică','Unitatea de măsură'),expl,P('F9',{difficulty:d,time:900}));
R9('f9a','un corp de 2 kg alunecă pe un plan înclinat cu unghiul de 30° (coeficientul de frecare 0,2). Calculează accelerația corpului.','ma = mg sin α − μmg cos α ⇒ a = g(sin α − μ cos α) = 10(0,5 − 0,2·0,866) ≈ 3,27 m/s².');
R9('f9b','un corp de 4 kg este tras pe orizontală cu o forță de 20 N (coeficientul de frecare 0,25). Calculează accelerația și viteza după 4 s, pornind din repaus.','N = mg = 40 N; F_fr = μN = 10 N; a = (F − F_fr)/m = 2,5 m/s²; v = a·t = 10 m/s.',2);
R9('f9c','un corp de 5 kg este ridicat uniform pe un plan înclinat cu unghiul de 30° (coeficientul de frecare 0,1) cu o forță paralelă cu planul. Calculează forța necesară.','Mișcare uniformă ⇒ F = mg sin α + μmg cos α = 50·0,5 + 0,1·50·0,866 ≈ 25 + 4,33 ≈ 29,3 N.');
// 10 · 11p — condensatoare
const R10=(id,prompt,expl)=>O(id,'electricity','Rezolvă: '+prompt,rows('a) Formula capacității','a) Transformarea unităților','a) Valoarea cu unitatea','b) Formula sarcinii','b) Valoarea numerică','b) Unitatea de măsură','c) Formula cerută','c) Calculul','c) Valoarea cu unitatea','d) Formula energiei câmpului electric','d) Valoarea cu unitatea'),expl,P('F10',{difficulty:3,time:900}));
R10('f10a','un condensator plan cu aer are armături de 100 cm², la distanța de 1 mm, și este conectat la 200 V (ε₀ = 8,85·10⁻¹² F/m). a) Capacitatea. b) Sarcina. c) Intensitatea câmpului dintre armături. d) Energia condensatorului.','C = ε₀S/d = 8,85·10⁻¹²·10⁻²/10⁻³ = 8,85·10⁻¹¹ F; q = CU ≈ 1,77·10⁻⁸ C; E = U/d = 2·10⁵ V/m; W = CU²/2 ≈ 1,77·10⁻⁶ J.');
R10('f10b','două condensatoare de 2 μF și 3 μF sunt legate în serie la 10 V. a) Capacitatea echivalentă. b) Sarcina fiecărui condensator. c) Tensiunea pe condensatorul de 2 μF. d) Energia bateriei de condensatoare.','1/C = 1/2 + 1/3 ⇒ C = 1,2 μF; q = CU = 12 μC (aceeași pe ambele); U₁ = q/C₁ = 6 V; W = CU²/2 = 60 μJ.');
R10('f10c','două condensatoare de 2 μF și 3 μF sunt legate în paralel la 10 V. a) Capacitatea echivalentă. b) Sarcina totală. c) Sarcina condensatorului de 3 μF. d) Energia bateriei de condensatoare.','C = 2 + 3 = 5 μF; q = 50 μC; q₂ = C₂U = 30 μC; W = CU²/2 = 250 μJ.');
// 11 · 11p — gaze și termodinamică
const R11=(id,prompt,expl)=>O(id,'thermo','Rezolvă (R = 8,31 J/(mol·K)): '+prompt,rows('a) Ecuația / legea utilizată','a) Formula finală','a) Valoarea cu unitatea','b) Formula variației energiei interne','b) Valoarea numerică','b) Unitatea de măsură','c) Formula lucrului mecanic','c) Valoarea cu unitatea','d) Primul principiu al termodinamicii','d) Valoarea numerică','d) Unitatea de măsură'),expl,P('F11',{difficulty:3,time:900}));
R11('f11a','2 mol de gaz ideal monoatomic sunt încălziți izocor de la 300 K la 400 K. a) Raportul presiunilor p₂/p₁. b) Variația energiei interne. c) Lucrul mecanic. d) Căldura primită.','p₂/p₁ = T₂/T₁ = 4/3; ΔU = (3/2)νRΔT = 1,5·2·8,31·100 = 2493 J; A = 0 (V = const); Q = ΔU = 2493 J.');
R11('f11b','1 mol de gaz ideal monoatomic este încălzit izobar de la 300 K la 500 K. a) Raportul volumelor V₂/V₁. b) Variația energiei interne. c) Lucrul mecanic. d) Căldura primită.','V₂/V₁ = 5/3; ΔU = 1,5·8,31·200 = 2493 J; A = νRΔT = 1662 J; Q = ΔU + A = 4155 J.');
R11('f11c','4 mol de gaz ideal monoatomic sunt comprimați izoterm la 250 K de la 8 L la 4 L. a) Presiunea finală dacă cea inițială este 1,04·10⁶ Pa. b) Variația energiei interne. c) Semnul lucrului efectuat de gaz. d) Relația dintre căldură și lucru în acest proces.','p₂ = p₁V₁/V₂ = 2,08·10⁶ Pa; ΔU = 0 (T = const); gazul este comprimat ⇒ A < 0; Q = A — gazul cedează căldură egală cu lucrul efectuat asupra lui.');
// 12 · 8p — rețea de difracție
const R12=(id,prompt,expl)=>O(id,'optics','Rezolvă: '+prompt,rows('Formula perioadei rețelei','Valoarea perioadei în SI','Formula rețelei de difracție (d sin φ = kλ)','Formula finală','Calculul','Valoarea numerică','Unitatea de măsură','Interpretarea / concluzia'),expl,P('F12',{difficulty:3,time:720}));
R12('f12a','o rețea are 500 de trăsături pe milimetru și este iluminată cu lumină de 500 nm. Determină ordinul maxim observabil al spectrului.','d = 1/500 mm = 2·10⁻⁶ m; k_max < d/λ = 4 ⇒ maximul de ordinul 4 ar corespunde unghiului de 90°, deci ordinul maxim observabil este 3.');
R12('f12b','o rețea cu perioada de 0,01 mm dă maximul de ordinul 2 sub un unghi cu sin φ = 0,1. Calculează lungimea de undă.','d = 10⁻⁵ m; λ = d sin φ / k = 10⁻⁵ · 0,1 / 2 = 5·10⁻⁷ m = 500 nm (lumină verde).');
R12('f12c','o rețea cu 200 de trăsături pe milimetru este iluminată cu lumină de 600 nm; ecranul se află la 1 m. Calculează distanța de la maximul central la maximul de ordinul 1 (unghiuri mici).','d = 5·10⁻⁶ m; sin φ ≈ tg φ = λ/d = 0,12; x = L·tg φ ≈ 0,12 m = 12 cm.');

// Antrenament rapid
const T=(id,ch,prompt,choices,expl,d=1)=>S(id,ch,prompt,choices,0,expl,{difficulty:d,time:60});
N('t01','mechanics','Un corp parcurge 120 m în 20 s cu viteză constantă. Calculează viteza (m/s).',6,'v = s/t = 120/20 = 6 m/s.',{difficulty:1,time:90});
N('t02','thermo','Transformă 27 °C în kelvini.',300,'T = t + 273 = 300 K.',{difficulty:1,time:60});
T('t03','thermo','Ce lege descrie procesul izocor?',['p/T = const','pV = const','V/T = const','p·T = const'],'La volum constant presiunea este proporțională cu temperatura absolută (legea lui Charles).');
N('t04','electricity','Prin un rezistor de 20 Ω trece un curent de 0,5 A. Calculează tensiunea (V).',10,'U = I·R = 0,5 · 20 = 10 V.',{difficulty:1,time:90});
T('t05','electricity','Unitatea de măsură a capacității electrice este:',['faradul','henry','tesla','weberul'],'C = q/U se măsoară în farazi.');
T('t06','optics','Fotonul cu frecvența cea mai mare are:',['energia cea mai mare','lungimea de undă cea mai mare','masa de repaus cea mai mare','viteza cea mai mică în vid'],'E = hν; λ = c/ν scade când ν crește.',2);
T('t07','optics','Indicele de refracție absolut al unui mediu este n = 1,5. Viteza luminii în acest mediu este:',['2·10⁸ m/s','3·10⁸ m/s','4,5·10⁸ m/s','1,5·10⁸ m/s'],'v = c/n = 3·10⁸ / 1,5 = 2·10⁸ m/s.');
T('t08','thermo','La ce temperatură (teoretic) încetează mișcarea termică a moleculelor?',['0 K','0 °C','−100 °C','273 K'],'Zero absolut: 0 K = −273,15 °C.');

const chapters=[
 {id:'mechanics',title:'Mecanica',lesson:lesson('Mecanica apare în itemii 1–3 și în problemele de cinematică (5), impuls (6) și dinamică pe plan înclinat (9).',['a = Δv/Δt; distanța = aria de sub graficul v(t).','p = mv; conservarea impulsului în sistem închis.','Legea a II-a: ma = ΣF; F_fr = μN.','Pe plan înclinat: N = mg cos α; componenta mg sin α.'],['a = (v − v₀)/t','s = (v₀ + v)/2 · t','F = Δp/Δt','a = g(sin α − μ cos α)'],'Corp pe plan de 30°, μ = 0,2: a ≈ 3,27 m/s².')},
 {id:'thermo',title:'Fizica moleculară și termodinamica',lesson:lesson('Itemii 7 și 11 sunt probleme cu gaze ideale: procese izo, energia internă, lucrul mecanic și primul principiu.',['Izobar: V/T = const, A = pΔV = νRΔT.','Izocor: p/T = const, A = 0.','Izoterm: pV = const, ΔU = 0.','Q = ΔU + A; U = (3/2)νRT (monoatomic).'],['pV = νRT','ΔU = (3/2)νRΔT','Q = ΔU + A'],'2 mol, izocor, ΔT = 100 K ⇒ ΔU = 2493 J.')},
 {id:'electricity',title:'Electricitate și magnetism',lesson:lesson('Itemii 8 și 10: legea lui Ohm pentru circuitul întreg, legarea rezistoarelor, condensatoare și energia câmpului electric.',['Serie: R = R₁ + R₂; paralel: 1/R = 1/R₁ + 1/R₂.','I = ε/(R + r).','C = ε₀εS/d; q = CU; W = CU²/2.','Condensatoare: paralel C = C₁ + C₂; serie 1/C = 1/C₁ + 1/C₂.'],['I = ε/(R + r)','P = UI','C = ε₀εS/d','W = CU²/2'],'3 Ω ∥ 6 Ω = 2 Ω.')},
 {id:'optics',title:'Optică și fizică cuantică',lesson:lesson('Itemii 4 și 12: energia fotonului, nivelurile atomului de hidrogen, efectul fotoelectric și rețeaua de difracție.',['E = hν = hc/λ.','Eₙ = −13,6 eV / n² (hidrogen).','hν = L + Ec (ecuația lui Einstein).','d sin φ = kλ; d = 1/N.'],['E = hc/λ','d sin φ = kλ'],'500 trăsături/mm, 500 nm ⇒ ordinul maxim 3.')},
 {id:'revision',title:'Teste complete',lesson:lesson('Testul are 12 itemi, 100 de puncte, 180 de minute: 30 de puncte la itemii 1–3 și 70 de puncte la probleme.',['Scrie formula înainte de calcul: fiecare formulă valorează 1p.','Transformă toate mărimile în SI.','Nu uita unitatea de măsură la rezultat (1p).'],[],'Notă estimată după un barem de convertire orientativ (100 de puncte).')}
];

export default {
 schema:'mypocket-exam-bank/v1',country:'MD',exam:'bac12',subject:'physics',language:'ro',
 title:'Bacalaureat — Fizica (profil real)',status:'review-pending',
 source:'https://ance.gov.md/sites/default/files/12_fiz_barem_r_ro_sb25.pdf',
 official:[{type:'test',url:'https://ance.gov.md/sites/default/files/12_fiz_test_r_ro_sb25.pdf'},{type:'barem',url:'https://ance.gov.md/sites/default/files/12_fiz_barem_r_ro_sb25.pdf'}],
 notice:'Itemi ORIGINALI după structura testului ANCE la fizică, profil real (12 itemi, 100 de puncte). Graficele și desenele sunt descrise în text; orice metodă corectă se punctează integral. Nota se estimează cu un barem de convertire orientativ.',
 simulation:{minutes:180,office:0,total:100,formulaSheet:false,
  gradeScale:[[0,1],[1,2],[9,3],[17,4],[25,5],[42,6],[58,7],[74,8],[87,9],[96,10]],
  parts:[
  {id:'F1',label:'Itemul 1 · 10 puncte (completări)',take:5,points:2,types:['single']},
  {id:'F2',label:'Itemul 2 · 10 puncte (unități de măsură)',take:1,points:10,types:['match']},
  {id:'F3',label:'Itemul 3 · 10 puncte (adevărat / fals)',take:5,points:2,types:['single']},
  {id:'F4',label:'Itemul 4 · 4 puncte (fizică cuantică)',take:1,types:['open']},
  {id:'F5',label:'Itemul 5 · 6 puncte (cinematică)',take:1,types:['open']},
  {id:'F6',label:'Itemul 6 · 5 puncte (impuls)',take:1,types:['open']},
  {id:'F7',label:'Itemul 7 · 7 puncte (proces izobar)',take:1,types:['open']},
  {id:'F8',label:'Itemul 8 · 9 puncte (legea lui Ohm)',take:1,types:['open']},
  {id:'F9',label:'Itemul 9 · 9 puncte (dinamică)',take:1,types:['open']},
  {id:'F10',label:'Itemul 10 · 11 puncte (condensatoare)',take:1,types:['open']},
  {id:'F11',label:'Itemul 11 · 11 puncte (termodinamică)',take:1,types:['open']},
  {id:'F12',label:'Itemul 12 · 8 puncte (rețea de difracție)',take:1,types:['open']}
 ]},
 chapters,items
};
