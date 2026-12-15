import {LIT_RO_GRADE_LESSONS} from './literature_ro_grade_progression.mjs';
import {romanianStudentGradeRows} from './literature_ro_student_path.mjs';
import {LITERATURE_DEEP_UNITS} from './literature_extended_study.mjs';
import {LIT_SEVEN_COUNTRY_PROGRAMS} from './literature_seven_country_tracks.mjs';
import {expandLiteratureEuropeanGrades} from './literature_europe_grade_expansion.mjs';
import {romanianExpandedRows} from './literature_ro_expanded_years.mjs';
import {literatureUniversityPlan} from './literature_university_years.mjs';
// Literature pathways for Europe, referenced against official national/jurisdictional
// publications. A verified framework is NOT an exhaustive list of mandatory works.
// The generic path is explicitly advisory when a country, grade or track is not checked.
import {LIT_EU_COMMON} from './literature_common_program.mjs';
import {NETHERLANDS_EDUCATION_SOURCES,NETHERLANDS_SCHOOL_YEARS} from './education_netherlands_path.mjs';
export {LIT_EU_COMMON} from './literature_common_program.mjs';
export const LIT_EU_PROGRAMS={
 RO:{source:'https://edu.ro/press_rel_11_2026',sourceTitle:'Ministerul Educației: programe Limba și literatura română, clasa a IX-a (2026)',note:'Pentru clasa a IX-a există trasee diferențiate TC, TC+CS Științe sociale și TC+CS Filologie. Profesorul alege operele dintre recomandări; nu impune automat o listă.',regions:false,
 grades:{beginner:['1','2','3','4'],medium:['5','6','7','8','9','10','11','12']},
 tracks:[['TC','Trunchi comun'],['SOC','Umanist – științe sociale'],['FILO','Umanist – filologie']],
 verified:{medium:['9']},
 byGrade:{'9':[
  ['literary','Literatură: module de conținut și forme literare','Competențe literare și culturale, texte alese de profesor în funcție de profil; nu inventa cele cinci titluri de module.','authors'],
  ['interpretation','Lectură, interpretare și context','Interpretarea motivată a textelor, contexte culturale și compararea perspectivelor.','criticism'],
  ['language','Limbă și comunicare','Gramatică funcțională, limbaj adecvat contextului și comunicare.','grammar'],
  ['writing','Redactare, argumentare și reflecție','Producere de texte, eseu și argumentare, diferențiate în funcție de TC/TC+CS.','essay']
 ]}},
 'GB-ENG':{source:'https://www.gov.uk/government/publications/national-curriculum-in-england-english-programmes-of-study/national-curriculum-in-england-english-programmes-of-study',
 sourceTitle:'Department for Education: English, Key Stages 1–4',note:'Programa națională se aplică în Anglia; în KS4, GCSE Literature are cerințe separate, iar exam boards aleg specificațiile. Nu atribui alte reguli Scoției, Țării Galilor sau Irlandei de Nord.',
 grades:{beginner:['Y1','Y2','Y3','Y4','Y5','Y6'],lower:['Y7','Y8','Y9'],medium:['Y10','Y11','Y12','Y13']},
 verified:{beginner:['Y1','Y2','Y3','Y4','Y5','Y6'],lower:['Y7','Y8','Y9'],medium:['Y10','Y11']},
 byLevel:{beginner:[
  ['phonics','Citire, fonetică și vocabular','Decodare, ortografie, fluență și înțelegerea textului.','grammar'],
  ['reading','Lectură de povești, poezii și teatru','Lecturi integrale adecvate vârstei, discuții, inferențe.','genres'],
  ['writing','Compunere, transcriere și revizuire','Planificare, structurare, redactare și gramatică.','composition']
 ],medium:[
  ['read','Reading fiction, non-fiction and texts','Reading across periods and genres; evidence and inference.','genres'],
  ['lit','Prose, poetry, drama and context','Shakespeare and seminal world literature in KS3; for KS4 distinguish GCSE specification.','authors'],
  ['write','Writing, grammar and oral communication','Critical responses, composition, editing and presentation.','essay']
 ]}},
 'GB-SCT':{source:'https://education.gov.scot/curriculum-for-excellence/experiences-and-outcomes/',sourceTitle:'Education Scotland: Curriculum for Excellence',note:'Progres pe Early, First, Second, Third și Fourth levels; școlile pot programa conținutul flexibil. Examinările National 5 / Higher sunt separate.',
 grades:{beginner:['Early','First','Second'],medium:['Third','Fourth','National 5','Higher']},verified:{beginner:['Early','First','Second'],medium:['Third','Fourth']},
 byLevel:{beginner:[['talk','Listening and talking','Experiences and outcomes, dialog and expressive skills.','communication'],['read','Reading and responding','Fluency, comprehension and fiction.','genres'],['write','Writing and creativity','Write for purpose, audience and expression.','composition']],medium:[['talk','Communication and discussion','Express viewpoints and evaluate ideas.','communication'],['reading','Critical literacy and literature','Respond to texts, develop interpretation.','criticism'],['writing','Writing, structuring and editing','Different purposes, evidence, reflection.','essay']]}},
 'GB-WLS':{source:'https://hwb.gov.wales/curriculum-for-wales/areas-of-learning-and-experience/languages-literacy-and-communication/designing-your-curriculum/',sourceTitle:'Welsh Government: Languages, Literacy and Communication',note:'Curriculum for Wales: progresie 1–5, nu listă națională rigidă de opere; limba engleză și galeză au parcursuri relevante.',
 grades:{beginner:['Step 1','Step 2','Step 3'],medium:['Step 4','Step 5']},verified:{beginner:['Step 1','Step 2','Step 3'],medium:['Step 4','Step 5']},
 byLevel:{beginner:[['listen','Understanding languages','Ascultare și înțelegere progresivă.','communication'],['create','Literature and imagination','Povești, poezii și răspuns creativ.','genres'],['express','Expressing ourselves','Citire, scriere, exprimare.','composition']],medium:[['interpret','Literature, form and context','Comparare, interpretare, lectură critică.','criticism'],['communicate','Audience, language and identity','Comunicare, registre și valori culturale.','communication'],['writing','Independent writing','Text argumentativ, creativ și reflexiv.','essay']]}},
 FR:{source:'https://eduscol.education.gouv.fr/4503/francais',sourceTitle:'Éduscol: programmes Français, cycles et lycée',note:'Cycle 4: noul program este introdus eșalonat (5e în 2026, 4e în 2027, 3e în 2028). Première 2026–2027 are un program național de opere distinct. Nu atribui noul program tuturor claselor.',
 grades:{beginner:['CP','CE1','CE2','CM1','CM2'],lower:['6e','5e','4e','3e'],medium:['2nde','1re','terminale']},
 verified:{lower:['5e'],medium:['1re']},
 byGrade:{'1re':[
  ['poetry','Poezie: sec. XIX–XXI','Analizează operele și obiectul de studiu al anului școlar 2026–2027, fără a inventa titlurile obligatorii.','poetry'],
  ['ideas','Literatura de idei: sec. XVI–XVIII','Argumentare, idei și texte în contextul epocii.','criticism'],
  ['novel','Roman și povestire: Evul Mediu–sec. XXI','Interpretarea narațiunii și contexte istorice.','narrative'],
  ['theatre','Teatru: sec. XVII–XXI','Dramaturgie, scene, personaje și interpretare.','theatre']
 ],'5e':[
  ['read','Lecture et compréhension','Înțelegerea și interpretarea textelor prin abordarea actualizată din 2026.','genres'],
  ['language','Étude de la langue','Vocabular, sintaxă și ortografie în contexte.','grammar'],
  ['oral','Expression orale','Exprimare argumentată și ascultare.','communication'],
  ['write','Écriture et révision','Exprimare scrisă, redactare și revizuire.','essay']
 ]}},
 DE:{source:'https://www.kmk.org/bildungsministerkonferenz/bildungsthemen/bildungsstandards.html',sourceTitle:'KMK: Bildungsstandards Deutsch',note:'KMK stabilește standarde; programa și selecția literaturii diferă între Länder. Landul trebuie precizat pentru a pretinde aliniere exactă.',regions:true,
 grades:{beginner:['1','2','3','4'],medium:['5','6','7','8','9','10','11','12','13']},
 byLevel:{medium:[['read','Lesen und mit Texten umgehen','Interpretare și comparație între texte.','genres'],['speak','Sprechen und Zuhören','Prezentare și discuție.','communication'],['write','Schreiben','Analiză, argumentare, proces de redactare.','essay'],['language','Sprache und Sprachgebrauch untersuchen','Reflecție lingvistică.','grammar']]}},
 ES:{source:'https://boe.es/buscar/act.php?id=BOE-A-2022-4975',sourceTitle:'BOE: Real Decreto 217/2022, ESO',note:'Sistemul național stabilește competențe și saberes básicos; fiecare comunitate autonomă își detaliază curriculumul. Pentru lecuri obligatorii locale trebuie regiune și an.',
 regions:true,grades:{beginner:['1 Primaria','2 Primaria','3 Primaria','4 Primaria','5 Primaria','6 Primaria'],medium:['1 ESO','2 ESO','3 ESO','4 ESO','1 Bach','2 Bach']},
 byLevel:{medium:[['read','Comprensión e interpretación','Lectură critică și recunoașterea sensurilor.','genres'],['lit','Educación literaria','Lectură, interpretare, repertoriu literar contextualizat.','authors'],['language','Reflexión sobre la lengua','Gramatică în contexte.','grammar'],['write','Producción y argumentación','Scriere argumentativă și creativă.','essay']]}},
 IT:{source:'https://www.normattiva.it/atto/caricaDettaglioAtto?atto.codiceRedazionale=26G00021&atto.dataPubblicazioneGazzetta=2026-01-27&bloccoAggiornamentoBreadCrumb=true&classica=true&dataVigenza=&generaTabId=true&qId=&tabID=&tipoDettaglio=originario&title=lbl.dettaglioAtto',sourceTitle:'Indicazioni nazionali, Decreto 221/2025',note:'Cadrul pentru primul ciclu se aplică potrivit tranziției normative. Liceele au alte documente; nu considera primul ciclu programă liceală.',
 grades:{beginner:['1 Primaria','2 Primaria','3 Primaria','4 Primaria','5 Primaria'],medium:['1 Secondaria I','2 Secondaria I','3 Secondaria I','1 Superiore','2 Superiore','3 Superiore','4 Superiore','5 Superiore']},
 verified:{beginner:['1 Primaria','2 Primaria','3 Primaria','4 Primaria','5 Primaria'],medium:['1 Secondaria I','2 Secondaria I','3 Secondaria I']},
 byLevel:{beginner:[['listen','Ascoltare e parlare','Ascultare, exprimare, conversație.','communication'],['read','Leggere e interpretare','Citire, interpretare și texte literare potrivite vârstei.','genres'],['write','Scrivere e riflettere sulla lingua','Scriere, reguli și revizuire.','grammar']],medium:[['read','Lettura di testi e letteratura','Proză, poezie, interpretare motivată.','authors'],['talk','Comprensione e comunicazione','Exprimare orală, argumentare.','communication'],['write','Scrittura e riflessione linguistica','Gramatică, creație și redactare.','essay']]}},
 PT:{source:'https://dge.mec.pt/aprendizagens-essenciais-ensino-secundario',sourceTitle:'DGE: Aprendizagens Essenciais Português 10.º–12.º',note:'Plan pe ani de studiu; sursele publică AE pentru 10.º, 11.º și 12.º. Nu utiliza programe explicit revocate.',
 grades:{beginner:['1','2','3','4','5','6'],medium:['7','8','9','10','11','12']},verified:{medium:['10','11','12']},
 byLevel:{medium:[['oral','Oralidade','Înțelegere și comunicare orală.','communication'],['read','Leitura','Strategii de lectură și interpretare.','genres'],['lit','Educação literária','Texte și contexte literare potrivite anului.','authors'],['write','Escrita','Argumentare, redactare, revizuire.','essay'],['gram','Gramática','Reflecție și corectitudine lingvistică.','grammar']]}},
 PL:{source:'https://www.gov.pl/web/edukacja/nowe-podstawy-programowe-wychowania-przedszkolnego-i-ksztalcenia-ogolnego-dla-szkoly-podstawowej-wraz-ze-zmianami-w-ramowych-planach-nauczania-dla-publicznych-szkol-podstawowych--rozporzadzenia-podpisane?sfnsn=wa',sourceTitle:'Ministerstwo Edukacji Narodowej: reforma 2026',note:'Noua programă pentru primar este introdusă gradual, din septembrie 2026 pentru clasele I și IV. Pentru alte clase se aplică documentele în vigoare anterior.',
 grades:{beginner:['I','II','III','IV'],medium:['V','VI','VII','VIII','Liceum I','Liceum II','Liceum III','Liceum IV']},
 verified:{beginner:['I','IV']},byLevel:{beginner:[['read','Czytanie i literatura','Lecturi, înțelegere și cultură.','genres'],['language','Kształcenie językowe','Comunicare, gramatică și vocabular.','grammar'],['create','Tworzenie wypowiedzi','Formulare și redactare.','composition']]}},
 NL:{source:NETHERLANDS_EDUCATION_SOURCES.dutchLanguageGoals,
  sourceTitle:'SLO — Kerndoelen Nederlands (herzien 2026): primair onderwijs en onderbouw voortgezet onderwijs',
  note:'SLO confirmă că noile kerndoelen Nederlands se aplică din 1 august 2026. Școlile pot introduce schimbările etapizat, dar trebuie să ofere, cel târziu în august 2031, educație bazată pe ele. Pentru învățământul primar și secundar inferior, obiectivele 8–9 formulează scopuri generale privind experiența și înțelegerea literară; nu prescriu o secvență fixă de conținut pentru fiecare an școlar. Pachetele originale de mai jos sunt materiale orientative, nu programe anuale oficiale sau liste obligatorii de lecturi. În învățământul secundar superior, programele de examen VMBO/HAVO/VWO diferă după filieră; anii școlari 2026–27 până la 2028–29 sunt ani de pregătire, iar programele noi sunt planificate pentru septembrie 2029. Verifică programa aplicabilă cohortei curente la Examenblad.',
  noteEn:'SLO confirms that the revised Dutch core goals have applied since 1 August 2026. Schools may phase in the changes, but must offer education based on them by August 2031. For primary and lower secondary education, core goals 8–9 set broad aims for literary experience and insight; they do not prescribe a fixed syllabus for each school year. The original practice packs below are advisory materials, not official annual programmes or a compulsory reading list. Upper-secondary examination programmes differ across VMBO, HAVO and VWO tracks; the 2026–27 to 2028–29 school years are preparation years, and updated programmes are planned from September 2029. Check the current cohort’s examination syllabi at Examenblad.',
  noteNl:'SLO bevestigt dat de herziene kerndoelen Nederlands sinds 1 augustus 2026 gelden. Scholen mogen de invoering faseren, maar moeten uiterlijk in augustus 2031 onderwijs aanbieden dat op de nieuwe doelen is gebaseerd. Voor het primair onderwijs en de onderbouw van het voortgezet onderwijs formuleren kerndoelen 8–9 brede doelen voor literaire ervaring en inzicht; zij schrijven geen vaste leerstofvolgorde per schooljaar voor. De originele oefenpakketten hieronder zijn adviesmateriaal, geen officiële jaarprogramma’s of verplichte leeslijst. In de bovenbouw verschillen de examenprogramma’s voor VMBO, HAVO en VWO per leerweg; de schooljaren 2026–27 tot en met 2028–29 zijn voorbereidingsjaren en de vernieuwde programma’s zijn gepland vanaf september 2029. Controleer voor het huidige cohort de examensyllabi bij Examenblad.',
  tracks:[
   ['VMBO-BB','VMBO — filiera de bază (basisberoepsgerichte leerweg)','VMBO — basic vocational pathway','VMBO basisberoepsgerichte leerweg'],
   ['VMBO-KB','VMBO — filiera intermediară (kaderberoepsgerichte leerweg)','VMBO — middle vocational pathway','VMBO kaderberoepsgerichte leerweg'],
   ['VMBO-GLTL','VMBO — filiera mixtă / teoretică (gl/tl)','VMBO — mixed / theoretical pathway','VMBO gemengde / theoretische leerweg'],
   ['HAVO','HAVO — traseu spre învățământ superior aplicat','HAVO — general higher education pathway','HAVO'],
   ['VWO','VWO — traseu pregătitor pentru universitate','VWO — pre-university pathway','VWO']
  ],
  grades:{
   beginner:NETHERLANDS_SCHOOL_YEARS.beginner.map(x=>x.id),
   lower:NETHERLANDS_SCHOOL_YEARS.lower.map(x=>x.id),
   medium:NETHERLANDS_SCHOOL_YEARS.medium.map(x=>x.id)
  },
  curriculumSources:[
   {source:NETHERLANDS_EDUCATION_SOURCES.dutchPrimaryGoals,sourceTitle:'SLO — Kerndoelen Nederlands: primair onderwijs'},
   {source:NETHERLANDS_EDUCATION_SOURCES.dutchLowerSecondaryGoals,sourceTitle:'SLO — Kerndoelen Nederlands: voortgezet onderwijs (onderbouw)'},
   {source:NETHERLANDS_EDUCATION_SOURCES.dutchExamPrograms,sourceTitle:'SLO — Examenprogramma’s Nederlandse taal en literatuur per leerweg (invoering 2029)'},
   {source:NETHERLANDS_EDUCATION_SOURCES.dutchExamblad2027,sourceTitle:'Examenblad 2027 — Nederlands: vmbo bb, vmbo kb, vmbo gl/tl, havo en vwo'}
  ],
  byLevel:{
   beginner:[
    ['communication','Luisteren, lezen, spreken en schrijven','Oefen betekenisvol taalgebruik: begrijp en maak gesproken en geschreven teksten, bespreek ideeën en reflecteer op hoe je leert.','communication'],
    ['language','Taal als systeem en taal in gebruik','Verken woorden, zinnen, spelling, formulering en interpunctie in context; onderzoek ook hoe taalkeuzes bij publiek en situatie passen.','grammar'],
    ['literature','Leeservaring, verhalen en literaire genres','Lees en beluister verschillende literaire teksten, bespreek wat ze betekenen en onderbouw interpretaties met aanwijzingen uit de tekst.','genres']
   ],
   lower:[
    ['communication','Teksten begrijpen, maken en bespreken','Vergelijk zakelijke en literaire teksten, beoordeel bronnen, formuleer ideeën en voer gesprekken met aandacht voor doel, publiek en context.','communication'],
    ['language','Taal, variatie en taalverzorging','Redeneer over vorm en betekenis, spelling en formulering; onderzoek taalvariatie en pas taalkeuzes bewust toe.','grammar'],
    ['literature','Leesvoorkeur, verhalen en genres','Verken uiteenlopende literaire genres en verteltechnieken, ontwikkel een eigen leesvoorkeur en verbind interpretaties met tekstbewijs.','authors']
   ],
   medium:[
    ['communication','Receptieve en productieve taalvaardigheid','Analyseer complexe teksten, werk met bronnen en schrijf of spreek doelgericht voor een publiek; pas dit aan de gekozen leerweg aan.','communication'],
    ['language','Taal als systeem, variatie en overtuigingskracht','Onderzoek stijl, taalverandering en retorische keuzes; gebruik grammaticale en taalkundige kennis functioneel in teksten.','grammar'],
    ['literature','Literaire analyse, genres en context','Lees uiteenlopende literatuur, vergelijk interpretaties en onderbouw analyses met controleerbare tekstgegevens; geen vaste titels worden voorgeschreven.','authors']
   ]
  }
 },
 IE:{source:'https://www.curriculumonline.ie/junior-cycle/junior-cycle-subjects/english/',sourceTitle:'NCCA: Junior Cycle English',note:'Junior Cycle English are trei arii integrate: oral language, reading, writing. Senior Cycle are specificații separate.',
 grades:{beginner:['Primary 1','Primary 2','Primary 3','Primary 4','Primary 5','Primary 6'],medium:['Junior 1','Junior 2','Junior 3','Senior 5','Senior 6']},
 verified:{medium:['Junior 1','Junior 2','Junior 3']},
 byLevel:{medium:[['oral','Oral language','Comunicare și prezentare.','communication'],['reading','Reading','Lectură, literatură și răspuns critic.','authors'],['writing','Writing','Forme, genuri și redactare.','essay']]}},
 FI:{source:'https://www.oph.fi/en/education-and-qualifications/national-core-curriculum-primary-and-lower-secondary-basic-education',sourceTitle:'Finnish National Agency for Education: National core curriculum',note:'Programa de bază este națională; autoritățile locale și școlile definesc detalii. Limba maternă și literatura este o disciplină comună, dar variantele de limbă diferă.',
 grades:{beginner:['1','2','3','4','5','6'],medium:['7','8','9','Upper secondary 1','Upper secondary 2','Upper secondary 3']},
 verified:{beginner:['1','2','3','4','5','6'],medium:['7','8','9']},
 byLevel:{beginner:[['communication','Interaction and expression','Comunicare și exprimare.','communication'],['reading','Interpreting texts','Lectură și receptare.','genres'],['writing','Producing texts','Scriere și vocabular.','composition']],medium:[['read','Reading and literature','Interpretarea textelor și cultura literară.','authors'],['produce','Producing and interpreting texts','Texte argumentate și analize.','essay'],['language','Language and cultural awareness','Limba și contextele culturale.','grammar']]}},
 AT:{source:'https://www.bmb.gv.at/Themen/schule/schulpraxis/lp/lp_ms.html',sourceTitle:'Austria BMB: Lehrplan der Mittelschule',note:'Noul Lehrplan der Mittelschule se aplică progresiv din 2023/24 începând cu anul 5. AHS și alte trasee folosesc planuri separate.',grades:{beginner:['1','2','3','4'],medium:['5','6','7','8','9 AHS','10 AHS','11 AHS','12 AHS']},verified:{medium:['5','6','7','8']},byLevel:{medium:[['read','Lesen und Textverständnis','Lectura, interpretarea și confruntarea critică a textelor.','genres'],['language','Sprachbewusstsein','Gramatică și stil contextualizate.','grammar'],['talk','Zuhören und Sprechen','Comunicare și argumentare orală.','communication'],['write','Schreiben','Redactare, analiză și revizuire.','essay']]}},
 CZ:{source:'https://msmt.gov.cz/vzdelavani/zakladni-vzdelavani/ramcovy-vzdelavaci-program-pro-zakladni-vzdelavani',sourceTitle:'MŠMT: RVP ZV 2025/2026, perioada de tranziție',note:'Programul revizuit are tranziție etapizată obligatorie între 2028 și 2032; în 2026/27 multe școli folosesc încă programul anterior. Nu atribui automat noile cerințe elevilor existenți.',grades:{beginner:['1','2','3','4','5'],medium:['6','7','8','9','1 SŠ','2 SŠ','3 SŠ','4 SŠ']},byLevel:{beginner:[['read','Čtení s porozuměním','Citire cu înțelegere, texte adecvate vârstei.','genres'],['lang','Jazyková výchova','Exprimare și limbă.','grammar'],['write','Komunikační a slohová výchova','Redactare și exprimare.','composition']],medium:[['lit','Literární výchova','Receptare și interpretare a literaturii.','authors'],['lang','Jazyková výchova','Structuri și norme lingvistice.','grammar'],['write','Komunikační a slohová výchova','Comunicare și redactare.','essay']]}},
 SE:{source:'https://www.skolverket.se/undervisning/grundskolan/laroplan-lgr22-for-grundskolan-samt-for-forskoleklassen-och-fritidshemmet/curriculums/LGR22',sourceTitle:'Skolverket: Lgr22, Svenska (ediția actualizată 2025)',note:'Lgr22 diferențiază conținutul pe ani școlari, iar școala combină componentele după nevoile elevilor; nu declara o listă națională de romane obligatorii fără sursă.',
 grades:{beginner:['1','2','3','4','5','6'],medium:['7','8','9','Gymnasium 1','Gymnasium 2','Gymnasium 3']},verified:{beginner:['1','2','3','4','5','6'],medium:['7','8','9']},
 byLevel:{beginner:[['read','Läsa och skriva','Citire, ortografie, înțelegere și texte proprii.','genres'],['talk','Tala, lyssna och samtala','Exprimare și ascultare, discurs.','communication'],['language','Språkbruk','Structura limbii și utilizarea ei.','grammar']],medium:[['read','Läsa och analysera','Literatură, interpretare, lectură și argumentare.','authors'],['talk','Tala och samtala','Discuții, prezentări și argumentare.','communication'],['write','Skriva och bearbeta','Redactare, comparație, evaluarea surselor.','essay']]}},
 NO:{source:'https://www.udir.no/lk20/nor01-08',sourceTitle:'Utdanningsdirektoratet: Norsk NOR01-08 (din 1 august 2026)',note:'NOR01-08 este versiunea actuală. Competențele sunt definite la finalul anilor 2, 4, 7, 10 și la nivelele Vg; nu introduce o listă obligatorie de lecturi pentru fiecare an.',
 grades:{beginner:['2','4','7'],medium:['8','9','10','Vg1','Vg2','Vg3']},verified:{beginner:['2','4','7'],medium:['10','Vg1','Vg2','Vg3']},
 byLevel:{beginner:[['read','Lesing og tekstforståelse','Citire, literatură, texte multimodale.','genres'],['oral','Muntlig kommunikasjon','Exprimare și conversație.','communication'],['write','Skriving','Compunere, revizuire, reflecție.','composition']],medium:[['interpret','Tekst og kultur','Interpretare, contexte și genuri.','authors'],['language','Språk og normer','Bokmål, nynorsk, registre și istoria limbii.','grammar'],['write','Skriving og argumentasjon','Analiză, argumentare și producere de texte.','essay']]}},
 DK:{source:'https://uvm.dk/grundskole/folkeskolen/fag-og-indhold/fag-emner-og-tvaergaaende-temaer/faelles-maal/',sourceTitle:'Børne- og Undervisningsministeriet: Fælles Mål',note:'În 2026 Fælles Mål este încă aplicabil. Scopurile, competențele, anumite puncte și liste canonice în dansk sunt obligatorii; alte subelemente sunt orientative din 2025. Reforma Fagfornyelsen este planificată pentru 2027/28.',
 grades:{beginner:['0','1','2','3','4','5','6'],medium:['7','8','9','10']},verified:{beginner:['1','2','3','4','5','6'],medium:['7','8','9','10']},
 byLevel:{beginner:[['read','Læsning','Citire, strategii de înțelegere și literatură.','genres'],['oral','Kommunikation','Exprimare, conversație, ascultare.','communication'],['write','Fremstilling','Compunere și revizuire.','composition']],medium:[['read','Fortolkning','Interpretare, lecturi și tradiție literară, respectând canonul oficial aplicabil.','authors'],['language','Kommunikation og sprog','Stil, retorică și limbaj.','grammar'],['write','Fremstilling','Texte de analiză și argumentare.','essay']]}}
,
 SI:{source:'https://www.gov.si/teme/programi-in-ucni-nacrti-v-osnovni-soli/',sourceTitle:'GOV.SI: Učni načrti Slovenščina, ediția 2026',note:'Programele actualizate intră în aplicare etapizat în 2026/27, pornind în clasele 1, 4 și 7; pentru alte clase nu presupune introducerea noului program.',
 grades:{beginner:['1','2','3','4','5'],medium:['6','7','8','9','Liceu 1','Liceu 2','Liceu 3','Liceu 4']},verified:{beginner:['1','4'],medium:['7']},
 byLevel:{beginner:[['talk','Govorjenje in poslušanje','Ascultare, comunicare și exprimare.','communication'],['read','Branje','Citire și înțelegere.','genres'],['write','Pisanje in jezik','Redactare și limbaj.','composition']],medium:[['lit','Književnost','Receptarea, analiza și interpretarea textelor.','authors'],['language','Jezikovni pouk','Utilizarea și reflecția lingvistică.','grammar'],['write','Sporočanje in pisanje','Redactare și argumentare.','essay']]}},
 UA:{source:'https://mon.gov.ua/osvita-2/zagalna-serednya-osvita/osvitni-programi/modelni-navchalni-programi-dlya-5-9-klasiv-novoi-ukrainskoi-shkoli-zaprovadzhuyutsya-poetapno-z-2022-roku',sourceTitle:'MON Ucraina: programe model clasele 5–9',note:'NUS introduce progresiv mai multe programe-model de limbă și literatură ucraineană; alegerea efectivă a unei programe poate varia între școli. Literatura ucraineană și cea străină pot fi discipline distincte.',
 grades:{beginner:['1','2','3','4'],medium:['5','6','7','8','9','10','11']},verified:{medium:['5','6','7','8','9']},
 byLevel:{medium:[['ukrlit','Українська література','Interpretarea literaturii naționale în programul-model ales.','authors'],['language','Українська мова','Comunicare, gramatică, norme.','grammar'],['world','Зарубіжна література','Literatură universală și comparații, unde disciplina este prevăzută.','comparison'],['writing','Письмо та аргументація','Redactare și argumentare.','essay']]}},
 LT:{source:'https://emokykla.lt/metodine-medziaga/medziaga/perziura/547',sourceTitle:'Nacionalinė švietimo agentūra: limba și literatura lituaniană, clasele 1–4',note:'Recomandările metodologice din 2026 sunt legate de programa pentru clasele 1–4; pentru gimnaziu și liceu sunt necesare referințe diferite. Școlile au libertate de structurare pentru o parte din ore.',
 grades:{beginner:['1','2','3','4'],medium:['5','6','7','8','9','10','11','12']},verified:{beginner:['1','2','3','4']},
 byLevel:{beginner:[['read','Skaitymas ir literatūra','Citire, interpretare și literatură pentru copii.','genres'],['talk','Kalbėjimas ir klausymas','Exprimare și ascultare.','communication'],['write','Rašymas','Scriere, ortografie și compunere.','composition']]}},
 EE:{source:'https://hm.ee/oppekavad',sourceTitle:'Estonia: Riiklikud õppekavad',note:'Programul național este concretizat în documentele proprii ale școlilor; pentru lista exactă și ordinea locală a operelor trebuie școala / programa de limbă.',
 grades:{beginner:['1','2','3','4','5','6'],medium:['7','8','9','Gümnaasium 1','Gümnaasium 2','Gümnaasium 3']},
 byLevel:{beginner:[['read','Teksti mõistmine','Înțelegerea și receptarea textelor.','genres'],['language','Keel ja suhtlus','Limbă și comunicare.','grammar'],['write','Tekstiloome','Compunere și exprimare.','composition']],medium:[['lit','Kirjandus','Lectură și interpretare a literaturii.','authors'],['language','Eesti keel','Comunicare și limbă.','grammar'],['writing','Argumenteerimine','Argumentare, analiză și compunere.','essay']]}},
 HU:{source:'https://njt.jog.gov.hu/jogszabaly/2012-110-20-22',sourceTitle:'Ungaria: Nemzeti alaptanterv, cadrul normativ actualizat',note:'Cadrul național are organizări și planuri detaliate pe niveluri; fără verificarea exactă a clasei și tipului de școală nu se pretind titluri obligatorii specifice.',
 grades:{beginner:['1','2','3','4'],medium:['5','6','7','8','9','10','11','12']},
 byLevel:{beginner:[['read','Olvasás és szövegértés','Citire și înțelegerea textului.','genres'],['language','Anyanyelv és kommunikáció','Limbă și exprimare.','communication'],['write','Írás és szövegalkotás','Redactare și compunere.','composition']],medium:[['lit','Magyar irodalom','Literatură națională și universală.','authors'],['language','Magyar nyelv','Gramatică, stil și comunicare.','grammar'],['analysis','Értelmezés és érvelés','Analiză, argumentare și eseuri.','essay']]}}
,
 CH:{source:'https://www.edk.ch/de/bildungssystem/beschreibung/lehrplaene',sourceTitle:'EDK Elveția: Lehrplan 21, Plan d’études romand, Piano di studio',note:'Programele sunt organizate după regiuni lingvistice și cantoane; pentru liceu se aplică și cerințe cantonale. Fără canton și limba de predare nu se stabilește o listă exactă de literatură.',regions:true,grades:{beginner:['1','2','3','4','5','6'],medium:['7','8','9','Gymnasium 1','Gymnasium 2','Gymnasium 3','Gymnasium 4']},byLevel:{beginner:[['read','Lectură și înțelegere','Citire și expresie în limba de școlarizare.','genres'],['talk','Comunicare','Ascultare și dialog.','communication'],['write','Redactare','Compunere și revizuire.','composition']],medium:[['lit','Literatură în context regional','Interpretare și texte specifice programei cantonale, după verificare.','authors'],['lang','Limba de școlarizare','Gramatică și exprimare.','grammar'],['write','Text argumentativ','Interpretare, comparație, redactare.','essay']]}},
 SK:{source:'https://www.statpedu.sk/sk/svp/statny-vzdelavaci-program/',sourceTitle:'Slovacia: Štátny vzdelávací program',note:'Cadrul național este baza programelor școlilor; nu atribui automat ediția unei reforme sau lecturi obligatorii fără verificarea nivelului și anului școlar.',grades:{beginner:['1','2','3','4'],medium:['5','6','7','8','9','Gymnázium 1','Gymnázium 2','Gymnázium 3','Gymnázium 4']},byLevel:{beginner:[['read','Čítanie a porozumenie','Citire și înțelegere.','genres'],['talk','Komunikácia','Exprimare și limbă.','communication'],['write','Písanie','Compunere.','composition']],medium:[['lit','Slovenská literatúra','Lectură, genuri și interpretare.','authors'],['lang','Slovenský jazyk','Gramatică și registru.','grammar'],['write','Slohová výchova','Comunicare, redactare și argumentare.','essay']]}},
 LV:{source:'https://likumi.lv/ta/id/303768',sourceTitle:'Letonia: Regulamentul 747 privind standardele de bază, ediția 2026',note:'Rezultatele de învățare sunt grupate la sfârșitul claselor 3, 6 și 9; programarea exactă între ani și operele predate depind de școală. Modificările din 2026 trebuie urmărite.',
 grades:{beginner:['1','2','3','4','5','6'],medium:['7','8','9','10','11','12']},verified:{beginner:['3','6'],medium:['9']},
 byLevel:{beginner:[['listen','Klausīšanās un saziņa','Ascultare și comunicare în context.','communication'],['read','Lasīšana','Citire, înțelegere și literatură.','genres'],['write','Rakstīšana','Compunere și ortografie.','composition']],medium:[['texts','Teksti un literatūra','Receptare literară și interpretare.','authors'],['language','Valodas līdzekļi','Analiză și folosire a limbii.','grammar'],['writing','Argumentēšana','Scriere, conversație și argumentare.','essay']]}}

};
// Seven dedicated national packs, with 2026/27 curriculum transition notes.
Object.assign(LIT_EU_PROGRAMS,LIT_SEVEN_COUNTRY_PROGRAMS);
// Romanian classes I–XII have independent pupil-facing grade routes.
for(let grade=1;grade<=12;grade++){
 const key=String(grade);
 LIT_EU_PROGRAMS.RO.byGrade[key]=romanianStudentGradeRows(key,LIT_RO_GRADE_LESSONS[key]||[]);
}
// Every level must expose a meaningful sequence of smaller study units in
// addition to its broad curriculum domains. Not a mandatory list of texts.
function literatureExpandRows(rows,level){
 const known=new Set(rows.map(x=>String(x[0])));
 const titles=new Set(rows.map(x=>String(x[1]).normalize('NFD').toLocaleLowerCase()));
 for(const [id,title,focus,area] of (LITERATURE_DEEP_UNITS[level]||[])){
  const uniqueId='study-'+level+'-'+id;
  const titleKey=String(title).normalize('NFD').toLocaleLowerCase();
  if(!known.has(uniqueId)&&!titles.has(titleKey)){
   rows.push([uniqueId,title,focus,area]);known.add(uniqueId);titles.add(titleKey);
  }
 }
}
for(const [level,rows] of Object.entries(LIT_EU_COMMON))literatureExpandRows(rows,level);
for(const profile of Object.values(LIT_EU_PROGRAMS)){
 for(const [level,rows] of Object.entries(profile.byLevel||{})){
  literatureExpandRows(rows,level==='intermediate'?'medium':level);
 }
 // Do not append the same academic units to each class: an actual
 // per-year learning path is generated below, including countries which
 // previously had no national literature entry at all.
}
// Keep the generated Android HTML below its strict offline payload budget.
// Curriculum remains fully expanded for server-side validation, while the
// embedded browser catalog contains only the original verified/advisory rows.
// The client materializes the user's chosen year when it is actually opened.
const LIT_EU_EMBEDDED_BASE=JSON.parse(JSON.stringify(LIT_EU_PROGRAMS));
Object.defineProperty(LIT_EU_PROGRAMS,'toJSON',{
 configurable:false,enumerable:false,value:()=>LIT_EU_EMBEDDED_BASE
});
export const LIT_EU_GRADE_COVERAGE=expandLiteratureEuropeanGrades(LIT_EU_PROGRAMS);
// Keep server validation and the Android client in sync: Romanian school
// years show the actual level-specific lessons, not ten auto-padded modules.
for(let year=1;year<=12;year++){
 const grade=String(year);
 const base=LIT_EU_EMBEDDED_BASE.RO.byGrade[grade]||[];
 LIT_EU_PROGRAMS.RO.byGrade[grade]=romanianExpandedRows(grade,base);
}

