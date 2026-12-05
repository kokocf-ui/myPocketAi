// Bacalaureat · Proba E. d) Filosofie (filiera teoretică, profil umanist) — bancă ORIGINALĂ de antrenament.
// Structura simulării (orientativă, după modelele publice): Subiectul I 30p (10 itemi cu alegere simplă × 3p),
// Subiectul al II-lea 30p (cerințe pe un text), Subiectul al III-lea 30p (eseu argumentativ); 10 puncte din oficiu.
// Textele sunt SINTEZE ORIGINALE ale ideilor filosofilor, nu citate.
import {bankKit,lesson} from './_kit.mjs';
const {items,S,M,N,O,MA,OR}=bankKit('ro-bac-p-');
const I={part:'I',points:3,difficulty:2};

// ── Omul ──
S('o01','human','Afirmația „existența precede esența” aparține lui:',['Jean-Paul Sartre','Platon','Immanuel Kant','John Locke'],0,'Pentru Sartre, omul există mai întâi și abia apoi se definește prin propriile alegeri.',I);
S('o02','human','Blaise Pascal l-a caracterizat pe om drept:',['o trestie gânditoare','un animal politic','o tabula rasa','un lup pentru om'],0,'Omul este fragil ca o trestie, dar demnitatea lui stă în gândire.',I);
S('o03','human','Definiția omului ca „animal politic” (zoon politikon) aparține lui:',['Aristotel','Descartes','Hobbes','Nietzsche'],0,'Aristotel considera că omul își realizează natura doar în comunitatea politică (polis).',I);
S('o04','human','Îndemnul „Cunoaște-te pe tine însuți” este asociat cu:',['Socrate','Machiavelli','Hume','Rawls'],0,'Inscripția de la Delfi a devenit principiul filosofiei socratice.',I);
S('o05','human','Pentru Sartre, faptul că omul este „condamnat să fie liber” înseamnă că:',['nu poate evita alegerea și responsabilitatea','este determinat complet de natură','libertatea îi este dată de stat','nu are nicio responsabilitate'],0,'Chiar și refuzul de a alege este o alegere; omul răspunde pentru ceea ce face din sine.',I);
S('o06','human','Concepția potrivit căreia comportamentul uman este complet determinat de cauze anterioare se numește:',['determinism','existențialism','scepticism','utilitarism'],0,'Determinismul strict pune în discuție libertatea voinței.');
MA('o07','human','Asociază fiecare filosof cu o idee despre om.',[['Aristotel','animal politic'],['Pascal','trestie gânditoare'],['Sartre','existența precede esența'],['Descartes','lucru care gândește']],'Concepțiile despre natura umană pun accentul pe rațiune, comunitate sau libertate.');
O('o08','human','Explicați, în 5–8 rânduri, diferența dintre concepția esențialistă (natura umană dată) și concepția existențialistă despre om, ilustrând cu câte un filosof.',[['Caracterizarea concepției esențialiste',2],['Caracterizarea concepției existențialiste',2],['Ilustrarea cu filosofi (de exemplu, Aristotel; Sartre)',2]],'Esențialismul presupune o natură umană comună, anterioară individului; existențialismul afirmă că omul se definește prin alegeri.',{difficulty:2,time:600});

