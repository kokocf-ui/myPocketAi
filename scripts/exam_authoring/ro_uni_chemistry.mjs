// Admitere licență · Chimie organică (probele UMF Cluj, Iași și Carol Davila) — probă scrisă tip grilă.
// Bancă ORIGINALĂ de antrenament (40 de itemi, 24 în modelul de lucru).
// Structuri verificate 2026: UMF Cluj — teză unică de 2h cu biologie ȘI chimie organică obligatorii
// (grilă A–E, corectare computerizată); UMF Iași — chimie organică (din manualul de clasa a X-a) ca
// probă la alegere între chimie organică și fizică, 120 de itemi în 120 de minute, 5 variante A–E;
// UMF Carol Davila — probă scrisă 26.07.2026 (comunicat oficial umfcd.ro). Itemii sunt originali pe
// programa de bacalaureat (hidrocarburi, compuși cu oxigen și azot, polimeri); nu sunt subiecte
// oficiale și nu certifică sesiunea 2027.
import {bankKit,lesson} from './_kit.mjs';
const {items,S,M,N,O,MA,OR}=bankKit('ro-uni-chim-');
const P=(part,o={})=>({part,difficulty:2,...o});

// ── Hidrocarburi ──
S('h1','hydrocarbons','Care este formula generală a alcanilor?',['CnH2n+2','CnH2n','CnH2n-2','CnHn'],0,'Alcanii sunt hidrocarburi saturate, cu catene deschise și numai legături simple: CnH2n+2.',P('G',{points:1,difficulty:1}));
S('h2','hydrocarbons','Etena (C2H4) conține în moleculă:',['O legătură dublă C=C','Două legături triple','Numai legături simple','Un inel benzenic'],0,'Etena este cea mai simplă alchenă: H2C=CH2, cu o legătură dublă carbon-carbon.',P('G',{points:1,difficulty:1}));
S('h3','hydrocarbons','Câți izomeri de catenă are butanul (C4H10)?',['2','1','3','4'],0,'Butanul are catena normală (n-butan) și catena ramificată (izobutanul): doi izomeri de structură.',P('G',{points:1,difficulty:1}));
S('h4','hydrocarbons','Hidrocarbura aromatică de bază, cu formula C6H6, este:',['Benzenul','Ciclohexanul','Naftalina','Antracenul'],0,'Benzenul are un inel aromatic cu 6 atomi de carbon și 6 de hidrogen; ciclohexanul (C6H12) nu este aromatic.',P('G',{points:1,difficulty:1}));
S('h5','hydrocarbons','Cum se numește hidrocarbura CH2=CH-CH3?',['Propena','Propanul','Propina','Butena'],0,'Trei atomi de carbon și o legătură dublă → propenă (C3H6).',P('G',{points:1,difficulty:1}));
S('h6','hydrocarbons','Produsul reacției de adiție a hidrogenului la etenă (H2, catalizator Ni) este:',['Etanul','Etena','Etanolul','Acidul acetic'],0,'Adiția H2 la legătura dublă saturează molecula: C2H4 + H2 → C2H6 (etan).',P('G',{points:1,difficulty:1}));
S('h7','hydrocarbons','La arderea completă a metanului se obțin:',['Dioxid de carbon și apă','Monoxid de carbon și hidrogen','Alcool și oxigen','Benzen și apă'],0,'Orice hidrocarbură arde complet în oxigen, producând CO2 și H2O.',P('G',{points:1,difficulty:1}));
S('h8','hydrocarbons','Ce tip de hidrocarburi decolorează rapid apa de brom?',['Alchenele și alchinele','Alcanii','Hidrocarburile aromatice','Alcanii ciclici saturați'],0,'Legăturile duble și triple reacționează prin adiție cu Br2, decolorând soluția roșie-maronie.',P('G',{points:1,difficulty:1}));

