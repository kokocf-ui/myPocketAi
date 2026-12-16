#!/usr/bin/env node
// Evidence inventory, not pedagogical accreditation. Counts and status labels
// come from current machine registries, not claims of complete national courses.
import {pathToFileURL} from 'node:url';
import {EDUCATION_EUROPE_COUNTRIES,EDUCATION_SCHOOL_STAGES,educationCountrySchoolYears,educationSubjectSchoolPlan,educationCoverageTotals} from '../education_all_country_subject_matrix.mjs';
import {mathCurriculumReadiness} from '../math_curriculum_readiness.mjs';
import {scienceCurriculumReadiness} from '../science_curriculum_readiness.mjs';
import {MATH_DECOUPLED_CURRICULUM_PACKS,ALL_DECOUPLED_CURRICULUM_PACKS} from '../curriculum_pack_catalog.mjs';
import {NETHERLANDS_VMBO_2027_SOURCE} from '../math_netherlands_vmbo_2027.mjs';
import {mathCountryStudyYears} from '../math_country_grade_areas.mjs';
import {NETHERLANDS_MATH_SOURCES_2027} from '../math_netherlands_tracks_2027.mjs';
import {NETHERLANDS_BIOLOGY_CURRICULUM_SOURCES,NETHERLANDS_BIOLOGY_STAGE_GUIDANCE_2027,NETHERLANDS_BIOLOGY_UPPER_TRACKS_2027} from '../netherlands_biology_progression_2027.mjs';
import {auditLiteratureReadiness} from './audit_literature_readiness.mjs';
export function auditEducationCurriculumCoverage(){
 const literature=auditLiteratureReadiness(),litByCountry=new Map(literature.countries.map(c=>[c.country,c]));
 const subjects=['history','geography','computing','literature'];
 const countries=EDUCATION_EUROPE_COUNTRIES.map(country=>{
  const coverage=Object.fromEntries(subjects.map(s=>[s,{frameworkVerified:0,gradeContentUnverified:0,generalLearning:0,missingUnits:0}]));
  for(const stage of EDUCATION_SCHOOL_STAGES)for(const year of educationCountrySchoolYears(country,stage).years)for(const subject of subjects){
   const p=educationSubjectSchoolPlan({country,stage,grade:year.id,subject});
   if(p.status==='framework-verified')coverage[subject].frameworkVerified++;
   else if(p.status==='grade-content-unverified')coverage[subject].gradeContentUnverified++;
   else if(p.status==='general-learning')coverage[subject].generalLearning++;
   if(p.status!=='invalid-selection'&&!p.units.length)coverage[subject].missingUnits++;
  }
  const lit=litByCountry.get(country);
  const routing={authored_exact:0,romanian_year_material:0,shared_european:0,general_fallback:0,online_only:0};
  for(const route of lit.routes)for(const k of Object.keys(routing))routing[k]+=route.counts[k];
  return {country,coverage,literatureSchoolRoutes:lit.routes.length,literatureRoutingRO:routing};
 });
 const math=mathCurriculumReadiness(),science=scienceCurriculumReadiness();
 const netherlandsSubjects=['mathematics','physics','chemistry','biology','astronomy','history','geography','computing','literature','foreign_languages','exams'];
 const netherlandsInventory=netherlandsSubjects.map(subject=>{
  const plans=[];
  for(const stage of EDUCATION_SCHOOL_STAGES){
   const schoolYears=educationCountrySchoolYears('NL',stage).years;
   const selectedYears=subject==='mathematics'
    ?mathCountryStudyYears({country:'NL',stage,years:schoolYears})
    :schoolYears;
   for(const year of selectedYears)plans.push(educationSubjectSchoolPlan({country:'NL',stage,grade:year.id,subject}));
  }
  const packs=ALL_DECOUPLED_CURRICULUM_PACKS.filter(p=>p.country==='NL'&&p.subject===subject);
  const statusCounts={};
  for(const plan of plans)statusCounts[plan.status]=(statusCounts[plan.status]||0)+1;
  return {subject,selections:plans.length,emptySelections:plans.filter(p=>!p.units.length).length,
   inventoryUnits:plans.reduce((n,p)=>n+p.units.length,0),statusCounts,
   packs:packs.length,schoolPacks:packs.filter(pack=>pack.stage!=='advanced').length,
   universityPacks:packs.filter(pack=>pack.stage==='advanced').length,
   packLessons:packs.reduce((n,p)=>n+Object.values(p.lessonsByTopic||{}).reduce((a,rows)=>a+rows.length,0),0),
   packedGrades:packs.map(p=>p.displayGrade||p.grade)};
 });
 const biologySources=Object.fromEntries(Object.entries(NETHERLANDS_BIOLOGY_STAGE_GUIDANCE_2027).map(([stage,guidance])=>[
  stage,guidance.sources.map(source=>({id:source.id,url:source.url}))
 ]));
 const biologyTracks=NETHERLANDS_BIOLOGY_UPPER_TRACKS_2027.map(route=>({
  id:route.id,grades:[...route.grades],sourceIds:route.sources.map(source=>source.id)
 }));
 return {countries,totals:educationCoverageTotals(),netherlands:{subjects:netherlandsInventory,
  sources:NETHERLANDS_MATH_SOURCES_2027,
  biology:{annualSequenceVerified:false,trackSequenceVerified:false,sources:biologySources,upperTracks:biologyTracks,
   sourceIndex:Object.fromEntries(Object.entries(NETHERLANDS_BIOLOGY_CURRICULUM_SOURCES).map(([key,source])=>[key,source.url]))}},
  mathematics:{packs:MATH_DECOUPLED_CURRICULUM_PACKS.length,countries:new Set(MATH_DECOUPLED_CURRICULUM_PACKS.map(p=>p.country)).size,years:math.total,yearSpecificCandidates:math.yearSpecificCandidates,partialSourceReviews:math.partialSourceReviews,fullyApproved:math.fullyApproved},
  science:{totalPacks:science.totalPacks,fullyApproved:science.fullyApproved,bySubject:science.bySubject},
  literature:{schoolRoutes:literature.schoolRoutes,ready:literature.ready,reviewedCountries:literature.countries.filter(c=>c.reviewed).length}};
}
function markdown(report){
 const out=['# Educație — inventar reproducibil al acoperirii curriculare','',
  'Acest raport descrie registrele existente, nu certifică manuale complete, competențe ale elevilor sau verificare pedagogică. Reproduce-l cu `node scripts/audit_education_curriculum_coverage.mjs --markdown`. Anii universitari sunt incluși în matricea pe materii, dar nu în rutele școlare Literatura. Sursele și programele se pot schimba; nu deduce valabilitatea lor doar din existența unui link.','',
  '## Imagine de ansamblu','',
  `- Matematică: ${report.mathematics.packs} pachete în ${report.mathematics.countries} sisteme; auditul enumeră ${report.mathematics.years} trasee, ${report.mathematics.yearSpecificCandidates} candidați anuali și ${report.mathematics.partialSourceReviews} încadrări parțiale. Câmpul fullyApproved=${report.mathematics.fullyApproved} este implicit în cod, nu un rezultat al verificării independente a fiecărui an și nu demonstrează că acoperirea generală lipsește.`,
  `- Fizică, Chimie, Biologie, Astronomie: ${report.science.totalPacks} pachete în total. Indicatorul fullyApproved=${report.science.fullyApproved} este stabilit implicit în cod, nu o măsurătoare a lipsei conținutului sau un audit al tuturor anilor. Materialele și notele comune rămân parțial în HTML și Worker.`,
  `- Matricea generală: ${report.totals.countries} sisteme, ${report.totals.subjects} materii, ${report.totals.combinations} selecții valide: ${report.totals.frameworkVerified} încadrări de tip cadru verificat, ${report.totals.gradeContentUnverified} cu conținut pe clasă neverificat și ${report.totals.generalLearning} generale; ${report.totals.missingUnits} selecții fără unități. Clasificarea este cea a matricei, nu un audit complet al pachetelor sau al cititoarelor. Pentru Matematică și cele patru Științe, matricea atribuie eticheta generală prin construcție: aceste numere nu dovedesc lipsa acoperirii generale sau lipsa pachetelor.`,
  `- Literatura: ${report.literature.schoolRoutes} rute școlare. Auditul marchează implicit toate țările reviewed=false; aceasta nu dovedește că ele nu au fost revizuite, ci că auditul nu conține evidența unei aprobări individuale. Eticheta de material exact este un rezultat tehnic de rutare, nu o aprobare curriculară.`, '',
  '| Materie Științe | Sisteme cu pachet | Pachete școlare | Pachete universitare | Lecții în pachete | Flag implicit fullyApproved |', '|---|---:|---:|---:|---:|---:|'];
 for(const v of Object.values(report.science.bySubject))out.push(`| ${v.subject} | ${v.countries} | ${v.schoolPacks} | ${v.universityPacks} | ${v.packLessons} | ${v.fullyApproved} |`);
 out.push('','## NL: inventarul pe materii și limitele rutelor','',
  'Inventarul de mai jos numără selecții, unități de plan și înregistrări de pachete din registrele aplicației pentru Groep 1–8, secundar și cele patru faze HBO/WO orientative; Matematica include și selecția separată VMBO4. O selecție sau o unitate nu dovedește un curriculum național complet. „Pachete/lecții” numără materialul din catalogul decuplat: unele lecții sunt originale în neerlandeză pe an/etapă, altele sunt generale; niciuna nu certifică singură o secvență oficială anuală. Pentru Istorie, Geografie, Informatică, Literatură, Limbi străine și Examene pot exista trasee inline fără pachete decuplate.','',
  '| Materie | Selecții | Selecții fără unități | Unități listate | Pachete / lecții în catalog | Statutul matricei |','|---|---:|---:|---:|---:|---|');
 for(const v of report.netherlands.subjects){const statuses=Object.entries(v.statusCounts).map(([k,n])=>`${k} ${n}`).join(', ')||'—';out.push(`| ${v.subject} | ${v.selections} | ${v.emptySelections} | ${v.inventoryUnits} | ${v.packs} / ${v.packLessons} | ${statuses} |`)}
 out.push('',
  `- Matematica: există rute separate VMBO4-BB/KB/GLTL, HAVO4–5 Wiskunde A/B/D și VWO4–6 Wiskunde A/B/C/D. Pentru VMBO, HAVO A/B și VWO A/B/C se atașează paginile CvTE 2027; pentru fiecare rută se leagă titlul părților Getal & Ruimte 13e corespunzătoare anului, prin cuprinsul editorului. Lecțiile sunt originale și parțiale; Wiskunde D este școlar, fără syllabus CE separat.`,
  '- Fizică și Chimie au lecții originale în neerlandeză și repere tematice pentru anii/grupele afișate; ordinea rămâne o rută orientativă, nu o succesiune anuală oficială verificată.',
  `- Biologie: ${report.netherlands.subjects.find(x=>x.subject==='biology')?.schoolPacks||0} pachete școlare + ${report.netherlands.subjects.find(x=>x.subject==='biology')?.universityPacks||0} pachete universitare (${report.netherlands.subjects.find(x=>x.subject==='biology')?.packs||0} total) și ${report.netherlands.subjects.find(x=>x.subject==='biology')?.packLessons||0} lecții în catalog; material original în neerlandeză pentru Groep 1–8, V1–V3 și V4–V6. La primar/onderbouw, ruta este integrată sau organizată de școală; în bovenbouw, VMBO, HAVO și VWO au carduri de ani distincte, dar lecțiile comune rămân consultative. Secvența anuală și distribuția specifică filierei nu sunt verificate.`,
  `  - SLO: [kerndoelen primar](${report.netherlands.biology.sourceIndex.primaryGoals}) · [kerndoelen VO](${report.netherlands.biology.sourceIndex.lowerSecondaryGoals}) · [Mens en Natuur](${report.netherlands.biology.sourceIndex.mensNature}). Acestea oferă obiective largi, nu o ordine anuală de Biologie; proiectul actualizat pentru Mens en Natuur nu este încă lege.`,
  `  - Trasee superioare: VMBO (${report.netherlands.biology.upperTracks.find(x=>x.id==='VMBO')?.grades.join(', ')}), HAVO (${report.netherlands.biology.upperTracks.find(x=>x.id==='HAVO')?.grades.join(', ')}), VWO (${report.netherlands.biology.upperTracks.find(x=>x.id==='VWO')?.grades.join(', ')}); [Examenblad 2027 · Biologie](${report.netherlands.biology.sourceIndex.examBoard2027}) este punctul de intrare către cerințele pe rută/cohortă, nu o distribuire comună a temelor pe ani.`,
  '- Astronomia rămâne un traseu școlar general; pachetele ei nu sunt prezentate ca aliniere la un syllabus național NL.',
  '- Istorie și Geografie expun unități de plan, nu pachete de lecții naționale verificate. Informatică și Limbi străine au conținut general/orientativ. Literatura include acum materiale originale în neerlandeză pentru Groep 1–8 și VO jaar 1–6; acestea sunt orientative, în așteptarea revizuirii independente, nu programe anuale oficiale sau liste obligatorii de lecturi.',
  '- Examene are zero unități în inventarul NL pentru toate selecțiile curente; selectorul disponibil nu trebuie confundat cu o bancă de examene NL.',
  '- Pentru Matematică, selecțiile avansate păstrează anii 1–3 ai bachelor-ului WO Wiskunde UU ca rută distinctă; faza 4 este suplimentară și consultativă, fără să fie prezentată drept an de bachelor sau drept program HBO. Catalogul celorlalte materii continuă să folosească fazele educaționale generale.','',
  '## 50 de sisteme: Istorie, Geografie, Informatică și Literatură','',
  'Istorie/Geografie/Informatică: `C/N/G` înseamnă număr de selecții în matrice cu cadru identificat / conținut de clasă neverificat / parcurs general (inclusiv universitate). Această clasificare nu este un audit exhaustiv al tuturor lecțiilor și nici nu dovedește absența conținutului național din alte surse. Pentru Literatură: `E/R/S/F/O` sunt capitole școlare rutate în limba română către material exact / material românesc pe an / practică europeană comună / suport general / numai online; nu sunt ani compleți, nu includ toate limbile sau universitatea și nu măsoară calitatea lecțiilor.','',
  '| Sistem | Istorie C/N/G | Geografie C/N/G | Informatică C/N/G | Literatură: rute școlare | Literatură E/R/S/F/O |','|---|---:|---:|---:|---:|---:|');
 const fmt=x=>[x.frameworkVerified,x.gradeContentUnverified,x.generalLearning].join('/');
 for(const c of report.countries){const r=c.literatureRoutingRO;out.push(`| ${c.country} | ${fmt(c.coverage.history)} | ${fmt(c.coverage.geography)} | ${fmt(c.coverage.computing)} | ${c.literatureSchoolRoutes} | ${r.authored_exact}/${r.romanian_year_material}/${r.shared_european}/${r.general_fallback}/${r.online_only} |`)}
 out.push('','## Limitări și următorii pași','',
  '- Nu considera domeniile închise doar pentru că există un selector, un cadru sau un pachet; sunt necesare verificări pe surse oficiale, an/cohortă, limbă, capitol, exerciții și cititor.',
  '- Literatura: materiale originale naționale există pentru HU I–IV, FR CP și NL Groep 1–8 / VO jaar 1–6. Pachetele NL sunt orientative, nu o secvență oficială anuală sau pregătire specifică VMBO/HAVO/VWO; toate aceste materiale necesită revizuire pedagogică și lingvistică independentă.',
  '- Istorie, Geografie și Informatică necesită conținut național/anual și integrarea cititorului. Limbi străine, examene și cursuri practice rămân și ele în scopul Educației.',
  '- Pachetele coexistă cu conținut încorporat; publicarea independentă este un pilot local, nu funcționalitate activată în producție. Cache-ul nu demonstrează pornirea complet offline.');
 return out.join('\n')+'\n';
}
if(import.meta.url===pathToFileURL(process.argv[1]||'').href){const r=auditEducationCurriculumCoverage();process.stdout.write(process.argv.includes('--json')?JSON.stringify(r,null,2)+'\n':markdown(r))}