// ── Morala ──
S('m01','morals','Potrivit lui Kant, o acțiune are valoare morală dacă este făcută:',['din datorie','din înclinație','pentru plăcere','din frica de pedeapsă'],0,'Pentru Kant, contează intenția: respectul pentru legea morală, nu consecințele sau înclinațiile.',I);
S('m02','morals','Principiul celei mai mari fericiri pentru cel mai mare număr de oameni caracterizează:',['utilitarismul','etica virtuții','deontologia kantiană','stoicismul'],0,'Bentham și John Stuart Mill evaluează acțiunile după consecințele lor asupra fericirii.',I);
S('m03','morals','În etica lui Aristotel, virtutea morală este:',['o cale de mijloc între două extreme','respectarea imperativului categoric','maximizarea plăcerii','supunerea față de lege'],0,'De exemplu, curajul se află între lașitate și temeritate (Etica nicomahică).',I);
S('m04','morals','Imperativul categoric, formulat de Kant, cere:',['să acționezi doar după maxime pe care le poți vrea lege universală','să urmezi consecințele cele mai plăcute','să imiți oamenii virtuoși','să respecți tradiția'],0,'Imperativul categoric este necondiționat, valabil pentru orice ființă rațională.',I);
S('m05','morals','Formula kantiană a umanității cere să tratezi omenirea, în persoana ta și a oricui altcuiva:',['întotdeauna ca scop, niciodată doar ca mijloc','ca mijloc pentru fericirea generală','după utilitatea ei','în funcție de merit'],0,'Persoanele au demnitate, nu preț.',I);
S('m06','morals','John Stuart Mill deosebea plăcerile:',['superioare (intelectuale) de cele inferioare (corporale)','bune de cele divine','permise de cele interzise de stat','prezente de cele viitoare, exclusiv'],0,'Pentru Mill, calitatea plăcerilor contează, nu doar cantitatea: „Mai bine un Socrate nemulțumit decât un nebun mulțumit”.',I);
S('m07','morals','O teorie etică ce judecă acțiunile exclusiv după rezultatele lor se numește:',['consecinționistă','deontologică','a virtuții','relativistă'],0,'Utilitarismul este cea mai cunoscută teorie consecinționistă.');
S('m08','morals','Afirmația că valorile morale variază de la o cultură la alta, fără criteriu universal, exprimă:',['relativismul moral','universalismul moral','imperativul categoric','etica virtuții'],0,'Relativismul este criticat pentru că face imposibilă judecarea practicilor altor culturi.');
MA('m09','morals','Asociază fiecare teorie etică cu reprezentantul ei.',[['Etica virtuții','Aristotel'],['Etica datoriei (deontologică)','Immanuel Kant'],['Utilitarismul','John Stuart Mill'],['Existențialismul','Jean-Paul Sartre']],'Fiecare teorie pune accentul pe alt criteriu: caracter, datorie, consecințe, libertate.');
M('m10','morals','Alegeți afirmațiile corecte despre teoriile etice.',['Kant pune accent pe intenție','Utilitarismul evaluează consecințele','Aristotel leagă virtutea de obișnuință','Mill respinge orice diferență între plăceri','Pentru Kant, minciuna poate fi justificată de consecințe bune','Etica virtuții întreabă ce fel de om să fiu'],[0,1,2,5],'Mill distinge plăceri superioare și inferioare; Kant respinge justificarea minciunii prin consecințe.');

// ── Politica ──
S('p01','politics','În „Leviathan”, Thomas Hobbes descrie starea naturală ca fiind:',['un război al tuturor împotriva tuturor','o epocă de aur a păcii','o societate perfect egală','un stat democratic'],0,'Teama de moarte violentă îi determină pe oameni să încheie contractul social.',I);
S('p02','politics','John Locke considera drepturi naturale ale omului:',['viața, libertatea și proprietatea','dreptul la vot și la grevă','drepturile acordate de rege','doar dreptul la siguranță'],0,'Pentru Locke, statul există pentru a proteja aceste drepturi (Al doilea tratat despre guvernare).',I);
S('p03','politics','Conceptul de „voință generală” aparține lui:',['Jean-Jacques Rousseau','Machiavelli','Hobbes','Nozick'],0,'În „Contractul social” (1762), voința generală vizează binele comun.',I);
S('p04','politics','John Rawls propune alegerea principiilor dreptății:',['sub un „văl al ignoranței”','prin votul majorității, exclusiv','pe baza tradiției','după meritul fiecăruia'],0,'În poziția originară, nimeni nu își cunoaște locul în societate, deci alege principii echitabile.',I);
S('p05','politics','Distincția dintre libertatea negativă și libertatea pozitivă a fost formulată de:',['Isaiah Berlin','Platon','Hume','Sartre'],0,'Libertatea negativă = absența constrângerii; libertatea pozitivă = autodeterminarea.',I);
S('p06','politics','Robert Nozick susține, în „Anarhie, stat și utopie”:',['statul minimal','statul totalitar','abolirea proprietății','redistribuirea completă a veniturilor'],0,'Statul minimal se limitează la protecția împotriva forței, furtului și fraudei.',I);
S('p07','politics','Principiul separării puterilor în stat a fost formulat sistematic de:',['Montesquieu','Hobbes','Aristotel','Kant'],0,'„Despre spiritul legilor” (1748): puterea legislativă, executivă și judecătorească.',{difficulty:1});
S('p08','politics','Libertatea de a nu fi împiedicat de alții să acționezi este, în terminologia lui Berlin, libertate:',['negativă','pozitivă','metafizică','absolută'],0,'Libertatea negativă răspunde la întrebarea „în ce arie sunt lăsat să acționez nestingherit?”.');
MA('p09','politics','Asociază fiecare filosof cu lucrarea sa.',[['Thomas Hobbes','Leviathan'],['Jean-Jacques Rousseau','Contractul social'],['John Rawls','O teorie a dreptății'],['Niccolò Machiavelli','Principele']],'Lucrările clasice de filosofie politică apar frecvent la Subiectul I.');
OR('p10','politics','Ordonează cronologic lucrările de filosofie politică.',['Principele (Machiavelli)','Leviathan (Hobbes)','Contractul social (Rousseau)','O teorie a dreptății (Rawls)'],'Secolele XVI, XVII, XVIII și XX.');

