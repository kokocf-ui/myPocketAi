#!/usr/bin/env node
// Authored Dutch-language practice packs for the Netherlands native subject
// Nederlands. These are original, advisory activities, not official annual
// syllabi, approved textbooks, compulsory reading lists or examination papers.
import {mkdir,readFile,writeFile} from 'node:fs/promises';
import {NETHERLANDS_EDUCATION_SOURCES} from '../education_netherlands_path.mjs';
import {NATIONAL_PACK_PARTS,packVersion} from './build_literature_national_packs.mjs';

const ROOT=new URL('../public/education/literature/authored/NL/',import.meta.url);
const BASE_LABELS=[
 'Eigen oefenset · onafhankelijke beoordeling in afwachting',
 'Leerdoel',
 'Origineel voorbeeld',
 'Uitwerking',
 'Oefeningen',
 'Test jezelf',
 'Eigen oefenmateriaal; geen officiële toets, jaarprogramma of verplichte leeslijst.',
 'Stap voor stap',
 'Antwoorden en aandachtspunten'
];
const PARTS={
 parcurs:{title:'Leesdoel, taal en verhaal',focus:'Een lezer gebruikt luisteren, lezen, spreken en schrijven samen: je kiest een doel, merkt iets op en bespreekt of noteert wat je wilt begrijpen.'},
 intelegere:{title:'Tekstbegrip: feiten, volgorde en vragen',focus:'Haal informatie uit de tekst, zet gebeurtenissen in volgorde en onderscheid wat er staat van wat je alleen vermoedt.'},
 narativ:{title:'Verhaal: personage, probleem en verandering',focus:'Volg wie iets wil, welke hindernis ontstaat en wat er verandert. Onderbouw je uitleg met een concrete aanwijzing uit het verhaal.'},
 poezie:{title:'Poëzie: klank, beeld en betekenis',focus:'Lees de versregels aandachtig. Let op klank, herhaling en beeldspraak; leg uit welk effect je leest, zonder één interpretatie als de enige juiste te presenteren.'},
 dialog:{title:'Gesprek: luisteren, reageren en doorvragen',focus:'Een goed gesprek sluit aan op de ander. Luister naar de vraag, reageer duidelijk en stel een vervolgvraag als informatie ontbreekt.'},
 vocabular:{title:'Woordenschat: betekenis in context',focus:'Leid de betekenis van een woord af uit de zinnen eromheen. Controleer je vermoeden met een woordenboek of een andere betrouwbare bron.'},
 exprimare:{title:'Taalbeschouwing: formuleren en taalverzorging',focus:'Bekijk hoe woordkeuze, zinsbouw, spelling en leestekens de betekenis beïnvloeden. Verbeter een zin en leg uit welke aanwijzing je gebruikte.'},
 redactare:{title:'Schrijven: doel, publiek en herziening',focus:'Bepaal voor wie je schrijft en waarom. Orden je ideeën, geef passende details en lees je tekst terug op begrijpelijkheid en taalverzorging.'},
 interpretare:{title:'Literatuur: leeservaring, perspectief en bewijs',focus:'Beschrijf eerst wat je werkelijk in een literaire tekst waarneemt. Formuleer daarna een mogelijke betekenis en steun die met tekstbewijs.'},
 verificare:{title:'Toepassen: bronnen, lezen en reflecteren',focus:'Controleer wie informatie maakte, waar en wanneer die verscheen en wat de tekst wel of niet zegt. Maak zichtbaar waar een antwoord op gebaseerd is.'}
};
const YEARS=[
 {grade:'G2',stage:'beginner',school:'Groep 2',band:'primary-young',focus:'Verhalen navertellen, naar elkaar luisteren en woorden, klanken en zinnen verkennen.',a:'Mila',b:'Pim',place:'de schooltuin',book:'een verhaal over de maan',object:'een blauwe veer',goal:'een prentenboek aan Pim laten zien',problem:'de wind blaast de bladwijzer uit het boek',resolution:'zoeken ze de bladwijzer terug',word:'aandachtig',meaning:'met je aandacht bij wat je leest of hoort',wordClue:'Mila stopt na elke zin even en kijkt goed naar het plaatje',grammar:{focus:'hoofdletter en punt',wrong:'mila leest het verhaal',right:'Mila leest het verhaal.',change:'de hoofdletter aan het begin en de punt aan het einde',rule:'Een geschreven zin begint met een hoofdletter en eindigt met een passend leesteken.'},poem:['De maan kijkt naar de tuin,','een veer danst in de wind.','Pim leest een kleine zin,','en Mila lacht: “Ik vind…”'],poemDetail:'de maan en een veer in de wind',dialogAsk:'Zullen we het verhaal over de maan samen lezen?',dialogReply:'Ja. Ik wil eerst weten waar de maan naartoe reist.',dialogNext:'Dan zoeken we die plek in het boek.',recommendation:'de maan reist in het verhaal verder dan verwacht'},
 {grade:'G3',stage:'beginner',school:'Groep 3',band:'primary-young',focus:'Vlotter lezen, de hoofdgedachte navertellen en zinnen zorgvuldig opbouwen.',a:'Sara',b:'Mo',place:'de buurtbibliotheek',book:'een verhaal over een verdwaalde hond',object:'een kaartje met een telefoonnummer',goal:'de weg naar de leeshoek vinden',problem:'op de plattegrond ontbreken twee straatnamen',resolution:'vergelijken ze de plattegrond met de borden in de straat',word:'volgorde',meaning:'de plaats waarin gebeurtenissen na elkaar gebeuren',wordClue:'Eerst opent Sara de kaart, daarna kijkt Mo naar de straatnaamborden',grammar:{focus:'onderwerp en persoonsvorm',wrong:'Sara en Mo zoekt de leeshoek',right:'Sara en Mo zoeken de leeshoek.',change:'zoekt wordt zoeken, omdat twee personen samen het onderwerp zijn',rule:'Bij het onderwerp “Sara en Mo” hoort hier de meervoudsvorm “zoeken”.'},poem:['Een bord wijst naar het plein,','een kaartje naar de straat.','Wie leest en rustig kijkt,','weet waar de weg heen gaat.'],poemDetail:'een bord, een kaartje en een straat',dialogAsk:'Zullen we de kaart samen bekijken?',dialogReply:'Ja. Ik wil eerst weten welke straatnaam ontbreekt.',dialogNext:'Daarna vergelijken we de route met de borden.',recommendation:'de hond vindt met hulp de weg naar huis'},
 {grade:'G4',stage:'beginner',school:'Groep 4',band:'primary-young',focus:'Verhalen en informatieve teksten vergelijken en taalkeuzes uitleggen.',a:'Noor',b:'Jens',place:'het plein naast de school',book:'een verhaal over een oude vuurtoren',object:'een foto van de kust',goal:'een passende titel voor een verhaal kiezen',problem:'de eerste titel vertelt al hoe het verhaal eindigt',resolution:'bedenken ze een titel die nieuwsgierig maakt zonder de afloop weg te geven',word:'tegenstelling',meaning:'een verschil tussen twee dingen of ideeën',wordClue:'Op de foto is de zee rustig, maar in het verhaal woedt een storm',grammar:{focus:'werkwoord in de verleden tijd',wrong:'Gisteren fietst Noor naar het plein',right:'Gisteren fietste Noor naar het plein.',change:'fietst wordt fietste, omdat “gisteren” naar een gebeurtenis in het verleden verwijst',rule:'Kies de werkwoordsvorm die past bij de tijd waarin de gebeurtenis plaatsvond.'},poem:['De vuurtoren houdt de wacht,','de kust is stil en groot.','Een golf schrijft op het zand,','en wist haar eigen woord.'],poemDetail:'de vuurtoren die bij de kust de wacht houdt',dialogAsk:'Welke titel past bij het verhaal over de vuurtoren?',dialogReply:'Ik kies nog niet; de eerste titel verklapt het einde.',dialogNext:'Laten we eerst zoeken naar een detail uit het begin.',recommendation:'de vuurtoren blijft ook bij storm een herkenningspunt'},
 {grade:'G5',stage:'beginner',school:'Groep 5',band:'primary-older',focus:'Hoofd- en bijzaken herkennen, informatie samenvatten en een eigen leesreactie onderbouwen.',a:'Yara',b:'Daan',place:'de mediatheek',book:'een verhaal over een geheime doorgang',object:'een lijst met drie aanwijzingen',goal:'een korte samenvatting voor de klas schrijven',problem:'de lijst bevat één detail dat niet in het verhaal staat',resolution:'controleren ze iedere aanwijzing in de tekst voordat ze schrijven',word:'afleiden',meaning:'met aanwijzingen iets begrijpen dat niet letterlijk wordt verteld',wordClue:'Niemand zegt dat de deur oud is, maar de roest en losse verf geven dat aan',grammar:{focus:'zin met een bijzin en leesteken',wrong:'Omdat het verhaal spannend is Yara leest door',right:'Omdat het verhaal spannend is, leest Yara door.',change:'na de vooropgeplaatste bijzin staat een komma en de persoonsvorm staat vóór het onderwerp',rule:'Een bijzin vooraan kan met een komma worden afgesloten; controleer daarna de woordvolgorde in de hoofdzin.'},poem:['Achter het rek begint een gang,','maar niemand weet waarheen.','Een voetstap klinkt heel even,','dan is de stilte weer alleen.'],poemDetail:'een gang achter een rek en een voetstap',dialogAsk:'Welke aanwijzing hoort echt bij de geheime doorgang?',dialogReply:'Ik wil eerst controleren of die in het verhaal staat.',dialogNext:'Goed. Daarna schrijven we alleen wat we kunnen aanwijzen.',recommendation:'de doorgang wordt gevonden door aanwijzingen te vergelijken'},
 {grade:'G6',stage:'beginner',school:'Groep 6',band:'primary-older',focus:'Tekststructuur herkennen, betrouwbare informatie vergelijken en teksten herzien.',a:'Ilias',b:'Fenna',place:'de schoolkrantredactie',book:'een verhaal over een wijk die verandert',object:'twee versies van dezelfde aankondiging',goal:'een nieuwsbericht voor de schoolkrant maken',problem:'de twee aankondigingen noemen verschillende begintijden',resolution:'vragen ze de organisator om bevestiging en vermelden daarna de juiste tijd',word:'betrouwbaar',meaning:'geschikt om op te steunen omdat de informatie controleerbaar is',wordClue:'De aankondiging noemt een maker, datum en plek waar je de informatie kunt navragen',grammar:{focus:'onderwerp en persoonsvorm in het meervoud',wrong:'De redacteuren controleert beide aankondigingen',right:'De redacteuren controleren beide aankondigingen.',change:'controleert wordt controleren, omdat “de redacteuren” meervoud is',rule:'Zoek eerst het onderwerp en stem daarna de persoonsvorm af op enkelvoud of meervoud.'},poem:['De drukpers wacht op nieuws,','de kop staat nog niet vast.','Eerst vragen we het na,','dan krijgt het woord zijn plaats.'],poemDetail:'een wachtende drukpers en een kop die nog niet vaststaat',dialogAsk:'Welke begintijd zetten we in het nieuwsbericht?',dialogReply:'De twee versies spreken elkaar tegen.',dialogNext:'Laten we de organisator om bevestiging vragen.',recommendation:'de redacteuren controleren eerst de informatie'},
 {grade:'G7',stage:'beginner',school:'Groep 7',band:'primary-older',focus:'Perspectief, argumenten en taalvariatie verkennen met steun uit de tekst.',a:'Lotte',b:'Ravi',place:'de leesclub in het buurthuis',book:'een verhaal met twee vertellers',object:'een bladzijde vol kanttekeningen',goal:'uitleggen waarom twee vertellers anders over een gebeurtenis denken',problem:'beide vertellers noemen andere details',resolution:'markeren ze wat ieder wel en niet heeft gezien',word:'nuanceren',meaning:'een uitspraak preciezer maken door verschillen of beperkingen te benoemen',wordClue:'Ravi schrijft niet “de verteller liegt”, maar “de verteller kent maar een deel van het verhaal”',grammar:{focus:'werkwoordsvorm in een zin met een enkelvoudig onderwerp',wrong:'De verteller en de lezer vergelijkt de twee versies',right:'De verteller en de lezer vergelijken de twee versies.',change:'vergelijkt wordt vergelijken, omdat het onderwerp uit twee delen bestaat',rule:'Een onderwerp met twee zelfstandige naamwoorden die met “en” zijn verbonden, vraagt doorgaans om een meervoudige persoonsvorm.'},poem:['Twee ramen zien de straat,','maar geen van beide heel.','De ene toont de regen,','de andere een tafereel.'],poemDetail:'twee ramen die elk een deel van de straat tonen',dialogAsk:'Welke verteller heeft volgens jou gelijk?',dialogReply:'Dat weten we nog niet; allebei vertellen ze maar een deel.',dialogNext:'Laten we hun aanwijzingen naast elkaar leggen.',recommendation:'de twee vertellers geven verschillende maar gedeeltelijke informatie'},
 {grade:'G8',stage:'beginner',school:'Groep 8',band:'primary-older',focus:'Teksten kritisch lezen, argumenten met bewijs steunen en zelfstandig reviseren.',a:'Amira',b:'Timo',place:'de redactie van de schoolpodcast',book:'een verhaal over een verdwenen geluidsopname',object:'een transcript met een ontbrekende regel',goal:'een bespreking maken die ook een andere lezing overweegt',problem:'een belangrijk fragment ontbreekt in het transcript',resolution:'controleren ze de opname en markeren ze wat nog onzeker blijft',word:'onderbouwen',meaning:'een bewering steunen met redenen of bewijs',wordClue:'Timo noemt niet alleen zijn mening, maar wijst ook een zin uit het transcript aan',grammar:{focus:'persoonsvorm in de tegenwoordige tijd',wrong:'De bespreking noemen twee mogelijke lezingen',right:'De bespreking noemt twee mogelijke lezingen.',change:'noemen wordt noemt, omdat “de bespreking” het onderwerp in het enkelvoud is',rule:'Bepaal welk zelfstandig naamwoord het onderwerp is en kies de persoonsvorm die daarbij past.'},poem:['Een stilte op de band,','een regel uit het zicht.','Wie luistert, hoort een spoor,','maar vult het niet met licht.'],poemDetail:'een stilte op de band en een ontbrekende regel',dialogAsk:'Kunnen we de ontbrekende regel al invullen?',dialogReply:'Nee. We weten pas meer als we de opname opnieuw beluisteren.',dialogNext:'Dan noemen we duidelijk wat feit is en wat nog onzeker blijft.',recommendation:'de ontbrekende regel mag niet worden ingevuld zonder de opname'},
 {grade:'V1',stage:'lower',school:'VO · onderbouw · jaar 1',band:'lower-secondary',focus:'Tekstdoel, genre en perspectief herkennen en je uitleg met tekstbewijs ondersteunen.',a:'Evi',b:'Yusuf',place:'de mediatheek van de school',book:'een novelle over een verhuizing',object:'een bericht met twee verschillende koppen',goal:'begrijpen hoe de kop de verwachting van de lezer stuurt',problem:'de kop geeft een stelliger oordeel dan de tekst zelf',resolution:'vergelijken ze de bewoordingen in de kop met de informatie in het artikel',word:'perspectief',meaning:'de positie of invalshoek van waaruit iemand een situatie bekijkt of vertelt',wordClue:'Evi beschrijft wat de verhuizing voor de hoofdpersoon betekent; Yusuf let op wat de buurman ziet',grammar:{focus:'werkwoordsvorm bij een enkelvoudig onderwerp',wrong:'De ik-verteller vertellen het voorval achteraf',right:'De ik-verteller vertelt het voorval achteraf.',change:'vertellen wordt vertelt, omdat “de ik-verteller” enkelvoud is',rule:'Zoek in een hoofdzin de persoonsvorm en controleer of die overeenkomt met het onderwerp.'},poem:['De kop staat in het licht,','de alinea blijft bedaard.','Wie leest wat erna komt,','ziet hoe het oordeel vaart.'],poemDetail:'het verschil tussen een opvallende kop en een rustige alinea',dialogAsk:'Welke kop geeft het artikel het eerlijkst weer?',dialogReply:'De opvallendste kop klinkt zekerder dan de tekst.',dialogNext:'Laten we de beweringen met de alinea vergelijken.',recommendation:'de kop moet worden vergeleken met de onderliggende informatie'},
 {grade:'V2',stage:'lower',school:'VO · onderbouw · jaar 2',band:'lower-secondary',focus:'Bronnen vergelijken, taalvariatie onderzoeken en literaire keuzes interpreteren.',a:'Nika',b:'Omar',place:'de leeszaal van de openbare bibliotheek',book:'een verhaal dat afwisselt tussen heden en herinnering',object:'twee versies van een online bericht',goal:'de betrouwbaarheid en toon van beide berichten vergelijken',problem:'één bericht noemt geen maker of publicatiedatum',resolution:'zoeken ze naar een tweede bron en noteren ze welke informatie bevestigd is',word:'suggestie',meaning:'een betekenis of gedachte die wordt opgeroepen zonder rechtstreeks te worden uitgesproken',wordClue:'De auteur zegt niet dat het personage bang is, maar beschrijft hoe het personage steeds omkijkt',grammar:{focus:'woordvolgorde in een bijzin',wrong:'Omar vraagt zich af waarom kijkt de verteller om',right:'Omar vraagt zich af waarom de verteller omkijkt.',change:'in de bijzin na “waarom” staan onderwerp en werkwoord bij elkaar en staat de persoonsvorm achteraan',rule:'Een indirecte vraag is een bijzin; controleer de woordvolgorde en zet de persoonsvorm op de passende plaats.'},poem:['Een melding noemt een feit,','de datum blijft onzichtbaar.','De tweede stem bevestigt iets,','maar maakt nog niets verklaarbaar.'],poemDetail:'een melding zonder zichtbare datum en een tweede stem',dialogAsk:'Welke bron kunnen we het best gebruiken?',dialogReply:'Dat hangt af van wat de maker en datum laten zien.',dialogNext:'Laten we controleren of een onafhankelijke bron het bericht bevestigt.',recommendation:'de bron mist maker en datum, dus de informatie moet worden gecontroleerd'},
 {grade:'V3',stage:'lower',school:'VO · onderbouw · jaar 3',band:'lower-secondary',focus:'Argumentatie, tekststructuur en literatuur verbinden en bronnen zorgvuldig beoordelen.',a:'Sanne',b:'Bilal',place:'de debatclub van school',book:'een roman over een keuze in een kleine gemeenschap',object:'een schema met bewering, reden en bewijs',goal:'een bewering uit een betoog toetsen aan de genoemde redenen',problem:'de reden ondersteunt maar een deel van de bewering',resolution:'splitsen ze de bewering op en zoeken per deel naar bewijs',word:'tegenargument',meaning:'een reden of bezwaar dat een andere kant van een standpunt laat zien',wordClue:'Bilal noemt eerst een bezwaar tegen de stelling en reageert daarna met een controleerbaar voorbeeld',grammar:{focus:'woordvolgorde in een bijzin met “omdat”',wrong:'Omdat de reden niet bij de bewering past, Sanne vraagt om bewijs',right:'Omdat de reden niet bij de bewering past, vraagt Sanne om bewijs.',change:'na de vooropgeplaatste bijzin staat de persoonsvorm vóór het onderwerp in de hoofdzin',rule:'Wanneer een bijzin vooraan staat, controleer je na de komma de woordvolgorde van de hoofdzin.'},poem:['Een stelling staat vooraan,','een reden loopt ernaast.','Het bewijs maakt de brug,','als het de overkant ook draagt.'],poemDetail:'een stelling, een reden en een brug als beeld voor bewijs',dialogAsk:'Bewijst deze reden de hele bewering?',dialogReply:'Nog niet; hij ondersteunt maar één deel.',dialogNext:'Dan maken we de bewering kleiner en toetsen we ieder deel apart.',recommendation:'de reden ondersteunt slechts een deel van de bewering'},
 {grade:'V4',stage:'medium',school:'VMBO 4 / HAVO 4 / VWO 4',band:'upper-secondary',focus:'Doelgericht lezen, argumenten wegen en literaire interpretaties met bewijs opbouwen.',a:'Lena',b:'Mats',place:'het archief van de schoolbibliotheek',book:'een verhaal over een brief die nooit wordt verstuurd',object:'een aantekening in de kantlijn',goal:'een literaire interpretatie presenteren met passende tekstgegevens',problem:'de aantekening laat twee mogelijke lezingen toe',resolution:'zetten ze beide lezingen naast de passage en benoemen ze de onzekerheid',word:'retorisch',meaning:'gericht op het overtuigend vormgeven van taal voor een bepaald publiek of doel',wordClue:'De schrijver kiest een vraag als opening om de lezer bij het betoog te betrekken',grammar:{focus:'zinsverband en voegwoord',wrong:'Lena vergelijkt de twee lezingen, omdat Mats noteert ook het verschil',right:'Lena vergelijkt de twee lezingen, omdat Mats ook het verschil noteert.',change:'in de bijzin na “omdat” staat de persoonsvorm aan het einde',rule:'In een bijzin staat de persoonsvorm doorgaans achteraan; controleer ook of het voegwoord het verband uitdrukt dat je bedoelt.'},poem:['In de kantlijn staat een vraag,','de brief blijft ongeopend.','Wat niet wordt uitgesproken,','is nog niet vastgesteld.'],poemDetail:'de vraag in de kantlijn en de ongeopende brief',dialogAsk:'Welke lezing verklaart de kantlijn het best?',dialogReply:'Beide kunnen passen; de passage beslist niet alles.',dialogNext:'Laten we per lezing het sterkste tekstbewijs benoemen.',recommendation:'de aantekening ondersteunt twee lezingen maar beslist niet tussen beide'},
  {grade:'V5',stage:'medium',school:'HAVO 5 / VWO 5',band:'upper-secondary',focus:'Stijl, brongebruik en samenhang vergelijken in complexe teksten en literatuur.',a:'Roos',b:'Jamal',place:'de redactieruimte van de schoolkrant',book:'een essay over taal en identiteit',object:'een citaat zonder bronvermelding',goal:'controleren hoe bron, formulering en publiek het betoog beïnvloeden',problem:'het citaat is uit zijn oorspronkelijke context gehaald',resolution:'zoeken ze de volledige passage en vergelijken ze die met de samenvatting',word:'contextualiseren',meaning:'informatie plaatsen in de situatie of omstandigheden die nodig zijn om haar goed te begrijpen',wordClue:'Roos vermeldt wie de uitspraak deed, wanneer en in welke discussie',grammar:{focus:'woordvolgorde in een bijzin',wrong:'Roos onderzoekt hoe haalt de auteur het citaat uit de context.',right:'Roos onderzoekt hoe de auteur het citaat uit de context haalt.',change:'“haalt” staat achteraan in de bijzin na “hoe”',rule:'In een indirecte vraag die met “hoe” begint, staat de persoonsvorm doorgaans achteraan in de bijzin.'},poem:['Een citaat reist alleen,','tot iemand vraagt vanwaar.','De bladzijde geeft geen antwoord,','de context maakt het klaar.'],poemDetail:'een citaat zonder herkomst en een vraag naar de bron',dialogAsk:'Kunnen we dit citaat als bewijs gebruiken?',dialogReply:'Nog niet; we kennen de oorspronkelijke context niet.',dialogNext:'Laten we de volledige passage en de brongegevens terugzoeken.',recommendation:'zonder context en herleidbare bron is het citaat onvoldoende controleerbaar'},

  {grade:'V6',stage:'medium',school:'VWO 6',band:'upper-secondary',focus:'Zelfstandig teksten en literatuur analyseren, interpretaties afwegen en conclusies zorgvuldig formuleren.',a:'Eva',b:'David',place:'de studiezaal van de bibliotheek',book:'een bundel met twee versies van hetzelfde verhaal',object:'een verwijzing naar een eerder hoofdstuk',goal:'een vergelijking presenteren zonder verbanden te verzinnen',problem:'de tekst geeft geen uitsluitsel of de verwijzing opzettelijk is',resolution:'onderbouwen ze de vergelijking met terugkerende motieven en formuleren ze de conclusie voorzichtig',word:'intertekstueel',meaning:'een verband tussen teksten, bijvoorbeeld door verwijzing, herhaling of bewerking',wordClue:'David vergelijkt de terugkerende sleutel met een ander verhaal en noemt de passages waarop hij zich baseert',grammar:{focus:'woordvolgorde en zorgvuldige formulering',wrong:'Het motief bewijst een bewuste verwijzing, hoewel de tekst geeft geen uitsluitsel.',right:'Het motief maakt een verwijzing aannemelijk, hoewel de tekst daarover geen uitsluitsel geeft.',change:'“geeft” staat achteraan in de bijzin na “hoewel”; “bewijst” is afgezwakt omdat de bedoeling onzeker blijft',rule:'In een bijzin na “hoewel” staat de persoonsvorm doorgaans achteraan; stem bovendien de zekerheid van je bewering af op het bewijs.'},poem:['Een motief keert terug,','maar niet met één bewijs.','De lezer ziet verbanden,','en noemt ook wat hij niet weet.'],poemDetail:'een terugkerend motief en de grenzen van wat bewijs kan aantonen',dialogAsk:'Bewijst het terugkerende motief een bewuste verwijzing?',dialogReply:'Het maakt een verband aannemelijk, maar de bedoeling blijft onzeker.',dialogNext:'Laten we de passages vergelijken en de conclusie begrenzen.',recommendation:'het terugkerende motief maakt een verband aannemelijk maar bewijst geen bedoeling'}
];

