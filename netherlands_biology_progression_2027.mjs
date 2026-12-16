// Original Dutch Biology study material for the Netherlands (school year 2026/27).
// SLO's updated Mens en Natuur goals are broad draft outcomes, not yet law and
// not a mandatory Biology-by-year syllabus. Every school-year route below is an
// advisory teaching sequence; upper-secondary VMBO/HAVO/VWO routes remain distinct.
import {NETHERLANDS_EDUCATION_SOURCES} from './education_netherlands_path.mjs';

const source=(id,labelRo,labelEn,url,labelNl=labelEn)=>Object.freeze({id,labelRo,labelEn,labelNl,url});
export const NETHERLANDS_BIOLOGY_CURRICULUM_SOURCES=Object.freeze({
  generalGoals:source('slo-kerndoelen','SLO · statutul obiectivelor naționale','SLO · status of the core goals',NETHERLANDS_EDUCATION_SOURCES.nationalGoals,'SLO · status van de kerndoelen'),
  mensNature:source('slo-mens-natuur','SLO · Mens en Natuur','SLO · Humans and Nature',
    'https://www.slo.nl/thema/meer/actualisatie-kerndoelen-examenprogramma/actualisatie-kerndoelen/mens-natuur/','SLO · kerndoelen Mens en Natuur'),
  primaryGoals:source('slo-mens-natuur-po','SLO · obiective fundamentale pentru învățământul primar','SLO · primary core goals',
    'https://www.slo.nl/thema/meer/actualisatie-kerndoelen-examenprogramma/actualisatie-kerndoelen/mens-natuur/@25212/kerndoelen-primair-onderwijs/','SLO · kerndoelen primair onderwijs'),
  lowerSecondaryGoals:source('slo-mens-natuur-vo','SLO · obiective fundamentale pentru învățământul secundar','SLO · secondary core goals',
    'https://www.slo.nl/thema/meer/actualisatie-kerndoelen-examenprogramma/actualisatie-kerndoelen/mens-natuur/@25214/kerndoelen-voortgezet-onderwijs/','SLO · kerndoelen voortgezet onderwijs'),
  examBoard2027:source('examenblad-biologie-2027','Examenblad 2027 · Biologie VMBO/HAVO/VWO','Examenblad 2027 · Biology VMBO/HAVO/VWO',
    'https://www.examenblad.nl/2027/vakken/exacte-vakken/biologie','Examenblad 2027 · Biologie VMBO/HAVO/VWO'),
  schoolStructure:source('eurydice-netherlands-structure','Eurydice · structura școlară neerlandeză','Eurydice · Dutch school structure',
    NETHERLANDS_EDUCATION_SOURCES.structure,'Eurydice · onderwijsstructuur Nederland')
});

const freezeRows=rows=>Object.freeze(Object.fromEntries(Object.entries(rows).map(([key,value])=>[
  key,Object.freeze(Object.fromEntries(Object.entries(value).map(([topic,lesson])=>[
    topic,Array.isArray(lesson)?Object.freeze([...lesson]):lesson
  ])))
])));

// This advisory route deliberately preserves the existing Biology topic breadth
// while replacing generic-language Netherlands school cards with Dutch originals.
// These are study choices, not a claim that Dutch schools teach these topics in
// this order or that Biology is a separate primary/underbouw subject everywhere.
export const NETHERLANDS_BIOLOGY_YEAR_TOPIC_PLANS=freezeRows({
  primary:{
    G1:['plants','ecology','anatomy'],
    G2:['plants','ecology','anatomy'],
    G3:['plants','ecology','anatomy'],
    G4:['plants','anatomy','ecology'],
    G5:['ecology','anatomy','plants'],
    G6:['ecology','anatomy','plants'],
    G7:['plants','ecology','anatomy'],
    G8:['anatomy','ecology','evolution']
  },
  lower:{
    V1:['plants','ecology','cells','anatomy'],
    V2:['plants','ecology','genetics','evolution','cells'],
    V3:['ecology','anatomy','genetics','evolution']
  },
  upper:{
    V4:['cells','biomolecules','genetics','ecology','anatomy'],
    V5:['homeostasis','microbes','genetics','evolution','methods'],
    V6:['ecology','biomolecules','homeostasis','methods','microbes']
  }
});

const L=(title,goal,idea,example,activity,practice,answer)=>Object.freeze({
  title,goal,idea,example,activity,practice,answer
});

