// School-stage evidence for Biology in European curricula.
// Only the listed source's general framework is evidenced; no source below
// establishes a mandatory chapter-by-year order throughout a country.
import {NETHERLANDS_BIOLOGY_CURRICULUM_SOURCES} from './netherlands_biology_progression_2027.mjs';
export const BIOLOGY_COUNTRY_REFERENCES=Object.freeze({
 RO:{source:'https://www.edu.ro/Ordin_ministru_3393_2017',name:'Biologie V–VIII / Științe ale naturii la primar',kind:'separate-lower',scope:'grades-5-8',
  note:'Biologia este disciplină separată în clasele V–VIII; la primar noțiunile despre viețuitoare apar în alte discipline. Materialele de liceu depind de filieră, profil și programa aplicabilă.'},
 'GB-ENG':{source:'https://www.gov.uk/government/publications/national-curriculum-in-england-science-programmes-of-study/national-curriculum-in-england-science-programmes-of-study',
  name:'Science — Biology strand',kind:'integrated',scope:'key-stage-3-and-4',
  note:'Biologia este inclusă în Science la KS3 (programme of study 2013: structura funcțiilor vii, materialul genetic și evoluția, interacțiuni ecosistem); conținutul e prescris pe key stage, nu pe Y7/Y8/Y9 — școala publică propriul plan anual. La GCSE (KS4) și A-level combinația și opțiunile depind de exam board și școală.'},
 'GB-SCT':{source:'https://education.gov.scot/curriculum-for-excellence/curriculum-areas/sciences/',
  name:'Curriculum for Excellence — Sciences',kind:'integrated',scope:'BGE-to-S3',
  note:'Experiences and outcomes din Sciences sunt organizate pe niveluri CfE, nu pe o ordine națională a lecțiilor pentru fiecare an S1–S3.'},
 'GB-WLS':{source:'https://hwb.gov.wales/curriculum-for-wales/areas-of-learning-and-experience/science-and-technology/',
  name:'Science and Technology',kind:'integrated',scope:'progression-steps',
  note:'Țara Galilor folosește progresie în Science and Technology; școlile stabilesc distribuția locală a conținutului biologic.'},
 'GB-NIR':{source:'https://ccea.org.uk/key-stage-3/curriculum/science-and-technology',
  name:'Science and Technology',kind:'integrated',scope:'KS3',
  note:'Conținutul biologic este parte din Science and Technology; examenele și secvența în liceu necesită specificația instituției.'},
 IE:{source:'https://www.curriculumonline.ie/junior-cycle/junior-cycle-subjects/science/',
  name:'Junior Cycle Science — Biological world',kind:'integrated',scope:'junior-cycle-three-years',
  note:'Junior Cycle Science are domeniul Biological world, dar rezultatele de învățare nu stabilesc o ordine națională obligatorie J1/J2/J3.'},
 FR:{source:'https://www.education.gouv.fr/l-enseignement-des-sciences-7076',
  name:'Sciences et technologie / SVT · cycle 4 (BOEN n°31, 2020) et lycée (BO spécial n°8, 2019)',kind:'mixed',scope:'cycles-3-and-4-and-lycee-bo-2019',
  note:'În primar și cycle 3 științele sunt integrate; SVT din collège (5e–3e) este programă de ciclu BOEN n°31 (2020) — ordinea anuală o decide școala. La liceu temele oficiale per an sunt verificate: 2nde — L\u2019organisation fonctionnelle du vivant, Biodiversité et évolution, Géosciences, Agrosystèmes, Procréation, Microorganismes et santé; 1re spécialité — Transmission/variation du patrimoine génétique, Dynamique interne de la Terre, Écosystèmes et services, Immunité; terminale spécialité — Génétique et évolution, Passé géologique, Plante domestiquée, Climats de la Terre, Système nerveux et mouvement, Stress (BO spécial n°8 du 25 juillet 2019).'},
 ES:{source:'https://www.boe.es/buscar/act.php?id=BOE-A-2022-4975',
  name:'Biología y Geología — ESO',kind:'region-dependent',scope:'ESO-minimum-curriculum',
  note:'Biología y Geología are cerințe de bază în ESO, dar comunitatea autonomă, traseul și anul definesc programa efectivă.'},
 PT:{source:'https://www.dge.mec.pt/aprendizagens-essenciais-ensino-basico',
  name:'Ciências Naturais',kind:'combined',scope:'basic-education',
  note:'Noțiunile biologice sunt studiate în Ciências Naturais; repartizarea anuală și opțiunile liceale trebuie verificate pentru nivel și filieră.'},
 DE:{source:'https://www.kmk.org/en/bildungsministerkonferenz/bildungsthemen/bildungsstandards.html',
  name:'Biologie — Länder',kind:'region-dependent',scope:'common-standards',
  note:'Programele sunt stabilite de Land, tipul școlii și filieră; nu există o succesiune națională unică obligatorie pentru fiecare clasă.'},
 AT:{source:'https://www.bmb.gv.at/',name:'Biologie und Umweltbildung',kind:'region-dependent',scope:'school-type',
  note:'Traseul Biologie und Umweltbildung diferă după tipul de școală și anul de studiu; programele trebuie confruntate cu școala.'},
 CH:{source:'https://www.edk.ch/',name:'Natur und Technik / Biologie',kind:'region-dependent',scope:'canton',
  note:'Cantonul și limba predării determină obiectivele biologice; traseul propus nu este un curriculum cantonal certificat.'},
 IT:{source:'https://www.mim.gov.it/',name:'Scienze / Biologia',kind:'integrated',scope:'school-stream',
  note:'La școala secundară inferioară, biologia este parte a Scienze; la liceu repartizarea depinde de tipul școlii și filieră.'},
 NL:{source:NETHERLANDS_BIOLOGY_CURRICULUM_SOURCES.mensNature.url,
  name:'Mens en Natuur (PO/onderbouw) · Biologie (VMBO/HAVO/VWO bovenbouw)',kind:'mixed',
  scope:'broad-learning-goals-and-track-dependent-exam-references',
  note:'SLO Mens en Natuur oferă obiective largi, nu o secvență anuală de Biologie; țintele actualizate nu stabilesc această ordine și nu sunt un syllabus anual. În primar și onderbouw, predarea poate fi integrată sau organizată local; în bovenbouw, VMBO/HAVO/VWO au programe și sylabi de examen distincte (Examenblad 2027).'} ,
 NO:{source:'https://www.udir.no/lk20/nat01-05?lang=eng',name:'Naturfag',kind:'integrated',scope:'natural-science-competence-goals',
  note:'Naturfag este disciplina integrată; competențele sunt stabilite pe niveluri de progres, nu ca plan biologic anual universal.'},
 FI:{source:'https://www.oph.fi/en/education-and-qualifications/national-core-curriculum-primary-and-lower-secondary-basic-education',
  name:'Environmental studies / Biology',kind:'mixed',scope:'national-core-education',
  note:'La primar științele vieții sunt integrate, apoi pot apărea obiective separate; organizarea locală poate varia.'},
 SE:{source:'https://www.skolverket.se/undervisning/grundskolan/kursplaner-for-grundskolan',
  name:'Biologi — grundskolan',kind:'separate',scope:'content-bands',
  note:'Biologi are obiective pe benzi de clase; nu presupunem că fiecare temă aparține unui singur an din banda respectivă.'},
 DK:{source:'https://eng.uvm.dk/primary-and-lower-secondary-education/the-folkeskole/subjects-and-curriculum',
  name:'Biologi — folkeskole',kind:'mixed',scope:'folkeskole-bands',
  note:'Natur/teknologi este integrată anterior, iar Biologi apare ulterior; distribuția exactă pe ani depinde de planificarea școlii.'},
 HU:{source:'https://www.oktatas.hu/kozneveles/kerettantervek/2020_nat',
  name:'Természettudomány / Biológia',kind:'mixed',scope:'NAT-2020-framework',
  note:'Biologia poate fi combinată cu științele naturale în unele clase; traseul și anul obligatoriu depind de programul aplicat și de tipul școlii.'},
 PL:{source:'https://zpe.gov.pl/podstawa-programowa/szkola-podstawowa/biologia',
  name:'Biologia — szkoła podstawowa',kind:'separate',scope:'basic-school',
  note:'Programul Biologia diferă între clase și cohorte; materialul este o secvență originală, nu o transcriere a fiecărei lecții din programa poloneză.'},
 TR:{source:'https://mufredat.meb.gov.tr/',name:'Fen Bilimleri / Biyoloji',kind:'mixed',scope:'cohort-dependent',
  note:'Fen Bilimleri integrează noțiuni biologice în gimnaziu; Biyoloji este distinctă în liceu, cu reforme aplicate progresiv pe cohorte.'},
 BE:{source:'https://eurydice.eacea.ec.europa.eu/national-education-systems',name:'Sciences / Wetenschappen — Biologie',kind:'region-dependent',scope:'community-dependent',
  note:'Comunitatea lingvistică și filiera școlară stabilesc organizarea Biologiei; secvența anuală prezentată este un parcurs didactic orientativ.'},
 LU:{source:'https://men.public.lu/fr/systeme-educatif/secondaire/apprentissages-evaluation/apprentissages.html',name:'Sciences naturelles / Biologie',kind:'mixed',scope:'classic-and-general-secondary',
  note:'În clasele inferioare din secundar noțiunile biologice fac parte din Sciences naturelles, iar distribuția ulterioară depinde de secțiune și filieră.'},
 IS:{source:'https://www.government.is/library/01-Ministries/Ministry-of-Education/Curriculum/adskr_grsk_ens_2012.pdf',name:'Náttúrugreinar — Líffræði',kind:'integrated',scope:'compulsory-natural-sciences',
  note:'În învățământul obligatoriu islandez biologia este integrată în științele naturii, fără un tabel național fix de lecții pe fiecare an școlar.'},
 EE:{source:'https://www.riigiteataja.ee/et/akt/123122025007',name:'Loodusõpetus / Bioloogia',kind:'mixed',scope:'pohikool-stages',
  note:'După științele integrate din primele cicluri, Bioloogia are rezultate pe trepte școlare, iar ordinea anuală depinde de curriculumul școlii.'},
 LV:{source:'https://skola2030.lv/',name:'Dabaszinības / Bioloģija (Skola2030)',kind:'mixed',scope:'skola2030-stages',
  note:'Cadrul Skola2030 definește rezultatele învățării pe etape; repartizarea săptămânală și anuală a temelor biologice poate varia între școli.'},
 LT:{source:'https://emokykla.lt/bendrosios-programos/vidurinis-ugdymas/12',name:'Gamtos mokslai / Biologija',kind:'mixed',scope:'general-programmes',
  note:'În clasele 5–6 științele naturii sunt integrate, iar în clasele superioare Biologija urmează programe cadru a căror ordine anuală rămâne orientativă.'},
 CZ:{source:'https://msmt.gov.cz/vzdelavani/zakladni-vzdelavani/ramcovy-vzdelavaci-program-pro-zakladni-vzdelavani',name:'Přírodopis / Biologie (RVP)',kind:'separate',scope:'rvp-stage-framework',
  note:'RVP stabilește rezultatele la nivel de ciclu, iar fiecare școală își organizează propriul ŠVP pe ani de studiu; secvența este orientativă.'},
 SK:{source:'https://www.minedu.sk/40737-sk/statny-vzdelavaci-program/',name:'Biológia / Človek a príroda',kind:'mixed',scope:'svp-cycles',
  note:'Reforma curriculară slovacă organizează științele pe cicluri; aplicarea pe clase depinde de cohorta școlară și de planul local al unității.'},
 SI:{source:'https://www.gov.si/podrocja/izobrazevanje-znanost-in-sport/osnovnosolsko-izobrazevanje/',name:'Naravoslovje / Biologija',kind:'mixed',scope:'osnovna-sola-and-gimnazija',
  note:'În Slovenia Naravoslovje precede Biologija ca disciplină distinctă; la liceu conținutul variază după tipul programului educațional.'},
 HR:{source:'https://narodne-novine.nn.hr/clanci/sluzbeni/full/2019_01_10_210.html',name:'Priroda / Biologija',kind:'mixed',scope:'subject-curriculum',
  note:'Priroda în clasele V–VI este urmată de Biologija în VII–VIII, iar în învățământul secundar superior programa depinde de gimnazija sau ruta profesională.'},
 BG:{source:'https://www.mon.bg/obshto-obrazovanie/uchebni-planove-i-programi-2/',name:'Човекът и природата / Биология и здравно образование',kind:'mixed',scope:'national-programmes',
  note:'După disciplina integrată din V–VI, Biologia și educația pentru sănătate se studiază distinct; la liceu profunzimea depinde de profil.'},
 GR:{source:'https://www.minedu.gov.gr/protovathmia-defterovathmia/orologio-programma-gymnasiou',name:'Βιολογία — Γυμνάσιο & Λύκειο',kind:'separate',scope:'national-timetable',
  note:'Biologia este prezentă în Gymnasio și Lykeio conform instrucțiunilor ministeriale anuale; parcursul din aplicație este explicativ și orientativ.'},
 CY:{source:'https://www.moec.gov.cy/dme/en/gymnasium.html',name:'Βιολογία — Γυμνάσιο',kind:'separate',scope:'gymnasium-and-lyceum',
  note:'În Cipru Biologia are programe pe niveluri gimnaziale și liceale, cu opțiuni diferențiate în clasele superioare; ordinea lecțiilor este orientativă.'},
 MT:{source:'https://curriculum.gov.mt/syllabi-years-9-10-11-new/',name:'Integrated Science / Biology',kind:'mixed',scope:'years-7-to-11',
  note:'În Years 7–8 științele sunt integrate, iar în Years 9–11 Biology depinde de opțiunea elevului și de ruta SEC; nu se pretinde un curs unic obligatoriu.'},
 // Verified against the national Biology curricula (Chişinău 2019/2020, MECC order 906/17.07.2019):
 // mecc.gov.md/sites/default/files/biologie_gimnaziu_ro.pdf (VI-IX, 5 units per class)
 // mecc.gov.md/sites/default/files/biologie_liceu_ro.pdf (X-XII)
 // VI: celula, diversitatea organismelor, plante, organismul uman; VII: regnuri/vieţuitoare;
 // VIII: funcţiile organismului uman; IX: reproducere/genetică/ecologie. Clasa V = Ştiinţe integrate.
 MD:{source:'https://mecc.gov.md/sites/default/files/biologie_gimnaziu_ro.pdf',name:'Biologie — Curriculum național VI–IX / X–XII (ordin MECC 906/2019)',kind:'separate-lower',scope:'gimnaziu-vi-ix-curriculum-verified-si-liceu-x-xii',
  note:'Biologia este disciplină separată în clasele VI–IX (5 unități de conținut pe clasă: celula → diversitatea organismelor → plante/animale → organismul uman → reproducere/genetică/ecologie); Științele integrate din clasa a V-a preced. La liceu (X–XII) programa diferă între profilul real și cel umanist; planul-cadru 2026 nu modifică disciplina.'},
 UA:{source:'https://mon.gov.ua/osvita-2/zagalna-serednya-osvita/osvitni-programi',name:'Пізнаємо природу / Біологія (НУШ)',kind:'mixed',scope:'nus-model-programmes',
  note:'În Noua Școală Ucraineană clasele 5–6 parcurg cursuri integrate despre natură, iar în 7–9 școlile aleg între programe model aprobate de minister.'},
 BY:{source:'https://adu.by/',name:'Чалавек і свет / Біялогія',kind:'separate',scope:'published-school-programmes',
  note:'După cursul introductiv despre natură, Biologia este predată pe clase conform programelor publicate; la liceu există nivel de bază și nivel aprofundat.'},
 RU:{source:'https://edsoo.ru/',name:'Биология — федеральные рабочие программы',kind:'separate',scope:'grades-5-to-11',
  note:'Programele federale prevăd Biologie în gimnaziu și liceu, cu diferențiere între nivelul de bază și cel aprofundat în clasele superioare.'},
 RS:{source:'https://zuov.gov.rs/',name:'Биологија — основна и средња школа',kind:'separate',scope:'grades-5-to-8-and-gymnasium',
  note:'Biologia se predă în clasele V–VIII și în liceu, însă distribuția temelor la nivel secundar superior depinde de tipul gimnaziului sau al școlii medii.'},
 BA:{source:'https://mo.ks.gov.ba/nastavni-planovip-r-e-d-m-e-t-n-i-k-u-r-i-k-u-l-u-m-i',name:'Biologija — programe cantonale și pe entități',kind:'region-dependent',scope:'entity-and-canton',
  note:'În Bosnia și Herțegovina programele de Biologie sunt stabilite de entități și cantoane; aplicația oferă un traseu general orientativ, necertificat local.'},
 ME:{source:'https://www.gov.me/mps',name:'Priroda / Biologija — osnovna škola',kind:'mixed',scope:'grades-6-to-9',
  note:'În Muntenegru științele naturii preced Biologia ca disciplină distinctă, iar la liceu structura orelor variază după profilul școlii.'},
 MK:{source:'https://www.bro.gov.mk/',name:'Природни науки / Биологија',kind:'mixed',scope:'primary-nine-year-school',
  note:'Biroul de Dezvoltare a Educației organizează trecerea de la Științe ale naturii la Biologie în clasele superioare ale școlii de nouă ani.'},
 AL:{source:'https://www.ascap.edu.al/',name:'Dituri natyre / Biologji (ASCAP)',kind:'separate',scope:'competency-curriculum',
  note:'Curriculumul albanez bazat pe competențe include Biologia în învățământul secundar inferior și superior, cu ordinea lecțiilor adaptabilă la clasă.'},
 XK:{source:'https://mash.rks-gov.net/',name:'Shkencat e natyrës — Biologji',kind:'mixed',scope:'core-curriculum-stages',
  note:'Cadrul curricular din Kosovo grupează Biologia în domeniul Științele naturii pe trepte de studiu; planificarea anuală detaliată aparține școlii.'},
 AD:{source:'https://www.govern.ad/en/tematiques/educacio-formacio-investigacio-i-divulgacio-del-coneixement',name:'Ciències físiques i de la natura',kind:'integrated',scope:'coexisting-school-systems',
  note:'În Andorra coexistă sistemele andorran, francez și spaniol; în segona ensenyança biologia este integrată în științele naturii.'},
 LI:{source:'https://www.llv.li/de/landesverwaltung/schulamt/bildungsbereiche/lehrplaene',name:'Natur und Technik (LiLe)',kind:'integrated',scope:'liechtenstein-lehrplan',
  note:'Lehrplanul din Liechtenstein integrează biologia în domeniul Natur und Technik pe cicluri, fără un manual unic obligatoriu pe fiecare an.'},
 MC:{source:'https://www.gouv.mc/',name:'Sciences de la vie et de la Terre (SVT)',kind:'mixed',scope:'french-aligned-cycles',
  note:'Monaco urmează structura pe cicluri a SVT din collège și opțiunile de spécialité din lycée; ordinea anuală rămâne orientativă.'},
 SM:{source:'https://www.educazione.sm/',name:'Scienze matematiche, chimiche, fisiche e naturali',kind:'integrated',scope:'scuola-media-and-superiore',
  note:'În San Marino noțiunile biologice sunt integrate în Scienze la Scuola Media și diferențiate pe filiere în învățământul secundar superior.'},
 VA:{source:'https://www.vatican.va/roman_curia/congregations/ccatheduc/documents/rc_con_ccatheduc_doc_20090505_circ-insegn-relig_en.html',name:'Fără programă națională civilă comparabilă',kind:'advisory',scope:'not-a-national-school-framework',
  note:'Vaticanul nu are un sistem școlar național K–12 cu programă proprie de Biologie; se afișează exclusiv un parcurs educațional general orientativ.'}
});
export const BIOLOGY_EUROPE_FALLBACK_SOURCE='https://eurydice.eacea.ec.europa.eu/national-education-systems';
export function biologyCountryStageInfo({country='',stage='lower',grade='',years=[]}={}){
 const code=String(country||'').toUpperCase(),year=String(grade||'');
 const list=Array.isArray(years)?years:[];
 const pos=list.findIndex(y=>String(y?.id)===year);
 if(!year||pos<0)return {country:code,stage,grade:year,status:'invalid-selection',
  kind:'unknown',source:null,verifiedAnnual:false,yearPosition:-1};
 const reference=BIOLOGY_COUNTRY_REFERENCES[code]||null;
 const primary=stage==='primary',university=stage==='advanced',upper=stage==='upper';
 const kind=primary?'integrated':upper?'track-dependent':university?'university-dependent':
  reference?.kind==='separate-lower'?'separate':reference?.kind||'unverified';
 const note=primary?'Biologia la nivel primar reprezintă învățarea despre viețuitoare, integrată în Științe sau discipline echivalente; nu este prezentată ca Biologie separată.':
  upper?'Ordinea lecțiilor este orientativă; materiile de liceu diferă după filieră, profil, exam board și cohortă.':
  university?'Cursurile variază după universitate, program și specializare; verifică planul de învățământ al instituției.':
  reference?.note||'Nu există verificare oficială anuală pentru această țară. Lecțiile sunt originale, orientative; nu reprezintă programa obligatorie sau un manual național.';
 return {
  country:code,stage,grade:year,kind,
  status:reference?'framework-stage-advisory-year':'curriculum-unverified',
  source:reference?.source||BIOLOGY_EUROPE_FALLBACK_SOURCE,
  sourceScope:reference?.scope||'structure-only / no annual Biology evidence',
  programme:reference?.name||'Biology / life science — advisory',
  yearPosition:pos,yearCount:list.length,verifiedAnnual:false,note
 };
}
