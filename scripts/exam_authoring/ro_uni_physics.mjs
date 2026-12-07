// Admitere licență · Fizică (UPB — proba P2, la alegere în locul Informatică; domeniul CTI).
// Bancă ORIGINALĂ de antrenament (32 de itemi tip grilă, 24 în modelul de lucru).
// Structura verificată 2026: P2 examen scris (grilă), programa analitică este anexată regulamentului
// de admitere; facultatea publică subiectele din anii precedenți (variantele „Fizică F”), cu teme din
// mecanică, termodinamică, electricitate și optică. Itemii sunt originali, cu valori proprii;
// nu sunt subiecte oficiale și nu certifică sesiunea 2027. Se folosește g = 10 m/s² unde este cazul.
import {bankKit,lesson} from './_kit.mjs';
const {items,S,M,N,O,MA,OR}=bankKit('ro-uni-fiz-');
const P=(part,o={})=>({part,difficulty:2,...o});

// ── Mecanică ──
S('m1','mechanics','Un parcurge 100 m în 20 s. Care este viteza medie?',['5 m/s','20 m/s','2 m/s','10 m/s'],0,'v = s/t = 100/20 = 5 m/s.',P('G',{points:1,difficulty:1}));
S('m2','mechanics','Un corp cade liber (viteza inițială zero) de la înălțimea de 20 m (g = 10 m/s²). Cât durează căderea?',['2 s','1 s','4 s','20 s'],0,'h = g·t²/2 → 20 = 5·t² → t² = 4 → t = 2 s.',P('G',{points:1,difficulty:1}));
S('m3','mechanics','Ce forță imprimă o accelerație de 3 m/s² unui corp de masă 2 kg?',['6 N','5 N','1,5 N','9 N'],0,'F = m·a = 2 · 3 = 6 N.',P('G',{points:1,difficulty:1}));
S('m4','mechanics','Care este energia cinetică a unui corp de masă 2 kg care se mișcă cu 3 m/s?',['9 J','6 J','18 J','12 J'],0,'E_c = m·v²/2 = 2 · 9/2 = 9 J.',P('G',{points:1,difficulty:1}));
S('m5','mechanics','Care este mărimea impulsului unui corp de masă 3 kg care se mișcă cu 4 m/s?',['12 kg·m/s','7 kg·m/s','1,33 kg·m/s','24 kg·m/s'],0,'p = m·v = 3 · 4 = 12 kg·m/s.',P('G',{points:1,difficulty:1}));
S('m6','mechanics','Ce lucru mecanic efectuează o forță constantă de 10 N care deplasează un corp pe 5 m în direcția forței?',['50 J','15 J','2 J','100 J'],0,'L = F·s = 10 · 5 = 50 J.',P('G',{points:1,difficulty:1}));
S('m7','mechanics','Un corp cade liber (g = 10 m/s²). Ce viteză are după 2 s?',['20 m/s','10 m/s','2 m/s','5 m/s'],0,'v = g·t = 10 · 2 = 20 m/s.',P('G',{points:1,difficulty:1}));
S('m8','mechanics','Care este greutatea unui corp de masă 5 kg (g = 10 m/s²)?',['50 N','5 N','10 N','0,5 N'],0,'G = m·g = 5 · 10 = 50 N.',P('G',{points:1,difficulty:1}));

