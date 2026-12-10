// ONE fixed original training paper, mapped to the reviewed CNCE 2027 model.
// No reproduction of the copyrighted Sântimbreanu/Stermin model texts.
import {RO_LITERATURE_STUDY} from './_ro_literature_study.mjs';
import {RO_FRAGMENTS} from './_ro_fragments.mjs';
import {RO_EXAM_2027_SOURCES} from '../../exam_bibliography_data.mjs';
const goe=RO_LITERATURE_STUDY.find(r=>r.id==='goe');
export const en2027Passage={
 title:'Două texte pentru antrenament — D-l Goe / Învățarea prin verificare',kind:'mixed',
 text:'TEXTUL 1 — fragment autentic, I. L. Caragiale, D-l Goe (operă în domeniul public)\n'+goe.sample+'\nSursa: '+goe.provenance.source+'\n'+goe.provenance.editorial+'\n\nTEXTUL 2 — Învățarea prin verificare. Text explicativ original pentru antrenament, nu fragment atribuit unui autor literar.\nÎntr-un atelier de lectură, elevii lucrează în perechi. Mai întâi, fiecare citește un fragment și notează o întrebare despre un cuvânt necunoscut. Apoi, partenerii caută forma corectă într-un dicționar și compară rezultatul cu presupunerea inițială. Dicționarul este pe masa comună, lângă fereastră.\nCoordonatoarea atelierului le cere să explice cum au ajuns la răspuns, nu doar să anunțe soluția. Ea ascultă ambele explicații înainte de a interveni. O greșeală poate deveni un punct de plecare pentru învățare dacă este recunoscută și verificată. La sfârșit, fiecare pereche scrie pe o fișă ce ar schimba în răspunsul inițial. Atelierul nu premiază răspunsul cel mai rapid, ci explicația susținută prin dovezi.',
 components:[{kind:'literary',author:goe.provenance.author,work:goe.provenance.work,source:goe.provenance.source,rights:'public-domain-work'},{kind:'training',title:'Învățarea prin verificare',rights:'original-training'}]
};
const prefix='ro-en8-r-2027-',prefixB='ro-en8-r-2027b-',passage='en2027-pair',passageB='en2027-pair-b';
const rows=[];
function single(n,chapter,part,prompt,choices,explanation,pre=prefix,pass=passage){rows.push({id:pre+n,type:'single',chapter,part,difficulty:2,time:150,points:2,passage:pass,prompt,choices,correct:0,explanation})}
function open(n,chapter,part,prompt,rubric,explanation,pre=prefix,pass=passage){rows.push({id:pre+n,type:'open',chapter,part,difficulty:2,time:String(n).startsWith('s')?2400:300,passage:pass,prompt,barem:rubric.map(([text,points])=>({text,points})),points:rubric.reduce((s,r)=>s+r[1],0),explanation})}
const norm=['Norme de exprimare, punctuație și ortografie: cel mult o greșeală; numai dacă este îndeplinită cerința de conținut.',1];
open('a1','reading','I.A','I.A.1. Completează: Goe călătorește spre ___, iar biletul este pus sub ___.',[
 ['Destinația: București.',1],['Locul biletului: sub pamblică (panglică).',1]
],'Ambele informații sunt explicite în textul 1; se acceptă transcrierea sau formularea echivalentă.');
single('a2','reading','I.A','I.A.2. Ce efect produce corectura „Mariner...” în textul 1?',[
 'Contrastează cu siguranța copilului, fiind tot o formă greșită.','Demonstrează că Goe cunoaște forma normată.','Corectează o greșeală a naratorului.','Arată că trenul a plecat deja.'
],'Naratorul folosește forma „marinar”; greșeala sigură pe sine a lui Goe susține comicul.');
single('a3','reading','I.A','I.A.3. Unde se află dicționarul din textul 2?',[
 'Pe masa comună, lângă fereastră.','Pe peron, lângă bagaje.','În rucsacul coordonatoarei.','Într-un dulap încuiat.'
],'Textul 2 precizează direct locul dicționarului.');
single('a4','reading','I.A','I.A.4. De ce solicită coordonatoarea explicarea răspunsului?',[
 'Pentru a urmări verificarea și folosirea dovezilor.','Pentru a premia numai rapiditatea.','Pentru a evita consultarea dicționarului.','Pentru a asculta un singur elev.'
],'Ultimul enunț și cerința de a explica demersul pun dovezile înaintea rapidității.');
open('a5','reading','I.A','I.A.5. Notează A sau F pentru fiecare afirmație: (1) Goe așteaptă pe peron. (2) Copilul propune forma corectă „marinar”. (3) Bunica îl sărută după corectură. (4) La atelier, elevii lucrează singuri tot timpul. (5) Partenerii consultă un dicționar. (6) Este premiat răspunsul cel mai rapid.',[
 ['(1) A',1],['(2) F',1],['(3) A',1],['(4) F',1],['(5) A',1],['(6) F',1]
],'Cheia este A, F, A, F, A, F. Un singur răspuns pentru fiecare afirmație; două variante la aceeași afirmație: 0 p.');
open('a6','reading','I.A','I.A.6. Precizează în minimum două enunțuri o trăsătură a tiparului dialogat din textul 1 și ilustreaz-o cu o secvență.',[
 ['Precizarea trăsăturii: de exemplu alternarea replicilor.',2],['Ilustrare printr-o secvență exactă relevantă din dialog.',2],['Cel mult o greșeală de ortografie/punctuație.',1],['Minimum două enunțuri.',1]
],'Se poate explica succesiunea întrebării „Da’ cum?” și a răspunsului „Marinal...”. Nu confunda autorul cu personajul care rostește replica.');
open('a7','reading','I.A','I.A.7. Compară, în minimum 30 de cuvinte, atitudinea adultelor din textul 1 și a coordonatoarei din textul 2 față de greșeală, valorificând câte o secvență din fiecare text.',[
 ['O asemănare sau o deosebire explicită între atitudini.',2],['Prezentarea atitudinii din textul 1, prin secvență relevantă.',1],['Prezentarea atitudinii din textul 2, prin secvență relevantă.',1],norm,['Minimum 30 de cuvinte; se punctează numai dacă există comparare.',1]
],'Bunica răsplătește cu afecțiune o corectură greșită; coordonatoarea cere explicații și verificare. Parafrazarea adecvată este acceptată: citarea nu este obligatorie.');
open('a8','reading','I.A','I.A.8. Crezi că recunoașterea unei greșeli ajută la învățare? Motivează în 50–100 de cuvinte, valorificând textul 2.',[
 ['Un răspuns clar la întrebare.',1],['Motivarea răspunsului printr-un argument adecvat.',1],['Valorificarea adecvată a textului: prima observație relevantă.',1],['Dezvoltarea valorificării (de exemplu verificarea și rescrierea fișei); pentru încercare: doar punctul anterior.',1],norm,['50–100 de cuvinte, numai dacă se răspunde la întrebare.',1]
],'Un răspuns posibil leagă recunoașterea erorii de consultarea dicționarului și revizuirea fișei; sunt acceptate și alte opinii motivate.');
open('a9','reading','I.A','I.A.9. Asociază textul 2 cu un text literar citit, prezentând în 50–100 de cuvinte o valoare comună, prin câte o secvență relevantă din fiecare text.',[
 ['Numirea unei valori din textul dat, de exemplu respectul pentru cunoaștere.',1],['Titlul și autorul unui text literar ales pertinent.',1],['O referire relevantă la textul dat, care susține valoarea.',1],['O referire relevantă la textul literar, legată de aceeași valoare; dacă prezentarea este doar încercată: cel mult unul dintre aceste două puncte.',1],norm,['50–100 de cuvinte, numai dacă este dezvoltat subiectul.',1]
],'Poți alege un episod despre școală din Amintiri din copilărie de Ion Creangă, dacă explici valoarea comună și susții asocierea pe secvențe reale. Nu se impune un titlu unic.');
single('b1','grammar','I.B','I.B.1. În care serie ambele cuvinte conțin diftong?',[
 '„paie”, „poartă”','„tren”, „costum”','„peron”, „bilet”','„dicționar”, „fragment”'
],'În „paie” apare grupul semivocală + vocală „ie”, iar în „poartă”, „oa”.');
single('b2','vocabulary','I.B','I.B.2. Cuvintele „nepoțel” și „învățare” sunt formate prin:',[
 'derivare, ambele','compunere, ambele','conversiune, ambele','compunere, apoi conversiune'
],'„Nepoțel” are sufixul diminutival -el; „învățare” se formează de la verb cu sufixul -re.');
single('b3','vocabulary','I.B','I.B.3. În context, „un punct de plecare pentru învățare” înseamnă:',[
 'o ocazie de a începe un demers de învățare','locul de plecare al trenului','o notă acordată automat','o destinație de călătorie'
],'Expresia este folosită figurat pentru începutul unui proces de învățare, nu pentru o călătorie.');
single('b4','vocabulary','I.B','I.B.4. În care pereche cuvintele evidențiate sunt omonime?',[
 'Am scris cu un TOC. / Pantoful are TOC înalt.','Un copil CALM. / Un elev LINIȘTIT.','Un text LUNG. / Un text SCURT.','Citesc o CARTE. / Răsfoiesc aceeași CARTE.'
],'„Toc” (instrument de scris) și „toc” (parte a pantofului) au aceeași formă și sensuri fără legătură.');
open('b5','grammar','I.B','I.B.5. Precizează valoarea morfologică a verbului „a fi” în: (1) „Dicționarul este pe masa comună.” (2) „Goe este nerăbdător.” (3) „Ar fi citit explicația.”',[
 ['(1) verb predicativ — sensul „se află”.',2],['(2) verb copulativ — intră în predicatul nominal.',2],['(3) verb auxiliar — intră în condiționalul-optativ perfect.',2]
],'Nu este suficient răspunsul generic „verb”; trebuie precizată fiecare valoare. Ultimele două enunțuri sunt exemple originale, nu citate din Caragiale.');
open('b6','grammar','I.B','I.B.6. Scrie (1) o propoziție negativă cu un pronume personal, persoana a III-a singular, în genitiv și (2) un enunț exclamativ în care „acolo” este atribut.',[
 ['(1) Propoziție negativă.',1],['(1) Pronume personal III singular în genitiv.',1],['(1) Exprimare, ortografie și punctuație fără greșeli; numai dacă ambele cerințe sunt respectate.',1],['(2) Enunț exclamativ.',1],['(2) „acolo” este atribut.',1],['(2) Exprimare, ortografie și punctuație fără greșeli; numai dacă ambele cerințe sunt respectate.',1]
],'Exemple originale: „Nu cunosc părerea lui.” și „Ce frumoasă este casa de acolo!”. Sunt acceptate alte enunțuri corecte.');
open('b7','grammar','I.B','I.B.7. Din enunțul original „Am recitit pagina pe care ai indicat-o după ce ai verificat răspunsul.”, transcrie două subordonate de feluri diferite și precizează felul fiecăreia.',[
 ['„pe care ai indicat-o” — transcrierea delimitată corect.',1],['Propoziție subordonată atributivă.',2],['„după ce ai verificat răspunsul” — transcrierea corectă.',1],['Propoziție subordonată circumstanțială de timp.',2]
],'Atributiva determină substantivul „pagina”; temporala indică momentul verificării în raport cu acțiunea de indicare.');
open('b8','grammar','I.B','I.B.8. Alege formele corecte și rescrie enunțul: „Nu mai fă / face presupuneri, bunic-ule / bunicule, despre toți copii / copiii care / cărora le-ai oferit felii din prăjiturea / prăjitura făcută / făcute ieri!”',[
 ['face',1],['bunicule',1],['copiii',1],['cărora',1],['prăjitura',1],['făcută',1]
],'Cheie: „Nu mai face presupuneri, bunicule, despre toți copiii cărora le-ai oferit felii din prăjitura făcută ieri!”. Se verifică imperativul negativ, vocativul, articularea, dativul și acordul.');
open('s2','writing','II','II. Scrie minimum 150 de cuvinte despre un mesaj/o semnificație a fragmentului D-l Goe. Precizează mesajul și tema, prezintă două elemente narative, interpretează două secvențe și justifică o emoție a unui personaj. Fără titlu sau motto.',[
 ['Precizarea mesajului sau a semnificației.',1],['Precizarea temei.',1],['Prezentarea primului element narativ: observație relevantă.',1],['Dezvoltarea primului element narativ (pentru prezentare schematică: numai punctul anterior).',1],['Prezentarea celui de-al doilea element narativ: observație relevantă.',1],['Dezvoltarea celui de-al doilea element narativ (pentru prezentare schematică: numai punctul anterior).',1],['Interpretarea primei secvențe: observație relevantă.',1],['Dezvoltarea interpretării primei secvențe (pentru încercare: numai punctul anterior).',1],['Interpretarea celei de-a doua secvențe: observație relevantă.',1],['Dezvoltarea interpretării celei de-a doua secvențe (pentru încercare: numai punctul anterior).',1],['Menționarea unei emoții/unui sentiment al personajului.',1],['Justificarea emoției/sentimentului pe text.',1],
 ...['Paragrafe marcate corect.','Coerență în totalitate.','Proprietatea termenilor: cel mult două greșeli.','Corectitudine gramaticală: cel mult o greșeală.','Claritate a ideilor în totalitate.','Ortografie: cel mult o greșeală.','Punctuație: cel mult două greșeli.','Lizibilitate.'].map(t=>[t+' Numai dacă textul are minimum 150 de cuvinte și dezvoltă subiectul.',1])
],'O direcție posibilă: educația nu se reduce la laudă și indulgență. Analizează contrastul dintre situația școlară a copilului și recompensa promisă, dialogul și corecturile greșite. Nerăbdarea este susținută de tonul de comandă; nu inventa citate. Barem de antrenament pentru autoevaluare, nu corectare automată sau notă oficială.');
// ——— Varianta 2: a doua lucrare fixă (aceeași structură, texte noi) ———
const bubico=RO_FRAGMENTS.bubico;
export const en2027PassageB={
 title:'Două texte pentru antrenament — Bubico / Muzeul din sertar',kind:'mixed',
 text:'TEXTUL 1 — fragment autentic, I. L. Caragiale, Bubico (operă în domeniul public)\n'+bubico.text.replaceAll('\\\\n','\n')+'\nSursa: '+bubico.source+'\nFragment din corpusul public, cu omisiuni marcate prin [...]; nu este o ediție critică.\n\nTEXTUL 2 — Muzeul din sertar. Text explicativ original pentru antrenament, nu fragment atribuit unui autor literar.\nÎntr-o clasă de gimnaziu, un profesor de istorie a propus un experiment: fiecare elev să aducă un obiect mic, încăput într-un sertar de birou, care să spună o poveste din viața familiei lui. Sertarul a fost golit, curățat și transformat într-o vitrină, cu o singură etichetă scrisă de mână pentru fiecare obiect.\nLa început, obiectele au părut mărunte: un chepeng de ceainic, un bilet de tren păstrat într-o carte, o mănușă de lucru de mărimea unei palme de copil. Fiecare etichetă avea însă două rânduri: ce este obiectul și de ce a fost ales. Când vizitatorii — elevi de la alte clase și părinți — citeau acele două rânduri, obiectele își schimbau înțelesul. Un bilet de tren devenea o călătorie; o mănușă devenea o meserie.\nMuzeul nu are încălzire proprie, paznic sau casă de bilete. Are un registru în care fiecare vizitator scrie ce obiect a privit mai mult timp. La sfârșitul lunii, clasa citește registrul și discută de ce unele povești rămân în minte mai mult decât altele. Astfel, muzeul din sertar nu colectează obiecte, ci felul în care oamenii le privesc.',
 components:[{kind:'literary',author:bubico.author,work:bubico.work,source:bubico.source,rights:'public-domain-work'},{kind:'training',title:'Muzeul din sertar',rights:'original-training'}]
};
single('a1','reading','I.A','I.A.1. Completează: călătorul urcă în tren la ora ___ , iar cățelul se numește ___ .',[
 'nouă ceasuri și nouă minute / Bubico','opt fără zece / Bobi','zece și jumătate / Azorel','șase minute / Rex'
],'Textul 1 deschide cu „Nouă ceasuri și nouă minute... Peste șase minute pleacă trenul”, iar numele cățelului este repetat de cocoană.',prefixB,passageB);
single('a2','reading','I.A','I.A.2. Ce face călătorul imediat ce intră în vagon?',[
 'Trece prin coridor, căutând un compartiment comod.','Își aprinde o țigaretă.','Îl întreabă pe conductor despre orar.','Deschide panerașul cocoanei.'
],'„Trec de colo până colo prin coridor, să văz în care compartiment aș găsi un loc mai comod” — căutarea locului precede orice altă acțiune.',prefixB,passageB);
single('a3','reading','I.A','I.A.3. Unde păstrează cocoana cățelul când acesta se liniștește?',[
 'Într-un paneraș lângă ea, acoperit cu un tărtănaș de lână.','Într-o cușcă de metal.','Sub scaunul din față.','În bagajul de pe raft.'
],'„își retrage capul în paneraș, unde i-l acopere iar cocoana cu un tărtănaș de lână roșie” — locul și acoperământul sunt explicite.',prefixB,passageB);
single('a4','reading','I.A','I.A.4. De ce are nevoie călătorul de chibrituri?',[
 'Vrea să-și aprindă o țigaretă și a uitat chibriturile acasă.','Vrea să aprindă lampa compartimentului.','Vrea să se uite la ceasul de perete.','Vrea să scrie o scrisoare în tren.'
],'„am uitat să-mi iau chibrituri” — îi trebuie ca să-și aprindă țigarea, după ce vede că își aprinde și cocoana.',prefixB,passageB);
open('a5','reading','I.A','I.A.5. Notează A sau F pentru fiecare afirmație: (1) Trenul pleacă la șase minute după ce călătorul își ia biletul. (2) Cocoana îl mustră aspru pe Bubico când latră. (3) Bubico reacționează când călătorul se apropie de cocoană. (4) Cocoana spune despre Bubico că este deștept. (5) În textul 2, muzeul este găzduit de o sală de expoziție a orașului. (6) Fiecare obiect din muzeu are o etichetă cu două rânduri.',[
 ['(1) A',1],['(2) F',1],['(3) A',1],['(4) A',1],['(5) F',1],['(6) A',1]
],'Cheia este A, F, A, A, F, A. Cocoana îl alintă („șezi mumos”), nu îl mustră; muzeul stă într-un sertar de birou din clasă, nu într-o sală a orașului. Un singur răspuns pentru fiecare afirmație; două variante la aceeași afirmație: 0 p.',prefixB,passageB);
open('a6','reading','I.A','I.A.6. Precizează, în minimum două enunțuri, o trăsătură a cocoanei și ilustreaz-o cu o secvență din text.',[
 ['Precizarea trăsăturii: de exemplu atașamentul exagerat față de cățel sau lipsa de observație față de ceilalți călători.',2],['Ilustrare printr-o secvență reală relevantă: alintarea cu „mumos”, acoperirea cățelului sau vorbirea despre el ca despre un om.',2],['Cel mult o greșeală de ortografie/punctuație.',1],['Minimum două enunțuri.',1]
],'Se acceptă orice trăsătură susținută de o secvență efectiv prezentă. Nu confunda autorul cu naratorul care o ironizează pe cocoană.',prefixB,passageB);
open('a7','reading','I.A','I.A.7. Compară, în minimum 30 de cuvinte, atitudinea călătorului față de Bubico (textul 1) cu cea a elevilor față de obiectele mărunte (textul 2), valorificând câte o secvență din fiecare text.',[
 ['O asemănare sau o deosebire explicită între atitudini.',2],['Prezentarea atitudinii din textul 1, prin secvență relevantă.',1],['Prezentarea atitudinii din textul 2, prin secvență relevantă.',1],norm,['Minimum 30 de cuvinte; se punctează numai dacă există comparare.',1]
],'Călătorul respinge cățelul („javră”, „antipatic”); elevii acordă atenție obiectelor mărunte și le redau povestea. Parafrazarea adecvată este acceptată: citarea nu este obligatorie.',prefixB,passageB);
open('a8','reading','I.A','I.A.8. Crezi că obiectele mărunte pot păstra amintiri? Motivează în 50–100 de cuvinte, valorificând textul 2.',[
 ['Un răspuns clar la întrebare.',1],['Motivarea răspunsului printr-un argument adecvat.',1],['Valorificarea adecvată a textului: prima observație relevantă.',1],['Dezvoltarea valorificării (de exemplu eticheta cu două rânduri sau registrul vizitatorilor); pentru încercare: doar punctul anterior.',1],norm,['50–100 de cuvinte, numai dacă se răspunde la întrebare.',1]
],'Un răspuns posibil leagă amintirea de povestea atașată obiectului (biletul devine o călătorie); sunt acceptate și alte opinii motivate.',prefixB,passageB);
open('a9','reading','I.A','I.A.9. Asociază textul 2 cu un text literar citit, prezentând în 50–100 de cuvinte o valoare comună, prin câte o secvență relevantă din fiecare text.',[
 ['Numirea unei valori din textul dat, de exemplu atenția pentru lucrurile mărunte.',1],['Titlul și autorul unui text literar ales pertinent.',1],['O referire relevantă la textul dat, care susține valoarea.',1],['O referire relevantă la textul literar, legată de aceeași valoare; dacă prezentarea este doar încercată: cel mult unul dintre aceste două puncte.',1],norm,['50–100 de cuvinte, numai dacă este dezvoltat subiectul.',1]
],'Poți asocia textul cu o povestire despre obiecte și amintiri dintr-o operă citită, de exemplu un episod din Amintiri din copilărie, dacă susții valoarea comună pe secvențe reale. Nu se impune un titlu unic.',prefixB,passageB);
single('b1','grammar','I.B','I.B.1. În care serie ambele cuvinte conțin diftong?',[
 '„fereastră”, „ceainic”','„muzeu”, „etichetă”','„registru”, „vitrină”','„bilet”, „mănușă”'
],'În „fereastră” apare diftongul „ea”, iar în „ceainic” pe „ai”. În „etichetă”, „i” din „ti” este vocală în silabă proprie, nu semivocală în diftong.',prefixB,passageB);
single('b2','vocabulary','I.B','I.B.2. Cuvintele „expoziție” și „etichetare” sunt formate prin:',[
 'derivare, ambele','compunere, ambele','derivare, apoi compunere','conversiune, ambele'
],'„Expoziție” se formează de la verbul „a expune” cu sufixul -iție; „etichetare” de la substantivul „etichetă” cu sufixul -are. Ambele sunt derivate.',prefixB,passageB);
single('b3','vocabulary','I.B','I.B.3. În context, „obiectele își schimbau înțelesul” înseamnă:',[
 'capătă semnificație nouă prin povestea scrisă pe etichetă','sunt mutate într-o altă vitrină','sunt vândute la un târg de carte','își schimbă culoarea în timp'
],'Textul explică: când vizitatorii citesc cele două rânduri, „un bilet de tren devenea o călătorie; o mănușă devenea o meserie”.',prefixB,passageB);
single('b4','vocabulary','I.B','I.B.4. În care pereche cuvintele evidențiate sunt omonime?',[
 'Am scris la BANCĂ în clasă. / Am depus banii la BANCĂ.','Un copil CALM. / Un elev LINIȘTIT.','Un text LUNG. / Un text SCURT.','Am citit POVESTEA. / Am scris POVESTEA.'
],'„Bancă” (pupitru școlar) și „bancă” (instituție financiară) au aceeași formă și sensuri fără legătură. Celelalte perechi sunt sinonime sau contexte ale aceluiași sens.',prefixB,passageB);
open('b5','grammar','I.B','I.B.5. Precizează valoarea morfologică a verbului „a fi” în: (1) „Trenul este în mers.” (2) „Eticheta este scrisă de mână.” (3) „Ar fi rămas în cabinet.”',[
 ['(1) verb predicativ — sensul „se află”.',2],['(2) verb copulativ — intră în predicatul nominal.',2],['(3) verb auxiliar — intră în condiționalul-optativ perfect.',2]
],'Nu este suficient răspunsul generic „verb”; trebuie precizată fiecare valoare. Cele trei enunțuri sunt exemple originale, nu citate din Caragiale.',prefixB,passageB);
open('b6','grammar','I.B','I.B.6. Scrie (1) o propoziție negativă cu un pronume personal, persoana a III-a plural, în dativ și (2) un enunț exclamativ în care „de acolo” este complement circumstanțial de loc.',[
 ['(1) Propoziție negativă.',1],['(1) Pronume personal III plural în dativ.',1],['(1) Exprimare, ortografie și punctuație fără greșeli; numai dacă ambele cerințe sunt respectate.',1],['(2) Enunț exclamativ.',1],['(2) „de acolo” este complement circumstanțial de loc.',1],['(2) Exprimare, ortografie și punctuație fără greșeli; numai dacă ambele cerințe sunt respectate.',1]
],'Exemple originale: „Nu li s-a spus încă elevilor nimic.” și „Ce frumos se vede lacul de acolo!”. Sunt acceptate alte enunțuri corecte.',prefixB,passageB);
open('b7','grammar','I.B','I.B.7. Din enunțul original „Când am citit etichetele, am înțeles de ce colegii mei aleseseră tocmai acele obiecte.”, transcrie două subordonate de feluri diferite și precizează felul fiecăreia.',[
 ['„Când am citit etichetele” — transcrierea delimitată corect.',1],['Propoziție subordonată circumstanțială de timp.',2],['„de ce colegii mei aleseseră tocmai acele obiecte” — transcrierea corectă.',1],['Propoziție subordonată completivă directă (interogativ indirectă).',2]
],'Temporala indică momentul înțelegerii; completivă directă răspunde la întrebarea „am înțeles ce?”, cu formă interogativă indirectă.',prefixB,passageB);
open('b8','grammar','I.B','I.B.8. Alege formele corecte și rescrie enunțul: „Nu mai muta / mută etichetele acestea / acestor de pe obiectele pe care le / li le-am numerotat, pentru că registrul cel mai / cea mai nou / nouă s-ar putea / s-a putut încurca!”',[
 ['muta',1],['acestea',1],['le-am',1],['cel mai',1],['nou',1],['s-ar putea',1]
],'Cheie: „Nu mai muta etichetele acestea de pe obiectele pe care le-am numerotat, pentru că registrul cel mai nou s-ar putea încurca!”. Se verifică infinitivul după „nu mai”, pronumele demonstrativ, acordul în genitive și condiționalul.',prefixB,passageB);
open('s2','writing','II','II. Scrie minimum 150 de cuvinte despre un mesaj/o semnificație a fragmentului Bubico. Precizează mesajul și tema, prezintă două elemente narative, interpretează două secvențe și justifică o emoție a unui personaj. Fără titlu sau motto.',[
 ['Precizarea mesajului sau a semnificației.',1],['Precizarea temei.',1],['Prezentarea primului element narativ: observație relevantă.',1],['Dezvoltarea primului element narativ (pentru prezentare schematică: numai punctul anterior).',1],['Prezentarea celui de-al doilea element narativ: observație relevantă.',1],['Dezvoltarea celui de-al doilea element narativ (pentru prezentare schematică: numai punctul anterior).',1],['Interpretarea primei secvențe: observație relevantă.',1],['Dezvoltarea interpretării primei secvențe (pentru încercare: numai punctul anterior).',1],['Interpretarea celei de-a doua secvențe: observație relevantă.',1],['Dezvoltarea interpretării celei de-a doua secvențe (pentru încercare: numai punctul anterior).',1],['Menționarea unei emoții/unui sentiment al personajului.',1],['Justificarea emoției/sentimentului pe text.',1],
 ...['Paragrafe marcate corect.','Coerență în totalitate.','Proprietatea termenilor: cel mult două greșeli.','Corectitudine gramaticală: cel mult o greșeală.','Claritate a ideilor în totalitate.','Ortografie: cel mult o greșeală.','Punctuație: cel mult două greșeli.','Lizibilitate.'].map(t=>[t+' Numai dacă textul are minimum 150 de cuvinte și dezvoltă subiectul.',1])
],'O direcție posibilă: aparențele înșală — tandrețea cocoanei conviețuiește cu disconfortul celorlalți călători. Analizează contrastul dintre alintarea cățelului și furia naratorului, dialogul comic și monologul interior. Emoția (exasperarea naratorului ori atașamentul cocoanei) se justifică prin secvențe reale. Nu inventa citate. Barem de antrenament pentru autoevaluare, nu corectare automată sau notă oficială.',prefixB,passageB);
export const en2027Items=rows;
const enParts=pre=>[
 {id:'I.A',label:'Subiectul I · Partea I · Lectură · 38 p',take:9,itemIds:[1,2,3,4,5,6,7,8,9].map(n=>pre+'a'+n)},
 {id:'I.B',label:'Subiectul I · Partea a II-a · Limbă · 32 p',take:8,itemIds:[1,2,3,4,5,6,7,8].map(n=>pre+'b'+n)},
 {id:'II',label:'Subiectul al II-lea · Redactare · 20 p',take:1,itemIds:[pre+'s2']}
];
const gradeScaleEn=[[0,1],[10,2],[20,3],[30,4],[40,5],[50,6],[60,7],[70,8],[80,9],[85,10]];
const enPaper=(id,label,parts)=>({id,label,minutes:120,office:10,marks:90,total:90,gradeScale:gradeScaleEn,parts});
const enPaper1=enPaper('v1','Lucrarea 1 · D-l Goe / Învățarea prin verificare',enParts(prefix));
const enPaper2=enPaper('v2','Lucrarea 2 · Bubico / Muzeul din sertar',enParts(prefixB));
export const en2027Simulation={minutes:120,office:10,formulaSheet:false,referenceSession:2027,coverage:'two-original-training-papers',
 parts:enParts(prefix),papers:[enPaper1,enPaper2]
};
export const en2027Curriculum={referenceSession:2027,programme:RO_EXAM_2027_SOURCES.enProgramme,methodology:RO_EXAM_2027_SOURCES.enMethodology,model:RO_EXAM_2027_SOURCES.enModel,marking:RO_EXAM_2027_SOURCES.enMarking,coverage:'partial',unsupported:['secții cu predare în limba maghiară','variante complete pentru toate tipurile de text','sesiuni ulterioare neverificate']};
