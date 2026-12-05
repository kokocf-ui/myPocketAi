// Republica Moldova · Bacalaureat — Geografia (disciplina la alegere; cea mai aleasă probă la solicitare în 2025).
// Bancă ORIGINALĂ de antrenament după structura testului ANCE 2025 (15 itemi, 100 de puncte, 180 de minute):
//   1 A/F cu corectare (6) · 2 industrie (6) · 3 hazarde (6) · 4 vegetație (6) · 5 țări (6) · 6 fuse orare (4) · 7 distanțe pe meridian (7)
//   8 cauze (6) · 9 climogramă (8) · 10 demografie (7) · 11 hartă cu izohipse (8) · 12 poluarea aerului (6) · 13 gradient termic (8)
//   14 resurse (8) · 15 zone naturale (8). Hărțile și graficele sunt descrise în text.
import {bankKit,lesson} from './_kit.mjs';
const {items,S,M,N,O,MA,OR}=bankKit('md-bac-g-');
const P=(part,o={})=>({part,...o});
const rows=(...r)=>r.map(x=>Array.isArray(x)?x:[x,1]);

// 1 · 6p — A/F cu corectare
const AF=(id,ch,stmts,expl)=>O(id,ch,'Citește afirmațiile. Încercuiește A dacă afirmația este adevărată și F dacă este falsă; corectează afirmațiile false. '+stmts.map((x,i)=>(i+1)+') '+x[0]).join(' '),stmts.flatMap((x,i)=>x[1]?[['Afirmația '+(i+1)+': A',2]]:[['Afirmația '+(i+1)+': F',1],['Corectarea: '+x[2],1]]),expl,P('G1',{difficulty:1,time:300}));
AF('g1a','physical',[['Râul Nistru se varsă în Marea Neagră.',true],['Cel mai înalt punct al Republicii Moldova este dealul Bălănești (430 m).',true],['Ecuatorul împarte Pământul în emisfera estică și emisfera vestică.',false,'Ecuatorul împarte Pământul în emisferele nordică și sudică (meridianul 0° — în estică și vestică).']],'Nistrul se varsă în Marea Neagră prin liman; Bălănești (430 m) este cel mai înalt punct; ecuatorul separă emisferele nordică și sudică.');
AF('g1b','physical',[['Cel mai lung fluviu din Europa este Volga.',true],['Atmosfera se încălzește direct de la razele Soarelui, nu de la suprafața terestră.',false,'Troposfera se încălzește în principal de la suprafața terestră încălzită de Soare.'],['Cernoziomurile sunt cele mai fertile soluri ale Republicii Moldova.',true]],'Volga (~3530 km) este cel mai lung fluviu european; aerul se încălzește de la sol; cernoziomurile ocupă cea mai mare parte a țării.');
AF('g1c','human',[['China și India sunt cele mai populate state ale lumii.',true],['Sporul natural este diferența dintre numărul imigranților și al emigranților.',false,'Sporul natural este diferența dintre natalitate și mortalitate (cel migratoriu — dintre imigranți și emigranți).'],['Capitala Republicii Moldova este situată pe râul Bâc.',true]],'India și China depășesc fiecare 1,4 miliarde de locuitori; Chișinăul se află pe Bâc.');
// 2 · 6p — industrie
const IND=(id,branch,a,b,c,expl)=>O(id,'human','Despre '+branch+': a) Numește două produse sau ramuri componente. b) Numește doi factori de amplasare. c) Numește două centre (state sau orașe) reprezentative.',rows('a) '+a[0],'a) '+a[1],'b) '+b[0],'b) '+b[1],'c) '+c[0],'c) '+c[1]),expl,P('G2',{difficulty:2,time:360}));
IND('g2a','industria alimentară a Republicii Moldova',['Vinificația','Industria conservelor / a zahărului'],['Materia primă agricolă (struguri, fructe, sfeclă)','Forța de muncă / piața de desfacere'],['Cricova / Mileștii Mici (vinuri)','Drochia / Bălți (zahăr, conserve)'],'Industria alimentară se amplasează lângă materia primă agricolă; vinificația are centre la Cricova, Mileștii Mici, Purcari.');
IND('g2b','industria constructoare de mașini (automobile) a lumii',['Automobile','Mașini agricole / nave / avioane'],['Forța de muncă calificată','Tehnologia și capitalul (cercetare)'],['Japonia / Germania','SUA / China / Coreea de Sud'],'China, SUA, Japonia, Germania și Coreea de Sud sunt mari producători de automobile.');
IND('g2c','industria energetică',['Energia termoelectrică','Energia hidroelectrică / nucleară / regenerabilă'],['Resursele energetice (cărbune, gaze, râuri)','Consumatorii (orașe, industrie)'],['CTE Moldovenească (Dnestrovsc)','CHE Dubăsari / Costești'],'Republica Moldova importă cea mai mare parte a energiei; termocentrala de la Dnestrovsc este cea mai mare.');
// 3 · 6p — hazarde
const HZ=(id,hz,expl)=>O(id,'environment','Pentru hazardul natural „'+hz+'”: a) Numește tipul (geologic, climatic, hidrologic). b) Explică două cauze. c) Numește două consecințe. d) Propune o măsură de diminuare.',rows('a) Tipul hazardului','b) Prima cauză','b) A doua cauză','c) Prima consecință','c) A doua consecință','d) Măsura propusă'),expl,P('G3',{difficulty:2,time:360}));
HZ('g3a','alunecările de teren','Hazard geomorfologic (geologic). Cauze: precipitații abundente, defrișarea versanților, roci argiloase. Consecințe: distrugerea caselor, drumurilor, a terenurilor agricole. Măsuri: împădurirea versanților, drenarea apelor.');
HZ('g3b','seceta','Hazard climatic. Cauze: lipsa precipitațiilor, temperaturi ridicate, anticicloni persistenți. Consecințe: pierderea recoltelor, scăderea nivelului apelor, incendii. Măsuri: irigații, fâșii forestiere, culturi rezistente.');
HZ('g3c','inundațiile','Hazard hidrologic. Cauze: ploi torențiale, topirea bruscă a zăpezii, defrișări. Consecințe: pierderi de vieți și bunuri, eroziunea solului. Măsuri: diguri, lacuri de acumulare, împădurire.');
// 4 · 6p — vegetație
const VG=(id,zone,expl)=>O(id,'physical','Pentru zona de vegetație „'+zone+'”: a) Numește tipul de climă. b) Numește două specii de plante caracteristice. c) Numește tipul de sol. d) Numește două adaptări ale plantelor la condițiile zonei.',rows('a) Tipul de climă','b) Prima specie','b) A doua specie','c) Tipul de sol','d) Prima adaptare','d) A doua adaptare'),expl,P('G4',{difficulty:2,time:360}));
VG('g4a','stepa','Climă temperat-continentală, cu veri secetoase. Plante: colilia, păiușul, pelinul. Sol: cernoziom. Adaptări: rădăcini lungi, frunze înguste, ciclu scurt de vegetație.');
VG('g4b','pădurea ecuatorială','Climă ecuatorială (caldă și umedă tot anul). Plante: arbori de cauciuc, palmieri, liane, epifite. Sol: lateritic (feralitic). Adaptări: frunze mari cu vârf picurător, creștere pe etaje, rădăcini proptitoare.');
VG('g4c','deșertul tropical','Climă tropical-deșertică (aridă). Plante: cactuși, saxaulul, ghimpele cămilei. Sol: deșertic (nisipos, pietros). Adaptări: frunze transformate în spini, rădăcini foarte lungi, țesuturi care rețin apa.');
// 5 · 6p — țări
MA('g5a','human','Asociază fiecare stat cu capitala lui.',[['Canada','Ottawa'],['Australia','Canberra'],['Brazilia','Brasília'],['Turcia','Ankara'],['Elveția','Berna'],['Kazahstan','Astana']],'Capitalele nu sunt întotdeauna cele mai mari orașe: Ottawa, Canberra, Brasília, Ankara, Berna, Astana.',P('G5',{difficulty:2,time:240}));
MA('g5b','human','Asociază fiecare stat cu continentul pe care se află.',[['Egipt','Africa'],['Argentina','America de Sud'],['Mexic','America de Nord'],['Vietnam','Asia'],['Noua Zeelandă','Oceania (Australia și Oceania)'],['Portugalia','Europa']],'Egiptul este în Africa de nord-est; Mexicul aparține Americii de Nord.',P('G5',{difficulty:1,time:240}));
MA('g5c','human','Asociază fiecare stat cu o resursă sau un produs pentru care este renumit.',[['Arabia Saudită','Petrol'],['Chile','Cupru'],['Africa de Sud','Aur și diamante'],['Brazilia','Cafea'],['Australia','Lână și minereu de fier'],['Japonia','Electronică și automobile']],'Arabia Saudită — petrol; Chile — cel mai mare producător de cupru; Brazilia — cafea.',P('G5',{difficulty:2,time:240}));
// 6 · 4p — fuse orare (numeric)
N('g6a','earth','La Chișinău (fusul orar +2, ora de iarnă) este ora 14:00. Cât este ora la Londra (fusul 0)? Scrie doar ora (număr întreg).',12,'Diferența este de 2 fuse spre vest: 14 − 2 = 12:00.',P('G6',{difficulty:1,time:120}));
N('g6b','earth','La Chișinău (fusul +2) este ora 10:00. Cât este ora la Tokyo (fusul +9)? Scrie doar ora (număr întreg).',17,'Tokyo este cu 7 fuse spre est: 10 + 7 = 17:00.',P('G6',{difficulty:2,time:120}));
N('g6c','earth','La New York (fusul −5) este ora 8:00. Cât este ora la Chișinău (fusul +2)? Scrie doar ora (număr întreg).',15,'Diferența este de 7 ore: 8 + 7 = 15:00.',P('G6',{difficulty:2,time:120}));
N('g6d','earth','Două localități au longitudinile 15° E și 75° E. Câte ore este diferența de timp solar dintre ele?',4,'Δλ = 60°; 15° = 1 oră ⇒ 4 ore.',P('G6',{difficulty:2,time:120}));
// 7 · 7p — distanță pe meridian
const DS=(id,a,b,ans,expl)=>O(id,'earth','Două localități se află pe același meridian: '+a+' și '+b+'. a) Calculează diferența de latitudine. b) Calculează distanța reală dintre ele (1° ≈ 111 km). c) Indică în ce emisferă se află fiecare.',rows('a) Regula de calcul (aceeași emisferă — scădere; emisfere diferite — adunare)','a) Diferența de latitudine corectă',['b) Formula: Δφ · 111 km',2],'b) Rezultatul: '+ans,'c) Prima localitate — emisfera corectă','c) A doua localitate — emisfera corectă'),expl,P('G7',{difficulty:2,time:420}));
DS('g7a','A (50° lat. N)','B (20° lat. N)','≈ 3330 km','Aceeași emisferă: Δφ = 50° − 20° = 30°; d = 30 · 111 = 3330 km; ambele în emisfera nordică.');
DS('g7b','A (15° lat. N)','B (25° lat. S)','≈ 4440 km','Emisfere diferite: Δφ = 15° + 25° = 40°; d = 40 · 111 = 4440 km; A — nordică, B — sudică.');
DS('g7c','A (47° lat. N, Chișinău aproximativ)','B (10° lat. S)','≈ 6327 km','Δφ = 47° + 10° = 57°; d = 57 · 111 = 6327 km; A — nordică, B — sudică.');
// 8 · 6p — cauze
const CZ=(id,ch,q,a,expl)=>O(id,ch,'Explică trei cauze: '+q,a.flatMap((x,i)=>[['Cauza '+(i+1)+': '+x,1],['Explicarea cauzei '+(i+1),1]]),expl,P('G8',{difficulty:2,time:360}));
CZ('g8a','human','de ce populația rurală a Republicii Moldova scade?',['migrația spre orașe','emigrarea la muncă în străinătate','sporul natural negativ (îmbătrânirea)'],'Lipsa locurilor de muncă bine plătite la sate determină migrația; îmbătrânirea face mortalitatea mai mare decât natalitatea.');
CZ('g8b','physical','de ce în zona ecuatorială cad precipitații abundente tot anul?',['temperaturile ridicate tot anul','evaporarea intensă','mișcările ascendente ale aerului (presiune scăzută)'],'Aerul cald și umed urcă, se răcește, iar vaporii condensează în ploi zilnice de convecție.');
CZ('g8c','human','de ce Japonia, deși săracă în resurse, are o industrie puternică?',['forța de muncă înalt calificată','tehnologiile avansate și investițiile în cercetare','poziția maritimă care ușurează importul materiilor prime'],'Japonia importă materii prime pe mare și exportă produse cu valoare mare.');
// 9 · 8p — climogramă
const CL=(id,data,ans,expl)=>O(id,'physical','Climograma (descrisă): '+data+' a) Determină amplitudinea termică anuală. b) Determină cantitatea anuală de precipitații (aproximativ). c) Numește tipul de climă. d) Numește zona naturală corespunzătoare. e) Indică două particularități ale regimului precipitațiilor.',rows(['a) Calcul și rezultat: '+ans[0],2],'b) '+ans[1],['c) '+ans[2],2],'d) '+ans[3],'e) Prima particularitate','e) A doua particularitate'),expl,P('G9',{difficulty:3,time:600}));
CL('g9a','temperatura medie a lunii ianuarie este −4 °C, a lunii iulie +22 °C; precipitațiile lunare variază între 30 mm (iarna) și 70 mm (iunie), totalizând ~550 mm.',['22 − (−4) = 26 °C','≈ 550 mm/an','temperat-continentală','stepa și silvostepa'],'Amplitudine mare, maximum de precipitații vara (ploi de convecție) — clima Republicii Moldova.');
CL('g9b','temperaturile medii lunare se mențin între 26 °C și 28 °C tot anul; precipitațiile depășesc 150 mm în fiecare lună, totalizând ~2500 mm.',['28 − 26 = 2 °C','≈ 2500 mm/an','ecuatorială','pădurea ecuatorială'],'Amplitudine foarte mică și precipitații abundente, repartizate uniform.');
CL('g9c','ianuarie +10 °C, iulie +26 °C; vara aproape fără precipitații (sub 10 mm/lună), iarna 80–100 mm/lună; total ~600 mm.',['26 − 10 = 16 °C','≈ 600 mm/an','subtropicală mediteraneeană','pădurile și tufărișurile mediteraneene (maquis)'],'Veri calde și uscate, ierni blânde și ploioase — clima mediteraneeană.');
// 10 · 7p — demografie
const DM=(id,data,ans,expl)=>O(id,'human','Datele unui stat: '+data+' a) Calculează natalitatea și mortalitatea (‰). b) Calculează sporul natural (‰). c) Formulează o concluzie despre tipul de reproducere a populației.',rows('a) Formula: (număr / populație) · 1000','a) Natalitatea: '+ans[0],'a) Mortalitatea: '+ans[1],'b) Formula sporului natural','b) Rezultatul: '+ans[2],['c) Concluzia argumentată: '+ans[3],2]),expl,P('G10',{difficulty:2,time:480}));
DM('g10a','populația 2 500 000 de locuitori, 25 000 de născuți vii și 35 000 de decedați într-un an.',['10‰','14‰','−4‰','spor natural negativ, populație în scădere și îmbătrânire'],'N = 25 000/2 500 000 · 1000 = 10‰; M = 14‰; Sn = −4‰ — situație asemănătoare Republicii Moldova.');
DM('g10b','populația 20 000 000 de locuitori, 700 000 de născuți vii și 160 000 de decedați într-un an.',['35‰','8‰','+27‰','spor natural ridicat, populație tânără — tip de reproducere tradițional'],'N = 35‰, M = 8‰ ⇒ Sn = +27‰ — tipic pentru multe state africane.');
DM('g10c','populația 60 000 000 de locuitori, 480 000 de născuți vii și 600 000 de decedați într-un an.',['8‰','10‰','−2‰','spor natural negativ, populație îmbătrânită — tip modern'],'N = 8‰, M = 10‰ ⇒ Sn = −2‰ — situație întâlnită în Europa de Sud.');
// 11 · 8p — hartă topografică
const TP=(id,data,ans,expl)=>O(id,'earth','Harta cu izohipse (descrisă): '+data+' a) Determină altitudinea punctelor A și B. b) Calculează diferența de nivel. c) Calculează distanța reală dintre puncte. d) Indică versantul mai abrupt și argumentează.',rows('a) Altitudinea punctului A','a) Altitudinea punctului B','b) '+ans[0],['c) Formula: distanța pe hartă · numitorul scării',2],'c) '+ans[1],'d) Versantul mai abrupt','d) Argumentarea (izohipsele sunt mai dese)'),expl,P('G11',{difficulty:3,time:540}));
TP('g11a','echidistanța 20 m; A se află pe izohipsa de 180 m, B pe vârful marcat cu 260 m; distanța pe hartă AB = 4 cm, scara 1 : 25 000; pe versantul vestic izohipsele sunt mult mai apropiate.',['260 − 180 = 80 m','4 · 25 000 = 100 000 cm = 1 km'],'Diferența de nivel 80 m; 4 cm · 25 000 = 1 km; versantul vestic este mai abrupt (izohipse dese).');
TP('g11b','echidistanța 10 m; A pe izohipsa de 90 m, B pe izohipsa de 150 m; AB = 3 cm, scara 1 : 50 000; pe versantul estic izohipsele sunt rare, pe cel nordic — dese.',['150 − 90 = 60 m','3 · 50 000 = 150 000 cm = 1,5 km'],'Δh = 60 m; d = 1,5 km; versantul nordic este mai abrupt.');
TP('g11c','echidistanța 50 m; A pe izohipsa de 300 m, B pe vârful de 550 m; AB = 5 cm, scara 1 : 100 000; pe versantul sudic izohipsele sunt dese.',['550 − 300 = 250 m','5 · 100 000 = 500 000 cm = 5 km'],'Δh = 250 m; d = 5 km; versantul sudic este mai abrupt.');
// 12 · 6p — poluarea aerului
const PL=(id,q,expl)=>O(id,'environment',q+' a) Numește două surse. b) Numește doi poluanți. c) Explică o consecință pentru sănătate și una pentru mediu.',rows('a) Prima sursă','a) A doua sursă','b) Primul poluant','b) Al doilea poluant','c) Consecința pentru sănătate','c) Consecința pentru mediu'),expl,P('G12',{difficulty:2,time:360}));
PL('g12a','Poluarea aerului în marile orașe.','Surse: transportul auto, centralele termice, industria. Poluanți: CO, NO₂, particule în suspensie. Consecințe: boli respiratorii; smogul și ploile acide.');
PL('g12b','Ploile acide.','Surse: termocentralele pe cărbune, metalurgia, transportul. Poluanți: SO₂, oxizii de azot. Consecințe: afecțiuni respiratorii; acidifierea solurilor și apelor, uscarea pădurilor.');
PL('g12c','Intensificarea efectului de seră.','Surse: arderea combustibililor fosili, defrișările, zootehnia. Gaze: CO₂, metan. Consecințe: valuri de căldură periculoase; topirea ghețarilor, creșterea nivelului oceanului.');
// 13 · 8p — gradient termic
const GT=(id,q,ans,expl)=>O(id,'earth','Rezolvă (gradient termic 0,6 °C la 100 m): '+q,rows('Formula diferenței de altitudine','Calculul diferenței de altitudine','Formula scăderii temperaturii',['Calculul scăderii temperaturii',2],'Rezultatul: '+ans,'Unitatea de măsură','Explicarea fenomenului (aerul se încălzește de la suprafața terestră)'),expl,P('G13',{difficulty:2,time:480}));
GT('g13a','la poalele unui munte (200 m) temperatura este +20 °C. Care este temperatura pe vârful de 2200 m?','+8 °C','Δh = 2000 m; ΔT = 2000/100 · 0,6 = 12 °C; T = 20 − 12 = +8 °C.');
GT('g13b','pe vârful unui munte de 3000 m temperatura este −6 °C. Care este temperatura la nivelul mării (0 m)?','+12 °C','ΔT = 3000/100 · 0,6 = 18 °C; T = −6 + 18 = +12 °C.');
GT('g13c','la 500 m temperatura este +15 °C, iar pe vârf este +3 °C. Calculează altitudinea vârfului.','2500 m','ΔT = 12 °C ⇒ Δh = 12/0,6 · 100 = 2000 m; altitudinea = 500 + 2000 = 2500 m.');
// 14 · 8p — resurse
const RS=(id,res,expl)=>O(id,'environment','Pentru resursa „'+res+'”: a) Clasifică resursa (epuizabilă / inepuizabilă, regenerabilă sau nu). b) Numește două state sau regiuni bogate în această resursă. c) Explică două utilizări. d) Propune două măsuri de folosire rațională.',rows('a) Clasificarea corectă','a) Argumentarea clasificării','b) Primul stat / regiune','b) Al doilea stat / regiune','c) Prima utilizare','c) A doua utilizare','d) Prima măsură','d) A doua măsură'),expl,P('G14',{difficulty:2,time:540}));
RS('g14a','petrolul','Resursă epuizabilă, neregenerabilă. Arabia Saudită, Rusia, SUA, Irak, Venezuela. Utilizări: combustibili, materie primă pentru mase plastice. Măsuri: economisire, trecerea la surse regenerabile.');
RS('g14b','apa dulce','Resursă inepuizabilă, dar limitată regional (regenerabilă). Brazilia, Rusia, Canada. Utilizări: alimentarea populației, irigații, industrie. Măsuri: epurarea apelor uzate, irigații prin picurare.');
RS('g14c','solurile (cernoziomurile) Republicii Moldova','Resursă relativ regenerabilă, dar refacerea durează sute de ani. Moldova, Ucraina, câmpia Dunării. Utilizări: agricultură (cereale, viță-de-vie). Măsuri: asolament, arat de-a curmezișul pantei, fâșii forestiere.');
// 15 · 8p — zone naturale
const ZN=(id,zone,expl)=>O(id,'physical','Pentru zona naturală „'+zone+'”: a) Indică poziția geografică (latitudini, continente). b) Caracterizează clima (temperaturi și precipitații). c) Numește două animale caracteristice. d) Explică o activitate economică și o problemă de mediu.',rows('a) Latitudinile','a) Un continent / o regiune','b) Temperaturile','b) Precipitațiile','c) Primul animal','c) Al doilea animal','d) Activitatea economică','d) Problema de mediu'),expl,P('G15',{difficulty:2,time:600}));
ZN('g15a','savana','Între 5° și 20° latitudine, în Africa, America de Sud, Australia. Cald tot anul; anotimp ploios și anotimp secetos. Animale: girafa, zebra, leul, elefantul. Activitate: păstoritul, turismul (safari). Problemă: deșertificarea, braconajul.');
ZN('g15b','tundra','Dincolo de cercul polar nordic: nordul Eurasiei și al Americii de Nord. Ierni lungi și geroase, veri scurte și răcoroase; precipitații reduse. Animale: renul, vulpea polară, lemingul. Activitate: creșterea renilor, extracția petrolului și gazelor. Problemă: topirea permafrostului, poluarea cu petrol.');
ZN('g15c','taigaua','Între ~50° și 65° lat. N, în Rusia, Canada, Scandinavia. Ierni lungi și reci, veri scurte și calde; precipitații moderate. Animale: ursul brun, elanul, râsul, veverița. Activitate: exploatarea lemnului. Problemă: defrișările masive, incendiile.');

