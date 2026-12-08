// Bacalaureat · Proba E. b) Limba și literatura maternă — MAGHIARĂ (profil real / tehnologic / vocațional).
// Bancă ORIGINALĂ de antrenament, după structura modelului oficial 2026:
//   I. TÉTEL 30p — feladatok egy költeményhez (cím, téma, vershelyzet, műfaj, költői kép, rímképlet, hangulat, alakzatok, szakasz-értelmezés)
//   II. TÉTEL 30p — feladatok egy nem irodalmi (ismeretterjesztő/publicisztikai) szöveghez
//   III. TÉTEL 30p — értekezés (kb. két oldal) egy választott magyar szépirodalmi mű alapján: 18p szempontok + 12p
// A versek és a szövegek EREDETI, gyakorlásra írt szövegek (az életrajzi szövegek tényeken alapuló összefoglalók).
import {bankKit,lesson} from './_kit.mjs';
const {items,S,M,N,O,MA,OR}=bankKit('ro-bac-hu-');

const set=(poemTitle,poem,proseTitle,prose)=>({kind:'training',title:'1. szöveg: '+poemTitle+' · 2. szöveg: '+proseTitle,text:'1. SZÖVEG — '+poemTitle+'\n\n'+poem+'\n\n2. SZÖVEG — '+proseTitle+'\n\n'+prose});
const passages={
 h1:set('Őszi állomás (eredeti vers)',
`Kihalt a peron, sárga lomb pereg,
a sín két szála ködbe ér,
a padon ülök, mint egy kisgyerek,
s várom vonatod, mely már vissza nem tér.

Itt búcsúztunk, s a nyár még égetett,
kezedben kopott bőrönd, kalap,
„Mire a lomb lehull” – így ígérted –
„megjövök.” S azóta hull a lomb, a nap.

Hány ősz jött el, hány vonat ment tova,
s hány idegen arc szállt le itt!
Csak te nem jöttél, nem jöttél soha,
s a menetrend sem ígér semmit.

Beesteledik, a lámpa fénye sárga,
a sínre lassan leszáll a lepel;
ó, kis állomás, várakozás háza,
hol vonat jő, de senki nem felel.`,
 'Semmiből egy új, más világ (ismeretterjesztő összefoglaló)',
`Bolyai János 1802-ben született Kolozsvárott. Apja, Bolyai Farkas, a marosvásárhelyi református kollégium matematika- és fizikatanára volt, aki fia tehetségét korán felismerte, és maga tanította. János 1818-ban a bécsi hadmérnöki akadémiára került, ahol kiváló eredménnyel végzett.

Már diákként foglalkoztatta Eukleidész párhuzamossági axiómája, amelyet kétezer éven át sokan próbáltak bebizonyítani – sikertelenül. Apja levélben óva intette: „Az Istenért kérlek, hagyj békét a paralléláknak!” Bolyai Farkas maga is évtizedeket áldozott a kérdésre, és úgy érezte, ez a probléma felemésztette az életét.

János nem hallgatott rá. 1823-ban Temesvárról írt levelében büszkén jelentette: „Semmiből egy új, más világot teremtettem.” Felismerte, hogy a párhuzamossági axióma nem bizonyítható, és felépíthető egy olyan ellentmondásmentes geometria, amelyben egy egyenesen kívüli ponton át végtelen sok párhuzamos húzható.

Felfedezése 1832-ben jelent meg, apja latin nyelvű tankönyvének függelékeként – ezért nevezik ma is egyszerűen Appendixnek. Bolyai Farkas elküldte a művet Carl Friedrich Gaussnak, kora legnagyobb matematikusának. Gauss válasza lesújtó volt a fiatalember számára: azt írta, hogy ha dicsérné a munkát, önmagát dicsérné, mert ő is hasonló eredményekre jutott, csak nem publikálta. Később kiderült, hogy az orosz Lobacsevszkij is tőle függetlenül jutott ugyanerre a felfedezésre.

Bolyai János 1833-ban nyugdíjba vonult a hadseregtől, és visszavonultan élt. Több ezer oldalnyi kéziratot hagyott hátra, de életében nem részesült elismerésben. 1860-ban halt meg Marosvásárhelyen; temetésén alig néhányan voltak jelen. Csak évtizedekkel később, amikor a nemeuklideszi geometria a modern fizika egyik alapja lett, vált világhírűvé. Ma egyetem, utcák, iskolák viselik nevét, a Holdon kráter őrzi emlékét.`),
 h2:set('Anyanyelv (eredeti vers)',
`Első szavam e nyelven szólt,
mikor anyám fölém hajolt;
e nyelven sírtam s nevettem,
s a csendet is ezen értettem.

Szavai, mint a kenyér, melegek,
megtartanak, ha jön a hideg;
akár a patak a köveken,
úgy csobog, csillan nyelvemen.

Ha messze visz az út, a vágy,
e nyelv lesz otthon, szék és ágy,
s ha egyszer nem marad szavam,
benne pihen el álmom, magam.

Ó, anyanyelv, te ősi fa,
gyökered mély, lombod soha
el nem hervad, míg él a szó –
add tovább, aki hallja: jó.`,
 'Az építész, aki maradt (ismeretterjesztő összefoglaló)',
`Kós Károly 1883-ban született Temesváron. Építésznek tanult Budapesten, de fiatalon nemcsak az épületek, hanem az emberek élete is érdekelte. Bejárta Kalotaszeg falvait, lerajzolta a templomokat, kapukat, parasztházakat, és meggyőződése lett, hogy a népi építészet formáiból modern, mégis sajátos stílust lehet teremteni.

Budapesten több fontos épület fűződik a nevéhez: 1909 és 1912 között Zrumeczky Dezsővel közösen tervezte az Állatkert több épületét, később pedig a Wekerle-telep főterét, amely ma az ő nevét viseli. Saját házát, a Varjúvárat Sztánán építette fel, a kalotaszegi táj közepén.

Az első világháború után, amikor Erdély Romániához került, sokan elhagyták szülőföldjüket. Kós Károly maradt. 1921-ben társaival kiadta a Kiáltó Szó című röpiratot, amelyben arra biztatta az erdélyi magyarságot, hogy ne sirassa a múltat, hanem dolgozzon: szervezze meg iskoláit, gazdaságát, kulturális életét. Üzenetük röviden ennyi volt: dolgozni kell, ha élni akarunk. 1924-ben részt vett az Erdélyi Szépmíves Céh megalapításában, amely évtizedekig az erdélyi irodalom egyik legfontosabb könyvkiadója volt.

Kós író is volt: Varjú-nemzetség című regényében a 17. századi Erdély világát idézte meg, könyveit maga illusztrálta és tervezte. Építész, író, grafikus, politikus, szerkesztő – mintha egyetlen ember több életet élt volna.

Hosszú életet élt: 1977-ben, Kolozsváron halt meg. Ma iskolák, utcák viselik nevét, és az erdélyi építészek közül sokan ma is mesterüknek tekintik.`),
 h3:set('Városi éjszaka (eredeti vers)',
`Tizedik emelet.
Az ablakban ezer másik ablak ég,
ezer ember vacsorázik, veszekszik, nevet,
és egyik sem tudja a másik nevét.
A lift fölzúg, megáll, elindul –
mintha a ház sóhajtana.
Valaki zongorázik a falon túl,
mindig ugyanazt a dallamot,
mindig ugyanott hibázik.
Szeretném átkiáltani:
„Jó ez így, ne félj, folytasd!”
De csak hallgatok,
és a hibázó dallam
lassan az én dalom lesz.
A szél szalad a szűk utcán,
lent a villamos szikrát szór a sínekre,
s a város, ez a nagy, álmatlan állat,
a sötétben nyalogatja sebeit.`,
 'Egy hét telefon nélkül (publicisztikai szöveg)',
`Egy marosvásárhelyi gimnázium tizenegyedikesei tavaly októberben szokatlan kísérletre vállalkoztak: egy héten át reggel héttől este kilencig kikapcsolták az okostelefonjukat. A kísérletet osztályfőnökük, egy biológiatanárnő javasolta, miután egy felmérésből kiderült, hogy a diákok naponta átlagosan hat órát töltenek a képernyő előtt.

Hétfőn a legtöbben ideges nyugtalanságot éreztek: többen bevallották, hogy óránként a zsebükhöz nyúltak, mintha a telefon rezegne. Kedden jelentkeztek az első gyakorlati gondok: nem tudták, mikor indul a busz, és egy kiránduláson papírtérképpel kellett tájékozódniuk. Szerdán valami megváltozott: a szünetekben beszélgetni kezdtek, egy fiú gitárt hozott, és az udvaron közösen énekeltek. Csütörtökön a diákok saját bevallásuk szerint mélyebben aludtak, és kevésbé voltak fáradtak az első órán. Pénteken az osztály kétharmada úgy nyilatkozott, hogy szívesen megismételné a kísérletet.

A tapasztalatok persze nem egyértelműen pozitívak. Néhány diák arról panaszkodott, hogy lemaradt fontos üzenetekről, egy lány pedig – akinek a szülei külföldön dolgoznak – nagyon hiányolta az esti videohívásokat. A tanárnő szerint nem az a cél, hogy a fiatalok lemondjanak a technológiáról: „A telefon jó szolga, de rossz úr. Azt szerettük volna, ha a diákok észreveszik, mennyi időt adnak oda neki.”

A kísérlet után az osztály közös szabályokat fogalmazott meg: étkezés közben és a szünetek első tíz percében nem használnak telefont, este tíz után pedig lenémítják a készüléket. Hogy betartják-e, azt egy fél év múlva tartandó újabb felmérés mutatja meg.`)
};

