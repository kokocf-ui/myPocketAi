// Republica Moldova · Examenul de absolvire a gimnaziului — Limba și literatura română (școli cu instruire în limba română).
// Bancă de antrenament după structura testelor ANCE (50 de puncte, 120 de minute):
//   12 itemi (3+2+5+5+6+4+3+2+5+2+4+4 = 45p) + 5p pentru corectitudinea limbii în întregul test.
// Texte-suport: fragmente AUTENTICE din Ion Creangă și I. L. Caragiale (domeniul public, _ro_fragments.mjs,
//   kind:'literary') și texte de antrenament originale (kind:'training'), etichetate ca atare în aplicație.
import {bankKit,lesson} from './_kit.mjs';
import {roPassage} from './_ro_fragments.mjs';
const {items,S,M,N,O,MA,OR}=bankKit('md-en9-r-');

const passages={
 nuc:{title:'Text de antrenament · „Nucul bunicului” (text original)',kind:'training',text:'În primăvara în care am împlinit zece ani, bunicul m-a chemat în fundul grădinii. Ținea în palmă o nucă încă verde și o privea de parcă ar fi fost o comoară.\n— Astăzi sădim un nuc, mi-a spus. Eu n-o să-i mănânc roadele, dar tu o să le mănânci, și copiii tăi la fel.\nAm săpat împreună o groapă adâncă. Pământul mirosea a ploaie și a ceva vechi, ca un cufăr deschis după mulți ani. Bunicul a pus nuca în groapă cu grijă, a acoperit-o cu țărână și a bătut ușor pământul cu palma, ca și cum ar fi mângâiat un cap de copil.\nAni la rând am alergat dimineața să văd dacă a răsărit ceva. Când a apărut prima frunză, am strigat atât de tare, încât s-a speriat și câinele vecinului.\nAstăzi nucul e mai înalt decât casa. Bunicul nu mai este, dar de fiecare dată când culeg nucile, simt că mâna lui aspră se odihnește pe umărul meu.'},
 zapada:{title:'Text de antrenament · „Prima zăpadă” (text original)',kind:'training',text:'Ana s-a trezit înaintea tuturor. Lumina din cameră era altfel: albă, moale, ca laptele cald. A dat perdeaua la o parte și a rămas cu gura căscată. Peste noapte, satul își schimbase hainele.\nGardurile purtau căciuli groase, iar fântâna din drum semăna cu un bătrân adormit sub o plapumă. Nicio urmă nu tulbura încă albul curții.\nAna s-a îmbrăcat în grabă, dar la ușă s-a oprit. I-a părut rău să strice frumusețea aceea liniștită. Apoi a văzut pe fereastra vecinilor fața lipită de geam a lui Mihai, prietenul ei mai mic, bolnav de o săptămână.\nAtunci a avut o idee. A ieșit în curte și, cu un băț, a scris în zăpadă, cu litere mari: „Te așteptăm să te faci bine!”. Lângă litere a făcut un om de zăpadă cu un fular roșu.\nCând s-a întors în casă, avea obrajii arși de ger, dar inima îi era caldă. Pe geamul vecinilor, Mihai zâmbea pentru prima dată după multe zile.'},
 bicicleta:{title:'Text de antrenament · „Bicicleta” (text original)',kind:'training',text:'Domnul Vasile, vecinul nostru de la etajul întâi, avea o bicicletă veche, verde, pe care n-o mai scotea din beci de când i se îmbolnăvise piciorul. Într-o zi l-am auzit spunând că o va da la fier vechi.\n— Păcat, a oftat el. Cu ea am mers la lucru treizeci de ani.\nÎn vacanță, împreună cu fratele meu, am cerut voie s-o reparăm. Lanțul era ruginit, o roată era strâmbă, iar frâna nu mai prindea deloc. Am muncit două săptămâni: am curățat, am uns, am înlocuit o spiță și am vopsit cadrul. Ne-am murdărit de ulei până la coate, dar n-am renunțat.\nÎn ultima zi am urcat bicicleta în fața blocului și l-am chemat pe domnul Vasile. S-a apropiat încet, sprijinindu-se în baston, a atins ghidonul și a sunat din clopoțel. Sunetul a răsunat limpede, ca într-o dimineață de demult.\n— Acum o poate folosi nepotul meu, a spus el cu vocea tremurândă. Mi-ați dat înapoi treizeci de ani.'},
 copilul:roPassage('copilul'),
 goe:roPassage('goe')
};