// Short, original, age-calibrated Dutch lesson material. Primary examples use
// safe observation; human/animal investigations do not ask learners to alter
// health, handle wild organisms, or infer a diagnosis.
export const NETHERLANDS_BIOLOGY_YEAR_LESSONS=freezeRows({
  G1:{
    plants:L('Wat heeft een plant nodig?','Herken dat een plant water, licht en ruimte nodig heeft.','Een plant is een levend organisme. Wortels nemen water op, de stengel houdt de bladeren omhoog en bladeren vangen licht op. Planten verschillen in vorm en grootte.','Een jonge plant bij een raam groeit naar het licht toe; de potgrond kan na een tijdje droger worden.','Bekijk samen een plant in de klas of tuin. Wijs wortel, stengel en blad aan zonder de plant uit de grond te trekken.','Noem twee dingen die een plant nodig heeft om te groeien.','Bijvoorbeeld water en licht.'),
    ecology:L('Levend en niet-levend in de tuin','Onderscheid levende organismen van onderdelen van hun omgeving.','In een tuin leven planten en dieren. Water, lucht, stenen en zonlicht zijn niet levend, maar kunnen wel invloed hebben op organismen.','Een slak leeft; een natte steen leeft niet, maar kan wel een koele plek voor de slak zijn.','Zoek buiten twee levende dingen en twee niet-levende dingen. Kijk en laat alles op zijn plek.','Is een bloem levend of niet-levend?','Levend: de bloem hoort bij een plant.'),
    anatomy:L('Zintuigen helpen je waarnemen','Koppel eenvoudige waarnemingen aan zintuigen.','Ogen, oren, neus, tong en huid helpen ons informatie uit de omgeving waar te nemen. Mensen verschillen; niet iedereen gebruikt alle zintuigen op dezelfde manier.','Met je oren kun je een vogel horen, ook als je hem niet ziet.','Luister een minuut rustig buiten. Beschrijf één geluid zonder te raden welk dier het maakte.','Welk zintuig gebruik je vooral om een geur op te merken?','Je reukzin, met je neus.')
  },
  G2:{
    plants:L('Bladeren verschillen van vorm','Vergelijk bladeren zonder te concluderen dat vorm de hele soort bepaalt.','Bladeren kunnen rond, lang, glad of gekarteld zijn. De vorm hangt samen met de soort plant, maar één bladkenmerk is niet genoeg om elke plant zeker te benoemen.','Twee bladeren kunnen allebei groen zijn en toch een andere rand en vorm hebben.','Vergelijk twee gevallen bladeren. Beschrijf kleur, rand en vorm; pluk geen levende bladeren.','Noem één kenmerk waarmee je twee bladeren kunt vergelijken.','Bijvoorbeeld de vorm of de rand.'),
    ecology:L('Dieren vinden voedsel en schuilplaatsen','Herken dat een leefomgeving voedsel en beschutting kan bieden.','Dieren gebruiken hun omgeving om voedsel te vinden en zich te beschermen. Een boom kan bijvoorbeeld zaden, schaduw en schuilplaatsen bieden.','Een vogel kan in een struik rusten en op de grond naar voedsel zoeken.','Teken een dier en twee dingen uit zijn leefomgeving die het dier kunnen helpen.','Noem één reden waarom een dier een struik kan gebruiken.','Bijvoorbeeld om te schuilen of voedsel te zoeken.'),
    anatomy:L('Bewegen en rusten','Beschrijf beweging als samenwerking van lichaamsdelen op een eenvoudige manier.','Bij bewegen werken spieren en botten samen. Rust is ook belangrijk; lichamen groeien en verschillen per persoon.','Een arm buigt bij de elleboog wanneer de spieren rond het gewricht samenwerken.','Beweeg rustig je vingers en pols. Beschrijf wat beweegt; forceer geen gewricht.','Welk lichaamsdeel buigt wanneer je je arm buigt?','De elleboog buigt.')
  },
  G3:{
    plants:L('Van bloem naar zaad','Volg op hoofdlijnen hoe sommige planten zaden vormen.','Bij veel bloeiende planten kan na bestuiving een zaad ontstaan. Zaden kunnen uitgroeien tot nieuwe planten als de omstandigheden geschikt zijn. Niet elke plant maakt bloemen of zaden op dezelfde manier.','Een appel bevat zaden; de appel zelf is ontstaan uit een bloem van de appelboom.','Bekijk een foto of een eetbare vrucht die thuis al is aangesneden. Teken de zaden; proef alleen voedsel dat een volwassene aanbiedt.','Waaruit kan een jonge plant groeien?','Uit een zaad, als de omstandigheden geschikt zijn.'),
    ecology:L('Een eenvoudige voedselrelatie','Maak een eenvoudig model van wie voedsel gebruikt.','Planten maken met licht energierijke stoffen. Sommige dieren eten planten; andere dieren eten dieren. Een pijl in een voedselketen wijst van voedsel naar de eter.','In gras → konijn → vos wijzen de pijlen van gras naar konijn en van konijn naar vos.','Teken een plant en twee dieren uit een bekend leefgebied. Gebruik alleen relaties waar je een reden voor kunt geven.','In een voedselketen, waarheen wijst de pijl: naar het voedsel of naar de eter?','Naar de eter: de pijl toont de richting van de voedseloverdracht.'),
    anatomy:L('Ademhalen en bewegen','Beschrijf dat ademhaling en beweging kunnen veranderen bij activiteit.','Je lichaam gebruikt zuurstof. Tijdens bewegen kunnen ademhaling en hartslag sneller worden. Mensen reageren verschillend; dit is geen medische test.','Na rustig wandelen kan iemand tijdelijk sneller ademen dan tijdens stilzitten.','Vergelijk rustig zitten met een korte, comfortabele wandeling. Stop als iemand zich niet prettig voelt; meten is niet nodig.','Noem één verandering die je na bewegen kunt opmerken.','Bijvoorbeeld een snellere ademhaling; dat verschilt per persoon.')
  },
  G4:{
    plants:L('Wortels, stengels en bladeren','Koppel drie plantdelen aan hun algemene functies.','Wortels nemen vaak water en mineralen op. Stengels dragen plantdelen en bladeren vangen licht op. Er zijn uitzonderingen en bijzondere plantvormen.','Bij een zonnebloem staat de stengel rechtop en dragen de bladeren en bloem eraan.','Bekijk een afbeelding van een plant en label wortel, stengel en blad. Graaf geen plant uit.','Welk plantdeel draagt vaak de bladeren?','De stengel.'),
    anatomy:L('Botten, spieren en gewrichten','Leg uit hoe botten en spieren beweging mogelijk maken.','Botten geven steun. Spieren kunnen trekken aan botten; gewrichten laten bepaalde bewegingen toe. De precieze beweging verschilt per gewricht.','Bij het buigen van de arm verandert de stand rond de elleboog.','Teken een arm met bovenarm, onderarm en elleboog. Laat zien waar de beweging plaatsvindt.','Wat verbindt botten op een plaats waar beweging mogelijk is?','Een gewricht.'),
    ecology:L('Een leefgebied heeft verschillende plekken','Vergelijk microplekken in één leefgebied.','In een leefgebied kunnen zonnige, beschutte, droge en vochtige plekken naast elkaar bestaan. Verschillende organismen gebruiken verschillende plekken.','Een worm kan onder vochtige bladeren zitten, terwijl een vlinder op een zonnige bloem rust.','Vergelijk vanaf een veilige plek de zon en schaduw in een stukje tuin. Noteer welke organismen je ziet, zonder ze te vangen.','Noem één verschil tussen een zonnige en een beschutte plek.','Bijvoorbeeld hoeveelheid licht of wind.')
  },
  G5:{
    ecology:L('Wie eet wie in een ecosysteem?','Bouw een voedselketen en benoem de richting van de pijlen.','Een ecosysteem bevat organismen en hun fysieke omgeving. Voedselketens zijn eenvoudige modellen; in werkelijkheid eten organismen vaak meer dan één soort voedsel.','In gras → sprinkhaan → vogel laat elke pijl zien waar voedsel naartoe gaat.','Maak met kaartjes een keten uit een gekozen leefgebied en zet een vraagteken bij een onzekere relatie.','In de keten blad → rups → vogel, welk organisme eet het blad?','De rups.'),
    anatomy:L('Bloed vervoert stoffen','Beschrijf in eenvoudige termen dat bloed stoffen door het lichaam vervoert.','Het bloed vervoert onder andere zuurstof en voedingsstoffen. Het hart pompt bloed door bloedvaten. Een schoolmodel vereenvoudigt een complex systeem.','Zuurstof komt in de longen in het bloed en wordt naar verschillende weefsels vervoerd.','Teken een eenvoudige pijlroute: hart, longen en lichaam. Gebruik geen eigen medische metingen.','Welk orgaan pompt bloed door het lichaam?','Het hart.'),
    plants:L('Fotosynthese als model','Gebruik een woordmodel voor fotosynthese zonder het proces te oversimplificeren.','Groene planten gebruiken lichtenergie om uit water en koolstofdioxide organische stoffen te maken. Bij fotosynthese komt zuurstof vrij; het proces bestaat uit meerdere stappen.','Een plant kan koolstof uit koolstofdioxide in nieuwe organische stof vastleggen.','Maak een schema met de woorden licht, water, koolstofdioxide, plant en zuurstof. Verander geen groeicondities van een plant thuis.','Noem twee stoffen die planten bij fotosynthese gebruiken.','Water en koolstofdioxide; licht levert energie.'),
  },
  G6:{
    ecology:L('Stoffen bewegen door een leefgebied','Scheid de kringloop van stoffen van de overdracht van energie.','Water en voedingsstoffen kunnen in ecosystemen opnieuw beschikbaar komen. Energie wordt overgedragen en een deel verspreidt zich als warmte; die stroom loopt niet als dezelfde kringloop terug.','Afgevallen bladeren worden afgebroken; voedingsstoffen kunnen later weer door planten worden opgenomen.','Teken een eenvoudige kringloop met plant, gevallen blad en bodem. Voeg een pijl voor zonlicht toe en bespreek waarom die anders is.','Wat kan een afbreker doen met dood blad?','Het materiaal afbreken, waardoor stoffen weer beschikbaar kunnen komen.'),
    anatomy:L('Longen en gaswisseling','Verbind ademhalen met gaswisseling op hoofdlijnen.','Lucht wordt in de longen ververst. Zuurstof gaat op plaatsen met gaswisseling naar het bloed; koolstofdioxide gaat de andere kant op. Ademhalen en celverbranding zijn verwante, maar verschillende processen.','Bij inademen komt lucht met zuurstof in de longen; het bloed neemt zuurstof op.','Gebruik een tekening van longen en bloedvaten om met pijlen de richting van zuurstof en koolstofdioxide aan te geven.','Waar komt zuurstof na de longen terecht?','In het bloed, waarna het naar weefsels wordt vervoerd.'),
    plants:L('Bestuiving en verspreiding','Onderscheid bestuiving van de verspreiding van zaden.','Bestuiving brengt stuifmeel naar een deel van een bloem. Later kunnen zaden ontstaan. Zaden kunnen door wind, water of dieren worden verspreid.','Een pluiszaad kan door de wind worden meegenomen; dat is verspreiding, geen bestuiving.','Vergelijk afbeeldingen van een bloem en twee soorten zaden. Benoem hoe de zaden mogelijk worden verspreid.','Is een zaad dat door de wind wegwaait bestuiving of verspreiding?','Verspreiding van het zaad.')
  },
  G7:{
    plants:L('Planten als producenten','Leg uit hoe producenten organische stof maken.','Planten zijn producenten: ze bouwen met behulp van lichtenergie organische stoffen op uit eenvoudige stoffen. Ze halen hun voedsel niet kant-en-klaar uit de bodem.','Een groene plant kan met licht koolstof uit koolstofdioxide vastleggen in biomassa.','Maak een bron-en-stroomschema met zonlicht, plant, koolstofdioxide en een planteneter.','Wat is in een voedselketen meestal de producent?','Een plant of ander organisme dat zelf organische stof opbouwt.'),
    ecology:L('Populaties veranderen door de tijd','Gebruik waarnemingen om een verandering in aantallen te beschrijven.','Een populatie bestaat uit individuen van dezelfde soort in een afgebakende plaats en tijd. Aantallen veranderen door geboorte, sterfte, immigratie en emigratie.','Een telling van vlinders op twee dagen kan verschillen door weer, seizoen of toeval.','Bekijk een bestaande, betrouwbare lokale natuurdatatabel. Vergelijk alleen dezelfde soort, plek en meetperiode.','Noem één reden waarom twee tellingen van een populatie kunnen verschillen.','Bijvoorbeeld geboorte, sterfte, verplaatsing of verschil in meetomstandigheden.'),
    anatomy:L('Spijsvertering: voedsel wordt opgenomen','Onderscheid vertering van opname van voedingsstoffen.','Bij vertering wordt voedsel kleiner gemaakt en chemisch afgebroken. Daarna kunnen bepaalde voedingsstoffen via de darmwand in het lichaam worden opgenomen.','Kauwen verkleint voedsel; vertering gaat verder in het spijsverteringsstelsel.','Maak een routekaart met mond, maag en dunne darm. Gebruik de kaart om de woorden vertering en opname uit te leggen.','Wat is het verschil tussen vertering en opname?','Vertering breekt voedsel af; opname brengt stoffen vanuit de darm in het lichaam.')
  },
  G8:{
    anatomy:L('Zenuwen en reacties','Beschrijf een eenvoudige route van prikkel naar reactie.','Zintuigcellen kunnen veranderingen waarnemen. Het zenuwstelsel verwerkt signalen en kan spieren of klieren aansturen. Niet elke reactie is bewust.','Bij fel licht kunnen de pupillen kleiner worden; dit is geen keuze die je steeds bewust maakt.','Teken: prikkel → waarneming → verwerking → reactie. Gebruik een alledaags, veilig voorbeeld.','Welk deel van het lichaam helpt signalen te verwerken?','Het zenuwstelsel, waaronder hersenen en zenuwen.'),
    ecology:L('Voedselwebben en biodiversiteit','Lees een voedselweb als model van meerdere relaties.','Een voedselweb verbindt verschillende voedselketens. Biodiversiteit gaat over variatie binnen soorten, tussen soorten en tussen ecosystemen. Eén tekening laat nooit alle relaties zien.','Een insect kan voedsel zijn voor meerdere vogels, en een vogel kan verschillende soorten voedsel eten.','Maak van drie voedselketens één voedselweb. Markeer minstens één relatie waarover je nog bewijs zou zoeken.','Waarom is een voedselweb meestal realistischer dan één voedselketen?','Omdat organismen vaak meerdere voedselrelaties hebben.'),
    evolution:L('Fossielen en verandering van leven','Gebruik fossielen als bewijs voor vroegere levensvormen.','Fossielen zijn resten of sporen van organismen uit het verleden. Door verschillende soorten bewijs te vergelijken onderzoeken biologen hoe leven en verwantschappen door de tijd veranderden.','Een fossiel van een schelp kan laten zien dat een gebied vroeger een andere omgeving had.','Vergelijk twee fossielafbeeldingen met hun vindplaatsinformatie. Schrijf één waarneming en één voorzichtige gevolgtrekking op.','Wat is een fossiel?','Een bewaarde rest of spoor van een organisme uit het verleden.')
  },
  V1:{
    plants:L('Plantencellen en plantweefsels','Verbind cellen met weefsels en herken enkele plantcelstructuren.','Planten bestaan uit cellen. Veel plantencellen hebben een celwand en een grote vacuole; cellen in verschillende weefsels hebben verschillende functies.','In een blad zitten cellen die licht opvangen; een microscoopbeeld is een model van een klein stukje blad.','Teken een plantencel en label celmembraan, celwand, cytoplasma en vacuole. Voeg geen onderdelen toe die je model niet laat zien.','Welk onderdeel geeft een plantencel extra stevigheid?','De celwand.'),
    ecology:L('Biotische en abiotische factoren','Onderscheid levende invloeden van omgevingsfactoren.','Biotische factoren komen van organismen, zoals voedsel en concurrentie. Abiotische factoren zijn niet-levend, zoals licht, temperatuur en waterbeschikbaarheid.','Schaduw van een boom is een omgevingsfactor; een plant die daar groeit is een organisme.','Kies een parkplek en maak een tabel met drie biotische en drie abiotische waarnemingen.','Is licht een biotische of abiotische factor?','Abiotisch: licht is geen organisme.'),
    cells:L('De cel als basiseenheid','Beschrijf de cel als basiseenheid van organismen.','Organismen bestaan uit één of meer cellen. Cellen hebben een membraan en erfelijk materiaal; de bouw verschilt tussen celtypen. Niet elke cel heeft een celkern.','Een bacterie is één cel zonder membraangebonden celkern; een plantencel heeft meestal wel een celkern.','Vergelijk een eenvoudige tekening van een bacterie met een plantencel. Markeer één overeenkomst en één verschil.','Noem één structuur die bij zowel bacteriën als plantencellen voorkomt.','Bijvoorbeeld een celmembraan of erfelijk materiaal.'),
    anatomy:L('Organen werken samen','Beschrijf hoe organen kunnen samenwerken in een orgaanstelsel.','Een orgaan bestaat uit verschillende weefsels en heeft een functie. Organen kunnen samenwerken in een stelsel; het lichaam functioneert niet als een verzameling losse onderdelen.','De longen nemen zuurstof op in het bloed; het hart helpt dat bloed door het lichaam te vervoeren.','Maak een schema met longen, hart en bloedvaten. Schrijf bij iedere pijl welke stof of vloeistof wordt verplaatst.','Wat is een orgaanstelsel?','Een groep samenwerkende organen met gezamenlijke functies.')
  },
  V2:{
    plants:L('Watertransport in een plant','Leg uit hoe water door een plant kan worden vervoerd.','Wortels nemen water op. Houtvaten vervoeren water en opgeloste mineralen door de plant; verdamping via bladeren draagt bij aan de waterstroom.','Een stengel in gekleurd water kan na verloop van tijd gekleurde banen laten zien.','Bestudeer een docentproef met selderij en waterkleurstof. Noteer wat je ziet en welke conclusie nog onzeker blijft.','Welk weefsel vervoert vooral water omhoog?','Het xyleem, ook houtvaten genoemd.'),
    ecology:L('Voedselweb en energiestroom','Interpreteer relaties in een voedselweb met producenten en consumenten.','Producenten bouwen organische stof op; consumenten eten andere organismen. Bij elke overdracht blijft niet alle energie beschikbaar voor het volgende niveau.','In een sloot kunnen algen voedsel zijn voor kleine dieren, die weer door grotere dieren worden gegeten.','Teken een voedselweb van een sloot met minstens vier organismen. Zet pijlen van voedsel naar eter.','Waar wijst een pijl in een voedselweb naartoe?','Naar het organisme dat het voedsel eet.'),
    genetics:L('Erfelijke en aangeleerde kenmerken','Vergelijk erfelijke verschillen met kenmerken die door omgeving of leren ontstaan.','Een kenmerk kan samenhangen met erfelijke variatie, omgeving of beide. Uiterlijk alleen bewijst niet precies hoe een kenmerk is ontstaan.','Oogkleur is sterk erfelijk bepaald; een taal spreken wordt vooral door leren en omgeving beïnvloed.','Sorteer voorbeeldkenmerken in erfelijk, geleerd of combinatie. Bespreek waarom sommige voorbeelden niet in één vak passen.','Is de taal die iemand spreekt meestal erfelijk of geleerd?','Meestal geleerd; omgeving en ervaring spelen een grote rol.'),
    evolution:L('Variatie binnen een soort','Beschrijf variatie zonder verschillen als beter of slechter te rangschikken.','Individuen van een soort kunnen van elkaar verschillen. Variatie kan erfelijk zijn, door omgeving ontstaan of door beide worden beïnvloed.','Planten van dezelfde soort kunnen verschillende hoogtes hebben door erfelijke verschillen én groeiomstandigheden.','Bekijk gegevens van een veilige, openbare plantwaarneming. Noteer variatie en vermijd conclusies over één oorzaak zonder bewijs.','Noem één mogelijke oorzaak van verschillen tussen individuen.','Erfelijke variatie, omgevingsinvloed of een combinatie.'),
    cells:L('Celonderdelen en hun functies','Koppel veelvoorkomende celonderdelen aan een algemene functie.','Een celmembraan begrenst de cel en regelt uitwisseling. Het cytoplasma is de omgeving van veel reacties; een celkern bevat bij eukaryoten veel DNA.','Een plantencel heeft naast een membraan ook een celwand buiten het membraan.','Label een eenvoudige plantencel en een dierlijke cel. Noteer één onderdeel dat alleen in het plantencelmodel staat.','Waar ligt de celwand ten opzichte van het celmembraan?','Aan de buitenkant van het celmembraan bij plantencellen.' )
  },
  V3:{
    ecology:L('Populaties en draagkracht','Gebruik een eenvoudig model om populatieverandering te bespreken.','Voedsel, ruimte, ziekte en predatie kunnen de groei van een populatie begrenzen. Draagkracht is een modelbegrip en geen vast getal voor elk jaar.','Na een periode met weinig voedsel kan de groei van een dierenpopulatie afnemen.','Lees een eenvoudige grafiek met populatieaantallen. Benoem trend, tijdschaal en minstens één mogelijke verklaring.','Noem één factor die de populatiegroei kan begrenzen.','Bijvoorbeeld voedsel, ruimte of predatie.'),
    anatomy:L('Gaswisseling en transport','Verbind longen, bloed en weefsels in een model van gastransport.','Bij gaswisseling diffundeert zuurstof naar het bloed en koolstofdioxide naar de lucht. De bloedsomloop vervoert deze gassen tussen longen en weefsels.','Zuurstof die in de longen het bloed bereikt, kan later aan een werkende spier worden afgegeven.','Teken een gesloten route van longen naar hart, lichaam en terug. Voeg pijlen toe voor zuurstof en koolstofdioxide.','Welke twee gassen zijn belangrijk in de longgaswisseling?','Zuurstof en koolstofdioxide.'),
    genetics:L('DNA, genen en chromosomen','Onderscheid DNA, genen en chromosomen in een eenvoudig model.','DNA is een molecuul met erfelijke informatie. Een gen is een functionele DNA-regio; chromosomen zijn georganiseerde DNA-moleculen met eiwitten.','Een chromosoom kan veel genen bevatten; één gen is dus niet hetzelfde als een heel chromosoom.','Maak een modelkaart met de begrippen celkern, chromosoom, DNA en gen. Geef aan welk begrip deel is van welk groter geheel.','Is een gen meestal groter of kleiner dan een chromosoom?','Een gen is meestal een deel van DNA op een chromosoom.'),
    evolution:L('Natuurlijke selectie als populatieproces','Beschrijf selectie als verandering in een populatie over generaties.','Als erfelijke verschillen samenhangen met overleving en voortplanting, kunnen sommige varianten vaker voorkomen in volgende generaties. Individuen veranderen hun erfelijke kenmerken niet doelbewust.','Een camouflagekleur kan in één omgeving voordeel geven, maar in een andere omgeving niet.','Gebruik een kaartmodel met verschillende kleurvarianten en twee achtergronden. Bespreek dat het model geen echte soort volledig nabootst.','Op welk niveau wordt evolutie over generaties beschreven?','Bij populaties, niet als doelbewuste verandering van één individu.')
  },
  V4:{
    cells:L('Celmembranen en transport','Leg uit dat celmembranen uitwisseling met de omgeving reguleren.','Het celmembraan vormt een selectieve grens. Kleine moleculen en ionen kunnen via verschillende processen de cel in of uit; niet alle stoffen passeren op dezelfde manier.','Water kan door osmose verplaatsen wanneer de concentratie opgeloste stoffen aan beide kanten verschilt.','Gebruik een schema van een membraan met pijlen. Benoem welke informatie nodig is voordat je richting van waterverplaatsing voorspelt.','Wat betekent selectief permeabel?','Dat sommige stoffen gemakkelijker passeren dan andere.'),
    biomolecules:L('Eiwitten hebben verschillende functies','Verbind eiwitbouw met functie zonder elke eiwitstructuur gelijk te maken.','Eiwitten zijn opgebouwd uit aminozuren. Hun volgorde en vouwing beïnvloeden de functie; eiwitten kunnen bijvoorbeeld transporteren, signaleren of reacties versnellen.','Een enzym is een eiwit dat een bepaalde reactie kan versnellen; het past niet zomaar bij elk substraat.','Maak een conceptkaart met aminozuur, eiwit, structuur en functie. Gebruik één voorbeeld en vermeld dat het een model is.','Waaruit zijn eiwitten opgebouwd?','Uit aminozuren.'),
    genetics:L('Genexpressie: van DNA naar eiwit','Beschrijf op hoofdlijnen hoe informatie uit DNA kan bijdragen aan eiwitproductie.','Bij eukaryote cellen kan informatie uit een gen eerst worden overgeschreven naar RNA. Ribosomen gebruiken informatie uit boodschapper-RNA bij de productie van een eiwit.','Een verandering in DNA heeft niet automatisch een zichtbaar effect; de uitkomst hangt af van gen, cel en context.','Orden kaartjes met DNA, RNA en eiwit. Noteer één reden waarom het schema een vereenvoudiging is.','Welk molecuul draagt de gekopieerde informatie naar het ribosoom?','Boodschapper-RNA (mRNA).'),
    ecology:L('Ecosysteemdiensten en beperkingen','Beoordeel een ecosysteemvoorbeeld met gegevens en grenzen.','Ecosystemen kunnen mensen onder meer voedsel, waterzuivering en bestuiving leveren. Zulke ecosysteemdiensten zijn afhankelijk van processen en kunnen onder druk staan.','Een bestuivende insectensoort kan bijdragen aan de voortplanting van bepaalde gewassen; het effect verschilt per gewas en landschap.','Vergelijk twee betrouwbare gegevensbronnen over een lokaal ecosysteem. Noteer meetperiode en wat de bronnen niet aantonen.','Noem één ecosysteemdienst.','Bijvoorbeeld bestuiving of waterzuivering.'),
    anatomy:L('Orgaanstelsels en homeostase','Koppel een orgaanstelsel aan het behoud van interne omstandigheden.','Orgaanstelsels werken samen om interne omstandigheden binnen grenzen te houden. Homeostase is dynamisch en geen toestand waarin alle waarden constant blijven.','Bij temperatuurregeling kunnen zweten en veranderingen in huiddoorbloeding bijdragen aan warmteafgifte.','Teken een schema met verandering, regelreactie en effect. Gebruik geen eigen medische diagnose of meetopdracht.','Blijven alle interne waarden bij homeostase exact gelijk?','Nee, ze kunnen binnen een functioneel bereik schommelen.')
  },
  V5:{
    homeostasis:L('Negatieve terugkoppeling','Gebruik een regelschema om negatieve terugkoppeling te herkennen.','Bij negatieve terugkoppeling werkt een respons de oorspronkelijke afwijking tegen. Het systeem kan een doelwaarde benaderen, maar de waarde blijft vaak schommelen.','Wanneer de lichaamstemperatuur stijgt, kan zweten warmteverlies bevorderen.','Teken receptor, regelcentrum en reactie voor een bekend lichaamsproces. Benoem waar het schema vereenvoudigt.','Werkt negatieve terugkoppeling de oorspronkelijke afwijking meestal tegen of versterkt ze die?','Ze werkt de afwijking meestal tegen.'),
    microbes:L('Bacteriën, archaea en virussen','Vergelijk cellulaire micro-organismen met virussen.','Bacteriën en archaea zijn verschillende groepen cellulaire organismen. Virussen bestaan uit erfelijk materiaal met een eiwitmantel en gebruiken een gastheercel voor vermeerdering.','Een virus is geen bacterie: een virus vermeerdert zich niet zelfstandig zoals een cel.','Sorteer beschrijvingen van cel, bacterie en virus in een tabel. Gebruik geen levende culturen of onbekende monsters.','Waarom is een virus niet hetzelfde als een bacterie?','Een virus is geen cel en heeft een gastheercel nodig voor vermeerdering.'),
    genetics:L('Genotype en fenotype','Onderscheid genotype van waarneembaar fenotype.','Genotype verwijst naar genetische varianten; fenotype naar waarneembare kenmerken die door genotype en omgeving samen kunnen ontstaan.','Dezelfde genetische aanleg kan in verschillende omgevingen tot verschillende uitkomsten leiden.','Bekijk een fictieve dataset over plantenhoogte. Benoem welke informatie over genotype en omgeving ontbreekt.','Is fenotype alleen door DNA bepaald?','Nee, omgeving en interacties kunnen ook bijdragen.'),
    evolution:L('Verwantschap en fylogenetische bomen','Lees verwantschap af uit vertakkingen van een fylogenetische boom.','Een fylogenetische boom is een hypothese over afstamming. Nabijheid van vertakkingspunten kan recente gemeenschappelijke voorouders aangeven; de tekening is geen ladder van vooruitgang.','Twee soorten met een recent gemeenschappelijk vertakkingspunt zijn in het model nauwer verwant dan soorten die eerder uit elkaar gingen.','Vergelijk twee bomen met dezelfde soorten maar andere vertakkingen. Bespreek welk bewijs een biologe nodig heeft.','Betekent een boom dat de ene huidige soort de voorouder van een andere is?','Niet noodzakelijk; hij toont hypothesen over gemeenschappelijke voorouders.'),
    methods:L('Een biologisch onderzoek eerlijk vergelijken','Bepaal variabelen en beperkingen in een onderzoeksopzet.','Een onderzoeksvraag is toetsbaar als waarnemingen of metingen mogelijk zijn. Een eerlijke vergelijking houdt relevante omstandigheden gelijk en verandert gericht één factor.','Om lichtinvloed op plantgroei te onderzoeken, vergelijk je planten van dezelfde soort met dezelfde watergift en beschrijf je de meetperiode.','Beoordeel een fictief experiment. Noteer onafhankelijke variabele, afhankelijke variabele en één mogelijke storende factor.','Waarom is het nuttig om in een vergelijking andere omstandigheden gelijk te houden?','Zo kun je het effect van de onderzochte factor beter beoordelen.')
  },
  V6:{
    ecology:L('Verandering in ecosystemen beoordelen','Combineer voedselweb, biodiversiteit en menselijke invloed zorgvuldig.','Ecosystemen veranderen door natuurlijke processen en menselijke activiteiten. Een goede verklaring vergelijkt gegevens over tijd en houdt rekening met meerdere mogelijke oorzaken.','Een afname van één soort kan samenhangen met habitatverandering, voedselbeschikbaarheid of meetmethode; één telling bewijst de oorzaak niet.','Maak een korte analyse van een openbare biodiversiteitsgrafiek. Vermeld trend, onzekerheid en minstens één alternatieve verklaring.','Waarom bewijst een gelijktijdige verandering niet automatisch oorzaak en gevolg?','Omdat andere factoren of meetverschillen de verandering kunnen verklaren.'),
    biomolecules:L('Enzymen en reactiesnelheid','Verbind enzymwerking met substraat en omstandigheden.','Enzymen versnellen reacties doordat ze een reactieroute met lagere activeringsenergie mogelijk maken. Temperatuur en pH kunnen de enzymstructuur en activiteit beïnvloeden.','Een enzym werkt niet onbeperkt sneller bij hogere temperatuur; boven een bepaald bereik kan de structuur veranderen.','Lees een fictieve grafiek van enzymactiviteit tegen temperatuur. Beschrijf het optimum zonder het te veralgemenen naar alle enzymen.','Waarom kan een enzym bij zeer hoge temperatuur minder actief worden?','De structuur kan veranderen, waardoor de werking afneemt.'),
    homeostasis:L('Regeling van water en zouten','Beschrijf osmoregulatie als regulering van water en opgeloste stoffen.','Organismen moeten de balans van water en opgeloste stoffen reguleren. De betrokken organen en mechanismen verschillen tussen soorten en leefomgevingen.','Een zoetwatervis en een zeevis hebben met verschillende waterstromen te maken.','Vergelijk een schema van een zoetwatervis met dat van een zeevis. Noteer één verschil en één vraag voor verder onderzoek.','Wat regelt osmoregulatie?','De balans van water en opgeloste stoffen in een organisme.'),
    methods:L('Data, onzekerheid en conclusie','Koppel een conclusie aan de kwaliteit en grenzen van gegevens.','Biologische gegevens bevatten variatie en meetonzekerheid. Een conclusie moet passen bij de steekproef, meetmethode en context en mag niet verder gaan dan de gegevens toelaten.','Een verschil tussen twee gemiddelden is niet automatisch bewijs voor een biologisch effect; spreiding en opzet zijn ook belangrijk.','Vergelijk twee grafieken met verschillende steekproefgroottes. Schrijf een conclusie en noem wat je nog zou willen weten.','Noem één factor die je bij het beoordelen van biologisch bewijs controleert.','Bijvoorbeeld steekproefgrootte, spreiding, meetmethode of mogelijke verstorende factoren.'),
    microbes:L('Antibioticaresistentie en selectie','Leg uit hoe selectie de frequentie van resistente bacteriën kan veranderen.','In een bacteriepopulatie kunnen erfelijke varianten verschillen in gevoeligheid voor een antibioticum. Gebruik kan gevoelige bacteriën verminderen en de relatieve frequentie van resistente varianten verhogen; antibiotica maken bacteriën niet doelbewust resistent.','Een resistente variant kan overleven terwijl gevoelige bacteriën afnemen, waarna die variant relatief algemener wordt.','Interpreteer een fictieve grafiek van gevoelige en resistente bacteriën. Gebruik geen echte bacteriën of medicijnen.','Veroorzaakt antibioticagebruik doelbewust een mutatie die de bacterie nodig heeft?','Nee. Selectie verandert de relatieve frequentie van bestaande of nieuw ontstane varianten.')
  }
});

