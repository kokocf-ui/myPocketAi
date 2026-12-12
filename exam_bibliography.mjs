import {EXAM_BIBLIOGRAPHY} from './exam_bibliography_data.mjs';
const EXAM_AT_EDUCATION_SUBJECTS=Object.freeze({german:'literature',math:'math',history:'history',geography:'geography',computing:'computing',physics:'physics',chemistry:'chemistry',biology:'biology',astronomy:'astronomy'});
const EXAM_IT_EDUCATION_SUBJECTS=Object.freeze({italian:'literature',math:'math',history:'history',biology:'biology',chemistry:'chemistry',physics:'physics'});
const EXAM_IT_SITTINGS=Object.freeze({'esame-primo':{grade:'M3',pack:'m3',subjects:['italian','math']},maturita:{grade:'S5',pack:'s5',subjects:['italian','math','history','biology','chemistry','physics']}});
export function examAustriaPackPath(j){
 if(j?.country!=='AT'||!EXAM_AT_EDUCATION_SUBJECTS[j.subject])return '';
 const grade=String(j.grade||''),exam=String(j.exam||'');
 const matura=exam==='matura'&&grade==='12';
 const course=/^university-course-[1-3]$/.test(exam)&&grade==='uni-ba-'+exam.slice(-1);
 if(!matura&&!course)return '';
 return '/education/'+EXAM_AT_EDUCATION_SUBJECTS[j.subject]+'/authored/AT/de-'+grade+'.json';
}
export function examItalyPackPath(j){
 if(j?.country!=='IT'||!EXAM_IT_EDUCATION_SUBJECTS[j.subject])return '';
 const sitting=EXAM_IT_SITTINGS[String(j.exam||'')];
 if(!sitting||String(j.grade||'')!==sitting.grade||!sitting.subjects.includes(j.subject)||(j.exam==='maturita'&&!String(j.track||'').trim()))return '';
 return '/education/'+EXAM_IT_EDUCATION_SUBJECTS[j.subject]+'/authored/IT/it-'+sitting.pack+'.json';
}
export function examItalyUnitText(pack,unit){
 const lang=String(pack?.sourceLanguage||'it'),lines=[];
 for(const key of unit?.keys||[]){
  const row=pack?.chapters?.[key]?.[lang]||pack?.chapters?.[key]?.it;
  if(!row)continue;
  lines.push('# '+String(row.title||'Unità di studio'));
  if(row.theory)lines.push('## Spiegazione\n'+row.theory);
  if(row.sample)lines.push('## Esempio originale\n'+row.sample);
  if(row.worked)lines.push('## Soluzione svolta\n'+row.worked);
  if(row.steps?.length)lines.push('## Procedura\n'+row.steps.map((x,i)=>(i+1)+'. '+x).join('\n'));
  if(row.exercises?.length)lines.push('## Esercizi\n'+row.exercises.map(x=>'• '+x).join('\n'));
  if(row.test?.length)lines.push('## Autoverifica\n'+row.test.map((x,i)=>(i+1)+'. '+x).join('\n'));
  if(row.answers?.length)lines.push('## Risposte\n'+row.answers.map((x,i)=>(i+1)+'. '+x).join('\n'));
 }
 return lines.join('\n\n');
}
export function examItalyBibliographyOpen(j){
 const path=examItalyPackPath(j);if(!path)return;
 document.querySelectorAll('dialog.exam-bibliography-dialog').forEach(d=>{d.close();d.remove()});
 const dialog=examEl('dialog','','education-theory-dialog exam-bibliography-dialog');
 dialog.style.cssText='width:min(720px,calc(100vw - 20px));max-width:calc(100vw - 20px);max-height:90dvh;box-sizing:border-box;overflow:auto;overflow-wrap:anywhere;';
 const header=examEl('header','','education-theory-head');header.append(examEl('h2',examLabel('Material de examen și bibliografie — Italia','Italian exam study material and bibliography')),examBtn(examLabel('← Înapoi','← Back'),()=>dialog.close()));dialog.append(header);
 const body=examEl('section','','exam-bibliography-body');body.style.cssText='padding:12px;min-width:0;';
 const examName=EXAM_IT_SITTINGS[String(j.exam)]?j.exam==='maturita'?'Esame di maturità':'Esame di Stato – fine primo ciclo':String(j.exam||'');
 body.append(examEl('p',examLabel('Italia · ','Italy · ')+examLabel(examName,examName)+' · '+String(j.grade)+' · '+String(j.session||'')));
 body.append(examEl('p',examLabel('Pachetele conțin materiale originale de studiu, organizate pentru clasa și materia selectate; nu sunt subiecte oficiale. La Maturità, proba a doua depinde de filieră și sesiune: verifică materiile și anunțurile anuale ale MIM.','These are original study materials linked to the selected year and subject, not official exam papers. For the Maturità, the second paper depends on the school track and sitting; check the MIM’s annual subjects and notices.')));
 if(j.exam==='maturita'&&j.track)body.append(examEl('p',examLabel('Filiera selectată: ','Selected track: ')+String(j.track)));
 const loading=examEl('p',examLabel('Se încarcă materialul și sursa…','Loading study material and citation…'));body.append(loading);
 dialog.append(body);dialog.addEventListener('close',()=>dialog.remove());document.body.append(dialog);dialog.showModal();
 fetch(path,{cache:'no-cache'}).then(async response=>{
  if(!response.ok)throw Error('pack unavailable');const pack=await response.json();
  if(pack?.schema!=='mypocket-literature-authored/v2'||pack.country!=='IT'||String(pack.grade)!==String(j.grade)||!pack.sourceTitle||!Array.isArray(pack.units)||!pack.chapters)throw Error('invalid Italian pack');
  loading.remove();
  const citation=examEl('section','','exam-bibliography-item');citation.dataset.resourceId='it-pack-citation';
  citation.append(examEl('h3',examLabel('Programa citată de pachet','Curriculum cited by this pack')));
  citation.append(examEl('p',pack.sourceTitle));
  if(/^https:\/\//.test(String(pack.source||''))){const a=examEl('a',examLabel('Deschide sursa citată','Open cited source'));a.href=pack.source;a.target='_blank';a.rel='noopener noreferrer';citation.append(a)}
  body.append(citation);
  body.append(examEl('p',examLabel('Material disponibil: ','Available study material: ')+pack.units.length+examLabel(' unități; lecțiile includ explicații și activități originale.',' units; lessons include original explanations and activities.')));
  for(const unit of pack.units){
   const section=examEl('section','','exam-bibliography-group');section.append(examEl('h3',unit.title));
   section.append(examEl('p',(unit.keys||[]).map(key=>pack.chapters?.[key]?.[pack.sourceLanguage]?.title||pack.chapters?.[key]?.it?.title||'').filter(Boolean).join(' · ')));
   const button=examBtn(examLabel('📖 Deschide această lecție','📖 Open this study unit'),()=>{
    const text=examItalyUnitText(pack,unit);if(text)educationOpenPagedLesson(unit.title,text,{sourceLanguage:pack.sourceLanguage||'it'});
   },'secondary-btn exam-more-open');section.append(button);body.append(section);
  }
 }).catch(()=>{
  loading.textContent=examLabel('Nu s-a putut încărca pachetul italian. Încearcă din nou cu o conexiune la internet; nu afișăm o bibliografie înlocuitoare neverificată.','The Italian study pack could not be loaded. Try again with an internet connection; no unverified replacement bibliography is shown.');
 });
}
export function examAustriaUnitText(pack,unit){
 const lang=String(pack?.sourceLanguage||'de'),lines=[];
 for(const key of unit?.keys||[]){
  const row=pack?.chapters?.[key]?.[lang]||pack?.chapters?.[key]?.de;
  if(!row)continue;
  lines.push('# '+String(row.title||'Lerneinheit'));
  if(row.theory)lines.push('## Erklärung\n'+row.theory);
  if(row.sample)lines.push('## Eigenes Beispiel\n'+row.sample);
  if(row.worked)lines.push('## Schrittweise Lösung\n'+row.worked);
  if(row.steps?.length)lines.push('## Vorgehen\n'+row.steps.map((x,i)=>(i+1)+'. '+x).join('\n'));
  if(row.exercises?.length)lines.push('## Übungen\n'+row.exercises.map(x=>'• '+x).join('\n'));
  if(row.test?.length)lines.push('## Selbsttest\n'+row.test.map((x,i)=>(i+1)+'. '+x).join('\n'));
  if(row.answers?.length)lines.push('## Antworten\n'+row.answers.map((x,i)=>(i+1)+'. '+x).join('\n'));
 }
 return lines.join('\n\n');
}
export function examAustriaBibliographyOpen(j){
 const path=examAustriaPackPath(j);if(!path)return;
 document.querySelectorAll('dialog.exam-bibliography-dialog').forEach(d=>{d.close();d.remove()});
 const dialog=examEl('dialog','','education-theory-dialog exam-bibliography-dialog');
 dialog.style.cssText='width:min(720px,calc(100vw - 20px));max-width:calc(100vw - 20px);max-height:90dvh;box-sizing:border-box;overflow:auto;overflow-wrap:anywhere;';
 const header=examEl('header','','education-theory-head');header.append(examEl('h2',examLabel('Materia și bibliografia Austriei','Austrian study material and bibliography')),examBtn(examLabel('← Înapoi','← Back'),()=>dialog.close()));dialog.append(header);
 const body=examEl('section','','exam-bibliography-body');body.style.cssText='padding:12px;min-width:0;';
 const gradeInfo=typeof examGradeLabel==='function'?examGradeLabel(j.grade):{ro:String(j.grade),en:String(j.grade)};
 body.append(examEl('p',examLabel('Austria · ','Austria · ')+examLabel(gradeInfo.ro,gradeInfo.en)+' · '+String(j.session||'')));
 body.append(examEl('p',examLabel('Pachetele de mai jos sunt materiale originale de studiu, organizate după clasa și materia selectate. Nu sunt textul manualului și nu reprezintă subiecte oficiale. Pentru Matura, verifică separat materiile și forma probei stabilite de școala ta.','The following are original learning supplements organised for the selected year and subject. They are not textbook text or official exam papers. For Matura, verify the subjects and paper format set by your school.')));
 const loading=examEl('p',examLabel('Se încarcă materialul bibliografic…','Loading the study material and citation…'));body.append(loading);
 dialog.append(body);dialog.addEventListener('close',()=>dialog.remove());document.body.append(dialog);dialog.showModal();
 fetch(path,{cache:'no-cache'}).then(async response=>{
  if(!response.ok)throw Error('pack unavailable');const pack=await response.json();
  if(pack?.schema!=='mypocket-literature-authored/v2'||pack.country!=='AT'||String(pack.grade)!==String(j.grade)||!pack.sourceTitle||!Array.isArray(pack.units)||!pack.chapters)throw Error('invalid Austrian pack');
  loading.remove();
  const citation=examEl('section','','exam-bibliography-item');citation.dataset.resourceId='at-pack-citation';
  citation.append(examEl('h3',examLabel('Curriculum și bibliografie utilizate de pachet','Curriculum and bibliography cited by this pack')));
  citation.append(examEl('p',pack.sourceTitle));
  if(/^https:\/\//.test(String(pack.source||''))){const a=examEl('a',examLabel('Deschide sursa citată','Open cited source'));a.href=pack.source;a.target='_blank';a.rel='noopener noreferrer';citation.append(a)}
  body.append(citation);
  body.append(examEl('p',examLabel('Materia disponibilă: ','Available study material: ')+pack.units.length+examLabel(' unități; lecțiile includ explicații și aplicații proprii.',' units; lessons include original explanations and practice.')));
  for(const unit of pack.units){
   const section=examEl('section','','exam-bibliography-group');section.append(examEl('h3',unit.title));
   section.append(examEl('p',(unit.keys||[]).map(key=>pack.chapters?.[key]?.[pack.sourceLanguage]?.title||pack.chapters?.[key]?.de?.title||'').filter(Boolean).join(' · ')));
   const button=examBtn(examLabel('📖 Deschide materialul acestei unități','📖 Open this study unit'),()=>{
    const text=examAustriaUnitText(pack,unit);if(text)educationOpenPagedLesson(unit.title,text,{sourceLanguage:pack.sourceLanguage||'de'});
   },'secondary-btn exam-more-open');section.append(button);body.append(section);
  }
 }).catch(()=>{
  loading.textContent=examLabel('Nu s-a putut încărca pachetul austriac. Conectează-te la internet și încearcă din nou; nu afișăm o bibliografie înlocuitoare neverificată.','The Austrian study pack could not be loaded. Connect to the internet and try again; no unverified replacement bibliography is shown.');
 });
}
export function examBibliographyContext(j){
 if(j?.country==='AT'&&examAustriaPackPath(j))return {exam:j.exam,mode:'austria',grade:String(j.grade),subject:j.subject,session:Number(j.session)||2027,note:'Materiale AT legate direct de pachetul de studiu al clasei și materiei alese.'};
 if(j?.country==='IT'&&examItalyPackPath(j))return {exam:j.exam,mode:'italy',grade:String(j.grade),subject:j.subject,session:Number(j.session)||2027,note:'Materiale IT legate direct de examenul selectat și de pachetul de studiu al clasei și materiei.'};
 if(j.country!=='RO'||!['bac','en8','university'].includes(j.exam))return null;
 let ids=[],institution=null,note='';
 if(j.exam==='university'){
  const record=j.admissionRecord;
  institution=record&&record.country===j.country&&record.program===j.programme?EXAM_BIBLIOGRAPHY.institutions.find(r=>r.program===j.programme&&(r.source===record.source||r.admissionSource===record.source)&&(!record.bibliographyId||r.id===record.bibliographyId))||null:null;
  ids=institution?.resourceIds||[];
  note=institution?institution.coverage:'Nu există încă bibliografie confruntată pentru facultatea și programul alese. Nu preluăm lista altei instituții și nu transformăm pregătirea generală în cerință oficială.';
 }else{
  ids=j.exam==='bac'?(Number(j.session)===2027?['bac-order-2027',...(EXAM_BIBLIOGRAPHY.resources['bac-subject-'+j.subject]?['bac-subject-'+j.subject]:j.subject==='romanian'?[]:['bac-archive'])]:['bac-home','bac-archive']):(Number(j.session)===2027?['en-methodology-2027','en-programme-2027']:['en-home']);
  if(j.exam==='en8'&&j.subject==='romanian'&&Number(j.session)===2027)ids.push('en-model-ro-2027','en-marking-ro-2027');
  if(j.subject==='romanian'){
   if(j.exam==='bac'){
    const track=String(j.track||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
    const human=/^(uman|umanist|pedagogic|filologie|stiinte sociale)$/.test(track);
    const real=/^(real|tehnologic|mate-info|matematica-informatica|stiinte ale naturii|stiinte naturale)$/.test(track);
    ids.push(...(human?['bac-human']:real?['bac-real']:['bac-real','bac-human']));
    if(Number(j.session)===2027)ids.push(...(human?['bac-human-model-2027','bac-human-marking-2027']:real?['bac-real-model-2027','bac-real-marking-2027']:['bac-real-model-2027','bac-real-marking-2027','bac-human-model-2027','bac-human-marking-2027']));
    if(!human&&!real)note='Profil neprecizat sau variantă nemapată: compară domeniul de aplicare al documentelor; nu presupunem automat ruta standard.';
   }
   ids.push('doom','caragiale');if(j.exam==='bac')ids.push('slavici');else ids.push('creanga');
  }else note='Sursă generală a examenului. Bibliografia pe capitole pentru această materie rămâne de completat; pagina oficială nu ține loc de manual sau de programă individuală.';
  if(j.exam==='bac'&&j.subject!=='romanian'&&EXAM_BIBLIOGRAPHY.resources['bac-subject-'+j.subject])note='Programa disciplinei este separată de bibliografia unei admiteri universitare. Folosește secțiunea profilului/variantei tale și manuale aprobate pentru acele conținuturi, nu o listă impusă de o altă facultate.';
 }
 const resources=ids.map(id=>({id,...EXAM_BIBLIOGRAPHY.resources[id]}));
 return {exam:j.exam,institution,note,resources,session:Number(j.session),hasSessionMismatch:resources.some(r=>r.year&&!(r.years||[r.year]).includes(Number(j.session)))};
}
export function examBibliographyText(ctx){
 const status=ctx.institution?.reviewStatus?(EXAM_BIBLIOGRAPHY.reviewLabels?.[ctx.institution.reviewStatus]?.[0]||ctx.institution.reviewStatus):'';
 return '# Bibliografie și aprofundare\n\n'+(ctx.institution?ctx.institution.name+'\n'+(status?'Stadiu inventar: '+status+'\n':''):'')+'Sesiunea selectată: '+ctx.session+'\n'+ctx.note+
  '\n\nLegăturile au fost consultate la data indicată. Disponibilitatea viitoare și aplicabilitatea la altă sesiune nu sunt garantate. O trimitere bibliografică nu oferă automat cartea integrală.\n\n'+ctx.resources.map(r=>r.title+'\nTip: '+r.kind+' · an: '+(r.years?r.years.join(', '):(r.year||'instrument general'))+' · consultat: '+r.checkedAt+'\n'+r.note+'\n'+r.url+'\nAcces: '+r.access).join('\n\n');
}
export function examBibliographyOpen(j){
 const ctx=examBibliographyContext(j);if(!ctx)return;
 if(ctx.mode==='austria'){examAustriaBibliographyOpen(j);return}
 if(ctx.mode==='italy'){examItalyBibliographyOpen(j);return}
 document.querySelectorAll('dialog.exam-bibliography-dialog').forEach(d=>{d.close();d.remove()});
 const dialog=examEl('dialog','','education-theory-dialog exam-bibliography-dialog');
 dialog.style.cssText='width:min(720px,calc(100vw - 20px));max-width:calc(100vw - 20px);max-height:90dvh;box-sizing:border-box;overflow:auto;overflow-wrap:anywhere;';
 const header=examEl('header','','education-theory-head');header.append(examEl('h2',examLabel('Bibliografie și aprofundare','Bibliography and further study')),examBtn(examLabel('← Înapoi','← Back'),()=>dialog.close()));dialog.append(header);
 const body=examEl('section','','exam-bibliography-body');body.style.cssText='padding:12px;min-width:0;';
 body.append(examEl('p',ctx.institution?.name||examLabel('Surse pentru examenul ales','Sources for the selected examination')),examEl('p',examLabel('Sesiunea selectată: ','Selected sitting: ')+ctx.session));
 body.append(examEl('p',ctx.note,'exam-bibliography-scope'));
 if(ctx.institution?.reviewStatus){const labels=EXAM_BIBLIOGRAPHY.reviewLabels?.[ctx.institution.reviewStatus];body.append(examEl('p',examLabel('Stadiu inventar: '+(labels?.[0]||ctx.institution.reviewStatus),'Inventory stage: '+(labels?.[1]||ctx.institution.reviewStatus)),'exam-bibliography-status'));}
 if(ctx.hasSessionMismatch)body.append(examEl('p',examLabel('Unele documente sunt pentru alt an. Nu confirmă cerințele sesiunii selectate.','Some documents refer to another year. They do not confirm requirements for the selected sitting.'),'exam-bibliography-year-warning'));
 body.append(examEl('p',examLabel('Data consultării indică verificarea paginii, nu o garanție permanentă a linkului. Linkurile se deschid online; lista nu descarcă automat cărți și nu folosește AI.','The review date records a page check, not a permanent link guarantee. Links open online; this list does not download books automatically or use AI.')));
 if(typeof navigator!=='undefined'&&navigator.onLine===false)body.append(examEl('p',examLabel('Ești offline: lista rămâne vizibilă, dar paginile externe necesită internet.','You are offline: the list remains visible, but external pages need internet.')));
 const kinds=[['official','Documente oficiale și tematici','Official documents and syllabi'],['prescribed','Bibliografie indicată de instituție','Bibliography specified by the institution'],['recommended','Recomandări ale instituției','Institution recommendations'],['supplement','Aprofundare suplimentară — nu listă obligatorie','Further study — not a compulsory reading list']];
 for(const [kind,ro,en] of kinds){
  const rows=ctx.resources.filter(r=>r.kind===kind);if(!rows.length)continue;
  const group=examEl('section','','exam-bibliography-group');group.dataset.kind=kind;group.append(examEl('h3',examLabel(ro,en)));
  for(const row of rows){
   const card=examEl('article','','exam-bibliography-item');card.dataset.resourceId=row.id;card.style.cssText='border-bottom:1px solid #79acbd;padding:10px 0;min-width:0;';
   const link=examEl('a',row.title);link.href=row.url;link.target='_blank';link.rel='noopener noreferrer';link.style.cssText='display:block;overflow-wrap:anywhere;min-height:44px;';
   card.append(link,examEl('p',row.note),examEl('small',examLabel('Conținut consultat: ','Content reviewed: ')+row.checkedAt+(row.years?' · '+row.years.join(' / '):(row.year?' · '+row.year:''))));
   card.append(examEl('p',row.access==='citation-only'?examLabel('Link către sursa bibliografiei, nu către cartea integrală. Caută ediția indicată într-o bibliotecă sau prin acces legal.','Link to the bibliography source, not the full book. Use a library or other lawful access to the specified edition.'):row.access==='free-document'?examLabel('Document public; titlurile citate nu sunt neapărat disponibile integral gratuit.','Public document; cited books are not necessarily available in full for free.'):examLabel('Pagină publică online.','Public online page.')));
   group.append(card);
  }
  body.append(group);
 }
 if(!ctx.resources.length)body.append(examEl('p',examLabel('Bibliografie instituțională de completat.','Institution bibliography to be added.'),'exam-bibliography-gap'));
 body.append(examBtn(examLabel('📄 Deschide lista în cititor / export','📄 Open list in reader / export'),()=>educationOpenPagedLesson(examLabel('Bibliografie și aprofundare','Bibliography and further study'),examBibliographyText(ctx),{sourceLanguage:'ro'})));
 dialog.append(body);dialog.addEventListener('close',()=>dialog.remove());document.body.append(dialog);dialog.showModal();
}
export function examBibliographyButton(host,j){
 if(!examBibliographyContext(j))return null;
 const snapshot={...j,admissionRecord:j.admissionRecord?{...j.admissionRecord}:null};
 const button=examBtn(examLabel('📚 Bibliografie și aprofundare','📚 Bibliography and further study'),()=>examBibliographyOpen(snapshot),'secondary-btn exam-bibliography-open');host.append(button);return button;
}
export const EXAM_BIBLIOGRAPHY_SCRIPT='var EXAM_BIBLIOGRAPHY='+JSON.stringify(EXAM_BIBLIOGRAPHY)+';\nvar EXAM_AT_EDUCATION_SUBJECTS='+JSON.stringify(EXAM_AT_EDUCATION_SUBJECTS)+';\nvar EXAM_IT_EDUCATION_SUBJECTS='+JSON.stringify(EXAM_IT_EDUCATION_SUBJECTS)+';\nvar EXAM_IT_SITTINGS='+JSON.stringify(EXAM_IT_SITTINGS)+';\n'+[
 ['examItalyPackPath',examItalyPackPath],['examItalyUnitText',examItalyUnitText],['examItalyBibliographyOpen',examItalyBibliographyOpen],['examAustriaPackPath',examAustriaPackPath],['examAustriaUnitText',examAustriaUnitText],['examAustriaBibliographyOpen',examAustriaBibliographyOpen],['examBibliographyContext',examBibliographyContext],['examBibliographyText',examBibliographyText],['examBibliographyOpen',examBibliographyOpen],['examBibliographyButton',examBibliographyButton]
].map(([name,fn])=>'var '+name+'='+fn.toString()+';').join('\n')+'\n';