// ── Cunoașterea ──
S('c01','knowledge','Afirmația „Cuget, deci exist” aparține lui:',['René Descartes','David Hume','John Locke','Karl Popper'],0,'Descartes găsește prin îndoiala metodică o certitudine de nezdruncinat: existența subiectului care gândește.',I);
S('c02','knowledge','Ideea că mintea omului la naștere este o „tabula rasa” aparține lui:',['John Locke','Platon','Descartes','Leibniz'],0,'Empirismul lui Locke afirmă că toate ideile provin din experiență.',I);
S('c03','knowledge','Raționalismul susține că sursa principală a cunoașterii certe este:',['rațiunea','experiența senzorială','tradiția','revelația'],0,'Descartes, Spinoza și Leibniz sunt reprezentanți ai raționalismului.',I);
S('c04','knowledge','David Hume explică ideea de cauzalitate prin:',['obișnuință (asocierea repetată a fenomenelor)','idei înnăscute','intuiție intelectuală','revelație divină'],0,'Nu observăm legătura necesară, ci doar succesiunea constantă a evenimentelor.',I);
S('c05','knowledge','Teoria adevărului-corespondență afirmă că o propoziție este adevărată dacă:',['corespunde faptelor','este utilă','este coerentă cu alte credințe','este acceptată de majoritate'],0,'Teoria coerenței și teoria pragmatistă sunt alternative la teoria corespondenței.',I);
S('c06','knowledge','Criteriul falsificabilității pentru teoriile științifice a fost propus de:',['Karl Popper','Immanuel Kant','Auguste Comte','Francis Bacon'],0,'O teorie este științifică dacă poate fi, în principiu, infirmată de experiență.',I);
S('c07','knowledge','Mitul peșterii din „Republica” lui Platon ilustrează:',['trecerea de la aparențe la cunoașterea Ideilor','contractul social','utilitarismul','îndoiala metodică'],0,'Umbrele de pe peretele peșterii reprezintă lumea sensibilă, iar ieșirea la lumină — cunoașterea adevărată.',I);
S('c08','knowledge','Kant a încercat să depășească opoziția dintre raționalism și empirism în lucrarea:',['Critica rațiunii pure','Discurs asupra metodei','Eseu asupra intelectului omenesc','Leviathan'],0,'Pentru Kant, cunoașterea începe cu experiența, dar nu provine în întregime din ea (formele a priori).',{difficulty:2});
S('c09','knowledge','Scepticismul radical susține că:',['nu putem avea cunoaștere certă','orice cunoaștere vine din rațiune','adevărul este utilitate','știința nu greșește niciodată'],0,'Scepticismul pune la îndoială posibilitatea cunoașterii certe.');
M('c10','knowledge','Alegeți afirmațiile corecte despre cunoaștere.',['Empiriștii consideră experiența sursa cunoașterii','Descartes folosește îndoiala metodică','Pentru Popper, o teorie științifică trebuie să fie falsificabilă','Locke susține existența ideilor înnăscute','Teoria pragmatistă leagă adevărul de utilitate','Hume observă direct legătura necesară dintre cauză și efect'],[0,1,2,4],'Locke respinge ideile înnăscute; Hume arată că nu observăm legătura necesară.');