// ── Compuși cu oxigen ──
S('o1','oxygen-compounds','Care este grupa funcțională a alcoolilor?',['-OH','-CHO','-COOH','-NH2'],0,'Alcoolii conțin grupa hidroxil (-OH) legată de o catenă carbonică; -CHO este a aldehidelor, -COOH a acizilor.',P('G',{points:1,difficulty:1}));
S('o2','oxygen-compounds','Care este grupa funcțională a aldehidelor?',['-CHO','-OH','-COOH','-O-'],0,'Aldehidele au grupa carbonil (-C=O) la capătul catenei, notată -CHO.',P('G',{points:1,difficulty:1}));
S('o3','oxygen-compounds','Care este grupa funcțională a acizilor carboxilici?',['-COOH','-CHO','-OH','-NH2'],0,'Acizii carboxilici conțin grupa carboxil (-COOH), care le dă caracterul acid.',P('G',{points:1,difficulty:1}));
S('o4','oxygen-compounds','Ce produse rezultă din esterificarea acidului acetic cu etanol?',['Ester (acetat de etil) și apă','Alcool și oxigen','Doi acizi','Aldehidă și hidrogen'],0,'Acid + alcool ⇌ ester + apă (reacție de esterificare, catalizator acid sulfuric).',P('G',{points:1,difficulty:1}));
S('o5','oxygen-compounds','Eterii se caracterizează prin prezența în catenă a:',['Punții -O- între două catene carbonice','Grupei -OH','Grupei -COOH','Grupei -NH2'],0,'Eterii au formula generală R–O–R′ (ex.: eterul etilic CH3CH2–O–CH2CH3).',P('G',{points:1,difficulty:1}));
S('o6','oxygen-compounds','Cum se numește compusul CH3-CH2-OH?',['Etanol','Etanal','Acid acetic','Eter etilic'],0,'Două atomi de carbon și grupa -OH → etanol (alcool etilic).',P('G',{points:1,difficulty:1}));
S('o7','oxygen-compounds','Ce se obține prin hidratarea etenei (H2O, catalizator acid)?',['Etanol','Etan','Acid acetic','Eter etilic'],0,'Adiția apei la legătura dublă a etenei dă etanol: C2H4 + H2O → C2H5OH.',P('G',{points:1,difficulty:1}));
S('o8','oxygen-compounds','De ce are etanolul punct de fierbere mult mai mare decât etanul?',['Formează legături de hidrogen între molecule','Are molecula mai grea','Este mai puțin polar','Are catena mai ramificată'],0,'Grupa -OH permite legături de hidrogen între moleculele de alcool, crescând energia necesară evaporării.',P('G',{points:1,difficulty:1}));

// ── Compuși cu azot: amine, aminoacizi, proteine ──
S('n1','nitrogen-compounds','Care este grupa funcțională caracteristică aminelor?',['-NH2','-COOH','-OH','-CHO'],0,'Aminele conțin grupa amino (-NH2) legată de o catenă carbonică (ex.: metilamina CH3NH2).',P('G',{points:1,difficulty:1}));
S('n2','nitrogen-compounds','Aminoacizii se leagă între ei în proteine prin:',['Legături peptidice','Legături ionic','Punți de hidrogen covalente','Legături glicozidice'],0,'Grupa -COOH a unui aminoacid reacționează cu grupa -NH2 a altuia, formând legătura peptidică (-CO-NH-).',P('G',{points:1,difficulty:1}));
S('n3','nitrogen-compounds','O polipeptidă cu 3 legături peptidice conține:',['4 aminoacizi','3 aminoacizi','2 aminoacizi','5 aminoacizi'],0,'n aminoacizi într-o catenă sunt legați prin n−1 legături peptidice; 3 legături → 4 aminoacizi.',P('G',{points:1,difficulty:1}));
S('n4','nitrogen-compounds','Hidroliza completă a proteinelor produce:',['Aminoacizi','Glucoză','Alcooli','Amine simple'],0,'Proteinele sunt polimeri de aminoacizi: hidroliza rupe legăturile peptidice și eliberează aminoacizii.',P('G',{points:1,difficulty:1}));
S('n5','nitrogen-compounds','Care bază azotată se găsește în ADN, dar nu în ARN?',['Timina','Adenina','Guanina','Citozina'],0,'În ARN, timina este înlocuită de uracil; celelalte trei baze (A, G, C) sunt comune.',P('G',{points:1,difficulty:1}));
S('n6','nitrogen-compounds','Care este formula de structură a celei mai simple cetonă (propanona)?',['CH3-CO-CH3','CH3-CH2-CHO','CH3-COOH','CH3-CH2-OH'],0,'Cetonele au grupa carbonil >C=O în interiorul catenei; propanona este CH3-CO-CH3.',P('G',{points:1,difficulty:1}));
S('n7','nitrogen-compounds','Ce tip de compus este gelatina din oase, folosită în alimentație?',['Proteină','Glucidă simplă','Hidrocarbură','Alcool'],0,'Gelatina este o proteină (colagen hidrolizat) formată din aminoacizi.',P('G',{points:1,difficulty:1}));
S('n8','nitrogen-compounds','Aminoacidul alanina are în moleculă atât grupa -NH2, cât și grupa -COOH. Acest fapt îi conferă:',['Caracter amfoter (acid și de bază)','Solubilitate în hidrocarburi','Volatilitate mare','Lipsa reactivității'],0,'Prezența simultană a unei grupe acide și a uneia de bază face aminoacizii amfoteri: reacționează cu acizi și cu baze.',P('G',{points:1,difficulty:1}));

