// Germany — Hessen as the representative Land (the regional requirement of
// the German system is honest: the Land and the school type are chosen
// explicitly, like GB-ENG inside the UK). Content follows the Hessische
// Kerncurricula (Bildungsstandards und Inhaltsfelder), not a mandated manual
// page order. Sekundarstufe I – Gymnasium (G9): Geschichte starts in Klasse 6
// (Jgst 6: Urgeschichte und Altertum; Jgst 8: Grundlagen der Neuzeit; Jgst 9:
// Kaiserreich 1871, Imperialismus und Erster Weltkrieg; Jgst 10:
// Weltkriegsepoche und Ost-West-Konflikt 1914–1990 — das kurze 20.
// Jahrhundert); Erdkunde runs from Klasse 5 and is built on the DGfG
// Bildungsstandards for the mittlerer Schulabschluss. Gymnasiale Oberstufe
// (KCGO, in force from 2024/25 E-phase): E = Einführungsphase (Kl. 11),
// Q1–Q2 = Kl. 12, Q3–Q4 = Kl. 13, with verbindliche Themenfelder.
// Rows are didactic study units ([en, de, focus]); merged into
// HG_SCHOOL_PLANS['DE'] with per-grade curriculum sources.
export const DE_GRADE_LESSONS={
 history:{
  '6':[
   ['Into the discipline: from prior knowledge to history','Einführung in das Fach: vom Vor-Wissen zum Wissen','Jgst 6 (Lehrplan G9): Was Geschichte unterscheidet — Quellen, Fragen, Zeitleiste.'],
   ['Humans settle down: Neolithic revolution','Menschen werden sesshaft: Jungsteinzeit','Ackerbau, Viehzucht, Sesshaftwerdung als Umbruch (Urgeschichte und Altertum).'],
   ['Nile and Mesopotamia: early states','Nil und Mesopotamien: frühe Hochkulturen','Ägypten und die Kulturen von Euphrat und Tigris — Schrift, Herrschaft, Stadt.'],
   ['The Greeks: polis and democracy','Die Griechen: Polis und Demokratie','Athen: Strukturen der athenischen Demokratie zur Zeit des Perikles (KCGO E.1 Vorgriff).'],
   ['Rome from republic to empire','Rom von der Republik zum Kaiserreich','Republik, Expansion, Caesar, Prinzipat — Quellen: Literatur und Inschriften.'],
   ['Antiquity and Christianity: late antiquity','Antike und Christentum: Spätantike','Konstantin, Reichsteilung, christliche Kirche als Brücke ins Mittelalter.'],
   ['Reading sources: inscriptions and archaeology','Quellen lesen: Inschriften und Archäologie','Methode: Schriftquelle vs. Bodendenkmal — erste Quellenkritik.'],
   ['Timeline and map of the ancient world','Zeitleiste und Karte der Antike','Methode:Epochenbegriffe Antike/Mittelalter, historischer Atlas Jgst 6.'],
   ['How we know: myth, tradition, evidence','Wie wir wissen: Mythos, Überlieferung, Befund','Urteilskompetenz: Sage und Quelle unterscheiden (KC Wahrnehmungskompetenz).']
  ],
  '7':[
   ['Franks and Charlemagne\u2019s empire','Frankenreich und Karl der Große','Reichsgründung, Mission, Kaiserkrönung 800 — Person und Quelle (Arc Jgst 7: Mittelalter; Jahresverteilung entscheidet die Schule).'],
   ['Feudalism: lords, vassals, peasants','Feudalismus: Herren, Vasallen, Bauern','Lehenswesen und Grundherrschaft als Herrschafts- und Sozialordnung.'],
   ['Church and empire: papacy and emperors','Kirche und Reich: Päpste und Kaiser','Investiturstreit, Weltbild der mittelalterlichen Gesellschaft.'],
   ['Crusades and encounter with Islam','Kreuzzüge und Begegnung mit dem Islam','Kontakte und Konflikte der Kulturen im Mittelalter.'],
   ['Cities, guilds and the Han League','Städte, Zünfte und Hanse','Stadtluft macht frei — Wirtschaft und Recht im späten Mittelalter.'],
   ['Renaissance outlook and discoveries','Renaissance und Entdeckungen','Humanismus, Buchdruck, Beginn der europäischen Expansion.'],
   ['Reformation and confessional split','Reformation und konfessionelle Spaltung','Luther, Augsburg 1555 — Glauben und Herrschaft (Frühe Neuzeit).'],
   ['Thirty Years War and its consequences','Dreißigjähriger Krieg und Folgen','Konfession, Reichsverfassung, Westfälischer Frieden 1648.'],
   ['Method: reading medieval sources','Methode: mittelalterliche Quellen lesen','Urkunde, Chronik, Bild — Sachaussage und Wertung trennen (KC Analysekompetenz).']
  ],
  '8':[
   ['Enlightenment: reason and critique','Aufklärung: Vernunft und Kritik','Grundlagen der Neuzeit: Aufklärung, Naturwissenschaft, Herrschaftskritik.'],
   ['Causes and beginning of the Revolution','Ursachen und Beginn der Revolution','Verbindliche Inhalte Jgst 8: Französische Revolution 1789.'],
   ['Rule of the bourgeoisie','Die Herrschaft des Bürgertums','Verfassungsfragen 1789–1792 — Menschen- und Bürgerrechte.'],
   ['Jacobin rule and the end of the Revolution','Jakobinerherrschaft und das Ende der Revolution','Terror und Terminus Revolution — Bewertung im Vergleich.'],
   ['Europe under Napoleon','Europa unter der Herrschaft Napoleons','Verbindliche Inhalte: Kriege, Kontinentalsperre, Rheinbund.'],
   ['Prussian reforms: revolution from above?','Preußische Reformen: Revolution von oben?','Stein-Hardenberg: Reform oder Restauration — Urteilen mit Kriterien.'],
   ['Industrialisation reshapes Europe','Industrialisierung formt Europa um','Technik, Arbeitswelt, Stadt — soziale Folgen der Maschinenwelt.'],
   ['Restoration and Vormärz','Restauration und Vormärz','Wiener Kongress, Karlsbader Beschlüsse — Freiheits- und Einheitsbewegung.'],
   ['Method: political cartoons 1789–1848','Methode: Karikaturen 1789–1848','Methode: Bildquellen deuten — Übergang zur Quellenanalyse der Oberstufe.']
  ],
  '9':[
   ['Revolution of 1848/49 in Germany','Revolution von 1848/49 in Deutschland','Paulskirche, Verfassungsfrage — nationale und freiheitliche Bewegung.'],
   ['Unification: the Kaiserreich of 1871','Reichsgründung: das Kaiserreich von 1871','Verbindliche Inhalte Jgst 9: Lösung der nationalen Frage? Verfassung des Reiches.'],
   ['The Kaiserreich inside: parties and society','Das Kaiserreich innen: Parteien und Gesellschaft','Industrialisierung, Soziale Frage, Parlamentarisierung im Widerstreit.'],
   ['Imperialism','Imperialismus','Verbindliche Inhalte 9.5: Kolonialpolitik, Wettlauf der Mächte, Weltmarkt.'],
   ['Paths into the First World War','Wege in den Ersten Weltkrieg','Julikrise, Bündnissysteme — Ursachenkontroverse als Übung historischen Urteilens.'],
   ['The First World War and its end','Der Erste Weltkrieg und sein Ende','Stellungskrieg, Heimatfront, 1918 — Kriegserfahrung und Deutung.'],
   ['Workers\u2019 movement and women\u2019s movement','Arbeiterbewegung und Frauenbewegung','Sozialistische Bewegung, Gleichberechtigung — Rolle der Frau im 19. Jahrhundert.'],
   ['Culture and science around 1900','Kultur und Wissenschaft um 1900','Moderne um 1900: Technik, Kunst, Weltbildwandel (Relativitätstheorie, Avantgarde).'],
   ['Method: statistics and the social question','Methode: Statistik und Soziale Frage','Zahlen als Quelle — Armut, Löhne, Urbanisierung kritisch lesen.']
  ],
  '10':[
   ['War epoch opens: 1914–1918 in world context','Kriegsepoche: 1914–1918 im Weltkontext','Jgst 10 (kurzes 20. Jahrhundert): Kriegsende, Revolutionen, Versailles.'],
   ['Weimar Republic: democracy under pressure','Weimarer Republik: Demokratie unter Druck','Verfassung, Krisen, Republikfeindschaft — Chancen und Scheitern.'],
   ['NS dictatorship: destruction of democracy','NS-Diktatur: Zerstörung der Demokratie','Errichtung des totalitären Staates — Rechtsstaat, Parlament, Pluralismus, Führerdiktatur.'],
   ['NS crimes and the Shoah','NS-Verbrechen und Shoah','Verfolgung, Vernichtungskrieg, Holocaust — Erinnerung und Verantwortung.'],
   ['Second World War in Europe and the world','Zweiter Weltkrieg in Europa und der Welt','1939–1945: Verlauf, Widerstand, Kriegsende und Folgen.'],
   ['Germany after 1945: occupation and division','Deutschland nach 1945: Besatzung und Teilung','Trizone, Währungsreform, zwei deutsche Staaten 1949.'],
   ['Two German states: BRD and DDR','Zwei deutsche Staaten: BRD und DDR','Systemkonkurrenz, Mauerbau, Alltag im Vergleich.'],
   ['East-West conflict from 1914–1990 perspective','Ost-West-Konflikt im Blick des kurzen 20. Jahrhunderts','Blockkonfrontation, Kubakrise, Entspannung, 1989/90 Wiedervereinigung.'],
   ['Preparation for the Oberstufe: source analysis','Vorbereitung auf die Oberstufe: Quellenanalyse','Methode: Quellengattung, Kontext, Aussage — Basis für KCGO-Kompetenzen.']
  ],
  '11':[
   ['E-phase method: history as reconstruction','E-Phase: Geschichte als Rekonstruktion','KCGO Einführungsphase: Hypothesen, Quellenkritik, Darstellungen vergleichen.'],
   ['E1 Rule and society in antiquity','E1 Herrschaft und Gesellschaft in der Antike','Athen: direkte Demokratie zur Zeit des Perikles — Strukturen und Grundlagen.'],
   ['E1 Rome: republic and principate','E1 Rom: Republik und Prinzipat','Herrschaftsformen im Vergleich — verbindliches Themenfeld E.1 (Antike und Mittelalter).'],
   ['E1 Middle Ages: feudal order','E1 Mittelalter: Feudalordnung','Lehensstaat, Kirche, Ständewelt als Herrschaftsform.'],
   ['E2 Early modern rule: absolutism to constitutions','E2 Frühe Neuzeit: Absolutismus bis Verfassungen','Herrschaftslegitimation im Wandel — Aufklärung und Revolutionen.'],
   ['E3 The long nineteenth century','E3 Das lange 19. Jahrhundert','Industrielle Revolution, soziale Bewegungen, Nationalstaatsbildung.'],
   ['Historical culture: monuments and anniversaries','Geschichtskultur: Denkmäler und Jahrestage','A6: politische und ästhetisch-mediale Dimensionen von Geschichtskultur lesen.'],
   ['Comparing diachron and synchron','Diachron und synchron vergleichen','U7: kriteriengeleitete Vergleiche historischer Phänomene (KC ÜSekII).'],
   ['Semester review: E-phase portfolio','Semesterbilanz: Portfolio der E-Phase','Methode: eigene Lernreise dokumentieren — Übergang in die Qualifikationsphase.']
  ],
  '12':[
   ['Q1 Freedom rights: movements and reforms','Q1 Freiheitsrechte: Bewegungen und Reformen','Individuelle Freiheitsrechte und ihre Durchsetzung: soziale Bewegungen, Aufstände, Reformen, Revolutionen (KCGO Q1).'],
   ['Q1 Russian revolutions 1917 in context','Q1 Russische Revolutionen 1917 im Kontext','Rezeption und Bewertung von Revolutionen im Wandel der Zeit.'],
   ['Q2 The world between democracy and dictatorship','Q2 Die Welt zwischen Demokratie und Diktatur','1917–1945: das Zeitalter der Extreme im weltpolitischen Kontext (KCGO Q2 verbindlich).'],
   ['Q2 NS dictatorship: destroying democracy and human rights','Q2 NS-Diktatur: Zerstörung von Demokratie und Menschenrechten','Q2.3: Deutschland und Europa — totalitärer Staat, Verfolgung, Vernichtung.'],
   ['Q2 Global crises and wars 1917–1945','Q2 Weltpolitische Faktoren 1917–1945','Q2.4: globale Krisen und Kriege — Verlauf und Verflechtung.'],
   ['Q2 Russian Revolution and Stalin\u2019s USSR','Q2 Russische Revolution und Sowjetunion Stalins','Q2.5: das kommunistische Gegenmodell im Vergleich zur NS-Herrschaft.'],
   ['Sources: speeches and propaganda 1917–1945','Quellen: Reden und Propaganda 1917–1945','Methode: Wirkungsabsicht von Quellen analysieren (KC A-Kompetenz).'],
   ['Controversies: war guilt and interpretation','Kontroversen: Kriegsausbruch und Deutung','LK-Niveau: Interpretationen und Kontroversen zum Kriegsausbruch vertiefen.'],
   ['Year review: era of extremes in essays','Jahresbilanz: Zeitalter der Extreme im Essay','Methode: argumentativer Aufsatz mit Quellenbelegen.']
  ],
  '13':[
   ['Q3 After 1945: bipolar world','Q3 Nach 1945: bipolare Welt','KCGO Q3: Blockkonfrontation, Deutschland in Ost und West, europäische Integration.'],
   ['Q3 Near East in global confrontation','Q3 Naher Osten in weltpolitischer Konfrontation','Suezkrise, Sechstagekrieg, Friedensbemühungen, Rolle der USA und der UdSSR.'],
   ['Q3 Germany, Israel and the Middle East conflict','Q3 Deutschland, Israel und der Nahostkonflikt','LK: Trägt Deutschland eine besondere Verantwortung? Europäische Erinnerungsorte.'],
   ['Q4 Historical culture in the present','Q4 Geschichtskultur in der Gegenwart','Q4.1–Q4.2: öffentlicher Umgang mit Geschichte — Gedenktage, Denkmäler, Filme.'],
   ['Q4 Myths and legends: their function','Q4 Mythen und Legenden: ihre Funktion','Q4.3: Wahrnehmungen und Deutungen von Geschichte im Wandel.'],
   ['Q4 Remembering crimes: memory cultures in Europe and Asia','Q4 Verbrechen erinnern: Erinnerungskulturen in Europa und Asien','Q4.4: nationale Erinnerungskulturen — Yom HaShoah, Gedenken in Deutschland, Frankreich, Israel.'],
   ['Q4 How the past is (re)constructed in media','Q4 Wie Vergangenheit medial (re)konstruiert wird','Q4.5: Film, Social Media, Serialisierung von Geschichte bewerten.'],
   ['Exam craft: Abitur source analysis','Prüfungswerkstatt: Abitur-Quellenanalyse','Methode: steuernde Aufgabe, Materialbasis, Erörterung — historische Argumentation strukturieren.'],
   ['Cycle review: from Spuren to Urteil','Bilanz des Zyklus: von der Spur zum Urteil','W1–O4 im Rückblick: Geschichtsbewusstsein als Schulabschlusskompetenz.']
  ]
 },
 geography:{
  '5':[
   ['Orientation on Earth and near space','Orientierung auf der Erde und im Nahraum','KC Erdkunde (Gymnasium, DGfG-Basis): Karte, Himmelsrichtungen, Nahraum erkunden.'],
   ['Maps and topography of the neighbourhood','Karten und Topographie des Nahraums','Topographische Karten lesen, Frankfurt/Hessen Nahraum als Fallstudie.'],
   ['Germany: states and landscape regions','Deutschland: Länder und Landschaftsräume','Verwaltungsgliederung und Großlandschaften im Überblick.'],
   ['Weather and climate basics','Wetter und Klima: Grundzüge','Witterung beobachten, Klimaelemente messen — Instrumente und Station.'],
   ['Life in the near space: farm and market','Leben im Nahraum: Hof und Markt','Naherholung, Landwirtschaft, Versorgung — außerschulischer Lernort Bauernhof.'],
   ['Rivers and water in our region','Flüsse und Wasser in unserer Region','Main, Rhein, Wassernutzung — ökologische Bildung im Nahraum.'],
   ['Europe: neighbours and orientation','Europa: Nachbarn und Orientierung','Europa als Raum: Staaten, Sprachen, Verbindungslinien.'],
   ['Settlement: village, town, city','Siedlung: Dorf, Kleinstadt, Großstadt','Siedlungsformen vergleichen — Stadtteilerkundung als Projekt.'],
   ['Method: atlas and simple sketch maps','Methode: Atlas und Skizzenkarten','Methode: Kartenzeichen, Legende, erste eigene Kartenskizze.']
  ],
  '6':[
   ['Earth in the solar system','Die Erde im Sonnensystem','Stellung und Bewegung der Erde — planetare Eigenschaften, Tag/Nacht, Jahreszeiten (astronomischer Baustein des KC).'],
   ['Building the earth: endogenous processes','Aufbau der Erde: endogene Prozesse','Erdkörper, Plattentektonik, Vulkanismus und Erdbeben — Auswirkungen auf Raum und Mensch.'],
   ['Shaping the surface: exogenous processes','Formung der Oberfläche: exogene Prozesse','Verwitterung, Erosion, Sedimentation — Reliefentstehung lesen.'],
   ['Climate zones and vegetation','Klimazonen und Vegetation','Erde: Relief und Klima — Zonierung der Ökosphäre.'],
   ['Human intervention in the natural household','Eingriffe des Menschen in den Naturhaushalt','Auswirkungen bewerten: Boden, Wasser, Luft — Nachhaltigkeit als Prinzip.'],
   ['Endangered habitats','Gefährdete Lebensräume','Tropen, Küsten, Gebirge — Konflikte von Nutzung und Schutz.'],
   ['Field places: Senckenberg and Grube Messel','Lernorte: Senckenberg und Grube Messel','Außerschulische Lernorte als Erdkunde-Quellen (Fossilfundstätte Welterbe).'],
   ['Earth facts: reading climate diagrams','Erdkunde-Werkstatt: Klimadiagramme lesen','Methode: Diagramm, Statistik, Simplex-Werte vergleichen.'],
   ['Method: satellite images and globes','Methode: Satellitenbilder und Globen','Methode: Maßstab, Projektion, digitale Erdmodelle.']
  ],
  '7':[
   ['Germany as economic area','Deutschland als Wirtschaftsraum','KC-Schwerpunkt Deutschland: Standorte, Strukturen, Wandel der Industrie.'],
   ['Population and settlement in Germany','Bevölkerung und Siedlung in Deutschland','Demografischer Wandel, Stadt-Land-Gefälle, Wanderungen.'],
   ['Water networks and risks','Gewässernetze und Risiken','Rhein, Elbe, Hochwasser — Wasserwirtschaft und Konflikte.'],
   ['Energy: sources and transitions','Energie: Quellen und Energiewende','Konventionell vs. erneuerbar — Raumansprüche und Akzeptanz.'],
   ['Agriculture between market and ecology','Landwirtschaft zwischen Markt und Ökologie','Nutzungskonkurrenz, Biodiversität, EU-Agrarpolitik im Überblick.'],
   ['Traffic routes and mobility','Verkehrsnetze und Mobilität','Infrastruktur, Logistik, Nachhaltigkeit — Frankfurt als Drehkreuz.'],
   ['Protected areas and Natura 2000','Schutzgebiete und Natura 2000','Nationalparks, Biosphärenreservate — Raum für Natur und Nutzung.'],
   ['Regional study: Hesse in Germany','Regionalstudie: Hessen in Deutschland','Makroregionen Hessens — Kontraste Rhein-Main, Nordhessen, Mittelgebirge.'],
   ['Method: thematic maps of Germany','Methode: thematische Karten Deutschlands','Methode: Kartogramme und Kartodiagramme korrekt lesen.']
  ],
  '8':[
   ['Europe: nature and nations','Europa: Natur und Staatenwelt','Großlandschaften, Klima europäisch, Staaten und Sprachen im Überblick.'],
   ['EU: institutions and integration','EU: Institutionen und Integration','Aufgaben, Entscheidungswege, Erweiterungen — Europa als Raumordnung.'],
   ['Migration in and to Europe','Migration in und nach Europa','Push/Pull, Arbeitsmigration, Flucht — Folgen für Räume.'],
   ['Disparities and convergence','Disparitäten und Konvergenz','Kern-Rand-Zonen, Strukturfonds — Regionen im Aufholen.'],
   ['Economic cores of Europe','Wirtschaftskerne Europas','Blue Banana, Metropolräume — Standortfaktoren im Vergleich.'],
   ['Nature regions under pressure','Naturräume unter Druck','Mittelmeerküsten, Alpen, Moore — Nutzungskonflikte.'],
   ['Climate change hits Europe','Klimawandel trifft Europa','Beobachtungen, Szenarien, Anpassung — europäische Politik im Überblick.'],
   ['Case studies: two European regions','Fallstudien: zwei europäische Regionen','Methode: Regionalvergleich mit Kriterien und Quellen.'],
   ['Method: atlas work Europe-wide','Methode: Atlasarbeit europaweit','Methode: Maßstabwechsel, Statistikquellen des Eurostat.']
  ],
  '9':[
   ['Globalization: flows and networks','Globalisierung: Ströme und Netzwerke','Waren, Kapital, Information — Weltwirtschaftsräume verstehen (DGfG MSA-Vorbereitung).'],
   ['Resources and their conflicts','Rohstoffe und ihre Konflikte','Erdöl, Seltene Erden, Wasser — Zugänge und Verteilungskämpfe.'],
   ['Population growth and food','Bevölkerungswachstum und Ernährung','Demografie global, Ernährungssicherheit, grüne Gentechnik-Diskurs.'],
   ['Urbanization of the world','Urbanisierung der Welt','Megastädte, Slums, Shrinkage — urbane Lebensräume im Kontrast.'],
   ['Water: global conflicts','Wasser: globale Konflikte','Wasserstress, Staudämme, internationale Flüsse — Fälle am Nil und Jordan.'],
   ['Climate change: global observations','Klimawandel: globale Beobachtungen','Emissionen, Folgen, Klimazonen im Wandel — Nachhaltigkeitsziele.'],
   ['Development and development policy','Entwicklung und Entwicklungspolitik','Indizes, Kontroversen von Hilfe, Fairer Handel — Perspektivenwechsel.'],
   ['Tourism: opportunities and pressure','Tourismus: Chancen und Belastungen','Fernreisen, Overtourism, Nachhaltigkeit — Inselbeispiele.'],
   ['Method: MSA tasks with world maps','Methode: MSA-Aufgaben mit Weltkarten','Methode: DGfG-Standardaufgaben — materialgestützte Raumanalyse.']
  ],
  '10':[
   ['Consolidation: Earth\u2019s system in overview','Konsolidierung: Erdsystem im Überblick','Physische und anthropogeographische Vernetzung als Abschluss der Sek I.'],
   ['Topographic mastery Germany/Europe','Topographische Sicherheit Deutschland/Europa','KC MSA-Standard: Raumvorstellung Deutschland und Europa festigen.'],
   ['Conflict fields: resources and climate','Konfliktfelder: Ressourcen und Klima','Fallanalysen: Öl, Kobalt, Trinkwasser — Interessen und Folgen.'],
   ['Sustainability as criterion','Nachhaltigkeit als Kriterium','SDGs im Raumbezug — Bewertung von Raumnutzung mit Kriterien.'],
   ['Presentation exam: geography topic','Präsentationsprüfung: Erdkunde-Thema','Abschlussverfahren Klasse 10: Präsentationsprüfung als Erdkunde-Baustein (Erdkunde ist nicht zentral geprüft — onest dokumentiert).'],
   ['Project: local field study','Projekt: lokale Geländestudie','Geländearbeit: Beobachtung, Befragung, Kartierung, Bericht.'],
   ['Cities of the world in comparison','Städte der Welt im Vergleich','Frankfurt, Mumbai, Kairo — Kriterienraster urbane Qualität.'],
   ['Data literacy: statistics and diagrams','Datenkompetenz: Statistik und Diagramme','Methode: Indizes (HDI), Diagramm-Deutung, Quellenkritik.'],
   ['Transition to the Oberstufe: geographic questions','Übergang zur Oberstufe: geographische Fragen','Methode: Forschungsfrage entwickeln — Vorbereitung auf KCGO Erdkunde.']
  ],
  '11':[
   ['E-phase: human–environment system Earth','Einführungsphase: Mensch-Umwelt-System Erde','KCGO E1/E2: Brücke in die Qualifikationsphase; verbindlich sind die Themenfelder E.1, E.2, E.4 und E.5.'],
   ['E.1 Tourism in Europe','E.1 Tourismus in Europa','Verbindliches Themenfeld: Tourismus zwischen Massentourismus, räumlichen Wirkungen und Nachhaltigkeitsdiskussion.'],
   ['E.2 Human–environment systems in the tropics','E.2 Mensch-Umwelt-Systeme in den Tropen','Verbindliches Themenfeld: tropische Mensch-Umwelt-Beziehungen mit Nutzung, ökologischen Prozessen und Zielkonflikten.'],
   ['E.4 Climate change and glocal challenges','E.4 Klimawandel – glokale Herausforderungen','Verbindliches Themenfeld: globale Klimadynamik mit räumlich unterschiedlichen lokalen Folgen.'],
   ['E.5 Living with volcanic and earthquake risks','E.5 Leben mit Vulkanismus und Erdbeben','Verbindliches Themenfeld: endogene Naturgefahren, Vulnerabilität, Vorsorge und konkrete Raumbeispiele.'],
   ['E.3 Global systems and the syndrome concept','E.3 Globale Systeme und das Syndromkonzept','Ergänzendes KCGO-Themenfeld; nicht eines der vier für die Einführungsphase verbindlichen Felder.'],
   ['E.6 Monsoon change','E.6 Herausforderungen durch die Veränderung des Monsuns','Ergänzendes KCGO-Themenfeld; regionale Folgen des Klimawandels am Beispiel des Monsuns.'],
   ['Methods: spatial analysis and source evaluation','Methoden: Raumanalyse und Quellenbewertung','Karten, Maßstabsebenen, geographische Fragestellungen und materialgestützte Raumanalyse.'],
   ['E-phase portfolio and transition to Q1','E-Phase: Portfolio und Übergang zu Q1','Sicherung der Basiskonzepte und Methoden; keine Behauptung einer landesweit einheitlichen Reihenfolge.']
  ],
  '12':[
   ['Q1: extracting and processing raw materials','Q1: Erschließung und Abbau von Rohstoffen','KCGO Q1.1: Rohstofflagerstätten, Abbau, Aufbereitung, räumliche Folgen und Nutzungskonflikte.'],
   ['Q1: scarce raw materials and supply risks','Q1: Globale Herausforderung knapper Rohstoffe','KCGO Q1.2: Knappheit, Verteilung, globale Abhängigkeiten und mögliche Strategien.'],
   ['Q1: raw materials and development','Q1: Rohstoffe – Voraussetzung für Entwicklung?','KCGO Q1.3: Chancen und Zielkonflikte zwischen Rohstoffnutzung, Wertschöpfung und Entwicklung.'],
   ['Q1: sustainable energy supply','Q1: Zukunftsfähige, nachhaltige Energieversorgung','KCGO Q1.4: Versorgungssicherheit, Energiewende, räumliche Voraussetzungen und Nachhaltigkeit.'],
   ['Q1: water as a contested resource','Q1: Wasser im 21. Jahrhundert – ein umkämpfter Rohstoff?','KCGO Q1.5: Wasserverfügbarkeit, Nutzungskonkurrenz, grenzüberschreitende Einzugsgebiete und Kooperation.'],
   ['Q2: sustainable spatial development in Germany and Europe','Q2: Nachhaltige Siedlungsentwicklung und Raumordnung in Deutschland und Europa','KCGO Q2.1: Leitbild Nachhaltigkeit, Raumordnung und politische Umsetzung auf mehreren Maßstabsebenen.'],
   ['Q2: cities and structural change','Q2: Städte im Strukturwandel','KCGO Q2.2: nachhaltige Stadtentwicklung im Kontext marktwirtschaftlicher Strukturwandelprozesse.'],
   ['Q2: rural spaces and regional prospects','Q2: Ländliche Räume und ihre Perspektiven','KCGO Q2.3: Herausforderungen, Potenziale und nachhaltige Entwicklung ländlicher Räume.'],
   ['Q2: growing and shrinking cities','Q2: Wachsen oder schrumpfen – Städte steuern','KCGO Q2.4/Q2.5: Stadtentwicklung, Wachstums- und Schrumpfungsprozesse sowie Möglichkeiten der Steuerung.']
  ],
  '13':[
   ['Q3.1: development cooperation and the 2030 Agenda','Q3.1: Entwicklungszusammenarbeit und Agenda 2030','Verbindlicher Themenbereich: Entwicklungszusammenarbeit und internationale Konflikte in einer globalisierten Staatenwelt.'],
   ['Q3.2: globalized economy and sustainable development','Q3.2: Globalisierte Wirtschaft und nachhaltige Entwicklung','Verbindlicher Themenbereich: Strukturwandel der Weltwirtschaft und Möglichkeiten nachhaltiger Entwicklung.'],
   ['Q3.3: agriculture in industrialized countries','Q3.3: Landwirtschaft in Industrieländern','Verbindlicher Themenbereich: unterschiedliche Möglichkeiten einer nachhaltigen Bewirtschaftung.'],
   ['Q3.4: industrial heritage and Industry 4.0','Q3.4: Altindustrielles Erbe und Industrie 4.0','Verbindlicher Themenbereich: Strukturwandel zwischen altindustrialisierten Räumen und neuer Industrie.'],
   ['Q3.5: firms, global competition and employment','Q3.5: Unternehmen, Globalisierung und Arbeitsplätze','Verbindlicher Themenbereich: globaler raum- und nachhaltigkeitsrelevanter Wettbewerb und seine Folgen.'],
   ['Q4.1: sustainable futures in the European Union','Q4.1: Nachhaltige Zukunftsgestaltung in der Europäischen Union','KCGO Q4: Voraussetzungen nachhaltiger Entwicklungen in der Europäischen Union.'],
   ['Q4.2: population and migration','Q4.2: Bevölkerung und Migration','KCGO Q4: demographische Entwicklungen, Wanderungsbewegungen und ihre räumlichen Wechselwirkungen.'],
   ['Q4.3: sustainable food production','Q4.3: Nachhaltige Nahrungsmittelproduktion','KCGO Q4: Produktionsweisen, Ressourcennutzung, Ernährungssicherheit und Nachhaltigkeit.'],
   ['Methods: regional synthesis and Abitur preparation','Methoden: Regionalanalyse und Abiturvorbereitung','Materialgestützte Raumanalyse und Synthese über Q3/Q4; die konkrete Schwerpunktsetzung folgt dem Erlass und der Schule.']
  ]
 }
};
