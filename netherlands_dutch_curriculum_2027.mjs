// Original Dutch-language study lessons for the Netherlands Education routes.
// The annual plans use Dutch school-year labels and broad national learning
// goals; they are not claims that every school follows one mandatory book order.
import {
  NETHERLANDS_CHEMISTRY_CURRICULUM_SOURCES,
  netherlandsChemistryLessonAdaptation,
  netherlandsChemistryLessonProgression,
  netherlandsChemistryStageSources,
  netherlandsChemistryYearGuidance
} from './netherlands_chemistry_progression_2027.mjs';
import {
  NETHERLANDS_BIOLOGY_CURRICULUM_SOURCES,
  NETHERLANDS_BIOLOGY_STAGE_GUIDANCE_2027,
  NETHERLANDS_BIOLOGY_UPPER_TRACKS_2027,
  NETHERLANDS_BIOLOGY_YEAR_TOPIC_PLANS,
  netherlandsBiologyPackLesson,
  netherlandsBiologyStageSources
} from './netherlands_biology_progression_2027.mjs';
export {NETHERLANDS_BIOLOGY_STAGE_GUIDANCE_2027,NETHERLANDS_BIOLOGY_UPPER_TRACKS_2027};

export const NETHERLANDS_DUTCH_CURRICULUM_SOURCES = Object.freeze({
  mathPrimary: 'https://www.slo.nl/thema/meer/actualisatie-kerndoelen-examenprogramma/actualisatie-kerndoelen/rekenen-wiskunde/@25212/kerndoelen-primair-onderwijs/',
  mathSecondary: 'https://www.slo.nl/thema/meer/actualisatie-kerndoelen-examenprogramma/actualisatie-kerndoelen/rekenen-wiskunde/@25214/kerndoelen-voortgezet-onderwijs/',
  mathExams: 'https://www.examenblad.nl/2027/vakken/exacte-vakken/wiskunde',
  mathTextbooks: 'https://www.noordhoff.nl/voortgezet-onderwijs/wiskunde/getal-en-ruimte/inhoudsopgaven',
  physicsCore: 'https://www.slo.nl/thema/meer/actualisatie-kerndoelen-examenprogramma/actualisatie-kerndoelen/',
  chemistryCore: 'https://www.slo.nl/kerndoelen/',
  chemistryPrimaryFramework: NETHERLANDS_CHEMISTRY_CURRICULUM_SOURCES.primaryGoals,
  chemistryLowerSecondaryFramework: NETHERLANDS_CHEMISTRY_CURRICULUM_SOURCES.lowerSecondaryGoals,
  chemistryUpperVmboFramework: NETHERLANDS_CHEMISTRY_CURRICULUM_SOURCES.upperVmboGoals,
  chemistryUpperHavoVwoFramework: NETHERLANDS_CHEMISTRY_CURRICULUM_SOURCES.upperHavoVwoGoals,
  chemistryUpperProgrammeUpdate: NETHERLANDS_CHEMISTRY_CURRICULUM_SOURCES.upperProgrammeUpdate,
  chemistryPublisherPathway: NETHERLANDS_CHEMISTRY_CURRICULUM_SOURCES.publisherPathway,
  biologyGeneralGoals: NETHERLANDS_BIOLOGY_CURRICULUM_SOURCES.generalGoals.url,
  biologyMensNature: NETHERLANDS_BIOLOGY_CURRICULUM_SOURCES.mensNature.url,
  biologyPrimaryGoals: NETHERLANDS_BIOLOGY_CURRICULUM_SOURCES.primaryGoals.url,
  biologyLowerSecondaryGoals: NETHERLANDS_BIOLOGY_CURRICULUM_SOURCES.lowerSecondaryGoals.url,
  biologyExamBoard2027: NETHERLANDS_BIOLOGY_CURRICULUM_SOURCES.examBoard2027.url,
  examBoard: 'https://www.examenblad.nl/2027/vakken/exacte-vakken'
});

const lesson = (title, statement, formula, worked, practice, answers, extra = {}) => ({
  title, statement, formula, worked, practice, answers, ...extra
});