// ── Itemul 1 (3p): trei întrebări pe text, răspuns în enunțuri complete ──
const Q3=(p,qs,expl)=>O('p1-'+p,'reading','Citește textul și răspunde în enunțuri complete la întrebările:\n'+qs.map((q,i)=>(i+1)+') '+q).join('\n'),qs.map((q,i)=>['Răspuns corect, formulat în enunț complet, la întrebarea '+(i+1),1]),expl,{part:'P1',passage:p,difficulty:1,time:300});
Q3('nuc',['Ce a sădit bunicul împreună cu nepotul?','Ce vârstă avea naratorul în acea primăvară?','Cum a reacționat copilul când a apărut prima frunză?'],'Răspunsuri: au sădit un nuc; naratorul avea zece ani; a strigat atât de tare, încât s-a speriat câinele vecinului.');
Q3('zapada',['Ce schimbare a observat Ana dimineața?','De ce Mihai nu putea ieși afară?','Ce mesaj a scris Ana în zăpadă?'],'Răspunsuri: peste noapte ninsese și satul era acoperit de zăpadă; Mihai era bolnav de o săptămână; „Te așteptăm să te faci bine!”.');
Q3('bicicleta',['De ce domnul Vasile nu mai folosea bicicleta?','Cât timp au lucrat frații la reparație?','Cine urma să folosească bicicleta reparată?'],'Răspunsuri: i se îmbolnăvise piciorul; au lucrat două săptămâni; nepotul domnului Vasile.');

Q3('copilul',['Ce își închipuie copilul încălecat pe băț?','Ce făceau băieții când venea tata noaptea de la pădure?','Cum se purta tata cu băieții, deși era ostenit?'],'Răspunsuri: copilul își închipuie că este călare pe un cal „de cei mai strașnici”; băieții îl speriau pe tata sărindu-i în spate pe întuneric; tata îi prindea pe rând, îi ridica „în grindă” și îi săruta pe fiecare.');
Q3('goe',['De ce au promis cele trei dame să-l ducă pe Goe la București?','Ce poartă Goe în timp ce așteaptă trenul?','Cum spune Goe că trebuie numit costumul lui?'],'Răspunsuri: ca să nu mai rămână repetent și anul acesta; un costum de marinar și o pălărie de paie cu inscripția „le Formidable” (cu biletul sub panglică); Goe spune că se zice „mariner”.');

// ── Itemul 3 (5p): rezumat ──
const SUM=(p,words,expl)=>O('p3-'+p,'reading','Rezumă textul în '+words+' de cuvinte.',[['Respectarea succesiunii logice a evenimentelor',1],['Redarea ideilor principale (fără detalii nesemnificative)',1],['Utilizarea persoanei a III-a și a vorbirii indirecte',1],['Lipsa citatelor și a figurilor de stil din text',1],['Respectarea numărului de cuvinte indicat',1]],expl,{part:'P3',passage:p,difficulty:2,time:900});
SUM('nuc','50–55','Model: Un bunic sădește împreună cu nepotul său de zece ani un nuc. Copilul așteaptă cu nerăbdare să răsară pomul și se bucură zgomotos la apariția primei frunze. Peste ani, nucul a crescut mai înalt decât casa, iar naratorul, culegând nucile, simte prezența bunicului care nu mai trăiește.');
SUM('zapada','50–55','Model: Ana se trezește și descoperă că a nins peste noapte. Vrea să iasă, dar îl vede la geam pe Mihai, prietenul ei bolnav. Ea scrie în zăpadă un mesaj de încurajare și face un om de zăpadă. Băiatul zâmbește pentru prima dată după multe zile, iar Ana se simte fericită.');
SUM('bicicleta','65–70','Model: Domnul Vasile, un vecin bolnav, vrea să dea la fier vechi bicicleta cu care mersese la lucru treizeci de ani. Naratorul și fratele său cer voie să o repare. Timp de două săptămâni o curăță, o ung, înlocuiesc piesele și o vopsesc. Când i-o arată, bătrânul sună emoționat din clopoțel și le mulțumește, spunând că i-au redat tinerețea, iar bicicleta va fi a nepotului.');