// ── Subiectul al II-lea: cerințe pe un text (30p) ──
const passages={
 t1:{title:'Text pentru Subiectul al II-lea · Platon, mitul peșterii (sinteză)',kind:'training',text:'Platon ne cere să ne imaginăm niște oameni legați de mici într-o peșteră, cu privirea fixată pe un perete. În spatele lor arde un foc, iar pe perete se văd umbrele unor obiecte purtate prin fața focului. Prizonierii cred că umbrele sunt singura realitate. Dacă unul dintre ei ar fi eliberat și ar ieși la lumină, la început ar fi orbit și ar suferi; abia treptat ar putea privi lucrurile adevărate și, în cele din urmă, soarele. Întors în peșteră, el ar fi luat în râs de ceilalți, care nu ar crede ce le povestește. Pentru Platon, drumul din peșteră spre lumină este drumul sufletului de la aparențe la cunoașterea Ideilor, iar soarele simbolizează Ideea de Bine.'},
 t2:{title:'Text pentru Subiectul al II-lea · Kant despre datorie (sinteză)',kind:'training',text:'Kant observă că un negustor care nu își înșală clienții, deși ar putea, acționează conform datoriei. Dar dacă face asta doar pentru că onestitatea îi aduce mai mulți clienți, acțiunea lui nu are valoare morală: este corectă, dar motivată de interes. Valoarea morală apare numai când acționăm din datorie, adică din respect pentru legea morală. Legea morală se exprimă printr-un imperativ categoric: trebuie să acționăm doar după acele principii pe care am putea dori să devină legi universale. Un om care minte pentru a scăpa dintr-o situație dificilă nu poate dori ca toată lumea să mintă, pentru că atunci nimeni nu ar mai crede pe nimeni. Imperativul categoric nu depinde de scopurile pe care le avem, ci se impune oricărei ființe raționale.'},
 t3:{title:'Text pentru Subiectul al II-lea · Locke despre statul civil (sinteză)',kind:'training',text:'Locke consideră că, în starea naturală, oamenii sunt liberi și egali și au drepturi naturale la viață, libertate și proprietate. Starea naturală nu este, pentru el, un război permanent, dar este nesigură: fiecare este judecător în propria cauză, iar conflictele nu au un arbitru imparțial. De aceea oamenii consimt să formeze o societate civilă și un guvern. Puterea guvernului vine din consimțământul celor guvernați și are un scop precis: protejarea drepturilor naturale. Dacă guvernanții încalcă aceste drepturi și devin tirani, poporul are dreptul să-i înlăture și să instituie o nouă conducere.'}
};
const T=(p,ch,a)=>{const o={part:'II',passage:p,difficulty:2,time:600};
 O(p+'-1',ch,a[0][0],[[a[0][1],2],[a[0][2],2]],a[0][3],o);
 O(p+'-2',ch,a[1][0],[[a[1][1],3],[a[1][2],3]],a[1][3],o);
 O(p+'-3',ch,a[2][0],[[a[2][1],3],[a[2][2],3]],a[2][3],o);
 O(p+'-4',ch,a[3][0],[[a[3][1],2],[a[3][2],4]],a[3][3],{...o,difficulty:3});
 O(p+'-5',ch,a[4][0],[['Formularea unui punct de vedere propriu, pertinent',2],['Argument dezvoltat (premise și legătura cu concluzia)',4],['Utilizarea corectă a conceptelor filosofice',2]],a[4][1],{...o,difficulty:3,time:900});
};
T('t1','knowledge',[
 ['Menționați filosoful și lucrarea la care face referire textul.','Platon','Republica','Mitul peșterii apare în cartea a VII-a a „Republicii”.'],
 ['Precizați ce simbolizează umbrele și ce simbolizează soarele în text.','Umbrele — aparențele / lumea sensibilă','Soarele — Ideea de Bine','Textul spune explicit că soarele simbolizează Ideea de Bine.'],
 ['Explicați, pe baza textului, de ce prizonierul eliberat suferă la început.','Ochii nu sunt obișnuiți cu lumina (trecerea de la aparență la adevăr e dificilă)','Cunoașterea presupune efort și transformare treptată','Suferința simbolizează dificultatea renunțării la opiniile comode.'],
 ['Prezentați o deosebire între concepția raționalistă și cea empiristă despre cunoaștere, raportând-o la text.','Precizarea deosebirii (rațiune vs. experiență)','Raportarea corectă la text (Platon: cunoașterea adevărată nu vine din simțuri)','Platon este un precursor al raționalismului: simțurile oferă doar umbre.'],
 ['Construiți un argument pentru sau împotriva tezei că educația îl eliberează pe om din „peștera” opiniilor.','De exemplu: educația oferă criterii de verificare a opiniilor; deci îl ajută pe om să distingă aparența de adevăr.']
]);
T('t2','morals',[
 ['Menționați filosoful și conceptul central al textului.','Immanuel Kant','datoria / imperativul categoric','Textul prezintă etica deontologică.'],
 ['Precizați diferența dintre „conform datoriei” și „din datorie”, conform textului.','Conform datoriei: acțiune corectă, dar motivată de interes','Din datorie: din respect pentru legea morală','Doar acțiunea din datorie are valoare morală.'],
 ['Explicați de ce minciuna nu poate deveni lege universală, conform textului.','Dacă toți ar minți, nimeni nu ar mai crede pe nimeni','Maxima minciunii se autodistruge (contradicție)','Universalizarea testează coerența maximei.'],
 ['Comparați etica lui Kant cu utilitarismul, precizând o deosebire.','Precizarea deosebirii (intenție vs. consecințe)','Explicarea ei cu un exemplu','Utilitarismul ar putea justifica o minciună cu consecințe bune; Kant nu.'],
 ['Construiți un argument pentru sau împotriva tezei că intenția este mai importantă decât consecințele în evaluarea morală.','De exemplu: aceeași consecință poate rezulta din intenții opuse; judecăm persoanele după ce au voit, deci intenția contează.']
]);
T('t3','politics',[
 ['Menționați filosoful și cele trei drepturi naturale precizate în text.','John Locke','viața, libertatea și proprietatea','Locke este un reprezentant al liberalismului clasic.'],
 ['Precizați de ce starea naturală este nesigură, conform textului.','Fiecare este judecător în propria cauză','Lipsește un arbitru imparțial','Pentru Locke starea naturală nu este un război permanent, spre deosebire de Hobbes.'],
 ['Explicați sursa și scopul puterii guvernului, conform textului.','Sursa: consimțământul guvernaților','Scopul: protejarea drepturilor naturale','Guvernul legitim este limitat de acest scop.'],
 ['Comparați concepția lui Locke despre starea naturală cu cea a lui Hobbes.','Precizarea concepției lui Hobbes (război al tuturor împotriva tuturor)','Explicarea deosebirii față de Locke','Locke: libertate și egalitate, dar nesiguranță; Hobbes: frică și conflict.'],
 ['Construiți un argument pentru sau împotriva dreptului poporului de a înlătura un guvern tiranic.','De exemplu: puterea guvernului vine din consimțământ; dacă guvernul încalcă drepturile, consimțământul dispare, deci și legitimitatea.']
]);