// Every school-year entry is a small, authored Dutch lesson, not a translation
// of the Romanian starter bank. Topic order is a usable tutoring sequence; the
// official framework and a school's chosen method remain the final reference.
export const NETHERLANDS_MATH_YEAR_LESSONS = Object.freeze({
  G1: {
    arithmetic: [
      lesson('Tellen tot en met 5 en hoeveelheden vergelijken', 'Tel voorwerpen één voor één en wijs elk voorwerp precies één keer aan. Het laatste telwoord vertelt hoeveel voorwerpen er samen zijn.', '1, 2, 3, 4, 5', 'Leg vier blokken neer. Wijs ze om de beurt aan: één, twee, drie, vier. Er liggen vier blokken.', 'Leg vijf potloden neer en tel ze hardop.', 'Er liggen vijf potloden.'),
      lesson('Getallen één voor één aanwijzen', 'Een telrij heeft een vaste volgorde. Als je bij ieder voorwerp precies één telwoord gebruikt, sla je niets over en tel je niets dubbel.', 'één → twee → drie → vier → vijf', 'Leg drie knopen op tafel. Raak eerst de linker, dan de middelste en daarna de rechter knoop aan terwijl je telt: één, twee, drie.', 'Leg vier blokjes neer. Wijs ieder blokje één keer aan en tel ze.', 'Eén, twee, drie, vier: er zijn vier blokjes.'),
      lesson('Een kleine hoeveelheid verdelen', 'Je kunt een hoeveelheid op verschillende manieren in twee groepjes verdelen. Tel daarna beide groepjes en controleer of je samen nog hetzelfde totaal hebt.', '5 = 2 + 3', 'Leg vijf fiches neer. Schuif er twee naar links en drie naar rechts. Er liggen nog steeds vijf fiches: twee plus drie.', 'Verdeel vijf knopen in twee groepjes en vertel hoeveel er in elk groepje liggen.', 'Bijvoorbeeld twee en drie, of één en vier; samen blijven het vijf knopen.')
    ],
    geometry: [
      lesson('Vormen herkennen', 'Een cirkel heeft geen hoekpunten. Een driehoek heeft drie zijden en drie hoekpunten. Een vierkant heeft vier even lange zijden.', 'driehoek: 3 zijden · vierkant: 4 gelijke zijden', 'Een bord kan rond zijn en een tegel kan vierkant zijn. Kijk naar de rand en tel de hoekpunten.', 'Zoek in de klas iets ronds en iets met vier hoekpunten.', 'Bijvoorbeeld een klok en een boek.'),
      lesson('Ronde en rechte randen vergelijken', 'Een ronde lijn buigt geleidelijk en heeft geen hoekpunt. Rechte zijden ontmoeten elkaar bij hoekpunten; die kun je tellen.', 'cirkel: geen hoekpunten · driehoek: 3 hoekpunten', 'Volg met je vinger eerst de ronde rand van een bord en daarna de rechte randen van een driehoek.', 'Wijs een voorwerp met een ronde rand en een voorwerp met rechte randen aan.', 'Bijvoorbeeld een beker en een boek.'),
      lesson('Vormen samenstellen en beschrijven', 'Vormen kun je naast elkaar leggen om een groter patroon te maken. Beschrijf welke vorm je gebruikt en waar je die neerlegt.', 'cirkel + driehoek + cirkel', 'Leg een driehoek tussen twee cirkels. Het patroon bestaat uit drie vormen en begint en eindigt met een cirkel.', 'Maak een rij met twee verschillende vormen en vertel welke vorm in het midden ligt.', 'Een mogelijk antwoord is: cirkel, vierkant, driehoek; het vierkant ligt in het midden.')
    ],
    measurement: [
      lesson('Lang en kort vergelijken', 'Leg twee voorwerpen met één uiteinde naast elkaar. Het voorwerp dat verder doorloopt, is langer.', 'lengte vergelijken: beginpunten gelijk leggen', 'Leg twee potloden met de punten op één lijn. Het potlood dat verder uitsteekt, is het langst.', 'Welke van twee stroken papier is korter? Leg de uiteinden gelijk.', 'De strook die eerder eindigt, is korter.'),
      lesson('Voorwerpen op lengte ordenen', 'Je kunt meerdere voorwerpen eerlijk ordenen als je ze vanaf hetzelfde beginpunt legt. Vergelijk steeds twee lengtes en controleer de volgorde.', 'kort → middellang → lang', 'Leg drie linten met de linkeruiteinden op één lijn. Het kortste eindigt het eerst; het langste het laatst.', 'Leg drie potloden vanaf dezelfde rand en zet ze van kort naar lang.', 'De volgorde hangt van de potloden af; de beginpunten moeten gelijk liggen.'),
      lesson('Zwaar en licht vergelijken', 'Massa kun je vergelijken door twee voorwerpen op een balans te zetten. De kant die omlaag gaat heeft de grootste massa; grootte alleen bewijst dat niet.', 'balans: zwaardere kant gaat omlaag', 'Een klein metalen voorwerp kan meer massa hebben dan een groter leeg doosje. Een balans vergelijkt ze zonder alleen naar hun grootte te kijken.', 'Vergelijk met een balans twee veilige voorwerpen uit de klas.', 'Noteer welk voorwerp de balans omlaag trekt en beschrijf dat als grotere massa.')
    ]
  },
  G2: {
    arithmetic: [
      lesson('Getallen tot en met 20', 'Een tiental bestaat uit tien eenheden. Je kunt getallen tot twintig voorstellen met één tiental en losse eenheden.', '14 = 10 + 4', 'Leg tien fiches in een volle rij en nog vier ernaast. Samen zijn dat veertien fiches.', 'Laat 17 zien met een tiental en losse fiches.', '17 = 10 + 7.'),
      lesson('Optellen en aftrekken tot 20', 'Je kunt optellen door verder te tellen en aftrekken door terug te tellen. Een tekening of fiches helpen om elke stap zichtbaar te maken.', '12 + 5 = 17 · 17 − 5 = 12', 'Begin met twaalf fiches en voeg er vijf toe. Tel daarna verder: dertien, veertien, vijftien, zestien, zeventien.', 'Er liggen veertien appels en er worden er drie opgegeten. Hoeveel blijven er over?', '14 − 3 = 11 appels.'),
      lesson('Een getal splitsen in tientallen en eenheden', 'Een getal tussen tien en twintig bestaat uit één tiental en een aantal losse eenheden. Door het te splitsen kun je het makkelijker vergelijken.', '18 = 10 + 8', 'Bij achttien liggen tien fiches in een volle groep en acht fiches los. Acht is meer dan vijf, dus achttien is groter dan vijftien.', 'Splits 16 in één tiental en losse eenheden.', '16 = 10 + 6.')
    ],
    geometry: [
      lesson('Patronen en plaats bepalen', 'Een patroon herhaalt een vaste regel. Gebruik woorden als links, rechts, boven, onder en tussen om een plaats precies te beschrijven.', 'rood, blauw, rood, blauw, …', 'In het patroon rood-blauw-rood-blauw is de volgende kleur rood, omdat de twee kleuren steeds afwisselen.', 'Maak een herhalend patroon met twee vormen en beschrijf wat daarna komt.', 'Bijvoorbeeld cirkel-vierkant-cirkel-vierkant; daarna komt een cirkel.'),
      lesson('Zijden en hoekpunten tellen', 'Rechte lijnen vormen zijden en ontmoeten elkaar in hoekpunten. Tel langs de hele rand om een vorm te herkennen.', 'driehoek: 3 · rechthoek: 4 zijden', 'Een driehoek heeft drie zijden en drie hoekpunten. Een rechthoek heeft vier zijden en vier hoekpunten.', 'Teken een vierhoek en tel de zijden en hoekpunten.', 'Een vierhoek heeft vier zijden en vier hoekpunten.'),
      lesson('Een route op een eenvoudig rooster', 'Een rooster bestaat uit rijen en kolommen. Beschrijf een route met richtingwoorden en volg elke stap vanaf het startvak.', 'start → één vak rechts → één vak omhoog', 'Begin linksonder. Ga één vak naar rechts en daarna één vak omhoog; je staat nu diagonaal van het startvak.', 'Kies een startvak en beschrijf een route van twee stappen naar een ander vak.', 'Een antwoord is goed als elke stap en de richting duidelijk zijn.')
    ],
    measurement: [
      lesson('Tijd en inhoud vergelijken', 'Een klok helpt om tijd te meten. Een liter is een maat voor inhoud. Vergelijk eerst met een bekend voorbeeld voordat je schat.', '1 uur = 60 minuten', 'Een activiteit duurt een half uur. Een half uur is 30 minuten.', 'Hoeveel minuten zitten er in een kwartier?', '15 minuten.'),
      lesson('Lengte meten in centimeters', 'Een liniaal begint bij nul. Zet het begin van het voorwerp bij de nulstreep en lees af waar het andere uiteinde staat.', '1 cm = 10 mm', 'Een potlood begint bij 0 cm en eindigt bij 12 cm. De lengte is 12 cm, niet 13 cm omdat je de streepjes telt.', 'Meet een voorwerp dat korter is dan 20 cm en noteer de lengte.', 'Het antwoord hangt van het gemeten voorwerp af; begin bij 0 cm en noteer cm.'),
      lesson('Geldbedragen samenstellen', 'Eurobedragen kun je maken met verschillende munten. Tel de waarden op en controleer of de som precies het gevraagde bedrag is.', '1 euro = 100 cent', 'Twee munten van 50 cent vormen samen één euro. Vier munten van 20 cent vormen 80 cent.', 'Noem twee manieren om 1 euro te maken met munten.', 'Bijvoorbeeld twee munten van 50 cent, of vijf munten van 20 cent.')
    ]
  },
  G3: {
    arithmetic: [lesson('Plaatswaarde tot duizend', 'De plaats van een cijfer bepaalt zijn waarde: eenheden, tientallen en honderdtallen. Splits een getal om het overzichtelijk te maken.', '583 = 500 + 80 + 3', 'In 583 zijn er vijf honderdtallen, acht tientallen en drie eenheden.', 'Splits 426 in honderdtallen, tientallen en eenheden.', '426 = 400 + 20 + 6.')],
    geometry: [lesson('Omtrek van eenvoudige figuren', 'De omtrek is de totale lengte van de rand. Tel alle zijden op en gebruik bij elke lengte dezelfde eenheid.', 'omtrek = som van de zijden', 'Een rechthoek met zijden van 5 cm en 3 cm heeft omtrek 5 + 3 + 5 + 3 = 16 cm.', 'Een vierkant heeft zijden van 4 cm. Wat is de omtrek?', '4 × 4 = 16 cm.')],
    measurement: [lesson('Meten in centimeter en meter', 'Kies een meeteenheid die past bij de lengte. Een meter bestaat uit honderd centimeter.', '1 m = 100 cm', 'Een lint van 2 m en 35 cm is 235 cm lang.', 'Hoeveel centimeter is 3 m en 8 cm?', '308 cm.')],
    statistics: [lesson('Gegevens turven en tellen', 'Verzamel antwoorden, zet gelijke antwoorden bij elkaar en tel de turfstreepjes. Een tabel maakt de aantallen makkelijk te vergelijken.', 'totaal = som van de aantallen', 'Vijf kinderen kiezen appel en drie kiezen peer. Er zijn 5 + 3 = 8 antwoorden.', 'Er zijn 4 stemmen voor rood en 6 voor blauw. Hoeveel stemmen zijn er?', '10 stemmen.')]
  },
  G4: {
    arithmetic: [lesson('Vermenigvuldigen en delen', 'Vermenigvuldigen telt gelijke groepen bij elkaar op. Delen verdeelt een hoeveelheid eerlijk in even grote groepen.', '4 × 6 = 24; 24 : 6 = 4', 'Vier dozen bevatten elk zes appels. Dat zijn 4 × 6 = 24 appels. Verdeel je die over zes kinderen, dan krijgt ieder vier appels.', 'Er zijn 7 zakjes met 8 knikkers. Hoeveel knikkers zijn dat samen?', '7 × 8 = 56 knikkers.')],
    algebra: [lesson('Rekenpatronen beschrijven', 'Een rekenpatroon volgt een vaste stap. Beschrijf de stap in woorden en controleer of die voor elke opeenvolgende term klopt.', '5, 9, 13, 17, …  (+4)', 'Elke term wordt vier groter. Na 17 komt daarom 21.', 'Vul aan: 3, 8, 13, 18, …', '23; er komt steeds 5 bij.')],
    geometry: [lesson('Oppervlakte met vakjes bepalen', 'Oppervlakte vertelt hoeveel vierkante eenheden een vlak bedekken. Een rechthoek kun je in rijen en kolommen verdelen.', 'oppervlakte rechthoek = lengte × breedte', 'Een rechthoek is 6 vakjes lang en 4 vakjes breed. Er zijn 6 × 4 = 24 vakjes.', 'Hoeveel vierkante vakjes bedekken 5 rijen van 3?', '15 vakjes.')],
    measurement: [lesson('Omtrek en eenheden omrekenen', 'Bij omtrek tel je lengtes op. Zet alle lengtes eerst om naar dezelfde eenheid.', '1 km = 1000 m', 'Een route is 1 km en nog 250 m. Dat is 1000 + 250 = 1250 m.', 'Hoeveel meter is 2 km en 40 m?', '2040 m.')]
  },
  G5: {
    arithmetic: [lesson('Breuken als delen van een geheel', 'Een breuk beschrijft gelijke delen. De noemer vertelt in hoeveel gelijke delen het geheel is verdeeld; de teller hoeveel delen je neemt.', '3/4 = drie van vier gelijke delen', 'Een taart is in acht gelijke stukken verdeeld. Vijf stukken zijn samen 5/8 van de taart.', 'Welke breuk is gelijk aan 1/2 als de noemer 8 is?', '4/8.')],
    algebra: [lesson('Onbekende getallen vinden', 'Een vakje kan een onbekend getal voorstellen. Gebruik de omgekeerde bewerking en controleer daarna de oorspronkelijke som.', '□ + 27 = 64', 'Trek 27 van 64 af: □ = 37. Controle: 37 + 27 = 64.', 'Vul in: □ − 18 = 45.', '□ = 63.')],
    geometry: [lesson('Hoeken schatten en meten', 'Een rechte hoek is 90 graden. Een hoek kleiner dan 90° is scherp; een hoek groter dan 90° en kleiner dan 180° is stomp.', 'rechte hoek = 90°', 'Een hoek van 120° is stomp, want 90° < 120° < 180°.', 'Is een hoek van 45° scherp of stomp?', 'Scherp.')],
    measurement: [lesson('Oppervlakte en vierkante eenheden', 'Meet lengte en breedte in dezelfde eenheid. Vermenigvuldig ze om de oppervlakte van een rechthoek te vinden.', 'A = lengte × breedte', 'Een tuin is 8 m lang en 5 m breed. De oppervlakte is 8 × 5 = 40 m².', 'Bereken de oppervlakte van een vloer van 7 m bij 4 m.', '28 m².')],
    statistics: [lesson('Gemiddelde uitrekenen', 'Het gemiddelde verdeelt de som van alle waarden gelijk over het aantal waarden. Controleer of elke waarde dezelfde eenheid heeft.', 'gemiddelde = som ÷ aantal', 'De scores 6, 7 en 8 hebben samen 21 punten. Het gemiddelde is 21 ÷ 3 = 7.', 'Bereken het gemiddelde van 5, 7, 8 en 8.', '(5 + 7 + 8 + 8) ÷ 4 = 7.')]
  },
  G6: {
    arithmetic: [lesson('Kommagetallen vergelijken en rekenen', 'Vergelijk kommagetallen door de cijfers onder elkaar te zetten. Voeg zo nodig nullen toe achter de komma; de waarde verandert daardoor niet.', '2,5 = 2,50', '2,45 is kleiner dan 2,50, want 45 honderdsten is minder dan 50 honderdsten.', 'Bereken 3,75 + 1,8.', '3,75 + 1,80 = 5,55.')],
    algebra: [lesson('Verhoudingen in recepten', 'Een verhouding vergelijkt hoeveelheden. Als alle hoeveelheden met dezelfde factor veranderen, blijft de verhouding gelijk.', '2 : 3 = 4 : 6', 'Voor twee personen is 200 g rijst nodig. Voor vier personen verdubbel je de hoeveelheid: 400 g.', 'Een recept voor 3 personen gebruikt 450 ml melk. Hoeveel is nodig voor 6 personen?', '900 ml.')],
    geometry: [lesson('Inhoud van een balk', 'De inhoud van een balk hangt af van lengte, breedte en hoogte. Meet in dezelfde lengte-eenheid en geef de inhoud in kubieke eenheden.', 'inhoud = lengte × breedte × hoogte', 'Een doos is 5 cm × 3 cm × 2 cm. De inhoud is 30 cm³.', 'Een doos is 4 cm × 4 cm × 3 cm. Wat is de inhoud?', '48 cm³.')],
    measurement: [lesson('Schaal en afstand op een kaart', 'Een schaal vertelt hoeveel de afstand op een kaart in werkelijkheid voorstelt. Gebruik dezelfde eenheden voordat je vermenigvuldigt.', 'schaal 1 : 100 000 betekent 1 cm = 1 km', 'Een route meet 3 cm op een kaart met schaal 1 : 100 000. In werkelijkheid is dat 3 km.', 'Een lijn van 5 cm staat op een kaart met schaal 1 : 50 000. Hoe lang is de echte afstand?', '5 × 0,5 km = 2,5 km.')],
    statistics: [lesson('Mediaan en spreiding', 'Zet de gegevens eerst op volgorde. Bij een even aantal waarden is de mediaan het gemiddelde van de twee middelste waarden.', 'mediaan bij 4 waarden = gemiddelde van waarde 2 en 3', 'Bij 4, 6, 8, 12 is de mediaan (6 + 8) ÷ 2 = 7.', 'Zoek de mediaan van 3, 5, 9, 11, 15.', '9.')]
  },
  G7: {
    arithmetic: [lesson('Procenten als honderdsten', 'Een percentage is een deel van honderd. Schrijf een percentage als breuk of decimaal om ermee te rekenen.', '15% = 15/100 = 0,15', '15% van €80 is 0,15 × 80 = €12.', 'Bereken 12% van €250.', '0,12 × 250 = €30.')],
    algebra: [lesson('Lineaire verbanden in tabellen', 'Bij een lineair verband verandert de uitkomst steeds met hetzelfde bedrag wanneer de invoer één stap groter wordt.', 'y = 3x + 2', 'Bij x = 0, 1, 2 worden de waarden van y: 2, 5, 8. De toename is steeds 3.', 'Gebruik y = 4x + 1 voor x = 3.', 'y = 13.')],
    geometry: [lesson('Driehoeken en hoeksom', 'De drie binnenhoeken van een vlakke driehoek zijn samen 180°. Gebruik dat om een ontbrekende hoek te vinden.', 'α + β + γ = 180°', 'Twee hoeken zijn 48° en 67°. De derde hoek is 180° − 48° − 67° = 65°.', 'Een driehoek heeft hoeken van 35° en 90°. Bereken de derde hoek.', '55°.')],
    statistics: [lesson('Kans en mogelijke uitkomsten', 'Bij een eerlijk toevals-experiment zijn alle uitkomsten even waarschijnlijk. Kans is het aantal gunstige uitkomsten gedeeld door het totaal.', 'P(gebeurtenis) = gunstige uitkomsten / alle uitkomsten', 'Bij een eerlijke dobbelsteen is de kans op een even getal 3/6 = 1/2.', 'Wat is de kans op een getal groter dan 4 bij één worp?', '2/6 = 1/3.')]
  },
  G8: {
    arithmetic: [lesson('Procentuele verandering en terugrekenen', 'Bereken een procentuele verandering ten opzichte van de beginwaarde. Een verschil van 12 op een beginwaarde van 80 is 15%, niet 12%.', 'percentage verandering = verschil ÷ beginwaarde × 100%', 'Een bedrag stijgt van €80 naar €92. De stijging is €12; 12 ÷ 80 × 100% = 15%.', 'Een prijs daalt van €240 naar €204. Hoeveel procent is de daling?', '36 ÷ 240 × 100% = 15%.')],
    algebra: [lesson('Vergelijkingen oplossen', 'Een vergelijking blijft gelijk als je aan beide kanten dezelfde bewerking uitvoert. Werk stap voor stap en controleer de oplossing.', '3x + 5 = 20', 'Trek 5 af: 3x = 15. Deel door 3: x = 5. Controle: 3 × 5 + 5 = 20.', 'Los op: 4x − 7 = 21.', '4x = 28, dus x = 7.')],
    functions: [lesson('Grafieken en formules verbinden', 'Een formule beschrijft hoe een uitkomst afhangt van een invoer. Maak een tabel en teken de bijbehorende punten in een assenstelsel.', 'y = 2x + 1', 'Bij x = 0, 1, 2 hoort y = 1, 3, 5. De punten liggen op één rechte lijn.', 'Bereken y voor x = 4 als y = 3x − 2.', 'y = 10.')],
    geometry: [lesson('Inhoud en oppervlak van ruimtelijke vormen', 'Een ruimtelijke vorm heeft oppervlakken en inhoud. Houd cm² voor oppervlakte en cm³ voor inhoud uit elkaar.', 'inhoud balk = l × b × h', 'Een balk van 6 cm × 2 cm × 3 cm heeft inhoud 36 cm³.', 'Bereken de inhoud van een balk van 5 cm × 4 cm × 2 cm.', '40 cm³.')],
    statistics: [lesson('Diagrammen kritisch lezen', 'Lees titel, assen, schaal en eenheid voordat je gegevens vergelijkt. Een afgeknotte as kan verschillen groter laten lijken.', 'verschil = eindwaarde − beginwaarde', 'Een diagram toont 92 en 108. Het verschil is 108 − 92 = 16, ook als de as pas bij 90 begint.', 'Een grafiek toont 125 en 143. Hoe groot is het verschil?', '18.')]
  },
  V1: {
    algebra: [lesson('Rekenvolgorde', 'Voer bewerkingen uit in de juiste volgorde: eerst haakjes, daarna machten, dan vermenigvuldigen en delen, en ten slotte optellen en aftrekken. Bewerkingen met gelijke voorrang werk je van links naar rechts af.', '5 + 2 × 3 = 11', 'Eerst 2 × 3 = 6. Daarna 5 + 6 = 11. Zonder haakjes is 5 + 2 niet de eerste berekening.', 'Bereken 8 + 3 × 4 en daarna (8 + 3) × 4.', '20 en 44.')],
    geometry: [lesson('Hoeken meten en tekenen', 'Een hoek meet je vanaf één been met de nulstreep van de geodriehoek. Lees de schaal af waar het tweede been de boog kruist.', 'gestrekte hoek = 180°', 'Een hoek van 65° en zijn aangrenzende hoek op een rechte lijn zijn samen 180°. De tweede hoek is 115°.', 'Een aangrenzende hoek is 42°. Hoe groot is de andere hoek op de rechte lijn?', '138°.')],
    statistics: [lesson('Gemiddelde en mediaan vergelijken', 'Het gemiddelde gebruikt alle waarden. De mediaan is de middelste waarde na sorteren en is minder gevoelig voor één uitschieter.', 'gemiddelde = som van waarden ÷ aantal waarden', 'Voor 4, 5, 6, 15 is het gemiddelde 7,5 en de mediaan (5 + 6) ÷ 2 = 5,5.', 'Bereken de mediaan van 2, 7, 9, 12, 15.', '9.')],
    measurement: [lesson('Eenheden en meetnauwkeurigheid', 'Noteer bij een meting altijd de eenheid. Een afgeronde uitkomst is niet nauwkeuriger dan het meetinstrument toelaat.', '1 m = 100 cm; 1 m² = 10 000 cm²', 'Een lengte van 1,25 m is 125 cm. Bij een oppervlakte moet elke dimensie worden omgerekend: 1 m² = 100 cm × 100 cm.', 'Hoeveel vierkante centimeter is 0,5 m²?', '0,5 × 10 000 = 5000 cm².')]
  },
  V2: {
    arithmetic: [lesson('Breuken, decimalen en procenten', 'Breuken, kommagetallen en percentages kunnen dezelfde waarde beschrijven. Kies de vorm die de berekening eenvoudiger maakt.', '3/5 = 0,6 = 60%', 'Een korting van 20% op €75 is 0,20 × 75 = €15. De nieuwe prijs is €60.', 'Schrijf 7/20 als percentage.', '7/20 = 0,35 = 35%.')],
    algebra: [lesson('Verhoudingen en lineaire vergelijkingen', 'Een verhouding verandert evenredig als beide grootheden met dezelfde factor worden vermenigvuldigd. Gebruik een vergelijking om een onbekende waarde te vinden.', 'y = 4x; 3x + 5 = 20', 'Als 4 kaartjes €10 kosten, kost één kaartje €2,50. Acht kaartjes kosten dan €20.', 'Los op: 5x + 3 = 28.', '5x = 25, dus x = 5.')],
    geometry: [lesson('Oppervlakte van driehoeken en parallellogrammen', 'De hoogte staat loodrecht op de gekozen basis. Gebruik niet zomaar een schuine zijde als hoogte.', 'A driehoek = basis × hoogte ÷ 2', 'Een driehoek met basis 10 cm en hoogte 6 cm heeft oppervlakte 10 × 6 ÷ 2 = 30 cm².', 'Bereken de oppervlakte bij basis 8 cm en hoogte 7 cm.', '28 cm².')],
    statistics: [lesson('Kans berekenen met een uitkomstenruimte', 'Maak eerst een overzicht van alle mogelijke uitkomsten. Tel daarna hoeveel uitkomsten bij de gebeurtenis horen.', 'P(E) = aantal gunstige uitkomsten / aantal mogelijke uitkomsten', 'Een zak bevat 3 rode en 2 blauwe knikkers. De kans op rood is 3/5.', 'Een zak bevat 4 groene en 6 gele knikkers. Wat is de kans op geel?', '6/10 = 3/5.')]
  },
  V3: {
    algebra: [lesson('Formules herleiden en oplossen', 'Werk haakjes zorgvuldig uit, verzamel gelijksoortige termen en voer aan beide kanten dezelfde bewerking uit.', '2(x + 3) = 18', 'Werk uit: 2x + 6 = 18. Trek 6 af en deel door 2; x = 6.', 'Los op: 3(x − 2) = 21.', 'x − 2 = 7, dus x = 9.')],
    functions: [lesson('Lineaire functies en richtingscoëfficiënt', 'In een lineaire formule geeft de richtingscoëfficiënt aan hoeveel y verandert wanneer x één groter wordt. Het startgetal is de waarde van y bij x = 0.', 'y = ax + b', 'In y = 2x + 3 is de helling 2 en het startgetal 3. Bij x = 4 is y = 11.', 'Geef helling en startgetal van y = −3x + 5.', 'Helling −3; startgetal 5.')],
    geometry: [lesson('Pythagoras in rechthoekige driehoeken', 'De stelling van Pythagoras geldt alleen voor een rechthoekige driehoek. De hypotenusa ligt tegenover de rechte hoek.', 'a² + b² = c²', 'Met rechthoekszijden 6 cm en 8 cm geldt c² = 36 + 64 = 100, dus c = 10 cm.', 'De rechthoekszijden zijn 9 cm en 12 cm. Bereken de hypotenusa.', 'c² = 81 + 144 = 225, dus c = 15 cm.')],
    statistics: [lesson('Scatterplots en verbanden', 'Een spreidingsdiagram toont paren meetwaarden. Een stijgend patroon wijst op een positief verband, maar bewijst op zichzelf geen oorzaak.', 'correlatie ≠ automatisch causaliteit', 'Als langere oefentijd vaak samengaat met een hogere score, is er een verband. Andere factoren kunnen ook meespelen.', 'Noem één andere factor die een toetsresultaat kan beïnvloeden.', 'Bijvoorbeeld voorkennis, slaap of de moeilijkheid van de toets.')]
  }
});