// ── Polimeri, glucide, identificare ──
S('p1','polymers-analysis','Celuloza este un polimer natural al:',['Glucozei','Fructozei','Etanolului','Glicerinei'],0,'Celuloza este un polizaharid format din unități de glucoză legate β-1,4.',P('G',{points:1,difficulty:1}));
S('p2','polymers-analysis','Polietilena este un polimer obținut din monomerul:',['Etenă (C2H4)','Ethan','Benzen','Clorură de vinil'],0,'Prin polimerizarea etenei se leagă unitățile -CH2-CH2- în catena polietilenei.',P('G',{points:1,difficulty:1}));
S('p3','polymers-analysis','Monomerul din care se obține policlorura de vinil (PVC) este:',['Clorura de vinil (cloroetena)','Etena','Propena','Stirenul'],0,'PVC = polimerul cloroetenei CH2=CHCl.',P('G',{points:1,difficulty:1}));
S('p4','polymers-analysis','Care este cea mai simplă alchenă?',['Etena (C2H4)','Metanul (CH4)','Etilena (C2H2)','Propina (C3H4)'],0,'Etena (etilena) are doi atomi de carbon și o legătură dublă — prima din seria alchenelor.',P('G',{points:1,difficulty:1}));
S('p5','polymers-analysis','Reacția dintre acid acetic și alcool etilic, cu acid sulfuric concentrat, se numește:',['Esterificare','Saponificare','Fermentație','Polimerizare'],0,'Esterificarea este reacția acid + alcool → ester + apă, catalizată de acid sulfuric.',P('G',{points:1,difficulty:1}));
S('p6','polymers-analysis','Cu ce reactant se identifică amidonul?',['Iod (soluție albastru-violacee)','Apă de brom','Oxid de cupru','Fenolftaleină'],0,'Amidonul colorează soluția de iod în albastru-violaceu — testul clasic de identificare.',P('G',{points:1,difficulty:1}));
S('p7','polymers-analysis','Glucidele mai sunt denumite și:',['Hidrați de carbon','Grăsimi','Proteine simple','Alcooli polihidroxilici simpli'],0,'Formula generală Cn(H2O)m a dus la numele de „hidrați de carbon” — carbohidrați.',P('G',{points:1,difficulty:1}));
S('p8','polymers-analysis','Care dintre următoarele formule de structură este o aldehidă?',['CH3-CHO','CH3-OH','CH3-COOH','CH3-CH3'],0,'CH3-CHO (etanalul) conține grupa -CHO; CH3-OH este alcool, CH3-COOH este acid, CH3-CH3 este hidrocarbură.',P('G',{points:1,difficulty:1}));