// ── Termodinamică ──
S('t1','thermodynamics','Câtă căldură este necesară pentru a încălzi 2 kg de apă (c = 4200 J/kg·K) cu 10 K?',['84 000 J','42 000 J','8 400 J','21 000 J'],0,'Q = m·c·ΔT = 2 · 4200 · 10 = 84 000 J.',P('G',{points:1,difficulty:1}));
S('t2','thermodynamics','Ce temperatură în kelvini corespunde temperaturii de 27 °C?',['300 K','273 K','27 K','246 K'],0,'T = 27 + 273 = 300 K.',P('G',{points:1,difficulty:1}));
S('t3','thermodynamics','O forță de 200 N acționează uniform pe o suprafață de 4 m². Ce presiune se exercită?',['50 Pa','800 Pa','25 Pa','400 Pa'],0,'P = F/A = 200/4 = 50 Pa.',P('G',{points:1,difficulty:1}));
S('t4','thermodynamics','Care este masa unui corp cu volumul de 250 cm³ și densitatea de 2 g/cm³?',['500 g','125 g','250 g','2 g'],0,'m = ρ·V = 2 · 250 = 500 g.',P('G',{points:1,difficulty:1}));
S('t5','thermodynamics','Un gaz perfect suferă o transformare izotermă în timp ce volumul i se dublează. Ce se întâmplă cu presiunea?',['Se înjumătățește','Se dublează','Rămâne constantă','Crește de 4 ori'],0,'Legea Boyle–Mariotte: P·V = constant la temperatură constantă; dacă V se dublează, P se înjumătățește.',P('G',{points:1,difficulty:1}));
S('t6','thermodynamics','Câtă căldură se consumă pentru topirea a 3 kg de gheață (căldura latentă de topire L = 330 kJ/kg)?',['990 kJ','330 kJ','110 kJ','1 000 kJ'],0,'Q = m·L = 3 · 330 = 990 kJ.',P('G',{points:1,difficulty:1}));
S('t7','thermodynamics','Ce temperatură în grade Celsius corespunde temperaturii absolute de 0 K?',['−273 °C','0 °C','−100 °C','273 °C'],0,'0 K ≈ −273,15 °C — zero absolut.',P('G',{points:1,difficulty:1}));
S('t8','thermodynamics','Câtă căldură primește o masă de apă de 0,5 kg (c = 4200 J/kg·K) care se încălzește cu 4 K?',['8 400 J','2 100 J','4 200 J','16 800 J'],0,'Q = m·c·ΔT = 0,5 · 4200 · 4 = 8 400 J.',P('G',{points:1,difficulty:1}));

// ── Electricitate ──
S('e1','electricity','Ce tensiune apare la capetele unei rezistențe de 5 Ω străbătută de un curent de 2 A?',['10 V','2,5 V','7 V','20 V'],0,'Legea lui Ohm: U = R·I = 5 · 2 = 10 V.',P('G',{points:1,difficulty:1}));
S('e2','electricity','Ce curent străbate o rezistență de 4 Ω legată la o tensiune de 12 V?',['3 A','48 A','0,33 A','8 A'],0,'I = U/R = 12/4 = 3 A.',P('G',{points:1,difficulty:1}));
S('e3','electricity','Care este puterea electrică a unui receptor la care U = 12 V și I = 2 A?',['24 W','10 W','6 W','48 W'],0,'P = U·I = 12 · 2 = 24 W.',P('G',{points:1,difficulty:1}));
S('e4','electricity','Care este rezistența echivalentă a două rezistențe de 3 Ω și 7 Ω legate în serie?',['10 Ω','2,1 Ω','21 Ω','4 Ω'],0,'În serie se adună: R = 3 + 7 = 10 Ω.',P('G',{points:1,difficulty:1}));
S('e5','electricity','Care este rezistența echivalentă a două rezistențe de 6 Ω și 3 Ω legate în paralel?',['2 Ω','9 Ω','18 Ω','4,5 Ω'],0,'În paralel: R = (6 · 3)/(6 + 3) = 18/9 = 2 Ω.',P('G',{points:1,difficulty:1}));
S('e6','electricity','Un receptor de 3 Ω este legat la 6 V. Ce curent îl străbate?',['2 A','0,5 A','18 A','9 A'],0,'I = U/R = 6/3 = 2 A.',P('G',{points:1,difficulty:1}));
S('e7','electricity','Ce sarcină electrică trece printr-un conductor în 10 s la un curent constant de 2 A?',['20 C','0,2 C','12 C','5 C'],0,'Q = I·t = 2 · 10 = 20 C.',P('G',{points:1,difficulty:1}));
S('e8','electricity','Care este puterea disipată pe o rezistență de 4 Ω străbătută de un curent de 3 A?',['36 W','12 W','72 W','16 W'],0,'P = I²·R = 9 · 4 = 36 W.',P('G',{points:1,difficulty:1}));