SUM('copilul','50–55','Model: Naratorul își amintește că, în copilărie, nu îi păsa de grijile părinților. Se juca neobosit, închipuindu-și că bățul este un cal. Împreună cu frații, făcea gălăgie când mama se odihnea, îl speria pe tata întors de la pădure și se juca cu pisicile, care îi zgâriau.');
SUM('goe','50–55','Model: Ca să nu mai rămână repetent, Goe este dus de bunică, mamă și mătușă la București, de 10 Mai. Pe peron, băiatul cere nerăbdător să vină trenul. Cele trei dame îl răsfață, iar el, îmbrăcat în costum de marinar, le numește proaste când ele nu știu cum se spune costumului.');

// ── Itemul 5 (6p): opinie argumentată pe baza textului ──
const OPN=(p,claim,expl)=>O('p5-'+p,'reading','Exprimă-ți opinia, în 60–80 de cuvinte, despre afirmația: „'+claim+'” Argumentează cu trei argumente, valorificând textul și experiența proprie.',[['Atitudinea (acord/dezacord) formulată explicit',1],['Primul argument relevant',1],['Al doilea argument relevant',1],['Al treilea argument relevant',1],['Coerența textului (conectori, logică)',1],['Respectarea numărului de cuvinte',1]],expl,{part:'P5',passage:p,difficulty:3,time:900});
OPN('nuc','Cel mai valoros lucru pe care îl lăsăm celor de după noi este ceea ce construim pentru ei.','Argumente posibile: bunicul sădește un pom de care se vor bucura alții; amintirea lui trăiește prin nuc; faptele rămân mai mult decât cuvintele (exemple din viața proprie).');
OPN('zapada','Un gest mic poate aduce o bucurie mare.','Argumente posibile: mesajul Anei îl face pe Mihai să zâmbească; empatia nu costă nimic; exemple personale de gesturi de încurajare.');
OPN('bicicleta','Lucrurile vechi pot avea o valoare mai mare decât cele noi.','Argumente posibile: bicicleta poartă amintirile a treizeci de ani; reparația ei înseamnă respect pentru om; reutilizarea este utilă și ecologică.');

OPN('copilul','Copilăria este cea mai fericită vârstă a omului.','Argumente posibile: copilul nu cunoaște grijile adulților („Ce-i pasă copilului…”); jocul și imaginația transformă lucrurile simple (bățul devine cal); dragostea părinților îl ocrotește (tata îi sărută „pe fiecare”); se pot aduce și argumente pentru dezacord (fiecare vârstă are bucuriile ei).');
OPN('goe','Copiii prea răsfățați nu învață să-i respecte pe ceilalți.','Argumente posibile: Goe le jignește pe cele trei dame („sunteți proaste amândouă”), iar ele doar îl sărută; lipsa limitelor îl face poruncitor („Eu vreau să vie!”); educația cere și reguli, nu doar alint (exemple din experiența proprie).');

// ── Itemul 2 (2p): un text literar pe o temă dată + autorul ──
const TXT=(id,theme,expl)=>O(id,'writing','Numește un text literar studiat în care este abordată tema '+theme+'. Indică autorul.',[['Numirea corectă a unui text literar și a autorului lui',1],['Scrierea corectă (majuscule, ghilimele) a titlului și a numelui autorului',1]],expl,{part:'P2',difficulty:1,time:120});
TXT('p2a','copilăriei','Exemple: „Amintiri din copilărie” de Ion Creangă; „Fiind băiet păduri cutreieram” de Mihai Eminescu; „Copilăria” (orice text studiat, cu autorul corect).');
TXT('p2b','naturii','Exemple: „Revedere” de Mihai Eminescu; „Iarna pe uliță” de George Coșbuc; „Pastelurile” lui Vasile Alecsandri (de exemplu, „Iarna”).');
TXT('p2c','dragostei față de limba maternă','Exemple: „Limba noastră” de Alexei Mateevici; „În limba ta” de Grigore Vieru; „Limba noastră-i o comoară” (orice text studiat, cu autorul corect).');

