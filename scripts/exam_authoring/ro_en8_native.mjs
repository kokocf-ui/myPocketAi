// Evaluarea Națională · clasa a VIII-a — Limba și literatura MAGHIARĂ maternă.
// Bancă ORIGINALĂ de antrenament, după structura modelului oficial 2026 (2 ore, 90 + 10 puncte):
//   I. TÉTEL 60p — A. nem irodalmi szöveg értése (30p) · B. nyelvtan (30p; a hivatalos feladat a szöveg mondataira épül,
//   itt önálló példamondatokkal gyakorolunk)
//   II. TÉTEL 30p — irodalmi (elbeszélő) szöveg: események sorrendje, részlet értelmezése, szereplők viszonya,
//   elbeszélés nézőpontváltással (15p)
// Minden szöveg EREDETI, gyakorlásra írt szöveg.
import {bankKit,lesson} from './_kit.mjs';
const {items,S,M,N,O,MA,OR}=bankKit('ro-en8-hu-');

const set=(t1,x1,t2,x2)=>({kind:'training',title:'1. szöveg: '+t1+' · 2. szöveg: '+t2,text:'1. SZÖVEG — '+t1+'\n\n'+x1+'\n\n2. SZÖVEG — '+t2+'\n\n'+x2});
const passages={
 e1:set('Kert az iskolaudvaron',
`Két évvel ezelőtt a Gyöngyvirág Általános Iskola udvarának hátsó része még szürke, betonozott terület volt, ahová senki sem szeretett kimenni. Ma paradicsom, bab, tök és fűszernövények nőnek ott, a sarokban pedig méhbarát virágos rét virít.

Az ötlet Kovács Réka hetedikes diáktól származik. Két évvel ezelőtt ősszel levelet írt az igazgatónak, amelyben azt javasolta, hogy a diákok maguk gondozzanak egy kis kertet. Az igazgató támogatta a tervet, a szülők pedig szerszámokkal és munkával segítettek. Tavasszal feltörték a betont, termőföldet hordtak, és elvetették az első magokat.

A kert gondozását az osztályok felváltva végzik. Nyáron, amikor nincs tanítás, a diákok beosztás szerint járnak be öntözni. A termést az iskolai menzán használják fel: a szakácsnénik már a második ősszel saját tököt főztek.

A tanárok szerint a kert nemcsak friss zöldséget ad. A biológiaórák egy részét kint tartják, a diákok megtanulnak csapatban dolgozni, és jobban megbecsülik az ételt: amióta maguk termesztik a zöldséget, sokkal kevesebb a pazarlás a menzán. Réka szerint a legjobb az egészben az, hogy „a szünetekben már nem a telefonunkat nézzük, hanem azt, hogy megnőtt-e a paradicsom”.

Jövő tavasszal esővízgyűjtő hordót szerelnek fel, és komposztálót is építenek, hogy a konyhai hulladékból a kert számára trágya legyen.`,
 'Nagyapa órája',
`Nagyapa műhelye a ház végében volt, és mindig olajszag meg fűrészpor illata lengte be. Tizenkét éves voltam, amikor egy szombat reggel behívott, és az asztalra tett egy régi zsebórát.
– Ez a dédapádé volt – mondta. – Negyven éve nem jár. Ha megjavítod, a tiéd.
Nevettem. Hogyan javítanék meg egy órát, amikor a biciklim láncát sem tudom felrakni? De nagyapa nem nevetett. Adott egy nagyítót, egy csipeszt meg egy apró csavarhúzót, és leült mellém.
Az első napon csak szétszedtük. Minden fogaskereket, rugót és csavart egy fehér papírlapra tettünk, sorban, ahogy kivettük. A második hétvégén kiderült, hogy egy aprócska rugó eltört. Nagyapa elküldött a városba egy öreg órásmesterhez, aki morogva, de kikereste nekem a megfelelőt a fiókjai mélyéről.
Aztán jött a nehezebb rész: mindent összerakni. Kétszer is elrontottam, egyszer egy csavar elgurult, és fél óráig kerestük a padló résében. Majdnem sírtam. Nagyapa ilyenkor csak annyit mondott:
– Az órának van ideje. Neked is.
A harmadik hétvégén, amikor felhúztam, az óra megmozdult. Tik-tak. Halk volt, mint egy szívdobogás. Nagyapa nem szólt, csak megszorította a vállamat, és láttam, hogy a szeme sarkában megcsillan valami.
Az óra ma is nálam van. Néha késik pár percet, de én nem állítom be. Úgy érzem, abban a néhány percben ott van nagyapa türelme.`),
 e2:set('A Kőkapu-szoros tanösvény',
`A Kőkapu-szoros tanösvény egy négy kilométer hosszú, jelzett gyalogút, amely a falu központjától indul, és a szoros legszebb pontjain vezet végig. Útközben tizenkét táblán olvashatunk a környék növényeiről, állatairól és a mészkősziklák kialakulásáról. Az ösvény bejárása átlagos tempóban körülbelül két és fél órát vesz igénybe.

A túra a régi malomnál kezdődik, ahol egy kis kiállítás mutatja be, hogyan őrölték egykor a gabonát. Innen egy fahídon átkelve érünk a szoros bejáratához, a Kőkapuhoz: ez egy természetes sziklakapu, amelyet a patak vájt ki évezredek alatt. A harmadik szakaszon meredek lépcsők vezetnek fel a kilátóhoz, ahonnan tiszta időben az egész völgy belátható. Végül egy bükkerdőn át ereszkedünk vissza a faluba.

Fontos tudnivalók: az ösvény novembertől márciusig zárva tart, mert a lépcsők jegesek lehetnek. Kutyát csak pórázon szabad bevinni. Tilos a tűzrakás és a virágszedés, hiszen a szorosban több védett növény is él. Tizenkét év alatti gyerekek csak felnőtt kíséretében indulhatnak útnak. Belépődíj nincs, de a malomnál önkéntes adományt gyűjtenek az ösvény karbantartására.

Kényelmes túracipőt és elegendő vizet vigyél magaddal: az útvonalon nincs forrás!`,
 'Az új lány',
`Szeptember harmadik hetében új lány érkezett az osztályunkba. Az osztályfőnök csak annyit mondott, hogy Lilinek hívják, és a családja Angliából költözött haza. Lili az utolsó padba ült, egyedül, és a szünetekben is a helyén maradt, egy vastag könyvet olvasva.
Mi, a többiek, eleinte nem foglalkoztunk vele. Aztán valaki észrevette, hogy furcsán ejt egyes szavakat, és Dani – aki mindig mindenen viccelődik – utánozni kezdte. Nevettünk. Én is nevettem, pedig közben valami szorította a torkomat.
Egy pénteki napon elmaradt a rajzóra, és a könyvtárba küldtek minket. Csak egy szabad hely volt, Lili mellett. Leültem. Egy ideig hallgattunk, aztán észrevettem, hogy a könyv, amelyet olvas, az én kedvencem: egy kalandregény egy elveszett szigetről.
– Te is olvastad? – kérdeztem halkan.
Lili felnézett, és először láttam mosolyogni.
– Háromszor – mondta. – Angliában ez volt az egyetlen magyar könyvem. Ebből tanultam meg igazán olvasni magyarul.
Egész órán a szigetről beszélgettünk, a szereplőkről, a titkos térképről. Kicsengetéskor nem akartam, hogy vége legyen.
Hétfőn, amikor Dani megint utánozni kezdte, felálltam. Remegett a térdem, de kimondtam:
– Elég. Próbálj meg te élni egy másik országban!
Az osztály elcsendesedett. Dani elvörösödött, és leült.
Aznap Lili már nem egyedül ebédelt.`),
 e3:set('Könyvtári éjszaka – program',
`A Városi Könyvtár idén is megrendezi a gyerekek kedvenc eseményét, a Könyvtári éjszakát. A rendezvény péntek este hat órától szombat reggel nyolc óráig tart, és 10–14 éves gyerekeknek szól. A részvétel ingyenes, de előzetes jelentkezés szükséges, mert legfeljebb negyven gyereket tudunk fogadni.

Program:
18.00 – Érkezés, ismerkedős játékok az olvasóteremben
19.00 – Vacsora (pizza és gyümölcs)
20.00 – Könyvdetektívek: kincskeresés a polcok között, rejtvényekkel
21.30 – Találkozó egy gyerekkönyvíróval, aki legújabb könyvéről mesél, és válaszol a kérdésekre
23.00 – Zseblámpás felolvasás a gyerekrészlegben
24.00 – Alvás hálózsákban a nagyteremben
7.00 – Reggeli és búcsú

Mit hozz magaddal? Hálózsákot, párnát, zseblámpát, pizsamát, fogkefét és egy kedvenc könyvet, amelyet szívesen bemutatnál a többieknek. Telefont hozhatsz, de este tíz után a könyvtárosoknál kell leadni; reggel visszakapod.

Ha ételallergiád van, jelentkezéskor jelezd! A gyerekek felügyeletéről nyolc könyvtáros és önkéntes gondoskodik. A szülők reggel hét és nyolc óra között vihetik haza gyermeküket.

Jelentkezni a könyvtár pultjánál vagy telefonon lehet, a hónap utolsó szerdájáig.`,
 'Bundás',
`Azon a télen egyetlen éjszaka alatt térdig ért a hó. Reggel, amikor kinyitottam az ajtót, Bundás nem rohant elém, mint máskor. Üres volt a kutyaól.
Apa a nyomokat nézte: a kerítés alatt kiásott lyuk vezetett ki, a nyomok pedig az erdő felé tűntek el.
– A vihar elől menekült, vagy egy őzet követett – mondta. – Megjön magától.
De Bundás nem jött meg. Délben sem, délután sem. Nem tudtam enni, folyton az ablakhoz szaladtam. Anya azt mondta, ne aggódjak, Bundás okos kutya. Én tudtam, hogy Bundás már öreg, és a bal hátsó lába sem a régi.
Délután háromkor felvettem a csizmámat, és szó nélkül kimentem. Az erdőszélen a nyomokat már alig lehetett látni, a hó mindent betemetett. Kiabáltam: – Bundás! Bundás! –, de csak a varjak feleltek.
Már sötétedett, amikor apa utolért. Nem szidott meg. Elővette a zseblámpáját, és együtt mentünk tovább. A patakhoz érve halk nyüszítést hallottunk. Bundás a parti bokrok közé szorult, a lába beakadt egy gyökérbe, a bundáját jégcsapok borították.
Apa kiszabadította, és a kabátjába csavarta. Hazafelé egyikünk sem beszélt. Otthon anya meleg takarót terített a kályha elé, Bundás pedig, mintha mi sem történt volna, elaludt.
Én éjfélig mellette ültem. Apa egyszer megállt az ajtóban, és azt mondta:
– Bátor voltál. De legközelebb szólj nekem is.
Bólintottam. Tudtam, hogy igaza van.`)
};