// ── I. TÉTEL: a vershez kapcsolódó feladatok (2+2+4+2+2+4+2+4+8 = 30 pont) ──
const L=(p,id,o)=>({part:'I',passage:p,chapter:'lyric',...o});
function poemTasks(p,c){
 O(p+'-1','lyric','Értelmezze a költemény címét! (1. szöveg)',c.title,c.titleExpl,L(p,'1',{difficulty:2,time:300}));
 S(p+'-2','lyric','Mi a vers témája? (1. szöveg)',c.theme,0,c.themeExpl,L(p,'2',{points:2,difficulty:1,time:90}));
 O(p+'-3','lyric','Mutassa be a költemény vershelyzetének és versbeszédének egy-egy jellemzőjét! (1. szöveg)',c.situation,c.situationExpl,L(p,'3',{difficulty:2,time:420}));
 S(p+'-4','lyric',c.genreQ,c.genre,0,c.genreExpl,L(p,'4',{points:2,difficulty:2,time:90}));
 S(p+'-5','lyric','Milyen költői kép a következő: „'+c.imageQuote+'”? (1. szöveg)',c.image,0,c.imageExpl,L(p,'5',{points:2,difficulty:2,time:90}));
 S(p+'-6','lyric',c.rhymeQ,c.rhyme,0,c.rhymeExpl,L(p,'6',{points:4,difficulty:2,time:150}));
 S(p+'-7','lyric','Milyen a költemény hangulata? (1. szöveg)',c.mood,0,c.moodExpl,L(p,'7',{points:2,difficulty:1,time:90}));
 MA(p+'-8','lyric','Társítsa az alakzatokat/szóképeket a versből vett példákkal! (1. szöveg)',c.figures,'A felsorolás azonos mondatrészek sora, az ismétlés szó vagy szerkezet visszatérése, az alliteráció azonos kezdőhangok egymásutánja, a metafora azonosításon alapuló szókép.',L(p,'8',{points:4,difficulty:2,time:240}));
 O(p+'-9','lyric',c.stanzaQ,[...c.stanza,['Helyes fogalom- és nyelvhasználat',2],['Helyesírás',2]],c.stanzaExpl,L(p,'9',{difficulty:3,time:900}));
}
poemTasks('h1',{
 title:[['A cím a helyszínt, egy kihalt vasútállomást nevez meg, az évszak (ősz) az elmúlásra utal',1],['A cím kapcsolata a témával: az állomás a búcsú és a hiábavaló várakozás helye',1]],titleExpl:'Az „őszi” jelző az elmúlás hangulatát kelti, az „állomás” pedig a búcsú és a várakozás helye; a cím így előre jelzi a vers témáját.',
 theme:['a hiába váró ember fájdalma egy eltávozott szeretett személy után','egy vidám nyári utazás élménye','a vasútépítés technikai nehézségei','a nagyvárosi élet zaja és sietsége'],themeExpl:'A lírai én éveken át várja vissza azt, aki megígérte, hogy visszatér, de soha nem jött meg.',
 situation:[['Vershelyzet: a lírai én ősszel, alkonyatkor egy kihalt állomás padján ülve várakozik',2],['Versbeszéd: vallomásos, megszólító (egyes szám első személy, a távollévő „te” és az állomás megszólítása)',2]],situationExpl:'A vershelyzet a beszélő helyzete (hol, mikor, milyen állapotban szól), a versbeszéd a megszólalás módja (kinek és hogyan beszél).',
 genreQ:'Melyik az elégia egyik műfaji sajátossága a versben? (1. szöveg)',genre:['a múlt és a jelen fájdalmas szembeállítása','a csattanóval záruló rövid, tömör forma','egy magasztos tárgy ünnepélyes dicsőítése','a párbeszédes, drámai cselekményvezetés'],genreExpl:'Az elégia a veszteség fölötti, mérsékelt fájdalmat fejezi ki; a vers a nyári búcsút (múlt) és az évek óta tartó várakozást (jelen) állítja szembe.',
 imageQuote:'s a menetrend sem ígér semmit',image:['megszemélyesítés','hasonlat','szinesztézia','oximoron'],imageExpl:'Az élettelen menetrendnek emberi cselekvést (ígérni) tulajdonít a vers, ez megszemélyesítés.',
 rhymeQ:'Állapítsa meg a vers rímképletét, majd nevezze is meg! (1. szöveg)',rhyme:['abab – keresztrím','aabb – páros rím','abba – ölelkező rím','aaaa – bokorrím'],rhymeExpl:'Az 1. sor a 3.-kal (pereg–kisgyerek), a 2. a 4.-kel (ér–tér) rímel: abab, keresztrím.',
 mood:['melankolikus, elégikus','derűs, játékos','harcias, lelkesítő','ironikus, gúnyos'],moodExpl:'Az őszi táj, a kihalt peron és a reménytelen várakozás szomorú, elégikus hangulatot teremt.',
 figures:[['felsorolás','kezedben kopott bőrönd, kalap'],['ismétlés','nem jöttél, nem jöttél soha'],['alliteráció','lassan leszáll a lepel'],['metafora','várakozás háza']],
 stanzaQ:'Értelmezze a költemény utolsó (4.) szakaszát! (1. szöveg)',stanza:[['A szakasz képeinek (beesteledés, sárga lámpafény, a sínre szálló lepel) értelmezése az elmúlás, a lezárulás jelképeiként',2],['A „várakozás háza” metafora és a záró sor („senki nem felel”) jelentése: a várakozás reménytelensége',2]],stanzaExpl:'Az est és a „lepel” (szemfedő) a halál, az elmúlás képzetét kelti; az állomás a várakozás jelképévé válik, a válasz elmaradása a veszteség véglegességét mutatja.'
});
poemTasks('h2',{
 title:[['A cím a vers tárgyát, az anyanyelvet nevezi meg',1],['A cím kapcsolata a témával: az anyanyelv mint otthon, identitás és örökség',1]],titleExpl:'Az egyetlen szóból álló cím a megszólított, magasztalt tárgyat nevezi meg; a vers az anyanyelvet az otthonnal és az anyával kapcsolja össze.',
 theme:['az anyanyelv mint otthon, identitás és továbbadandó örökség','egy idegen nyelv megtanulásának nehézségei','egy erdei kirándulás élményei','a gyermekkori iskolai kudarcok'],themeExpl:'A vers az első szótól a halálig kíséri az anyanyelv szerepét, és a továbbadás felszólításával zárul.',
 situation:[['Vershelyzet: a lírai én visszaemlékszik gyermekkorára, majd egész életére kitekintve gondolkodik az anyanyelvről',2],['Versbeszéd: vallomásos, majd megszólító – az utolsó szakaszban közvetlenül szól az anyanyelvhez („Ó, anyanyelv”)',2]],situationExpl:'A beszélő az emlékezés helyzetéből szól, a versbeszéd vallomásból megszólításba (aposztrophé) vált.',
 genreQ:'Melyik az óda egyik műfaji sajátossága a versben? (1. szöveg)',genre:['egy magasztos tárgy emelkedett hangú megszólítása, dicsérete','a mindennapi tárgyak gúnyos bemutatása','egy történet párbeszédes, drámai előadása','a csattanóra épülő, kétsoros tömörség'],genreExpl:'Az óda magasztos tárgyat ünnepel emelkedett hangnemben; a vers az anyanyelvet „ősi fa”-ként szólítja meg és dicséri.',
 imageQuote:'Szavai, mint a kenyér, melegek',image:['hasonlat','megszemélyesítés','metonímia','szinesztézia'],imageExpl:'A „mint” kötőszó két dolgot (szavak és kenyér) hasonlít össze közös tulajdonságuk (meleg, éltető) alapján: hasonlat.',
 rhymeQ:'Állapítsa meg a vers rímképletét, majd nevezze is meg! (1. szöveg)',rhyme:['aabb – páros rím','abab – keresztrím','abba – ölelkező rím','abcb – félrím'],rhymeExpl:'Az egymást követő sorok rímelnek (szólt–hajolt, nevettem–értettem): aabb, páros rím.',
 mood:['meghitt, ünnepélyes','gúnyos, elutasító','rémült, feszült','közönyös, tárgyilagos'],moodExpl:'A gyermekkori emlékek meghittek, a záró megszólítás ünnepélyes, emelkedett hangulatot teremt.',
 figures:[['felsorolás','otthon, szék és ágy'],['ismétlés','e nyelven sírtam … e nyelven'],['alliteráció','csobog, csillan'],['metafora','te ősi fa']],
 stanzaQ:'Értelmezze a költemény utolsó (4.) szakaszát! (1. szöveg)',stanza:[['A „te ősi fa” metafora értelmezése: az anyanyelv régi, mélyen gyökerező, élő örökség',2],['A záró felszólítás („add tovább”) jelentése: a nyelv megőrzése és továbbadása közösségi felelősség',2]],stanzaExpl:'A fa gyökere a múltat, a lomb a jelent és a jövőt jelképezi; a „míg él a szó” feltétel és az „add tovább” felszólítás a nyelv fennmaradását a használathoz köti.'
});
poemTasks('h3',{
 title:[['A cím a helyszínt (nagyváros) és az időt (éjszaka) jelöli meg',1],['A cím kapcsolata a témával: az éjszakai városban felerősödik a magány és az elidegenedés érzése',1]],titleExpl:'A cím a vers téridejét adja meg; az éjszakai város a magány és a kapcsolódás vágyának színtere.',
 theme:['a nagyvárosi magány, az elidegenedés és a kapcsolódás vágya','egy falusi aratás öröme','egy zongoraverseny győzelme','a tavaszi természet ébredése'],themeExpl:'Ezer ember él egymás mellett, de „egyik sem tudja a másik nevét”; a lírai én szeretne megszólítani valakit, mégis hallgat.',
 situation:[['Vershelyzet: a lírai én éjjel, egy tizedik emeleti lakásban figyeli a várost és a szomszédja zongorázását',2],['Versbeszéd: belső monológ, megfigyelő és vallomásos – a ki nem mondott megszólítás („Szeretném átkiáltani”)',2]],situationExpl:'A beszélő a magasból, kívülállóként figyel; versbeszéde befelé forduló, a kimondás vágyát és elmaradását rögzíti.',
 genreQ:'Melyik a szabadvers egyik sajátossága ebben a költeményben? (1. szöveg)',genre:['kötetlen sorhossz és rendszeres rímek nélküli verselés','szigorúan 14 sorból álló, kötött szerkezet','minden sor azonos szótagszáma és páros rímei','refrénnel tagolt, énekelhető versszakok'],genreExpl:'A vers sorai különböző hosszúságúak, nincs kötött rímképlet; a ritmust a mondatok és az ismétlések adják.',
 imageQuote:'a város, ez a nagy, álmatlan állat',image:['metafora','hasonlat','alliteráció','oximoron'],imageExpl:'A vers a várost azonosítja egy sebzett, álmatlan állattal (a „mint” nélkül): metafora.',
 rhymeQ:'Milyen a költemény verselése? (1. szöveg)',rhyme:['szabadvers: nincs kötött rímképlet és szótagszám','abab keresztrímes, időmértékes vers','aabb páros rímes, ütemhangsúlyos vers','abba ölelkező rímes szonett'],rhymeExpl:'A soroknak nincs állandó szótagszáma és rímképlete; a vers szabadvers.',
 mood:['magányos, borongós, mégis együttérző','harsány, ünnepi','komikus, bohókás','győzelmi, diadalmas'],moodExpl:'Az éjszakai város képei borongósak, a hibázó dallam iránti megértés azonban együttérző, szelíd hangot ad.',
 figures:[['felsorolás','fölzúg, megáll, elindul'],['ismétlés','mindig ugyanazt … mindig ugyanott'],['alliteráció','szél szalad a szűk utcán'],['metafora','nagy, álmatlan állat']],
 stanzaQ:'Értelmezze a költemény zárórészét („A szél szalad…” kezdetű négy sort)! (1. szöveg)',stanza:[['A képek (szél, szikrázó villamos, sebeit nyalogató állat) értelmezése: a város fáradt, sebzett élőlényként jelenik meg',2],['Kapcsolat a vers egészével: a város magánya a lírai én és a szomszéd magányát tükrözi',2]],stanzaExpl:'A záróképekben a város megszemélyesített, sebzett lény; ugyanazt a fáradtságot és magányt hordozza, amelyet a lírai én és a hibázó zongorista él át.'
});

