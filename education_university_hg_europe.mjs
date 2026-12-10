// University (Bologna first cycle, Licență/Laurea/Licence/BA-BSc) history and
// geography year-paths for the finished countries: RO, GB-ENG, MD, FR, IT, PL, AT.
// National frameworks set the cycle and the disciplinary fields; universities
// own the annual study plans, so the ordering below is an original advisory
// arc over the official disciplinary fields and is never marked as a mandated
// national order. Rows are [en, ro, focus], merged into HG_SCHOOL_PLANS with
// per-year curriculum sources registered in HG_SCHOOL_SOURCES.
// Disciplinary fields cited: IT — D.M. 270/2004 classe L-06, SSD L-ANT/02-03,
// M-STO/01-04, M-GGR/01-02; master LM-84 Scienze storiche (D.M. 16.03.2007).
// GB-ENG — QAA Subject Benchmark Statements (History; Geography).
// RO/MD — ARACIS/MECC Bologna cycles; FR — Bologna licence framework;
// PL — Licencjat under Prawo o szkolnictwie wyższym i nauce (Dz.U. 2018 poz. 1668).
export const UNIVERSITY_HG_YEARS={
 'RO':[
  {id:'universitate-anul-1',ro:'Universitate · Licență anul I',en:'University · Bachelor year 1'},
  {id:'universitate-anul-2',ro:'Universitate · Licență anul II',en:'University · Bachelor year 2'},
  {id:'universitate-anul-3',ro:'Universitate · Licență anul III',en:'University · Bachelor year 3'}
 ],
 'GB-ENG':[
  {id:'university-year-1',ro:'Universitate · anul I (BA/BSc)',en:'University · BA/BSc Year 1'},
  {id:'university-year-2',ro:'Universitate · anul II (BA/BSc)',en:'University · BA/BSc Year 2'},
  {id:'university-year-3',ro:'Universitate · anul III (BA/BSc)',en:'University · BA/BSc Year 3'}
 ],
 'MD':[
  {id:'higher-education-year-1',ro:'Universitate · Licență anul I',en:'University · Bachelor year 1'},
  {id:'higher-education-year-2',ro:'Universitate · Licență anul II',en:'University · Bachelor year 2'},
  {id:'higher-education-year-3',ro:'Universitate · Licență anul III',en:'University · Bachelor year 3'}
 ],
 'FR':[
  {id:'higher-education-year-1',ro:'Université · Licence L1',en:'University · Licence L1'},
  {id:'higher-education-year-2',ro:'Université · Licence L2',en:'University · Licence L2'},
  {id:'higher-education-year-3',ro:'Université · Licence L3',en:'University · Licence L3'}
 ],
 'IT':[
  {id:'higher-education-year-1',ro:'Università · Laurea anul I (L-06)',en:'Università · Laurea year 1 (L-06)'},
  {id:'higher-education-year-2',ro:'Università · Laurea anul II (L-06)',en:'Università · Laurea year 2 (L-06)'},
  {id:'higher-education-year-3',ro:'Università · Laurea anul III (L-06)',en:'Università · Laurea year 3 (L-06)'}
 ],
 'PL':[
  {id:'higher-education-year-1',ro:'Uniwersytet · Licencjat rok I',en:'University · Bachelor year 1'},
  {id:'higher-education-year-2',ro:'Uniwersytet · Licencjat rok II',en:'University · Bachelor year 2'},
  {id:'higher-education-year-3',ro:'Uniwersytet · Licencjat rok III',en:'University · Bachelor year 3'}
 ],
 'DE':[
  {id:'higher-education-year-1',ro:'Universität · Bachelor Jahr 1',en:'University · Bachelor year 1'},
  {id:'higher-education-year-2',ro:'Universität · Bachelor Jahr 2',en:'University · Bachelor year 2'},
  {id:'higher-education-year-3',ro:'Universität · Bachelor Jahr 3',en:'University · Bachelor year 3'}
 ],
 // Austria: Universität Wien Bachelor (UA 033 603 Geschichte, UA 033 655 Geographie,
 // UA 033 617 Deutsche Philologie) — 6 Semester / 180 ECTS, Studienjahre 1–3.
 'AT':[
  {id:'higher-education-year-1',ro:'Universität · Bachelor Jahr 1',en:'University · Bachelor year 1'},
  {id:'higher-education-year-2',ro:'Universität · Bachelor Jahr 2',en:'University · Bachelor year 2'},
  {id:'higher-education-year-3',ro:'Universität · Bachelor Jahr 3',en:'University · Bachelor year 3'}
 ]
};
export const UNIVERSITY_HG_LESSONS={
 'RO':{
  history:{
   'universitate-anul-1':[
    ['Historiography and the historian\u2019s method','Istoriografie și metoda istoricului','Ciclul licenței (Bologna/ARACIS): introducere în istoriografie, tipologia surselor, critica externă și internă, bibliografia disciplinară.'],
    ['Ancient history of the Near East, Greece and Rome','Istoria antică a Orientului Apropiat, Greciei și Romei','Arcul convențional al anului I: civilizațiile antice ca fond al disciplinei, cu surse literare și epigrafice.'],
    ['Greek and Roman history through sources','Istoria greacă și romană prin surse','Lectura surselor antice (L-ANT analog în RO): texte traduse, inscripții, numismatică.'],
    ['Early medieval worlds','Lumea medievală timpurie','Istoria medievală universală a anului I: migratii, Bizanț, Islam, imperiul carolingian.'],
    ['Medieval Romania\u2019s space before the state','Spațiul românesc medieval înaintea statelor','Istoria românilor I: geto-dacii, romanitatea, formarea voievozelor — arc convențional al anului I.'],
    ['Archives and palaeography workshop','Atelier de arhive și paleografie','Introducere practică: arhive, paleografie, transcriere — competențe de cercetare ale anului I.'],
    ['Historical cartography and maps','Cartografie istorică','Citirea hărților istorice, localizarea proceselor istorice, instrumente digitale.'],
    ['Writing history: academic essay','Scrierea istoriei: eseu academic','Competența de redactare academică: citare, aparate critic, bibliografie.'],
    ['Year review: sources to synthesis','Recapitulare: de la surse la sinteză','Sinteza anului I; planurile de învățământ sunt instituționale — ordinea rămâne orientativă.']
   ],
   'universitate-anul-2':[
    ['High and late medieval Europe','Europa medievală clasică și târzie','Anul II: feudalitate, cruciade, orașe, universități, criza secolului XIV.'],
    ['Medieval Romanian principalities','Statele românești medievale','Istoria românilor II: Moldova și Țara Românească, instituții, relații externe.'],
    ['The early modern world: discoveries and Reformation','Lumea modernă timpurie: descoperiri și Reformă','Istoria universală modernă I: descoperirile, Reforma, statele moderne.'],
    ['Early modern institutions and economy','Instituții și economie în epoca modernă','Anul II: absolutism, comerț colonial, premodern economic.'],
    ['Modern history of Romanians I','Istoria românilor modernă I','Anul II: 1821, Regulamentul organic, 1848, Unirea Principatelor.'],
    ['Sources of the modern era: press and archives','Sursele epocii moderne: presă și arhive','Lectura presei, registrelor, statisticilor istorice.'],
    ['Statistics and quantitative history','Statistica și istoria cantitativă','Metode cantitative: serii statistice, demografie istorică.'],
    ['Historiographical schools','Școli istoriografice','Debates: pozitivism, Annales, istorie culturală — historiografia anului II.'],
    ['Year review: medieval to modern transitions','Recapitulare: tranziții medievale și moderne','Sinteza anului II; ordinea temelor rămâne a universității.']
   ],
   'universitate-anul-3':[
    ['The contemporary world: wars and systems','Lumea contemporană: războaie și sisteme','Anul III: WWI, totalitarisme, WWII, războiul rece — istorie universală contemporană.'],
    ['Contemporary Romanians: Great Union and interwar Romania','Românii în epoca contemporană: Marea Unire și România interbelică','Istoria românilor III: 1918, România Mare, dictatoriele, comunismul, 1989.'],
    ['Historiography of the contemporary age','Istoriografia epocii contemporane','Dezbateri metodologice asupra istoriei recente și a surselor sale.'],
    ['Oral history and memory','Istorie orală și memorie','Metode de istorie orală, memoria colectivă, etică cercetării.'],
    ['Digital humanities for historians','Humanities digitale pentru istorici','Instrumente digitale: baze de date, GIS istoric, digital scholarly editing.'],
    ['Research seminar: sources and project','Seminar de cercetare: surse și proiect','Proiect de cercetare pentru licență: întrebare, corpus, metoda.'],
    ['History teaching and public history','Didactica istoriei și istoria publică','Opțional didactic/public history: comunicarea istoriei.'],
    ['Bachelor dissertation','Disertația de licență','Elaborarea și susținerea lucrării de licență.'],
    ['Year review: from research to dissertation','Recapitulare: de la cercetare la disertație','Sinteza ciclului licenței; master-ul (an II Bologna) rămâne următorul pas.']
   ]
  },
  geography:{
   'universitate-anul-1':[
    ['Physical geography I: geomorphology','Geografie fizică I: geomorfologie','Licență Geografie (Bologna/ARACIS): structura scoarței, procese geomorfologice, hărți morfologice.'],
    ['Physical geography I: climatology','Geografie fizică I: climatologie','Elemente de climatologie: bilanț radiativ, circulația generală, climele Terrei.'],
    ['Hydrology and biogeography','Hidrologie și biogeografie','Rețele hidrografice, regimuri; soluri și vegetație — fundamentele anului I.'],
    ['Cartography and topography','Cartografie și topografie','Sisteme de proiecție, scară, semne convenționale; lucrul cu hărți topografice.'],
    ['Introduction to GIS','Introducere în SIG','Sisteme informatice geografice: date vectoriale/raster, geometrie, atribut.'],
    ['Romania\u2019s physical geography','Geografia fizică a României','Unități de relief, climă, ape — fondul regional al anului I.'],
    ['Field practice I','Practică de teren I','Ieșiri de teren: măsurători, observație, jurnal de teren.'],
    ['Geographic statistics','Statistica geografică','Indicatori, serii de date, reprezentări grafice.'],
    ['Year review: physical systems and tools','Recapitulare: sisteme fizice și instrumente','Sinteza anului I; planurile de învățământ sunt instituționale.']
   ],
   'universitate-anul-2':[
    ['Human geography: population','Geografie umană: populația','Anul II: demografie, migrații, tranzitie, urbanizare.'],
    ['Settlements and urban systems','Așezări și sisteme urbane','Orașe, ierarhii urbane, rețele de așezări.'],
    ['Economic geography','Geografie economică','Sectoare economice, aglomerări, globalizare economică.'],
    ['Romania\u2019s human geography','Geografia umană a României','Populația, așezările, economiile regionale ale României.'],
    ['Regional geography of continents','Geografia regională a continentelor','Analiza regională comparată: Europa, Asia, Africa, Americi.'],
    ['Remote sensing','Teledetecție','Imagini satelitare, interpretare, aplicatii în geografie.'],
    ['Soil and water management','Gestionarea solurilor și apelor','Riscuri, resurse, management — aplicatii fizice ale anului II.'],
    ['Field practice II','Practică de teren II','Studii de caz regionale, chestionare, cartare de teren.'],
    ['Year review: human systems and regions','Recapitulare: sisteme umane și regiuni','Sinteza anului II; ordinea rămâne a universității.']
   ],
   'universitate-anul-3':[
    ['Territorial planning','Planificare teritorială','Anul III: planificarea spațiului, planuri urbane, evaluare de impact.'],
    ['Environmental geography','Geografie de mediu','Degrădare, protecție, dezvoltare durabilă — aplicatii ale anului III.'],
    ['Tourism geography','Geografia turismului','Resurse turistice, fluvii turistice, planificare turistică.'],
    ['Political geography','Geografie politică','Frontiere, regiuni, geopolitică — aplicatii contemporane.'],
    ['GIS project','Proiect SIG','Proiect integrat de date spațiale pentru teritoriul românesc.'],
    ['Quantitative methods in geography','Metode cantitative în geografie','Analize spațiale, modele, statistica multivariată.'],
    ['Geography didactics','Didactica geografiei','Opțional didactic: predarea geografiei.'],
    ['Bachelor dissertation','Disertația de licență','Elaborarea și susținerea lucrării de licență.'],
    ['Year review: applied geography','Recapitulare: geografie aplicată','Sinteza ciclului licenței; master-ul rămâne următorul pas.']
   ]
  }
 },
 'GB-ENG':{
  history:{
   'university-year-1':[
    ['Approaches to history','Approaches to history','QAA Subject Benchmark Statement (History): awareness of historiography, kinds of evidence and argument.'],
    ['Medieval history field','Medieval history field','Year 1 breadth: a medieval period module with primary-source reading.'],
    ['Early modern history field','Early modern history field','Year 1 breadth: an early modern module with documents and debate.'],
    ['Modern history field','Modern history field','Year 1 breadth: a modern period module with sources and interpretations.'],
    ['Working with primary sources','Working with primary sources','Benchmark skill: handling primary sources, transcription, source criticism.'],
    ['Historical argument and essay writing','Historical argument and essay writing','Benchmark skill: building evidence-based argument in essays.'],
    ['Bibliography and referencing','Bibliography and referencing','Academic integrity: bibliography, referencing, literature search.'],
    ['Digital resources for historians','Digital resources for historians','Catalogues, digitised archives and datasets for historical study.'],
    ['Year review','Year review','Departments design their own modules; the benchmark sets outcomes, not a fixed order.']
   ],
   'university-year-2':[
    ['Deeper period study','Deeper period study','Year 2: sustained study of a period with historiographical debate.'],
    ['Historiography in practice','Historiography in practice','Evaluating rival interpretations and schools of thought.'],
    ['Themes in comparative history','Themes in comparative history','Comparative and thematic approaches across periods and places.'],
    ['Quantitative and digital history','Quantitative and digital history','Datasets, mapping and quantitative evidence in historical study.'],
    ['Local and regional archives','Local and regional archives','Archive-based project work: finding aids, catalogues, ethics.'],
    ['Group research project','Group research project','Collaborative inquiry and presentation of historical research.'],
    ['Public history','Public history','Heritage, museums and the public uses of the past.'],
    ['Research skills for the dissertation','Research skills for the dissertation','Proposal writing, literature review, methodology for Year 3.'],
    ['Year review','Year review','Departments design their own modules; the benchmark sets outcomes, not a fixed order.']
   ],
   'university-year-3':[
    ['Special subject with documents','Special subject with documents','Year 3: document-led special subject at research-frontier level.'],
    ['Advanced historiography','Advanced historiography','Critical engagement with classic and current scholarship.'],
    ['Global and non-Western histories','Global and non-Western histories','Broadening beyond national canons per the benchmark\u2019s breadth expectation.'],
    ['History in the world today','History in the world today','Contemporary relevance, policy and contested pasts.'],
    ['Dissertation research','Dissertation research','Supervised original research on a self-set question.'],
    ['Dissertation writing','Dissertation writing','Sustained written argument of c. 10,000 words.'],
    ['Viva and presentation skills','Viva and presentation skills','Oral defence and conference-style presentation.'],
    ['Careers and impact','Careers and impact','Translating historical skills beyond the degree.'],
    ['Year review','Year review','Departments design their own modules; the benchmark sets outcomes, not a fixed order.']
   ]
  },
  geography:{
   'university-year-1':[
    ['Earth systems and physical processes','Earth systems and physical processes','QAA benchmark (Geography): landforms, hydrology, atmosphere, biosphere fundamentals.'],
    ['Human geography foundations','Human geography foundations','Society-space relations: population, economy, urbanisation.'],
    ['Geographical skills: cartography and GIS','Geographical skills: cartography and GIS','Maps, GIS fundamentals and spatial data handling.'],
    ['Fieldwork I','Fieldwork I','Benchmark: field-based observation and data collection.'],
    ['Statistics for geographers','Statistics for geographers','Descriptive statistics, distributions, hypothesis basics.'],
    ['Geographies of the British Isles','Geographies of the British Isles','Regional grounding in the home archipelago.'],
    ['Sustainability and environment','Sustainability and environment','Environment-society interactions and sustainability framings.'],
    ['Academic writing in geography','Academic writing in geography','Essays, reports and referencing conventions.'],
    ['Year review','Year review','Departments design their own modules; the benchmark sets outcomes, not a fixed order.']
   ],
   'university-year-2':[
    ['Advanced physical geography','Advanced physical geography','Process geomorphology, biogeography or climatology options.'],
    ['Advanced human geography','Advanced human geography','Economic, social, cultural or political geography options.'],
    ['Remote sensing and environmental monitoring','Remote sensing and environmental monitoring','Satellite imagery and environmental change detection.'],
    ['Quantitative methods and analysis','Quantitative methods and analysis','Regression, spatial analysis and research design.'],
    ['Qualitative methods','Qualitative methods','Interviews, surveys and ethnographic approaches.'],
    ['Fieldwork II (residential)','Fieldwork II (residential)','Overseas or residential field course with independent projects.'],
    ['Research design','Research design','Framing questions, ethics and methods for the dissertation.'],
    ['Geographies of global change','Geographies of global change','Climate, migration and development debates.'],
    ['Year review','Year review','Departments design their own modules; the benchmark sets outcomes, not a fixed order.']
   ],
   'university-year-3':[
    ['Specialist physical options','Specialist physical options','Research-linked advanced physical modules.'],
    ['Specialist human options','Specialist human options','Research-linked advanced human modules.'],
    ['Applied GIS and spatial analysis','Applied GIS and spatial analysis','Project-based geocomputation and spatial modelling.'],
    ['Environmental management','Environmental management','Governance, policy and applied environmental practice.'],
    ['Fieldwork III / expeditions','Fieldwork III / expeditions','Student-led field investigations.'],
    ['Dissertation','Dissertation','Independent research project of c. 8,000-12,000 words.'],
    ['Professional and employability skills','Professional and employability skills','Placements, consultancy-style projects, career translation.'],
    ['Contemporary debates','Contemporary debates','Anthropocene, decolonising geography, ethics of research.'],
    ['Year review','Year review','Departments design their own modules; the benchmark sets outcomes, not a fixed order.']
   ]
  }
 },
 'MD':{
  history:{
   'higher-education-year-1':[
    ['Method and historiography','Metodă și istoriografie','Licență Istorie (Bologna/MECC): tipologia surselor, critica istorică, istoriografia națională și universală.'],
    ['Antiquity in the Carpathian-Dniester space','Antichitatea în spațiul carpato-dnistrean','Anul I: geto-dacii, romanizarea, cultura materială — fondul regional.'],
    ['Ancient universal history','Istorie universală antică','Orientul Apropiat, Grecia, Roma — arc convențional al anului I.'],
    ['Medieval universal history I','Istorie universală medievală I','Migratii, Bizanț, Islam, Europa carolingiană.'],
    ['Moldova\u2019s medieval beginnings','Începuturile medievale ale Moldovei','Istoria românilor I: ținuturile, voievozii, instituții.'],
    ['Palaeography and archives','Paleografie și arhive','Competențe practice: paleografie slavonă și latină, arhive naționale.'],
    ['Historical cartography','Cartografie istorică','Hărți istorice, localizare, instrumente digitale.'],
    ['Academic writing','Scriere academică','Eseu istoric, citare, bibliografie.'],
    ['Year review','Recapitulare','Planurile de învățământ sunt instituționale — ordinea rămâne orientativă.']
   ],
   'higher-education-year-2':[
    ['Medieval universal history II','Istorie universală medievală II','Criza secolului XIV, orașe, universități, cuceriri ottomane.'],
    ['Medieval Romanian history: Ștefan cel Mare era','Istoria românilor medievale: era lui Ștefan cel Mare','Anul II: consolidarea statelor, relații cu vecinii, Biserica.'],
    ['Early modern universal history','Istorie universală modernă timpurie','Descoperiri, Reformă, state moderne, economie colonială.'],
    ['Modern Romanian history I','Istoria românilor modernă I','Anexarea Basarabiei 1812, 1848, Unirea, independența.'],
    ['Sources of the modern era','Sursele epocii moderne','Presă, statistici, acte oficiale — ateliere de lectură.'],
    ['Quantitative history','Istorie cantitativă','Demografie istorică, serii statistice.'],
    ['Historiographical debates','Dezbateri istoriografice','Școli și interpretări; memoria istorică.'],
    ['Museum and heritage practice','Practică muzeală și patrimoniu','Opțional: muzeografie, patrimoniu cultural.'],
    ['Year review','Recapitulare','Ordinea temelor rămâne a universității.']
   ],
   'higher-education-year-3':[
    ['Contemporary universal history','Istorie universală contemporană','Anul III: WWI, totalitarisme, WWII, războiul rece, după 1989.'],
    ['Bessarabia and the modern Romanian state','Basarabia și statul român modern','1918, România interbelică, 1940-1944, RSSM, independența 1991.'],
    ['History of the Holocaust and totalitarian memory','Istoria Holocaustului și memoria totalitară','Surse, memorie, educație — teme contemporane.'],
    ['Oral history','Istorie orală','Interviuri, etică, arhive orale.'],
    ['Digital history','Istorie digitală','Baze de date, GIS istoric, editare digitală.'],
    ['Research seminar','Seminar de cercetare','Proiect de licență: întrebare, corpus, metoda.'],
    ['History didactics','Didactica istoriei','Opțional didactic: predarea istoriei.'],
    ['Bachelor thesis','Lucrarea de licență','Elaborarea și susținerea lucrării.'],
    ['Year review','Recapitulare','Sinteza ciclului licenței; master-ul rămâne pasul următor.']
   ]
  },
  geography:{
   'higher-education-year-1':[
    ['Physical geography I: geomorphology','Geografie fizică I: geomorfologie','Licență Geografie (Bologna/MECC): relief, procese, hărți morfologice.'],
    ['Climatology','Climatologie','Bilanț radiativ, circulația generală, climele Terrei.'],
    ['Hydrology','Hidrologie','Rețele și regimuri hidrice; bazine hidrografice.'],
    ['Cartography and topography','Cartografie și topografie','Proiecții, scară, semne convenționale.'],
    ['Introduction to GIS','Introducere în SIG','Date vectoriale/raster, geometrie, atribut.'],
    ['Moldova\u2019s physical geography','Geografia fizică a Moldovei','Relieful, clima, apele Republicii Moldova — fond regional.'],
    ['Field practice I','Practică de teren I','Observații, măsurători, jurnal de teren.'],
    ['Geographic statistics','Statistica geografică','Indicatori și reprezentări grafice.'],
    ['Year review','Recapitulare','Planurile de învățământ sunt instituționale.']
   ],
   'higher-education-year-2':[
    ['Population geography','Geografia populației','Demografie, migrații, urbanizare.'],
    ['Settlement geography','Geografia așezărilor','Orașe, sate, sisteme de așezări.'],
    ['Economic geography','Geografie economică','Sectoare, aglomerări, globalizare.'],
    ['Moldova\u2019s human geography','Geografia umană a Moldovei','Populația, așezările, economiile regionale.'],
    ['Regional geography of continents','Geografia regională a continentelor','Analize regionale comparate.'],
    ['Remote sensing','Teledetecție','Imagini satelitare și monitorizare.'],
    ['Field practice II','Practică de teren II','Studii de caz regionale, cartare.'],
    ['Landscape science','Știința peisajului','Structura și dinamica peisajelor.'],
    ['Year review','Recapitulare','Ordinea rămâne a universității.']
   ],
   'higher-education-year-3':[
    ['Territorial planning','Planificare teritorială','Planuri urbane, evaluare de impact.'],
    ['Environmental geography','Geografie de mediu','Riscuri, protecție, dezvoltare durabilă.'],
    ['Tourism geography','Geografia turismului','Resurse și planificare turistică.'],
    ['Political geography','Geografie politică','Frontiere, regiuni, geopolitică.'],
    ['GIS project','Proiect SIG','Proiect integrat pentru teritoriul Republicii Moldova.'],
    ['Quantitative methods','Metode cantitative','Analize spațiale, modele.'],
    ['Geography didactics','Didactica geografiei','Opțional didactic.'],
    ['Bachelor thesis','Lucrarea de licență','Elaborarea și susținerea lucrării.'],
    ['Year review','Recapitulare','Sinteza ciclului licenței; master-ul rămâne pasul următor.']
   ]
  }
 },
 'FR':{
  history:{
   'higher-education-year-1':[
    ['Méthodologie historique','Méthodologie historique','Licence d\u2019histoire (Bologna): typologie des sources, critique documentaire, bibliographie.'],
    ['Histoire ancienne','Histoire ancienne','L1: Orient ancien, Grèce, Rome — arc conventionnel de l\u2019année.'],
    ['Sources de l\u2019Antiquité','Sources de l\u2019Antiquité','Textes, épigraphie, numismatique — ateliers de lecture.'],
    ['Histoire médiévale I','Histoire médiévale I','Haut Moyen Âge: migrations, Byzance, Islam, Carolingiens.'],
    ['Géohistoire et cartes','Géohistoire et cartes','Lire et produire des cartes historiques.'],
    ['Initiation à la recherche','Initiation à la recherche','Question de recherche, corpus, fiche de lecture.'],
    ['Écriture académique','Écriture académique','Dissertation et commentaire de documents à l\u2019université.'],
    ['Langues et sciences auxiliaires','Langues et sciences auxiliaires','Langues anciennes/modernes, sciences auxiliaires de l\u2019histoire.'],
    ['Bilan de l\u2019année','Bilan de l\u2019année','Les maquettes relèvent des universités — ordre indicatif.']
   ],
   'higher-education-year-2':[
    ['Histoire médiévale II','Histoire médiévale II','L2: féodalité, villes, Église, crise du XIVe siècle.'],
    ['Histoire moderne','Histoire moderne','XVIe-XVIIIe: États modernes, Réforme, économie atlantique.'],
    ['Histoire contemporaine I','Histoire contemporaine I','Révolution française, XIXe siècle, nations et empires.'],
    ['Histoire de la France et des territoires','Histoire de la France et des territoires','Arc national: construction de l\u2019État, sociétés locales.'],
    ['Sources modernes et contemporaines','Sources modernes et contemporaines','Presse, archives départementales, statistiques.'],
    ['Histoire quantitative','Histoire quantitative','Séries statistiques, démographie historique.'],
    ['Historiographie','Historiographie','Écoles et débats: Annales et au-delà.'],
    ['Stage ou projet de recherche','Stage ou projet de recherche','Stage, archives ou projet collectif.'],
    ['Bilan de l\u2019année','Bilan de l\u2019année','Ordre indicatif; chaque université définit sa maquette.']
   ],
   'higher-education-year-3':[
    ['Histoire contemporaine II','Histoire contemporaine II','L3: guerres mondiales, totalitarismes, guerre froide, décolonisations.'],
    ['Histoire du temps présent','Histoire du temps présent','Mémoire, sources orales, éthique de l\u2019histoire récente.'],
    ['Histoire globale et connectée','Histoire globale et connectée','Histoire transnationale, mondes non-occidentaux.'],
    ['Humanités numériques','Humanités numériques','Bases de données, SIG historique, édition numérique.'],
    ['Séminaire de recherche','Séminaire de recherche','Projet de mémoire: question, corpus, méthode.'],
    ['Enseignement et didactique','Enseignement et didactique','Préparation aux métiers de l\u2019enseignement (concours).'],
    ['Public histoire','Public histoire','Médiation, musées, archives ouvertes au public.'],
    ['Mémoire de licence','Mémoire de licence','Rédaction et soutenance du mémoire.'],
    ['Bilan du cycle','Bilan du cycle','Le master (M1-M2) reste l\u2019étape suivante du parcours Bologna.']
   ]
  },
  geography:{
   'higher-education-year-1':[
    ['Géographie physique I: géomorphologie','Géographie physique I: géomorphologie','Licence de géographie (Bologna): reliefs, processus, cartographie morphologique.'],
    ['Climatologie','Climatologie','Bilan radiatif, circulation générale, climats du monde.'],
    ['Hydrologie','Hydrologie','Réseaux et régimes hydrographiques, bassins.'],
    ['Cartographie et topographie','Cartographie et topographie','Projections, échelles, sémiologie graphique.'],
    ['Initiation aux SIG','Initiation aux SIG','Données vectorielles/raster, géométrie, attributs.'],
    ['Géographie de la France','Géographie de la France','Milieux et régions françaises — fond régional de L1.'],
    ['Terrain I','Terrain I','Sorties de terrain: observation, mesures, carnet.'],
    ['Statistiques pour géographes','Statistiques pour géographes','Indicateurs, séries, représentations graphiques.'],
    ['Bilan de l\u2019année','Bilan de l\u2019année','Les maquettes relèvent des universités — ordre indicatif.']
   ],
   'higher-education-year-2':[
    ['Géographie de la population','Géographie de la population','L2: démographie, migrations, urbanisation.'],
    ['Géographie urbaine','Géographie urbaine','Villes, réseaux urbains, métropolisation.'],
    ['Géographie économique','Géographie économique','Secteurs, agglomérations, mondialisation productive.'],
    ['Géographie de la France: territoires et sociétés','Géographie de la France: territoires et sociétés','Arc national des territoires français.'],
    ['Géographie régionale du monde','Géographie régionale du monde','Analyse régionale comparée des continents.'],
    ['Télédétection','Télédétection','Images satellitaires et suivi environnemental.'],
    ['Terrain II','Terrain II','Études de cas régionales, cartographie de terrain.'],
    ['Science du paysage','Science du paysage','Structure et dynamique des paysages.'],
    ['Bilan de l\u2019année','Bilan de l\u2019année','Ordre indicatif; chaque université définit sa maquette.']
   ],
   'higher-education-year-3':[
    ['Aménagement du territoire','Aménagement du territoire','L3: planification urbaine, évaluation d\u2019impact.'],
    ['Géographie de l\u2019environnement','Géographie de l\u2019environnement','Risques, protection, durabilité.'],
    ['Géographie du tourisme','Géographie du tourisme','Ressources et planification touristiques.'],
    ['Géographie politique','Géographie politique','Frontières, régions, géopolitique.'],
    ['Projet SIG','Projet SIG','Projet intégrée de données spatiales.'],
    ['Méthodes quantitatives','Méthodes quantitatives','Analyses spatiales et modélisation.'],
    ['Didactique de la géographie','Didactique de la géographie','Préparation aux métiers de l\u2019enseignement.'],
    ['Mémoire de licence','Mémoire de licence','Rédaction et soutenance du mémoire.'],
    ['Bilan du cycle','Bilan du cycle','Le master (M1-M2) reste l\u2019étape suivante du parcours Bologna.']
   ]
  }
 },
 'IT':{
  history:{
   'higher-education-year-1':[
    ['Metodo della ricerca storica','Metodo della ricerca storica','Laurea L-06 (D.M. 270/2004): tipologia delle fonti, critica documentaria, bibliografia.'],
    ['Storia del vicino Oriente antico','Storia del vicino Oriente antico','Anno I: L-OR/01 — Mesopotamia, Egitto, Anatolia.'],
    ['Storia greca','Storia greca','L-ANT/02: polis, colonizzazione, guerre persiane, Alessandro.'],
    ['Storia romana','Storia romana','L-ANT/03: repubblica, principato, tardoantico — fonti letterarie ed epigrafiche.'],
    ['Epigrafia e fonti materiali','Epigrafia e fonti materiali','Ateliers: epigrafe, numismatica, archeologia come fonte storica.'],
    ['Storiografia antica e moderna','Storiografia antica e moderna','Dalla storiografia antica alla storiografia contemporanea.'],
    ['Cartografia storica','Cartografia storica','Leggere e produrre carte storiche; GIS introduttivo.'],
    ['Scrivere la storia','Scrivere la storia','Saggio accademico, citazione, bibliografia.'],
    ['Bilancio dell\u2019anno','Bilancio dell\u2019anno','I piani di studio sono di ateneo — ordine indicativo.']
   ],
   'higher-education-year-2':[
    ['Storia medievale','Storia medievale','M-STO/01: altomedioevo, Islam, Impero e regni, feudalismo, crise del XIV secolo.'],
    ['Storia moderna','Storia moderna','M-STO/02: Età moderna — Stato moderno, Riforma, economia atlantica.'],
    ['Storia dell\u2019Europa orientale','Storia dell\u2019Europa orientale','M-STO/03: Bizanzio, mondo slavo, confini orientali.'],
    ['Storia medievale e moderna d\u2019Italia','Storia medievale e moderna d\u2019Italia','Arc nazionale: comuni, Signorie, Stati italiani.'],
    ['Fonti medievali e moderne','Fonti medievali e moderne','Paleografia, diplomatica, archivistica — atelières di lectura.'],
    ['Storia economica e sociale','Storia economica e sociale','Serie statistiche, demografia storica, prezzi e popolazione.'],
    ['Paleografia','Paleografia','Competenza pratica di lettura delle scritture antiche.'],
    ['Laboratorio di ricerca','Laboratorio di ricerca','Progetto di ricerca: domanda, corpus, metodo.'],
    ['Bilancio dell\u2019anno','Bilancio dell\u2019anno','Ordine indicativo; ogni ateneo definisce il proprio piano.']
   ],
   'higher-education-year-3':[
    ['Storia contemporanea','Storia contemporanea','M-STO/04: Risorgimento, guerrre mondiali, totalitarismi, guerra fredda, Repubblica.'],
    ['Storia del Novecento italiano','Storia del Novecento italiano','Fascismo, Resistenza, crescita economica, memoria pubblica.'],
    ['Storia delle religioni e del cristianesimo','Storia delle religioni e del cristianesimo','M-STO/06-07: opzionale religioso-culturale.'],
    ['Storia della scienza e delle tecniche','Storia della scienza e delle tecniche','M-STO/05: scienza, tecnica, società.'],
    ['Storia digitale e public history','Storia digitale e public history','Basi dati, GIS storico, usi pubblici della storia.'],
    ['Storia economica contemporanea','Storia economica contemporanea','SECS-P/04: sviluppo, crisi, integrazione europea.'],
    ['Seminaro di ricerca','Seminaro di ricerca','Progetto della tesi: domanda, fonti, metodo.'],
    ['Tesi di laurea','Tesi di laurea','Redazione e discussione della tesi triennale.'],
    ['Bilancio del ciclo','Bilancio del ciclo','La laurea magistrale (es. LM-84 Scienze storiche) resta il passo successivo.']
   ]
  },
  geography:{
   'higher-education-year-1':[
    ['Geografia fisica I: geomorfologia','Geografia fisica I: geomorfologia','M-GGR/01 (L-06, D.M. 270/2004): rilievi, processi, cartografia morfologica.'],
    ['Climatologia','Climatologia','Bilancio radiativo, circolazione generale, climi del mondo.'],
    ['Idrografia','Idrografia','Reti e regimi idrici, bacini idrografici.'],
    ['Cartografia e topografia','Cartografia e topografia','Proiezioni, scala, semiologia grafica.'],
    ['Introduzione ai GIS','Introduzione ai GIS','Dati vettoriali/raster, geometria, attributi.'],
    ['Geografia dell\u2019Italia','Geografia dell\u2019Italia','Ambiti e regioni italiane — fondo regionale del primo anno.'],
    ['Tirocinio sul campo I','Tirocinio sul campo I','Uscite sul terreno: osservazione, misure, diario.'],
    ['Statistica per geografi','Statistica per geografi','Indicatori, serie, rappresentazioni grafiche.'],
    ['Bilancio dell\u2019anno','Bilancio dell\u2019anno','I piani di studio sono di ateneo — ordine indicativo.']
   ],
   'higher-education-year-2':[
    ['Geografia della popolazione','Geografia della popolazione','M-GGR/01: demografia, migrazioni, urbanizzazione.'],
    ['Geografia urbana','Geografia urbana','Città, reti urbane, metropolizzazione.'],
    ['Geografia economico-politica','Geografia economico-politica','M-GGR/02: settori, agglomerazioni, globalizzazione.'],
    ['Geografia dell\u2019Italia: territori e società','Geografia dell\u2019Italia: territori e società','Arc nazionale dei territori italiani.'],
    ['Geografia regionale del mondo','Geografia regionale del mondo','Analisi regionale comparata dei continenti.'],
    ['Telerilevamento','Telerilevamento','Immagini satellitari e monitoraggio ambientale.'],
    ['Tirocinio sul campo II','Tirocinio sul campo II','Casi studio regionali, cartografia sul terreno.'],
    ['Scienza del paesaggio','Scienza del paesaggio','Struttura e dinamica dei paesaggi.'],
    ['Bilancio dell\u2019anno','Bilancio dell\u2019anno','Ordine indicativo; ogni ateneo definisce il proprio piano.']
   ],
   'higher-education-year-3':[
    ['Pianificazione territoriale','Pianificazione territoriale','Anno III: piani urbani, valutazione d\u2019impatto.'],
    ['Geografia dell\u2019ambiente','Geografia dell\u2019ambiente','Rischi, protezione, sostenibilità.'],
    ['Geografia del turismo','Geografia del turismo','Risorse e pianificazione turistiche.'],
    ['Geografia politica','Geografia politica','Confini, regioni, geopolitica.'],
    ['Progetto GIS','Progetto GIS','Progetto integrato di dati spaziali per il territorio italiano.'],
    ['Metodi quantitativi','Metodi quantitativi','Analisi spaziali e modellazione.'],
    ['Didattica della geografia','Didattica della geografia','Preparazione all\u2019insegnamento (AB24).'],
    ['Tesi di laurea','Tesi di laurea','Redazione e discussione della tesi triennale.'],
    ['Bilancio del ciclo','Bilancio del ciclo','La laurea magistrale resta il passo successivo del percorso Bologna.']
   ]
  }
 },
 'PL':{
 history:{
  'higher-education-year-1':[
   ['Metoda badań historycznych','Metoda badań historycznych','Licencjat (Prawo o szkolnictwie wyższym i nauce, Dz.U. 2018 poz. 1668): typologia źródeł, krytyka dokumentu, bibliografia.'],
   ['Starożytność: Grecja i Rzym','Starożytność: Grecja i Rzym','Rok I: polis, republika, cesarstwo — źródła literackie i epigrafika.'],
   ['Histografia antyczna','Histografia antyczna','Od Herodota do Tacyta; narodziny gatunku historycznego.'],
   ['Nauki pomocnicze historii','Nauki pomocnicze historii','Epigrafika, numizmatyka, archeologia jako źródło historyczne.'],
   ['Warsztat: kwerenda i przypis','Warsztat: kwerenda i przypis','Kwerenda archiwalna, przypis, bibliografia — seminarium wprowadzające.'],
   ['Kartografia historyczna','Kartografia historyczna','Czytanie i tworzenie map historycznych; wprowadzenie do GIS.'],
   ['Polska w starożytności i wczesne Średniowiecze','Polska w starożytności i wczesne Średniowiecze','Tło ogólne i słowiańskie początki — arc konwencjonalny programu.'],
   ['Pisać historię','Pisać historię','Esej akademicki: teza, argumentacja, cytowanie.'],
   ['Bilans roku','Bilans roku','Plany studiów ustala senat uczelni — kolejność orientacyjna.']
  ],
  'higher-education-year-2':[
   ['Historia średniowiecza','Historia średniowiecza','Rok II: wczesne i pełne Średniowiecze, islam, cesarstwo, feudalizm.'],
   ['Historia nowożytna','Historia nowożytna','Państwo nowożytne, reformacja, gospodarka atlantycka, oświecenie.'],
   ['Historia Europy Wschodniej','Historia Europy Wschodniej','Bizancjum, Słowianie, Rzeczpospolita i jej sąsiedzi — tło wschodnie.'],
   ['Dzieje Polski do 1815','Dzieje Polski do 1815','Arc narodowy: Piastowie, Jagiellonowie, Rzeczpospolita szlachecka, rozbiory.'],
   ['Paleografia','Paleografia','Praktyka czytania pism dawniejszych: karolina, humanistyczna, ruska.'],
   ['Źródła średniowieczne i nowożytne','Źródła średniowieczne i nowożytne','Dyplomatyka, archiwistyka — warsztat czytania źródła.'],
   ['Historia gospodarcza i społeczna','Historia gospodarcza i społeczna','Serie statystyczne, demografia historyczna, ceny i ludność.'],
   ['Laboratorium badawcze','Laboratorium badawcze','Projekt: pytanie, korpus źródeł, metoda.'],
   ['Bilans roku','Bilans roku','Kolejność orientacyjna; każdy uniwersytet ma własny program.']
  ],
  'higher-education-year-3':[
   ['Historia najnowsza','Historia najnowsza','Rok III: XIX–XX w., totalitaryzmy, wojny światowe, zimna wojna.'],
   ['Dzieje Polski XIX i XX wieku','Dzieje Polski XIX i XX wieku','Powstania, II Rzeczpospolita, wojna, PRL, Solidarność, III Rzeczpospolita.'],
   ['Historia Norymberga — pamięć i polityka historyczna','Pamięć i polityka historyczna','Katyn, Powstanie Warszawskie, spory o pamięć w publicznej przestrzeni.'],
   ['Historia nauki i techniki','Historia nauki i techniki','Nauka, technika i społeczeństwo w epoce przemysłowej i po niej.'],
   ['Historia cyfrowa i public history','Historia cyfrowa i public history','Bazy danych, GIS historyczny, publiczne użycia przeszłości.'],
   ['Historia ekonomiczna XIX–XX wieku','Historia ekonomiczna XIX–XX wieku','Rozwój, kryzysy, integracja europejska — dane i interpretacje.'],
   ['Seminarium dyplomowe','Seminarium dyplomowe','Projekt pracy licencjackiej: pytanie, źródła, metoda.'],
   ['Praca licencjacka','Praca licencjacka','Redakcja i obrona pracy licencjackiej.'],
   ['Bilans cyklu','Bilans cyklu','Studia magisterskie pozostają następnym etapem ścieżki bolońskiej.']
  ]
 },
 geography:{
  'higher-education-year-1':[
   ['Geografia fizyczna I: geomorfologia','Geografia fizyczna I: geomorfologia','Licencjat (Prawo o szkolnictwie wyższym i nauce, Dz.U. 2018 poz. 1668): rzeźba, procesy, kartografia morfologiczna.'],
   ['Klimatologia','Klimatologia','Bilans energetyczny, cyrkulacja ogólna, klasy klimatyczne świata.'],
   ['Hydrografia','Hydrografia','Sieci i reżimy wodne, zlewnie, gospodarka wodna.'],
   ['Kartografia i topografia','Kartografia i topografia','Odwzorowania, skala, semiologia graficzna.'],
   ['Wprowadzenie do GIS','Wprowadzenie do GIS','Dane wektorowe i rastrowe, geometria, atrybuty.'],
   ['Geografia Polski','Geografia Polski','Regiony fizycznogeograficzne i społeczno-ekonomiczne Polski.'],
   ['Praktyka terenowa I','Praktyka terenowa I','Wyjazdy badawcze: obserwacja, pomiary, dziennik terenowy.'],
   ['Statystyka dla geografów','Statystyka dla geografów','Wskaźniki, szeregi, reprezentacje graficzne.'],
   ['Bilans roku','Bilans roku','Plany studiów ustala senat uczelni — kolejność orientacyjna.']
  ],
  'higher-education-year-2':[
   ['Geografia ludności','Geografia ludności','Rok II: demografia, migracje, urbanizacja.'],
   ['Geografia miast','Geografia miast','Miasta, sieci miejskie, metropolizacja, suburbanizacja.'],
   ['Geografia ekonomiczna','Geografia ekonomiczna','Sektory, aglomeracje, globalizacja produkcji i usług.'],
   ['Geografia regionalna Polski','Geografia regionalna Polski','Arc narodowy regionów Polski — kontrasty rozwoju.'],
   ['Geografia regionalna świata','Geografia regionalna świata','Porównawcza analiza regionalna kontynentów.'],
   ['Teledetekcja','Teledetekcja','Obrazy satelitarne i monitorowanie środowiska.'],
   ['Praktyka terenowa II','Praktyka terenowa II','Studia przypadków regionalnych, kartografia terenowa.'],
   ['Geografia krajobrazu','Geografia krajobrazu','Struktura i dynamika krajobrazu.'],
   ['Bilans roku','Bilans roku','Kolejność orientacyjna; program ustala uczelnia.']
  ],
  'higher-education-year-3':[
   ['Planowanie przestrzenne','Planowanie przestrzenne','Rok III: plany miejscowe, oceny oddziaływania na środowisko.'],
   ['Geografia środowiska','Geografia środowiska','Ryzyka, ochrona przyrody, zrównoważony rozwój.'],
   ['Geografia turyzmu','Geografia turyzmu','Zasoby i planowanie turystyki, waloryzacja regionów.'],
   ['Geografia polityczna','Geografia polityczna','Granice, regiony, geopolityka — źródła napięć.'],
   ['Projekt GIS','Projekt GIS','Zintegrowany projekt danych przestrzennych dla regionu.'],
   ['Metody ilościowe','Metody ilościowe','Analizy przestrzenne i modelowanie.'],
   ['Didaktyka geografii','Didaktyka geografii','Przygotowanie do nauczania (przygotowanie pedagogiczne).'],
   ['Praca licencjacka','Praca licencjacka','Redakcja i obrona pracy licencjackiej.'],
   ['Bilans cyklu','Bilans cyklu','Studia magisterskie pozostają następnym etapem ścieżki bolońskiej.']
  ]
 }
 },
 'DE':{
  history:{
   'higher-education-year-1':[
    ['Method of historical research','Methodik des historischen Forschens','Bachelor (KMK accreditation, Bologna cycle): Quellenkritik, Bibliographieren, Fragestellung.'],
    ['Ancient history: Greece and Rome','Alte Geschichte: Griechen und Römer','Jahr 1: Polis, Republik, Prinzipat — epigraphische und literarische Quellen.'],
    ['Medieval history I','Mittelalterliche Geschichte I','Früh- und Hochmittelalter: Herrschaftsordnungen, Kirche, Lebenswelten.'],
    ['Auxiliary sciences of history','Historische Hilfswissenschaften','Epigraphik, Numismatik, Paläographie, Archivkunde.'],
    ['Historiography from antiquity to now','Historiographie von der Antike bis zur Gegenwart','Geschichtsschreibung als Spiegel ihres jeweiligen Kontexts.'],
    ['Workshop: archives and citation','Übung: Archive und Zitieren','Archivrecherche, Belegapparate, wissenschaftlicher Essay.'],
    ['German history to 1648','Deutsche Geschichte bis 1648','Germania, Reich und Fürsten — nationaler Arc, hochschulseitig geordnet.'],
    ['Historical cartography and GIS','Historische Kartographie und GIS','Karten als Quellen und Werkzeuge — Einführung in den digitalen Atlas.'],
    ['Year review','Jahresbilanz','Studienpläne beschließt die Universität — Reihenfolge orientierend.']
   ],
   'higher-education-year-2':[
    ['Early modern history','Neuere Geschichte (Frühe Neuzeit)','Reformation, Staatenbildung, atlantische Ökonomie, Aufklärung.'],
    ['East European history','Osteuropäische Geschichte','Reich und Slawen, Rzeczpospolita, Zarenreich — Grenzräume.'],
    ['Economic and social history','Wirtschafts- und Sozialgeschichte','Serien, Preise, Bevölkerung — quantitative Zugänge.'],
    ['German history 1648–1815','Deutsche Geschichte 1648–1815','Altes Reich, Napoleon, Reformen — nationaler Arc Jahr 2.'],
    ['Paleography workshop','Paläographie-Übung','Schriftkunde: Kurrent, Antiqua, Kanzleischriften praktisch lesen.'],
    ['Reading early modern sources','Frühneuzeitliche Quellen lesen','Diplomatik, Aktenkunde, Editionswissenschaft.'],
    ['Global history I','Globalgeschichte I','Vernetzungen seit dem 16. Jahrhundert: Handel, Mission, Migration.'],
    ['Research lab: question and corpus','Forschungslabor: Frage und Korpus','Projektseminar: Fragestellung, Quellenauswahl, Methode.'],
    ['Year review','Jahresbilanz','Reihenfolge orientierend; jedes Institut definiert sein Curriculum.']
   ],
   'higher-education-year-3':[
    ['Contemporary history','Zeitgeschichte','1945 bis Gegenwart: Bundesrepublik, DDR, Einheit, Europa.'],
    ['History of the twentieth century','Geschichte des 20. Jahrhunderts','Weltkriege, Totalitarismen, Kalter Krieg, Dekolonisation.'],
    ['Public history and memory cultures','Public History und Erinnerungskulturen','Denkmäler, Museen, Medien — öffentliche Vergegenwärtigung.'],
    ['History of science and technology','Wissenschafts- und Technikgeschichte','Wissensordnungen und ihr gesellschaftlicher Wandel.'],
    ['Digital history','Digitale Geschichtswissenschaft','Datenbanken, GIS, Fernerkundung historischer Quellen.'],
    ['Global history II','Globalgeschichte II','Nach 1945: Dekolonisation, Blockkonflikt, Globalisierung.'],
    ['Bachelor seminar','Bachelor-Seminar','Abschlussarbeit: Frage, Forschungsstand, Methode.'],
    ['Bachelor thesis','Bachelorarbeit','Schreiben und Verteidigung der Abschlussarbeit.'],
    ['Cycle review','Bilanz des Zyklus','Der Master bleibt die nächste Stufe der Bologna-Architektur.']
   ]
  },
  geography:{
   'higher-education-year-1':[
    ['Physical geography I: geomorphology','Physische Geographie I: Geomorphologie','Bachelor (KMK accreditation, Bologna): Formenschatz, Prozesse, Kartierung.'],
    ['Climatology','Klimatologie','Strahlungsbilanz, Zirkulation, Klimaklassifikation.'],
    ['Hydrogeography','Hydrogeographie','Flusssysteme, Wasserkreislauf, Wasserkonflikte.'],
    ['Cartography and topography','Kartographie und Topographie','Projektionen, Maßstab, Kartensemiotik.'],
    ['Introduction to GIS','Einführung in GIS','Vektor- und Rasterdaten, Geometrie, Attributierung.'],
    ['Geography of Germany','Geographie Deutschlands','Naturräume und Wirtschaftsregionen Deutschlands.'],
    ['Field practice I','Geländepraktikum I','Exkursionen: Beobachten, Messen, Feldtagebuch.'],
    ['Statistics for geographers','Statistik für Geographen','Indikatoren, Reihen, grafische Darstellungen.'],
    ['Year review','Jahresbilanz','Studienpläne beschließt die Universität — Reihenfolge orientierend.']
   ],
   'higher-education-year-2':[
    ['Population geography','Bevölkerungsgeographie','Jahr 2: Demographie, Migration, Urbanisierung.'],
    ['Urban geography','Stadtgeographie','Stadtsysteme, Metropolisierung, Suburbanisierung.'],
    ['Economic geography','Wirtschaftsgeographie','Sektoren, Standorte, globale Wertschöpfungsketten.'],
    ['Regional geography of Germany','Regionalgeographie Deutschlands','Nationaler Arc: Regionen im Vergleich und Wandel.'],
    ['Regional geography of the world','Regionale Geographie der Welt','Kontinentale Raumstrukturen im Vergleich.'],
    ['Remote sensing','Fernerkundung','Satellitenbilder und Umweltmonitoring.'],
    ['Field practice II','Geländepraktikum II','Regionalstudien, Feldkartierung.'],
    ['Landscape ecology','Landschaftsökologie','Struktur und Dynamik von Landschaften.'],
    ['Year review','Jahresbilanz','Reihenfolge orientierend; die Universität beschließt den Plan.']
   ],
   'higher-education-year-3':[
    ['Spatial planning','Raumplanung','Jahr 3: Bauleitplanung, Umweltprüfung.'],
    ['Environmental geography','Umweltgeographie','Risiken, Schutz, Nachhaltigkeit.'],
    ['Tourism geography','Tourismusgeographie','Ressourcen, Steuerung, Regionalentwicklung.'],
    ['Political geography','Politische Geographie','Grenzen, Regionen, Geopolitik.'],
    ['GIS project','GIS-Projekt','Integriertes Raumanalyseprojekt.'],
    ['Quantitative methods','Quantitative Methoden','Räumliche Analyse und Modellierung.'],
    ['Didactics of geography','Didaktik der Geographie','Lehramtsvorbereitung (Fachdidaktik).'],
    ['Bachelor thesis','Bachelorarbeit','Schreiben und Verteidigung der Abschlussarbeit.'],
    ['Cycle review','Bilanz des Zyklus','Der Master bleibt die nächste Stufe der Bologna-Architektur.']
   ]
  }
 }
};