const normalizeStage=stage=>stage==='beginner'?'primary':
  stage==='medium'||stage==='intermediate'?'upper':String(stage||'');
const gradeStage=grade=>/^G[1-8]$/.test(String(grade))?'primary':
  /^V[1-3]$/.test(String(grade))?'lower':/^V[4-6]$/.test(String(grade))?'upper':'';

export function netherlandsBiologyStageSources(stage=''){
  const normalized=normalizeStage(stage);
  const guidance=NETHERLANDS_BIOLOGY_STAGE_GUIDANCE_2027[normalized];
  return Object.freeze((guidance?.sources||[]).map(item=>item.url));
}

const SOURCE_STATUS=Object.freeze({
  primary:'integrated-primary-learning-goals-not-annual-sequence',
  lower:'slo-stage-goals-not-annual-sequence',
  upper:'track-dependent-exam-reference-not-year-sequenced'
});

function stageFocus(stage){
  return stage==='primary'?'Waarnemen van planten, dieren, lichaam en leefomgeving':
    stage==='lower'?'Verbanden tussen cellen, organismen, erfelijkheid en leefomgeving':
    'Verdieping van biologische concepten, onderzoek, data en examenprogramma-verwijzingen';
}

export const NETHERLANDS_BIOLOGY_STAGE_GUIDANCE_2027=Object.freeze({
  primary:Object.freeze({
    programmeName:'Mens en Natuur / Natuur & Techniek · geïntegreerd primair',
    scope:SOURCE_STATUS.primary,
    sources:Object.freeze([NETHERLANDS_BIOLOGY_CURRICULUM_SOURCES.primaryGoals,
      NETHERLANDS_BIOLOGY_CURRICULUM_SOURCES.mensNature,
      NETHERLANDS_BIOLOGY_CURRICULUM_SOURCES.generalGoals]),
    noteRo:'În Groep 1–8, Biologia este abordată aici ca teme integrate din Mens en Natuur / Natuur & Techniek, nu ca disciplină separată. Kerndoelen SLO oferă obiective largi, nu o ordine anuală; proiectul actualizat pentru Mens en Natuur nu este încă lege și nu stabilește această secvență de lecții.',
    noteEn:'For Groep 1–8, Biology appears here as integrated Mens en Natuur / Natuur & Techniek themes, not as a separate subject. SLO core goals are broad outcomes, not an annual order; the updated Mens en Natuur draft is not yet law and does not prescribe this lesson sequence.'
  }),
  lower:Object.freeze({
    programmeName:'Mens en Natuur / natuurwetenschappen · onderbouw',
    scope:SOURCE_STATUS.lower,
    sources:Object.freeze([NETHERLANDS_BIOLOGY_CURRICULUM_SOURCES.lowerSecondaryGoals,
      NETHERLANDS_BIOLOGY_CURRICULUM_SOURCES.mensNature,
      NETHERLANDS_BIOLOGY_CURRICULUM_SOURCES.schoolStructure]),
    noteRo:'V1–V3 este o bandă de studiu orientativă pentru onderbouw, nu trei programe oficiale identice. Școala poate integra biologia în Mens en Natuur/științe sau o poate organiza diferit; obiectivele SLO sunt largi, iar proiectul actualizat pentru Mens en Natuur nu este încă lege și nu verifică o ordine anuală de Biologie.',
    noteEn:'V1–V3 is an advisory study band for underbouw, not three identical official syllabuses. Schools may integrate Biology within Mens en Natuur/science or organise it differently; SLO goals are broad, the updated Mens en Natuur draft is not yet law, and neither verifies a Biology year-by-year order.'
  }),
  upper:Object.freeze({
    programmeName:'Biologie · bovenbouw · VMBO/HAVO/VWO afhankelijk',
    scope:SOURCE_STATUS.upper,
    sources:Object.freeze([NETHERLANDS_BIOLOGY_CURRICULUM_SOURCES.examBoard2027,
      NETHERLANDS_BIOLOGY_CURRICULUM_SOURCES.schoolStructure,
      NETHERLANDS_BIOLOGY_CURRICULUM_SOURCES.mensNature]),
    noteRo:'În bovenbouw, VMBO, HAVO și VWO au rute și documente de examen distincte; Examenblad 2027 este punctul oficial de intrare către programele și sylabiile de Biologie. Pachetul comun V4–V6 nu este un syllabus de examen și nu verifică distribuția temelor pe ani sau profil.',
    noteEn:'In bovenbouw, VMBO, HAVO and VWO have distinct routes and exam documents; Examenblad 2027 is the official entry point to the Biology programmes and syllabi. The shared V4–V6 pack is not an exam syllabus and does not verify topic allocation by year or profile.'
  })
});