// ── Itemul 4 (5p): articol de dicționar ──
const DIC=(id,article,sentence,expl)=>O(id,'vocabulary','Citește articolul de dicționar și enunțul.\nArticolul: '+article+'\nEnunțul: „'+sentence+'”\nScrie: a) numărul de sensuri ale cuvântului; b) sensul cu care este folosit cuvântul în enunț; c) un sinonim potrivit contextului; d) expresia frazeologică din articol, cu sensul ei; e) un enunț în care cuvântul să aibă sens figurat.',[['a) Numărul corect de sensuri',1],['b) Sensul corect din context',1],['c) Sinonim potrivit contextului',1],['d) Expresia și explicarea ei',1],['e) Enunț propriu cu sens figurat',1]],expl,{part:'P4',difficulty:2,time:480});
DIC('p4a','RĂDĂCÍNĂ, rădăcini, s.f. 1. Parte a plantei care o fixează în pământ și prin care se hrănește. 2. Partea prin care un dinte sau un fir de păr este fixat în țesut. 3. Fig. Origine, obârșie. ◊ Expr. A prinde rădăcini = a se stabili definitiv undeva.','Rădăcinile nucului pătrunseseră adânc sub casă.','a) trei sensuri; b) sensul 1 (partea plantei); c) sinonim contextual: „ramificațiile subterane” (se acceptă orice echivalent potrivit); d) a prinde rădăcini = a se stabili undeva; e) ex.: „Rădăcinile poporului nostru sunt vechi.”');
DIC('p4b','LUMÍNĂ, lumini, s.f. 1. Radiație care face vizibile obiectele. 2. Sursă de lumină; lampă, bec. 3. Fig. Cunoaștere, învățătură. ◊ Expr. A vedea lumina zilei = a se naște; a ieși la lumină = a deveni cunoscut.','Lumina din cameră era albă și moale.','a) trei sensuri; b) sensul 1 (radiația care face vizibile obiectele); c) sinonim: luminozitate, claritate; d) a vedea lumina zilei = a se naște (sau a ieși la lumină = a deveni cunoscut); e) ex.: „Cartea aduce lumină în mintea omului.”');
DIC('p4c','CAP, capete, s.n. 1. Partea superioară a corpului omului. 2. Fig. Minte, judecată. 3. Capăt, extremitate. 4. Conducător, șef. ◊ Expr. A-și bate capul = a se frământa, a se strădui.','A mângâiat pământul ca și cum ar fi mângâiat un cap de copil.','a) patru sensuri; b) sensul 1 (partea superioară a corpului); c) sinonim: creștet; d) a-și bate capul = a se strădui; e) ex.: „E un copil cu cap, învață repede.”');

// ── Itemul 6 (4p): anunț pe baza unei situații ──
const ANN=(id,situation,expl)=>O(id,'writing','Redactează un anunț (30–40 de cuvinte) pornind de la situația: '+situation,[['Structura anunțului (titlu/adresare, conținut, semnătură)',1],['Datele esențiale (cine, ce, unde, când)',2],['Respectarea numărului de cuvinte și a așezării în pagină',1]],expl,{part:'P6',difficulty:2,time:600});
ANN('p6a','Clasa ta organizează o acțiune de plantare a pomilor în curtea școlii, ca bunicul din textul „Nucul bunicului”.','Anunțul trebuie să conțină: titlul „ANUNȚ”, acțiunea (plantarea pomilor), locul (curtea școlii), data și ora, ce trebuie adus (mănuși, cazmale), semnătura (Consiliul elevilor/clasa a IX-a).');
ANN('p6b','Ai găsit în parcul din apropiere o bicicletă verde lăsată lângă o bancă.','Anunțul conține: titlul („Găsită bicicletă”), descrierea obiectului (verde), locul și data găsirii, modalitatea de contact (telefon), semnătura.');
ANN('p6c','Biblioteca școlii organizează o seară de lectură dedicată poeților Grigore Vieru și Mihai Eminescu.','Anunțul conține: titlul, evenimentul (seara de lectură), invitații/tema, locul (biblioteca școlii), data și ora, organizatorul.');

