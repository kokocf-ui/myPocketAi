// Advisory vertical alignment for Dutch Chemistry study packs (school year 2026/27).
// SLO defines broad stage goals and upper-secondary exam frameworks, not one
// mandatory chapter sequence per year. The maps here are an original teaching
// route, not a statutory syllabus or a claim that every Dutch school uses it.

export const NETHERLANDS_CHEMISTRY_CURRICULUM_SOURCES = Object.freeze({
  generalGoals: 'https://www.slo.nl/kerndoelen/',
  primaryGoals: 'https://www.slo.nl/publish/pages/23186/kerndoelen-primair-onderwijs-slo-juli-2026.pdf',
  lowerSecondaryGoals: 'https://www.slo.nl/publish/pages/23189/kerndoelen-voortgezet-onderwijs-slo-2026-derde-druk.pdf',
  upperVmboGoals: 'https://www.slo.nl/sectoren/vmbo/scheikunde-vmbo/bovenbouw/',
  upperHavoVwoGoals: 'https://www.slo.nl/sectoren/havo-vwo/scheikunde-havo-vwo/bovenbouw/onderwijsdoelen/',
  upperProgrammeUpdate: 'https://www.slo.nl/thema/meer/actualisatie-kerndoelen-examenprogramma/actualisatie-examenprogramma/examenprogramma-natuurwetenschappelijke/',
  publisherPathway: 'https://www.noordhoff.nl/voortgezet-onderwijs/science'
});

const freezeRows = rows => Object.freeze(Object.fromEntries(
  Object.entries(rows).map(([key,value]) => [key,Object.freeze(value)])
));

export function netherlandsChemistryStageSources(stage='') {
  const normalized = stage === 'beginner' ? 'primary' :
    stage === 'medium' || stage === 'intermediate' ? 'upper' : String(stage || '');
  const sources = normalized === 'primary'
    ? [NETHERLANDS_CHEMISTRY_CURRICULUM_SOURCES.primaryGoals,
       NETHERLANDS_CHEMISTRY_CURRICULUM_SOURCES.generalGoals]
    : normalized === 'lower'
      ? [NETHERLANDS_CHEMISTRY_CURRICULUM_SOURCES.lowerSecondaryGoals,
         NETHERLANDS_CHEMISTRY_CURRICULUM_SOURCES.generalGoals]
      : normalized === 'upper'
        ? [NETHERLANDS_CHEMISTRY_CURRICULUM_SOURCES.upperProgrammeUpdate,
           NETHERLANDS_CHEMISTRY_CURRICULUM_SOURCES.upperVmboGoals,
           NETHERLANDS_CHEMISTRY_CURRICULUM_SOURCES.upperHavoVwoGoals]
        : [NETHERLANDS_CHEMISTRY_CURRICULUM_SOURCES.generalGoals];
  return Object.freeze(sources);
}

// These broad strands use the SLO 2026 concept exam-programme vocabulary as a
// crosswalk for upper-secondary lessons. They do not allocate official domains
// to primary/lower years, nor claim that the concepts are taught in this order.
export const NETHERLANDS_CHEMISTRY_STRANDS = Object.freeze({
  matter: Object.freeze({
    label: 'Materie, stofeigenschappen en deeltjesmodellen',
    proposedUpperDomain: 'B1 · Materie'
  }),
  reactions: Object.freeze({
    label: 'Reacties en chemische processen',
    proposedUpperDomain: 'B2 · Reacties en processen'
  }),
  energy: Object.freeze({
    label: 'Energie, reactiesnelheid en evenwicht',
    proposedUpperDomain: 'B3 · Energie, reactiesnelheid en evenwicht'
  }),
  separation: Object.freeze({
    label: 'Mengsels scheiden en stoffen analyseren',
    proposedUpperDomain: 'B4/B5 · Scheidingsmethoden en analyse'
  })
});

export const NETHERLANDS_CHEMISTRY_TOPIC_STRANDS = Object.freeze({
  fundamentals: Object.freeze(['matter']),
  atomic: Object.freeze(['matter']),
  periodic: Object.freeze(['matter']),
  bonding: Object.freeze(['matter']),
  reactions: Object.freeze(['reactions']),
  inorganic: Object.freeze(['reactions']),
  solutions: Object.freeze(['separation']),
  acids: Object.freeze(['reactions']),
  organic: Object.freeze(['matter','reactions']),
  physical: Object.freeze(['energy','reactions']),
  electrochem: Object.freeze(['reactions','energy']),
  analytical: Object.freeze(['separation'])
});

const PRIMARY_SCOPE = 'Basisonderwijs: scheikundige onderwerpen horen hier bij het geïntegreerde leergebied Mens en Natuur / Natuur & Techniek; dit is geen apart landelijk vak scheikunde.';
const LOWER_SCOPE = 'Onderbouw VO: kerndoelen beschrijven doelen voor de hele fase, niet één verplichte inhoudsvolgorde per leerjaar. VMBO heeft doorgaans twee onderbouwjaren en HAVO/VWO drie; de schoolroute bepaalt waar deze advieslessen passen.';
const UPPER_SCOPE = 'Bovenbouw: dit is een gedeeld, oriënterend pack en geen volledig examenprogramma. De gekozen leerweg, het profiel, de actuele syllabus en de schoolmethode bepalen welke onderdelen en diepgang passen.';
const UPPER_REFORM_NOTE = 'SLO beproeft de vernieuwde conceptexamenprogramma’s scheikunde in 2026–2027; oplevering is voorzien in 2027 en invoering in september 2029. Gebruik voor examenvoorbereiding de geldende syllabus van de leerling.';

const year = (phase,focus,prior,next,topicGoals,extra={}) => Object.freeze({
  phase,focus,prior,next,topicGoals:Object.freeze(topicGoals),...extra
});