// ── Optică ──
S('o1','optics','Un fascicul de lumină cade pe o oglindă plană cu unghiul de incidență de 35°. Care este unghiul de reflexie?',['35°','55°','70°','17,5°'],0,'Legea reflexiei: unghiul de incidență este egal cu unghiul de reflexie.',P('G',{points:1,difficulty:1}));
S('o2','optics','Ce se întâmplă cu viteza luminii atunci când trece din aer în apă?',['Scade','Crește','Rămâne aceeași','Devine zero'],0,'În mediile optice mai dense (apa) viteza luminii este mai mică decât în aer.',P('G',{points:1,difficulty:1}));
S('o3','optics','Care este puterea unei lentile cu distanța focală de 0,5 m?',['2 dioptrii','0,5 dioptrii','5 dioptrii','50 dioptrii'],0,'P = 1/f (f în metri) = 1/0,5 = 2 dioptrii.',P('G',{points:1,difficulty:1}));
S('o4','optics','Ce fel de imagine formează o oglindă plană a unui obiect real?',['Virtuală, dreaptă, de aceeași mărime','Reală, răsturnată, mărită','Virtuală, răsturnată','Reală, dreaptă'],0,'Oglinda plană dă o imagine virtuală, dreaptă și egală cu obiectul.',P('G',{points:1,difficulty:1}));
S('o5','optics','Care dintre culorile spectrului vizibil are cea mai mare frecvență?',['Albastru','Roșu','Galben','Portocaliu'],0,'Frecvența crește de la roșu spre violet; dintre variante, albastrul are frecvența cea mai mare.',P('G',{points:1,difficulty:1}));
S('o6','optics','Care este viteza luminii în vid, aproximativ?',['3 · 10⁸ m/s','3 · 10⁶ m/s','3 · 10⁵ m/s','3 · 10¹⁰ m/s'],0,'c ≈ 299 792 458 m/s ≈ 3 · 10⁸ m/s.',P('G',{points:1,difficulty:1}));
S('o7','optics','Lumina trece din apă spre aer. Când se produce reflexia totală?',['Când unghiul de incidență depășește unghiul limită','Doar la incidență normală','Niciodată la apă–aer','Când lumina vine din aer în apă'],0,'Reflexia totală apare la trecerea dintr-un mediu mai dens într-unul mai puțin dens, pentru unghiuri peste unghiul limită.',P('G',{points:1,difficulty:1}));
S('o8','optics','Care este puterea unei lentile cu distanța focală de 0,2 m?',['5 dioptrii','2 dioptrii','0,2 dioptrii','20 dioptrii'],0,'P = 1/f = 1/0,2 = 5 dioptrii.',P('G',{points:1,difficulty:1}));