// ── Itemul 7 (3p): cuvântul care nu aparține câmpului semantic ──
MA('p7a','vocabulary','Asociază fiecare șir de cuvinte cu intrusul (cuvântul care NU aparține câmpului semantic al șirului).',[['școală: profesor, catalog, manual, tractor','tractor'],['iarnă: zăpadă, ger, sanie, cireșe','cireșe'],['familie: mamă, frate, bunic, ghiozdan','ghiozdan']],'Intrușii sunt cuvintele care nu țin de tema șirului: tractor (școală), cireșe (iarnă), ghiozdan (familie).',{part:'P7',difficulty:1,time:150});
MA('p7b','vocabulary','Asociază fiecare câmp semantic cu cuvântul străin de el.',[['grădină: răsad, sapă, stropitoare, tablă','tablă'],['mare: val, nisip, pescăruș, horn','horn'],['muzică: vioară, notă, melodie, cazma','cazma']],'Tabla nu ține de grădină, hornul nu ține de mare, iar cazmaua nu ține de muzică.',{part:'P7',difficulty:1,time:150});
MA('p7c','vocabulary','Identifică, pentru fiecare șir, cuvântul care nu face parte din câmpul semantic.',[['bicicletă: ghidon, pedală, lanț, aripă de pește','aripă de pește'],['carte: pagină, copertă, capitol, furculiță','furculiță'],['sănătate: medic, vitamine, odihnă, minciună','minciună']],'„Aripă de pește”, „furculiță” și „minciună” nu aparțin câmpurilor semantice ale șirurilor.',{part:'P7',difficulty:1,time:150});

// ── Itemul 8 (2p): regula de folosire a virgulei ──
const COMMA=(id,sentences,expl)=>O(id,'grammar','Explică regula de punctuație după care s-a folosit virgula în enunțurile:\n'+sentences,[['Deducerea corectă a regulii',1],['Formularea corectă a regulii',1]],expl,{part:'P8',difficulty:2,time:240});
COMMA('p8a','„Ana, vino repede afară!” / „Mihai, te așteptăm!”','Virgula desparte substantivul în vocativ (adresarea) de restul enunțului.');
COMMA('p8b','„Am curățat, am uns, am vopsit.” / „În grădină erau nuci, meri, pruni.”','Virgula desparte părțile de propoziție (sau propozițiile) aflate în enumerare, nelegate prin conjuncții.');
COMMA('p8c','„Domnul Vasile, vecinul nostru, avea o bicicletă.” / „Ana, prietena lui Mihai, a ieșit în curte.”','Virgula izolează apoziția (explicația unui substantiv) de restul propoziției.');

// ── Itemul 9 (5p): părțile de vorbire ──
const POS=(id,sentence,pairs,expl,d=2)=>MA(id,'grammar','În enunțul „'+sentence+'”, asociază fiecare cuvânt cu partea de vorbire.',pairs,expl,{part:'P9',difficulty:d,time:300});
POS('p9a','Bunicul a pus atent o nucă în groapă.',[['bunicul','substantiv'],['a pus','verb'],['atent','adverb'],['o','articol nehotărât'],['în','prepoziție']],'Bunicul — substantiv; a pus — verb (perfect compus); atent — adverb de mod (arată cum a pus); o — articol nehotărât; în — prepoziție.',3);
POS('p9b','Ea a scris repede un mesaj frumos.',[['ea','pronume personal'],['a scris','verb'],['repede','adverb'],['un','articol nehotărât'],['frumos','adjectiv']],'Ea — pronume personal; a scris — verb; repede — adverb de mod; un — articol nehotărât; frumos — adjectiv (determină substantivul „mesaj”).',2);
POS('p9c','Doi frați harnici au reparat-o ieri.',[['doi','numeral'],['frați','substantiv'],['harnici','adjectiv'],['au reparat','verb'],['ieri','adverb']],'Doi — numeral cardinal; frați — substantiv; harnici — adjectiv; au reparat — verb; ieri — adverb de timp.',2);

// ── Itemul 10 (2p): exemple pentru o regulă ortografică ──
const ORT=(id,rule,expl)=>O(id,'grammar','Scrie două enunțuri care să ilustreze regula: '+rule,[['Primul enunț ilustrează corect regula',1],['Al doilea enunț ilustrează corect regula',1]],expl,{part:'P10',difficulty:2,time:240});
ORT('p10a','„sau” (conjuncție) se scrie legat, iar „s-au” (pronume + verb auxiliar) se scrie cu cratimă.','Exemple: „Vrei mere sau pere?”; „Copiii s-au bucurat de zăpadă.” „S-au” poate fi înlocuit cu „s-a”/„se”, „sau” — cu „ori”.');
ORT('p10b','„iau” (verbul a lua) se scrie legat, iar „i-au” (pronume + verb auxiliar) se scrie cu cratimă.','Exemple: „Îmi iau ghiozdanul.”; „Prietenii i-au adus flori.” În „i-au”, „i” înseamnă „lui/ei”.');
ORT('p10c','„nea” (zăpadă) se scrie legat, iar „ne-a” (pronume + verb auxiliar) se scrie cu cratimă.','Exemple: „Nea acoperea câmpul.”; „Bunicul ne-a chemat în grădină.”');