// A connected progression from concrete observation to model-based,
// quantitative and contextual applications. `topicGoals` are the intended
// contribution of each pack topic at that point in the route.
export const NETHERLANDS_CHEMISTRY_YEAR_GUIDANCE = Object.freeze({
  G1: year('waarnemen',
    'Materialen veilig bekijken, benoemen en op één zichtbare eigenschap sorteren.',
    'Startpunt: dagelijkse ervaringen met voorwerpen; geen formele scheikundige voorkennis.',
    'Groep 2: materialen vergelijken en eenvoudige mengsels herkennen.',
    {fundamentals:'Benoem een materiaal en beschrijf één eigenschap, zoals hard, buigzaam of doorzichtig.'},
    {scope:PRIMARY_SCOPE,alignmentStatus:'integrated-primary-theme-not-a-separate-chemistry-syllabus'}),
  G2: year('vergelijken',
    'Vergelijk zichtbare materiaaleigenschappen en onderzoek hoe je onderdelen van een eenvoudig mengsel uit elkaar houdt.',
    'Groep 1: materialen benoemen en voorwerpen op eigenschappen sorteren.',
    'Groep 3: beschrijf wat er verandert en wat hetzelfde blijft bij een materiaalverandering.',
    {solutions:'Herken een eenvoudig mengsel en kies sorteren of zeven wanneer de delen zichtbaar verschillen.'},
    {scope:PRIMARY_SCOPE,alignmentStatus:'integrated-primary-theme-not-a-separate-chemistry-syllabus'}),
  G3: year('beschrijven',
    'Gebruik waarnemingen om materialen te vergelijken en veranderingen nauwkeurig te beschrijven.',
    'Groep 2: voorwerpen vergelijken en zichtbare mengsels uit elkaar houden.',
    'Groep 4: kies een scheidingsmethode op grond van een eigenschap en vergelijk verschillende veranderingen.',
    {fundamentals:'Onderscheid een voorwerp, het materiaal waarvan het is gemaakt en een waarneembare eigenschap.',
     reactions:'Beschrijf voor en na een veilige verandering; noem niet elke verandering automatisch een chemische reactie.'},
    {scope:PRIMARY_SCOPE,alignmentStatus:'integrated-primary-theme-not-a-separate-chemistry-syllabus'}),
  G4: year('sorteren-en-scheiden',
    'Kies bij een eenvoudig mengsel een veilige manier van scheiden en leg uit waarop die keuze berust.',
    'Groep 3: vergelijk materialen en beschrijf waarneembare veranderingen.',
    'Groep 5: gebruik een eenvoudig deeltjesmodel om eigenschappen te verklaren.',
    {solutions:'Koppel zeven of filteren aan zichtbare verschillen; verwarmen of indampen is alleen een docentdemonstratie.',
     reactions:'Vergelijk een omkeerbare verandering met een voorbeeld waarbij nieuwe stofvorming wordt vermoed; gebruik veilige waarnemingen of afbeeldingen.'},
    {scope:PRIMARY_SCOPE,alignmentStatus:'integrated-primary-theme-not-a-separate-chemistry-syllabus'}),
  G5: year('modellen-verkennen',
    'Ontdek dat een deeltjesmodel een hulpmiddel is om eigenschappen van stoffen te verklaren, niet een foto van de werkelijkheid.',
    'Groep 4: waarnemingen en scheidingskeuzes op basis van eigenschappen.',
    'Groep 6: gebruik modellen om moleculen en veranderingen met aantallen deeltjes te beschrijven.',
    {atomic:'Gebruik een eenvoudig model voor deeltjes die te klein zijn om rechtstreeks te zien; reken nog niet met isotopen.',
     periodic:'Zoek enkele elementsymbolen op als namen in een tabel; leer geen periodieke trends of atoomnummers uit het hoofd.'},
    {scope:PRIMARY_SCOPE,alignmentStatus:'integrated-primary-theme-not-a-separate-chemistry-syllabus'}),
  G6: year('modellen-gebruiken',
    'Gebruik eenvoudige deeltjesmodellen om stoffen en veranderingen te bespreken; controleer of het model bij de vraag past.',
    'Groep 5: deeltjesmodellen als vereenvoudigde verklaring van eigenschappen.',
    'Groep 7: pas het model toe bij veilige voorbeelden van indicatoren en zuur-basiseigenschappen.',
    {bonding:'Bouw een eenvoudig model van atomen in een molecuul en lees een eenvoudige formule als aantallen, zonder elektronenbindingen te hoeven verklaren.',
     reactions:'Controleer in een fichesmodel dat het aantal deeltjes van elke soort voor en na een modelverandering gelijk blijft.'},
    {scope:PRIMARY_SCOPE,alignmentStatus:'integrated-primary-theme-not-a-separate-chemistry-syllabus'}),
  G7: year('veilig-toepassen',
    'Gebruik een veilige indicatorwaarneming om oplossingen kwalitatief te vergelijken en leg uit wat een model wel en niet zegt.',
    'Groep 6: deeltjesmodellen gebruiken en aantallen in een eenvoudig model vergelijken.',
    'Groep 8: verbind mengsels, scheiden en koolstofhoudende materialen in alledaagse contexten.',
    {inorganic:'Verken stofgroepen en zuur-basiseigenschappen met docentgekozen materialen; nooit proeven of onbekende stoffen mengen.',
     acids:'Lees een indicator of pH-schaal kwalitatief; logaritmische berekeningen en concentratieberekeningen horen hier niet bij.'},
    {scope:PRIMARY_SCOPE,alignmentStatus:'integrated-primary-theme-not-a-separate-chemistry-syllabus'}),
  G8: year('verbinden-en-vooruitkijken',
    'Verbind materiaaleigenschappen, mengsels en koolstofhoudende materialen; bereid de overstap naar formelere notatie voor.',
    'Groep 7: veilige indicatorwaarnemingen en kwalitatieve zuur-basistaal.',
    'VO leerjaar 1: herhaal het deeltjesmodel en maak kennis met stofnamen, symbolen en formules.',
    {solutions:'Kies een scheidingsmethode op grond van zichtbare deeltjes, oplosbaarheid of kookpunt; risicovolle handelingen blijven docentwerk.',
     organic:'Herken koolstofhoudende materialen in de leefwereld; gebruik nog geen structuurformules of homologe reeksen.'},
    {scope:PRIMARY_SCOPE,alignmentStatus:'integrated-primary-theme-not-a-separate-chemistry-syllabus'}),
  V1: year('begrippen-en-notatie',
    'Herhaal deeltjesmodellen en onderscheid stoffen en mengsels; leg een basis voor chemische symbolen en formules.',
    'Groep 8: kwalitatieve modellen, eigenschappen en eenvoudige scheidingskeuzes.',
    'VO leerjaar 2: gebruik de periodieke tabel, bindingen en eenvoudige reactiemodellen.',
    {fundamentals:'Onderscheid zuivere stoffen en mengsels met waarneembare eigenschappen; gebruik rekenen alleen waar dit bij de les past.',
     atomic:'Koppel een element aan atomen met hetzelfde protonental; isotopen en gemiddelde atoommassa zijn verdiepingsstof, geen instapvereiste.'},
    {scope:LOWER_SCOPE,alignmentStatus:'slo-stage-goals-not-year-sequenced'}),
  V2: year('symboliseren-en-verklaren',
    'Gebruik de periodieke tabel en deeltjesmodellen om bindingen en eenvoudige chemische veranderingen te beschrijven.',
    'VO leerjaar 1: stofeigenschappen, deeltjes en eenvoudige notatie.',
    'VO leerjaar 3: pas reactiemodellen, oplossingen en scheidingsmethoden in context toe.',
    {periodic:'Gebruik atoomnummer en groepsindeling om elementen op te zoeken; trends zijn een eerste model, geen volledige theorie.',
     bonding:'Verbind een eenvoudig bindingsmodel met eigenschappen van stoffen; verdiepingen zoals ruimtelijke modellen zijn niveauafhankelijk.',
     reactions:'Schrijf een eenvoudige reactievergelijking en controleer of het aantal atomen links en rechts klopt.'},
    {scope:LOWER_SCOPE,alignmentStatus:'slo-stage-goals-not-year-sequenced'}),
  V3: year('toepassen-en-onderzoeken',
    'Pas modellen, scheidingsmethoden, zuur-basistaal en gegevens in een veilige context toe.',
    'VO leerjaar 2: elementen, bindingen en eenvoudige reactievergelijkingen.',
    'Bovenbouw: vervolg is leerweg- en profielafhankelijk; VMBO, HAVO en VWO hebben geen gezamenlijke jaarvolgorde.',
    {inorganic:'Gebruik een eenvoudig stofklassenmodel om veelvoorkomende anorganische stoffen en reacties te beschrijven.',
     solutions:'Kies een scheidingsmethode en beschrijf concentratie in een passende, niveaugebonden context.',
     acids:'Interpreteer een pH-schaal en een veilige indicatorproef; gebruik logaritmische pH-berekeningen alleen als de gekozen route die vraagt.'},
    {scope:LOWER_SCOPE,alignmentStatus:'slo-stage-goals-not-year-sequenced'}),
  V4: year('bovenbouwbrug',
    'Consolideer stofeigenschappen, atoommodellen, de periodieke tabel en bindingen voordat de gekozen examenroute verder verdiept.',
    'Onderbouw VO: kwalitatieve modellen, reactievergelijkingen, mengsels en veilig onderzoek; de exacte inhoud is schoolafhankelijk.',
    'VMBO4 rondt een andere route af dan HAVO/VWO: gebruik voor een vervolg alleen het vakkenpakket en de geldende syllabus.',
    {fundamentals:'Herhaal stofeigenschappen en hoeveelheden; gebruik molberekeningen als verdieping wanneer de gekozen syllabus ze vereist.',
     atomic:'Verbind atoomnummer, isotopen en notatie; laat isotopenberekeningen afhangen van leerweg en syllabus.',
     periodic:'Gebruik de periodieke tabel en bespreek trends met diepgang passend bij de gekozen route.',
     bonding:'Verbind binding en stofeigenschappen; ruimtelijke modellen zijn een verdiepingskeuze, geen gedeeld verplicht onderdeel van dit pack.'},
    {scope:UPPER_SCOPE,alignmentStatus:'track-dependent-concept-domain-crosswalk-not-year-verified',
     trackNote:'V4 is in deze app een gedeeld label voor VMBO 4, HAVO 4 en VWO 4. Deze pakketten vervangen geen leerweg- of profielspecifieke syllabus.'}),
  V5: year('verdiepen-en-toepassen',
    'Verbind reactievergelijkingen, stofklassen, oplossingen en zuur-basemodellen met gekozen contexten en berekeningen.',
    'HAVO/VWO leerjaar 4: concepten, notatie en modellen uit de bovenbouwbrug; VMBO kent geen V5.',
    'HAVO5 sluit de route af; VWO6 bouwt verder binnen een eigen examenprogramma en syllabus.',
    {reactions:'Pas reactievergelijkingen en hoeveelheidsrelaties toe op contexten; diepgang en rekenvorm volgen de gekozen syllabus.',
     inorganic:'Verbind stofklassen met reactietypen en toepassingscontexten; behandel alleen onderdelen uit de gekozen leerweg.',
     solutions:'Koppel scheidingsmethoden aan stofeigenschappen en analyse; kwantitatieve concentratie is routeafhankelijk.',
     acids:'Gebruik zuur-basemodellen, indicatoren en neutralisatie; formele pH-berekeningen volgen de gekozen syllabus.'},
    {scope:UPPER_SCOPE,alignmentStatus:'track-dependent-concept-domain-crosswalk-not-year-verified',
     trackNote:'V5 dekt in de jaarstructuur HAVO 5 en VWO 5, niet VMBO. De routes eindigen op verschillende momenten en zijn niet onderling uitwisselbaar.'}),
  V6: year('integreren-en-voorbereiden',
    'Integreer organische chemie, energie en reactiesnelheid, elektrochemie en analyse volgens de gekozen VWO-examenroute.',
    'VWO leerjaar 5: concepten en toepassingen uit het gekozen programma; HAVO eindigt na leerjaar 5.',
    'Na VWO 6: vervolgopleiding of een ander vervolgtraject; er is geen automatisch voorgeschreven universitaire chemieroute.',
    {organic:'Verbind structuur, stofeigenschappen en reacties van koolstofverbindingen op VWO-diepgang.',
     physical:'Analyseer energie en reactiesnelheid; chemisch evenwicht hoort alleen bij het actuele programmaonderdeel.',
     electrochem:'Verbind redoxmodellen met elektrochemische toepassingen en controleer de richting van elektronenoverdracht.',
     analytical:'Kies een analysemethode, verwerk gegevens en benoem onzekerheden en beperkingen.'},
    {scope:UPPER_SCOPE,alignmentStatus:'track-dependent-concept-domain-crosswalk-not-year-verified',
     trackNote:'V6 is in de jaarstructuur VWO 6. De precieze examenstof en volgorde volgen de geldende syllabus en schoolmethode.'})
});