// ── I. TÉTEL A: nem irodalmi szöveg (4+2+2+2+4+4+4+6+2 = 30 pont) ──
const A=(p,o)=>({part:'I.A',passage:p,...o});
function readingTasks(p,c){
 O(p+'-a1','reading',c.q1+' (1. szöveg)',c.b1.map(x=>[x,1]),c.e1,A(p,{difficulty:1,time:240}));
 S(p+'-a2','reading',c.q2+' (1. szöveg)',c.c2,0,c.e2,A(p,{points:2,difficulty:1,time:90}));
 S(p+'-a3','reading',c.q3+' (1. szöveg)',c.c3,0,c.e3,A(p,{points:2,difficulty:1,time:90}));
 S(p+'-a4','reading',c.q4+' (1. szöveg)',c.c4,0,c.e4,A(p,{points:2,difficulty:2,time:90}));
 MA(p+'-a5','reading',c.q5+' (1. szöveg)',c.pairs,c.e5,A(p,{points:4,difficulty:2,time:180}));
 M(p+'-a6','reading','Melyik állítások igazak az 1. szöveg alapján? Jelöld az összes igaz állítást!',c.tf,[0,1],c.e6,A(p,{points:4,difficulty:2,time:150}));
 O(p+'-a7','reading','Értelmezd az 1. szöveg alapján a következő szavakat, kifejezéseket: '+c.words.map(x=>'„'+x[0]+'”').join('; ')+'!',c.words.map(x=>[x[0]+' = '+x[1],1]),'Minden helyes értelmezés, magyarázat vagy rokon értelmű kifejezés 1 pontot ér.',A(p,{difficulty:2,time:300}));
 O(p+'-a8','reading',c.q8+' Fejtsd ki válaszodat 3–4 mondatban, az 1. szöveg információit is felhasználva!',[['Egyértelmű, vállalt vélemény',2],['Legalább két, az 1. szövegből vett információ felhasználása',2],['Kifejtett, összefüggő, 3–4 mondatos indoklás',2]],'Bármelyik vélemény elfogadható, ha a szöveg információira épül, és meg is indokolod.',A(p,{difficulty:2,time:420}));
 S(p+'-a9','reading','Mi az 1. szöveg fő célja?',c.c9,0,c.e9,A(p,{points:2,difficulty:1,time:60}));
}
readingTasks('e1',{
 q1:'Milyen előnyei vannak az iskolakertnek? Írj ki a szövegből 4 példát!',b1:['friss zöldséget ad a menzának','a biológiaórák egy részét kint tartják','a diákok megtanulnak csapatban dolgozni','kevesebb a pazarlás, jobban megbecsülik az ételt'],e1:'A negyedik bekezdés sorolja fel az előnyöket; Réka megjegyzése (kevesebb telefonozás) is elfogadható.',
 q2:'Kitől származott az iskolakert ötlete?',c2:['Kovács Réka hetedikes diáktól','az iskola igazgatójától','a szakácsnéniktől','a biológiatanártól'],e2:'„Az ötlet Kovács Réka hetedikes diáktól származik.”',
 q3:'Mi történik a kert termésével?',c3:['az iskolai menzán használják fel','a piacon árusítják','a diákok hazaviszik','a méheknek adják'],e3:'„A termést az iskolai menzán használják fel.”',
 q4:'Hogyan oldják meg a nyári öntözést?',c4:['a diákok beosztás szerint járnak be öntözni','automata öntözőrendszer működik','a szülők öntöznek minden nap','nyáron nem öntöznek'],e4:'„Nyáron … a diákok beosztás szerint járnak be öntözni.”',
 q5:'Társítsd az eseményeket a megfelelő időponttal!',pairs:[['két évvel ezelőtt ősszel','Réka levelet írt az igazgatónak'],['az első tavasszal','feltörték a betont, termőföldet hordtak'],['nyaranta','a diákok beosztás szerint öntöznek'],['jövő tavasszal','esővízgyűjtő hordót szerelnek fel']],e5:'A szöveg időrendben haladva mutatja be a kert történetét és terveit.',
 tf:['A szülők szerszámokkal és munkával segítettek.','A konyhai hulladékból komposzt készül majd.','A kert helyén korábban játszótér volt.','A kertet egyetlen osztály gondozza.'],e6:'A kert helyén betonozott terület volt, és az osztályok felváltva gondozzák.',
 words:[['virít','élénk színben virágzik'],['menza','iskolai étkezde, ebédlő'],['beosztás szerint','előre megtervezett sorrendben, váltva'],['pazarlás','fölösleges elhasználás, kidobás']],
 q8:'Szívesen részt vennél egy iskolakert gondozásában?',
 c9:['egy iskolai kezdeményezés bemutatása','egy kertészeti termék reklámozása','a betonozás előnyeinek ismertetése','egy vers elemzése'],e9:'A szöveg tájékoztat egy diákötletből született iskolai kertprojektről.'
});
readingTasks('e2',{
 q1:'Írj ki a szövegből 4 szabályt vagy tilalmat, amelyet a tanösvényen be kell tartani!',b1:['kutyát csak pórázon szabad bevinni','tilos a tűzrakás','tilos a virágszedés','12 év alatti gyerekek csak felnőtt kíséretében indulhatnak'],e1:'A „Fontos tudnivalók” rész sorolja fel a szabályokat; a téli zárva tartás is elfogadható.',
 q2:'Milyen hosszú a tanösvény?',c2:['négy kilométer','két és fél kilométer','tizenkét kilométer','egy kilométer'],e2:'„…egy négy kilométer hosszú, jelzett gyalogút.” A két és fél óra a bejárás ideje.',
 q3:'Mi a Kőkapu?',c3:['egy természetes sziklakapu, amelyet a patak vájt ki','egy régi vízimalom bejárata','a falu középkori kapuja','egy fából épült kilátó'],e3:'„…egy természetes sziklakapu, amelyet a patak vájt ki évezredek alatt.”',
 q4:'Miért van zárva az ösvény novembertől márciusig?',c4:['mert a lépcsők jegesek lehetnek','mert az állatok ilyenkor alszanak','mert ilyenkor gyűjtik az adományokat','mert a malomban kiállítás van'],e4:'„…novembertől márciusig zárva tart, mert a lépcsők jegesek lehetnek.”',
 q5:'Társítsd az útvonal szakaszait azzal, ami ott található!',pairs:[['a túra kezdete','a régi malom és a kiállítás'],['a fahíd után','a Kőkapu'],['a harmadik szakasz','meredek lépcsők és kilátó'],['a visszaút','bükkerdő']],e5:'A második bekezdés a túra szakaszait sorrendben írja le.',
 tf:['Az ösvényen tizenkét tájékoztató tábla van.','A belépés ingyenes, de lehet adományozni.','Az útvonalon több forrás is van.','Kutyát egyáltalán nem szabad bevinni.'],e6:'A szöveg szerint nincs forrás az útvonalon, a kutyát pedig pórázon be lehet vinni.',
 words:[['szoros','két hegyoldal közötti keskeny völgy'],['pórázon','szíjon, kötélen vezetve'],['védett növény','törvény által oltalmazott, nem szedhető növény'],['önkéntes adomány','saját akaratból adott pénz, ajándék']],
 q8:'Elmennél-e az osztályoddal erre a tanösvényre?',
 c9:['hogy tájékoztasson egy tanösvényről és a látogatás szabályairól','hogy elmeséljen egy kirándulás közben történt kalandot','hogy bemutassa a malomipar történetét','hogy meggyőzzön a kutyatartás előnyeiről'],e9:'Tájékoztató szöveg: útvonalat, látnivalókat és szabályokat ismertet.'
});
readingTasks('e3',{
 q1:'Írj ki a szövegből 4 dolgot, amelyet magaddal kell vinned a Könyvtári éjszakára!',b1:['hálózsák','párna','zseblámpa','kedvenc könyv'],e1:'A „Mit hozz magaddal?” rész sorolja fel: hálózsák, párna, zseblámpa, pizsama, fogkefe, kedvenc könyv.',
 q2:'Kiknek szól a rendezvény?',c2:['10–14 éves gyerekeknek','minden korosztálynak','csak felnőtteknek','óvodásoknak'],e2:'„…10–14 éves gyerekeknek szól.”',
 q3:'Miért szükséges az előzetes jelentkezés?',c3:['mert legfeljebb negyven gyereket tudnak fogadni','mert a részvételi díj magas','mert a vacsorát előre ki kell fizetni','mert csak lányok jelentkezhetnek'],e3:'„…előzetes jelentkezés szükséges, mert legfeljebb negyven gyereket tudunk fogadni.”',
 q4:'Mi történik a telefonokkal?',c4:['este tíz után le kell adni őket, reggel visszakapják','egyáltalán nem szabad telefont vinni','egész éjszaka használhatók','a szülőknek kell elvinniük'],e4:'„Telefont hozhatsz, de este tíz után a könyvtárosoknál kell leadni; reggel visszakapod.”',
 q5:'Társítsd az időpontokat a programokkal!',pairs:[['20.00','kincskeresés a polcok között'],['21.30','találkozó egy gyerekkönyvíróval'],['23.00','zseblámpás felolvasás'],['7.00','reggeli és búcsú']],e5:'A program időrendi táblázatából kereshetők ki a párok.',
 tf:['A részvétel ingyenes.','A gyerekek a nagyteremben alszanak.','A rendezvény szombat estétől vasárnap reggelig tart.','A gyerekekre két könyvtáros vigyáz.'],e6:'A rendezvény péntek estétől szombat reggelig tart, a felügyeletet nyolc felnőtt látja el.',
 words:[['előzetes jelentkezés','a rendezvény előtti feliratkozás'],['felügyelet','vigyázás, ellenőrzés'],['ételallergia','bizonyos ételekre adott kóros szervezeti reakció'],['olvasóterem','a könyvtár olvasásra szolgáló helyisége']],
 q8:'Szívesen részt vennél a Könyvtári éjszakán?',
 c9:['hogy tájékoztasson egy rendezvényről, és jelentkezésre buzdítson','hogy egy regényt elemezzen','hogy egy könyvtáros életét bemutassa','hogy elmeséljen egy kalandot'],e9:'Programismertető, felhívó szöveg: időpontokat, szabályokat és a jelentkezés módját közli.'
});