// ── Itemul 11 (4p): text narativ ──
const NAR=(id,situation,expl)=>O(id,'writing','Scrie un text narativ (70–90 de cuvinte) pornind de la situația: '+situation,[['Respectarea situației de comunicare propuse',1],['Respectarea regulilor narațiunii (momente, timp, loc, personaje)',1],['Coerența textului',1],['Respectarea numărului de cuvinte',1]],expl,{part:'P11',difficulty:3,time:900});
NAR('p11a','o întâmplare în care ai ajutat pe cineva fără să ți se ceară.','Textul are început, desfășurare, punct culminant și final; narator la persoana I; timp și loc precizate; gestul de ajutor este centrul întâmplării.');
NAR('p11b','prima zi în care ai mers singur la școală.','Textul precizează când și unde, ce s-a întâmplat pe drum, emoțiile și finalul; se folosesc verbe de acțiune și conectori temporali.');
NAR('p11c','o întâmplare petrecută într-o zi de iarnă.','Textul are o succesiune clară a evenimentelor, personaje, dialog sau descriere scurtă, final care încheie întâmplarea.');

// ── Itemul 12 (4p): text descriptiv ──
const DES=(id,object,expl)=>O(id,'writing','Scrie un text descriptiv (60–80 de cuvinte) în care să descrii '+object+'.',[['Respectarea obiectului descrierii',1],['Respectarea regulilor descrierii (prezentare de ansamblu, detalii, impresie; epitete, comparații)',1],['Coerența textului',1],['Respectarea numărului de cuvinte',1]],expl,{part:'P12',difficulty:3,time:900});
DES('p12a','masa de lucru din camera ta','Descrierea trece de la ansamblu la detalii (obiecte de pe masă, culori, ordine), folosește epitete și comparații și se încheie cu impresia personală.');
DES('p12b','un pom din grădina sau din curtea ta','Se descriu trunchiul, coroana, frunzele, eventual fructele; figuri de stil (epitete, comparații, personificări); impresia finală.');
DES('p12c','un peisaj de iarnă văzut pe fereastră','Se pornește de la tabloul general, apoi detaliile (case, garduri, copaci acoperiți de zăpadă), cu imagini vizuale și auditive și impresia personală.');

// ── Corectitudinea limbii (5p, pentru întregul test) ──
O('l01','writing','Autoevaluează corectitudinea limbii în tot testul (ortografie, punctuație, gramatică). Bifează fiecare prag respectat.',[['Cel mult 8 greșeli',1],['Cel mult 6 greșeli',1],['Cel mult 4 greșeli',1],['Cel mult 2 greșeli',1],['Nicio greșeală',1]],'Barem ANCE: 0 greșeli = 5p; 1–2 = 4p; 3–4 = 3p; 5–6 = 2p; 7–8 = 1p; peste 8 = 0p. Punctele se acordă doar dacă au fost rezolvați itemii 1, 2, 3, 5, 6, 8, 11 și 12.',{part:'L',difficulty:2,time:300});