const lesson = (title,idea,worked,practice,answer,activity) => Object.freeze({
  title,idea,formula:'',worked,practice,answer,activity
});

// Primary examples keep chemistry integrated, concrete and safe. They replace
// the upper-secondary formula-heavy base cards that were previously reused in
// every Dutch year.
export const NETHERLANDS_CHEMISTRY_PRIMARY_LESSONS = Object.freeze({
  G1: freezeRows({
    fundamentals:lesson('Materialen en eigenschappen',
      'Voorwerpen zijn van materialen gemaakt. Je kunt materialen veilig vergelijken door te kijken en te voelen aan schone, bekende voorwerpen. Proef nooit van een materiaal.',
      'Een schone houten blok is meestal hard en ondoorzichtig; een helder plastic vel kan buigzaam en doorzichtig zijn.',
      'Noem één eigenschap van een schoon voorwerp in de klas.',
      'Bijvoorbeeld: een liniaal is recht en hard.',
      'Sorteer veilige voorwerpen op één zichtbare eigenschap en vertel welke regel je gebruikte.')
  }),
  G2: freezeRows({
    solutions:lesson('Mengsels herkennen en scheiden',
      'Een mengsel bestaat uit verschillende materialen bij elkaar. Als je de onderdelen nog kunt zien, kun je vaak sorteren of zeven.',
      'Je kunt grote en kleine schone steentjes met een zeef scheiden omdat hun grootte verschilt.',
      'Welke eigenschap helpt je om grote en kleine steentjes uit elkaar te halen?',
      'De grootte van de steentjes.',
      'Gebruik alleen schone voorwerpen zoals blokjes of fiches om te mengen en te sorteren; gebruik geen onbekende stoffen.')
  }),
  G3: freezeRows({
    fundamentals:lesson('Voorwerp, materiaal en eigenschap',
      'Een voorwerp is niet hetzelfde als het materiaal. Meerdere voorwerpen kunnen van hetzelfde materiaal zijn, en een materiaal heeft eigenschappen die je kunt vergelijken.',
      'Een drinkbeker en een bewaardoos kunnen allebei van plastic zijn, maar een beker kan steviger zijn dan een dunne doos.',
      'Noem twee voorwerpen van hetzelfde materiaal en één eigenschap die je kunt vergelijken.',
      'Bijvoorbeeld: een plastic beker en een plastic doos; vergelijk hoe stevig ze zijn.',
      'Vergelijk twee schone voorwerpen zonder ze te breken of te proeven; noteer materiaal en eigenschap apart.'),
    reactions:lesson('Veranderingen beschrijven',
      'Beschrijf eerst wat je ziet. Sommige veranderingen veranderen alleen vorm of toestand; bij een chemische reactie kunnen nieuwe stoffen ontstaan. Kleurverandering alleen bewijst dat niet.',
      'Een ijsblokje dat smelt blijft water. Een foto van roest laat een andere verandering zien, maar je voert die niet zelf uit.',
      'Wat verandert er wanneer ijs smelt, en wat blijft hetzelfde?',
      'Het ijs verandert van vaste vorm in vloeibaar water; het materiaal blijft water.',
      'Vergelijk afbeeldingen van smeltend ijs en roestvorming. Noteer alleen wat zichtbaar is; meng of verhit geen stoffen.')
  }),
  G4: freezeRows({
    solutions:lesson('Scheiden op basis van eigenschappen',
      'Een mengsel kun je scheiden door een verschil tussen de onderdelen te gebruiken, zoals grootte. De gekozen methode moet passen bij het mengsel.',
      'Een zeef houdt grote stukjes tegen en laat kleinere stukjes door.',
      'Welke methode past bij een mengsel van grote en kleine schone steentjes?',
      'Zeven, omdat de deeltjes verschillend groot zijn.',
      'Vergelijk sorteren en zeven met veilige materialen. Verwarmen of indampen doet alleen een docent.'),
    reactions:lesson('Omkeerbare en blijvende veranderingen',
      'Een verandering kan omkeerbaar zijn, zoals een vorm die je terug kunt buigen. Bij sommige veranderingen ontstaat een nieuwe stof; daarvoor gebruik je veilige waarnemingen of afbeeldingen.',
      'Een opgevouwen vel papier kan weer worden opengevouwen. Roest op een foto is een voorbeeld van een verandering waarbij een nieuwe stof ontstaat.',
      'Welke verandering kun je direct weer ongedaan maken: papier vouwen of roestvorming?',
      'Papier vouwen kun je ongedaan maken; roestvorming niet eenvoudig.',
      'Vergelijk foto’s of modellen; gebruik geen vuur, hitte of onbekende chemicaliën.')
  }),
  G5: freezeRows({
    atomic:lesson('Kleine deeltjes als model',
      'Stoffen bestaan uit deeltjes die te klein zijn om met het blote oog te zien. Een model helpt om over die deeltjes na te denken, maar het is geen foto van de echte stof.',
      'Een bak met kralen kan laten zien dat deeltjes in een model dicht bij elkaar kunnen zitten of meer ruimte kunnen innemen.',
      'Waarom gebruiken we kralen als model en niet als bewijs dat echte deeltjes even groot zijn?',
      'Kralen zijn zichtbaar en veel groter; ze laten alleen een idee zien.',
      'Teken twee eenvoudige deeltjesmodellen en schrijf erbij wat het model wel en niet kan laten zien.'),
    periodic:lesson('Elementnamen en symbolen opzoeken',
      'Een element is een soort bouwsteen van stoffen. In een periodieke tabel heeft elk element een naam en een symbool. Gebruik de tabel als naslagbron.',
      'In een tabel kun je de symbolen H voor waterstof en O voor zuurstof opzoeken.',
      'Zoek het symbool voor zuurstof op in een periodieke tabel.',
      'O.',
      'Zoek drie elementsymbolen met een betrouwbare periodieke tabel; onthoud dat een symbool een afkorting is, geen volledige beschrijving van een stof.')
  }),
  G6: freezeRows({
    bonding:lesson('Atomen samen in een molecuul',
      'Een molecuul bestaat uit atomen die bij elkaar horen. Een eenvoudig model kan laten zien hoeveel atomen van elke soort erin zitten; het laat niet alle details van bindingen zien.',
      'Een model van water kan twee waterstofdeeltjes en één zuurstofdeeltje bevatten.',
      'Hoeveel waterstofdeeltjes en zuurstofdeeltjes laat een eenvoudig watermodel zien?',
      'Twee waterstofdeeltjes en één zuurstofdeeltje.',
      'Bouw met schone fiches een model en tel de onderdelen. Gebruik de fiches niet als echte atomen.'),
    reactions:lesson('Atomen tellen in een veranderingsmodel',
      'In een model van een chemische reactie worden de deeltjes anders gerangschikt. Het aantal deeltjes van elke soort blijft gelijk; tel daarom vóór en na de verandering.',
      'Als een model voor de verandering drie rode fiches heeft, moet het model erna ook drie rode fiches hebben.',
      'Je ziet vóór een modelverandering vier blauwe fiches. Hoeveel blauwe fiches moeten erna terugkomen?',
      'Vier blauwe fiches.',
      'Gebruik alleen gekleurde fiches op papier en controleer de aantallen; voer geen reactie uit.')
  }),
  G7: freezeRows({
    inorganic:lesson('Stoffen veilig vergelijken',
      'Sommige stoffen worden in de scheikunde ingedeeld in groepen. Gebruik waarnemingen en een door de docent gekozen indicator; smaak is nooit een veilige test.',
      'Een indicator kan bij twee veilige, bekende oplossingen een verschillende kleur krijgen.',
      'Waarom mag je niet proeven om te bepalen wat voor stof iets is?',
      'Een stof kan schadelijk zijn; smaak is geen veilige of betrouwbare meetmethode.',
      'Bespreek een indicatorproef alleen met door de docent gekozen materialen en beschermingsregels.'),
    acids:lesson('Indicatoren en zuur-basiseigenschappen',
      'Een indicator verandert van kleur afhankelijk van de oplossing. Zo kun je oplossingen op een veilige manier kwalitatief vergelijken; de kleur is geen berekening van een exacte concentratie.',
      'Een kleurkaart helpt om een indicatoruitslag te beschrijven zonder een vloeistof te proeven.',
      'Wat doe je als een indicator van kleur verandert?',
      'Noteer de kleur en vergelijk die met de kaart; trek alleen de conclusie die de proef ondersteunt.',
      'Gebruik uitsluitend een veilige indicatorproef onder toezicht en meng nooit onbekende vloeistoffen.')
  }),
  G8: freezeRows({
    solutions:lesson('Een passende scheidingsmethode kiezen',
      'Mengsels kun je scheiden op basis van verschillen tussen de stoffen, bijvoorbeeld deeltjesgrootte of oplosbaarheid. Kies de methode die bij de waarneming past.',
      'Filteren kan vaste deeltjes uit een vloeistof tegenhouden; indampen wordt alleen als docentdemonstratie besproken.',
      'Welke methode kan vaste, zichtbare deeltjes uit water tegenhouden?',
      'Filteren, als de deeltjes groter zijn dan de openingen van het filter.',
      'Kies met veilige voorbeelden tussen sorteren, zeven en filteren. Verwarmen doet alleen de docent.'),
    organic:lesson('Koolstofhoudende materialen om ons heen',
      'Veel alledaagse materialen en voedingsstoffen bevatten koolstof. Je kunt materialen vergelijken op gebruik en eigenschappen zonder chemische formules te leren.',
      'Papier en veel soorten plastic bevatten koolstof, maar ze hebben niet dezelfde eigenschappen of hetzelfde gebruik.',
      'Noem één koolstofhoudend materiaal en beschrijf waarvoor het wordt gebruikt.',
      'Bijvoorbeeld: papier, dat wordt gebruikt om op te schrijven.',
      'Lees onder begeleiding een materiaalbeschrijving en vergelijk gebruik en eigenschappen; verbrand geen materialen.')
  })
});