export const NETHERLANDS_MATH_UPPER_LESSONS = Object.freeze({
  'number-relations': [
    lesson('Verhoudingen en procentuele verandering', 'Gebruik een verhoudingstabel om evenredige grootheden te vergelijken. Een procentuele verandering is het verschil gedeeld door de beginwaarde.', 'procentuele verandering = (nieuw − oud) / oud × 100%', 'Een bedrag stijgt van €80 naar €92. De toename is €12; 12/80 × 100% = 15%.', 'Een prijs daalt van €150 naar €126. Bereken de procentuele daling.', '24/150 × 100% = 16%.'),
    lesson('Exponentiële groei en afname', 'Bij exponentiële verandering wordt een hoeveelheid in elke gelijke periode met dezelfde factor vermenigvuldigd.', 'N(t) = N₀ × gᵗ', 'Een bedrag van €500 groeit jaarlijks met 4%. Na één jaar is het 500 × 1,04 = €520.', 'Een waarde van 200 daalt jaarlijks met 10%. Bereken de factor per jaar.', 'g = 0,90.'),
    lesson('Indexcijfers interpreteren', 'Een index vergelijkt een waarde met een gekozen basiswaarde. De basis krijgt index 100; een index 125 betekent 25% hoger dan de basis.', 'index = waarde / basiswaarde × 100', 'Een index stijgt van 100 naar 108. De waarde is 8% hoger dan in het basisjaar.', 'Wat betekent index 92 ten opzichte van basisjaar 100?', 'De waarde is 8% lager dan in het basisjaar.')
  ],
  measurement: [
    lesson('Eenheden en meetonzekerheid', 'Een meetwaarde bestaat uit een schatting en een onzekerheid. Rond pas af aan het einde en vermeld de gebruikte eenheid.', 'relatieve onzekerheid = absolute onzekerheid / meetwaarde', 'Een lengte is 2,00 ± 0,02 m. De relatieve onzekerheid is 0,02/2,00 = 0,01 = 1%.', 'Bereken de relatieve onzekerheid van 5,0 ± 0,1 cm.', '0,1/5,0 = 0,02 = 2%.'),
    lesson('Schaal, verhouding en model', 'Een schaalmodel bewaart verhoudingen tussen overeenkomstige lengtes. Controleer of de gebruikte schaal dezelfde richting heeft.', 'schaalfactor = modelmaat / werkelijke maat', 'Op schaal 1 : 50 is een muur van 8 m op de tekening 8/50 m = 0,16 m = 16 cm.', 'Een model is 12 cm lang op schaal 1 : 25. Hoe lang is het origineel?', '12 × 25 = 300 cm = 3 m.'),
    lesson('Afronden en significante cijfers', 'Het aantal significante cijfers geeft aan hoe precies een meetwaarde is vastgelegd. Houd tussenstappen volledig om extra afrondfouten te voorkomen.', 'afronden op 3 significante cijfers', '12,846 wordt op drie significante cijfers 12,8, omdat het volgende cijfer 4 is.', 'Rond 0,007856 af op drie significante cijfers.', '0,00786.')
  ],
  geometry: [
    lesson('Goniometrie in rechthoekige driehoeken', 'Koppel de hoek aan de overstaande, aanliggende en schuine zijde. Gebruik sinus, cosinus of tangens volgens de gegeven zijden.', 'sin α = overstaande zijde / hypotenusa', 'Bij α = 30° en hypotenusa 10 cm is de overstaande zijde 10 × sin 30° = 5 cm.', 'Een rechte driehoek heeft hypotenusa 12 cm en α = 35°. Bereken de overstaande zijde.', '12 × sin 35° ≈ 6,9 cm.'),
    lesson('Cirkels en booglengte', 'Een centrale hoek bepaalt welk deel van de omtrek de boog beslaat. Gebruik graden als fractie van 360°.', 'booglengte = (hoek / 360°) × 2πr', 'Bij r = 6 cm en hoek 60° is de booglengte (60/360) × 12π = 2π cm.', 'Bereken de boog bij r = 9 cm en een hoek van 120°.', '(120/360) × 18π = 6π cm.'),
    lesson('Ruimtelijke meetkunde', 'Kies een doorsnede of ontleed een lichaam in eenvoudige vormen. Maak zichtbaar welke lengtes, oppervlakken en volumes worden opgeteld.', 'volume cilinder = πr²h', 'Een cilinder met r = 2 cm en h = 5 cm heeft volume 20π cm³.', 'Bereken het volume voor r = 3 cm en h = 4 cm.', '36π cm³.')
  ],
  algebra: [
    lesson('Algebraïsche uitdrukkingen herleiden', 'Werk haakjes uit en voeg alleen gelijksoortige termen samen. Controleer de uitkomst door een waarde voor de variabele in te vullen.', 'a(x + b) = ax + ab', '3(2x − 4) + x = 6x − 12 + x = 7x − 12.', 'Herleid 2(3x + 5) − 4x.', '6x + 10 − 4x = 2x + 10.'),
    lesson('Kwadratische vergelijkingen', 'Breng een kwadratische vergelijking in standaardvorm. Factoriseren werkt alleen wanneer de factoren de oorspronkelijke uitdrukking opleveren.', 'x² − 5x + 6 = 0', 'Factoriseer: (x − 2)(x − 3) = 0. Dus x = 2 of x = 3.', 'Los op: x² − 7x + 12 = 0.', '(x − 3)(x − 4) = 0; x = 3 of x = 4.'),
    lesson('Exponentiële vergelijkingen', 'Bij een exponentiële vergelijking staat de onbekende in de exponent. Gebruik gelijke grondtallen of logaritmen en controleer de gevonden oplossing.', 'aˣ = b ⇒ x = logₐ(b)', '2ˣ = 16. Omdat 16 = 2⁴, volgt x = 4.', 'Los op: 3ˣ = 81.', '81 = 3⁴, dus x = 4.')
  ],
  functions: [
    lesson('Lineaire functies en snijpunten', 'Een lineaire functie heeft een constante helling. Een snijpunt met een as vind je door de andere coördinaat nul te maken.', 'f(x) = ax + b', 'Bij f(x) = 2x − 6 is het nulpunt 2x − 6 = 0, dus x = 3.', 'Bepaal het nulpunt van f(x) = 5x + 10.', '5x + 10 = 0, dus x = −2.'),
    lesson('Exponentiële functies', 'Een exponentiële functie heeft een vaste groeifactor per stap. De grafiek is niet recht en de beginwaarde is f(0).', 'f(x) = b × gˣ', 'Bij f(x) = 80 × 1,05ˣ is de beginwaarde 80 en de groeifactor 1,05.', 'Wat is de beginwaarde en groeifactor van f(x) = 240 × 0,8ˣ?', 'Beginwaarde 240; groeifactor 0,8 (afname van 20% per stap).'),
    lesson('Functies vergelijken met tabellen en grafieken', 'Een tabel geeft losse functiewaarden; een grafiek toont het verloop. Vergelijk domein, schaal en assen voordat je conclusies trekt.', 'gemiddelde verandering = Δy / Δx', 'Van (1, 4) naar (5, 12) is de gemiddelde verandering (12 − 4)/(5 − 1) = 2.', 'Bereken de gemiddelde verandering tussen (2, 7) en (6, 19).', '(19 − 7)/(6 − 2) = 3.')
  ],
  statistics: [
    lesson('Normale verdeling en z-scores', 'Bij een normale verdeling liggen veel waarnemingen rond het gemiddelde. Een z-score geeft aan hoeveel standaardafwijkingen een waarde van het gemiddelde afligt.', 'z = (x − μ) / σ', 'Bij μ = 70, σ = 8 en x = 86 is z = (86 − 70)/8 = 2.', 'Bereken z voor x = 54, μ = 60 en σ = 3.', 'z = (54 − 60)/3 = −2.'),
    lesson('Steekproef en representativiteit', 'Een steekproef moet de onderzochte groep zo goed mogelijk weerspiegelen. Een grote steekproef helpt, maar een systematische selectiefout blijft een probleem.', 'steekproeffractie = aantal geselecteerden / populatie', 'Een online enquête onder alleen sportclubleden is geen representatieve steekproef van alle inwoners.', 'Noem een betere manier om leerlingen op een school te bevragen.', 'Kies willekeurig leerlingen uit alle leerjaren en klassen.'),
    lesson('Correlatie en regressielijn', 'Een regressielijn vat een lineair verband samen. Een correlatie toont samenhang, maar bewijst niet dat de ene variabele de andere veroorzaakt.', 'ŷ = a + bx', 'Als b = 1,5, hangt een toename van x met één eenheid in het model samen met 1,5 eenheid hogere ŷ.', 'Wat betekent een negatieve richtingscoëfficiënt in dit model?', 'De voorspelde y daalt gemiddeld als x toeneemt.')
  ],
  trigonometry: [
    lesson('Sinus- en cosinusregel', 'Gebruik de sinusregel wanneer een zijde en de overstaande hoek bekend zijn. Gebruik de cosinusregel wanneer twee zijden en de ingesloten hoek bekend zijn.', 'a/sin A = b/sin B; c² = a² + b² − 2ab cos C', 'Met a = 5, b = 7 en C = 60° is c² = 25 + 49 − 70 × 0,5 = 39.', 'Bereken c voor a = 4, b = 6 en C = 90°.', 'c² = 16 + 36 = 52, dus c = √52 ≈ 7,21.'),
    lesson('Goniometrische functies en periode', 'Een goniometrische functie herhaalt haar waarden periodiek. Lees amplitude, periode en verschuiving af uit de formule of grafiek.', 'y = A sin(Bx); periode = 2π / |B|', 'Voor y = 3 sin(2x) is de amplitude 3 en de periode π.', 'Wat zijn amplitude en periode van y = 2 cos(4x)?', 'Amplitude 2; periode 2π/4 = π/2.'),
    lesson('Hoeken en eenheidscirkel', 'De eenheidscirkel koppelt een hoek aan de coördinaten (cos α, sin α). Let erop of de hoek in graden of radialen staat.', '180° = π radialen', '90° is π/2 radialen. Op de eenheidscirkel hoort daarbij het punt (0, 1).', 'Zet 60° om naar radialen.', '60° × π/180° = π/3.')
  ],
  analysis: [
    lesson('Afgeleide als helling', 'De afgeleide beschrijft de momentane verandering. Bepaal eerst de afgeleide functie en vul daarna de gevraagde x-waarde in.', 'd/dx (xⁿ) = n xⁿ⁻¹', 'Voor f(x) = x² + 3x geldt f′(x) = 2x + 3; bij x = 2 is de helling 7.', 'Bepaal de afgeleide van f(x) = 3x² − 4x.', 'f′(x) = 6x − 4.'),
    lesson('Optimaliseren met een afgeleide', 'Een binnenste maximum of minimum kan optreden waar de afgeleide nul is. Controleer daarna het tekenverloop of de tweede afgeleide.', 'f′(x) = 0', 'Voor f(x) = −x² + 6x is f′(x) = −2x + 6. De kritieke waarde is x = 3; de parabool opent omlaag.', 'Vind de kritieke waarde van f(x) = x² − 8x + 3.', 'f′(x) = 2x − 8 = 0, dus x = 4.'),
    lesson('Integraal als oppervlakte en accumulatie', 'Een bepaalde integraal telt kleine bijdragen op. De betekenis hangt af van de grootheid onder de grafiek en de eenheden.', '∫ₐᵇ f(x) dx', 'De oppervlakte onder y = 2 tussen x = 0 en x = 3 is 2 × 3 = 6.', 'Bereken ∫₀² 3 dx.', 'De oppervlakte is 3 × 2 = 6.')
  ],
  discrete: [
    lesson('Combinaties tellen', 'Gebruik de productregel wanneer keuzes na elkaar onafhankelijk zijn. Gebruik combinaties wanneer de volgorde niet meetelt.', 'C(n,k) = n! / (k!(n−k)!)', 'Uit vijf leerlingen kies je twee vertegenwoordigers: C(5,2) = 10 paren.', 'Hoeveel paren kun je kiezen uit zes personen?', 'C(6,2) = 15.'),
    lesson('Kans met onafhankelijke gebeurtenissen', 'Bij onafhankelijke gebeurtenissen vermenigvuldig je de kansen voor een reeks uitkomsten. Controleer of de gebeurtenissen werkelijk onafhankelijk zijn.', 'P(A en B) = P(A) × P(B)', 'Twee keer kop bij een eerlijke munt: 1/2 × 1/2 = 1/4.', 'Wat is de kans op twee zessen bij twee worpen met een eerlijke dobbelsteen?', '1/6 × 1/6 = 1/36.'),
    lesson('Redeneren met grafen', 'Een graaf bestaat uit knopen en verbindingen. Modellen met grafen helpen routes, relaties en netwerkproblemen overzichtelijk te maken.', 'graad van een knoop = aantal verbindingen eraan', 'In een netwerk met drie wegen die bij een kruispunt samenkomen, heeft die knoop graad 3.', 'Wat is de graad van een knoop met vijf verbindingen?', '5.')
  ],
  'integrated-contexts': [
    lesson('Rekenen in een praktische situatie', 'Vertaal een context naar een tabel, verhouding, formule of diagram. Controleer of de gekozen bewerking past bij de vraag.', 'totale kosten = vaste kosten + aantal × prijs per stuk', 'Een huurfiets kost €6 vast en €3 per uur. Voor vier uur betaal je 6 + 4 × 3 = €18.', 'Een activiteit kost €5 vast en €2,50 per deelnemer. Bereken de prijs voor acht deelnemers.', '5 + 8 × 2,50 = €25.'),
    lesson('Eenheden en afronden in context', 'Reken met de eenheid die de situatie vraagt. Rond pas af nadat je de volledige berekening hebt gemaakt.', '1 km = 1000 m', 'Een route van 2,35 km is 2350 m. Rond je af op hele kilometers, dan is dat 2 km, maar de precieze afstand blijft 2,35 km.', 'Een doos weegt 1,8 kg. Hoeveel gram is dat?', '1800 g.'),
    lesson('Een uitkomst controleren', 'Schat eerst de grootte van de uitkomst. Controleer daarna de berekening met een omgekeerde bewerking of een tweede representatie.', 'schatting vóór berekening', 'Voor 19 × 21 verwacht je ongeveer 20 × 20 = 400. Exact is 399; dat past bij de schatting.', 'Schat en bereken 48 × 12.', 'Schatting ongeveer 600; exact 576.')
  ]
});

