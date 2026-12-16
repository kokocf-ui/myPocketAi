import {FUN_CROSSING_WORDS} from './extra_fun_crossword_words.mjs';
import {FUN_MAGAZINE_LAYOUTS} from './extra_fun_crossword_magazine.mjs';
import {FUN_ENGLISH_WORDS} from './extra_fun_crossword_en.mjs';
export const FUN_GENERATOR_SCRIPT=String.raw`// Generative offline entertainment. Every "new puzzle" is composed afresh from definitions.
const FUN_CROSSING_WORDS=${JSON.stringify(FUN_CROSSING_WORDS)};
const FUN_MAGAZINE_LAYOUTS=${JSON.stringify(FUN_MAGAZINE_LAYOUTS)};
const FUN_ENGLISH_WORDS=${JSON.stringify(FUN_ENGLISH_WORDS)};
function funCrosswordLanguage(language){return String(language||'ro').toLowerCase().split(/[-_]/)[0]}
function funCrosswordSupported(language){return Object.hasOwn(FUN_MAGAZINE_LAYOUTS,funCrosswordLanguage(language))}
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
  if(x.hints){y.hints=x.hints.map(h=>({...h,dir:h.dir==='across'?'down':'across',row:h.col,col:h.row}));y.hint=y.hints[0];}
  else if(x.hint)y.hint={...x.hint,dir:x.hint.dir==='across'?'down':'across'};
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
PISICA:'Toarce',CAINE:'Cel mai bun prieten al omului',CAL:'Are potcoave',VACA:'Rumegă pe pășune',OAIE:'Dă lână',CAPRA:'Are barbă și coarne',URS:'Iubește mierea',VULPE:'Șireată din povești',LUP:'Urlă la lună',ARICI:'Ghem cu țepi',IEPURE:'Are urechi lungi și fuge repede',LEU:'Regele junglei',TIGRU:'Felină dungată',ZEBRA:'Trecere de pietoni vie',ELEFANT:'Are trompă',ALBINA:'Lucrătoare în stup',ATE:'Fire răsucite, folosite la cusut',FLUTURE:'A fost omidă',PASARE:'Are pene',CIOARA:'Croncăne',BARZA:'Aduce copiii, în povești',RANDUNICA:'Vestește primăvara',PESTE:'Are solzi și branhii',DELFIN:'Mamifer marin jucăuș',BALENA:'Cel mai mare mamifer',
TREN:'Merge pe șine',AVION:'Decolează',MASINA:'Are volan',AUTOBUZ:'Oprește în stație',BICICLETA:'Are pedale',BARCA:'Se vâslește',VAPOR:'Navă cu aburi',DRUM:'Se parcurge',POD:'Trece peste râu',STATIE:'Loc de așteptat autobuzul',GARA:'Aici vin trenurile',AEROPORT:'Loc de îmbarcare în avion',ORAS:'Are primar',SAT:'Are uliță',STRADA:'Are trotuar',PIATA:'Aici se vând legume',PARC:'Are bănci și alei',MUZEU:'Are exponate',TEATRU:'Are scenă și cortină',CINEMA:'Aici se văd filme',BIBLIOTECA:'Are rafturi cu volume',SPITAL:'Are saloane',FARMACIE:'Se intră cu rețeta',RESTAURANT:'Are meniu',
MUZICA:'Se ascultă',CANTEC:'Are refren',PIAN:'Are clape albe și negre',VIOARA:'Se cântă cu arcuș',CHITARA:'Are șase corzi',TOBA:'Se bate',NOTA:'Do sau re',DANS:'Vals sau tango',FILM:'Are regizor',ACTOR:'Joacă roluri',POEZIE:'Are strofe',ROMAN:'Ion, de Rebreanu',POVESTE:'A fost odată ca niciodată',TIMP:'Înseamnă bani, spune proverbul',ZI:'Are 24 de ore',NOAPTE:'Când apar stelele',DIMINEATA:'Când sună alarma',SEARA:'Când apune soarele',SAMBATA:'Zi de weekend',DUMINICA:'A șaptea zi',SAPTAMANA:'Are șapte zile',AN:'Interval calendaristic obișnuit de 365 de zile',ORI:'Indică de câte dăți se repetă un fapt',MINUT:'60 de secunde',SECUNDA:'Cea mai mică unitate a ceasului',
PRIETEN:'La nevoie se cunoaște',FAMILIE:'Celula societății',MAMA:'Mama mamei e bunica',TATA:'Părinte',FRATE:'Fiul părinților tăi',SORA:'Fiica părinților tăi',COPIL:'Prunc',BUNICA:'Mama mamei',BUNIC:'Tatăl tatălui',VECIN:'Locuiește alături',ZAMBET:'Curbă care îndreaptă multe',BUCURIE:'Fericire',
AUR:'Metalul medaliei de campion',ARC:'Are săgeți',FIR:'Al Ariadnei, în labirint',NAS:'Are nări',SAC:'Se umple cu cartofi',VAS:'Recipient',COT:'Se sprijină pe masă, nepoliticos',DOR:'Cuvânt considerat greu de tradus',ZID:'Chinezesc, foarte lung',FAG:'Arbore cu jir',TEI:'Copacul lui Eminescu',NUC:'Dă nuci',OCHI:'Are pupilă',BRAD:'Pom de Crăciun',FIER:'Simbolul Fe',SARE:'Clorură de sodiu',CEAI:'Se servește la ora cinci, la englezi',SUPA:'Se mănâncă cu lingura',ALEE:'Drum prin parc',ARTA:'A șaptea e filmul',PORT:'Loc de acostare',LANA:'Fibra puloverului',STEA:'Polară, pe cer',ROUA:'Apare dimineața pe iarbă',INEL:'Se pune pe deget',SALA:'De sport sau de așteptare',TURN:'Eiffel, la Paris',ZERO:'Nimic, în cifre',NAVA:'Vas mare',LIRA:'Instrumentul lui Orfeu',
PAINE:'Se coace în cuptor',LAPTE:'Se mulge',NISIP:'Curge în clepsidră',MOARA:'Macină grâul',OPERA:'Aida, de exemplu',CAFEA:'Băutură preparată din boabe prăjite și măcinate',ZAHAR:'Îndulcitor',ROATA:'Inventată demult, se învârte',SCARA:'Are trepte',CANAL:'Dunăre-Marea Neagră, de exemplu',ARGINT:'Simbolul Ag',GHEATA:'Patinoar natural',INSULA:'Uscat în mijlocul apei',VULCAN:'Erupe',CLOPOT:'Bate în turn',CUPTOR:'Aici se coace pâinea',CETATE:'Are ziduri și creneluri',FOTBAL:'Se joacă cu mingea',CASTEL:'Bran, de exemplu',DESERT:'Sahara, de exemplu',BALCON:'Al Julietei'};
// Long words: varied verticals (the same 7 nine-letter words used to repeat) and 4-vertical layouts.
const FUN_LONG_WORDS=[
['CARTOF','Tubercul comestibil scos din pământ','Se face piure'],['METROU','Tren care circulă prin tuneluri sub oraș','Transport pe sub pământ'],['CAMION','Autovehicul mare pentru marfă','Are remorcă și transportă marfă'],['CIOCAN','Unealtă cu care bați cuie','Bate cuiul la cap'],['PERETE','Zid care desparte două camere','Pe el atârnă tablourile'],['TIGAIE','Vas plat pentru prăjit','Aici se face omleta'],['ARAGAZ','Aparat de gătit cu flacără','Are ochiuri, dar nu vede'],['PICTOR','Artist care lucrează cu pensula','Grigorescu, de exemplu'],
['TELEFON','Aparat cu care vorbești la distanță','Sună în buzunar'],['GHIOCEL','Floare albă de la sfârșitul iernii','Străpunge zăpada primul'],['VACANTA','Perioadă liberă de la școală sau muncă','Se așteaptă tot anul școlar'],['INGINER','Specialist care proiectează construcții sau mașini','Absolvent de Politehnică'],['ALFABET','Șirul literelor unei limbi','De la A la Z'],['PELICAN','Pasăre cu cioc mare și pungă','Locuitor celebru al Deltei'],['CANGURU','Animal australian care sare','Își poartă puiul în marsupiu'],['PINGUIN','Pasăre care nu zboară, dar înoată','Poartă frac la Polul Sud'],['MAIMUTA','Animal care se cațără și imită','Imită tot ce vede'],['FURNICA','Insectă mică și harnică','Harnică din fabula cu greierele'],['PATINAJ','Sport pe gheață','Se practică pe lame, pe gheață'],['BASCHET','Joc cu mingea aruncată la coș','Se înscrie la panou'],['HANDBAL','Joc cu mingea aruncată cu mâna spre poartă','Fotbal jucat cu mâna'],['TRAMVAI','Vehicul electric pe șine în oraș','Are pantograf și merge pe șine'],['CRAVATA','Accesoriu legat la gâtul cămășii','Se înnoadă la costum'],['LINGURA','Tacâm cu care mănânci supa','Tacâmul ciorbei'],['CRATITA','Vas de gătit cu toartă','Vas pe aragaz'],['CEAINIC','Vas în care fierbi apă pentru ceai','Fluieră când fierbe'],['UMBRELA','Te apără de ploaie','Se deschide când plouă'],['FRACTIE','Număr scris cu linie de fracție','Are numărător și numitor'],['ECUATIE','Egalitate cu o necunoscută','Are o necunoscută, x'],['PLANETA','Corp ceresc care se rotește în jurul unei stele','Marte, de exemplu'],['FURTUNA','Vreme cu vânt puternic și ploaie','Vine cu tunete și fulgere'],['UNIVERS','Tot ce există în spațiu','Cosmos'],['GALAXIE','Uriaș sistem de stele','Calea Lactee, de exemplu'],['ISTORIE','Știința despre trecutul oamenilor','Materie cu date și bătălii'],
['ARHITECT','Persoană care proiectează clădiri','Desenează case înainte să existe'],['SCRIITOR','Persoană care scrie cărți','Creangă, de exemplu'],['DIRECTOR','Persoana care conduce o școală sau o firmă','Conduce școala'],['CALENDAR','Tabel cu zilele anului','Se rupe filă cu filă'],['CROCODIL','Reptilă mare cu fălci puternice','Plânge fără să fie trist, se spune'],['VEVERITA','Animal mic cu coadă stufoasă, care strânge alune','Roșcată din copac'],['BROSCUTA','Amfibian mic care orăcăie','Orăcăie la baltă'],['MUZICIAN','Persoană care cântă sau compune','Enescu, de exemplu'],['ALERGARE','Deplasare rapidă pe jos','Probă de atletism'],['ACORDEON','Instrument cu burduf și clape','Are burduf'],['FARFURIE','Vas în care se servește mâncarea','Are fund, dar nu e sac'],['FRIGIDER','Aparat care păstrează alimentele la rece','Ține mâncarea la rece'],['GHIOZDAN','Geantă purtată în spate la școală','Se duce în spate la școală'],['TRIUNGHI','Figură cu trei laturi','Are trei vârfuri'],['CURCUBEU','Arc colorat pe cer după ploaie','Are șapte culori după ploaie'],['TELESCOP','Instrument pentru privit stelele','Aduce stelele mai aproape'],['DINOZAUR','Reptilă uriașă dispărută','Stăpânul Jurasicului'],['ARHEOLOG','Specialist care studiază urme vechi din pământ','Sapă după trecut'],
['PRIMAVARA','Anotimpul în care înfloresc pomii','Anotimpul mărțișorului'],['TRANDAFIR','Floare parfumată cu spini','Floarea cu spini a îndrăgostiților'],['MARGARETA','Floare cu petale albe și mijloc galben','Mă iubește, nu mă iubește'],['CIOCOLATA','Dulce din cacao','Se topește în gură'],['TELEVIZOR','Aparat pe care privești emisiuni','Are telecomandă'],['DICTIONAR','Carte cu cuvinte explicate în ordine alfabetică','DEX, de exemplu'],['EXERCITIU','Sarcină de lucru pentru exersare','Se rezolvă pentru acasă'],['FEREASTRA','Deschidere cu geam în perete','Are pervaz'],['FURCULITA','Tacâm cu dinți','Tacâm cu dinți, dar nu mușcă'],['ASTRONAUT','Persoană care zboară în spațiu','Prunariu, de exemplu'],['VIOLONCEL','Instrument mare cu coarde, ținut între genunchi','Vioară mare ținută între genunchi'],['CIOCARLIE','Pasăre cântătoare a câmpului','Cântă sus deasupra câmpului'],['MICROSCOP','Instrument care mărește lucrurile mici','Arată ce nu vede ochiul liber'],['GEOGRAFIE','Știința despre Pământ și țări','Materie cu hărți'],['CAMPIONAT','Competiție cu mai multe etape','Se câștigă la final de sezon'],['ORCHESTRA','Grup mare de muzicieni','Are dirijor'],
['TUNEL','Galerie săpată printr-un munte sau pe sub un oraș','Scurtează drumul prin munte'],
['MORCOV','Rădăcină comestibilă de culoare portocalie','Legumă crocantă, bogată în beta-caroten'],
['MAZARE','Boabe verzi care cresc în păstăi','Se scoate din păstăi și merge bine în mâncare'],
['SALATA','Preparat rece din legume proaspete','Se asezonează adesea cu ulei și oțet'],
['COSTUM','Ținută elegantă alcătuită din sacou și pantaloni','Se poartă la ocazii formale'],
['ROCHIE','Haină dintr-o singură piesă, purtată de obicei de femei','Are tiv și poate avea mâneci'],
['GIRAFA','Mamifer african cu gât foarte lung','Ajunge la frunzele din vârful copacilor'],
['CAIMAN','Reptilă asemănătoare crocodilului, întâlnită în America','Vânează în apele Americii Centrale și de Sud'],
['VULTUR','Pasăre răpitoare cu aripi largi și vedere ageră','Planează deasupra munților în căutarea hranei'],
['PAMANT','Stratul de sol pe care cresc plantele','Se afânează înainte de semănat'],
['TURISM','Călătorie făcută pentru odihnă sau explorare','Aduce vizitatori într-o regiune'],
['FURNAL','Instalație industrială pentru topirea minereului','Produce fontă la temperaturi foarte ridicate'],
['FULGER','Descărcare electrică luminoasă din timpul furtunii','Luminează cerul înainte să se audă tunetul'],
['URAGAN','Furtună tropicală cu vânturi extrem de puternice','Ciclon care poate devasta țărmurile'],
['CABANA','Adăpost simplu aflat de obicei la munte','Loc de popas pentru drumeți, departe de oraș'],
['ENIGMA','Întrebare sau situație greu de lămurit','Mister care așteaptă să fie descifrat'],
['CURIOS','Dornic să afle lucruri noi','Pune întrebări ca să înțeleagă mai bine'],
['BATERIE','Sursă portabilă de energie pentru un aparat','Se încarcă sau se schimbă când telecomanda nu mai merge'],
['LANTERNA','Aparat portabil care luminează o zonă întunecată','Ajută când se întrerupe curentul'],
['SENZOR','Dispozitiv care detectează o schimbare din mediu','Poate aprinde automat lumina când intri în cameră'],
['ALGORITM','Succesiune clară de pași pentru rezolvarea unei probleme','Instrucțiuni ordonate urmate de un program'],
['METAFORA','Figură de stil care transferă sensul unui cuvânt','Comparație implicită, fără „ca”'],
['SIMFONIE','Compoziție amplă pentru orchestră','Lucrare în mai multe părți, interpretată de muzicieni'],
['ACUARELA','Pictură realizată cu pigmenți diluați în apă','Culorile ei sunt transparente și luminoase'],
['SPECTACOL','Reprezentație oferită unui public','Poate avea actori, muzică și decoruri'],
['SCULPTURA','Artă prin care se modelează sau se cioplește un volum','O lucrare tridimensională poate fi turnată în bronz'],
['CARNAVAL','Sărbătoare publică cu măști, costume și parade','Alai vesel care precedă uneori postul'],
['COMEDIE','Piesă sau film cu ton vesel și situații amuzante','Gen dramatic care urmărește să stârnească râsul'],
['REGIZOR','Persoana care coordonează realizarea unui film sau spectacol','Alege cum prinde viață scenariul pe ecran'],
['PORTRET','Reprezentare a unei persoane, în pictură sau fotografie','Imagine concentrată pe chipul cuiva'],
['ORATORIU','Compoziție vocal-simfonică pe o temă religioasă','Lucrare amplă pentru soliști, cor și orchestră'],
['TEOREMA','Afirmație matematică demonstrată logic','Rezultat care se obține printr-o demonstrație'],
['GEOMETRIE','Ramură a matematicii care studiază formele și spațiul','Materia cu unghiuri, cercuri și corpuri'],
['FORMULA','Scriere simbolică a unei reguli sau relații','Poate exprima o lege ori compoziția unei substanțe'],
['DIAGRAMA','Reprezentare vizuală simplificată a unor date','Desen care arată legături sau evoluții'],
['PROBLEMA','Cerință care așteaptă o soluție','Exercițiu ce trebuie rezolvat pas cu pas'],
['NUMARATOR','Partea de sus a unei fracții','Stă deasupra liniei, înaintea numitorului'],
['GANDIRE','Procesul mintal prin care analizăm și judecăm','Ne ajută să legăm idei și să alegem'],
['MEMORIE','Capacitatea de a păstra și readuce informații','Face posibilă amintirea unei întâmplări'],
['RABDARE','Puterea de a aștepta fără să renunți','Ajută când rezultatul cere timp'],
['INTUITIE','Înțelegere rapidă fără raționament conștient','Presimțire bazată pe experiență'],
['ATENTIE','Concentrarea asupra unui lucru','Se pierde ușor când ești distras'],
['INDICIU','Detaliu care ajută la găsirea unui răspuns','Pistă oferită celui care dezleagă un mister'],
['SOLUTIE','Răspunsul care rezolvă o problemă','Rezultatul căutat după calcule'],
['RASPUNS','Replica dată unei întrebări','Poate fi scurt, exact sau neașteptat'],
['INVATARE','Dobândirea unor cunoștințe sau deprinderi','Se întâmplă prin exercițiu și experiență'],
['PENINSULA','Ținut legat de continent, înconjurat în mare parte de apă','O bucată de uscat intră în mare'],
['CONTINENT','Una dintre marile întinderi de uscat ale Pământului','Europa este unul dintre acestea'],
['DOBROGEA','Regiune istorică aflată între Dunăre și Marea Neagră','Ținut românesc cu deltă și litoral'],
['MUNTENIA','Regiune istorică din sudul României','Ținut românesc aflat la sud de Carpați'],
['CARPATI','Lanțul muntos care traversează România în arc','Munții ce înconjoară Podișul Transilvaniei'],
['CALATORIE','Deplasare dintr-un loc în altul, adesea pentru explorare','Poate începe cu un bilet și un bagaj'],
['DRUMETIE','Plimbare mai lungă, de obicei pe poteci montane','Se face pe jos, cu rucsacul în spate'],
['ORIENTARE','Stabilirea direcției în spațiu sau pe hartă','Folosește repere, busolă ori puncte cardinale'],
['CAMPING','Ședere în cort sau rulotă, în aer liber','Vacanță petrecută aproape de natură, fără hotel'],
['PESTERA','Cavitate naturală adâncă în stâncă','Poate avea galerii, stalactite și lilieci'],
['GHEIZER','Izvor termal care aruncă periodic apă fierbinte','Coloană de apă și abur țâșnește din pământ'],
['LACUSTA','Insectă înrudită cu greierele, uneori dăunătoare culturilor','În roiuri, poate devora recolte întregi'],
['CARBUNE','Combustibil solid format în straturi subterane','Se scoate din mină și poate fi ars pentru energie'],
['MARMURA','Piatră ornamentală care poate fi lustruită','Material folosit la statui și coloane elegante'],
['CASCADA','Apă care cade de la înălțime peste o ruptură de relief','Râu ce se prăbușește peste stânci'],
['HIPOPOTAM','Mamifer african masiv, cu viață în mare parte acvatică','Stă ziua în apă și iese noaptea la păscut'],
['CAMELEON','Reptilă care își poate schimba nuanța pielii','Are limbă lungă și ochi ce se mișcă independent'],
['ANTILOPA','Mamifer ierbivor cu picioare subțiri și coarne','Aleargă repede pe câmpiile africane'],
['RINOCER','Mamifer masiv cu unul sau două coarne pe bot','Trăiește în Africa și Asia, în ciuda numelui său'],
['PANTERA','Felină mare cu blană adesea neagră','Prădător agil, activ mai ales noaptea'],
['PASTILA','Doză solidă de medicament, de obicei mică','Se înghite cu apă la recomandarea medicului'],
['VITAMINA','Substanță necesară organismului în cantități mici','Unele se găsesc în fructe și legume'],
['SANATATE','Stare bună a organismului și a minții','Se păstrează prin odihnă, mișcare și grijă'],
['MEDICINA','Știința prevenirii, diagnosticării și tratării bolilor','Domeniu în care lucrează medicii'],
['SIMPTOM','Semn care poate indica o problemă de sănătate','Febra este un exemplu de manifestare'],
['PLACINTA','Preparat copt, cu umplutură dulce sau sărată','Se poate umple cu mere, brânză ori dovleac'],
['SARMALE','Rulouri de varză sau viță umplute cu carne și orez','Se servesc des la mesele de sărbătoare'],
['FRIPTURA','Bucată de carne gătită la cuptor sau pe grătar','Se rumenește de obicei la foc'],
['BISCUIT','Produs dulce sau sărat, copt și crocant','Se înmoaie uneori în ceai'],
['MAMALIGA','Mâncare românească din mălai fiert','Se taie felii după ce se întărește'],
];
for(const [word,clue] of FUN_LONG_WORDS)FUN_WORDS.push([word,clue]);
for(const [word,,hard] of FUN_LONG_WORDS)FUN_HARD_CLUES[word]=hard;
FUN_HARD_CLUES.MIERE='Aurul lichid al stupului';FUN_HARD_CLUES.PLAJA='Țărm cu nisip';FUN_HARD_CLUES.MAMA='Cea care te-a născut';
// Lattice crossword: odd rows are word rows, even rows hold definitions and the vertical
// words passing through them. EVERY horizontal and vertical run of 2+ letters is a real
// dictionary word with its own definition; letters are never stacked without forming a word.
let FUN_WORDS_BY_LENGTH=null;
function funWordsByLength(){
 if(FUN_WORDS_BY_LENGTH)return FUN_WORDS_BY_LENGTH;
 FUN_WORDS_BY_LENGTH={};
 for(const w of FUN_WORDS)(FUN_WORDS_BY_LENGTH[w[0].length]||=[]).push(w);
 return FUN_WORDS_BY_LENGTH;
}
function funLatticeLayout(R,W,target,rng,loose){
 const vert=[],passes=new Set(),nv=target-R*2,chosen=[];
 for(const c of funShuffle(Array.from({length:W-1},(_,i)=>i+1),rng))if(!chosen.some(x=>Math.abs(x-c)<2))chosen.push(c);
 const minV=loose?(R===5?4:6):nv;
 for(const c of chosen.slice(0,2+Math.floor(rng()*3))){
  let s=Math.floor(rng()*2);
  while(s<R-1&&vert.length<nv){
   const e=Math.min(R-1,s+1+Math.floor(rng()*Math.min(4,R-1-s)));
   vert.push({col:c,row:2*s+1,len:2*(e-s)+1});
   for(let r=2*s+1;r<=2*e+1;r++)passes.add(r+','+c);
   s=e+1+(rng()<.4?1:0);
  }
 }
 if(vert.length<minV)return null;
 const across=[];
 for(let k=0;k<R;k++){
  const row=2*k+1,free=[];
  for(let c=4;c<=W-4;c++)if(!passes.has(row+','+c))free.push(c);
  if(!free.length)return null;
  const sep=free[Math.floor(rng()*free.length)];
  across.push({row,col:1,len:sep-1,dir:'across'},{row,col:sep+1,len:W-1-sep,dir:'across'});
 }
 return {H:2*R,W,slots:across.concat(vert.map(v=>({...v,dir:'down'})))};
}
// Bounded backtracking, most-constrained slot first; every word is used once.
function funLatticeFill(layout,rng){
 const {W,slots}=layout,cells=[],used=new Set(),words=[];let budget=5000;
 for(const s of slots)s.cells=Array.from({length:s.len},(_,i)=>(s.row+(s.dir==='down'?i:0))*W+s.col+(s.dir==='across'?i:0));
 const fits=s=>(funWordsByLength()[s.len]||[]).filter(w=>!used.has(w[0])&&s.cells.every((k,i)=>!cells[k]||cells[k]===w[0][i]));
 function rec(){
  if(--budget<0)return false;
  let best=-1,list=null;
  for(let i=0;i<slots.length;i++)if(!words[i]){
   const f=fits(slots[i]);
   if(!f.length)return false;
   if(!list||f.length<list.length){best=i;list=f}
  }
  if(best<0)return true;
  const s=slots[best];
  for(const w of funShuffle(list,rng).slice(0,12)){
   const prev=s.cells.map(k=>cells[k]);
   s.cells.forEach((k,i)=>cells[k]=w[0][i]);used.add(w[0]);words[best]=w;
   if(rec())return true;
   s.cells.forEach((k,i)=>cells[k]=prev[i]);used.delete(w[0]);words[best]=null;
  }
  return false;
 }
 return rec()?words:null;
}
// Literal adjacency is the crossword contract: bars never stop a word.
// Every 2+ run has a definition, and almost all letters belong to BOTH axes.
let FUN_ARROW_DICTIONARY=null,FUN_ARROW_INDEX=null;
function funArrowWords(language='ro'){
 const lang=funCrosswordLanguage(language);
 if(!funCrosswordSupported(lang))throw Error('CROSSWORD_LANGUAGE_UNAVAILABLE');
 if(lang==='en')return FUN_ENGLISH_WORDS;
 if(!FUN_ARROW_DICTIONARY){
  const words=new Map(FUN_WORDS.map(w=>[w[0],w]));
  for(const w of FUN_CROSSING_WORDS)if(!words.has(w[0]))words.set(w[0],w);
  FUN_ARROW_DICTIONARY=[...words.values()];
 }
 return FUN_ARROW_DICTIONARY;
}
function funArrowSlots(template){
 const {width:W,height:H,mask}=template,slots=[];
 for(const dir of ['across','down'])for(let r=1;r<H;r++)for(let c=1;c<W;c++){
  const dr=dir==='down'?1:0,dc=1-dr;
  if(mask[r*W+c]!=='1'||mask[(r-dr)*W+c-dc]==='1')continue;
  const cells=[];
  for(let rr=r,cc=c;rr<H&&cc<W&&mask[rr*W+cc]==='1';rr+=dr,cc+=dc)cells.push(rr*W+cc);
  if(cells.length>1)slots.push({row:r,col:c,dir,cells,len:cells.length,hintRow:r-dr,hintCol:c-dc});
 }
 if(template.hints){if(template.hints.length!==slots.length)throw Error('Invalid crossword clue mapping');slots.forEach((s,i)=>{s.hintRow=Math.floor(template.hints[i]/W);s.hintCol=template.hints[i]%W})}
 return slots;
}
function funArrowFill(slots,rng,language='ro'){
 const lang=funCrosswordLanguage(language);
 if(!FUN_ARROW_INDEX)FUN_ARROW_INDEX={};
 if(!FUN_ARROW_INDEX[lang]){
  const by={},at={};
  for(const w of funArrowWords(lang)){
   (by[w[0].length]||=[]).push(w);
   for(let i=0;i<w[0].length;i++)(at[w[0].length+','+i+','+w[0][i]]||=[]).push(w);
  }
  FUN_ARROW_INDEX[lang]={by,at};
 }
 const {by,at}=FUN_ARROW_INDEX[lang],grid=[],answers=[],used=new Set();let budget=350;
 function fits(s){
  let pool=by[s.len]||[];
  for(let i=0;i<s.cells.length;i++)if(grid[s.cells[i]]){
   const list=at[s.len+','+i+','+grid[s.cells[i]]]||[];
   if(list.length<pool.length)pool=list;
  }
  return pool.filter(w=>!used.has(w[0])&&s.cells.every((k,i)=>!grid[k]||grid[k]===w[0][i]));
 }
 function rec(){
  if(--budget<0)return false;
  let best=-1,list=null;
  for(let i=0;i<slots.length;i++)if(!answers[i]){
   const f=fits(slots[i]);if(!f.length)return false;
   if(!list||f.length<list.length){best=i;list=f;if(f.length===1)break;}
  }
  if(best<0)return true;
  const slot=slots[best];
  for(const word of funShuffle(list,rng)){
   const prev=slot.cells.map(k=>grid[k]);
   slot.cells.forEach((k,i)=>grid[k]=word[0][i]);used.add(word[0]);answers[best]=word;
   if(rec())return true;
   slot.cells.forEach((k,i)=>grid[k]=prev[i]);used.delete(word[0]);answers[best]=null;
  }
  return false;
 }
 return rec()?answers:null;
}
function funGenerateDenseArrow(seed,language='ro'){
 const lang=funCrosswordLanguage(language);if(!funCrosswordSupported(lang))throw Error('CROSSWORD_LANGUAGE_UNAVAILABLE');
 const layouts=FUN_MAGAZINE_LAYOUTS[lang],rng=funRng(seed>>>0),template=layouts[Math.floor(rng()*layouts.length)];
 const {width:W,height:H}=template,slots=funArrowSlots(template);
 const dictionary=new Map(funArrowWords(lang).map(w=>[w[0],w]));
 // A bounded search varies answers. An independently validated full fill is
 // retained for every geometry: failure NEVER becomes random padding letters.
 const words=funArrowFill(slots,rng,lang)||template.words.map(w=>dictionary.get(w));
 const grid=Array.from({length:H*W},()=>({letter:'',hint:null}));
 grid[0].legend=true;
 const entries=slots.map((s,i)=>{
  const word=words[i];if(!word)throw Error('Missing crossword definition');
  const clue=lang==='ro'?(FUN_HARD_CLUES[word[0]]||word[1]):word[1];
  s.cells.forEach((k,j)=>{if(grid[k].letter&&grid[k].letter!==word[0][j])throw Error('Crossword crossing mismatch');grid[k].letter=word[0][j]});
  const hint={clue,dir:s.dir,entryId:i+1,row:s.row,col:s.col},cell=grid[s.hintRow*W+s.hintCol];
  (cell.hints||=[]).push(hint);cell.hint=cell.hints[0];
  return {word:word[0],clue,row:s.row,col:s.col,dir:s.dir,hintRow:s.hintRow,hintCol:s.hintCol,number:i+1,entryId:i+1};
 });
 if(grid.some(c=>!c.letter&&!c.hint&&!c.legend||c.letter&&c.hint))throw Error('Invalid crossword cell');
 const board={mode:'integrame',language:lang,seed,width:W,height:H,grid,entries,
  density:grid.filter(c=>c.letter||c.hint).length/grid.length,style:'magazine',
  layout:{mask:template.mask}};
 const key=e=>[e.row,e.col,e.dir,e.word].join(':');
 const expected=new Set(entries.map(key)),runs=funPuzzleRuns(board);
 if(runs.length!==entries.length||runs.some(e=>!expected.has(key(e))))throw Error('Undefined adjacent crossword run');
 return funModulo(seed,2)?funTransposePuzzle(board):board;
}
function funGeneratePuzzle(mode='rebus',seed=funPuzzleSeed(),difficulty='dificil',language='ro'){
 if(mode==='integrame')return funGenerateDenseArrow(seed,language);
 const arrow=mode==='integrame',medium=difficulty==='mediu',rng=funRng(seed>>>0);
 const R=medium?5:6;let W=10;
 const target=arrow?(medium?14+Math.floor(rng()*7):18+Math.floor(rng()*7)):(medium?16:20);
 // Several valid fills are built; the densest (fewest dark squares) is kept.
 let best=null;
 for(let attempt=0,found=0;attempt<900&&found<5;attempt++){
  const layout=funLatticeLayout(R,W,target,rng,arrow);
  const words=layout&&funLatticeFill(layout,rng);
  if(!words)continue;found++;
  const letters=new Set(layout.slots.flatMap(s=>s.cells)).size;
  if(!best||letters>best.letters)best={layout,words,letters};
 }
 if(!best)throw Error('Crossword generation failed');
 const clueOf=w=>(!medium&&FUN_HARD_CLUES[w[0]])||w[1];
 const {layout,words}=best;let H=layout.H,grid=Array.from({length:H*W},()=>({letter:'',hint:null}));
 let entries=layout.slots.map((s,i)=>{
  const w=words[i],ent={word:w[0],clue:clueOf(w),row:s.row,col:s.col,dir:s.dir,number:0};
  s.cells.forEach((k,j)=>grid[k].letter=w[0][j]);
  const hr=s.dir==='down'?s.row-1:s.row,hc=s.dir==='down'?s.col:s.col-1;
  if(arrow){ent.hintRow=hr;ent.hintCol=hc;grid[hr*W+hc].hint={clue:ent.clue,dir:s.dir}}
  return ent;
 });
 for(const cell of grid)if(!cell.letter&&!cell.hint)cell.block=true;
 {let rmin=grid.length,w=W,rmax=-1,cmin=w,cmax=-1;
  grid.forEach((cell,idx)=>{if(cell.letter||cell.hint){const rr=Math.floor(idx/w),cc=idx%w;if(rr<rmin)rmin=rr;if(rr>rmax)rmax=rr;if(cc<cmin)cmin=cc;if(cc>cmax)cmax=cc;}});
  if(rmax>=0){const nW=cmax-cmin+1,nH=rmax-rmin+1,ng=Array.from({length:nW*nH},()=>({letter:'',hint:null,block:false}));
   for(let r=rmin;r<=rmax;r++)for(let c=cmin;c<=cmax;c++){const s=grid[r*w+c],d=ng[(r-rmin)*nW+(c-cmin)];d.letter=s.letter;d.hint=s.hint;if(!d.letter&&!d.hint)d.block=true;}
   grid=ng;const nEntries=entries.map(e=>({...e,row:e.row-rmin,col:e.col-cmin,hintRow:e.hintRow!=null?e.hintRow-rmin:e.hintRow,hintCol:e.hintCol!=null?e.hintCol-cmin:e.hintCol}));
   entries=nEntries;W=nW;H=nH;}}
 const numbered=new Map();
 entries.slice().sort((x,y)=>x.row-y.row||x.col-y.col||(x.dir==='across'?-1:1)).forEach(e=>{
  const k=e.row+','+e.col;
  if(!numbered.has(k))numbered.set(k,numbered.size+1);
  e.number=numbered.get(k);
 });
 const filled=grid.filter(cell=>cell.letter||cell.hint).length;
 const board={mode,seed,difficulty,width:W,height:H,grid,entries,density:filled/grid.length,style:'lattice',
  layout:{rows:R,separators:layout.slots.filter(s=>s.dir==='across'&&s.col>1).map(s=>s.col-1),verticals:layout.slots.filter(s=>s.dir==='down').map(s=>({col:s.col,row:s.row,length:s.len}))}};
 // Medium boards are square, so half of them are turned: word columns instead of word rows.
 return arrow&&H<=W&&funModulo(seed,2)===1?funTransposePuzzle(board):board;
}
// Every maximal run of 2+ letters (both directions) must be exactly one entry.
function funPuzzleRuns(p){
 const runs=[],at=(r,c)=>r>=0&&c>=0&&r<p.height&&c<p.width&&p.grid[r*p.width+c].letter;
 for(const dir of ['across','down'])for(let r=0;r<p.height;r++)for(let c=0;c<p.width;c++){
  const dr=dir==='down'?1:0,dc=1-dr;
  if(!at(r,c)||at(r-dr,c-dc))continue;
  let word='';for(let i=0;at(r+dr*i,c+dc*i);i++)word+=at(r+dr*i,c+dc*i);
  if(word.length>1)runs.push({row:r,col:c,dir,word});
 }
 return runs;
}
const FUN_QUOTES_DAILY=funShuffle(FUN_QUOTES.slice(),funRng(20261206));
function funDailyMaximEntry(dateKey){return FUN_QUOTES_DAILY[funModulo(funDayNumber(dateKey),FUN_QUOTES_DAILY.length)]}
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
