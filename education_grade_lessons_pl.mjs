// Poland — grade-specific history and geography chapters.
// Content follows the adopted national core curricula (podstawa programowa),
// not a mandated manual page order. Szkoła podstawowa: rozporządzenie MEN
// z 14 lutego 2017, Dz.U. 2017 poz. 356 — historia from klasa IV (kl. IV is
// propedeutyka; the mandated annual split of the 42 działy is kl. V: I–VII,
// kl. VI: VIII–XVIII, kl. VII: XIX–XXXI, kl. VIII: XXXII–XLII); geografia is
// taught in klasy VII–VIII (the textbook arc "world then Poland" is
// conventional and school-decided). Liceum/technikum: rozporządzenie MEN
// z 30 stycznia 2018, Dz.U. 2018 poz. 469 — historia 59 działów, advisory
// annual arc antyk–średniowiecze / do 1815 / do 1939 / po 1939; geografia
// zakres podstawowy (usually klasy I–II) with astronomy inside geografia
// (Ziemia w Układzie Słonecznym), zakres rozszerzony advisory.
// Rows are didactic study units ([en, pl, focus]); merged into
// HG_SCHOOL_PLANS['PL'] with per-grade curriculum sources.
export const PL_GRADE_LESSONS={
 history:{
  'IV':[
   ['Tools of the historian and the sense of time','Narzędzia historyka i pojęcie czasu','Klasa IV — propedeutyka: pojęcia przeszłości, źródło historyczne, upływ czasu (kalendarz, era, epoka).'],
   ['Family, school and small homeland in history','Historia rodziny, szkoły i małej ojczyzny','Propedeutyka: historia rodziny i patrona szkoły, kronika klasy, miejscowość i jej przeszłość.'],
   ['National symbols and first civic notions','Symbole narodowe i pierwsze pojęcia obywatelskie','Podstawa kl. IV: godło, flaga, hymn, symbole Rzeczypospolitej i tradycje narodowe.'],
   ['Reading sources: objects, photos, tales','Czytanie źródeł: przedmioty, fotografie, opowieści','Metoda: rozróżnianie faktu i przypuszczenia na prostych źródłach.'],
   ['Timeline of my history','Oś czasu mojej historii','Propedeutyka: porządkowanie zdarzeń na linii czasu i mapa jako źródło.'],
   ['Poland and its neighbours on the simple map','Polska i sąsiedzi na prostej mapie','Propedeutyka: położenie Polski, granice i sąsiedzi — pierwsze spojrzenie geograficzno-historyczne.'],
   ['First communities and daily life long ago','Pierwsze wspólnoty i życie dawno temu','Propedeutyka: pojęcie społeczności na przykładach z przeszłości.'],
   ['Oral history: asking and listening','Historia mówiona: pytanie i słuchanie','Propedeutyka: wywiad z członkiem rodziny — pierwsze narzędzie historyka.'],
   ['How history is told around us','Jak historia jest opowiadana wokół nas','Propedeutyka: muzeum, pomnik, stara fotografia — uczeń opisuje i zadaje pytania.']
  ],
  'V':[
   ['The historian\u2019s toolkit','Narzędzia historyka','Podstawa SP, kl. V = działy I–VII: źródła, epoki, liczenie czasu.'],
   ['Beginnings of civilization: Mesopotamia and Egypt','Początki cywilizacji: Mezopotamia i Egipt','Działy II–III: najstarsze cywilizacje, pismo, państwo faraonów.'],
   ['Israel and Jerusalem','Izrael i Jerozolima','Dział IV: naród wybrany, świątynia, Jerozolima jako symbol.'],
   ['Greece: polis, democracy and culture','Grecja: polis, demokracja i kultura','Dział V: polis, Ateny, demokracja ateńska, igrzyska, teatr.'],
   ['Alexander the Great and Hellenism','Aleksander Wielki i hellenizm','Dział VI: wyprawa Aleksandra, mieszanina kultur hellenistycznych.'],
   ['Rome from republic to empire','Rzym od republiki do cesarstwa','Dział VII: republika, Cezar, cesarstwo, początki chrześcijaństwa.'],
   ['Daily life in antiquity','Życie codzienne w starożytności','Działy II–VII: dom, szkoła, igrzyska, handel — kultura materialna epok.'],
   ['Seven wonders and monuments as sources','Siedem cudów i zabytki jako źródła','Działy II–VII: zabytek jako źródło — pierwsza analiza ikonograficzna.'],
   ['Method: timeline and map of the ancient world','Metoda: oś czasu i mapa starożytnego świata','Utrwalenie działów I–VII na osi czasu i mapie.']
  ],
  'VI':[
   ['Fall of Rome, Byzantium and the great migrations','Upadek Rzymu, Bizancjum i wędrówka ludów','Podstawa SP, kl. VI = działy VIII–XVIII: podział cesarstwa, Bizancjum, wędrówki ludów.'],
   ['Birth of Poland: Slavs, Mieszko I and the baptism','Narodziny Polski: Słowianie, Mieszko I i chrzest','Działy X–XI: Słowianie, państwo Piastów, chrzest Polski 966.'],
   ['Bolesław the Brave and the empire conflict','Bolesław Chrobry i konflikt z cesarstwem','Dział XII: koronacja 1025, gnieźnieńskie spotkanie, spór z cesarstwem.'],
   ['Bolesław Wrymouth, the statute and fragmentation','Bolesław Krzywousty, statut i rozdrobnienie','Dział XIII: statut Bolesława, dzielnicowy rozkład państwa.'],
   ['Mongols and the Teutonic Order','Mongołowie i Zakon krzyżacki','Dział XIV: najazd mongolski, sprowadzenie Zakonu, elementarz XIV w.'],
   ['Restored Kingdom: Casimir the Great and the university','Odrodzenie Królestwa: Kazimierz Wielki i uniwersytet','Dział XV: zjednoczenie, prawo, Akademia Krakowska 1364.'],
   ['Jagiellonians: Grunwald, court culture, noble republic','Jagiellonowie: Grunwald, kultura dworu, Rzeczpospolita szlachecka','Działy XVI–XVIII: chrzest Litwy, Grunwald, renesans, sejmiki i demokracja szlachecka.'],
   ['Medieval towns, trade and the Baltic sphere','Miasta średniowieczne, handel i strefa bałtycka','Działy XIV–XVIII: lokacje miast, Hanza, Gdańsk — wstęp do gospodarki.'],
   ['Method: genealogy of the Piasts and Jagiellonians','Metoda: genealogia Piastów i Jagiellonów','Utrwalenie działów VIII–XVIII na drzewie genealogicznym.']
  ],
  'VII':[
   ['Living conditions and economy of early modern Europe','Warunki życia i gospodarka Europy wczesnonowożytnej','Podstawa SP, kl. VII = działy XIX–XXXI: odkrycia geograficzne, Gdańsk, kupiectwo, demografia.'],
   ['First elective kings: Stefan Batory','Pierwsi królowie elecyjni: Stefan Batory','Dział XX: elekcja, wojny z Moskwą, Zamość jako miasto idealne.'],
   ['Seventeenth-century wars: Sweden and Vienna','Wojny XVII wieku: Szwedzi i Wiedeń','Dział XXI: potop szwedzki, obrona Jasnej Góry, Jan III Sobieski pod Wiedniem 1683.'],
   ['Crisis of the Republic: the Saxon era','Kryzys Rzeczypospolitej: era saska','Dział XXII: liberum veto, zniszczenia wojen, rywalizacja sąsiadów.'],
   ['Enlightenment reforms and the May constitution','Reformy oświecenia i konstytucja 3 maja','Działy XXIII–XXIV: Collegium Nobilium, Sejm Wielki, konstytucja 3 maja 1791.'],
   ['Fall of the Republic: Bar confederation and partitions','Upadek Rzeczypospolitej: konfederacja barska i rozbiory','Działy XXV–XXVII: konfederacja barska, Bar confederation i konfederacja targowicka, Kościuszko, rozbiory.'],
   ['Poles in the nineteenth century: uprisings and organic work','Polacy w XIX wieku: powstania i praca organiczna','Działy XXVIII–XXXI: Księstwo Warszawskie, Królestwo Polskie, powstania listopadowe i styczniowe, praca organiczna.'],
   ['Science and education of the Enlightenment','Nauka i oświata oświecenia','Działy XXIII–XXV: Komisja Edukacji Narodowej, obserwacje astronomiczne, prasa.'],
   ['Method: chronology of loss and preservation','Metoda: chronologia strat i ocalenia','Utrwalenie działów XIX–XXXI na osi czasu i mapie zaborów.']
  ],
  'VIII':[
   ['World War One and the return of independence','I wojna światowa i odzyskanie niepodległości','Podstawa SP, kl. VIII = działy XXXII–XLII: wojna światowa, 11 listopada 1918, walka o granice.'],
   ['The Second Republic: borders, economy, minorities','II Rzeczpospolita: granice, gospodarka, mniejszości','Dział XXXIII–XXXIV: konstytucja, Gdynia, COP, wielokulturowość.'],
   ['World War Two: occupation, Holocaust, underground state','II wojna światowa: okupacja, Holokaust, państwo podziemne','Dział XXXV–XXXVI: podziały okupacyjne, Holokaust, Armia Krajowa, powstanie warszawskie.'],
   ['People\u2019s Poland: takeover, Stalinism and crises','Polska Ludowa: przejęcie władzy, stalinizm i kryzysy','Dział XXXVII–XXXVIII: PRL, stalinizm, 1956, 1970, Gierkomania i jej koniec.'],
   ['Solidarity and the road to freedom','Solidarność i droga do wolności','Dział XXXIX–XL: Sierpień 1980, stan wojenny, Kościół i opozycja, okrągły stół.'],
   ['The Third Republic: transformation, NATO, EU','III Rzeczpospolita: transformacja, NATO, UE','Dział XLI–XLII: plan Balcerowicza, wejścia do NATO i UE, Polska współczesna.'],
   ['Culture of memory: Katyń, Warsaw Rising, remembrance','Kultura pamięci: Katyń, powstanie warszawskie, pamięć','Metoda: miejsca pamięci i pamięć historyczna we współczesnej Polsce.'],
   ['Poles in the world: emigration and achievements','Polacy w świecie: emigracja i osiągnięcia','Działy XXXII–XLII: fale emigracji, polskie ślady na świecie.'],
   ['Local history project','Projekt historii lokalnej','Metoda: opracowanie lokalnego tematu na źródłach i wywiadach.']
  ],
  'L1':[
   ['The historian\u2019s craft: sources and method','Rzemiosło historyka: źródła i metoda','Podstawa liceum (Dz.U. 2018 poz. 469), część 1: antyk i średniowiecze — źródła, metoda, kartografia historyczna.'],
   ['Ancient Greece and Rome','Starożytna Grecja i Rzym','Polis i demokracja, republika i cesarstwo, kultura antyczna i jej dziedzictwo.'],
   ['Christianity and the fall of Rome','Chrześcijaństwo i upadek Rzymu','Przyjęcie chrześcijaństwa, podział cesarstwa, wielka wędrówka ludów.'],
   ['Byzantium and the world of Islam','Bizancjum i świat islamu','Cesarstwo bizantyjskie, ekspansja islamu, kontakty i konflikty cywilizacji.'],
   ['The birth of Poland: Piasts','Narodziny Polski: Piastowie','Mieszko I i chrzest 966, Bolesław Chrobry, Krzywousty, rozdrobnienie.'],
   ['Fragmentation and estates monarchy','Rozdrobnienie i monarchia stanowa','Zjednoczenie, Kazimierz Wielki, Jagiełło, Grunwald, demokracja szlachecka.'],
   ['Culture of the Middle Ages','Kultura średniowiecza','Uniwersytety, katedry, kultura rycerska i miejska; metoda: analiza źródła ikonograficznego.'],
   ['Workshop: reading an ancient source','Warsztat: czytanie źródła antycznego','Antyk: Herodot, inskrypcja — pierwsza pełna analiza źródła.'],
   ['Islamic civilization and the western frontier','Cywilizacja islamu i pogranicze zachodnie','Al-Andalus, nauka i przekład — kontakty cywilizacyjne średniowiecza.']
  ],
  'L2':[
   ['Renaissance and geographical discoveries','Odrodzenie i odkrycia geograficzne','Podstawa liceum, część 2: do 1815 — renesans, wynalazek druku, wielkie odkrycia.'],
   ['Reformation and Counter-Reformation','Reformacja i kontrreformacja','Luter, Kalwin, sobór trydencki, wojny religijne i pogodna tolerancja.'],
   ['Golden Age of the Polish–Lithuanian Commonwealth','Złoty wiek Rzeczypospolitej Obojga Narodów','Unia lubelska 1569, demokracja szlachecka, Rzeczpospolita wielu wyznań i kultur.'],
   ['Absolutism and parliamentary monarchy','Monarchia absolutna i parlamentarna','Francja Ludwika XIV, Anglia rewolucji i bill of rights, Rosja Piotra I.'],
   ['Scientific revolution and Enlightenment','Rewolucja naukowa i oświecenie','Kopernik, Newton, oświecenie i jego program reform.'],
   ['Great Sejm and partitions','Sejm Wielki i rozbiory','Konstytucja 3 maja, konfederacja targowicka, Kościuszko, trzy rozbiory.'],
   ['French Revolution and the Napoleonic era to 1815','Rewolucja francuska i epoka napoleońska do 1815','1789, Księstwo Warszawskie, kongres wiedeński — granica chronologiczna programu.'],
   ['Baroque culture and the Thirty Years War','Kultura baroku i wojna trzydziestoletnia','Rok II: wojny religijne XVII w., barok w sztuce i polityce.'],
   ['The industrial revolution begins','Początki rewolucji przemysłowej','Anglia XVIII w.: maszyna, fabryka, węgiel — przełom gospodarczy.']
  ],
  'L3':[
   ['Vienna order and the Spring of Nations','Ład wiedeński i Wiosna Ludów','Podstawa liceum, część 3: do 1939 — rewolucja przemysłowa, romantyzm i Wiosna Ludów.'],
   ['Polish national uprisings','Powstania narodowe','Listopadowe, styczniowe, emigracja, praca organiczna i kultura pozytywizmu.'],
   ['World War One','I wojna światowa','Fronty, technologii wojny, sprawy polskie, rewolucje rosyjskie.'],
   ['Regained independence and the Second Republic','Odzyskanie niepodległości i II Rzeczpospolita','1918, walki o granice, konstytucje, Gdynia i COP, mniejszości narodowe.'],
   ['Totalitarianisms','Totalitaryzmy','Nazizm, stalinizm — porównanie systemów i losów ludności.'],
   ['Poland between the wars in international politics','II RP w polityce międzynarodowej','Balansowanie między Niemcami a ZSRR, 1939 — granica chronologiczna programu.'],
   ['Education and culture of the Second Republic','Oświata i kultura II Rzeczypospolitej','Dwudziestolecie międzywojenne: reforma jędrzejowiczowska, awangarda, radio.'],
   ['Workshop: newspaper source 1918–1939','Warsztat: źródło prasowe 1918–1939','Metoda: prasa jako źródło — analiza tytułu i kontekstu.'],
   ['Method: working with statistics and sources','Metoda: praca ze statystyką i źródłem','Analiza danych demograficznych i ekonomiki międzywojennej.']
  ],
  'L4':[
   ['World War Two: Polish effort and occupation','II wojna światowa: polski wysiłek i okupacja','Podstawa liceum, część 4: po 1939 — kampanie, państwo podziemne, Holokaust, wysiłek na frontach.'],
   ['Yalta–Potsdam and the postwar order','Jałta–Poczdam i powojenny ład','Konferencje, przesiedlenia, żelazna kurtyna, początek zimnej wojny.'],
   ['People\u2019s Poland: Stalinism and crises','Polska Ludowa: stalinizm i kryzysy','Przejęcie władzy, 1956, 1968, 1970, Gierkomania — socjalizm w praktyce.'],
   ['Solidarity, martial law and the Round Table','Solidarność, stan wojenny i okrągły stół','Sierpień 1980, stan wojenny, opozycja i Kościół, droga do 1989.'],
   ['The Third Republic','III Rzeczpospolita','Transformacja, integracja z NATO i UE, Polska współczesna.'],
   ['The world after 1991','Świat po 1991','Koniec zimnej wojny, konflikty i integracja europejska jako tło polskich losów.'],
   ['Polish emigration and diaspora after 1945','Emigracja i diaspora po 1945','Fale wyjazdów, Polonia, powroty — historia społeczna.'],
   ['Workshop: oral history and memory','Warsztat: historia mówiona i pamięć','Metoda: wywiad świadka i krytyka pamięci.'],
   ['Method: exam-grade source analysis','Metoda: analiza źródła na poziomie maturalnym','Praca na arkuszach CKE — interpretacja źródła i argumentacja historyczna.']
  ]
 },
 geography:{
  'VII':[
   ['Maps and geographic information','Mapa i informacja geograficzna','Podstawa SP geografia (kl. VII–VIII): mapa, plan, GIS, źródła wiedzy o świecie.'],
   ['Lithosphere and landforms','Litosfera i rzeźba terenu','Budowa Ziemi, procesy wewnętrzne i zewnętrzne, formy rzeźby.'],
   ['Hydrosphere','Hydrosfera','Oceany, rzeki, jeziora, cykl hydrologiczny, zasoby wodne.'],
   ['Atmosphere and climates of the world','Atmosfera i klimaty świata','Stacje pogodowe, strefy klimatyczne, zmiany klimatu.'],
   ['Natural zones and biodiversity','Strefy przyrodnicze i bioróżnorodność','Sawanna, tajga, step, wilgotny las równikowy — przyroda i jej ochrona.'],
   ['Population and urbanization of the world','Ludność i urbanizacja świata','Demografia, migracje, miasta — kontrasty globalne.'],
   ['Economy and globalization','Gospodarka i globalizacja','Surowce, rolnictwo, przemysł, usługi, handel międzynarodowy.'],
   ['Continents in contrast','Kontynenty w kontraście','Ameryka, Afryka, Azja, Australia — studia regionalne; typowy rozkład: świat w kl. VII, Polska w kl. VIII, rozkład zależy od szkoły.'],
   ['Polar regions and Antarctica','Regiony polarne i Antarktyda','Studia regionalne: zimne pustynie, badania polarne, klimat w skrajnych warunkach.']
  ],
  'VIII':[
   ['Location and natural environment of Poland','Położenie i środowisko przyrodnicze Polski','Podstawa SP kl. VIII: geografia Polski — położenie, granice, uwarunkowania przyrodnicze.'],
   ['Polish coasts, lowlands and mountains','Polskie wybrzeża, niziny i góry','Wybrzeże Bałtyku, Pojezierza, Niziny, Wyżyny, Karpaty i Sudety.'],
   ['Population and settlement','Ludność i osadnictwo','Demografia Polski, migracje, sieć miejska, Warszawa i miasta średnie.'],
   ['Economy: energy, industry, agriculture, services','Gospodarka: energetyka, przemysł, rolnictwo, usługi','Struktura gospodarki Polski i jej zmiany po 1989.'],
   ['Regions of Poland','Regiony Polski','Makroregiony — studium kontrastów regionalnych.'],
   ['Poland in the EU and the world','Polska w Unii Europejskiej i świecie','Integracja europejska, handel, sąsiedzi, polska diaspory.'],
   ['Protected areas and Natura 2000 in Poland','Obszary chronione i Natura 2000 w Polsce','Parki narodowe, krajobrazowe, sieć Natura 2000 — ochrona przyrody.'],
   ['Fieldwork in the neighbourhood','Praca terenowa w okolicy','Metoda: obserwacja terenowa, kartowanie, mini-projekt lokalny.'],
   ['Method: GUS data and thematic maps','Metoda: dane GUS i mapy tematyczne','Praca ze statystyką publiczną i mapą jako źródłem.']
  ],
  'L1':[
   ['Maps and sources of geographic information','Mapa i źródła informacji geograficznej','Podstawa liceum geografia, zakres podstawowy (zwykle klasy I–II): mapa, teledetekcja, GIS.'],
   ['Earth in the Solar System','Ziemia w Układzie Słonecznym','Astronomia w geografii (dział II podstawy): ruchy Ziemi, pory roku, strefy oświetlenia, zaćmienia.'],
   ['Lithosphere and landform processes','Litosfera i procesy rzeźbotwórcze','Płyty litosfery, wulkanizm, procesy zewnętrzne, góry i niziny świata.'],
   ['Atmosphere and climate','Atmosfera i klimat','Bilans energetyczny, cyrkulacja, klasyfikacja klimatów, zmiany klimatu.'],
   ['Hydrosphere','Hydrosfera','Ocean światowy, zlewnie, reżimy rzek, zasoby i konflikty o wodę.'],
   ['Pedosphere and biosphere','Pedosfera i biosfera','Gleby, formacje roślinne, zależności środowiskowe.'],
   ['Natural environment of Poland','Środowisko przyrodnicze Polski','Synteza przyrodnicza Polski na tle Europy; rozkład zakresu podstawowego zależy od szkoły.'],
   ['Soils and vegetation belts of Poland','Gleby i piętra roślinne Polski','Zonalność: gleby, piętra klimatyczno-roślinne, gospodarka i przyroda.'],
   ['Workshop: reading climate diagrams','Warsztat: czytanie diagramów klimatycznych','Metoda: diagram klimatyczny jako źródło danych.']
  ],
  'L2':[
   ['Population of the world and Poland','Ludność świata i Polski','Podstawa liceum, zakres podstawowy: demografia, przejście demograficzne, migracje, urbanizacja.'],
   ['Resources and energy','Surowce i energetyka','Geografia zasobów, energetyka konwencjonalna i odnawialna.'],
   ['Industry and services','Przemysł i usługi','Czynniki lokalizacji, regiony przemysłowe, globalne łańcuchy wartości.'],
   ['Agriculture and rural areas','Rolnictwo i obszary wiejskie','Typy rolnictwa, transformacja polskiej wsi, Wspólna Polityka Rolna.'],
   ['Transport and communication','Transport i komunikacja','Sieci transportowe, integration europejska infrastruktura.'],
   ['Globalization and regional contrasts','Globalizacja i kontrasty regionalne','Rdzeń i peryferie, kontrasty Północ–Południe, studia regionalne świata.'],
   ['Demographic policies: case studies','Polityki demograficzne: studia przypadków','Francja, Japonia, Polska — instrumenty i skutki polityki ludnościowej.'],
   ['Workshop: interpreting choropleth maps','Warsztat: interpretacja map kartogramowych','Metoda: kartogram i kartodiagram — poprawny odczyt danych.'],
   ['Poland in the European economy','Polska w gospodarstwie europejskim','Polska w UE — regiony, handel, fundusze; metoda: analiza danych.']
  ],
  'L3':[
   ['Extended range: deepened physical geography','Zakres rozszerzony: geografia fizyczna pogłębiona','Podstawa liceum, zakres rozszerzony (zwykle klasy III–IV, advisory): procesy rzeźbotwórcze w skali regionalnej.'],
   ['Advanced climatology','Klimatologia pogłębiona','Zmiany klimatu, ekstremalne zjawiska, dane i modele.'],
   ['Hydrology and oceanography','Hydrologia i oceanografia','Reżimy rzek, gospodarka wodna, Ocean światowy.'],
   ['Environment and society','Środowisko i społeczeństwo','Ryzyka naturalne, zrównoważony rozwój, konflikty o środowisko.'],
   ['Advanced economic geography','Geografia społeczno-ekonomiczna pogłębiona','Teorie lokalizacji, globalne przepływy, innowacje.'],
   ['Regional case studies','Studia regionalne','Kontrasty rozwoju: Ameryka Płn., Afryka, Azja — analiza porównawcza.'],
   ['Method: cartography and GIS project','Metoda: projekt kartograficzny i GIS','Praca projektowa na danych przestrzennych.'],
   ['Geology of Poland and its resources','Geologia Polski i jej zasoby','Struktury geologiczne, złoża węgla, soli, siarki — korzyści i koszty.'],
   ['Field method: mapping a micro-region','Metoda terenowa: kartowanie mikroregionu','Ćwiczenie: pomiary, sketch map, raport z terenu.']
  ],
  'L4':[
   ['Environmental problems of the modern world','Problemy środowiska współczesnego świata','Zakres rozszerzony: zmiany klimatu, degradacja, ochrona przyrody — analiza krytyczna.'],
   ['Contrasts in socio-economic development','Kontrasty w rozwoju społeczno-gospodarczym','Wskaźniki rozwoju, globalne nierówności, polityki rozwoju.'],
   ['Urbanization processes','Procesy urbanizacyjne','Miasta globalne, suburbanizacja, rewitalizacja — przykłady polskie i światowe.'],
   ['Integration and disintegration','Integracja i dezintegracja','UE, regionalizmy, konflikty terytorialne w ujęciu geograficznym.'],
   ['Political geography','Geografia polityczna','Granice, morza, zasoby — źródła napięć geopolitycznych.'],
   ['Geography of the Polish regions — synthesis','Geografia regionów Polski — synteza','Regionalny bilans rozwoju Polski na danych GUS i Eurostat.'],
   ['Method: matura-level data analysis','Metoda: analiza danych na poziomie maturalnym','Praca na arkuszach CKE geografia — złożone zadania z mapą i statystyką.'],
   ['Poland in global supply chains','Polska w globalnych łańcuchach dostaw','Automotive, AGD, logistyka — miejsce Polski w globalnej produkcji.'],
   ['Matura method: complex data tasks','Metoda maturalna: złożone zadania z danymi','Zadania łączone: mapa, tabela, tekst — pełna ścieżka rozwiązania.']
  ]
 }
};