const MATH_PLAN_TOPICS = Object.freeze({
  G1: [['arithmetic','Getallen en bewerkingen'],['geometry','Meetkunde'],['measurement','Meten']],
  G2: [['arithmetic','Getallen en bewerkingen'],['geometry','Meetkunde'],['measurement','Meten en tijd']],
  G3: [['arithmetic','Getallen en bewerkingen'],['geometry','Meetkunde'],['measurement','Meten'],['statistics','Gegevens en grafieken']],
  G4: [['arithmetic','Getallen en bewerkingen'],['algebra','Patronen en verbanden'],['geometry','Meetkunde'],['measurement','Meten']],
  G5: [['arithmetic','Getallen en bewerkingen'],['algebra','Patronen en verbanden'],['geometry','Meetkunde'],['measurement','Meten'],['statistics','Gegevens en statistiek']],
  G6: [['arithmetic','Getallen en bewerkingen'],['algebra','Verhoudingen en verbanden'],['geometry','Meetkunde'],['measurement','Meten en schaal'],['statistics','Gegevens en statistiek']],
  G7: [['arithmetic','Getallen, breuken en procenten'],['algebra','Verbanden en formules'],['geometry','Meetkunde'],['statistics','Kans en gegevens']],
  G8: [['arithmetic','Verhoudingen en procentuele verandering'],['algebra','Vergelijkingen en formules'],['functions','Functies en grafieken'],['geometry','Meetkunde'],['statistics','Gegevens en statistiek']],
  V1: [['algebra','Getallen en rekenregels'],['geometry','Meetkunde'],['measurement','Meten en eenheden'],['statistics','Gegevens en statistiek']],
  V2: [['arithmetic','Breuken, verhoudingen en procenten'],['algebra','Formules en vergelijkingen'],['geometry','Meetkunde'],['statistics','Kans en gegevens']],
  V3: [['algebra','Algebra en vergelijkingen'],['functions','Functies en grafieken'],['geometry','Meetkunde'],['statistics','Statistiek en kans']]
});