// ── Recapitulare ──
S('r1','revision','Fermentația alcoolică a glucozei produce:',['Etanol și dioxid de carbon','Acid acetic și apă','Metan și oxigen','Glucoză și apă'],0,'C6H12O6 → 2 C2H5OH + 2 CO2 (enzime, absența aerului).',P('G',{points:1,difficulty:2}));
S('r2','revision','Ce test simplu deosebește o alchenă de un alcan?',['Apa de brom se decolorează la alchenă','Ambele decolorează iodul','Alcanul colorează apa de brom','Alkena arde fără flacără'],0,'Adiția Br2 la legătura dublă decolorează apa de brom; alcanii nu reacționează în aceste condiții.',P('G',{points:1,difficulty:2}));
S('r3','revision','Care compus este un acid carboxilic?',['CH3COOH','CH3CH2OH','CH3CHO','CH3OCH3'],0,'Grupa -COOH marchează acidul carboxilic (acid acetic); celelalte sunt alcool, aldehidă și eter.',P('G',{points:1,difficulty:1}));
S('r4','revision','Oxidarea etanolului produce, în primă etapă:',['Etanal (acetaldehidă)','Etan','Eter etilic','Benzen'],0,'Oxidarea alcoolilor primari dă întâi aldehide, apoi acizi: etanol → etanal → acid acetic.',P('G',{points:1,difficulty:2}));
S('r5','revision','Proteinele se deosebesc de glucide prin conținutul de:',['Azot','Carbon','Oxigen','Hidrogen'],0,'Aminoacizii conțin grupa -NH2; glucidele au numai C, H, O.',P('G',{points:1,difficulty:2}));
S('r6','revision','Care polimer este natural și se găsește în pereții celulelor vegetale?',['Celuloza','Polietilena','PVC-ul','Buna'],0,'Celuloza este polizaharidul structural al plantelor; celelalte sunt polimeri de sinteză.',P('G',{points:1,difficulty:1}));
S('r7','revision','În seria omologă a alcoolilor, formula generală este:',['CnH2n+1OH','CnH2n+2','CnH2n','CnH2n-2'],0,'Alcoolii monohidroxilați derivați de alcani: CnH2n+1OH (ex.: metanol CH3OH).',P('G',{points:1,difficulty:2}));
S('r8','revision','Care este produsul principal al fotosintezei, folosit ca „energie stocată” în plante?',['Glucoza','Dioxidul de carbon','Apa','Oxigenul'],0,'Fotosinteza fixează CO₂ în glucoză și eliberează oxigen; glucoza este substanța organică stocată.',P('G',{points:1,difficulty:1}));

// ── Extindere bazin (2 modele fixe): itemi noi ──
S('x1','hydrocarbons','Care este formula moleculară a propinei?',['C3H4','C3H6','C3H8','C2H4'],0,'Propina are trei atomi de carbon și o legătură triplă: C3H4 (CnH2n−2 pentru alchine).',P('G',{points:1,difficulty:1}));
S('x2','hydrocarbons','Ciclohexanul (C6H12) este:',['Un alcan ciclic satura','O alchenă','O hidrocarbură aromatică','O alchină'],0,'Ciclohexanul are un inel și numai legături simple — este satura (CnH2n pentru cicloalcani).',P('G',{points:1,difficulty:2}));
S('x3','oxygen-compounds','Produsul complet oxidat al etanolului este:',['Acidul acetic','Etanalul','Eterul etilic','Etanul'],0,'Oxidarea etanolului: etanol → etanal → acid acetic.',P('G',{points:1,difficulty:2}));
S('x4','oxygen-compounds','Care dintre următoarele are cel mai mare punct de fierbere: metanolul (CH3OH), etanul (C2H6) sau dimetil-eterul (CH3OCH3)?',['Metanolul','Etanul','Dimetil-eterul','Toate la fel'],0,'Metanolul formează legături de hidrogen între molecule; etanul și eterul nu.',P('G',{points:1,difficulty:2}));
S('x5','nitrogen-compounds','Hidroliza completă a unei dipeptide produce:',['Doi aminoacizi','Un aminoacid și un alcool','Două acizi','O proteină'],0,'Dipeptida conține o legătură peptidică; hidroliza o rupe și eliberează cei doi aminoacizi.',P('G',{points:1,difficulty:1}));
S('x6','nitrogen-compounds','Care dintre următoarele conține azot în moleculă: glucoza (C6H12O6), alanina (C3H7NO2) sau etanolul (C2H5OH)?',['Alanina','Glucoza','Etanolul','Niciuna'],0,'Alanina este un aminoacid și conține grupa -NH2; glucoza și etanolul au numai C, H, O.',P('G',{points:1,difficulty:1}));
S('x7','polymers-analysis','Monomerul cauciucului natural este:',['Izoprenul (2-metilbutadiena)','Etena','Clorura de vinil','Stirenul'],0,'Cauciucul natural este polimerul izoprenului (2-metil-1,3-butadiena).',P('G',{points:1,difficulty:2}));
S('x8','polymers-analysis','Care polimer se obține prin polimerizarea stirenului?',['Polistirenul','Polietilena','PVC-ul','Buna'],0,'Stirenul (vinilbenzenul) polimerizează în polistiren.',P('G',{points:1,difficulty:1}));