// ── II. TÉTEL: nem irodalmi szöveg (2+5+4+3+4+2+4+2+2+2 = 30 pont) ──
const R=(p,o)=>({part:'II',passage:p,...o});
function proseTasks(p,c){
 O(p+'-p1','reading','Írjon ki a 2. szövegből 2 kulcsszót!',c.keys,c.keysExpl,R(p,{difficulty:1,time:180}));
 MA(p+'-p2','reading','Társítsa az évszámokat/időpontokat a hozzájuk tartozó eseményekkel a 2. szöveg alapján!',c.dates,c.datesExpl,R(p,{points:5,difficulty:1,time:240}));
 O(p+'-p3','reading','Értelmezze a 2. szöveg következő kifejezéseit: '+c.phrases.map(x=>'„'+x[0]+'”').join('; ')+'!',c.phrases.map(x=>[x[0]+' = '+x[1],1]),'Minden helyes, a szövegkörnyezethez illő értelmezés 1 pontot ér.',R(p,{difficulty:2,time:360}));
 O(p+'-p4','reading','Írjon ki a 2. szövegből 3 olyan érvet, amely alátámasztja a következő kijelentést: „'+c.claim+'”',c.args.map(a=>[a,1]),c.argsExpl,R(p,{difficulty:2,time:300}));
 O(p+'-p5','reading','Értelmezze a 2. szöveg következő részletét: „'+c.excerpt+'”',c.excerptBarem,c.excerptExpl,R(p,{difficulty:3,time:480}));
 S(p+'-p6','reading',c.q6,c.c6,0,c.e6,R(p,{points:2,difficulty:1,time:90}));
 M(p+'-p7','reading','Melyik állítások igazak a 2. szövegre? Jelölje az összes igaz állítást!',c.tf,[0,1],c.tfExpl,R(p,{points:4,difficulty:2,time:180}));
 O(p+'-p8','reading',c.q8,c.b8,c.e8,R(p,{difficulty:2,time:240}));
 O(p+'-p9','reading',c.q9,c.b9,c.e9,R(p,{difficulty:2,time:240}));
 S(p+'-p10','reading','„'+c.implicit+'” – A részletben a szerző:',c.c10,0,c.e10,R(p,{points:2,difficulty:3,time:120}));
}
proseTasks('h1',{
 keys:[['Első helyes kulcsszó (pl. párhuzamossági axióma, nemeuklideszi geometria, Bolyai János)',1],['Második helyes kulcsszó (pl. Appendix, felfedezés, elismerés)',1]],keysExpl:'A kulcsszavak a szöveg fő témáját hordozzák: Bolyai János, a párhuzamossági axióma, a nemeuklideszi geometria, az Appendix.',
 dates:[['1802','megszületett Kolozsvárott'],['1818','a bécsi hadmérnöki akadémiára került'],['1823','levélben írta: „Semmiből egy új, más világot teremtettem.”'],['1832','megjelent az Appendix'],['1860','meghalt Marosvásárhelyen']],datesExpl:'Az évszámok a szövegben sorrendben követik Bolyai életének fordulópontjait.',
 phrases:[['felemésztette az életét','minden idejét, erejét elvette, tönkretette'],['lesújtó volt','mélyen elkeserítette, csalódást okozott'],['visszavonultan élt','elszigetelten, a nyilvánosságtól távol élt'],['világhírűvé vált','az egész világon ismert lett']],
 claim:'Bolyai Jánost életében nem ismerték el.',args:['Gauss nem méltatta nyilvánosan a felfedezését, hanem a saját korábbi eredményeire hivatkozott','életében nem részesült elismerésben, kéziratai kiadatlanok maradtak','temetésén alig néhányan voltak jelen'],argsExpl:'A szöveg több ponton jelzi a mellőzöttséget; a késői hírnév csak a halála után jött el.',
 excerpt:'Az Istenért kérlek, hagyj békét a paralléláknak!',excerptBarem:[['Az apa féltése: ő maga is évtizedeket áldozott a problémára, és ezt kudarcként élte meg',2],['A részlet szerepe: kiemeli János döntését, hogy apja intése ellenére folytatta a kutatást, és sikerrel járt',2]],excerptExpl:'A felkiáltás az apa saját keserű tapasztalatából fakad; a következő bekezdés („János nem hallgatott rá”) ellentétként emeli ki a fiú kitartását.',
 q6:'Mit fedezett fel Bolyai János a 2. szöveg szerint?',c6:['egy ellentmondásmentes geometriát, amelyben egy ponton át végtelen sok párhuzamos húzható','a párhuzamossági axióma bizonyítását','a bakteriális kórokozókat','a bolygók mozgásának törvényeit'],e6:'A szöveg szerint felismerte, hogy az axióma nem bizonyítható, és új, ellentmondásmentes geometriát épített fel.',
 tf:['A szöveg egy erdélyi matematikus életútját mutatja be.','Lobacsevszkij Bolyaitól függetlenül jutott hasonló eredményre.','Gauss nyilvánosan megtámadta és kigúnyolta Bolyait.','Bolyai felfedezése önálló, vaskos könyvként jelent meg.'],tfExpl:'Az Appendix apja könyvének függelékeként jelent meg; Gauss magánlevélben válaszolt, nem támadta nyilvánosan.',
 q8:'Miért lehetett Gauss válasza lesújtó Bolyai János számára? Fogalmazza meg válaszát 2 példa alapján! (2. szöveg)',b8:[['Gauss nem dicsérte meg a munkát, nem ismerte el nyilvánosan az eredményt',1],['Azt írta, hogy ő maga is hasonló eredményre jutott, így János elsőbbsége kétségessé vált',1]],e8:'A kor legnagyobb matematikusának elismerése sokat jelentett volna; ehelyett a fiatal Bolyai úgy érezhette, felfedezése nem az övé.',
 q9:'Mi utal arra, hogy Bolyai János szembement apja tanácsával? Említsen 2 cselekedetet a 2. szöveg alapján!',b9:[['Apja intése ellenére tovább foglalkozott a párhuzamosok kérdésével',1],['Felfedezését leírta és közzétette (1823-as levél, 1832-es Appendix)',1]],e9:'A „János nem hallgatott rá” mondat után a szöveg a kutatás folytatását és az eredmény közlését mutatja be.',
 implicit:'Ma egyetem, utcák, iskolák viselik nevét, a Holdon kráter őrzi emlékét.',c10:['a késői, de egyetemes elismerést hangsúlyozza','azt sajnálja, hogy Bolyait ma sem ismerik','tényként közli, hogy Bolyai csillagász volt','felfedezésének azonnali sikeréről beszél'],e10:'A felsorolás a földi és a „kozmikus” emlékezetet állítja szembe a mellőzött élettel: a megbecsülés késve, de teljes mértékben megérkezett.'
});
proseTasks('h2',{
 keys:[['Első helyes kulcsszó (pl. Kós Károly, népi építészet, Kalotaszeg)',1],['Második helyes kulcsszó (pl. Kiáltó Szó, Erdélyi Szépmíves Céh, transzszilvanizmus)',1]],keysExpl:'A kulcsszavak a szöveg fő gondolatait hordozzák: Kós Károly, a népi építészet, a Kiáltó Szó, az erdélyi kulturális élet szervezése.',
 dates:[['1883','megszületett Temesváron'],['1909–1912','Zrumeczky Dezsővel az Állatkert épületeit tervezte'],['1921','megjelent a Kiáltó Szó című röpirat'],['1924','részt vett az Erdélyi Szépmíves Céh alapításában'],['1977','meghalt Kolozsváron']],datesExpl:'Az időpontok Kós Károly pályájának fő állomásait jelölik a szövegben.',
 phrases:[['a nevéhez fűződik','ő alkotta, ő tervezte'],['röpirat','rövid, közönségnek szóló, vitázó-buzdító írás'],['ne sirassa a múltat','ne a veszteségen keseregjen, hanem a jövőre figyeljen'],['mintha több életet élt volna','annyi területen alkotott, amennyi több embernek is elég lenne']],
 claim:'Kós Károly sokoldalú alkotó volt.',args:['épületeket tervezett (Állatkert, Wekerle-telep, Varjúvár)','regényt írt (Varjú-nemzetség)','könyveit maga illusztrálta és tervezte, politikus és szerkesztő is volt'],argsExpl:'A szöveg külön bekezdésben sorolja fel Kós különböző szerepeit: építész, író, grafikus, politikus, szerkesztő.',
 excerpt:'Kós Károly maradt.',excerptBarem:[['A mondat jelentése: Kós a menekülők helyett a szülőföldön maradást választotta',2],['A rövid mondat szerepe: ellentét a távozókkal, kiemeli döntésének súlyát, és előkészíti a Kiáltó Szó üzenetét',2]],excerptExpl:'A szöveg leghosszabb bekezdésében ez a legrövidebb mondat; tömörsége hangsúlyossá teszi a döntést, amelyből a közösségszervező munka következik.',
 q6:'Mi volt Kós Károly meggyőződése a 2. szöveg szerint?',c6:['hogy a népi építészet formáiból modern, sajátos stílus teremthető','hogy a falusi házakat le kell bontani','hogy csak külföldi mintákat érdemes követni','hogy az építészet független az emberek életétől'],e6:'Kalotaszegi gyűjtőútjai nyomán vallotta, hogy a népi formákból modern stílus születhet.',
 tf:['A szöveg egy erdélyi építész és író életútját mutatja be.','Kós Károly saját könyveit maga illusztrálta.','Kós az első világháború után végleg Budapestre költözött.','A Varjú-nemzetség a 20. századi városi életről szól.'],tfExpl:'Kós Erdélyben maradt; a Varjú-nemzetség a 17. századi Erdélyben játszódik.',
 q8:'Miért nevezhető Kós Károly a közösség emberének? Fogalmazza meg válaszát 2 példa alapján! (2. szöveg)',b8:[['Erdélyben maradt, és a Kiáltó Szóban munkára, önszerveződésre biztatta az erdélyi magyarságot',1],['Részt vett az Erdélyi Szépmíves Céh alapításában, amely az erdélyi irodalmat szolgálta',1]],e8:'Kós tettei nem csak saját pályáját, hanem egy egész közösség kulturális életét építették.',
 q9:'Mi utal Kós Károly népi építészet iránti érdeklődésére? Említsen 2 cselekedetét a 2. szöveg alapján!',b9:[['Bejárta Kalotaszeg falvait, és lerajzolta a templomokat, kapukat, parasztházakat',1],['Saját házát, a Varjúvárat a kalotaszegi táj közepén, Sztánán építette fel',1]],e9:'A gyűjtőutak és a kalotaszegi otthon egyaránt a népi hagyomány iránti elköteleződést mutatják.',
 implicit:'Építész, író, grafikus, politikus, szerkesztő – mintha egyetlen ember több életet élt volna.',c10:['a felsorolással és a hasonlattal Kós sokoldalúságát hangsúlyozza','azt állítja, hogy Kós egyik területen sem volt sikeres','tényként közli, hogy Kós több néven publikált','arra utal, hogy Kós rövid életet élt'],e10:'A felsorolás a szerepek sokaságát, a „mintha” kezdetű hasonlat pedig az életmű rendkívüli gazdagságát emeli ki.'
});
proseTasks('h3',{
 keys:[['Első helyes kulcsszó (pl. okostelefon, kísérlet, képernyőidő)',1],['Második helyes kulcsszó (pl. közös szabályok, tapasztalatok, függőség)',1]],keysExpl:'A kulcsszavak a szöveg témáját adják: egy osztály telefonmentes hetének kísérlete és tanulságai.',
 dates:[['hétfő','ideges nyugtalanság, a diákok a zsebükhöz nyúltak'],['kedd','gond a busz indulásával, papírtérképes tájékozódás'],['szerda','beszélgetés a szünetekben, közös éneklés'],['csütörtök','mélyebb alvás, kevesebb fáradtság'],['péntek','az osztály kétharmada megismételné a kísérletet']],datesExpl:'A szöveg második bekezdése napról napra követi a kísérlet tapasztalatait.',
 phrases:[['jó szolga, de rossz úr','hasznos, ha mi irányítjuk, ártalmas, ha ő irányít minket'],['nem egyértelműen pozitívak','vannak előnyei, de hátrányai is'],['saját bevallásuk szerint','ahogyan ők maguk elmondták'],['lenémítják a készüléket','kikapcsolják a hangjelzést']],
 claim:'A kísérlet jó hatással volt a diákokra.',args:['a szünetekben beszélgetni kezdtek, közösen énekeltek','mélyebben aludtak, kevésbé voltak fáradtak az első órán','az osztály kétharmada szívesen megismételné a kísérletet'],argsExpl:'A szerdai, csütörtöki és pénteki tapasztalatok a kísérlet pozitív hatásait mutatják.',
 excerpt:'A tapasztalatok persze nem egyértelműen pozitívak. Néhány diák arról panaszkodott, hogy lemaradt fontos üzenetekről, egy lány pedig – akinek a szülei külföldön dolgoznak – nagyon hiányolta az esti videohívásokat.',excerptBarem:[['A részlet a kísérlet hátrányait mutatja be (elmaradt üzenetek, hiányzó családi kapcsolattartás)',2],['A részlet szerepe: árnyalja a képet, a szöveg kiegyensúlyozott, nem egyoldalúan dicséri a telefonmentességet',2]],excerptExpl:'A „persze” szó jelzi a fordulatot: a szerző elismeri, hogy a telefon a családi kapcsolattartásban is fontos szerepet játszik.',
 q6:'Miért javasolta a tanárnő a kísérletet a 2. szöveg szerint?',c6:['mert egy felmérés szerint a diákok naponta átlagosan hat órát töltöttek a képernyő előtt','mert a diákok telefonjai elromlottak','mert az iskola betiltotta a telefonokat','mert a szülők panaszt tettek a jegyek miatt'],e6:'A szöveg első bekezdése szerint a felmérés eredménye indította el a kísérletet.',
 tf:['A szöveg egy iskolai kísérlet tapasztalatait mutatja be.','A kísérlet után az osztály közös szabályokat alkotott.','A diákok egy teljes hónapig nem használtak telefont.','A kísérlet minden résztvevő számára csak előnyökkel járt.'],tfExpl:'A kísérlet egy hétig tartott, és a szöveg a hátrányokat is említi.',
 q8:'Milyen nehézségekkel szembesültek a diákok a kísérlet során? Fogalmazza meg válaszát 2 példa alapján! (2. szöveg)',b8:[['Gyakorlati gondok: nem tudták, mikor indul a busz, papírtérképpel kellett tájékozódniuk',1],['Kapcsolattartási gondok: lemaradtak üzenetekről, hiányoztak a családi videohívások',1]],e8:'A szöveg a nyugtalanságot, a gyakorlati és a kapcsolattartási nehézségeket egyaránt megemlíti.',
 q9:'Milyen közös szabályokat fogalmazott meg az osztály? Említsen 2 szabályt a 2. szöveg alapján!',b9:[['Étkezés közben és a szünetek első tíz percében nem használnak telefont',1],['Este tíz után lenémítják a készüléket',1]],e9:'A szabályok a teljes tiltás helyett a tudatos, mértékletes használatot célozzák.',
 implicit:'Hogy betartják-e, azt egy fél év múlva tartandó újabb felmérés mutatja meg.',c10:['nyitva hagyja a kérdést, és óvatosan ítéli meg a kísérlet tartós hatását','biztosra veszi, hogy a diákok betartják a szabályokat','azt állítja, hogy a kísérlet teljes kudarc volt','bejelenti, hogy a telefonokat végleg betiltják'],e10:'A záró mondat nem mond ítéletet: a szerző jelzi, hogy a szokások tartós megváltozását csak az idő igazolhatja.'
});

