// Chemistry subject-entry evidence and non-statutory year-by-year teaching pathways.
// A country's school-year label is provided by the existing Education country
// registry. An official stage framework is NOT proof of an official annual order.
// Unknown national rules remain explicitly advisory; never silently borrow RO.
import {NETHERLANDS_EDUCATION_SOURCES} from './education_netherlands_path.mjs';
export const CHEMISTRY_EUROPE_REFERENCES=Object.freeze({
 RO:{source:'https://www.edu.ro/Ordin_ministru_3393_2017',kind:'separate',scope:'lower-secondary-stage',name:'Chimie, VII–VIII'},
 'GB-ENG':{source:'https://www.gov.uk/government/publications/national-curriculum-in-england-science-programmes-of-study',kind:'combined',scope:'key-stage-3',name:'Science · Chemistry component'},
 'GB-SCT':{source:'https://education.gov.scot/curriculum-for-excellence/curriculum-areas/sciences/',kind:'integrated',scope:'BGE-to-S3',name:'Curriculum for Excellence · Sciences'},
 'GB-WLS':{source:'https://hwb.gov.wales/curriculum-for-wales/areas-of-learning-and-experience/science-and-technology/',kind:'integrated',scope:'progression-steps',name:'Science and Technology'},
 'GB-NIR':{source:'https://ccea.org.uk/key-stage-3/curriculum/science-and-technology',kind:'integrated',scope:'key-stage-3',name:'Science and Technology · KS3'},
 IE:{source:'https://www.curriculumonline.ie/junior-cycle/junior-cycle-subjects/science/',kind:'integrated',scope:'junior-cycle-three-years',name:'Junior Cycle Science · Chemical World'},
 FR:{source:'https://www.education.gouv.fr/l-enseignement-des-sciences-7076',kind:'combined',scope:'college-cycle-4-and-lycee-bo-2019',name:'Sciences et technologie / Physique-chimie · cycle 4 (BOEN n°31, 2020) et lycée (BO spécial n°8, 2019)'},
 PT:{source:'https://www.dge.mec.pt/fisico-quimica',kind:'combined',scope:'third-cycle-7-to-9',name:'Físico-Química'},
 ES:{source:'https://www.boe.es/eli/es/rd/2022/03/29/217/con',kind:'combined',scope:'ESO-minimum-framework',name:'Física y Química · ESO'},
 IT:{source:'https://www.mim.gov.it/',kind:'integrated',scope:'scuola-secondaria-I-grado',name:'Scienze · scuola secondaria I'},
 DE:{source:'https://www.kmk.org/en/bildungsministerkonferenz/bildungsthemen/bildungsstandards.html',kind:'separate',scope:'laender-bildungsstandards',name:'Chemie · Bundesländer'},
 AT:{source:'https://www.bmb.gv.at/',kind:'separate',scope:'schulart-stage',name:'Chemie · Sekundarstufe I'},
 CH:{source:'https://www.edk.ch/',kind:'integrated',scope:'cantonal-lehrplan',name:'Natur und Technik (mit Chemie)'},
 BE:{source:'https://eurydice.eacea.ec.europa.eu/national-education-systems',kind:'mixed',scope:'community-dependent',name:'Sciences / Wetenschappen'},
 NL:{source:NETHERLANDS_EDUCATION_SOURCES.nationalGoals,kind:'combined',scope:'onderbouw-core-goals',name:'Natuur- en scheikunde (NaSk) / Scheikunde',noteRo:'SLO Kerndoelen este un punct de intrare pentru obiective generale de etapă, nu o succesiune anuală de Chimie. Oferta NaSk / Scheikunde depinde de filiera și școala aleasă; traseul de studiu rămâne orientativ.',noteEn:'SLO Kerndoelen is an entry point for broad stage goals, not a Chemistry year-by-year syllabus. NaSk / Scheikunde provision depends on school route; this study path remains advisory.'},
 LU:{source:'https://men.public.lu/fr/systeme-educatif/secondaire/apprentissages-evaluation/apprentissages.html',kind:'integrated',scope:'lower-secondary-sciences',name:'Sciences naturelles / Chimie'},
 PL:{source:'https://zpe.gov.pl/podstawa-programowa/szkola-podstawowa/chemia',kind:'separate',scope:'grades-vii-viii-cohort-dependent',name:'Chemia'},
 HU:{source:'https://njt.jog.gov.hu/jogszabaly/2012-110-20-22.4',kind:'mixed',scope:'grades-7-to-8-local-option',name:'Kémia / integrated science module'},
 CZ:{source:'https://msmt.gov.cz/vzdelavani/zakladni-vzdelavani/ramcovy-vzdelavaci-program-pro-zakladni-vzdelavani',kind:'separate',scope:'basic-school-grade-8-9-school-schedule',name:'Chemie (RVP ZV)'},
 SK:{source:'https://www.minedu.sk/40737-sk/statny-vzdelavaci-program/',kind:'mixed',scope:'2026-2027-progressive-rollout',name:'Chémia / integrated natural science'},
 SI:{source:'https://www.gov.si/podrocja/izobrazevanje-znanost-in-sport/osnovnosolsko-izobrazevanje/',kind:'separate',scope:'osnovna-sola-8-9',name:'Kemija · osnovna šola'},
 HR:{source:'https://narodne-novine.nn.hr/clanci/sluzbeni/full/2019_01_10_210.html',kind:'separate',scope:'osnovna-skola-7-8',name:'Kemija · 7. i 8. razred'},
 BG:{source:'https://www.mon.bg/obshto-obrazovanie/uchebni-planove-i-programi-2/',kind:'separate',scope:'grade-7-entry',name:'Химия и опазване на околната среда'},
 GR:{source:'https://www.minedu.gov.gr/protovathmia-defterovathmia/orologio-programma-gymnasiou',kind:'separate',scope:'gymnasio-cohort-schedule',name:'Χημεία · Γυμνάσιο'},
 CY:{source:'https://www.moec.gov.cy/dme/en/gymnasium.html',kind:'separate',scope:'gymnasium-stage',name:'Χημεία · Γυμνάσιο'},
 MT:{source:'https://curriculum.gov.mt/syllabi-years-9-10-11-new/',kind:'mixed',scope:'integrated-science-to-chemistry',name:'Integrated Science / Chemistry'},
 FI:{source:'https://www.oph.fi/en/education-and-qualifications/national-core-curriculum-primary-and-lower-secondary-basic-education',kind:'separate',scope:'grades-7-to-9',name:'Kemia'},
 SE:{source:'https://www.skolverket.se/undervisning/grundskolan/kursplaner-for-grundskolan/subjects/GRGRKEM01',kind:'separate',scope:'grades-7-to-9',name:'Kemi'},
 NO:{source:'https://www.udir.no/lk20/nat01-05',kind:'integrated',scope:'lower-secondary-naturfag',name:'Naturfag'},
 DK:{source:'https://eng.uvm.dk/primary-and-lower-secondary-education/the-folkeskole/subjects-and-curriculum',kind:'combined',scope:'grades-7-to-9',name:'Fysik/kemi'},
 IS:{source:'https://www.government.is/library/01-Ministries/Ministry-of-Education/Curriculum/adskr_grsk_ens_2012.pdf',kind:'integrated',scope:'compulsory-natural-sciences',name:'Náttúrugreinar'},
 EE:{source:'https://www.riigiteataja.ee/et/akt/123122025007',kind:'separate',scope:'pohikool-iii-kooliaste',name:'Keemia · põhikool'},
 LV:{source:'https://skola2030.lv/',kind:'separate',scope:'grades-8-to-9',name:'Ķīmija · Skola2030'},
 LT:{source:'https://emokykla.lt/bendrosios-programos/vidurinis-ugdymas/12',kind:'mixed',scope:'grades-8-to-10-stage',name:'Gamtos mokslai / Chemija'},
 // Verified axes from the national Chemistry curriculum VII-IX (Chişinău 2019/2020, MECC order 906/17.07.2019):
 // mecc.gov.md/sites/default/files/chimie_gimnaziu_ro.pdf
 // VII: mediu - materie - substanţe - compoziţia substanţelor - amestecuri - apă - aer - protecţia mediului;
 // VIII: compoziţia substanţelor - formule - legea conservării masei - reacţii chimice - cantitatea de substanţă -
 // clase de compuşi anorganici - acizi - baze - oxizi - săruri - legături genetice - apa - soluţiile;
 // IX: Legea Periodicităţii şi Sistemul Periodic - procesele chimice în soluţii - disocierea electrolitică -
 // reacţii de schimb ionic - metalele şi compuşii lor - nemetalele şi compuşii lor - compuşi organici.
 MD:{source:'https://mecc.gov.md/sites/default/files/chimie_gimnaziu_ro.pdf',kind:'separate',scope:'gimnaziu-vii-ix-curriculum-verified',name:'Chimia · gimnaziu VII–IX (ordin MECC 906/2019)'},
 UA:{source:'https://mon.gov.ua/osvita-2/zagalna-serednya-osvita/osvitni-programi',kind:'mixed',scope:'nus-grades-7-to-9',name:'Хімія · НУШ'},
 BY:{source:'https://adu.by/',kind:'separate',scope:'grades-7-to-9',name:'Хімія · 7–9 класы'},
 RU:{source:'https://edsoo.ru/',kind:'separate',scope:'grades-8-to-9',name:'Химия · основная школа'},
 TR:{source:'https://mufredat.meb.gov.tr/',kind:'integrated',scope:'fen-bilimleri-to-lise-kimya',name:'Fen Bilimleri / Kimya'},
 RS:{source:'https://zuov.gov.rs/',kind:'separate',scope:'osnovna-skola-7-8',name:'Хемија · VII–VIII разред'},
 BA:{source:'https://mo.ks.gov.ba/nastavni-planovip-r-e-d-m-e-t-n-i-k-u-r-i-k-u-l-u-m-i',kind:'separate',scope:'entity-canton-dependent',name:'Hemija / Kemija'},
 ME:{source:'https://www.gov.me/mps',kind:'separate',scope:'osnovna-skola-7-9',name:'Hemija · VII–IX razred'},
 MK:{source:'https://www.bro.gov.mk/',kind:'mixed',scope:'osnovno-obrazovanie-stage',name:'Природни науки / Хемија'},
 AL:{source:'https://www.ascap.edu.al/',kind:'separate',scope:'arsimi-i-mesem-i-ulet',name:'Kimi · AMU'},
 XK:{source:'https://mash.rks-gov.net/',kind:'mixed',scope:'grades-6-to-9-core',name:'Shkencat e natyrës · Kimi'},
 AD:{source:'https://www.govern.ad/en/tematiques/educacio-formacio-investigacio-i-divulgacio-del-coneixement',kind:'integrated',scope:'segona-ensenyanca-systems',name:'Ciències físiques i de la natura'},
 LI:{source:'https://www.llv.li/de/landesverwaltung/schulamt/bildungsbereiche/lehrplaene',kind:'integrated',scope:'lile-natur-und-technik',name:'Natur und Technik (mit Chemie)'},
 MC:{source:'https://www.gouv.mc/',kind:'combined',scope:'college-physique-chimie',name:'Physique-chimie · collège'},
 SM:{source:'https://www.educazione.sm/',kind:'integrated',scope:'scuola-media-scienze',name:'Scienze matematiche, chimiche, fisiche e naturali'},
 VA:{source:'https://www.vatican.va/roman_curia/congregations/ccatheduc/documents/rc_con_ccatheduc_doc_20090505_circ-insegn-relig_en.html',kind:'advisory',scope:'not-a-national-school-framework',name:'Fără programă națională civilă comparabilă'}
});
// Only years positively established as *lacking standalone Chemistry* in the
// selected lower-secondary system are excluded from its separate-subject
// selector. Integrated science is retained when it actually teaches chemical
// phenomena; grade VII can be either integrated or separate in Hungary.
export const CHEMISTRY_NOT_OFFERED_LOWER_YEARS=Object.freeze({
 RO:Object.freeze(['5','6']),
 PL:Object.freeze(['V','VI']),
 PT:Object.freeze(['5','6']),
 HU:Object.freeze(['5','6']),
 CZ:Object.freeze(['6','7'])
});
export const CHEMISTRY_ADVISORY_LOWER_STEPS=Object.freeze([
 ['fundamentals','solutions','atomic','periodic','bonding'],
 ['atomic','periodic','bonding','reactions','inorganic','fundamentals'],
 ['reactions','inorganic','solutions','acids','bonding','periodic'],
 ['solutions','acids','reactions','inorganic','bonding','fundamentals']
]);
export const CHEMISTRY_YEAR_TOPIC_SUGGESTIONS=Object.freeze({
 RO:{'7':['fundamentals','solutions','atomic','periodic','bonding'],
     '8':['reactions','inorganic','acids','solutions','bonding']},
 'GB-ENG':{'Y7':['fundamentals','atomic','solutions','periodic'],
           'Y8':['bonding','reactions','inorganic','acids'],
           'Y9':['atomic','bonding','reactions','acids','solutions']},
 NL:{'V1':['fundamentals','solutions','atomic','periodic','bonding'],
     'V2':['atomic','periodic','bonding','reactions','inorganic','fundamentals'],
     'V3':['reactions','inorganic','solutions','acids','bonding','periodic']},
 FR:{'6e':['fundamentals','solutions','reactions'],
     '5e':['fundamentals','solutions','atomic','reactions','periodic'],
     '4e':['atomic','bonding','reactions','solutions','acids','inorganic'],
     '3e':['reactions','acids','bonding','atomic','inorganic','solutions']},
 PT:{'7':['fundamentals','solutions','atomic','periodic'],
     '8':['reactions','atomic','solutions','acids','bonding'],
     '9':['periodic','bonding','reactions','inorganic','acids','solutions']},
 PL:{'VII':['fundamentals','atomic','periodic','bonding','reactions','solutions'],
     'VIII':['inorganic','acids','solutions','reactions','bonding','fundamentals']},
 HU:{'7':['fundamentals','solutions','atomic','periodic','bonding'],
     '8':['reactions','inorganic','acids','solutions','bonding','periodic']},
 CZ:{'8':['fundamentals','atomic','solutions','periodic','bonding','reactions'],
     '9':['reactions','inorganic','acids','solutions','bonding','fundamentals']},
 MD:{'7':['fundamentals','solutions'],
     '8':['atomic','bonding','reactions','inorganic','acids','solutions'],
     '9':['periodic','solutions','reactions','inorganic']}
});
export const CHEMISTRY_COUNTRY_GENERIC_SOURCE='https://op.europa.eu/en/publication-detail/-/publication/b82d1d07-abf4-11f1-b9e5-01aa75ed71a1/language-en';
export function chemistryCountryGradePlan({country='',stage='lower',grade='',years=[]}={}){
 const code=String(country||'').toUpperCase(),id=String(grade||'');
 const list=Array.isArray(years)?years:[];
 const index=list.findIndex(y=>String(y?.id)===id);
 if(!id||index<0)return {country:code,stage,grade:id,status:'invalid-selection',
  topics:[],source:null,verifiedAnnual:false,subjectYearIndex:-1};
 const excluded=stage==='lower'?(CHEMISTRY_NOT_OFFERED_LOWER_YEARS[code]||[]):[];
 const offered=list.filter(y=>!excluded.includes(String(y.id)));
 const subjectIndex=offered.findIndex(y=>String(y.id)===id);
 const reference=CHEMISTRY_EUROPE_REFERENCES[code]||null;
 const kind=stage==='primary'?'integrated':reference?.kind||'advisory';
 if(stage==='lower'&&subjectIndex<0)return {
  country:code,stage,grade:id,status:'not-offered',topics:[],
  kind:'not-offered',source:reference?.source||CHEMISTRY_COUNTRY_GENERIC_SOURCE,
  subjectYearIndex:-1,subjectYearCount:offered.length,verifiedAnnual:false,
  note:'Acest an nu are Chimie ca disciplină separată în sistemul verificat. Nu afișăm un curs inventat.'
 };
 if(stage==='primary')return {country:code,stage,grade:id,status:'integrated',
  topics:['fundamentals','solutions'],kind:'integrated',
  source:reference?.source||CHEMISTRY_COUNTRY_GENERIC_SOURCE,subjectYearIndex:index,
  subjectYearCount:list.length,verifiedAnnual:false,
  note:'Noțiuni de materiale și transformări în Științe integrate; NU Chimie separată.'};
 if(stage==='upper'){
  // France: the lycée physique-chimie programmes (BO spécial n°8 du 25 juillet
  // 2019) are officially organised around four themes per year; chemistry keeps
  // «Constitution et transformations de la matière» plus its shares of the
  // other themes. 2nde is enseignement commun, 1re/terminale spécialité.
  if(code==='FR'&&['2nde','1re','terminale'].includes(id)){
   const frChemUpper={
    '2nde':['fundamentals','atomic','bonding','reactions','solutions'],
    '1re':['bonding','reactions','solutions','acids'],
    'terminale':['reactions','acids','solutions','bonding']
   };
   const frChemSource={
    '2nde':'https://www.education.gouv.fr/sites/default/files/document/SP8_MENJ_1159506.pdf-232677.pdf',
    '1re':'https://cache.media.education.gouv.fr/file/CSP/52/6/1e_Physique-chimie_Specialite_Voie_generale_1022526.pdf',
    'terminale':'https://cache.media.education.gouv.fr/file/SPE8_MENJ_25_7_2019/92/9/spe249_annexe_1158929.pdf'
   };
   return {country:code,stage,grade:id,status:'framework-stage-advisory-year',topics:[...frChemUpper[id]],
    kind:'combined',source:frChemSource[id],subjectYearIndex:index,subjectYearCount:list.length,
    verifiedAnnual:false,
    note:'Programa oficială de fizică-chimie pentru '+id+' (BO spécial n°8 du 25 juillet 2019) este organizată pe cele patru teme oficiale; pentru chimie se reține în special «Constitution et transformations de la matière». Ordinea lecțiilor rămâne a profesorului, deci marcajul anual onest se păstrează.',
    sourceScope:'official-lycee-themes-bo-2019'};
  }
  return {country:code,stage,grade:id,status:'advisory',topics:[],
   kind:'track-dependent',source:reference?.source||CHEMISTRY_COUNTRY_GENERIC_SOURCE,
   subjectYearIndex:index,subjectYearCount:list.length,verifiedAnnual:false,
   note:'Profilul, filiera, opțiunile și cohorta trebuie cunoscute pentru o programă oficială.'};
 }
 const indexAmong=subjectIndex<0?0:subjectIndex;
 const progression=offered.length<=1?0:Math.round(indexAmong*3/(offered.length-1));
 const topics=CHEMISTRY_YEAR_TOPIC_SUGGESTIONS[code]?.[id]||CHEMISTRY_ADVISORY_LOWER_STEPS[progression];
 return {country:code,stage,grade:id,
  status:reference?'framework-stage-advisory-year':'advisory',
  kind:code==='FR'&&id==='6e'?'integrated':kind,
  source:reference?.source||CHEMISTRY_COUNTRY_GENERIC_SOURCE,
  programme:reference?.name||'Chemistry / integrated chemical sciences · advisory',
  sourceScope:reference?.scope||'European school structure, not a local chemistry syllabus',
  topics:[...topics],subjectYearIndex:indexAmong,
  subjectYearCount:offered.length,verifiedAnnual:false,
  note:code==='NL'?
   'SLO publică obiective generale pentru etapa onderbouw, nu o secvență oficială unică pe V1/V2/V3. Temele de aici sunt o hartă originală de recapitulare și consolidare; NaSk poate integra disciplinele, deci nu se afirmă că fiecare an are Chimie separată.':
   reference?
    'Documentul susține cadrul și denumirea materiei, nu ordinea obligatorie a lecțiilor în acest an. Secvența propusă este originală și orientativă.':
    'Programă chimică anuală neverificată pentru această țară. Materia este un parcurs original orientativ, nu o transcriere de manual.'};
}