export const NETHERLANDS_CHEMISTRY_LOWER_LESSONS = Object.freeze({
  V1: freezeRows({
    fundamentals:lesson('Stoffen en stofeigenschappen',
      'Een zuivere stof heeft een vaste samenstelling; een mengsel bevat meer dan één stof. Gebruik waarneembare eigenschappen en eenvoudige modellen om ze te onderscheiden.',
      'Lucht is een mengsel van gassen; zuiver water is één stof. Een alledaags monster kan extra opgeloste stoffen bevatten.',
      'Is lucht een zuivere stof of een mengsel? Leg kort uit.',
      'Een mengsel, omdat lucht uit verschillende gassen bestaat.',
      'Vergelijk veilige voorbeelden of etiketten; proef en meng geen onbekende materialen.'),
    atomic:lesson('Atomen en elementen',
      'Een atoommodel beschrijft een kern met protonen en neutronen en elektronen eromheen. Het protonental bepaalt welk element het is. Isotopen kun je later als verdieping toevoegen.',
      'Een atoom met atoomnummer 8 heeft 8 protonen; het atoomnummer is de herkenningssleutel van het element.',
      'Hoeveel protonen heeft een element met atoomnummer 6?',
      '6 protonen.',
      'Zoek elementen op in een betrouwbare periodieke tabel en benoem dat een model vereenvoudigd is.')
  }),
  V2: freezeRows({
    periodic:lesson('De periodieke tabel ordenen en gebruiken',
      'De periodieke tabel ordent elementen op atoomnummer. De plaats helpt om elementen terug te vinden en eerste overeenkomsten te onderzoeken; een patroon is geen regel zonder uitzonderingen.',
      'Natrium staat bij atoomnummer 11. Gebruik de tabel om symbool en plaats op te zoeken, niet om eigenschappen alleen uit het symbool af te leiden.',
      'Welk gegeven gebruik je om de volgorde van elementen in de periodieke tabel te begrijpen?',
      'Het atoomnummer, dat gelijk is aan het aantal protonen.',
      'Vergelijk enkele elementen met de tabel en noteer één overeenkomst én één verschil.'),
    bonding:lesson('Eenvoudige modellen van bindingen',
      'Atomen kunnen in stoffen op verschillende manieren bij elkaar blijven. Een model van moleculen of ionen helpt om de samenstelling te beschrijven, maar is een vereenvoudiging.',
      'In een model van water horen twee waterstofatomen en één zuurstofatoom bij elkaar; een zout kan als een herhaald patroon van ionen worden voorgesteld.',
      'Wat vertelt de formule H₂O over het aantal atomen in één watermolecuul?',
      'Twee waterstofatomen en één zuurstofatoom.',
      'Gebruik een bolletjesmodel of tekening en schrijf erbij welke details het model niet laat zien.'),
    reactions:lesson('Reacties beschrijven met deeltjesmodellen',
      'Bij een chemische reactie worden beginstoffen omgezet in reactieproducten. Atomen verdwijnen niet, maar worden anders gerangschikt. Een model helpt de aantallen te controleren.',
      'Een reactiemodel moet evenveel atomen van elke soort vóór als na de pijl bevatten.',
      'Waarom moet je vóór en na een reactiemodel de atomen tellen?',
      'Om te controleren dat elk atoom behouden blijft en de vergelijking klopt.',
      'Gebruik gekleurde fiches op papier; voer geen reactie uit en gebruik geen onbekende stoffen.')
  }),
  V3: freezeRows({
    inorganic:lesson('Stofgroepen en reacties in context',
      'Een stofgroep helpt stoffen met bepaalde eigenschappen of reacties te vergelijken. Gebruik een betrouwbare tabel of docentmateriaal en onderscheid een waarneming van een verklaring.',
      'Een zuur-basemodel kan helpen om te beschrijven waarom een indicator van kleur verandert; de kleur alleen geeft niet alle samenstelling van een oplossing.',
      'Noem één veilige waarneming waarmee je twee bekende oplossingen kunt vergelijken.',
      'Bijvoorbeeld de kleur van een toegestane indicator, gebruikt volgens de aanwijzingen van de docent.',
      'Werk uitsluitend met docentgekozen verdunde oplossingen en benoem wat een proef wel en niet aantoont.'),
    solutions:lesson('Mengsels, oplossingen en scheiden',
      'Kies een scheidingsmethode op basis van een verschil in deeltjesgrootte, oplosbaarheid, kookpunt of aantrekking. Noteer wat je waarneemt en welke conclusie daaruit volgt.',
      'Bij filtreren blijft een niet-opgeloste vaste stof achter in het filter; de opgeloste stof gaat met de vloeistof mee.',
      'Welke methode gebruik je om een niet-opgeloste vaste stof uit een vloeistof te halen?',
      'Filtreren, als de deeltjes door het filter worden tegengehouden.',
      'Teken een veilige scheidingsopstelling en benoem wat in het residu en het filtraat zit.'),
    acids:lesson('Zuren, basen en de pH-schaal',
      'De pH-schaal en indicatoren helpen om oplossingen kwalitatief als zuur, ongeveer neutraal of basisch te vergelijken. Een lagere pH betekent zuurder. De logaritmische berekening is een verdiepingsstap, geen vereiste voor iedere onderbouwroute.',
      'Een oplossing met pH 3 is zuurder dan een oplossing met pH 6.',
      'Welke oplossing is zuurder: pH 4 of pH 8?',
      'pH 4, omdat de pH lager is.',
      'Gebruik alleen verdunde, door de docent gekozen oplossingen, indicatoren en beschermingsmiddelen; proef of meng nooit onbekende stoffen.')
  })
});