// ── I. TÉTEL B: nyelvtan (10 × 3 pont egy 20 feladatos készletből) ──
const G=(id,prompt,choices,expl,d=2)=>S(id,'grammar',prompt,choices,0,expl,{part:'I.B',points:3,difficulty:d,time:75});
G('g01','Melyik szófajú a kiemelt szó? „Az ügyes diák GYORSAN megoldotta a feladatot.”',['határozószó','melléknév','ige','névutó'],'A „gyorsan” a cselekvés módját fejezi ki (hogyan?): határozószó.',1);
G('g02','Mi az alany a mondatban? „A kertben virágzik a régi almafa.”',['a régi almafa','a kertben','virágzik','régi'],'Az alany arra felel: ki? mi? – Mi virágzik? A régi almafa.',1);
G('g03','Mi a tárgy a mondatban? „Réka minden reggel megöntözi a paradicsomot.”',['a paradicsomot','Réka','minden reggel','megöntözi'],'A tárgy arra felel: kit? mit? – és -t ragot kap: a paradicsomot.',1);
G('g04','Milyen mondatrész a kiemelt szó? „A gyerekek a KÖNYVTÁRBAN aludtak.”',['helyhatározó','időhatározó','tárgy','jelző'],'Hol aludtak? A könyvtárban: helyhatározó.',1);
G('g05','Melyik a birtokos jelző? „A ház teteje megrongálódott a viharban.”',['a ház','teteje','megrongálódott','a viharban'],'A birtokos jelző a birtokost jelöli (kinek a …?): a ház (teteje).',2);
G('g06','Milyen mondat a modalitás szerint? „Bárcsak itt lennél!”',['óhajtó','felszólító','kérdő','kijelentő'],'A „bárcsak” óhajt fejez ki: óhajtó mondat.',1);
G('g07','Milyen összetett mondat? „Elmaradt a kirándulás, mert esett az eső.”',['alárendelő (okhatározói)','mellérendelő kapcsolatos','mellérendelő ellentétes','egyszerű mondat'],'A „mert” kötőszós tagmondat a főmondat okát adja meg: alárendelő okhatározói mellékmondat.',2);
G('g08','Milyen viszony van a tagmondatok között? „Siettem, de lekéstem a buszt.”',['mellérendelő ellentétes','mellérendelő kapcsolatos','alárendelő tárgyi','mellérendelő választó'],'A „de” ellentétet fejez ki a két egyenrangú tagmondat között.',2);
G('g09','Hogyan keletkezett a „napfény” szó?',['összetétellel','képzéssel','szóösszevonással','rövidüléssel'],'Két önálló szó (nap + fény) összekapcsolódásából: összetett szó.',1);
G('g10','Milyen módban áll az ige? „Szívesen olvasnék valami izgalmasat.”',['feltételes mód','kijelentő mód','felszólító mód','főnévi igenév'],'A -né/-na jel a feltételes módé: olvasnék.',1);
G('g11','Milyen hangrendű az „asztal” szó?',['mély hangrendű','magas hangrendű','vegyes hangrendű','nincs hangrendje'],'Csak mély magánhangzókat (a, a) tartalmaz.',1);
G('g12','Melyik szó helyesírása helyes?',['muszáj','muszály','muszálj','muszáji'],'A „muszáj” j-vel írandó.',2);
G('g13','Melyik a „bátor” szó rokon értelmű párja?',['merész','gyáva','lassú','szomorú'],'A rokon értelmű (szinonim) szavak jelentése közel azonos.',1);
G('g14','Melyik a „szorgalmas” ellentétes jelentésű párja?',['lusta','serény','dolgos','buzgó'],'Az ellentétes jelentésű szó (antonima) jelentése a szóénak az ellenkezője.',1);
G('g15','Mi a „-ban” toldalék a „házban” szóban?',['rag','képző','jel','névutó'],'A -ban/-ben helyhatározó rag; a rag után nem állhat más toldalék.',2);
G('g16','Melyik közmondás?',['Kutyából nem lesz szalonna.','kerekre nyílt a szeme','ég a keze alatt a munka','fűbe harap'],'A közmondás teljes mondat, általános tanulsággal; a többi szólás.',2);
G('g17','Milyen szófajú az „alatt” az „asztal alatt” szerkezetben?',['névutó','határozószó','kötőszó','főnév'],'A névutó a névszó után álló, viszonyt kifejező szó.',2);
G('g18','Melyik igenév? „A kertben dolgozó gyerekek elfáradtak.”',['dolgozó – melléknévi igenév','dolgozó – főnévi igenév','elfáradtak – határozói igenév','kertben – melléknévi igenév'],'A „dolgozó” ige + -ó képző, jelzői szerepben: melléknévi igenév.',3);
G('g19','Melyik mondatban van névszói állítmány?',['A nagyapám órásmester.','A nagyapám órát javít.','A nagyapám tegnap érkezett.','A nagyapám sokat olvas.'],'A névszói állítmány főnév vagy melléknév (órásmester), ige nélkül.',3);
G('g20','Melyik mondat felszólító?',['Hozd ide a zseblámpát!','Hozod a zseblámpát?','Hoztam zseblámpát.','Bárcsak hoztam volna zseblámpát!'],'A felszólító mód jele -j (hozd), a mondatvégi írásjel felkiáltójel.',1);