export function netherlandsMathGradePlan({stage='',grade=''}={}) {
  const id = String(grade || '');
  const normalized = stage === 'beginner' ? 'primary' : stage === 'medium' ? 'upper' : stage === 'intermediate' ? 'upper' : String(stage);
  if (normalized === 'primary' || normalized === 'lower') {
    const rows = MATH_PLAN_TOPICS[id];
    if (!rows) return null;
    const source = normalized === 'primary' ? NETHERLANDS_DUTCH_CURRICULUM_SOURCES.mathPrimary : NETHERLANDS_DUTCH_CURRICULUM_SOURCES.mathSecondary;
    const langRows = {
      arithmetic: ['Getallen en bewerkingen','Numbers and operations'], algebra: ['Verbanden en algebra','Relationships and algebra'],
      geometry: ['Meetkunde','Geometry'], measurement: ['Meten','Measurement'], statistics: ['Gegevens en kans','Data and probability'],
      functions: ['Functies en grafieken','Functions and graphs']
    };
    return {
      status: 'general-learning', country: 'NL', stage: normalized, grade: id, source,
      manualExample: normalized === 'primary' ? null : NETHERLANDS_DUTCH_CURRICULUM_SOURCES.mathTextbooks,
      note: `Nederland · ${id}. Nederlandse lesstof, zelf geschreven bij de algemene SLO-leerdoelen. Scholen kiezen hun eigen methode en jaarindeling; deze leerroute biedt een samenhangende ondersteuning en is geen verplichte uniforme boekvolgorde.`,
      curriculumVerified: false, gradeSpecific: true, nativeLang: 'nl',
      units: rows.map(([topic,native]) => ({
        id: topic, ro: langRows[topic]?.[0] || native, en: langRows[topic]?.[1] || native,
        native, nativeLang: 'nl', focus: '', countrySpecific: true, countryFrameworkSpecific: true,
        curriculumCompletion: 'dutch-general-learning-goals', curriculumSource: source,
        lessonCount: NETHERLANDS_MATH_YEAR_LESSONS[id]?.[topic]?.length || 0
      }))
    };
  }
  return null;
}