const trackYear=(ro,en,native)=>Object.freeze({ro,en,native,nativeLang:'nl'});
export const NETHERLANDS_BIOLOGY_UPPER_TRACKS_2027=Object.freeze([
  Object.freeze({
    id:'VMBO',ro:'VMBO · Biologie · depinde de ruta de învățare',en:'VMBO · Biology · pathway-dependent',
    grades:Object.freeze(['V4']),
    yearLabels:Object.freeze({V4:trackYear('VMBO 4 · Biologie · verifică ruta și cohorta','VMBO 4 · Biology · check pathway and cohort','VMBO · klas 4 · Biologie')}),
    noteRo:'Subiectele de examen VMBO diferă în funcție de ruta de învățare și de cohortă. VMBO 4 este o etichetă structurală; lecția comună din pachet este orientativă, nu o programă anuală VMBO.',
    noteEn:'VMBO examination content varies by learning pathway and cohort. VMBO 4 is a structural year label; the shared pack lesson is advisory, not an annual VMBO syllabus.',
    sources:Object.freeze([NETHERLANDS_BIOLOGY_CURRICULUM_SOURCES.examBoard2027,
      NETHERLANDS_BIOLOGY_CURRICULUM_SOURCES.schoolStructure])
  }),
  Object.freeze({
    id:'HAVO',ro:'HAVO · Biologie · depinde de profil și cohortă',en:'HAVO · Biology · profile and cohort dependent',
    grades:Object.freeze(['V4','V5']),
    yearLabels:Object.freeze({
      V4:trackYear('HAVO 4 · Biologie · verifică profilul și cohorta','HAVO 4 · Biology · check profile and cohort','HAVO · klas 4 · Biologie'),
      V5:trackYear('HAVO 5 · Biologie · verifică profilul și cohorta','HAVO 5 · Biology · check profile and cohort','HAVO · klas 5 · Biologie')
    }),
    noteRo:'HAVO 4–5 sunt etichete ale anilor structurali, nu o distribuire oficială a temelor de Biologie. Consultă programa de examen și syllabus-ul pentru cohorta corectă pe Examenblad.',
    noteEn:'HAVO 4–5 are structural-year labels, not an official allocation of Biology topics. Consult the examination programme and syllabus for the relevant cohort on Examenblad.',
    sources:Object.freeze([NETHERLANDS_BIOLOGY_CURRICULUM_SOURCES.examBoard2027,
      NETHERLANDS_BIOLOGY_CURRICULUM_SOURCES.schoolStructure])
  }),
  Object.freeze({
    id:'VWO',ro:'VWO · Biologie · depinde de profil și cohortă',en:'VWO · Biology · profile and cohort dependent',
    grades:Object.freeze(['V4','V5','V6']),
    yearLabels:Object.freeze({
      V4:trackYear('VWO 4 · Biologie · verifică profilul și cohorta','VWO 4 · Biology · check profile and cohort','VWO · klas 4 · Biologie'),
      V5:trackYear('VWO 5 · Biologie · verifică profilul și cohorta','VWO 5 · Biology · check profile and cohort','VWO · klas 5 · Biologie'),
      V6:trackYear('VWO 6 · Biologie · verifică profilul și cohorta','VWO 6 · Biology · check profile and cohort','VWO · klas 6 · Biologie')
    }),
    noteRo:'VWO 4–6 sunt etichete structurale; temele și cerințele de examen depind de programul și cohorta elevului. Aceste lecții sunt suport comun, nu o succesiune anuală verificată.',
    noteEn:'VWO 4–6 are structural labels; topics and examination requirements depend on the pupil’s programme and cohort. These lessons remain shared study support, not a verified annual sequence.',
    sources:Object.freeze([NETHERLANDS_BIOLOGY_CURRICULUM_SOURCES.examBoard2027,
      NETHERLANDS_BIOLOGY_CURRICULUM_SOURCES.schoolStructure])
  })
]);