export const NETHERLANDS_CHEMISTRY_UPPER_BRIDGE_LESSONS = Object.freeze({
  V4: freezeRows({
    fundamentals:lesson('Stoffen en hoeveelheden in context',
      'Herhaal het verschil tussen zuivere stoffen en mengsels en verbind stofeigenschappen met metingen. Hoeveelheid-stofberekeningen zijn een vervolgstap die per leerweg en syllabus kan verschillen.',
      'Een monster met massa 60 g en volume 20 cm³ heeft dichtheid 3 g/cm³. Noteer steeds de gebruikte eenheden.',
      'Een materiaal heeft massa 45 g en volume 15 cm³. Bereken de dichtheid.',
      '45 / 15 = 3 g/cm³.',
      'Scheid eenheid, meetwaarde en berekening. Voeg molberekeningen alleen toe wanneer de gekozen syllabus dat vraagt.'),
    atomic:lesson('Atoommodellen en isotopen',
      'Het atoomnummer geeft het aantal protonen; isotopen van één element hebben hetzelfde protonental en een verschillend aantal neutronen. Relatieve isotopenmassa is een verdere rekenstap.',
      'Koolstof-12 en koolstof-14 hebben allebei 6 protonen, maar een verschillend aantal neutronen.',
      'Welk gegeven blijft gelijk bij twee isotopen van hetzelfde element?',
      'Het aantal protonen, dus het atoomnummer.',
      'Gebruik een periodieke tabel; bereken gemiddelde isotopenmassa alleen als dit bij de leerweg en syllabus hoort.'),
    periodic:lesson('Periodieke tabel en stofeigenschappen',
      'De periodieke tabel ordent elementen en helpt eigenschappen te vergelijken. Groepsverbanden en trends zijn modellen; gebruik de diepgang die bij de gekozen route past.',
      'Elementen in dezelfde groep kunnen vergelijkbare reacties vertonen; dit is een patroon om te onderzoeken, geen garantie voor elke eigenschap.',
      'Wat kan een periodieke tabel je helpen vergelijken?',
      'De plaats en mogelijke overeenkomsten tussen elementen; de conclusie moet passen bij de gevraagde eigenschap.',
      'Vergelijk twee elementen met een betrouwbare tabel en onderbouw één patroon; maak uitgebreide trendverklaringen alleen als de syllabus ze vraagt.'),
    bonding:lesson('Binding en stofeigenschappen',
      'Een bindingsmodel helpt om eigenschappen van stoffen te verklaren. De precieze modellen en ruimtelijke geometrie verschillen per leerweg en diepgang.',
      'Vergelijk een moleculaire stof met een ionrooster als model; verbind de structuur aan meetbare eigenschappen zonder het model als de werkelijkheid zelf te behandelen.',
      'Welke eigenschap kun je gebruiken om twee stoffen te vergelijken?',
      'Bijvoorbeeld smeltpunt, oplosbaarheid of elektrische geleiding, met vermelding van de omstandigheden.',
      'Leg uit welk model je gebruikt, welke waarneming het verklaart en waar het model tekortschiet.')
  }),
  V5: freezeRows({
    reactions:lesson('Reactievergelijkingen en hoeveelheidsrelaties',
      'Een kloppende reactievergelijking laat zien welke deeltjes reageren en welke producten ontstaan. Hoeveelheidsberekeningen bouwen daarop voort; kies alleen de rekenstappen die bij de actuele leerweg en syllabus horen.',
      'Controleer eerst of links en rechts evenveel atomen van elke soort staan. Een molverhouding is pas bruikbaar nadat de vergelijking klopt.',
      'Welke controle voer je uit voordat je een reactievergelijking gebruikt voor een berekening?',
      'Tel de atomen van elke soort aan beide kanten en controleer de coëfficiënten.',
      'Gebruik een voorbeeld uit de gekozen examenroute; maak duidelijk welke gegevens zijn gegeven en welke aannames nodig zijn.'),
    inorganic:lesson('Anorganische stoffen en reacties',
      'Gebruik stofklassen en reactietypen als modellen om anorganische stoffen te vergelijken. De namen, reacties en diepgang volgen de gekozen HAVO- of VWO-route.',
      'Een neutralisatie kan in een schoolmodel worden beschreven als reactie tussen een zuur en een base; controleer de gegeven stoffen en producten in plaats van een regel blind toe te passen.',
      'Wat moet je in een reactievergelijking controleren wanneer je de producten vergelijkt?',
      'Of de formules en het aantal atomen van elke soort aan beide kanten kloppen.',
      'Gebruik alleen docentgekozen, veilige voorbeelden. Labwerk en berekeningen volgen de toepasselijke syllabus.'),
    solutions:lesson('Oplossingen en concentratie in context',
      'Beschrijf een oplossing met de juiste grootheden en eenheden. Welke concentratievorm en berekeningen nodig zijn, hangt af van het leerweg- en examenprogramma.',
      'Lees eerst af of een concentratie als massa per volume, hoeveelheid per volume of massapercentage is gegeven; verwissel de definities niet.',
      'Welke drie zaken noteer je voordat je een concentratie berekent?',
      'De gekozen definitie, de bijbehorende meetwaarden en hun eenheden.',
      'Werk een berekening alleen uit als de benodigde waarden compleet zijn en de gekozen syllabus deze vaardigheid vraagt.'),
    acids:lesson('Zuur-basemodellen en neutralisatie',
      'Indicatoren, pH en neutralisatie beschrijven verschillende aspecten van zuur-basereacties. Een logaritmische pH-berekening is niet automatisch onderdeel van iedere HAVO- of VWO-route.',
      'Vergelijk twee oplossingen met een indicator en beschrijf eerst de waarneming; een berekende pH vraagt om aanvullende gegevens en een passend model.',
      'Wat is het verschil tussen een indicatorwaarneming en een berekende pH?',
      'Een indicator toont een kleurverandering; een berekende pH gebruikt een meetwaarde en een passend rekenmodel.',
      'Gebruik voor berekeningen uitsluitend de formules, gegevens en veiligheidsaanwijzingen uit de gekozen syllabus en les.')
  }),
  V6: freezeRows({
    organic:lesson('Koolstofverbindingen en functionele groepen',
      'Verbind de structuur van een koolstofverbinding met een functionele groep en mogelijke stofeigenschappen. Naamgeving en reactietypen verschillen in diepgang per VWO-examenroute.',
      'Teken een structuur zorgvuldig, label de functionele groep en gebruik die informatie om een vergelijking te onderbouwen.',
      'Welke informatie kan een functionele groep geven bij het vergelijken van organische stoffen?',
      'Een aanwijzing over karakteristieke eigenschappen en mogelijke reactietypen; geen volledige voorspelling op zichzelf.',
      'Vergelijk voorbeelden uit de actuele syllabus en controleer of de structuurformule en naam bij elkaar passen.'),
    physical:lesson('Energie, evenwicht en reactiesnelheid',
      'Energieveranderingen, reactiesnelheid en chemisch evenwicht zijn verschillende invalshoeken op reacties. Gebruik het model en de berekeningen die bij het gekozen VWO-programma horen.',
      'Een katalysator kan een reactie sneller laten verlopen zonder de evenwichtspositie automatisch te veranderen; temperatuur kan zowel snelheid als evenwicht beïnvloeden.',
      'Waarom moet je reactiesnelheid en evenwicht afzonderlijk bespreken?',
      'Snelheid beschrijft hoe snel samenstelling verandert; evenwicht beschrijft een dynamische toestand met constante macroscopische samenstelling.',
      'Gebruik grafieken en meetgegevens uit de gekozen syllabus en noteer onder welke omstandigheden de conclusie geldt.'),
    electrochem:lesson('Redoxmodellen en elektrochemische toepassingen',
      'Bij redox wordt elektronenoverdracht gekoppeld aan oxidatie en reductie. Een celmodel helpt om de richting van elektronen en de energietransfer te verklaren.',
      'Schrijf oxidatie- en reductiestappen apart, controleer lading en atomen en verbind daarna de stappen tot een totale vergelijking als dit in de syllabus wordt gevraagd.',
      'Welke deeltjesoverdracht staat centraal in een redoxreactie?',
      'Overdracht van elektronen tussen reagerende deeltjes.',
      'Gebruik alleen de celnotatie, elektrodegegevens en berekeningen uit het gekozen programma; voer geen experiment uit zonder docenttoezicht.'),
    analytical:lesson('Analysemethoden en kwaliteit van gegevens',
      'Een analysemethode levert gegevens waarmee je een vraag beantwoordt. Kies een passende methode, herhaal metingen waar mogelijk en benoem nauwkeurigheid, onzekerheid en beperkingen.',
      'Een titratie of andere meetmethode kan een concentratie helpen bepalen wanneer de procedure, standaarden en gegevens bekend zijn; zonder die informatie volgt geen unieke uitkomst.',
      'Noem twee punten die je rapporteert naast een meetwaarde.',
      'De eenheid en een relevante onzekerheid of beperking.',
      'Beoordeel een meetreeks op herhaalbaarheid en leg uit welke conclusie de gegevens wel en niet ondersteunen.')
  })
});