// Antrenament rapid
const T=(id,ch,prompt,choices,expl,d=1)=>S(id,ch,prompt,choices,0,expl,{difficulty:d,time:60});
T('t01','physical','Care este cel mai înalt punct al Republicii Moldova?',['Dealul Bălănești','Vârful Moldoveanu','Dealul Măgura','Vârful Hoverla'],'Bălănești, 430 m, în Codrii Centrali.');
T('t02','earth','Cu câte grade se rotește Pământul într-o oră?',['15°','10°','24°','30°'],'360° : 24 h = 15° pe oră — lățimea unui fus orar.');
T('t03','human','Care este cel mai populat oraș al Republicii Moldova după Chișinău?',['Bălți','Cahul','Ungheni','Soroca'],'Bălți este al doilea oraș ca mărime, „capitala nordului”.');
T('t04','human','Diferența dintre natalitate și mortalitate se numește:',['spor natural','spor migratoriu','densitate','urbanizare'],'Sporul natural = N − M, exprimat de obicei în ‰.');
T('t05','environment','Ce gaz contribuie cel mai mult la ploile acide?',['dioxidul de sulf','oxigenul','argonul','heliul'],'SO₂ formează în atmosferă acid sulfuric.');
T('t06','environment','Care dintre resurse este inepuizabilă?',['energia solară','cărbunele','gazele naturale','minereul de fier'],'Radiația solară nu se epuizează la scara timpului uman.');
T('t07','environment','Cea mai mare arie protejată naturală din Republica Moldova este rezervația:',['Codrii','Valea Mare','Plaiul Fagului','Pădurea Domnească'],'Rezervația „Codrii” (1971) este cea mai veche rezervație științifică a țării.',2);
T('t08','human','Republica Moldova se învecinează cu:',['România și Ucraina','România și Ungaria','Ucraina și Belarus','România și Bulgaria'],'Prut — granița cu România; la nord, est și sud — Ucraina.');
T('t09','earth','Dacă scara hărții este 1 : 100 000, 1 cm pe hartă reprezintă în realitate:',['1 km','100 m','10 km','100 km'],'100 000 cm = 1000 m = 1 km.');
T('t10','physical','Ce tip de climă are Republica Moldova?',['temperat-continentală','subtropicală','ecuatorială','subarctică'],'Veri calde, ierni reci, precipitații moderate cu maxim vara.');
T('t11','physical','În ce zonă naturală trăiesc girafa și zebra?',['savana','taigaua','tundra','pădurea de foioase'],'Savana africană — ierburi înalte și arbori răzleți.');
T('t12','physical','Care este cel mai lung râu care traversează Republica Moldova?',['Nistru','Prut','Răut','Bâc'],'Nistrul are aproximativ 1350 km lungime totală.');
T('t13','earth','Pe ce paralelă se află ecuatorul?',['0°','23°27′','66°33′','90°'],'Ecuatorul este paralela de 0°, cel mai lung cerc paralel.');
T('t14','human','Cea mai mare țară din lume după suprafață este:',['Rusia','Canada','China','SUA'],'Rusia are peste 17 milioane km².');