// ── III. TÉTEL: értekezés (18 + 12 = 30 pont) ──
const GEN=[['A szerző helyes megnevezése',1],['A cím helyes formája',1],['A téma szempontjából releváns mű választása',2],['Logikus gondolatmenet, szövegkohézió',2],['Helyes fogalom- és nyelvhasználat',2],['Helyesírás',2],['Az értekezés tartalmi és formai jegyeinek betartása (bevezetés, tárgyalás, befejezés; kb. két oldal)',2]];
const ESSAY=(id,theme,criteria,expl,d=3)=>O(id,'literature','Írjon értekezést körülbelül két oldal terjedelemben „'+theme+'” címmel egy ön által választott magyar szépirodalmi mű alapján! Értekezését egyetlen irodalmi alkotás alapján írja meg, figyelembe véve az alábbi értelmezési szempontokat:\n'+criteria.map((c,i)=>(i+1)+'. '+c[0]+' ('+c[1]+' pont)').join('\n'),[...criteria,...GEN],expl,{part:'III',difficulty:d,time:5400});
ESSAY('e1','A szerelem ábrázolása egy lírai alkotásban',[['a választott alkotás műfaji sajátosságai',2],['a versben megjelenő szerelemfelfogás, értékrend',4],['a lírai én és a megszólított viszonya',4],['a szerelem kifejezését szolgáló költői képek, motívumok',4],['a vers szerkezete és hangulatváltásai',4]],'Választható pl. Petőfi Sándor: Szeptember végén, Ady Endre: Lédával a bálban vagy Radnóti Miklós: Hetedik ecloga; minden szempontot szövegbeli példával támassz alá.');
ESSAY('e2','A hős és a közösség viszonya egy epikus alkotásban',[['a választott alkotás műfaji sajátosságai',2],['a hős által képviselt értékek, értékrend',4],['a hős jellemábrázolása',4],['a hős kapcsolata a közösséggel és ennek háttere (társadalmi, történelmi, személyes)',4],['a hős jellemfejlődése, sorsa',4]],'Választható pl. Arany János: Toldi, Jókai Mór: Az arany ember, Tamási Áron: Ábel a rengetegben; a hős és a közösség viszonyát konkrét jelenetekkel mutasd be.');
ESSAY('e3','Az idő motívuma a lírában',[['a választott alkotás műfaji sajátosságai',2],['a múlt és a jelen (vagy a jövő) viszonya a versben',4],['a lírai én viszonya az idő múlásához',4],['az időt megjelenítő költői képek, motívumok',4],['a vers szerkezete és hangulata',4]],'Választható pl. Vörösmarty Mihály: Előszó, Kosztolányi Dezső: Hajnali részegség vagy Tóth Árpád: Esti sugárkoszorú; figyelj a múlt–jelen szembeállításra.');
ESSAY('e4','A szülőföld képe egy szépirodalmi alkotásban',[['a választott alkotás műfaji sajátosságai',2],['a szülőföldhöz kapcsolódó értékek, érzések',4],['a táj, a közösség és a hagyomány megjelenítése',4],['a szülőföldet megjelenítő képek, motívumok',4],['a mű szerkezete, a szülőföld szerepe a mű egészében',4]],'Választható pl. Reményik Sándor: Templom és iskola, Áprily Lajos egy verse vagy Sütő András: Anyám könnyű álmot ígér; a választott mű szerkezetét is értelmezd.');
ESSAY('e5','A konfliktus szerepe egy drámai alkotásban',[['a választott alkotás műfaji sajátosságai',2],['a konfliktus forrása, a szembenálló értékek',4],['a konfliktusban részt vevő szereplők jellemzése',4],['a cselekmény szerkezete (expozíció, bonyodalom, tetőpont, megoldás)',4],['a konfliktus lezárása, a hős sorsa',4]],'Választható pl. Katona József: Bánk bán, Madách Imre: Az ember tragédiája vagy Örkény István: Tóték; a konfliktust a dráma szerkezeti egységeihez kösd.');
ESSAY('e6','A gyermekkor ábrázolása egy prózai alkotásban',[['a választott alkotás műfaji sajátosságai',2],['a gyermek szereplő értékrendje, világlátása',4],['a gyermek szereplő jellemábrázolása',4],['a gyermek kapcsolatai (család, társak, felnőttek) és ezek háttere',4],['a gyermek szereplő jellemfejlődése, sorsa',4]],'Választható pl. Gárdonyi Géza: Egri csillagok, Kosztolányi Dezső: Esti Kornél egy fejezete vagy Szabó Magda: Abigél; a fejlődést a mű elejének és végének összevetésével mutasd be.');