// ── Antrenament rapid (nu intră în simulare) ──
const T=(id,ch,prompt,choices,expl,o={})=>S(id,ch,prompt,choices,0,expl,{difficulty:1,time:60,...o});
T('t01','reading','Cine este naratorul în textul „Nucul bunicului”?',['nepotul, care povestește la persoana I','bunicul','un narator care nu participă la acțiune','câinele vecinului'],'Formele „am împlinit”, „m-a chemat” arată un narator-personaj, la persoana I.',{passage:'nuc'});
T('t02','reading','Ce figură de stil apare în „Gardurile purtau căciuli groase”?',['personificare','enumerație','antiteză','repetiție'],'Gardurilor li se atribuie o acțiune omenească (a purta căciuli) — personificare.',{passage:'zapada'});
T('t21','reading','Cine relatează întâmplările în fragmentul din „Amintiri din copilărie” de Ion Creangă?',['naratorul-personaj, care își amintește copilăria','tata','un narator care nu participă la acțiune','mama'],'„Așa eram eu la vârsta cea fericită” — naratorul vorbește la persoana I despre propria copilărie.',{passage:'copilul'});
T('t22','reading','Ce trăsătură a lui Goe reiese din replica „Mam\' mare! de ce nu mai vine?... Eu vreau să vie!”?',['nerăbdarea și obiceiul de a porunci','timiditatea','modestia','răbdarea'],'Tonul „de comandă” și „Eu vreau” arată un copil răsfățat, nerăbdător, care dă ordine adulților.',{passage:'goe'});
T('t03','reading','Ce sentiment trăiește domnul Vasile la finalul textului?',['emoție și recunoștință','furie','indiferență','teamă'],'„Vocea tremurândă” și „Mi-ați dat înapoi treizeci de ani” arată emoție și recunoștință.',{passage:'bicicleta'});
T('t04','vocabulary','Care este sinonimul cuvântului „aspră” din „mâna lui aspră”?',['zgrunțuroasă','moale','caldă','mică'],'„Aspru” înseamnă cu suprafața neregulată, zgrunțuroasă; antonimul este „moale/neted”.');
T('t05','vocabulary','Care este antonimul cuvântului „limpede”?',['tulbure','clar','curat','senin'],'„Limpede” înseamnă clar, transparent; antonimul este „tulbure”.');
T('t06','vocabulary','Ce înseamnă expresia „a-și pune pofta-n cui”?',['a renunța la o dorință','a se grăbi','a munci mult','a se bucura'],'Expresia înseamnă a renunța la ceva dorit.');
T('t07','grammar','Care formă este scrisă corect?',['copiii','copiiii','copi','copij'],'Forma articulată a pluralului „copii” este „copiii” (cu trei i).');
T('t08','grammar','În enunțul „Am săpat împreună o groapă adâncă”, cuvântul „adâncă” este:',['adjectiv','adverb','substantiv','verb'],'„Adâncă” determină substantivul „groapă” și se acordă cu el — adjectiv.');
T('t09','writing','Ce element NU face parte, de regulă, din structura unui anunț?',['cuprinsul unui roman','titlul','datele esențiale (unde, când)','semnătura'],'Anunțul are titlu, conținut cu datele esențiale și semnătură.');
T('t10','writing','Care este succesiunea momentelor subiectului într-un text narativ?',['expozițiune, intrigă, desfășurarea acțiunii, punct culminant, deznodământ','intrigă, expozițiune, deznodământ, punct culminant, desfășurarea acțiunii','punct culminant, expozițiune, intrigă, deznodământ, desfășurarea acțiunii','deznodământ, intrigă, expozițiune, desfășurarea acțiunii, punct culminant'],'Ordinea clasică a momentelor subiectului începe cu expozițiunea și se încheie cu deznodământul.',{difficulty:2});

