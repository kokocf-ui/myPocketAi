export const FUN_GENERATOR_SCRIPT=String.raw`// Generative offline entertainment. Every "new puzzle" is composed afresh from definitions.
const FUN_WORDS=[
['APA','Lichid fără culoare, necesar vieții'],['AER','Amestecul de gaze pe care îl respirăm'],['SOARE','Steaua Sistemului Solar'],['LUNA','Satelitul natural al Pământului'],['CER','Bolta pe care vedem norii'],['NOR','Masă de picături suspendate'],['PLOAIE','Apă care cade din nori'],['FULG','Cristal mic de zăpadă'],['VANT','Aer pus în mișcare'],['NINSOARE','Cădere de fulgi din nori'],['IARNA','Anotimpul zăpezii'],['VARA','Anotimpul cel mai cald'],['TOAMNA','Anotimpul recoltei'],['MARTIE','Prima lună de primăvară'],['APRILIE','Luna care urmează după martie'],['MAI','Luna dintre aprilie și iunie'],['IUNIE','Prima lună de vară'],['IULIE','Luna dintre iunie și august'],['AUGUST','Ultima lună de vară'],['OCTOMBRIE','Luna dintre septembrie și noiembrie'],
['CARTE','Volum cu pagini pentru lectură'],['PAGINA','O față a unei file'],['STILOU','Instrument de scris cu cerneală'],['CREION','Instrument de scris cu mină'],['CAIET','File legate pentru notițe'],['PENAR','Etui pentru instrumente de scris'],['RIGLA','Instrument pentru trasarea liniilor drepte'],['HARTA','Reprezentare a unui teritoriu'],['CLASA','Grupă de elevi care învață împreună'],['SCOALA','Instituție pentru învățământ'],['LECTIE','Unitate de învățare'],['PROFESOR','Persoană care predă la școală'],['ELEV','Copil ori tânăr care frecventează școala'],['LITERA','Semn folosit pentru a scrie un sunet'],['CIFRA','Semn pentru scrierea numerelor'],['NUMAR','Expresie a unei cantități'],['CERC','Figură rotundă delimitată de o circumferință'],['PATRAT','Figură cu patru laturi egale și unghiuri drepte'],['UNGHI','Deschidere formată de două semidrepte'],
['CASA','Clădire pentru locuit'],['USA','Se deschide pentru a intra într-o cameră'],['GEAM','Sticlă fixată într-o fereastră'],['MASA','Mobilă la care mâncăm'],['SCAUN','Mobilă pe care ședem'],['PAT','Mobilă pentru dormit'],['PERNA','Obiect moale pe care sprijinim capul'],['COVOR','Țesătură întinsă pe podea'],['CEAS','Instrument care arată ora'],['OGLINDA','Suprafață în care ne vedem chipul'],['CHEIE','Obiect cu care deschidem o încuietoare'],['BUCATARIE','Încăpere pentru pregătirea mâncării'],['CAMERA','Încăpere dintr-o locuință'],['ACOPERIS','Partea de sus care apără casa de ploaie'],['LUMINA','Face obiectele vizibile'],['LUMANARE','Obiect cu fitil care arde și luminează'],
['MUNTE','Formă înaltă de relief'],['DEAL','Ridicătură de pământ mai mică decât muntele'],['VALE','Depresiune alungită între înălțimi'],['RAU','Apă curgătoare naturală'],['LAC','Întindere de apă înconjurată de uscat'],['MARE','Întindere vastă de apă sărată'],['OCEAN','Cea mai mare întindere de apă sărată'],['PADURE','Loc acoperit cu mulți copaci'],['COPAC','Plantă cu trunchi lemnos și coroană'],['FRUNZA','Parte verde a unei plante'],['FLOARE','Parte colorată a multor plante'],['RADACINA','Parte a plantei care absoarbe apa din sol'],['SAMANTA','Poate da naștere unei noi plante'],['GRADINA','Teren unde cultivăm flori sau legume'],['MAR','Fruct rotund care crește în pom'],['PARA','Fruct cu partea de jos mai lată'],['PRUNA','Fruct de prun'],['NUCA','Fruct cu miez în coajă tare'],['LAMAIE','Citrus galben și acru'],['PORTOCALA','Fruct citric de culoare portocalie'],
['PISICA','Animal domestic care miaună'],['CAINE','Animal domestic care latră'],['CAL','Animal folosit și la călărie'],['VACA','Animal de fermă care dă lapte'],['OAIE','Animal domestic crescut pentru lână'],['CAPRA','Animal domestic care behăie'],['URS','Animal mare care hibernează uneori'],['VULPE','Animal roșcat cu coadă stufoasă'],['LUP','Animal sălbatic înrudit cu câinele'],['ARICI','Animal mic acoperit cu țepi'],['IEPURE','Animal cu urechi lungi'],['LEU','Felina numită regele animalelor'],['TIGRU','Felina cu dungi'],['ZEBRA','Animal african cu dungi albe și negre'],['ELEFANT','Animal mare cu trompă'],['ALBINA','Insectă care produce miere'],['FLUTURE','Insectă cu aripi colorate'],['PASARE','Animal cu pene și cioc'],['CIOARA','Pasăre de obicei neagră care croncăne'],['BARZA','Pasăre călătoare cu picioare lungi'],['RANDUNICA','Pasăre migratoare cu coadă despicată'],['PESTE','Animal care trăiește în apă și respiră prin branhii'],['DELFIN','Mamifer marin inteligent'],['BALENA','Mamifer marin foarte mare'],
['TREN','Vehicul pe șine'],['AVION','Vehicul care zboară cu aripi fixe'],['MASINA','Autovehicul pentru drumuri'],['AUTOBUZ','Vehicul rutier cu multe locuri'],['BICICLETA','Vehicul cu două roți și pedale'],['BARCA','Ambarcațiune mică'],['VAPOR','Navă care transportă pasageri sau marfă'],['DRUM','Cale amenajată pentru deplasare'],['POD','Construcție care trece peste un obstacol'],['STATIE','Loc unde opresc vehiculele publice'],['GARA','Clădire și loc de plecare a trenurilor'],['AEROPORT','Loc amenajat pentru decolări și aterizări'],
['ORAS','Așezare cu multe clădiri și străzi'],['SAT','Așezare rurală'],['STRADA','Drum în interiorul unei localități'],['PIATA','Spațiu public unde se pot vinde produse'],['PARC','Loc public amenajat cu alei și copaci'],['MUZEU','Instituție care expune obiecte de patrimoniu'],['TEATRU','Loc în care se joacă spectacole'],['CINEMA','Loc unde se proiectează filme'],['BIBLIOTECA','Loc cu cărți pentru citit și împrumutat'],['SPITAL','Instituție pentru îngrijiri medicale'],['FARMACIE','Loc de unde se cumpără medicamente'],['RESTAURANT','Local în care se servește mâncare'],
['MUZICA','Arta de a combina sunetele'],['CANTEC','Compoziție muzicală vocală'],['PIAN','Instrument muzical cu clape'],['VIOARA','Instrument cu coarde și arcuș'],['CHITARA','Instrument cu coarde ciupite'],['TOBA','Instrument de percuție'],['NOTA','Semn folosit în scrierea muzicii'],['DANS','Mișcare ritmică pe muzică'],['FILM','Operă cinematografică'],['ACTOR','Persoană care interpretează un rol'],['POEZIE','Operă literară în versuri'],['ROMAN','Operă literară narativă de întindere mare'],['POVESTE','Relatare reală ori imaginară'],
['TIMP','Succesiunea momentelor și duratelor'],['ZI','Interval dintre două nopți'],['NOAPTE','Interval în care este întuneric'],['DIMINEATA','Prima parte a zilei'],['SEARA','Parte a zilei înaintea nopții'],['SAMBATA','Zi a săptămânii dinainte de duminică'],['DUMINICA','Ultima zi a săptămânii'],['SAPTAMANA','Interval de șapte zile'],['AN','Interval de douăsprezece luni'],['MINUT','Unitate de timp cu șaizeci de secunde'],['SECUNDA','A șaizecea parte a unui minut'],
['PRIETEN','Persoană de care te leagă o relație de prietenie'],['FAMILIE','Grup de oameni înrudiți'],['MAMA','Părinte de gen feminin'],['TATA','Părinte de gen masculin'],['FRATE','Fiul acelorași părinți'],['SORA','Fiica acelorași părinți'],['COPIL','Persoană aflată la vârsta copilăriei'],['BUNICA','Mama unuia dintre părinți'],['BUNIC','Tatăl unuia dintre părinți'],['VECIN','Persoană care locuiește aproape'],['ZAMBET','Expresie a feței când ne bucurăm'],['BUCURIE','Stare de mare mulțumire']
];
function funPuzzleSeed(){try{const a=new Uint32Array(1);crypto.getRandomValues(a);return a[0]}catch{return (Date.now()^Math.floor(Math.random()*4294967295))>>>0}}

function funTransposePuzzle(p){
 const h=p.height,w=p.width,grid=Array.from({length:p.grid.length},()=>({letter:'',hint:null}));
 for(let r=0;r<h;r++)for(let c=0;c<w;c++){
  const x=p.grid[r*w+c],y={...x};
  if(x.hint)y.hint={...x.hint,dir:x.hint.dir==='across'?'down':'across'};
  delete y.barBottom;delete y.barRight;
  if(x.barBottom)y.barRight=true;
  if(x.barRight)y.barBottom=true;
  grid[c*h+r]=y;
 }
 const entries=p.entries.map(e=>{
  const x={...e,row:e.col,col:e.row,dir:e.dir==='across'?'down':'across'};
  if(e.hintRow!==undefined){x.hintRow=e.hintCol;x.hintCol=e.hintRow}
  return x;
 });
 const map=new Map();
 entries.slice().sort((a,b)=>a.row-b.row||a.col-b.col).forEach(e=>{
  const k=e.row+','+e.col;if(!map.has(k))map.set(k,map.size+1);e.number=map.get(k);
 });
 return {...p,height:w,width:h,grid,entries};
}
// Extra vocabulary (no diacritics in the grid alphabet) widens 3–6 letter choices,
// so each row can use a different split instead of the old fixed 4|5 layout.
FUN_WORDS.push(
['AUR','Metal prețios galben'],['ARC','Armă care aruncă săgeți'],['FIR','Ață foarte subțire'],['NAS','Organul mirosului'],['SAC','Recipient mare din pânză'],['VAS','Recipient pentru lichide'],['COT','Încheietura din mijlocul brațului'],['DOR','Sentiment de lipsă a cuiva drag'],['ZID','Perete gros de piatră sau cărămidă'],['FAG','Copac cu scoarță netedă și cenușie'],['TEI','Copac cu flori parfumate folosite la ceai'],['NUC','Pomul care face nuci'],
['OCHI','Organul vederii'],['BRAD','Conifer împodobit de Crăciun'],['FIER','Metal din care se face oțelul'],['SARE','Condiment alb extras din mină sau din mare'],['CEAI','Băutură din frunze opărite'],['SUPA','Mâncare lichidă servită fierbinte'],['ALEE','Drum îngust prin parc'],['ARTA','Creație prin care omul exprimă frumosul'],['PORT','Loc unde acostează navele'],['LANA','Fibră obținută de la oi'],['STEA','Astru care strălucește noaptea'],['ROUA','Picături care apar dimineața pe iarbă'],['INEL','Bijuterie purtată pe deget'],['SALA','Încăpere mare pentru adunări'],['TURN','Construcție înaltă și îngustă'],['ZERO','Numărul care nu are valoare'],['NAVA','Vas mare de transport pe apă'],['LIRA','Instrument antic cu coarde'],
['PAINE','Aliment copt din făină și drojdie'],['MIERE','Produs dulce făcut de albine'],['LAPTE','Băutură albă dată de vaci'],['NISIP','Grăunțe fine de pe plajă'],['MOARA','Clădire în care se macină grâul'],['OPERA','Spectacol muzical cântat de la cap la coadă'],['CAFEA','Băutură din boabe prăjite și măcinate'],['ZAHAR','Substanță dulce din sfeclă sau trestie'],['ROATA','Piesă rotundă care se învârte pe ax'],['SCARA','Șir de trepte'],['PLAJA','Țărm acoperit cu nisip'],['CANAL','Cale de apă săpată de om'],
['ARGINT','Metal prețios alb-cenușiu'],['GHEATA','Apă înghețată'],['INSULA','Uscat înconjurat de apă'],['VULCAN','Munte care poate erupe lavă'],['CLOPOT','Obiect de metal care bate în turn'],['CUPTOR','Aparat în care se coace pâinea'],['CETATE','Așezare întărită cu ziduri'],['FOTBAL','Joc cu mingea în care se marchează goluri'],['CASTEL','Locuință fortificată a unui nobil'],['DESERT','Ținut uscat, cu nisip și puțină ploaie'],['BALCON','Platformă ieșită în afara unei clădiri']
);
// Harder, less literal definitions used on the „Dificil” level.
const FUN_HARD_CLUES={APA:'Are formula H₂O',AER:'Îl respiri fără să-l vezi',SOARE:'Ne încălzește de la 150 de milioane de km',LUNA:'Provoacă mareele',CER:'Bolta albastră',NOR:'Poate aduce ploaie',PLOAIE:'Udă grădina fără furtun',FULG:'Nu există doi la fel, se spune',VANT:'Umflă pânzele',NINSOARE:'Albește iarna',IARNA:'Anotimpul săniuțelor',VARA:'Anotimpul vacanței mari',TOAMNA:'Anotimpul culesului viei',MARTIE:'Luna mărțișorului',APRILIE:'Luna păcălelilor',MAI:'Luna a cincea',IUNIE:'Luna cu cea mai lungă zi',IULIE:'Luna a șaptea',AUGUST:'Luna Sfintei Marii',OCTOMBRIE:'Luna a zecea',
CARTE:'Are cotor și coperte',PAGINA:'Se întoarce la citit',STILOU:'Se încarcă cu cerneală',CREION:'Se ascute',CAIET:'Are foi cu dictando sau matematică',PENAR:'Casa creioanelor',RIGLA:'Gradată în centimetri',HARTA:'Are legendă și scară',CLASA:'Are catalog',SCOALA:'Locul primului clopoțel',LECTIE:'Se predă la oră',PROFESOR:'Dă note',ELEV:'Poartă ghiozdan',LITERA:'A, B sau C',CIFRA:'Una dintre cele zece',NUMAR:'Se poate număra',CERC:'Are rază',PATRAT:'Dreptunghi cu laturi egale',UNGHI:'Se măsoară în grade',
CASA:'Cămin',USA:'Are clanță',GEAM:'Se șterge cu soluție',MASA:'Se întinde pentru oaspeți',SCAUN:'Are spătar',PAT:'Locul viselor',PERNA:'Sub cap, noaptea',COVOR:'Se bate primăvara',CEAS:'Are limbi, dar nu vorbește',OGLINDA:'Te arată exact pe dos',CHEIE:'Descuie',BUCATARIE:'Aici se gătește',CAMERA:'Odaie',ACOPERIS:'Are țigle',LUMINA:'Se aprinde cu întrerupătorul',LUMANARE:'Arde la tort',
MUNTE:'Are vârf, dar nu e creion',DEAL:'Colină',VALE:'Se întinde între dealuri',RAU:'Are albie și maluri',LAC:'Apă stătătoare',MARE:'Neagră, pe țărmul românesc',OCEAN:'Atlanticul, de exemplu',PADURE:'Codru',COPAC:'Are inele anuale',FRUNZA:'Cade toamna',FLOARE:'Are petale',RADACINA:'Ține planta în sol',SAMANTA:'Se pune primăvara în pământ',GRADINA:'Se sapă primăvara',MAR:'Se spune că a căzut pe Newton',PARA:'Fruct în formă de bec',PRUNA:'Din ea se face țuică',NUCA:'Are miez ca un creier',LAMAIE:'Acrește ceaiul',PORTOCALA:'Citric cu nume de culoare',
PISICA:'Toarce',CAINE:'Cel mai bun prieten al omului',CAL:'Are potcoave',VACA:'Rumegă pe pășune',OAIE:'Dă lână',CAPRA:'Are barbă și coarne',URS:'Iubește mierea',VULPE:'Șireată din povești',LUP:'Urlă la lună',ARICI:'Ghem cu țepi',IEPURE:'Are urechi lungi și fuge repede',LEU:'Regele junglei',TIGRU:'Felină dungată',ZEBRA:'Trecere de pietoni vie',ELEFANT:'Are trompă',ALBINA:'Lucrătoare în stup',FLUTURE:'A fost omidă',PASARE:'Are pene',CIOARA:'Croncăne',BARZA:'Aduce copiii, în povești',RANDUNICA:'Vestește primăvara',PESTE:'Are solzi și branhii',DELFIN:'Mamifer marin jucăuș',BALENA:'Cel mai mare mamifer',
TREN:'Merge pe șine',AVION:'Decolează',MASINA:'Are volan',AUTOBUZ:'Oprește în stație',BICICLETA:'Are pedale',BARCA:'Se vâslește',VAPOR:'Navă cu aburi',DRUM:'Se parcurge',POD:'Trece peste râu',STATIE:'Loc de așteptat autobuzul',GARA:'Aici vin trenurile',AEROPORT:'Loc de îmbarcare în avion',ORAS:'Are primar',SAT:'Are uliță',STRADA:'Are trotuar',PIATA:'Aici se vând legume',PARC:'Are bănci și alei',MUZEU:'Are exponate',TEATRU:'Are scenă și cortină',CINEMA:'Aici se văd filme',BIBLIOTECA:'Are rafturi cu volume',SPITAL:'Are saloane',FARMACIE:'Se intră cu rețeta',RESTAURANT:'Are meniu',
MUZICA:'Se ascultă',CANTEC:'Are refren',PIAN:'Are clape albe și negre',VIOARA:'Se cântă cu arcuș',CHITARA:'Are șase corzi',TOBA:'Se bate',NOTA:'Do sau re',DANS:'Vals sau tango',FILM:'Are regizor',ACTOR:'Joacă roluri',POEZIE:'Are strofe',ROMAN:'Ion, de Rebreanu',POVESTE:'A fost odată ca niciodată',TIMP:'Înseamnă bani, spune proverbul',ZI:'Are 24 de ore',NOAPTE:'Când apar stelele',DIMINEATA:'Când sună alarma',SEARA:'Când apune soarele',SAMBATA:'Zi de weekend',DUMINICA:'A șaptea zi',SAPTAMANA:'Are șapte zile',AN:'Are 365 de zile',MINUT:'60 de secunde',SECUNDA:'Cea mai mică unitate a ceasului',
PRIETEN:'La nevoie se cunoaște',FAMILIE:'Celula societății',MAMA:'Mama mamei e bunica',TATA:'Părinte',FRATE:'Fiul părinților tăi',SORA:'Fiica părinților tăi',COPIL:'Prunc',BUNICA:'Mama mamei',BUNIC:'Tatăl tatălui',VECIN:'Locuiește alături',ZAMBET:'Curbă care îndreaptă multe',BUCURIE:'Fericire',
AUR:'Metalul medaliei de campion',ARC:'Are săgeți',FIR:'Al Ariadnei, în labirint',NAS:'Are nări',SAC:'Se umple cu cartofi',VAS:'Recipient',COT:'Se sprijină pe masă, nepoliticos',DOR:'Cuvânt considerat greu de tradus',ZID:'Chinezesc, foarte lung',FAG:'Arbore cu jir',TEI:'Copacul lui Eminescu',NUC:'Dă nuci',OCHI:'Are pupilă',BRAD:'Pom de Crăciun',FIER:'Simbolul Fe',SARE:'Clorură de sodiu',CEAI:'Se servește la ora cinci, la englezi',SUPA:'Se mănâncă cu lingura',ALEE:'Drum prin parc',ARTA:'A șaptea e filmul',PORT:'Loc de acostare',LANA:'Fibra puloverului',STEA:'Polară, pe cer',ROUA:'Apare dimineața pe iarbă',INEL:'Se pune pe deget',SALA:'De sport sau de așteptare',TURN:'Eiffel, la Paris',ZERO:'Nimic, în cifre',NAVA:'Vas mare',LIRA:'Instrumentul lui Orfeu',
PAINE:'Se coace în cuptor',LAPTE:'Se mulge',NISIP:'Curge în clepsidră',MOARA:'Macină grâul',OPERA:'Aida, de exemplu',CAFEA:'Espresso sau latte',ZAHAR:'Îndulcitor',ROATA:'Inventată demult, se învârte',SCARA:'Are trepte',CANAL:'Dunăre-Marea Neagră, de exemplu',ARGINT:'Simbolul Ag',GHEATA:'Patinoar natural',INSULA:'Uscat în mijlocul apei',VULCAN:'Erupe',CLOPOT:'Bate în turn',CUPTOR:'Aici se coace pâinea',CETATE:'Are ziduri și creneluri',FOTBAL:'Se joacă cu mingea',CASTEL:'Bran, de exemplu',DESERT:'Sahara, de exemplu',BALCON:'Al Julietei'};
// Long words: varied verticals (the same 7 nine-letter words used to repeat) and 4-vertical layouts.
const FUN_LONG_WORDS=[
['CARTOF','Tubercul comestibil scos din pământ','Se face piure'],['METROU','Tren care circulă prin tuneluri sub oraș','Transport pe sub pământ'],['CAMION','Autovehicul mare pentru marfă','Are remorcă și transportă marfă'],['CIOCAN','Unealtă cu care bați cuie','Bate cuiul la cap'],['PERETE','Zid care desparte două camere','Pe el atârnă tablourile'],['TIGAIE','Vas plat pentru prăjit','Aici se face omleta'],['ARAGAZ','Aparat de gătit cu flacără','Are ochiuri, dar nu vede'],['PICTOR','Artist care lucrează cu pensula','Grigorescu, de exemplu'],
['TELEFON','Aparat cu care vorbești la distanță','Sună în buzunar'],['GHIOCEL','Floare albă de la sfârșitul iernii','Străpunge zăpada primul'],['VACANTA','Perioadă liberă de la școală sau muncă','Se așteaptă tot anul școlar'],['INGINER','Specialist care proiectează construcții sau mașini','Absolvent de Politehnică'],['ALFABET','Șirul literelor unei limbi','De la A la Z'],['PELICAN','Pasăre cu cioc mare și pungă','Locuitor celebru al Deltei'],['CANGURU','Animal australian care sare','Își poartă puiul în marsupiu'],['PINGUIN','Pasăre care nu zboară, dar înoată','Poartă frac la Polul Sud'],['MAIMUTA','Animal care se cațără și imită','Imită tot ce vede'],['FURNICA','Insectă mică și harnică','Harnică din fabula cu greierele'],['PATINAJ','Sport pe gheață','Se practică pe lame, pe gheață'],['BASCHET','Joc cu mingea aruncată la coș','Se înscrie la panou'],['HANDBAL','Joc cu mingea aruncată cu mâna spre poartă','Fotbal jucat cu mâna'],['TRAMVAI','Vehicul electric pe șine în oraș','Are pantograf și merge pe șine'],['CRAVATA','Accesoriu legat la gâtul cămășii','Se înnoadă la costum'],['LINGURA','Tacâm cu care mănânci supa','Tacâmul ciorbei'],['CRATITA','Vas de gătit cu toartă','Vas pe aragaz'],['CEAINIC','Vas în care fierbi apă pentru ceai','Fluieră când fierbe'],['UMBRELA','Te apără de ploaie','Se deschide când plouă'],['FRACTIE','Număr scris cu linie de fracție','Are numărător și numitor'],['ECUATIE','Egalitate cu o necunoscută','Are o necunoscută, x'],['PLANETA','Corp ceresc care se rotește în jurul unei stele','Marte, de exemplu'],['FURTUNA','Vreme cu vânt puternic și ploaie','Vine cu tunete și fulgere'],['UNIVERS','Tot ce există în spațiu','Cosmos'],['GALAXIE','Uriaș sistem de stele','Calea Lactee, de exemplu'],['ISTORIE','Știința despre trecutul oamenilor','Materie cu date și bătălii'],
['ARHITECT','Persoană care proiectează clădiri','Desenează case înainte să existe'],['SCRIITOR','Persoană care scrie cărți','Creangă, de exemplu'],['DIRECTOR','Persoana care conduce o școală sau o firmă','Conduce școala'],['CALENDAR','Tabel cu zilele anului','Se rupe filă cu filă'],['CROCODIL','Reptilă mare cu fălci puternice','Plânge fără să fie trist, se spune'],['VEVERITA','Animal mic cu coadă stufoasă, care strânge alune','Roșcată din copac'],['BROSCUTA','Amfibian mic care orăcăie','Orăcăie la baltă'],['MUZICIAN','Persoană care cântă sau compune','Enescu, de exemplu'],['ALERGARE','Deplasare rapidă pe jos','Probă de atletism'],['ACORDEON','Instrument cu burduf și clape','Are burduf'],['FARFURIE','Vas în care se servește mâncarea','Are fund, dar nu e sac'],['FRIGIDER','Aparat care păstrează alimentele la rece','Ține mâncarea la rece'],['GHIOZDAN','Geantă purtată în spate la școală','Se duce în spate la școală'],['TRIUNGHI','Figură cu trei laturi','Are trei vârfuri'],['CURCUBEU','Arc colorat pe cer după ploaie','Are șapte culori după ploaie'],['TELESCOP','Instrument pentru privit stelele','Aduce stelele mai aproape'],['DINOZAUR','Reptilă uriașă dispărută','Stăpânul Jurasicului'],['ARHEOLOG','Specialist care studiază urme vechi din pământ','Sapă după trecut'],
['PRIMAVARA','Anotimpul în care înfloresc pomii','Anotimpul mărțișorului'],['TRANDAFIR','Floare parfumată cu spini','Floarea cu spini a îndrăgostiților'],['MARGARETA','Floare cu petale albe și mijloc galben','Mă iubește, nu mă iubește'],['CIOCOLATA','Dulce din cacao','Se topește în gură'],['TELEVIZOR','Aparat pe care privești emisiuni','Are telecomandă'],['DICTIONAR','Carte cu cuvinte explicate în ordine alfabetică','DEX, de exemplu'],['EXERCITIU','Sarcină de lucru pentru exersare','Se rezolvă pentru acasă'],['FEREASTRA','Deschidere cu geam în perete','Are pervaz'],['FURCULITA','Tacâm cu dinți','Tacâm cu dinți, dar nu mușcă'],['ASTRONAUT','Persoană care zboară în spațiu','Prunariu, de exemplu'],['VIOLONCEL','Instrument mare cu coarde, ținut între genunchi','Vioară mare ținută între genunchi'],['CIOCARLIE','Pasăre cântătoare a câmpului','Cântă sus deasupra câmpului'],['MICROSCOP','Instrument care mărește lucrurile mici','Arată ce nu vede ochiul liber'],['GEOGRAFIE','Știința despre Pământ și țări','Materie cu hărți'],['CAMPIONAT','Competiție cu mai multe etape','Se câștigă la final de sezon'],['ORCHESTRA','Grup mare de muzicieni','Are dirijor']
];
for(const [word,clue] of FUN_LONG_WORDS)FUN_WORDS.push([word,clue]);
for(const [word,,hard] of FUN_LONG_WORDS)FUN_HARD_CLUES[word]=hard;
FUN_HARD_CLUES.MIERE='Aurul lichid al stupului';FUN_HARD_CLUES.PLAJA='Țărm cu nisip';FUN_HARD_CLUES.MAMA='Cea care te-a născut';
let FUN_WORDS_BY_LENGTH=null;
function funWordsByLength(){
 if(FUN_WORDS_BY_LENGTH)return FUN_WORDS_BY_LENGTH;
 FUN_WORDS_BY_LENGTH={};
 for(const w of FUN_WORDS)(FUN_WORDS_BY_LENGTH[w[0].length]||=[]).push(w);
 return FUN_WORDS_BY_LENGTH;
}
// Distinct-word assignment for constrained slots (fewest options first, bounded search).
function funMatchSlots(slots,rng,used){
 const ordered=slots.map((s,i)=>({i,values:funShuffle(s.slice(),rng)})).sort((a,b)=>a.values.length-b.values.length);
 const result=Array(slots.length);let budget=4000;
 function rec(k){
  if(k===ordered.length)return true;
  if(--budget<0)return false;
  for(const w of ordered[k].values)if(!used.has(w[0])){
   used.add(w[0]);result[ordered[k].i]=w;
   if(rec(k+1))return true;
   used.delete(w[0]);
  }
  return false;
 }
 return rec(0)?result:null;
}
// One layout attempt: every row gets its own split (left word 3–6 letters), so the
// separators zig-zag; 2 full-height verticals or 4 verticals of different lengths.
function funVariedLayout(medium,rng){
 const byLen=funWordsByLength(),four=rng()<0.5;
 const rows=four?(medium?6:8):(medium?7:9);
 const lo=3+Math.floor(rng()*2),hi=Math.min(6,lo+1+Math.floor(rng()*2));
 const splits=Array.from({length:rows},()=>lo+Math.floor(rng()*(hi-lo+1)));
 const minL=Math.min(...splits),maxL=Math.max(...splits);
 const verticals=[],taken=new Set();
 const slotSpecs=[];
 for(let r=0;r<rows;r++){const L=splits[r];slotSpecs.push({r,start:0,len:L},{r,start:L+1,len:9-L})}
 const candidatesFor=(spec,list)=>{
  const need=[];
  for(const v of list)if(spec.r<v.len&&v.col>=spec.start&&v.col<spec.start+spec.len)need.push([v.col-spec.start,v.word[0][spec.r]]);
  return (byLen[spec.len]||[]).filter(w=>!taken.has(w[0])&&need.every(([i,ch])=>w[0][i]===ch));
 };
 // A vertical is accepted only if every row word it crosses still has at least one fitting word.
 const add=(col,len)=>{
  const pool=funShuffle((byLen[len]||[]).filter(w=>!taken.has(w[0])),rng);
  for(const word of pool){
   const trial=verticals.concat({col,len,word});
   taken.add(word[0]);
   if(slotSpecs.every(spec=>candidatesFor(spec,trial).length)){verticals.push({col,len,word});return true}
   taken.delete(word[0]);
  }
  return false;
 };
 if(!add(Math.floor(rng()*minL),rows))return null;
 if(!add(maxL+1+Math.floor(rng()*(9-maxL)),rows))return null;
 if(four)for(let j=0;j<2;j++){
  // Shorter extra verticals hang from the top row; try every free column/length pair.
  const combos=[];
  for(let len=3;len<rows;len++)for(let c=0;c<10;c++)
   if(!verticals.some(v=>v.col===c)&&splits.slice(0,len).every(L=>L!==c))combos.push([c,len]);
  if(!funShuffle(combos,rng).some(([c,len])=>add(c,len)))return null;
 }
 const slots=slotSpecs.map(spec=>candidatesFor(spec,verticals));
 if(slots.some(s=>!s.length))return null;
 const words=funMatchSlots(slots,rng,new Set(taken));
 return words?{rows,splits,verticals,words}:null;
}
function funGeneratePuzzle(mode='rebus',seed=funPuzzleSeed(),difficulty='dificil'){
 const arrow=mode==='integrame',medium=difficulty==='mediu',rng=funRng(seed>>>0);
 let layout=null;
 for(let attempt=0;attempt<600&&!layout;attempt++)layout=funVariedLayout(medium,rng);
 if(!layout)throw Error('Varied puzzle generation failed');
 const clueOf=w=>(!medium&&FUN_HARD_CLUES[w[0]])||w[1];
 const {rows,splits,verticals,words}=layout;
 const first=arrow?1:0,off=arrow?1:0,R=rows+first,C=arrow?11:10;
 const grid=Array.from({length:R*C},()=>({letter:'',hint:null}));
 const at=(r,c)=>grid[r*C+c];
 if(arrow)for(let c=0;c<C;c++)at(0,c).header=true;
 const entries=[];
 function add(w,row,col,dir,hintRow,hintCol){
  const word=w[0],clue=clueOf(w),ent={word,clue,row,col,dir,number:0};
  if(arrow){ent.hintRow=hintRow;ent.hintCol=hintCol;at(hintRow,hintCol).header=false;at(hintRow,hintCol).hint={clue,dir}}
  for(let i=0;i<word.length;i++){
   const cell=at(row+(dir==='down'?i:0),col+(dir==='across'?i:0));
   if(cell.letter&&cell.letter!==word[i])throw Error('Generator crossing mismatch');
   cell.letter=word[i];
  }
  entries.push(ent);
 }
 for(let r=0;r<rows;r++){
  const row=r+first,L=splits[r];
  if(!arrow)at(row,L).bar=true;
  add(words[r*2],row,off,'across',row,0);
  add(words[r*2+1],row,off+L+1,'across',row,off+L);
 }
 for(const v of verticals)add(v.word,first,off+v.col,'down',0,off+v.col);
 const numbered=new Map();
 entries.slice().sort((x,y)=>x.row-y.row||x.col-y.col||(x.dir==='across'?-1:1)).forEach(e=>{
  const k=e.row+','+e.col;
  if(!numbered.has(k))numbered.set(k,numbered.size+1);
  e.number=numbered.get(k);
 });
 const inVertical=(r,c)=>verticals.some(v=>off+v.col===c&&r-first>=0&&r-first<v.len);
 for(let r=first;r<R-1;r++)for(let c=0;c<C;c++){
  if(at(r,c).letter&&!(inVertical(r,c)&&inVertical(r+1,c)))at(r,c).barBottom=true;
 }
 const answered=grid.filter(cell=>cell.letter).length;
 const board={mode,seed,difficulty,width:C,height:R,grid,entries,density:answered/grid.length,style:'varied-barred',layout:{splits,verticals:verticals.map(v=>({col:v.col,length:v.len}))}};
 return arrow&&funModulo(seed,2)===1?funTransposePuzzle(board):board;
}
function funDailyMaximEntry(dateKey){return FUN_QUOTES[funModulo(funDayNumber(dateKey),FUN_QUOTES.length)]}
function funDailyMaxim(dateKey){return funDailyMaximEntry(dateKey).text}
function funQuoteEntry(text){return FUN_QUOTES.find(q=>q.text===text)||null}
function funDailyJoke(dateKey){
 // Complete authored dialogues only: a question must never acquire an unrelated punchline.
 return FUN_JOKES[funModulo(funDayNumber(dateKey),FUN_JOKES.length)].replace(/ — /g,'\n— ');
}
function funDailyForecast(idx,dateKey,humor=false){
 // Labels and text stay in the SAME topic; never shuffle love captions over work advice.
 const areas=[
 ['❤️ Dragoste',['Spune clar ce îți dorești și lasă loc răspunsului.','Un gest mic și atent poate deschide un dialog.','Nu confunda o presupunere cu ceea ce simte celălalt.','Respectă ritmul celuilalt, fără să îți ascunzi limitele.'],['Romantismul începe frumos cu flori; uneori continuă și cu spălatul vaselor.','Telepatia nu merge nici azi. Încearcă o propoziție întreagă.','O inimioară în mesaj e drăguță, dar nu ține loc de conversație.','Întâlnirea perfectă nu cere un scenariu perfect, doar să ajungeți amândoi.']],
 ['💼 Planuri',['Alege o sarcină importantă și du-o până la capăt.','Cere lămuriri înainte să începi un proiect neclar.','Împarte un obiectiv mare în două acțiuni realiste.','Verifică un detaliu înainte de a promite un termen.'],['Lista de sarcini nu se scurtează dacă o scrii cu litere mai mici.','Cafeaua s-a oferit să coordoneze proiectul; tot tu trebuie să îl faci.','Ședința despre eficiență merită, ideal, să aibă și o oră de încheiere.','Un proiect început are șanse mai bune decât unul amânat impecabil.']],
 ['💰 Buget',['Verifică o cheltuială repetitivă înainte de a o reînnoi.','Compară prețul cu nevoia reală, nu doar cu reducerea afișată.','Lasă timp de gândire înainte de o cumpărătură impulsivă.','Notează cheltuielile mici: și ele fac parte din buget.'],['Cardul cere pauză. Coșul online susține că nu a primit cererea.','O reducere de 50% nu economisește bani dacă nu aveai nevoie de obiect.','Portofelul nu citește horoscopul, dar ar aprecia un buget.','Livrarea gratuită poate deveni scumpă dacă mai adaugi cinci produse.']],
 ['👥 Familie',['Întreabă ce ajutor ar fi util, în loc să presupui.','O discuție calmă poate clarifica o neînțelegere veche.','Rezervă un moment fără telefon pentru cineva apropiat.','Spune mulțumesc pentru un lucru concret făcut de cineva.'],['Ședința de familie despre telecomandă poate fi înlocuită cu un film ales împreună.','Grupul familiei are suficiente poze; poate ar merge și un telefon adevărat.','Cine a mâncat prăjitura nu e un mister cosmic: caută farfuria.','O vizită scurtă și plăcută e mai bună decât una lungă în care toți se uită la ceas.']],
 ['🌿 Odihnă',['Lasă o pauză între două activități care cer concentrare.','Nu transforma timpul liber într-o a doua listă de obligații.','Observă ce activitate te ajută să îți refaci atenția.','Alege un moment liniștit, fără ecran, dacă îți face bine.'],['Canapeaua te invită la pauză, nu la domiciliu permanent.','Telefonul are mod de economisire a energiei. Ai voie să faci și tu o pauză.','Un episod poate fi relaxant; sezonul întreg cere deja calendar.','Odihna nu trebuie trecută la realizări, deși merită păstrată în program.']],
 ['🤝 Prieteni',['Trimite un mesaj personal cuiva cu care nu ai mai vorbit.','Ascultă până la capăt înainte să oferi o soluție.','Propune o întâlnire cu oră și loc, nu doar „cândva”.','Spune sincer dacă nu poți ajunge și oferă o alternativă.'],['„Ne vedem curând” funcționează mai bine dacă primește și o dată.','Prietenii buni nu îți citesc gândurile, dar pot citi un mesaj clar.','O cafea cu un prieten e mai simplă decât 40 de mesaje despre când să beți cafeaua.','La jocul de societate, regulile merită citite înainte ca cineva să înceapă să câștige.']],
 ['📚 Învățare',['Alege o întrebare mică și caută o explicație verificabilă.','Explică în cuvintele tale ideea pe care tocmai ai învățat-o.','O greșeală poate arăta exact ce pas merită exersat.','Compară două metode și observă când este utilă fiecare.'],['Cartea de pe noptieră nu se citește singură, chiar dacă îi lași lumină.','Un caiet nou ajută, dar lecția trebuie totuși începută.','A sublinia toată pagina este, în fond, a colora hârtia.','Ai voie să nu știi răspunsul; motorul de căutare nu ține catalogul.']]
 ];
 // Each day of a weekly/monthly view gets the same full, date-seeded reading as the
 // daily horoscope (work, money, love, family, energy, message), minus the sign intro,
 // plus one rotating extra area (rest / friends / learning) chosen for that date.
 const extras=areas.filter(area=>/Odihnă|Prieteni|Învățare/.test(area[0]));
 const rng=funRng(funSeed('extra|'+idx+'|'+dateKey+'|'+(humor?'h':'s'))),variant=humor?2:1;
 const extra=extras[Math.floor(rng()*extras.length)];
 return funHoroscope(idx,dateKey,humor,'day').slice(1).concat(extra[0]+' — '+extra[variant][Math.floor(rng()*extra[variant].length)]);
}
`;
