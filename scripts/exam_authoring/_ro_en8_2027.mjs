// ONE fixed original training paper, mapped to the reviewed CNCE 2027 model.
// No reproduction of the copyrighted Sântimbreanu/Stermin model texts.
import {RO_LITERATURE_STUDY} from './_ro_literature_study.mjs';
import {RO_EXAM_2027_SOURCES} from '../../exam_bibliography_data.mjs';
const goe=RO_LITERATURE_STUDY.find(r=>r.id==='goe');
export const en2027Passage={
 title:'Două texte pentru antrenament — D-l Goe / Învățarea prin verificare',kind:'mixed',
 text:'TEXTUL 1 — fragment autentic, I. L. Caragiale, D-l Goe (operă în domeniul public)\n'+goe.sample+'\nSursa: '+goe.provenance.source+'\n'+goe.provenance.editorial+'\n\nTEXTUL 2 — Învățarea prin verificare. Text explicativ original pentru antrenament, nu fragment atribuit unui autor literar.\nÎntr-un atelier de lectură, elevii lucrează în perechi. Mai întâi, fiecare citește un fragment și notează o întrebare despre un cuvânt necunoscut. Apoi, partenerii caută forma corectă într-un dicționar și compară rezultatul cu presupunerea inițială. Dicționarul este pe masa comună, lângă fereastră.\nCoordonatoarea atelierului le cere să explice cum au ajuns la răspuns, nu doar să anunțe soluția. Ea ascultă ambele explicații înainte de a interveni. O greșeală poate deveni un punct de plecare pentru învățare dacă este recunoscută și verificată. La sfârșit, fiecare pereche scrie pe o fișă ce ar schimba în răspunsul inițial. Atelierul nu premiază răspunsul cel mai rapid, ci explicația susținută prin dovezi.',
 components:[{kind:'literary',author:goe.provenance.author,work:goe.provenance.work,source:goe.provenance.source,rights:'public-domain-work'},{kind:'training',title:'Învățarea prin verificare',rights:'original-training'}]
};
const prefix='ro-en8-r-2027-',passage='en2027-pair';
const rows=[];
function single(n,chapter,part,prompt,choices,explanation){rows.push({id:prefix+n,type:'single',chapter,part,difficulty:2,time:150,points:2,passage,prompt,choices,correct:0,explanation})}
function open(n,chapter,part,prompt,rubric,explanation){rows.push({id:prefix+n,type:'open',chapter,part,difficulty:2,time:n==='s2'?2400:300,passage,prompt,barem:rubric.map(([text,points])=>({text,points})),points:rubric.reduce((s,r)=>s+r[1],0),explanation})}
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
export const en2027Items=rows;
export const en2027Simulation={minutes:120,office:10,formulaSheet:false,referenceSession:2027,coverage:'one-original-training-paper',
 parts:[{id:'I.A',label:'Subiectul I · Partea I · Lectură · 38 p',take:9,itemIds:rows.filter(x=>x.part==='I.A').map(x=>x.id)},
 {id:'I.B',label:'Subiectul I · Partea a II-a · Limbă · 32 p',take:8,itemIds:rows.filter(x=>x.part==='I.B').map(x=>x.id)},
 {id:'II',label:'Subiectul al II-lea · Redactare · 20 p',take:1,itemIds:[prefix+'s2']}]
};
export const en2027Curriculum={referenceSession:2027,programme:RO_EXAM_2027_SOURCES.enProgramme,methodology:RO_EXAM_2027_SOURCES.enMethodology,model:RO_EXAM_2027_SOURCES.enModel,marking:RO_EXAM_2027_SOURCES.enMarking,coverage:'partial',unsupported:['secții cu predare în limba maghiară','variante complete pentru toate tipurile de text','sesiuni ulterioare neverificate']};