// ── II. TÉTEL: irodalmi szöveg (4+5+6+15 = 30 pont) ──
const B=(p,o)=>({part:'II',passage:p,...o});
const NARR=[['Témához igazodás: az események részletes bemutatása a megadott szereplő nézőpontjából, egyes szám első személyben',3],['Utalás a 2. szöveg információira',2],['Az elbeszélő szöveg sajátosságai: időrend, hangnem, ritmus, a nézőpont következetes betartása',5],['Nyelvi megformáltság, helyesírás (0–1 hibatípus: 5 pont)',5]];
function literaryTasks(p,c){
 OR(p+'-b1','literary','Állítsd időrendbe az elbeszélő által megélt eseményeket! (2. szöveg)',c.order,c.orderExpl,B(p,{points:4,difficulty:1,time:150}));
 O(p+'-b2','literary','Értelmezd a 2. szöveg következő részletét: „'+c.quote+'”',c.quoteBarem,c.quoteExpl,B(p,{difficulty:2,time:420}));
 O(p+'-b3','literary',c.relQ+' (2. szöveg)',c.rel,c.relExpl,B(p,{difficulty:2,time:480}));
 O(p+'-b4','writing',c.narrQ+' Írásod legalább 150 szóból álljon!',NARR,c.narrExpl,B(p,{difficulty:3,time:1500}));
}
literaryTasks('e1',{
 order:['Nagyapa az asztalra tette a dédapa zsebóráját.','Szétszedték az órát, és az alkatrészeket papírra tették.','Az órásmestertől új rugót kapott.','Felhúzta az órát, és az megindult.'],orderExpl:'Szombat reggel → első nap: szétszedés → második hétvége: rugó az órástól → harmadik hétvége: az óra megindul.',
 quote:'Az órának van ideje. Neked is.',quoteBarem:[['A mondat jelentése: nagyapa türelemre, kitartásra biztat, nem kell sietni',3],['Kapcsolat a szöveggel: az elbeszélő elkeseredésére (elrontotta, majdnem sírt) válaszol, és megnyugtatja',2]],quoteExpl:'A rövid mondat a javítás tanulságát fogalmazza meg: a nehéz munkához türelem kell, és nagyapa bízik unokájában.',
 relQ:'Mutasd be az elbeszélő és nagyapa viszonyát a szöveg alapján!',rel:[['A viszony természetének megnevezése (szeretetteljes, bizalmon alapuló, tanító–tanítvány viszony)',1],['A viszony bemutatása szövegbeli példákkal (nagyapa mellé ül, bátorítja, megszorítja a vállát)',3],['Az elbeszélő érzéseinek követése (kétely, elkeseredés, büszkeség, hála)',2]],relExpl:'Nagyapa nem helyette dolgozik, hanem mellette van; az elbeszélő a végén nagyapa türelmét őrzi az órában.',
 narrQ:'Meséld el az óra megjavításának történetét nagyapa nézőpontjából, egyes szám első személyben!',narrExpl:'Nagyapa szemével: miért adta oda az órát, mit érzett, amikor unokája elkeseredett, és amikor az óra megindult. Tartsd meg az időrendet!'
});
literaryTasks('e2',{
 order:['Lili megérkezett az osztályba.','Dani utánozni kezdte Lili kiejtését.','A könyvtárban a kedvenc könyvükről beszélgettek.','Az elbeszélő kiállt Lili mellett.'],orderExpl:'Érkezés (szeptember) → csúfolás → pénteki könyvtári óra → hétfői kiállás.',
 quote:'Én is nevettem, pedig közben valami szorította a torkomat.',quoteBarem:[['A belső ellentmondás: kívül együtt nevet a többiekkel, belül érzi, hogy ez helytelen',3],['A mondat szerepe: előkészíti az elbeszélő későbbi kiállását Lili mellett',2]],quoteExpl:'A „szorította a torkomat” a lelkiismeret jelzése; ez az érzés vezet később a bátor tetthez.',
 relQ:'Mutasd be az elbeszélő és Lili viszonyának alakulását a szöveg alapján!',rel:[['A viszony megnevezése és változása (közönyből barátság)',1],['A változás bemutatása szövegbeli példákkal (kezdeti távolság, közös könyv, kiállás)',3],['A közös élmény (a kedvenc könyv) szerepének bemutatása',2]],relExpl:'A közös olvasmány hidat épít kettejük között; a barátság a kiállásban és a közös ebédben teljesedik ki.',
 narrQ:'Meséld el a történetet Lili nézőpontjából, egyes szám első személyben!',narrExpl:'Lili szemével: az idegenség, a csúfolás fájdalma, a könyvtári beszélgetés öröme és a hétfői fordulat.'
});
literaryTasks('e3',{
 order:['Az elbeszélő észrevette, hogy üres a kutyaól.','Egyedül elindult az erdő felé.','Apa utolérte, és együtt keresték tovább.','A patak partján megtalálták Bundást.'],orderExpl:'Reggel üres ól → délután háromkor elindul → sötétedéskor apa utoléri → a pataknál megtalálják.',
 quote:'Bátor voltál. De legközelebb szólj nekem is.',quoteBarem:[['Az elismerés: apa értékeli fia bátorságát és a kutya iránti ragaszkodását',3],['A figyelmeztetés: a felelősség és a biztonság fontossága, a szülő aggodalma',2]],quoteExpl:'Apa egyszerre dicsér és figyelmeztet: a „de” kötőszó a két gondolat közötti ellentétet jelzi.',
 relQ:'Mutasd be az elbeszélő és apa viszonyát a szöveg alapján!',rel:[['A viszony természetének megnevezése (bizalmon, szereteten alapuló apa–fiú viszony)',1],['A viszony bemutatása szövegbeli példákkal (apa nem szidja meg, vele tart, kiszabadítja Bundást, megdicséri)',3],['Az elbeszélő érzéseinek követése (aggodalom, bátorság, megkönnyebbülés, belátás)',2]],relExpl:'Apa először megnyugtatni próbál, majd fia mellé áll; a végén a gyerek belátja, hogy apjának igaza van.',
 narrQ:'Meséld el Bundás keresésének történetét apa nézőpontjából, egyes szám első személyben!',narrExpl:'Apa szemével: mikor vette észre, hogy fia eltűnt, mit érzett, amikor utolérte, és miért nem szidta meg.'
});