export function netherlandsBiologyTopicIds({country='NL',stage='',grade=''}={}){
  if(String(country).toUpperCase()!=='NL')return [];
  const normalized=normalizeStage(stage);
  return [...(NETHERLANDS_BIOLOGY_YEAR_TOPIC_PLANS[normalized]?.[String(grade)]||[])];
}

export function netherlandsBiologyLessonProgression(grade='',topic=''){
  const year=String(grade||''),key=String(topic||''),stage=gradeStage(year);
  const lesson=NETHERLANDS_BIOLOGY_YEAR_LESSONS[year]?.[key];
  if(!stage||!lesson||!NETHERLANDS_BIOLOGY_YEAR_TOPIC_PLANS[stage]?.[year]?.includes(key))return null;
  const years=Object.keys(NETHERLANDS_BIOLOGY_YEAR_TOPIC_PLANS[stage]);
  const position=years.indexOf(year);
  const previousYear=years[position-1],nextYear=years[position+1];
  const previous=NETHERLANDS_BIOLOGY_YEAR_LESSONS[previousYear]?.[key];
  const next=NETHERLANDS_BIOLOGY_YEAR_LESSONS[nextYear]?.[key];
  const focus=lesson.goal;
  const prior=previous?`${previousYear}: ${previous.title}`:
    stage==='primary'?'Eerdere waarnemingen van planten, dieren en hun omgeving.':
    stage==='lower'?'Bekende begrippen uit de geïntegreerde basisschoolwetenschappen.':
    'Voorkennis uit de onderbouw; de gekozen schoolroute en het profiel bepalen de passende aansluiting.';
  const nextStep=next?`${nextYear}: ${next.title}`:
    stage==='primary'?'Een volgende stap is dezelfde verschijnselen nauwkeuriger beschrijven in de onderbouw.':
    stage==='lower'?'Een volgende stap is biologische relaties met meer gegevens en modellen onderzoeken.':
    'Een volgende stap hangt af van het VMBO-, HAVO- of VWO-programma en de examenstof van de juiste cohort.';
  const guidance=NETHERLANDS_BIOLOGY_STAGE_GUIDANCE_2027[stage];
  return Object.freeze({
    routeId:'nl-biology-spiral-2027',country:'NL',subject:'biology',stage,grade:year,topic:key,
    phase:guidance.programmeName,focus,prior,next:nextStep,
    alignmentStatus:guidance.scope,sourceReferences:netherlandsBiologyStageSources(stage),
    verifiedAnnual:false,verifiedTrackSequence:false,
    trackDependent:stage==='upper',trackOptions:stage==='upper'
      ?NETHERLANDS_BIOLOGY_UPPER_TRACKS_2027.filter(route=>route.grades.includes(year)).map(route=>route.id)
      :[],
    examReference:stage==='upper'?NETHERLANDS_BIOLOGY_CURRICULUM_SOURCES.examBoard2027.url:null,
    alignmentNote:stage==='upper'
      ?'Examenblad 2027 verwijst naar syllabus- en examenprogramma-documenten per VMBO/HAVO/VWO; dat is geen bewijs van een gedeelde jaarlijkse hoofdstukvolgorde.'
      :'SLO publiceert brede doelen voor Mens en Natuur; de thema- en jaarindeling hieronder is een originele ondersteunende leerroute, geen vastgestelde landelijke jaarvolgorde.'
  });
}