// ── Două modele fixe de lucru (24 + 24, disjuncte, din bazinul de 48) ──
const groups=['hydrocarbons','oxygen-compounds','nitrogen-compounds','polymers-analysis','revision'].map(id=>items.filter(x=>x.chapter===id).map(x=>x.id));
const model1Ids=[],model2Ids=[];
groups.forEach(ids=>{const mid=Math.ceil(ids.length/2);model1Ids.push(...ids.slice(0,mid));model2Ids.push(...ids.slice(mid));});
const grade=[[0,1],[2,2],[5,3],[8,4],[11,5],[14,6],[17,7],[20,8],[22,9],[23,10]];

export default {
 schema:'mypocket-exam-bank/v1',country:'RO',exam:'university',subject:'chemistry',language:'ro',
 title:'Chimie organică — Admitere (grilă: model UMF Cluj, Iași și Carol Davila)',status:'review-pending',
 source:'https://umfcd.ro/general/comunicat-de-presa-admitere-umf-carol-davila2026-record-absolut-6-916-de-candidati-inscrisi/',
 official:[{type:'methodology',url:'https://umfcluj.ro/'},{type:'methodology',url:'https://admitere.umfiasi.ro/'}],
 notice:'Itemi ORIGINALI de antrenament după tiparele probelor UMF 2026: UMF Cluj — teză unică de 2 ore cu biologie și chimie organică obligatorii (grilă A–E, corectare computerizată); UMF Iași — chimie organică din manualul de clasa a X-a, la alegere între chimie organică și fizică, 120 de itemi în 120 de minute; UMF Carol Davila — probă scrisă 26.07.2026 (comunicat oficial). Aici: două modele fixe de lucru, câte 24 de itemi fiecare, dintr-un bazin de 48, pe programa de bacalaureat. Nu sunt subiecte oficiale; verifică metodologiile pentru sesiunea curentă.',
 simulation:{minutes:40,office:0,total:24,marks:24,formulaSheet:false,
  gradeScale:grade,
  parts:[{id:'G',label:'Modelul 1 — grilă, 24 de itemi',take:24,itemIds:model1Ids}],
  papers:[
   {id:'model-1',label:'Modelul 1 — grilă, 24 de itemi',minutes:40,office:0,marks:24,total:24,gradeScale:grade,parts:[{id:'G',label:'Grilă — 24 de itemi',take:24,itemIds:model1Ids}]},
   {id:'model-2',label:'Modelul 2 — grilă, 24 de itemi',minutes:40,office:0,marks:24,total:24,gradeScale:grade,parts:[{id:'G',label:'Grilă — 24 de itemi',take:24,itemIds:model2Ids}]}
  ]},
 chapters:[
  {id:'hydrocarbons',title:'Hidrocarburi: alcani, alchene, alchine, aromatice',lesson:lesson('Hidrocarburile se clasifică după tipul legăturilor: alcani (numai simple, CnH2n+2), alchene (o dublă, CnH2n), alchine (o triplă, CnH2n−2) și aromatice (inel benzenic). Legăturile multiple reacționează prin adiție (apa de brom se decolorează), pe când alcanii reacționează prin substituție. Izomerii de structură au aceeași formulă moleculară, dar catene diferite.',['Alcani: CnH2n+2, numai legături simple.','Alchenele și alchinele decolorează apa de brom.','Butanul (C4H10) are 2 izomeri de catenă.','Benzenul (C6H6) este hidrocarbura aromatică de bază.'],[],'Exemplu: C2H4 + H2 → C2H6 (adiție de hidrogen la etenă).')},
  {id:'oxygen-compounds',title:'Compuși cu oxigen: alcooli, aldehide, acizi, esteri, eteri',lesson:lesson('Grupa funcțională decide clasa și reacțiile: -OH la alcooli, -CHO la aldehide, -COOH la acizi, puntea -O- la eteri. Alcoolii formează legături de hidrogen (puncte de fierbere mari); oxidarea alcoolilor primari dă întâi aldehide, apoi acizi. Esterificarea (acid + alcool) produce esteri parfumați și apă.',['-OH = alcool; -CHO = aldehidă; -COOH = acid carboxilic.','Oxidare: alcool → aldehidă → acid.','Esterificare: acid + alcool ⇌ ester + apă.','Eterii au puntea -O- între două catene.'],[],'Exemplu: CH3COOH + C2H5OH → CH3COOC2H5 + H2O.')},
  {id:'nitrogen-compounds',title:'Compuși cu azot: amine, aminoacizi, proteine',lesson:lesson('Aminoacizii au simultan grupa -NH2 și -COOH, fiind amfoteri; legați prin legături peptidice formează proteine. O catenă de n aminoacizi are n−1 legături peptidice; hidroliza completă reface aminoacizii. Bazele azotate din nucleotide sunt comune ADN-ului și ARN-ului, cu excepția timinei (înlocuită de uracil în ARN).',['-NH2 = grupă amino (amine, aminoacizi).','Legătura peptidică: -CO-NH- între aminoacizi.','n aminoacizi → n−1 legături peptidice.','Timina apare în ADN; uracilul — în ARN.'],[],'Exemplu: glicină + alanină → dipeptidă + apă.')},
  {id:'polymers-analysis',title:'Polimeri, glucide și identificarea compușilor',lesson:lesson('Polimerii se formează din monomeri: etena → polietilena, clorura de vinil → PVC; polimerii naturali importanți sunt celuloza și proteinele. Testele de identificare sunt rapide: apa de brom recunoaște legăturile multiple, iodul recunoaște amidonul. Glucidele (hidrați de carbon) sunt energie stocată: glucoza se obține prin fotosinteză și se fermentează în etanol.',['Etena → polietilena; clorura de vinil → PVC.','Iodul colorează amidonul în albastru-violaceu.','Glucide = hidrați de carbon (C, H, O).','Fermentația alcoolică: glucoză → etanol + CO2.'],[],'Exemplu: n CH2=CH2 → [-CH2-CH2-]n (polietilenă).')},
  {id:'revision',title:'Recapitulare',lesson:lesson('La grila de chimie organică, identifică mai întâi grupa funcțională din formulă, apoi aplică reacția tipică a clasei respective. Itemii de sinteză verifică: formula generală a alchenelor, testele de identificare, hidroliza proteinelor și polimerizarea. Lucrează modelul de 24 de itemi în 40 de minute și verifică fiecare formulă de structură pas cu pas.',['Citește grupa funcțională înainte de orice reacție.','Adiția = la legături multiple; substituția = la alcani.','Esterificarea produce apă; hidroliza proteinei produce aminoacizi.','Testele rapide: Br₂ (legături duble), I₂ (amidon).'],[],'Modelul de lucru din această bancă: 24 de itemi în 40 de minute.')}]
 ,items
};
