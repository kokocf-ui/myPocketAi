// Evidence-scoped Literature study. Shared content is also installed into the
// national Literature packs: the exam route no longer selects every IX–XII row.
import {RO_LITERATURE_STUDY,RO_LITERATURE_SOURCES,RO_BAC_CANONICAL_AUTHORS} from './scripts/exam_authoring/_ro_literature_study.mjs';
export const RO_LITERATURE_ALIGNMENT={
 schema:'mypocket-ro-literature-alignment/v1',verifiedSession:2026,verifiedProgrammeSessions:[2026,2027],
 sources:RO_LITERATURE_SOURCES,authors:RO_BAC_CANONICAL_AUTHORS,lessons:RO_LITERATURE_STUDY,
 routes:{en8:['goe','ciresele'],bac:['moara','luceafarul','goe'],'university-course':['focalizare','citare']},
 // Explicit topic mapping, not a title regex and never a national-syllabus claim.
 topics:{en8:{reading:['goe','ciresele'],writing:['goe','ciresele'],grammar:[],vocabulary:[]},bac:{reading:[],writing:[],text:['goe','moara','luceafarul'],literary:['moara','luceafarul']}},
 nationalTargets:[
  ['8','lower','l10','goe'],['8','lower','l13','ciresele'],
  ['9','medium','l21','moara'],['10','medium','l07','moara'],['11','medium','l17','luceafarul'],
  ['uni-ba-1','advanced','l04','focalizare'],['uni-ba-1','advanced','l31','citare']
 ]
};
export function examRoLiteratureContext(j){
 if(j.country!=='RO'||j.subject!=='romanian'||!RO_LITERATURE_ALIGNMENT.routes[j.exam])return null;
 const raw=String(j.track||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
 // Do not silently map intensive/minority/unknown variants onto another programme.
 const human=/^(uman|umanist|pedagogic|filologie|stiinte sociale)$/.test(raw);
 const real=/^(real|tehnologic|mate-info|matematica-informatica|stiinte ale naturii|stiinte naturale)$/.test(raw);
 const profile=human?'human':real?'real':null;
 const ids=RO_LITERATURE_ALIGNMENT.routes[j.exam];
 const scoped=RO_LITERATURE_ALIGNMENT.topics[j.exam]&&j.topic&&j.topic!=='revision'?(RO_LITERATURE_ALIGNMENT.topics[j.exam]?.[j.topic]||[]):undefined;
 return {exam:j.exam,profile,verifiedSession:j.exam==='bac'&&RO_LITERATURE_ALIGNMENT.verifiedProgrammeSessions.includes(Number(j.session)),
  lessonIds:scoped||ids,lessons:(RO_LITERATURE_ALIGNMENT.lessons||[]).filter(r=>(scoped||ids).includes(r.id)),
  source:j.exam==='bac'&&profile?RO_LITERATURE_ALIGNMENT.sources[profile]:null};
}
export function examRoLiteratureText(row){
 const p=row.provenance;
 return '# '+row.title+'\n\n## Obiectiv și limite\n'+row.requirements.join('\n')+
  '\nAnaliză de fragment și exerciții de studiu; nu lecție exhaustivă, nu subiect sau barem oficial.\n\n## Repere de analiză\n'+row.theory+
  '\n\n## Fragment autentic — '+p.author+', '+p.work+'\n'+row.sample+
  '\n\nSursa fragmentului: '+p.source+'\n'+p.extent+'\n'+p.editorial+
  '\n\n## Analiză explicată pe text\n'+row.worked+
  '\n\n## Metodă\n'+row.steps.map((s,i)=>(i+1)+'. '+s).join('\n')+
  '\n\n## Exerciții originale pe fragmentul autentic\n'+row.exercises.map((s,i)=>(i+1)+'. '+s).join('\n');
}
// Read the very same versioned national packs as the Literature screen. No
// second body of lessons, excerpts or commentaries is embedded in the HTML.
export async function examRoLiteratureLoad(ids){
 const {catalog}=await literatureLoadAuthoredCatalog({subject:'literature'});
 return Promise.all(ids.map(async id=>{
  const target=RO_LITERATURE_ALIGNMENT.nationalTargets.find(r=>r[3]===id);
  if(!target)throw Error('Unmapped study');
  const [grade,stage,suffix]=target;
  const entry=catalog.years.find(r=>r.country==='RO'&&r.grade===grade&&r.stage===stage);
  if(!entry)throw Error('Missing study year');
  const pack=await literatureLoadNationalYear(entry,'ro',{subject:'literature'});
  const row=pack.chapters['eu-year-ro-'+stage+'-'+grade+'-'+suffix]?.ro;
  if(row?.alignment?.studyId!==id||row?.provenance?.kind!=='literary')throw Error('Unverified study row');
  return {...row,id,title:row.alignment.studyTitle||row.title,requirements:row.alignment.requirements};
 }));
}
export function examRoLiteratureStudy(host,j){
 const ctx=examRoLiteratureContext(j);if(!ctx)return false;
 const box=examEl('section','','exam-written-practice exam-ro-literature');
 box.append(examEl('h3',examLabel('📖 Studiu pe opere și fragmente autentice','📖 Study real works and authentic excerpts')));
 const note=ctx.exam==='bac'?
  'Programe verificate: BAC 2026 (OMEC 6059/2025) și BAC 2027 (OMEC 5211/2026), art. 3(4) → OMEN 4923/2013. Simulările de antrenament au variante distincte real/tehnologic și umanist/pedagogic, raportate la modelul 2027. Ambele programe au 17 autori canonici; nu o listă de 12 pentru real. Lista de autori nu impune aceste titluri ca unice alegeri. Ghidurile de mai jos acoperă numai fragmentele și cerințele indicate.':ctx.exam==='en8'?
  'Lectură, rezumat și caracterizare pe fragmente autentice. Aceste ghiduri nu acoperă întreaga programă de Evaluare Națională și simularea fixă de antrenament urmează structura modelului 2027, dar nu este subiect oficial.':
  'Atelier metodologic pe texte reale. Nu echivalează cu programa unui curs, admiterea sau examenul de licență. Cerințele se stabilesc după facultate, program, cohortă, fișa disciplinei și bibliografie.';
 box.append(examEl('p',note));
 if(ctx.exam==='university-course')box.append(examEl('p','Context declarat: '+(j.institution||'instituție neprecizată')+' · '+(j.programme||'program neprecizat')+' · '+(j.course||'disciplină/fișă de curs neprecizată')+' · '+String(j.grade||'an neprecizat')+'. Nicio corespondență cu o fișă de disciplină nu este confirmată de aceste ateliere.','exam-ro-university-context'));
 if(ctx.exam==='bac'){
  if(!ctx.verifiedSession)box.append(examEl('p','Sesiunea '+j.session+': corespondența cu programa acestei sesiuni nu este confirmată aici. Materialul rămâne studiu raportat la programele verificate pentru 2026 și 2027.','exam-ro-session-warning'));
  if(!ctx.profile)box.append(examEl('p','Profil neprecizat sau variantă nemapată: sunt afișate doar ghiduri comune de analiză; nu o pregătire certificată pentru profilul tău.','exam-ro-profile-warning'));
  else box.append(examEl('p',ctx.profile==='human'?'Programă de referință: umanist/pedagogic. Varianta proprie de simulare are eseu și barem III distincte; modelul oficial este disponibil în Bibliografie.':'Programă de referință: real/tehnologic (ruta standard de limbă română). Variantele pentru secțiile cu predare în limba maghiară nu sunt mapate aici.'));
  const links=examEl('p','','exam-ro-programme-links');
  for(const src of [Number(j.session)===2027?RO_LITERATURE_ALIGNMENT.sources.order2027:RO_LITERATURE_ALIGNMENT.sources.order,...(ctx.source?[ctx.source]:[RO_LITERATURE_ALIGNMENT.sources.real,RO_LITERATURE_ALIGNMENT.sources.human])]){
   const a=examEl('a',src.title);a.href=src.url;a.target='_blank';a.rel='noopener noreferrer';links.append(a,document.createElement('br'));
  }
  box.append(links);
  const coverage=examEl('details','','exam-ro-coverage');coverage.append(examEl('summary','Autori canonici — ce este și ce nu este acoperit'));
  const list=examEl('ul');for(const name of RO_LITERATURE_ALIGNMENT.authors)list.append(examEl('li',name+' — '+(['Mihai Eminescu','Ioan Slavici','I. L. Caragiale'].includes(name)?'ghid de fragment disponibil; studiul întregii opere rămâne necesar.':'fișă de comentariu original în secțiunea celor 17 autori; textul integral se citește într-o ediție legală.')));coverage.append(list);box.append(coverage);
 }
 if(!ctx.lessonIds.length)box.append(examEl('p','Nu există încă un ghid cu fragment autentic mapat pe acest capitol. Nu îl înlocuim cu o lecție aleasă automat din IX–XII.','exam-ro-coverage-gap'));
 host.append(box);
 if(!ctx.lessonIds.length)return true;
 const status=examEl('p',examLabel('Se încarcă ghidurile…','Loading study guides…'));box.append(status);
 const load=async()=>{
 status.textContent=examLabel('Se încarcă ghidurile…','Loading study guides…');
 try{
 const rows=await examRoLiteratureLoad(ctx.lessonIds);if(!box.isConnected)return;
 status.remove();
 // Only compact cards here. Long lesson, full text and export belong to the paged reader.
 for(const row of rows){
  const card=examEl('section','','exam-hub-box exam-ro-study-card');card.dataset.studyId=row.id;
  card.append(examEl('h4',row.title),examEl('p',row.requirements.join(' · ')));
  const a=examEl('a','Sursa textului: '+row.provenance.author+' — '+row.provenance.work);a.href=row.provenance.source;a.target='_blank';a.rel='noopener noreferrer';card.append(a);
  card.append(examBtn(examLabel('📖 Citește lecția și fragmentul','📖 Read lesson and excerpt'),()=>educationOpenPagedLesson(row.title,examRoLiteratureText(row),{sourceLanguage:'ro',protectedTexts:[row.sample]}),'primary-btn exam-ro-study-open'));
  const pack={country:'RO',stage:ctx.exam==='university-course'?'advanced':ctx.exam==='bac'?'medium':'lower',grade:ctx.exam+'-'+String(j.session)+'-'+(ctx.profile||'common'),language:'ro'};
  eduLessonWorkspace(card,{pack,row,lessonKey:'authentic-'+row.id,subject:'literature'});
  box.append(card);
 }
 }catch{
  if(!box.isConnected)return;
  status.textContent=examLabel('Ghidurile nu sunt disponibile acum. Lecțiile nemapate nu le înlocuiesc.','Guides unavailable. Unmapped lessons are not substituted.');
  const retry=examBtn(examLabel('Reîncearcă','Retry'),()=>{retry.remove();load()});status.append(retry);
 }
 };
 load();return true;
}
export const EXAM_RO_LITERATURE_SCRIPT='const RO_LITERATURE_ALIGNMENT='+JSON.stringify({...RO_LITERATURE_ALIGNMENT,lessons:undefined})+';\n'+[['examRoLiteratureLoad',examRoLiteratureLoad],['examRoLiteratureContext',examRoLiteratureContext],['examRoLiteratureText',examRoLiteratureText],['examRoLiteratureStudy',examRoLiteratureStudy]].map(([name,fn])=>'var '+name+'='+fn.toString()+';').join('\n');