export function netherlandsChemistryYearGuidance(grade='') {
  return NETHERLANDS_CHEMISTRY_YEAR_GUIDANCE[String(grade || '')] || null;
}

export function netherlandsChemistryLessonProgression(grade='',topic='') {
  const row = netherlandsChemistryYearGuidance(grade);
  if (!row) return null;
  const topicKey = String(topic || '');
  const topicStrands = NETHERLANDS_CHEMISTRY_TOPIC_STRANDS[topicKey] || [];
  const upper = String(grade || '').startsWith('V4') || String(grade || '').startsWith('V5') || String(grade || '').startsWith('V6');
  return {
    routeId: 'nl-chemistry-spiral-2027',
    grade: String(grade),
    phase: row.phase,
    focus: row.topicGoals[topicKey] || row.focus,
    prior: row.prior,
    next: row.next,
    programmeScope: row.scope,
    trackNote: row.trackNote || null,
    strands: topicStrands.map(id => NETHERLANDS_CHEMISTRY_STRANDS[id]?.label).filter(Boolean),
    proposedUpperDomains: upper
      ? topicStrands.map(id => NETHERLANDS_CHEMISTRY_STRANDS[id]?.proposedUpperDomain).filter(Boolean)
      : [],
    alignmentStatus: row.alignmentStatus,
    alignmentNote: upper ? UPPER_REFORM_NOTE :
      'Deze doelkoppeling en de volgorde tussen leerjaren zijn een originele adviesroute; SLO legt hiermee geen jaarlijkse hoofdstukvolgorde vast.'
  };
}

export function netherlandsChemistryLessonAdaptation(stage='',grade='',topic='') {
  const normalized = stage === 'beginner' ? 'primary' :
    stage === 'medium' || stage === 'intermediate' ? 'upper' : String(stage || '');
  const id = String(grade || ''), topicKey = String(topic || '');
  if (normalized === 'primary') return NETHERLANDS_CHEMISTRY_PRIMARY_LESSONS[id]?.[topicKey] || null;
  if (normalized === 'lower') return NETHERLANDS_CHEMISTRY_LOWER_LESSONS[id]?.[topicKey] || null;
  if (normalized === 'upper') return NETHERLANDS_CHEMISTRY_UPPER_BRIDGE_LESSONS[id]?.[topicKey] || null;
  return null;
}