// ── Subiectul al III-lea: eseu argumentativ (30p) ──
const ESSAY=(id,ch,theme,expl)=>O(id,ch,'Elaborați un eseu argumentativ de aproximativ o pagină despre tema: „'+theme+'”. În redactarea eseului veți avea în vedere:\n– formularea unei teze despre temă;\n– explicarea a două concepte filosofice relevante;\n– construirea unui argument și a unui contraargument, cu raportare la concepția a cel puțin unui filosof;\n– formularea unei concluzii.',[['Formularea tezei, în mod clar',3],['Explicarea corectă a primului concept filosofic',4],['Explicarea corectă a celui de-al doilea concept filosofic',4],['Argument dezvoltat, cu raportare la un filosof',6],['Contraargument și respingerea lui',5],['Concluzie coerentă cu teza',3],['Utilizarea limbajului filosofic, coerența și structurarea eseului',5]],expl,{part:'III',difficulty:3,time:2700});
ESSAY('e-freedom','politics','Libertatea și limitele ei','Concepte utile: libertate negativă / pozitivă (Berlin), principiul vătămării (Mill), contract social (Locke, Rousseau). Argument: libertatea are nevoie de limite pentru a fi protejată pentru toți.');
ESSAY('e-duty','morals','Datorie sau consecințe în evaluarea morală?','Concepte: datorie, imperativ categoric (Kant), utilitate, fericire generală (Mill). Contraargument tipic: rigiditatea regulilor în situații-limită.');
ESSAY('e-knowledge','knowledge','Rațiune și experiență în cunoaștere','Concepte: raționalism (Descartes), empirism (Locke, Hume), a priori / a posteriori (Kant). Kant ca sinteză: „concepte fără intuiții sunt goale, intuiții fără concepte sunt oarbe”.');
ESSAY('e-meaning','human','Omul își construiește propriul sens al vieții','Concepte: esență și existență (Sartre), libertate și responsabilitate, natură umană (Aristotel). Contraargument: natura comună și contextul social limitează alegerile.');
ESSAY('e-justice','politics','Dreptatea ca echitate','Concepte: văl al ignoranței, poziție originară (Rawls), stat minimal, drepturi (Nozick). Contraargument: redistribuirea poate încălca drepturile individuale.');