// ── Elmélet és kiegészítő írásfeladatok ──
const T=(id,ch,prompt,choices,expl,d=1)=>S(id,ch,prompt,choices,0,expl,{difficulty:d,time:60});
T('k01','literary','Mit jelent az egyes szám első személyű elbeszélés?',['az elbeszélő maga is szereplő, „én”-ként meséli el a történetet','az elbeszélő kívülálló, mindent tud a szereplőkről','a történetet párbeszédek mondják el','a szöveg versben íródott'],'Az E/1. elbeszélő a saját élményeit, szemszögéből mondja el az eseményeket.');
T('k02','literary','Mi a tetőpont egy elbeszélésben?',['a cselekmény legfeszültebb pontja','a történet bevezetése','a szereplők bemutatása','a történet befejezése'],'Szerkezet: expozíció, bonyodalom, kibontakozás, tetőpont, megoldás.');
T('k03','literary','Mit nevezünk jellemzésnek?',['egy szereplő külső és belső tulajdonságainak bemutatását','a helyszín leírását','a cselekmény időrendjét','a párbeszédek számát'],'A jellemzés lehet közvetlen (az elbeszélő mondja ki) vagy közvetett (tettek, beszéd alapján).',2);
T('k04','literary','Melyik közvetett jellemzés?',['Remegett a térdem, de felálltam és kimondtam.','Bátor fiú voltam.','Lili szomorú lány volt.','Dani mindig viccelődött – írta a tanár.'],'A közvetett jellemzés a tettekből, viselkedésből engedi kikövetkeztetni a tulajdonságot (itt: bátorság).',2);
T('w01','writing','Melyik mondat illik legjobban egy elbeszélés bevezetésébe?',['Azon a nyáron költöztünk a nagymamámhoz, a hegyek közé.','Végül mindenki boldogan élt.','Ezért tanultam meg, hogy mindig szólni kell.','Összefoglalva: nagyon jó volt.'],'A bevezetés megadja a helyet, az időt és a szereplőket.',1);
T('w02','writing','Hogyan jelöljük helyesen a párbeszédet magyar szövegben?',['Új sorban, gondolatjellel kezdve: – Te is olvastad? – kérdeztem.','Idézőjel nélkül, egy sorban az elbeszéléssel','Csak zárójelben','Kettősponttal a sor végén'],'A magyar helyesírás szerint a párbeszéd minden replikája új sorban, gondolatjellel kezdődik.',2);
T('w03','writing','Melyik szó NEM időhatározói kötőelem, amellyel az események időrendje jelezhető?',['ezért','először','aztán','végül'],'Az „ezért” következtetést fejez ki, nem időbeli sorrendet.',2);
O('w04','writing','Írj levelet (legalább 120 szó) egy barátodnak, amelyben elmeséled egy iskolai rendezvény élményét, és meghívod a következőre!',[['Levélforma: megszólítás, keltezés, elköszönés, aláírás',3],['Az élmény részletes elmesélése',4],['Meghívás és indoklás',3],['Nyelvi megformáltság, helyesírás',5]],'A baráti levél közvetlen hangú, de felépítése kötött: keltezés, megszólítás, tárgyalás, elköszönés, aláírás.',{difficulty:2,time:1200});
O('w05','writing','Írj elbeszélést (legalább 150 szó) „Egy nap, amikor bátor voltam” címmel! Szerepeljen benne egy 3–5 replikás párbeszéd!',[['Az események logikus sorrendje, a témához igazodás',5],['Párbeszéd beillesztése, helyes jelölése',3],['A szereplő érzéseinek bemutatása',2],['Nyelvi megformáltság, helyesírás',5]],'Építs fel bevezetést, bonyodalmat, tetőpontot és megoldást; a párbeszéd tegye élővé a jelenetet.',{difficulty:3,time:1500});
O('w06','writing','Írj leírást (legalább 120 szó) egy számodra kedves helyről (szoba, kert, utca, táj)!',[['Szemléletes, több érzékszervre ható leírás',5],['Rendezett, követhető szerkezet (pl. közelről távolra)',3],['Saját érzések, viszony a helyhez',2],['Nyelvi megformáltság, helyesírás',5]],'A jó leírás érzékletes (látvány, hang, illat), és tudatos sorrendet követ.',{difficulty:2,time:1200});