// ── Elmélet: verstan, stilisztika (lyric), nyelvhasználat (language), irodalomtörténet (literature) ──
const T=(id,ch,prompt,choices,expl,d=1)=>S(id,ch,prompt,choices,0,expl,{difficulty:d,time:60});
T('t01','lyric','Melyik verslábat alkotja egy rövid és egy hosszú szótag (∪ –)?',['jambus','trocheus','daktilus','spondeus'],'Jambus: ∪ –; trocheus: – ∪; daktilus: – ∪ ∪; spondeus: – –.');
T('t02','lyric','Hány sorból áll a szonett?',['14','12','8','16'],'A szonett 14 sor: két négysoros és két háromsoros strófa (vagy 3×4+2).');
T('t03','lyric','Mi az alliteráció?',['azonos kezdőhangok ismétlődése egymás utáni szavakban','két ellentétes fogalom összekapcsolása','érzékterületek összekapcsolása','szórendcsere a hangsúly kedvéért'],'Pl. „szél szalad a szűk utcán” – sz-hangok ismétlődése.');
T('t04','lyric','Mi a szinesztézia?',['különböző érzékterületek összekapcsolása (pl. „lila csend”)','azonos kezdőhangok ismétlése','sorkezdő szavak ismétlése','egy élettelen dolog emberi tulajdonsággal'],'A „lila csend” a látást és a hallást kapcsolja össze.',2);
T('t05','lyric','Melyik műfaj „tragédia dalban elbeszélve” (Gyulai Pál meghatározása szerint)?',['ballada','óda','epigramma','elégia'],'A ballada a líra, az epika és a dráma vonásait egyesíti.',2);
T('t06','lyric','Melyik az oximoron?',['élő halott','piros alma','csendes este','gyors futás'],'Az oximoron egymást kizáró fogalmak összekapcsolása.',2);
T('l01','language','Melyik szó helyesírása helyes?',['egyelőre','egyenlőre','egyelőre-re','egyellőre'],'„Egyelőre” = most még, egyelőre; az „egyenlőre” egyenlő részre jelentésű.');
T('l02','language','Melyik a metonímia példája?',['Petőfit olvasom. (= Petőfi verseit)','A szél szalad.','Fehér, mint a hó.','élő halott'],'A metonímia érintkezésen alapuló névátvitel: a szerző neve áll a mű helyett.',2);
T('l03','language','Melyik nyelvi funkció kerül előtérbe egy felszólító reklámszövegben („Vedd meg most!”)?',['felhívó (konatív)','költői (poétikai)','metanyelvi','kapcsolatteremtő (fatikus)'],'A felhívó funkció a címzett cselekvésre késztetését szolgálja.',2);
T('l04','language','Melyik NEM része egy érvelő szövegnek?',['rímképlet','tétel (állítás)','érvek','következtetés'],'Az érvelés részei: tétel, érvek (bizonyítékok), cáfolat, következtetés.');
T('l05','language','Mi a tájnyelv?',['egy adott földrajzi terület nyelvváltozata','egy szakma szókincse','a fiatalok csoportnyelve','a hivatalos írott nyelv'],'Tájnyelv (dialektus): területi nyelvváltozat, pl. a székely nyelvjárás.');
T('l06','language','Melyik szópár homonima (azonos alakú szó)?',['ég (égbolt) – ég (lángol)','bátor – merész','szép – csúnya','ház – házikó'],'Az azonos alakú szavak hangalakja egyezik, jelentésük független egymástól.');
T('l07','language','Melyik a kommunikációs folyamat tényezője?',['adó, vevő, üzenet, kód, csatorna, kontextus','alany, állítmány, tárgy','jambus, trocheus, daktilus','expozíció, bonyodalom, tetőpont'],'Jakobson modellje szerint a kommunikáció hat tényezőből áll.');
T('l08','language','Melyik mondat stílusa hivatalos?',['Tisztelettel kérem kérelmem kedvező elbírálását.','Szia, mi újság?','Ez tök jó volt, haver!','Hű, de klassz!'],'A hivatalos stílus udvarias, személytelen, rögzített fordulatokat használ.',2);
T('l09','language','Melyik szó jövevényszó?',['iskola','számítógép','szép','víz'],'Az „iskola” régi (latin–szláv eredetű) jövevényszó, amely teljesen beilleszkedett a nyelvbe.',3);
T('l10','language','Mi a különbség a szókép és az alakzat között?',['a szókép jelentésátvitel, az alakzat a szavak elrendezésén alapul','a szókép mindig rímel, az alakzat nem','az alakzat csak prózában fordul elő','nincs különbség'],'Szóképek: metafora, hasonlat, metonímia; alakzatok: ismétlés, felsorolás, alliteráció.',2);
T('i01','literature','Ki írta Az ember tragédiáját?',['Madách Imre','Katona József','Vörösmarty Mihály','Arany János'],'Madách Imre drámai költeménye 1861-ben készült el.');
T('i02','literature','Melyik mű szerzője Arany János?',['Toldi','János vitéz','Egri csillagok','Bánk bán'],'A Toldi elbeszélő költemény; a János vitéz Petőfi, az Egri csillagok Gárdonyi, a Bánk bán Katona műve.');
T('i03','literature','Melyik folyóirat indult 1908-ban, és lett a modern magyar irodalom fóruma?',['Nyugat','Erdélyi Helikon','Kiáltó Szó','Életjel'],'A Nyugat (1908–1941) köré szerveződött a 20. század első felének legtöbb jelentős írója.');
T('i04','literature','Kinek a kötete az Új versek (1906), amellyel a modern magyar líra kezdetét szokás jelölni?',['Ady Endre','Babits Mihály','Juhász Gyula','József Attila'],'Ady Endre Új versek című kötete 1906-ban jelent meg.');
T('i05','literature','Ki írta a Templom és iskola című verset?',['Reményik Sándor','Áprily Lajos','Dsida Jenő','Szilágyi Domokos'],'Reményik Sándor verse a kisebbségi lét, az anyanyelv és a hit megőrzésének üzenete.',2);
T('i06','literature','Melyik mű szerzője Tamási Áron?',['Ábel a rengetegben','Édes Anna','Az arany ember','Tóték'],'Az Ábel-trilógia első része a Hargita rengetegében játszódik.',2);
T('i07','literature','Ki az Édes Anna című regény szerzője?',['Kosztolányi Dezső','Móricz Zsigmond','Mikszáth Kálmán','Krúdy Gyula'],'Kosztolányi regénye 1926-ban jelent meg.',2);
T('i08','literature','Kinek a nevéhez fűződnek az „egyperces novellák”?',['Örkény István','Karinthy Frigyes','Szabó Magda','Németh László'],'Örkény István groteszk, rendkívül tömör prózai darabjai.',2);