const LEVEL_NOTE={
 'primary-young':'Werk met korte, concrete voorbeelden. Lees rustig, wijs woorden aan en formuleer antwoorden in eigen woorden.',
 'primary-older':'Vergelijk details en tekstsoorten. Geef bij een conclusie ten minste één aanwijzing uit de tekst.',
 'lower-secondary':'Maak onderscheid tussen letterlijk gegeven informatie, interpretatie en eigen oordeel; verwijs waar mogelijk naar tekstbewijs.',
 'upper-secondary':'Onderbouw interpretaties met controleerbare tekstgegevens en maak expliciet welke conclusie zeker is en welke voorlopig blijft.'
};
const EXERCISE_STEPS={
 beginner:[
  'Lees of beluister het hele voorbeeld rustig voordat je antwoord geeft.',
  'Zoek een woord of zin die bij de vraag past en wijs die aan.',
  'Vertel je antwoord in eigen woorden en controleer het nog een keer.',
  'Vul geen informatie in die niet in het voorbeeld staat.'
 ],
 secondary:[
  'Lees de opdracht en bepaal eerst welk doel of welk begrip centraal staat.',
  'Markeer concrete woorden, tekstgegevens of taalkeuzes die je antwoord kunnen steunen.',
  'Formuleer een antwoord en maak zichtbaar welk bewijs daarbij hoort.',
  'Controleer of je conclusie niet stelliger is dan het beschikbare bewijs.'
 ]
};
function sourceFor(year){
 if(year.stage==='beginner')return {
  source:NETHERLANDS_EDUCATION_SOURCES.dutchPrimaryGoals,
  sourceTitle:`SLO (2026), kerndoelen Nederlands — primair onderwijs, ${year.school}. Eigen oriënterende oefenstof; geen officieel jaarprogramma, goedgekeurd leerboek of verplichte leeslijst. Onafhankelijke pedagogische en taalkundige beoordeling staat nog open.`
 };
 if(year.stage==='lower')return {
  source:NETHERLANDS_EDUCATION_SOURCES.dutchLowerSecondaryGoals,
  sourceTitle:`SLO (2026), kerndoelen Nederlands — onderbouw voortgezet onderwijs, ${year.school}. Scholen vertalen brede doelen naar hun eigen leerjaren; deze originele oefenstof is geen officieel jaarprogramma. Onafhankelijke pedagogische en taalkundige beoordeling staat nog open.`
 };
 return {
  source:NETHERLANDS_EDUCATION_SOURCES.dutchExamPrograms,
  sourceTitle:`SLO (2026), definitieve concept-examenprogramma’s Nederlandse taal en literatuur, ${year.school}; beoogde invoering september 2029. Deze gedeelde, originele oefenset is geen leerweg-specifieke examentraining; actuele examensyllabi staan bij Examenblad. Onafhankelijke pedagogische en taalkundige beoordeling staat nog open.`
 };
}
function samplesFor(y){
 return {
  parcurs:`${y.a} leest ${y.book} in ${y.place}. Daarna kiest ${y.a} één zin die opvalt en bespreekt die met ${y.b}. Ten slotte schrijven ze samen op wat ze nog willen weten.`,
  intelegere:`${y.a} vindt ${y.object} in ${y.place}. Eerst leest ${y.a} de aanwijzing die erbij ligt. Daarna legt ${y.a} ${y.object} op de tafel voor ${y.b}. Samen tekenen ze een kaart van de plek.`,
  narativ:`${y.a} wil ${y.goal}. Onderweg merkt ${y.a} dat ${y.problem}. ${y.a} vraagt ${y.b} om hulp. Samen ${y.resolution}. Aan het einde controleren ze of hun plan heeft gewerkt.`,
  poezie:y.poem.join('\n'),
  dialog:`${y.a}: “${y.dialogAsk}”\n${y.b}: “${y.dialogReply}”\n${y.a}: “${y.dialogNext}”\n${y.b}: “Goed. Daarna schrijven we op wat we hebben ontdekt.”`,
  vocabular:`Het woord “${y.word}” staat in deze uitleg. Een contextaanwijzing is: ${y.wordClue}. Gebruik die aanwijzing om de betekenis te onderzoeken.`,
  exprimare:`Onjuiste versie: “${y.grammar.wrong}”\nVerbeterde versie: “${y.grammar.right}”`,
  redactare:`Bericht aan ${y.b}: “Ik koos ${y.book} voor onze leesgroep. Een idee om te bespreken is: ${y.recommendation}. Ik raad het boek aan aan lezers die graag uitleggen hoe aanwijzingen uit de tekst een interpretatie ondersteunen.”`,
  interpretare:`In ${y.place} legt ${y.a} ${y.object} op de lege stoel naast zich. Wanneer ${y.b} binnenkomt, schuift ${y.a} de stoel iets naar voren. Geen van beiden legt uit waarom.`,
  verificare:`Leesclubbericht: “${y.book} ligt klaar in ${y.place}. Na het lezen noteert iedere deelnemer één feit uit de tekst en één vraag. De aankondiging noemt geen auteur en geen publicatiedatum.”`
 };
}
function lessonFor(y,part){
 const sample=samplesFor(y)[part];
 const type=PARTS[part];
 const young=y.band==='primary-young';
 const steps=EXERCISE_STEPS[young?'beginner':'secondary'];
 const commonExercises=[
  `Lees het voorbeeld nog een keer en wijs de belangrijkste aanwijzing aan.`,
  `Vertel in je eigen woorden wat er gebeurt of wordt bedoeld.`,
  `Kies één woord dat je wilt uitleggen en gebruik de context.`,
  `Schrijf een vervolgvraag die met het voorbeeld te beantwoorden is.`,
  `Controleer of je antwoord past bij de tekst en de opdracht.`
 ];
 let worked='',test=[],answers=[],exercises=commonExercises.slice();
 switch(part){
  case 'parcurs':
   worked=`${y.a} leest een verhaal, kiest een opvallende zin, bespreekt die met ${y.b} en schrijft een vraag op. Zo combineert dit voorbeeld lezen, spreken en schrijven; de precieze leesvoorkeur blijft persoonlijk.`;
   test=[`Wat leest ${y.a}?`,`Welke zin kiest ${y.a}?`,`Met wie bespreekt ${y.a} de zin?`,`Wat schrijven ze ten slotte op?`,`Welk deel van de leeservaring kan voor iedere lezer anders zijn?`];
   answers=[y.book,'Eén zin die opvalt.',y.b,'Wat ze nog willen weten.','De persoonlijke voorkeur of welke zin iemand het meest aanspreekt.'];
   break;
  case 'intelegere':
   worked=`De tekst zegt letterlijk dat ${y.a} ${y.object} in ${y.place} vindt, eerst de aanwijzing leest en het voor ${y.b} neerlegt. Daarna tekenen ze samen een kaart. De reden waarom ze die kaart maken wordt niet uitgelegd.`;
   test=[`Waar vindt ${y.a} ${y.object}?`,`Wat doet ${y.a} eerst?`,`Voor wie legt ${y.a} het voorwerp neer?`,`Wat tekenen ze samen?`,`Waarom tekenen ze de kaart?`];
   answers=[`In ${y.place}.`,'De aanwijzing lezen die erbij ligt.',y.b,'Een kaart van de plek.','Dat staat niet in het fragment; de tekst geeft geen reden.'];
   break;
  case 'narativ':
   worked=`Het verhaal begint met een doel: ${y.a} wil ${y.goal}. De hindernis is ${y.problem}; daarna vraagt ${y.a} ${y.b} om hulp. De afloop is dat ze samen ${y.resolution}.`;
   test=[`Wat wil ${y.a} bereiken?`,`Welke hindernis ontstaat?`,`Aan wie vraagt ${y.a} hulp?`,`Wat doen ze samen?`,`Welke gebeurtenis laat zien dat het plan gewerkt heeft?`];
   answers=[y.goal,y.problem,y.b,y.resolution,'Aan het einde controleren ze of hun plan heeft gewerkt.'];
   break;
  case 'poezie':
   worked=`Het gedicht bestaat uit ${y.poem.length} versregels. Een concreet beeld is ${y.poemDetail}. De regels kunnen een sfeer oproepen, maar een persoonlijke interpretatie moet aansluiten op woorden die werkelijk in het gedicht staan.`;
   test=[`Hoeveel versregels heeft het voorbeeld?`,`Welk concreet beeld wordt genoemd?`,`Welke woorden helpen jou de sfeer te beschrijven?`,`Welke mogelijke betekenis lees jij in het gedicht?`,`Welk woord of beeld ondersteunt jouw uitleg?`];
   answers=[`${y.poem.length} versregels.`,y.poemDetail,'Een eigen antwoord met ten minste één passend woord of beeld uit het gedicht.','Een eigen, mogelijke interpretatie; meer dan één uitleg kan verdedigbaar zijn.','Een letterlijk woord of beeld uit het gedicht dat bij de interpretatie past.'];
   break;
  case 'dialog':
   worked=`${y.a} stelt een vraag over ${y.book}; ${y.b} reageert en noemt wat eerst besproken moet worden. Daarna doet ${y.a} een vervolgstap voor. De sprekers luisteren op elkaar en bouwen het gesprek op.`;
   test=[`Wie stelt de eerste vraag?`,`Waarover gaat de vraag?`,`Wat wil ${y.b} eerst doen?`,`Wat stelt ${y.a} daarna voor?`,`Noem een passende vervolgvraag.`];
   answers=[y.a,y.book,y.dialogReply.replace(/^Ja\. /,''),y.dialogNext,'Een open vraag die helpt om de tekst of het voorstel beter te begrijpen.'];
   break;
  case 'vocabular':
   worked=`Het voorbeeld geeft bij het woord “${y.word}” een aanwijzing: ${y.wordClue}. Daarmee kun je de betekenis ${y.meaning} afleiden. Controleer daarna of die uitleg in de hele zin past.`;
   test=[`Welk woord wordt uitgelegd?`,`Welke contextaanwijzing staat erbij?`,`Wat betekent “${y.word}” hier?`,`Welk hulpmiddel kan de betekenis verder controleren?`,`Schrijf zelf een zin met “${y.word}”.`];
   answers=[y.word,y.wordClue,`${y.meaning}.`,'Een woordenboek of een tweede betrouwbare bron.','Een eigen zin waarin de betekenis van het woord duidelijk past.'];
   break;
  case 'exprimare':
   worked=`De juiste versie is “${y.grammar.right}” omdat ${y.grammar.rule.toLowerCase()} In deze oefening verandert ${y.grammar.change}. Lees na het verbeteren de hele zin om te controleren of de betekenis behouden blijft.`;
   test=[`Welke versie is correct?`,`Wat verandert er tussen de twee versies?`,`Welke regel helpt bij deze verbetering?`,`Schrijf een nieuwe zin waarin je dezelfde regel toepast.`,`Waarom lees je de volledige zin na het verbeteren?`];
   answers=[y.grammar.right,y.grammar.change,y.grammar.rule,'Een eigen correcte zin waarin dezelfde regel zichtbaar is.','Om te controleren of de formulering klopt en de bedoelde betekenis behouden blijft.'];
   exercises=[`Verbeter de eerste versie met de regel: ${y.grammar.focus}.`,`Leg uit waarom de verbeterde versie past.`,`Maak zelf een tweede voorbeeld van ${y.grammar.focus}.`,'Lees beide zinnen hardop en luister naar het verschil.','Controleer hoofdletters, spelling en leestekens in je eigen voorbeeld.'];
   break;
  case 'redactare':
   worked=`Het bericht is aan ${y.b} gericht en noemt ${y.book}. De schrijver noemt als bespreekpunt: ${y.recommendation}. Zo herkent de lezer zowel de doelgroep als een eigen leesreactie.`;
   test=[`Aan wie is het bericht gericht?`,`Voor welk doel is het geschreven?`,`Welk boek koos ${y.a}?`,`Welk idee wil de schrijver bespreken?`,`Welke wijziging kan het bericht nog duidelijker maken?`];
   answers=[y.b,'Om de keuze voor een leesgroep toe te lichten en het boek aan te bevelen.',y.book,y.recommendation,'Een eigen voorstel, bijvoorbeeld de aanbeveling aanvullen met een concreet tekstbewijs.'];
   exercises=['Markeer in het voorbeeld het doel en de beoogde lezer.','Onderstreep de reden die de schrijver geeft.','Schrijf een eigen aanbeveling van drie samenhangende zinnen.','Vervang één vaag woord door een preciezer woord.','Lees je tekst na alsof je de beoogde lezer bent.'];
   break;
  case 'interpretare':
   worked=`Zeker is dat ${y.a} ${y.object} op de lege stoel legt en de stoel naar voren schuift wanneer ${y.b} binnenkomt. Waarom ${y.a} dat doet, staat er niet bij. Een interpretatie is dus mogelijk, maar moet als mogelijkheid worden geformuleerd.`;
   test=[`Wat legt ${y.a} op de stoel?`,`Wat gebeurt er als ${y.b} binnenkomt?`,`Welke feiten zijn zeker?`,`Waarom legt ${y.a} het voorwerp daar?`,`Welk extra detail zou jouw interpretatie helpen toetsen?`];
   answers=[y.object,`${y.a} schuift de stoel iets naar voren.`,`Dat ${y.a} het voorwerp neerlegt, ${y.b} binnenkomt en de stoel wordt verschoven.`,'Dat wordt niet verteld; er zijn meerdere mogelijke verklaringen.','Een eigen antwoord, bijvoorbeeld wat de personages zeggen of wat eerder in het verhaal gebeurde.'];
   exercises=['Markeer eerst alleen handelingen die letterlijk worden verteld.','Bedenk twee verschillende verklaringen voor de handeling.','Kies voor elke verklaring één tekstaanwijzing.','Bespreek welke informatie ontbreekt.','Formuleer een voorzichtige interpretatie met “mogelijk” of “misschien”.'];
   break;
  case 'verificare':
   worked=`De aankondiging zegt dat ${y.book} in ${y.place} klaarligt en dat deelnemers één feit en één vraag noteren. Auteur en publicatiedatum ontbreken. De aankondiging bewijst dus niet wie de tekst schreef of wanneer die verscheen.`;
   test=[`Waar ligt het boek klaar?`,`Wat noteert iedere deelnemer na het lezen?`,`Welke twee brongegevens ontbreken?`,`Hoe kun je de auteur of datum controleren?`,`Noem één feit en één vraag die je uit de aankondiging kunt halen.`];
   answers=[`In ${y.place}.`,'Eén feit uit de tekst en één vraag.','De auteur en de publicatiedatum.','Controleer het boek, de oorspronkelijke publicatie of een betrouwbare catalogus.','Een feit: het boek ligt klaar op de genoemde plek. Een vraag: wie schreef het of wanneer verscheen het?'];
   exercises=['Omcirkel informatie die letterlijk in de aankondiging staat.','Zet een ster bij gegevens die ontbreken.','Bedenk welke primaire bron je zou raadplegen.','Schrijf één feit en één open vraag op.','Leg uit waarom ontbrekende gegevens niet zelf mogen worden ingevuld.'];
   break;
 }
 const theory=`${type.focus} ${LEVEL_NOTE[y.band]} Gekozen oefenfocus voor dit zelfgeschreven materiaal: ${y.focus} Dit is geen vastgestelde leerstofvolgorde voor ${y.school}.`;
 return {
  title:part==='exprimare'?`${type.title}: ${y.grammar.focus}`:type.title,
  theory,
  sample,
  worked,
  exercises,
  test,
  steps,
  answers
 };
}
function makePack(y){
 const source=sourceFor(y);
 const chapters={};
 for(const part of NATIONAL_PACK_PARTS){
  if(!PARTS[part])throw Error('Unexpected national Literature part: '+part);
  const key=`eu-year-nl-${y.stage}-${y.grade.toLowerCase()}-${part}`;
  chapters[key]={nl:lessonFor(y,part)};
 }
 const pack={
  schema:'mypocket-literature-authored/v2',country:'NL',stage:y.stage,grade:y.grade,
  version:'',source:source.source,sourceTitle:source.sourceTitle,
  status:'original-material-review-pending',sourceLanguage:'nl',
  labels:BASE_LABELS.map((label,index)=>index===0?`${label} · ${y.school}`:label),
  chapters
 };
 pack.version=packVersion(pack);
 return pack;
}
function serialized(pack){return JSON.stringify(pack,null,1)+'\n'}
const write=process.argv.includes('--write');
await mkdir(ROOT,{recursive:true});
for(const year of YEARS){
 const path=new URL(`nl-${year.grade.toLowerCase()}.json`,ROOT);
 const expected=serialized(makePack(year));
 const actual=await readFile(path,'utf8').catch(()=>null);
 if(actual===expected)continue;
 if(!write)throw Error(`Dutch Literature pack missing or stale: ${year.grade} (run node scripts/build_literature_netherlands_packs.mjs --write)`);
 await writeFile(path,expected);
}
console.log((write?'Built ':'Verified ')+YEARS.length+' Dutch Literature school packs (10 original lessons each; G1 is maintained separately).');