const chapters=[
 {id:'reading',title:'Nem irodalmi szövegek értése',lesson:lesson('Az I. tétel A része egy nem irodalmi (tájékoztató, ismeretterjesztő, hirdetés jellegű) szöveghez kapcsolódik: információk kikeresése, következtetés, társítás, szavak értelmezése és saját vélemény 3–4 mondatban.',['Előbb olvasd el a kérdéseket, aztán keresd meg a választ a szövegben.','Társításnál húzd alá a szövegben az időpontokat, helyeket.','Szóértelmezésnél a szövegkörnyezethez illő jelentést add meg.','Véleménynél: állásfoglalás + legalább két szövegbeli információ.'],[],'„…mert legfeljebb negyven gyereket tudunk fogadni.” → ok: korlátozott férőhely.',{points:['Nem irodalmi szövegben (hír, cikk, diagram) a lényeg kiemelése: mi történt, mikor, hol, miért — a részletek a bizonyítékot szolgáltatják.','Források összehasonlításakor az eltérő adatokat és szempontokat kell azonosítani: két cikk ugyanarról az eseményről más nézőpontot mutathat.','Diagram olvasásakor mindig a tengelyfeliratok és a mértékegység határozza meg az adat értelmét; a tendencia (nő/csökken) gyakran fontosabb, mint az egyes értékek.'],example:'Két hírcikk ugyanarról a tanulmányi kirándulásról: az egyik a programot, a másik a költségeket hangsúlyozza. Az összehasonlításnál megállapítható, melyik forrás milyen célt szolgál.'})},
 {id:'grammar',title:'Nyelvtan',lesson:lesson('A B rész nyelvtani tudást mér: szófajok, mondatrészek (alany, állítmány, tárgy, határozók, jelzők), mondatfajták, összetett mondatok, szóalkotás, igemódok, hangrend, toldalékok, helyesírás, szólások és közmondások.',['Alany: ki? mi? · Tárgy: kit? mit? (-t rag).','Mellérendelő: és, de, vagy, tehát · Alárendelő: mert, hogy, amikor, ha.','Igemód: kijelentő, feltételes (-na/-ne), felszólító (-j).','Toldalékok sorrendje: képző – jel – rag.'],[],'„Siettem, de lekéstem a buszt.” → mellérendelő ellentétes összetett mondat.',{points:['Az összetett mondatoknál a kötőszó és az igeidő-egyeztetés szabályossága a fő vizsgaszempont; az alárendelő kapcsolat jelentése (ok, cél, feltétel) a kötőszóból olvasható ki.','Toldalékos és elválasztó írás: a toldalékok egybe-, az előtagok külön írása dönt; a rövidítések után toldalék kötőjellel jár.','Az egyeztetés fő szabályai: az alany és az állítmány számban és személyben egyezik; a vonatkozó névmás az előtte álló szóhoz igazodik.'],example:'„A könyvek, amelyeket hoztál, az asztalon vannak." — az ige (vannak) az alannyal (könyvek) egyezik, a vonatkozó névmás (amelyeket) tárgyesete jelöli a vonatkozást.'})},
 {id:'literary',title:'Irodalmi szövegek értése',lesson:lesson('A II. tétel egy elbeszélő szöveghez kapcsolódik: az események sorrendje, egy részlet értelmezése, a szereplők viszonyának bemutatása. A válaszokat a szövegből vett példákkal támaszd alá.',['Időrend: keress időhatározókat (reggel, pénteken, hétfőn).','Részlet értelmezése: mit jelent + milyen szerepe van a történetben.','Szereplők viszonya: nevezd meg, aztán mutasd be példákkal, és kövesd a változását.','Közvetett jellemzés: tettekből, beszédből következtetünk.'],[],'„Az órának van ideje. Neked is.” → türelemre biztatás, válasz az elkeseredésre.',{points:['Szövegértelmezéskor a motívumok ismétlődése (pl. fény, út, csend) építi a jelentést; a szimbólum szerepét a szövegkörnyezet dönti el.','Két szöveg összevetésekor a közös témát és a különböző hangulatot, nézőpontot kell egymás mellé tenni — nem csak a tartalmat összefoglalni.','A vers ritmusa és rímképlete segíti a hangulatot: a szabályos forma nyugalmat, a törött ritmus feszültséget közvetíthet.'],example:'Két vers az őszről: az egyik a színeket dicséri, a másik a mulandóságot hangsúlyozza. Az összevetésnél a hangulatbeli különbség a válasz kulcsa.'})},
 {id:'writing',title:'Szövegalkotás',lesson:lesson('A II. tétel utolsó feladata 15 pontos elbeszélés nézőpontváltással: a történetet egy másik szereplő szemével, egyes szám első személyben kell elmesélni, legalább 150 szóban.',['Következetesen tartsd meg az új nézőpontot (én = a megadott szereplő).','Utalj a szöveg eseményeire, de add hozzá a szereplő gondolatait, érzéseit.','Időrend: bevezetés – bonyodalom – tetőpont – megoldás.','A végén ellenőrizd a helyesírást és a párbeszédek jelölését.'],[],'Nagyapa nézőpontjából: „Amikor odaadtam az unokámnak az órát, tudtam, hogy nehéz lesz neki…”',{points:['Az érvelő fogalmazás váza: állítás → érvek (2–3) → példák → ellenérv és cáfolat → összegzés; minden bekezdés egy gondolatot visz.','A műfaji követelmények: levélben megszólítás és elköszönés, naplóban dátum és első személy, esszében bevezetés-fejlődés-befejezés.','A stílus egységét a választékos ige- és melléknévhasználat adja; az ismétlődések kerülése és a kötőszók használata folyamatossá teszi a szöveget.'],example:'Érvelő szöveg a tanulók telefónhasználatáról: bevezetés (téma és álláspont), két érv példával, egy ellenérv cáfolattal, majd rövid összegzés — ez a szerkezet viszi a pontokat.'})},
 {id:'revision',title:'Szimuláció és ismétlés',lesson:lesson('A szimuláció a hivatalos szerkezetet követi: I. tétel A (30 pont) és B (30 pont), II. tétel (30 pont), 10 pont hivatalból; munkaidő 2 óra.',['Kb. 30 perc az A, 25 perc a B részre.','A II. tételre hagyj legalább 50 percet, ebből 25–30 percet az elbeszélésre.','A végén olvasd át a válaszaidat.'],[],'Becsült jegy = (10 + elért pontszám) / 10.',{points:['Vizsgastratégia: az olvasott szöveghez először a kérdéseket kell átnézni, majd a szöveget — így célzottan keres a részleteket.','Időbeosztás: olvasásértelmezés 30 perc, nyelvtan 20 perc, fogalmazás 35 perc, ellenőrzés 5 perc.','A pontozás szerint a fogalmazásnál a tartalom, a szerkezet és a nyelvhelyesség külön-külön pontot ér — a hiányos befejezés mindháromból levon.'],example:'Szimuláció: 90 perc alatt megoldható a teljes lap, ha a fogalmazásra legalább 30 perc marad; a vázlat előre megrajzolása 5 percben megspórolja az átírást.'})}
];