export function netherlandsBiologyPackLesson({stage='',displayGrade='',topicKey=''}={}){
  const grade=String(displayGrade||''),normalized=gradeStage(grade)||normalizeStage(stage);
  const lesson=NETHERLANDS_BIOLOGY_YEAR_LESSONS[grade]?.[String(topicKey||'')];
  const ids=NETHERLANDS_BIOLOGY_YEAR_TOPIC_PLANS[normalized]?.[grade]||[];
  if(!lesson||!ids.includes(String(topicKey||'')))return null;
  const progression=netherlandsBiologyLessonProgression(grade,topicKey);
  const guidance=NETHERLANDS_BIOLOGY_STAGE_GUIDANCE_2027[normalized];
  const label=normalized==='primary'?`Groep ${grade.slice(1)}`:
    normalized==='lower'?`VO · onderbouw · leerjaar ${grade.slice(1)}`:
    `${grade} · bovenbouw`;
  const scope=normalized==='primary'
    ?`In ${label} is dit een geïntegreerd Mens en Natuur / Natuur & Techniek-thema, geen afzonderlijk landelijk vak Biologie.`
    :normalized==='lower'
      ?`In ${label} kan Biologie deel zijn van geïntegreerd natuurwetenschappelijk onderwijs; vakindeling en methode verschillen per school.`
      :`In ${label} verschillen vakkeuze en exameneisen per VMBO-, HAVO- of VWO-route en cohort; raadpleeg de passende Examenblad-syllabus.`;
  const body=[
    '# Doorlopende leerlijn',
    `Route: nl-biology-spiral-2027 · ${label}.`,
    `Fase: ${progression.phase}.`,
    `Leerdoel in deze route: ${progression.focus}.`,
    `Voorkennis: ${progression.prior}`,
    `Volgende stap: ${progression.next}`,
    `Status: ${progression.alignmentStatus}; jaarlijkse landelijke volgorde geverifieerd: nee.`,
    ...(progression.trackDependent?[
      `Mogelijke route(s) voor dit jaarlabel: ${progression.trackOptions.join(', ')}. Controleer leerweg, profiel en cohort.`,
      `Route-afhankelijk: VMBO, HAVO en VWO gebruiken eigen examenprogramma's en cohorten; deze les is geen route-specifieke examenuitleg.`
    ]:[]),
    '',
    '# Leerdoel',
    lesson.goal,
    '',
    '# Uitleg',
    lesson.idea,
    '',
    '# Voorbeeld',
    lesson.example,
    '',
    '# Onderzoek',
    lesson.activity,
    '',
    '# Oefening',
    lesson.practice,
    '',
    '# Antwoord',
    lesson.answer,
    '',
    '# Kader en gebruik',
    `Nederland · ${label}. ${scope} Deze tekst en opdrachten zijn origineel geschreven als studiemateriaal bij brede leerdoelen. De SLO-doelen voor Mens en Natuur bepalen geen jaarlijkse biologievolgorde; de Examenblad-documenten zijn examenreferenties, geen gemeenschappelijk V4–V6-lesplan. De schoolmethode en het leerlingprofiel blijven leidend.`,
    '',
    '# Bronnen',
    ...guidance.sources.map(item=>`${item.labelNl||item.labelEn}: ${item.url}`)
  ].join('\n');
  const sourceReferences=netherlandsBiologyStageSources(normalized);
  return Object.freeze({
    id:`biology-nl-${grade.toLowerCase()}-${String(topicKey)}-lesson`,
    title:lesson.title,
    summary:`${lesson.title}. Originele Nederlandstalige Biologie-/natuurwetenschapsles voor ${label}, met voorbeeld, onderzoek en oefening.`,
    body,language:'nl',sourceLanguage:'nl',
    sourceStatus:'dutch-original-general-learning',
    curriculumCompletion:'general-learning-goals',
    learningProgression:progression,
    source:sourceReferences[0],sourceReferences,
    trackDependent:progression.trackDependent,
    examReference:progression.examReference
  });
}