export default {
 schema:'mypocket-exam-bank/v1',country:'RO',exam:'university',subject:'physics',language:'ro',
 title:'Fizică — Admitere (proba P2 UPB, model Fizică F 2026)',status:'review-pending',
 source:'https://acs.pub.ro/admitere/licenta/',
 official:[{type:'test',url:'http://www.physics.pub.ro/Admitere/subiecte.html'},{type:'methodology',url:'https://admitere.pub.ro/docs/Regulament_admitere_licenta_2026.pdf'}],
 notice:'Itemi ORIGINALI de antrenament după tiparele subiectelor publicate de UPB (variantele „Fizică F” din anii precedenți: mecanică, termodinamică, electricitate, optică). La admiterea 2026 proba P2 este Fizică SAU Informatică, la alegere, iar programa analitică este anexată regulamentului de admitere. Aici: model redus de 24 de itemi dintr-un bazin de 32; se folosește g = 10 m/s². Subiectele oficiale rămân reperul; verifică pagina facultății pentru sesiunea curentă.',
 simulation:{minutes:40,office:0,total:24,formulaSheet:true,
  gradeScale:[[0,1],[2,2],[5,3],[8,4],[11,5],[14,6],[17,7],[20,8],[22,9],[23,10]],
  parts:[{id:'G',label:'Grilă de antrenament — 24 de itemi',take:24}]},
 chapters:[
  {id:'mechanics',title:'Mecanică',lesson:lesson('Mecanica de admitere pornește de la mișcarea rectilinie uniformă (v = s/t), căderea liberă (v = g·t, h = g·t²/2) și legile lui Newton (F = m·a). Energia cinetică este m·v²/2, impulsul m·v, iar lucrul mecanic al unei forțe constante F·s. Desenează mereu schema forțelor înainte de calcul.',['v = s/t; a = Δv/Δt.','Cădere liberă: v = g·t, h = g·t²/2 (v₀ = 0).','F = m·a; G = m·g; p = m·v.','E_c = m·v²/2; L = F·s pentru forță constantă.'],[],'Exemplu: 100 m în 20 s → v = 5 m/s.')},
  {id:'thermodynamics',title:'Termodinamică',lesson:lesson('Calculul căldurii folosește Q = m·c·ΔT pentru încălzire și Q = m·L pentru schimbări de fază. Presiunea este forța pe unitatea de suprafață (P = F/A), iar gazele perfecte respectă P·V = constant la transformări izoterme. Temperaturile se convertesc: T[K] = t[°C] + 273.',['Q = m·c·ΔT; Q = m·L pentru topire/evaporare.','T[K] = t[°C] + 273; zero absolut = 0 K ≈ −273 °C.','P = F/A; ρ = m/V.','Izoterm: P·V = constant (legea Boyle–Mariotte).'],[],'Exemplu: 2 kg apă, ΔT = 10 K → Q = 2·4200·10 = 84 000 J.')},
  {id:'electricity',title:'Electricitate',lesson:lesson('Legea lui Ohm (U = R·I) stă la baza tuturor problemelor de circuit. Rezistențele în serie se adună, cele în paralel se adună invers: 1/R = 1/R₁ + 1/R₂. Puterea electrică se scrie P = U·I = I²·R = U²/R, iar sarcina Q = I·t.',['U = R·I; I = U/R; R = U/I.','Serie: R = R₁ + R₂; paralel: R = R₁R₂/(R₁+R₂).','P = U·I = I²·R = U²/R.','Q = I·t (sarcina în coulombi).'],[],'Exemplu: 6 Ω și 3 Ω în paralel → R = 18/9 = 2 Ω.')},
  {id:'optics',title:'Optică',lesson:lesson('Reflexia respectă egalitatea unghiurilor de incidență și reflexie. La refracție, lumina încetinește în mediile mai dense, iar reflexia totală apare la trecerea din mediu dens într-unul rar, peste unghiul limită. Puterea unei lentile este 1/f (f în metri), în dioptrii.',['Unghi de incidență = unghi de reflexie.','Viteza luminii scade în medii optice dense.','P = 1/f, cu f în metri (dioptrii).','Oglinda plană: imagine virtuală, dreaptă, egală.'],[],'Exemplu: f = 0,5 m → P = 1/0,5 = 2 dioptrii.')},
  {id:'revision',title:'Recapitulare',lesson:lesson('Grila de fizică se rezolvă prin identificarea legii potrivite, înlocuirea în unități SI și calculul numeric. Timpul oficial de concurs este stabilit de regulament (proba P2 în cadrul concursului UPB); acest model de 24 de itemi se rezolvă în circa 40 de minute. Rezolvă mai întâi itemii de formule directe, apoi pe cei cu scheme.',['Convertește totul în unități SI înainte de calcul.','Desenează schema (forțe, circuit) pentru fiecare problemă.','Verifică ordinul de mărime al rezultatului.','Ține cont de datele din enunț (g = 10 m/s² aici).'],[],'Modelul de lucru din această bancă: 24 de itemi în 40 de minute.')}]
 ,items
};