const UPPER_TOPIC_RO = Object.freeze({
  'number-relations':'Getallen en verhoudingen', measurement:'Meten en schatten', geometry:'Meetkunde',
  algebra:'Algebraïsche verbanden', functions:'Functies en grafieken', statistics:'Statistiek en kans',
  trigonometry:'Goniometrie', analysis:'Analyse', discrete:'Discrete wiskunde'
});
export function netherlandsMathSchoolCourseEntries({stage='',grade='',topic=''}={}) {
  const id = String(grade || ''), key = String(topic || '');
  const normalized = stage === 'beginner' ? 'primary' : stage === 'medium' ? 'upper' : stage === 'intermediate' ? 'upper' : String(stage);
  const source = normalized === 'upper' ? NETHERLANDS_DUTCH_CURRICULUM_SOURCES.mathExams :
    normalized === 'primary' ? NETHERLANDS_DUTCH_CURRICULUM_SOURCES.mathPrimary : NETHERLANDS_DUTCH_CURRICULUM_SOURCES.mathSecondary;
  const frame = normalized === 'upper'
    ? `Nederland · ${id}. Nederlandse uitleg bij de algemene leerdoelen en het gekozen examenprofiel; scholen gebruiken verschillende methoden en verdelen hoofdstukken niet overal gelijk. Dit is origineel studiemateriaal, geen overgenomen methodehoofdstuk.`
    : `Nederland · ${id}. Nederlandse lesstof, zelf geschreven bij algemene SLO-leerdoelen. De school bepaalt de methode en precieze planning; dit materiaal is een ondersteunende jaarroute.`;
  let rows = NETHERLANDS_MATH_YEAR_LESSONS[id]?.[key] || [];
  if (!rows.length && normalized === 'upper') rows = NETHERLANDS_MATH_UPPER_LESSONS[key] || [];
  return rows.map((row,index) => ({
    ...row,
    id: `math-nl-${id.toLowerCase()}-${key}-${String(index+1).padStart(2,'0')}`,
    country: 'NL', subject: 'math', stage: normalized, level: normalized === 'primary' ? 'beginner' : normalized === 'upper' ? 'intermediate' : 'intermediate',
    grade: id, topic: key, source: source, curriculumSource: source, sourceLanguage: 'nl',
    sourceStatus: 'dutch-original-general-curriculum', curriculumCompletion: 'general-learning-goals',
    curriculumFrame: frame, nativeTitle: row.title, sourceLang: 'nl', enTitle: row.title
  }));
}

export const NETHERLANDS_SCIENCE_YEAR_TOPIC_PLANS = Object.freeze({
  physics: {
    // Integrated-school routes stay exploratory; each year has several
    // supported strands so the route never advertises an empty chapter.
    primary: {
      G1:['units','energy','heat'],G2:['units','kinematics','energy'],
      G3:['units','waves','fluids'],G4:['heat','energy','fluids'],
      G5:['kinematics','waves','units'],G6:['energy','dynamics','heat'],
      G7:['electric','waves','optics'],G8:['optics','circuits','electric']
    },
    lower: {
      V1:['units','kinematics','heat','energy'],
      V2:['dynamics','heat','electric','fluids'],
      V3:['waves','optics','circuits','heat']
    },
    upper: {
      V4:['kinematics','dynamics','energy','heat'],
      V5:['heat','waves','optics','energy'],
      V6:['electric','circuits','electromagnetism','modern','waves']
    }
  },
  chemistry: {
    primary: {G1:['fundamentals'],G2:['solutions'],G3:['fundamentals','reactions'],G4:['solutions','reactions'],G5:['atomic','periodic'],G6:['bonding','reactions'],G7:['inorganic','acids'],G8:['solutions','organic']},
    lower: {V1:['fundamentals','atomic'],V2:['periodic','bonding','reactions'],V3:['inorganic','solutions','acids']},
    upper: {V4:['fundamentals','atomic','periodic','bonding'],V5:['reactions','inorganic','solutions','acids'],V6:['organic','physical','electrochem','analytical']}
  },
  biology: NETHERLANDS_BIOLOGY_YEAR_TOPIC_PLANS
});

export function netherlandsScienceGradePlan({country='',subject='',stage='',grade='',topics=[]}={}) {
  if (String(country).toUpperCase() !== 'NL' || !['physics','chemistry','biology'].includes(String(subject))) return null;
  const normalized = stage === 'beginner' ? 'primary' : stage === 'medium' || stage === 'intermediate' ? 'upper' : String(stage);
  const ids = NETHERLANDS_SCIENCE_YEAR_TOPIC_PLANS[subject]?.[normalized]?.[String(grade)] || [];
  const registry = new Map((Array.isArray(topics) ? topics : []).filter(x => x && !x.specialty).map(x => [x.id,x]));
  const selected = ids.map(id => registry.get(id)).filter(Boolean).map(item => ({ ...item, minLevel: 'beginner', nativeLang: 'nl' }));
  const physicsSource = NETHERLANDS_DUTCH_CURRICULUM_SOURCES.physicsCore;
  const chemistrySources = normalized === 'primary'
    ? [NETHERLANDS_DUTCH_CURRICULUM_SOURCES.chemistryPrimaryFramework,
       NETHERLANDS_DUTCH_CURRICULUM_SOURCES.chemistryCore]
    : normalized === 'lower'
      ? [NETHERLANDS_DUTCH_CURRICULUM_SOURCES.chemistryLowerSecondaryFramework,
         NETHERLANDS_DUTCH_CURRICULUM_SOURCES.chemistryCore]
      : [NETHERLANDS_DUTCH_CURRICULUM_SOURCES.chemistryUpperProgrammeUpdate,
         NETHERLANDS_DUTCH_CURRICULUM_SOURCES.chemistryUpperVmboFramework,
         NETHERLANDS_DUTCH_CURRICULUM_SOURCES.chemistryUpperHavoVwoFramework];
  const biologyGuidance = subject === 'biology' ? NETHERLANDS_BIOLOGY_STAGE_GUIDANCE_2027[normalized] : null;
  const sources = subject === 'physics'
    ? [physicsSource, NETHERLANDS_DUTCH_CURRICULUM_SOURCES.examBoard]
    : subject === 'chemistry'
      ? chemistrySources
      : (biologyGuidance?.sources || []).map(item => item.url);
  const biologyTrackOptions = subject === 'biology' && normalized === 'upper'
    ? NETHERLANDS_BIOLOGY_UPPER_TRACKS_2027.filter(route=>route.grades.includes(String(grade))).map(route=>route.id)
    : [];
  return {
    country: 'NL', subject, stage: normalized, grade: String(grade), status: selected.length ? 'general-learning' : 'not-offered',
    topics: selected, source: sources,
    note: subject === 'biology'
      ? biologyGuidance?.noteRo || 'Nederland · Biologie-route niet beschikbaar voor deze fase.'
      : normalized === 'primary'
        ? 'Nederland · basisonderwijs. Natuur & Techniek / Mens en Natuur is geïntegreerd; deze Nederlandstalige lessen ondersteunen brede leerdoelen en doen niet alsof scheikunde overal een apart vak is.'
        : normalized === 'lower'
          ? 'Nederland · onderbouw. SLO beschrijft doelen voor de hele fase, geen vaste hoofdstukvolgorde per leerjaar. NaSk en Mens & Natuur kunnen per leerweg en school verschillen; deze jaarroute is adviserend.'
          : 'Nederland · bovenbouw. VMBO, HAVO en VWO gebruiken verschillende vakroutes en examenprogramma’s; dit gedeelde pack is oriënterend en geen leerweg- of jaarprogramma.',
    yearSpecificOfficial: false, teachingKind: subject === 'biology'
      ? normalized === 'primary' || normalized === 'lower' ? 'integrated-or-school-organised' : 'track-dependent'
      : normalized === 'primary' ? 'integrated' : normalized === 'lower' ? 'mixed' : 'track-dependent',
    trackDependent: subject === 'biology' && normalized === 'upper',
    trackOptions: biologyTrackOptions,
    sourceScope: biologyGuidance?.scope || null,
    biologyTeachingKind: subject==='biology'
      ? normalized==='primary'?'integrated':normalized==='lower'?'mixed':'track-dependent'
      : null,
    biologyProgrammeName: biologyGuidance?.programmeName || null,
    biologySourceScope: subject==='biology'?biologyGuidance?.scope||null:null,
    biologyReference: subject==='biology'?NETHERLANDS_BIOLOGY_CURRICULUM_SOURCES.mensNature.url:null,
    biologyVerifiedAnnual:false,
    curriculumCompletion: 'dutch-general-learning-goals', curriculumVerified: false
  };
}