export default {
 schema:'mypocket-exam-bank/v1',country:'RO',exam:'en8',subject:'native',language:'hu',
 title:'Evaluarea Națională — Limba și literatura maghiară maternă (Magyar nyelv és irodalom)',status:'review-pending',track:'maghiara',
 source:'https://subiecte.edu.ro/',
 official:[{type:'page',url:'https://subiecte.edu.ro/'}],
 notice:'EREDETI gyakorló feladatok a VIII. osztályos magyar anyanyelvi országos felmérő 2026-os modelljének szerkezete szerint. A hivatalos B rész feladatai az A szöveg mondataira épülnek; itt önálló példamondatok szerepelnek. A német vagy más anyanyelvek külön bankot kapnak.',
 simulation:{minutes:120,office:10,formulaSheet:false,parts:[
  {id:'I.A',label:'I. TÉTEL A · 30 pont (nem irodalmi szöveg)',take:9,passage:true,passageItems:9,types:['single','open','match','multi']},
  {id:'I.B',label:'I. TÉTEL B · 30 pont (nyelvtan, 10 × 3 pont)',points:3,take:10,types:['single']},
  {id:'II',label:'II. TÉTEL · 30 pont (irodalmi szöveg és elbeszélés)',take:4,passage:true,passageItems:4,types:['order','open']}
 ]},
 passages,chapters,items
};