const chapters=[
 {id:'lyric',title:'Líra és verselemzés',lesson:lesson('Az I. tétel egy verset elemeztet: a cím értelmezése, a téma, a vershelyzet (ki, hol, mikor szól) és a versbeszéd (kinek, hogyan), a műfaj, a költői képek és alakzatok, a rímképlet és a hangulat, végül egy szakasz értelmezése. A válaszokat mindig a szövegből vett példával támaszd alá.',['Vershelyzet ≠ versbeszéd: helyzet vs. megszólalásmód.','Rímképletek: páros (aabb), kereszt (abab), ölelkező (abba), bokor (aaaa).','Szóképek: hasonlat, metafora, megszemélyesítés, metonímia, szinesztézia.','Alakzatok: ismétlés, felsorolás, alliteráció, anafora, oximoron.','Elégia: mérsékelt fájdalom, múlt–jelen; óda: emelkedett dicséret.'],[],'„a menetrend sem ígér semmit” → megszemélyesítés (élettelen dolog emberi cselekvése).',{points:['A vers elemzése: téma, hangulat, képek (vizuális, akusztikus), alakzatok (metafora, hasonlat, megszemélyesítés), versforma (rímképlet, strófa).','A költői kép és a szimbólum értelmezése: a szó konkrét és átvitt értelme; az ismétlés (refrén) ritmikai és jelentésszerkezeti szerepe.','A lírai én és a beszélő megkülönböztetése; a verszárlat (utolsó sor) gyakran hordozza a fordulatot.'],example:'Példa haladó szinten: Ady Endre „Őrizem a szemed”: a szem mint lélek-tükör, a hűség szimbóluma; a metaforasorok („szemedben éltem”) a szeretet folytonosságát fejezik ki — az elemzés a képek összefüggését keresi.'})},
 {id:'reading',title:'Nem irodalmi szövegek értése',lesson:lesson('A II. tétel ismeretterjesztő vagy publicisztikai szöveghez kapcsolódik: kulcsszavak, időrend, kifejezések értelmezése, érvek kigyűjtése, részletek értelmezése, igaz–hamis állítások és rejtett (implicit) jelentések. Az explicit információt a szövegben keresd, az implicitet a szövegkörnyezetből következtesd ki.',['Kulcsszó: a téma szempontjából legfontosabb szó, kifejezés.','Az érveket pontosan, a szövegből idézve vagy átfogalmazva add meg.','Részlet értelmezése: jelentés + szerep a szöveg egészében.','Igaz–hamis: minden állítást vess össze a szöveggel, ne a saját tudásoddal.'],[],'„Kós Károly maradt.” → rövid mondat, ellentét a távozókkal, a döntés súlyának kiemelése.',{points:['A nem irodalmi szöveg: főcím, bevezetés, állítások, érvek, példák, összegzés; a kulcsszavak aláhúzása gyorsítja a megértést.','A szerző szándéka: informál, meggyőz, szórakoztat — a stílus (tárgyilagos, érzelmes, ironikus) erre utal.','Az információkeresés: kérdésfeltevés (ki, mikor, miért), a szöveg szerkezetének követése.'],example:'Példa haladó szinten: egy klímaváltozásról szóló publicisztikában az állítás (a felmelegedés veszélyes), az érvek (adatok, példák) és az ellenérv cáfolata három blokkra osztja a szöveget — a kérdések ezekre irányulnak.'})},
 {id:'language',title:'Nyelvhasználat és stilisztika',lesson:lesson('A tételek pontozásakor a helyes fogalom- és nyelvhasználat, valamint a helyesírás is számít. Ismerd a kommunikáció tényezőit, a nyelvi funkciókat, a nyelvváltozatokat, a stílusrétegeket és a szóképek–alakzatok különbségét.',['Kommunikáció: adó, vevő, üzenet, kód, csatorna, kontextus.','Nyelvi funkciók: közlő, kifejező, felhívó, kapcsolatteremtő, metanyelvi, poétikai.','Nyelvváltozatok: köznyelv, tájnyelv, csoportnyelv (szleng), szaknyelv.','Gyakori helyesírási csapda: egyelőre, muszáj, lesz, egészség.'],[],'„Petőfit olvasom.” → metonímia: a szerző neve a műve helyett.',{points:['Nyelvhasználat: nyelvi regiszterek (hivatalos, köznyelvi, szaknyelvi), kifejezőeszközök (képek, ismétlés, ellentét), stilisztikai alakzatok.','Nyelvtan: ragozás (ragok, képzők), szórend, melléknévfokozás, vonatkozó mellékmondatok; helyesírás és írásjelek.','A szöveg összefüggése: kötőszavak (ezért, továbbá, ellenben), hivatkozószavak (ez, az, amely) — a kohézió eszközei.'],example:'Példa haladó szinten: „Bár esett az eső, elmentünk sétálni” — a „bár” kötőszó engedményes mellékmondatot jelez; a szórend (ige a végén) az alárendelésre utal.'})},
 {id:'literature',title:'Irodalomtörténet és értekezés',lesson:lesson('A III. tétel kb. kétoldalas értekezés egyetlen választott magyar szépirodalmi mű alapján. 18 pont jár az öt értelmezési szempontra (2+4+4+4+4), 12 pont a szövegválasztásra (szerző, cím, releváns mű) és a megfogalmazásra (gondolatmenet, nyelvhasználat, helyesírás, formai jegyek).',['Válassz olyan művet, amelyet jól ismersz, és amely illik a témához.','Pontosan nevezd meg a szerzőt és a címet (4 pont múlhat rajta).','Minden szempontot külön bekezdésben, szövegbeli példával tárgyalj.','Bevezetés – tárgyalás – befejezés; kb. két oldal.'],[],'„A hős és a közösség viszonya” → Toldi: a hős ereje, kiközösítése, visszafogadása.',{points:['Irodalomtörténet: korszakok (reformkor, nagy nemzedék, Nyugat, avantgárd, szocialista realizmus, posztmodern), fő képviselők (Petőfi, Arany, Ady, Kosztolányi, Szabó Magda).','Az értekező fogalmazás: téma, érvek, példák, ellenérvek, összegzés; a szöveghez való viszony (egyetértés, kritika).','Műfajok: vers, novella, regény, dráma — a műfaji sajátosságok (cselekmény, jellem, párbeszéd) meghatározzák az elemzést.'],example:'Példa haladó szinten: Kosztolányi „Esti Kornél”: a novella rövidsége, a csattanó, az egyedi sors általánosítása; az értekezésben a műfaji jegyek (elbeszélő, nézőpont, befejezés) köré épül az érvelés.'})},
 {id:'revision',title:'Szimuláció és ismétlés',lesson:lesson('A szimuláció a hivatalos szerkezetet követi: I. tétel (vers, 30 pont), II. tétel (nem irodalmi szöveg, 30 pont), III. tétel (értekezés, 30 pont), 10 pont hivatalból; munkaidő 3 óra.',['Kb. 45 perc az I., 45 perc a II., 75–90 perc a III. tételre.','Előbb olvasd el a feladatokat, aztán a szöveget.','A végén hagyj időt a helyesírás ellenőrzésére.'],[],'Becsült jegy = (10 + elért pontszám) / 10.',{points:['Vázlat: bevezetés (téma, cél), 2–3 érvelő bekezdés, összegzés; az időbeosztás (10 perc terv, 50 perc írás, 10 perc ellenőrzés).','A kulcsfogalmak (metafora, szimbólum, motivum, korszak) pontos használata pontot ér.','A gyakorlás: korábbi tételek megoldása időre, önellenőrzés a javítókulcs szerint.'],example:'Példa haladó szinten: egy Ady-vers elemzésénél a vázlat: téma (haza, halál), képek (fekete zászló, csönd), versforma, zárlat; a bekezdések a vázlat pontjai szerint épülnek — a szerkezet átlátható.'})}
];

export default {
 schema:'mypocket-exam-bank/v1',country:'RO',exam:'bac',subject:'native',language:'hu',
 title:'Bacalaureat — Limba și literatura maghiară maternă (Magyar nyelv és irodalom)',status:'review-pending',track:'maghiara-real-tehnologic',
 source:'https://subiecte.edu.ro/',
 official:[{type:'page',url:'https://subiecte.edu.ro/'}],
 notice:'EREDETI gyakorló feladatok a magyar anyanyelvi érettségi (proba E. b) – reál/technológiai profil) 2026-os modelljének szerkezete szerint. A humán/pedagógiai profil szerzői és a német vagy más anyanyelvek külön bankot kapnak.',
 simulation:{minutes:180,office:10,formulaSheet:false,parts:[
  {id:'I',label:'I. TÉTEL · 30 pont (vers)',take:9,passage:true,passageItems:9,types:['single','open','match']},
  {id:'II',label:'II. TÉTEL · 30 pont (nem irodalmi szöveg)',take:10,passage:true,passageItems:10,types:['single','open','match','multi']},
  {id:'III',label:'III. TÉTEL · 30 pont (értekezés)',take:1,types:['open']}
 ]},
 passages,chapters,items
};