const SCIENCE_LESSONS = Object.freeze({
  physics: {
    units: {title:'Meten en natuurkundige grootheden',idea:'Bij natuurkunde beschrijf je verschijnselen met meetbare grootheden. Noteer altijd zowel de waarde als de eenheid en controleer of je meetinstrument bij de vraag past.',formula:'afstand: m · tijd: s · temperatuur: °C of K',worked:'Een tafel is 1,20 m lang. Dat is 120 cm. De waarde verandert niet door de eenheid om te rekenen.',practice:'Een lint is 2,4 m lang. Hoeveel centimeter is dat?',answer:'2,4 × 100 = 240 cm.',activity:'Meet drie voorwerpen tweemaal. Noteer de eenheid en bespreek waarom twee metingen een klein verschil kunnen geven.'},
    kinematics: {title:'Afstand, tijd en snelheid',idea:'Snelheid vergelijkt de afgelegde afstand met de benodigde tijd. Bij een constante snelheid groeit de afstand recht evenredig met de tijd.',formula:'v = s / t',worked:'Een fietser rijdt 12 km in 0,5 uur. De gemiddelde snelheid is 12 / 0,5 = 24 km/h.',practice:'Een leerling loopt 900 m in 10 minuten. Wat is de gemiddelde snelheid in m/min?',answer:'900 / 10 = 90 m/min.',activity:'Meet een korte, veilige looproute en vergelijk tijd en afstand van twee wandeltempo’s.'},
    dynamics: {title:'Krachten en beweging',idea:'Een kracht kan de snelheid of richting van een voorwerp veranderen, of het voorwerp vervormen. Een kracht heeft een grootte en een richting.',formula:'resulterende kracht = vectoriële som van de krachten',worked:'Twee leerlingen trekken een slee met 30 N naar voren en 20 N naar achteren. De resulterende kracht is 10 N naar voren.',practice:'Op een kar werken 18 N naar rechts en 18 N naar links. Wat is de resulterende kracht?',answer:'0 N; de krachten zijn even groot en tegengesteld.',activity:'Onderzoek hoe de massa van een kar invloed heeft op de verandering van beweging wanneer je met dezelfde kracht duwt.'},
    energy: {title:'Energie en energieomzettingen',idea:'Energie verdwijnt niet zomaar: ze wordt overgedragen of omgezet, bijvoorbeeld van elektrische energie naar licht en warmte. Beschrijf waar de energie vandaan komt en waar zij terechtkomt.',formula:'energie wordt overgedragen of omgezet; eenheid: joule (J)',worked:'Een lamp gebruikt elektrische energie en geeft licht en warmte af. De energie wordt dus omgezet; een deel verwarmt de omgeving.',practice:'Noem twee energieomzettingen bij een elektrische waterkoker.',answer:'Elektrische energie wordt vooral omgezet in warmte; er ontstaat ook geluid.',activity:'Maak een energieketen voor een fietslamp met dynamo en beschrijf waar energie wordt overgedragen.'},
    fluids: {title:'Druk in vloeistoffen',idea:'Een vloeistof oefent druk uit op de bodem en de wanden van een vat. Die druk neemt toe met de diepte, omdat er meer vloeistof boven het meetpunt staat.',formula:'p = F / A; hydrostatische druk: p = ρgh',worked:'Dezelfde kracht op een kleiner oppervlak geeft een grotere druk. Daarom voelt een smalle punt scherper aan dan een brede kant.',practice:'Een kracht van 60 N werkt op een oppervlak van 0,02 m². Bereken de druk.',answer:'p = 60 / 0,02 = 3000 Pa.',activity:'Vergelijk bij een doorzichtige waterfles hoe ver water uit gaatjes op verschillende hoogten spuit; voer dit alleen veilig uit met een volwassene.'},
    heat: {title:'Temperatuur, warmte en faseovergangen',idea:'Temperatuur geeft aan hoe warm of koud iets is; warmte is energie die door een temperatuurverschil wordt overgedragen. Bij smelten en koken verandert de toestand van een stof.',formula:'Q = m · c · ΔT',worked:'Als 0,20 kg water 5 °C warmer wordt, is de overgedragen warmte Q = 0,20 × 4180 × 5 = 4180 J.',practice:'Hoeveel warmte is nodig om 0,10 kg water 2 °C te verwarmen? Gebruik c = 4180 J/(kg·°C).',answer:'Q = 0,10 × 4180 × 2 = 836 J.',activity:'Teken een temperatuur-tijdgrafiek bij het verwarmen van ijs en beschrijf waar de faseovergang plaatsvindt.'},
    electric: {title:'Elektrische stroom en spanning',idea:'Stroom is het bewegen van elektrische lading. Spanning beschrijft het verschil in elektrische energie per lading tussen twee punten.',formula:'I = Q / t; U = I · R',worked:'Door een weerstand van 6 Ω loopt 2 A. De spanning is U = 2 × 6 = 12 V.',practice:'Door een weerstand van 4 Ω loopt 0,5 A. Welke spanning staat erover?',answer:'U = 0,5 × 4 = 2 V.',activity:'Bouw met een laagspanningsbatterij, lampje en schakelaar een gesloten stroomkring; gebruik nooit het lichtnet.'},
    waves: {title:'Trillingen, geluid en golven',idea:'Een trilling herhaalt zich. Een golf brengt energie over zonder dat de stof als geheel met de golf meereist. Geluid heeft een medium nodig om zich voort te planten.',formula:'v = f · λ; f = 1 / T',worked:'Een golf met frequentie 4 Hz en golflengte 0,5 m heeft snelheid v = 4 × 0,5 = 2 m/s.',practice:'Een trilling duurt 0,25 s per periode. Wat is de frequentie?',answer:'f = 1 / 0,25 = 4 Hz.',activity:'Vergelijk geluid dat door lucht en door een vast voorwerp wordt overgedragen; gebruik geen harde of schadelijke geluidsniveaus.'},
    optics: {title:'Licht, spiegels en lenzen',idea:'Licht gaat in een homogeen medium in rechte lijnen. Bij weerkaatsing is de invalshoek gelijk aan de terugkaatsingshoek; bij overgang naar een andere stof kan licht breken.',formula:'invalshoek = terugkaatsingshoek',worked:'Een lichtstraal valt onder 35° ten opzichte van de normaal op een vlakke spiegel. De terugkaatsingshoek is ook 35°.',practice:'Een straal valt onder 52° op een spiegel. Welke terugkaatsingshoek verwacht je?',answer:'52° ten opzichte van de normaal.',activity:'Teken de normaal en lichtstraal bij een vlakke spiegel en controleer de hoek met een geodriehoek.'},
    circuits: {title:'Serie- en parallelschakelingen',idea:'In een serieschakeling loopt dezelfde stroom door elk onderdeel. In een parallelschakeling staat over elke tak dezelfde spanning en splitst de stroom zich.',formula:'serie: Rₜ = R₁ + R₂; parallel: 1/Rₜ = 1/R₁ + 1/R₂',worked:'Twee weerstanden van 3 Ω en 5 Ω in serie hebben samen Rₜ = 8 Ω.',practice:'Twee weerstanden van 2 Ω en 4 Ω staan in serie. Wat is de totale weerstand?',answer:'6 Ω.',activity:'Vergelijk twee laagspanningslampjes in serie en parallel en noteer wat er gebeurt als je één lampje losmaakt.'},
    electromagnetism: {title:'Magnetisme en elektromagnetische inductie',idea:'Een elektrische stroom kan een magnetisch veld opwekken. Een veranderend magnetisch veld kan in een geleider een spanning induceren.',formula:'inductiespanning is afhankelijk van de verandering van magnetische flux',worked:'Beweeg een magneet sneller door een spoel. De flux verandert sneller en de gemeten inductiespanning wordt doorgaans groter.',practice:'Wat moet veranderen om in een spoel een inductiespanning op te wekken?',answer:'De magnetische flux door de spoel moet veranderen.',activity:'Gebruik een veilige laagspanningsspoel en galvanometer om te onderzoeken hoe bewegingssnelheid en richting het gemeten signaal beïnvloeden.'},
    thermodynamics: {title:'Gas, druk en temperatuur',idea:'Bij een gas bewegen de deeltjes voortdurend. Temperatuur hangt samen met hun gemiddelde bewegingsenergie; druk ontstaat door botsingen met de wand.',formula:'bij constante hoeveelheid gas: pV / T = constant',worked:'Als een afgesloten gas bij constante temperatuur wordt samengedrukt, neemt het volume af en neemt de druk toe.',practice:'Een gasvolume wordt bij dezelfde temperatuur gehalveerd. Wat gebeurt er met de druk, bij benadering?',answer:'De druk verdubbelt, zolang het gas zich ongeveer ideaal gedraagt.',activity:'Vergelijk met een veilig model hoe volume en druk samenhangen; verwarm nooit een afgesloten vat.'},
    modern: {title:'Atomen, straling en kernverval',idea:'Een atoomkern kan instabiel zijn en radioactief vervallen. Halveringstijd is de tijd waarin gemiddeld de helft van de instabiele kernen vervalt.',formula:'N(t) = N₀ · (1/2)^(t/T½)',worked:'Na drie halveringstijden resteert (1/2)³ = 1/8 = 12,5% van het oorspronkelijke aantal kernen.',practice:'Welk percentage blijft over na twee halveringstijden?',answer:'(1/2)² = 1/4 = 25%.',activity:'Gebruik een simulatie of muntjesmodel om te laten zien waarom radioactief verval voor één kern niet voorspelbaar is maar voor een grote groep wel statistisch beschreven kan worden.'}
  },
  chemistry: {
    fundamentals: {title:'Stoffen, eigenschappen en veiligheid',idea:'Een stof herken je aan eigenschappen zoals kleur, fase, dichtheid en oplosbaarheid. Gebruik in het practicumlokaal de veiligheidsregels en lees etiketten vóór je iets gebruikt.',formula:'dichtheid = massa / volume',worked:'Een voorwerp heeft massa 120 g en volume 40 cm³. De dichtheid is 120 / 40 = 3 g/cm³.',practice:'Een materiaal heeft massa 50 g en volume 25 cm³. Bereken de dichtheid.',answer:'2 g/cm³.',activity:'Vergelijk veilige huishoudelijke materialen op kleur, fase en oplosbaarheid; proef nooit van een stof.'},
    atomic: {title:'Atomen en isotopen',idea:'Een atoom bestaat uit een kern met protonen en neutronen en elektronen eromheen. Het aantal protonen bepaalt het element; isotopen hebben hetzelfde aantal protonen maar een verschillend aantal neutronen.',formula:'massagetal A = protonental Z + neutronental N',worked:'Koolstof-12 heeft 6 protonen en 6 neutronen; koolstof-14 heeft 6 protonen en 8 neutronen.',practice:'Hoeveel neutronen heeft natrium-23 als het 11 protonen heeft?',answer:'23 − 11 = 12 neutronen.',activity:'Gebruik een deeltjesmodel om isotopen van één element te vergelijken.'},
    periodic: {title:'Het periodiek systeem gebruiken',idea:'Elementen staan gerangschikt naar protonental. Elementen in dezelfde groep hebben vaak vergelijkbare chemische eigenschappen; perioden geven opeenvolgende elektronenlagen weer.',formula:'atoomnummer = aantal protonen',worked:'Natrium heeft atoomnummer 11 en dus 11 protonen. Het symbool Na staat in groep 1.',practice:'Hoeveel protonen heeft een atoom met atoomnummer 8?',answer:'8 protonen.',activity:'Zoek drie elementen uit dezelfde groep en vergelijk hun symbolen en eigenschappen met een betrouwbare tabel.'},
    bonding: {title:'Atomen verbinden: moleculen en ionen',idea:'Atomen kunnen elektronen delen of overdragen. Zo ontstaan moleculen of ionen; de soort binding hangt samen met de betrokken deeltjes.',formula:'H₂O bevat 2 H-atomen en 1 O-atoom',worked:'In water delen waterstof- en zuurstofatomen elektronen. De formule H₂O geeft de verhouding van de atomen aan.',practice:'Hoeveel zuurstofatomen staan in 3 CO₂-moleculen?',answer:'3 × 2 = 6 zuurstofatomen.',activity:'Bouw met een bolletjesmodel water en koolstofdioxide en vergelijk het aantal atomen.'},
    reactions: {title:'Chemische reacties en behoud van atomen',idea:'Bij een chemische reactie worden beginstoffen omgezet in reactieproducten. Atomen verdwijnen niet; ze worden anders gerangschikt. Daarom moet een reactievergelijking kloppen.',formula:'2 H₂ + O₂ → 2 H₂O',worked:'Links staan vier H-atomen en twee O-atomen; rechts staan eveneens vier H-atomen en twee O-atomen.',practice:'Controleer of H₂ + Cl₂ → 2 HCl klopt voor H en Cl.',answer:'Ja. Aan beide kanten zijn er twee H-atomen en twee Cl-atomen.',activity:'Gebruik gekleurde fiches als atomen en maak vóór en na een modelreactie de aantallen gelijk.'},
    inorganic: {title:'Zuren, basen en zouten',idea:'Een zuur kan in water H₃O⁺-ionen vormen; een base kan H⁺ opnemen of OH⁻-ionen leveren. Een neutralisatie kan water en een zout vormen.',formula:'zuur + base → zout + water (algemeen model)',worked:'Zoutzuur en natronloog reageren volgens HCl + NaOH → NaCl + H₂O.',practice:'Welke twee soorten producten ontstaan bij een neutralisatie?',answer:'In het algemene schoolmodel: een zout en water.',activity:'Gebruik uitsluitend voorgeschreven verdunde oplossingen en beschermingsmiddelen; onderzoek met indicator hoe de pH verandert.'},
    solutions: {title:'Mengsels scheiden en oplossingen',idea:'Een mengsel bevat meerdere stoffen. Kies een scheidingsmethode op basis van een verschil in deeltjesgrootte, kookpunt, oplosbaarheid of aantrekking.',formula:'massapercentage = massa opgeloste stof / massa oplossing × 100%',worked:'Los 5 g zout op in 95 g water. De oplossing heeft massa 100 g en bevat 5 massaprocent zout.',practice:'Een oplossing bevat 8 g suiker en heeft totale massa 200 g. Bereken het massapercentage.',answer:'8/200 × 100% = 4%.',activity:'Vergelijk filtreren en indampen met een veilig mengsel; noteer welke stof in het residu en welke in het filtraat zit.'},
    acids: {title:'pH en zuur-basereacties',idea:'De pH geeft een schaal voor de zuurgraad van een oplossing. Een lagere pH betekent zuurder; een hogere pH betekent basischer. Gebruik indicatoren volgens de veiligheidsinstructies.',formula:'pH = −log₁₀[H₃O⁺] (verdieping)',worked:'Een oplossing met [H₃O⁺] = 10⁻³ mol/L heeft pH 3.',practice:'Is een oplossing met pH 2 zuurder of basischer dan een oplossing met pH 5?',answer:'Zuurder; pH 2 is lager.',activity:'Meet met universeelindicator de pH van alleen veilige, toegestane verdunde oplossingen.'},
    organic: {title:'Koolstofverbindingen en functionele groepen',idea:'Koolstofatomen kunnen ketens en ringen vormen. De functionele groep helpt om stoffen met vergelijkbare reacties te herkennen.',formula:'alkanen: CₙH₂ₙ₊₂ (open keten)',worked:'Voor n = 3 is de formule van propaan C₃H₈.',practice:'Welke brutoformule hoort bij een alkaan met vier koolstofatomen?',answer:'C₄H₁₀.',activity:'Vergelijk structuurformules van methaan, ethaan en propaan en markeer de C–C-bindingen.'},
    physical: {title:'Reactiesnelheid en energie',idea:'De reactiesnelheid hangt onder meer af van concentratie, temperatuur, contactoppervlak en een katalysator. Een katalysator versnelt een reactie zonder netto verbruikt te worden.',formula:'gemiddelde reactiesnelheid = concentratieverandering / tijd',worked:'Daalt de concentratie van een stof met 0,20 mol/L in 10 s, dan is de gemiddelde afnamesnelheid 0,020 mol/(L·s).',practice:'Een concentratie daalt 0,15 mol/L in 5 s. Bereken de gemiddelde afnamesnelheid.',answer:'0,15/5 = 0,030 mol/(L·s).',activity:'Gebruik een veilige, door de docent gekozen proef om te vergelijken hoe temperatuur de reactiesnelheid beïnvloedt.'},
    electrochem: {title:'Redox en elektrochemische cellen',idea:'Bij redoxreacties staat één deeltje elektronen af en een ander deeltje neemt elektronen op. In een galvanische cel levert de spontane reactie elektrische energie.',formula:'oxidatie = elektronen afstaan; reductie = elektronen opnemen',worked:'Bij Zn → Zn²⁺ + 2e⁻ staat zink elektronen af en wordt het geoxideerd.',practice:'Is Fe²⁺ → Fe³⁺ + e⁻ oxidatie of reductie?',answer:'Oxidatie, want Fe²⁺ staat een elektron af.',activity:'Teken de richting van elektronen in een eenvoudige, door een docent begeleide cel.'},
    analytical: {title:'Stoffen aantonen en meetgegevens beoordelen',idea:'Een analysemethode vergelijkt een onbekend monster met bekende kenmerken of standaarden. Herhaal metingen en noteer onzekerheid en beperkingen.',formula:'gemiddelde = som van metingen / aantal metingen',worked:'Drie metingen van 9,8; 10,0 en 10,2 mL hebben gemiddelde (9,8 + 10,0 + 10,2)/3 = 10,0 mL.',practice:'Bereken het gemiddelde van 4,9; 5,0; 5,1 mL.',answer:'5,0 mL.',activity:'Lees een meetreeks af, herhaal een meting en bespreek welke conclusie de gegevens wel en niet ondersteunen.'}
  }
});