const chapters=[
 {id:'earth',title:'Pământul și harta: calcule geografice',lesson:lesson('Itemii 6, 7, 11 și 13 cer calcule: fuse orare, distanțe pe meridian, hărți cu izohipse și gradient termic.',['1 fus orar = 15° longitudine = 1 oră.','Distanța pe meridian: Δφ · 111 km (aceeași emisferă — scazi, emisfere diferite — aduni).','Gradient termic: 0,6 °C la 100 m.','Distanța reală = distanța pe hartă · numitorul scării.'],['d = Δφ · 111 km','ΔT = Δh/100 · 0,6 °C'],'Chișinău 14:00 (+2) ⇒ Londra 12:00.')},
 {id:'physical',title:'Geografia fizică: clima, apele, zonele naturale',lesson:lesson('Itemii 1, 4, 9 și 15 cer caracterizarea climei (climograma), a vegetației, a solurilor și a zonelor naturale.',['Amplitudinea termică = T(max) − T(min).','Climă ecuatorială: cald și umed tot anul.','Climă mediteraneeană: veri uscate, ierni ploioase.','Zonele naturale urmează latitudinea: tundră, taiga, stepă, deșert, savană.'],[],'Ianuarie −4 °C, iulie +22 °C ⇒ amplitudine 26 °C.')},
 {id:'human',title:'Geografia umană și economică',lesson:lesson('Itemii despre populație, industrie și state cer calcule demografice, factori de amplasare și cunoașterea țărilor lumii.',['Natalitatea / mortalitatea = număr / populație · 1000 (‰).','Sporul natural = N − M.','Factori de amplasare: materie primă, forță de muncă, piață, transport.','Capitalele nu sunt întotdeauna cele mai mari orașe.'],['N = n / P · 1000'],'25 000 născuți la 2,5 mil. ⇒ 10‰.')},
 {id:'environment',title:'Mediul, hazardele și resursele',lesson:lesson('Itemii 3, 12 și 14 cer cauze, consecințe și măsuri pentru hazarde, poluare și utilizarea resurselor.',['Hazarde: geologice, climatice, hidrologice.','Poluanți: SO₂, NOₓ, CO, CO₂, particule.','Resurse epuizabile (petrol) și inepuizabile (Soare, vânt).','Măsurile trebuie argumentate concret.'],[],'Alunecări de teren: cauze — ploi, defrișări; măsură — împădurirea versanților.')},
 {id:'revision',title:'Teste complete',lesson:lesson('Testul are 15 itemi, 100 de puncte, 180 de minute; aproximativ 12 minute pe item.',['Scrie formula înainte de calcul.','La „explică” — cauza și explicația ei.','Se acceptă și alte formulări corecte.'],[],'Notă estimată după un barem de convertire orientativ (100 de puncte).')}
];