export function litEuropeanPlan(country, level, grade, track){
 // University curricula are institutional, not grade-IX national curricula.
 // A legacy generic "university" identifier opens the introductory year only
 // for server compatibility. The Android picker uses exact cycle/year IDs.
 if(level==='advanced'){
  const requested=String(grade||'');
  const uni=literatureUniversityPlan(requested)||literatureUniversityPlan('uni-ba-1');
  return {
   units:uni.units.map((x,i)=>({id:x.id,label:x.ro,focus:x.focus,topic:x.topic,order:i+1})),
   source:null,sourceTitle:null,verified:false,requiresRegion:false,
   status:'orientative',note:uni.note,grade:requested,track:String(track||'TC')
  };
 }
 const profile=LIT_EU_PROGRAMS[country]||null;
 const generic=LIT_EU_COMMON[level]||LIT_EU_COMMON.medium;
 const gradeKey=String(grade||'');
 const units=profile?.byGrade?.[gradeKey]||profile?.byLevel?.[level]||generic;
 const verified=Boolean(profile?.source&&profile?.verified?.[level]?.includes(gradeKey));
 const regionalPending=Boolean(profile?.regions);
 const selectedTrack=String(track||'TC');
 return {
  units:units.map((x,i)=>({id:String(x[0])+'-'+i,label:x[1],focus:x[2],topic:x[3],order:i+1})),
  source:profile?.source||null,sourceTitle:profile?.sourceTitle||null,
  verified:verified&&!regionalPending,requiresRegion:regionalPending,
  status:!profile?.source?'orientative':verified&&!regionalPending?'framework-verified':'partial',
  note:profile?.note||'Ordine didactică orientativă; programa oficială a acestei țări și clase nu este încă verificată.',
  grade:gradeKey,track:selectedTrack
 };
}