const chapters=[
 {id:'human',title:'Omul',lesson:lesson('Tema Omul analizează natura umană, condiția umană, libertatea și sensul vieții. Esențialiștii (Aristotel) vorbesc despre o natură umană comună; existențialiștii (Sartre) afirmă că omul se definește prin alegeri.',['Aristotel: omul — animal politic (rațional).','Pascal: „trestie gânditoare”.','Sartre: existența precede esența; omul e condamnat să fie liber.','Determinismul contestă libertatea voinței.'],[],'Sartre: lașul nu se naște laș, ci devine laș prin faptele sale.')},
 {id:'morals',title:'Morala',lesson:lesson('Teoriile etice răspund la întrebarea „ce face o acțiune bună?”: etica virtuții (Aristotel), etica datoriei (Kant) și utilitarismul (Bentham, Mill). Problemele aplicate cer compararea criteriilor: caracter, intenție, consecințe.',['Aristotel: virtutea — cale de mijloc, formată prin obișnuință.','Kant: acțiune din datorie; imperativul categoric; omul — scop în sine.','Mill: cea mai mare fericire; plăceri superioare și inferioare.','Relativismul moral neagă criteriile universale.'],[],'Negustorul onest din interes acționează conform datoriei, nu din datorie.')},
 {id:'politics',title:'Politica',lesson:lesson('Filosofia politică discută originea și legitimitatea statului (contractul social), libertatea, dreptatea și egalitatea. Teoriile clasice (Hobbes, Locke, Rousseau) și contemporane (Rawls, Nozick, Berlin) oferă răspunsuri diferite.',['Hobbes: starea naturală — război al tuturor împotriva tuturor.','Locke: drepturi naturale; guvern prin consimțământ; drept de rezistență.','Rousseau: voința generală.','Rawls: vălul ignoranței; Nozick: statul minimal; Berlin: libertate negativă/pozitivă.'],[],'Montesquieu: separarea puterilor în stat.')},
 {id:'knowledge',title:'Cunoașterea',lesson:lesson('Teoria cunoașterii întreabă care sunt sursele, limitele și criteriile cunoașterii. Raționalismul (Descartes) și empirismul (Locke, Hume) sunt sintetizate de Kant; teoriile adevărului sunt corespondența, coerența și pragmatismul.',['Descartes: îndoiala metodică, cogito.','Locke: tabula rasa; Hume: cauzalitatea din obișnuință.','Kant: cunoașterea începe cu experiența, dar are forme a priori.','Popper: falsificabilitatea ca criteriu al științei.'],[],'Platon: mitul peșterii — de la umbre la Idei.')},
 {id:'revision',title:'Simulări și recapitulare',lesson:lesson('Simularea respectă structura probei: Subiectul I (10 itemi × 3p), Subiectul al II-lea (cerințe pe un text), Subiectul al III-lea (eseu argumentativ), câte 30 de puncte, plus 10 puncte din oficiu, în 3 ore.',['Leagă fiecare filosof de conceptele și lucrările lui.','La text, răspunde cu informații din text, apoi explică.','Argumentul are premise, concluzie și legătură logică.','Eseul cere teză, concepte, argument, contraargument și concluzie.'],[],'Nota estimată = (punctaj + 10) / 10.')}
];

export default {
 schema:'mypocket-exam-bank/v1',country:'RO',exam:'bac',subject:'philosophy',language:'ro',
 title:'Bacalaureat — Filosofie (profil umanist)',status:'review-pending',track:'umanist',
 source:'https://www.edu.ro/bacalaureat',
 official:[{type:'page',url:'https://subiecte.edu.ro/'}],
 notice:'Itemi și texte ORIGINALE de antrenament (sinteze ale ideilor filosofilor), după structura orientativă a probei E. d) Filosofie. Logica, Psihologia, Economia și Sociologia au programe separate.',
 simulation:{minutes:180,office:10,formulaSheet:false,parts:[
  {id:'I',label:'Subiectul I · 30 de puncte (10 × 3p)',points:3,take:10,types:['single']},
  {id:'II',label:'Subiectul al II-lea · 30 de puncte (cerințe pe text)',take:5,passage:true,passageItems:5,types:['open']},
  {id:'III',label:'Subiectul al III-lea · 30 de puncte (eseu argumentativ)',take:1,types:['open']}
 ]},
 passages,chapters,items
};