export default {
 schema:'mypocket-exam-bank/v1',country:'MD',exam:'bac12',subject:'geography',language:'ro',
 title:'Bacalaureat — Geografia',status:'review-pending',
 source:'https://ance.gov.md/sites/default/files/12_geo_barem_ro_sb25.pdf',
 official:[{type:'test',url:'https://ance.gov.md/sites/default/files/12_geo_test_ro_sb25.pdf'},{type:'barem',url:'https://ance.gov.md/sites/default/files/12_geo_barem_ro_sb25.pdf'}],
 notice:'Itemi ORIGINALI după structura testului ANCE la geografie (15 itemi, 100 de puncte). Hărțile, graficele și climogramele sunt descrise în text; se acceptă și alte formulări corecte. Nota se estimează cu un barem de convertire orientativ.',
 simulation:{minutes:180,office:0,total:100,formulaSheet:false,
  gradeScale:[[0,1],[1,2],[9,3],[17,4],[25,5],[42,6],[58,7],[74,8],[87,9],[96,10]],
  parts:[
  {id:'G1',label:'Itemul 1 · 6 puncte (adevărat / fals)',take:1,types:['open']},
  {id:'G2',label:'Itemul 2 · 6 puncte (industrie)',take:1,types:['open']},
  {id:'G3',label:'Itemul 3 · 6 puncte (hazarde)',take:1,types:['open']},
  {id:'G4',label:'Itemul 4 · 6 puncte (vegetație)',take:1,types:['open']},
  {id:'G5',label:'Itemul 5 · 6 puncte (state)',take:1,points:6,types:['match']},
  {id:'G6',label:'Itemul 6 · 4 puncte (fuse orare)',take:1,points:4,types:['numeric']},
  {id:'G7',label:'Itemul 7 · 7 puncte (distanțe)',take:1,types:['open']},
  {id:'G8',label:'Itemul 8 · 6 puncte (cauze)',take:1,types:['open']},
  {id:'G9',label:'Itemul 9 · 8 puncte (climogramă)',take:1,types:['open']},
  {id:'G10',label:'Itemul 10 · 7 puncte (demografie)',take:1,types:['open']},
  {id:'G11',label:'Itemul 11 · 8 puncte (hartă topografică)',take:1,types:['open']},
  {id:'G12',label:'Itemul 12 · 6 puncte (poluare)',take:1,types:['open']},
  {id:'G13',label:'Itemul 13 · 8 puncte (gradient termic)',take:1,types:['open']},
  {id:'G14',label:'Itemul 14 · 8 puncte (resurse)',take:1,types:['open']},
  {id:'G15',label:'Itemul 15 · 8 puncte (zone naturale)',take:1,types:['open']}
 ]},
 chapters,items
};