const SCIENCE_PRIMARY_LEVEL = grade => /^G[12]$/.test(String(grade));
export function netherlandsScienceTopicIds({country='NL',subject='',stage='',grade=''}={}) {
  if (String(country).toUpperCase() !== 'NL' || !['physics','chemistry','biology'].includes(String(subject))) return [];
  const normalized = stage === 'beginner' ? 'primary' : stage === 'medium' || stage === 'intermediate' ? 'upper' : String(stage);
  return [...(NETHERLANDS_SCIENCE_YEAR_TOPIC_PLANS[subject]?.[normalized]?.[String(grade)] || [])];
}
export function netherlandsSciencePackLesson({subject='',stage='',displayGrade='',topicKey=''}={}) {
  if (subject === 'biology') return netherlandsBiologyPackLesson({stage,displayGrade,topicKey});
  const baseSpec = SCIENCE_LESSONS[subject]?.[topicKey];
  if (!baseSpec) return null;
  const normalized = stage === 'beginner' ? 'primary' : stage === 'medium' || stage === 'intermediate' ? 'upper' : String(stage);
  const grade = String(displayGrade || '');
  const schoolLabel = normalized === 'primary' ? `groep ${grade.replace(/^G/,'')}` :
    normalized === 'lower' ? `leerjaar ${grade.replace(/^V/,'')}` : `klas ${grade.replace(/^V/,'')}`;
  const yearGuidance = subject === 'chemistry' ? netherlandsChemistryYearGuidance(grade) : null;
  const progression = yearGuidance ? netherlandsChemistryLessonProgression(grade,topicKey) : null;
  const adaptation = subject === 'chemistry'
    ? netherlandsChemistryLessonAdaptation(normalized,grade,topicKey)
    : null;
  const spec = adaptation ? {...baseSpec,...adaptation} : baseSpec;
  const scope = yearGuidance?.scope || (normalized === 'primary'
    ? 'In het basisonderwijs valt dit onderwerp binnen het geïntegreerde leergebied Natuur & Techniek.'
    : normalized === 'lower'
      ? 'Deze les past bij de Nederlandse onderbouw; de schoolmethode en precieze jaarplanning kunnen verschillen.'
      : 'Deze les is een algemene Nederlandse studieles; de leerweg, het vakkenpakket en de schoolmethode bepalen de precieze volgorde.');
  const activity = subject === 'chemistry' ? spec.activity :
    SCIENCE_PRIMARY_LEVEL(grade) ? spec.activity.replace(/;.*$/, '.') : spec.activity;
  const title = spec.title;
  const sourceReferences = subject === 'chemistry'
    ? [...netherlandsChemistryStageSources(normalized)]
    : [NETHERLANDS_DUTCH_CURRICULUM_SOURCES.physicsCore];
  const progressionText = progression ? [
    '# Doorlopende leerlijn',
    `Fase: ${progression.phase}.`,
    `Doel voor ${schoolLabel}: ${progression.focus}`,
    `Voorkennis: ${progression.prior}`,
    `Volgende stap: ${progression.next}`,
    ...(progression.strands.length ? [`Verbinding met de leerlijn: ${progression.strands.join('; ')}.`] : []),
    ...(progression.proposedUpperDomains.length ? [`SLO-conceptdomein(en) als bovenbouwkruisverwijzing: ${progression.proposedUpperDomains.join('; ')}.`] : []),
    ...(progression.trackNote ? [progression.trackNote] : []),
    progression.alignmentNote
  ] : [];
  const summary = `${title}. Nederlandstalige les voor ${schoolLabel}, met uitleg, voorbeeld en oefening.`;
  const body = [
    ...progressionText,
    ...(progressionText.length ? [''] : []),
    '# Leerdoel',
    `In ${schoolLabel} leer je ${title.toLowerCase()}.`,
    '',
    '# Uitleg',
    spec.idea,
    '',
    '# Relatie en voorbeeld',
    ...(spec.formula ? [spec.formula] : []),
    spec.worked,
    '',
    '# Onderzoek',
    activity,
    '',
    '# Oefening',
    spec.practice,
    '',
    '# Antwoord',
    spec.answer,
    '',
    '# Kader en gebruik',
    `Nederland · ${schoolLabel}. ${scope} De uitleg en opdrachten zijn origineel geschreven bij algemene leerdoelen; ze zijn geen overgenomen tekst uit een commercieel schoolboek.`
  ].join('\n');
  return {
    id: `${subject}-nl-${grade.toLowerCase()}-${topicKey}-lesson`,
    title,
    summary,
    body,
    language: 'nl',
    sourceLanguage: 'nl',
    sourceStatus: 'dutch-original-general-learning',
    curriculumCompletion: 'general-learning-goals',
    ...(progression ? {learningProgression:progression} : {}),
    source: sourceReferences[0],
    sourceReferences
  };
}