const chapters=[
 {id:'reading',title:'Lectura textului',lesson:lesson('Primele itemi verifică înțelegerea textului-suport: întrebări cu răspuns în enunțuri complete, rezumatul (persoana a III-a, idei principale, număr de cuvinte) și opinia argumentată (atitudine + trei argumente + coerență).',['Răspunde în enunț complet, reluând cuvintele din întrebare.','Rezumatul: fără citate, fără dialog, fără figuri de stil.','Opinia: „Consider că… În primul rând… În al doilea rând… În concluzie…”.','Numără cuvintele la rezumat și la opinie.'],[],'Întrebare: „Ce a sădit bunicul?” — Răspuns: „Bunicul a sădit un nuc împreună cu nepotul său.”')},
 {id:'vocabulary',title:'Vocabular',lesson:lesson('Itemii de vocabular cer lucrul cu articolul de dicționar (sensuri, sens contextual, sinonime, expresii, sens figurat) și recunoașterea câmpurilor semantice.',['Sensul propriu (de bază) vs. sensul figurat.','Sinonimul trebuie să se potrivească în context.','Expresia frazeologică are un sens unitar.','Câmpul semantic: cuvinte legate de aceeași temă.'],[],'„Lumina cunoașterii” — sens figurat al cuvântului „lumină”.')},
 {id:'grammar',title:'Gramatică, ortografie și punctuație',lesson:lesson('Se verifică părțile de vorbire, regulile de punctuație (vocativ, enumerare, apoziție) și ortogramele (sau/s-au, iau/i-au, nea/ne-a).',['Vocativul se desparte prin virgulă.','Termenii unei enumerări se despart prin virgulă.','Apoziția se izolează prin virgule.','Ortograma cu cratimă = două cuvinte (pronume + verb).'],[],'„S-au bucurat” = „se + au”; „sau” = „ori”.')},
 {id:'writing',title:'Redactare',lesson:lesson('Itemii de redactare cer texte funcționale (anunțul), narative și descriptive, plus numirea unui text literar studiat pe o temă dată. Corectitudinea limbii valorează 5 puncte pentru tot testul.',['Anunț: titlu, cine/ce/unde/când, semnătură.','Narațiune: momentele subiectului, timp, loc, personaje.','Descriere: ansamblu → detalii → impresie, figuri de stil.','Titlurile operelor se scriu între ghilimele, cu majusculă.'],[],'Corectitudinea limbii: 0 greșeli = 5p; 1–2 = 4p; 3–4 = 3p; 5–6 = 2p; 7–8 = 1p.')},
 {id:'revision',title:'Teste complete',lesson:lesson('Testul are 12 itemi (45p) și 5p pentru corectitudinea limbii, în total 50 de puncte, timp de 120 de minute. Itemii 1, 3 și 5 se referă la același text-suport.',['Citește textul de două ori înainte de a începe.','Lasă 30 de minute pentru itemii de redactare (11, 12).','Recitește lucrarea pentru greșelile de ortografie.'],[],'Notă estimată după un barem de convertire orientativ.')}
];

export default {
 schema:'mypocket-exam-bank/v1',country:'MD',exam:'en9',subject:'romanian',language:'ro',
 title:'Examen de absolvire a gimnaziului — Limba și literatura română',status:'review-pending',
 source:'https://ance.gov.md/',
 official:[{type:'test',url:'https://ance.gov.md/sites/default/files/09_llro_test2_es25.pdf'}],
 notice:'Itemi după structura testelor ANCE (12 itemi + 5p corectitudinea limbii = 50 de puncte). Texte-suport: fragmente autentice din Ion Creangă și I. L. Caragiale (domeniul public) și texte de antrenament originale, marcate ca atare. Rezumatul, opinia și compunerile se autoevaluează pe barem. Nota se estimează cu un barem de convertire orientativ.',
 simulation:{minutes:120,office:0,total:50,formulaSheet:false,
  gradeScale:[[0,1],[1,2],[5,3],[9,4],[13,5],[21,6],[29,7],[37,8],[44,9],[48,10]],
  parts:[
  {id:'P1',label:'Itemul 1 · 3 puncte (întrebări pe text)',take:1,passage:true,passageItems:1,types:['open']},
  {id:'P2',label:'Itemul 2 · 2 puncte (text literar studiat)',take:1,types:['open']},
  {id:'P3',label:'Itemul 3 · 5 puncte (rezumat)',take:1,passage:true,passageItems:1,types:['open']},
  {id:'P4',label:'Itemul 4 · 5 puncte (articol de dicționar)',take:1,types:['open']},
  {id:'P5',label:'Itemul 5 · 6 puncte (opinie)',take:1,passage:true,passageItems:1,types:['open']},
  {id:'P6',label:'Itemul 6 · 4 puncte (anunț)',take:1,types:['open']},
  {id:'P7',label:'Itemul 7 · 3 puncte (câmp semantic)',take:1,points:3,types:['match']},
  {id:'P8',label:'Itemul 8 · 2 puncte (punctuație)',take:1,types:['open']},
  {id:'P9',label:'Itemul 9 · 5 puncte (părți de vorbire)',take:1,points:5,types:['match']},
  {id:'P10',label:'Itemul 10 · 2 puncte (ortografie)',take:1,types:['open']},
  {id:'P11',label:'Itemul 11 · 4 puncte (text narativ)',take:1,types:['open']},
  {id:'P12',label:'Itemul 12 · 4 puncte (text descriptiv)',take:1,types:['open']},
  {id:'L',label:'Corectitudinea limbii · 5 puncte',take:1,types:['open']}
 ]},
 passages,chapters,items
};
