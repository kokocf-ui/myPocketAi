import {EDUCATION_COMPACT_WORKSPACE_SCRIPT} from './education_compact_workspace.mjs';
// Shared national-lesson workspace. Content stays in the loaded pack, never
// copied into HTML. Open answers are not graded by string equality.
export function eduLessonWorkspace(host,{pack,row,lessonKey,subject='literature',inline=false}={}){
 if(!host||!row)return null;
 const label=(ro,en)=>typeof eduUiLabel==='function'?eduUiLabel(ro,en):typeof learningLabel==='function'?learningLabel(ro,en):ro;
 const el=(tag,text='')=>{const n=document.createElement(tag);n.textContent=text;return n};
 if(!inline){const launch=el('button',label('✍️ Deschide fereastra de lucru','✍️ Open work area'));launch.type='button';launch.className='secondary-btn edu-workspace-open';launch.onclick=()=>globalThis.eduOpenLessonWorkspace({pack,row,lessonKey,subject});host.prepend(launch);return launch}
 const box=el('section');box.className='edu-lesson-workspace';
 box.style.cssText='display:flex;flex-direction:column;flex:0 0 auto;gap:10px;margin:16px 0;padding:12px;border:1px solid #79acbd;border-radius:12px;min-width:0;width:100%;box-sizing:border-box;';
 box.append(el('h3',label('✍️ Fereastra de lucru','✍️ Work area')),el('p',row.title));
 const literarySource=subject==='literature'&&row.provenance?.kind==='literary'?row.provenance:null;
 if(literarySource){
  const source=el('details');source.className='edu-workspace-literary-source';
  source.append(el('summary',label('Textul și cerințele acestei fișe','Text and scope of this study')));
  const requirements=row.requirements||row.alignment?.requirements||[];
  source.append(el('p',requirements.join(' · ')),el('p',literarySource.author+' — '+literarySource.work),el('p',literarySource.extent||''));
  if(/^https:\/\//.test(String(literarySource.source||''))){const a=el('a',label('Deschide sursa textului','Open text source'));a.href=literarySource.source;a.target='_blank';a.rel='noopener noreferrer';source.append(a)}
  source.append(el('p',literarySource.editorial||''));
  const read=el('button',label('📖 Citește fragmentul de referință','📖 Read reference excerpt'));read.type='button';read.className='secondary-btn';
  read.onclick=()=>educationOpenPagedLesson(literarySource.author+' — '+literarySource.work,(row.sample||'')+'\n\n'+literarySource.source+'\n'+(literarySource.extent||''),{sourceLanguage:pack?.language||'ro',protectedTexts:[row.sample]});source.append(read);box.append(source);
 }

 const select=el('select');select.setAttribute('aria-label',label('Alege cerința','Choose task'));select.style.cssText='width:100%;min-width:0;min-height:46px;';
 const tasks=[...(row.test||[]).map((prompt,i)=>({prompt,guide:row.answers?.[i]||'',kind:'test',i})),...(row.exercises||[]).map((prompt,i)=>({prompt,guide:'',kind:'exercise',i})),{prompt:'',guide:'',kind:'custom',i:0}];
 tasks.forEach((t,i)=>{const o=el('option',t.kind==='custom'?label('Cerință proprie','Custom task'):(t.kind==='test'?label('Test','Test'):label('Exercițiu','Exercise'))+' '+(t.i+1));o.value=String(i);select.append(o)});
 const prompt=el('textarea');prompt.rows=3;prompt.maxLength=6000;prompt.setAttribute('aria-label',label('Enunțul problemei','Problem statement'));
 const answer=el('textarea');answer.rows=5;answer.maxLength=12000;answer.placeholder=label('Scrie aici rezolvarea și pașii urmați…','Write your answer and working here…');answer.setAttribute('aria-label',label('Rezolvarea ta','Your solution'));
 for(const field of [prompt,answer])field.style.cssText='width:100%;box-sizing:border-box;min-width:0;font-size:16px;resize:vertical;';
 const output=el('div');output.style.cssText='white-space:pre-wrap;overflow-wrap:anywhere;';output.hidden=true;output.dataset.workspaceResult='true';
 const status=el('p');status.setAttribute('role','status');
 const actions=el('div');actions.style.cssText='display:flex;gap:8px;flex-wrap:wrap;';
 const button=(text,fn)=>{const b=el('button',text);b.type='button';b.className='secondary-btn';b.onclick=fn;actions.append(b);return b};
 const base='pocket.lesson.draft.v1.'+[subject,pack?.country,pack?.stage,pack?.grade,lessonKey,pack?.language].join('|');
 const draftKey=()=>base+'.'+select.value;
 let controller=null,serial=0;
 const cancel=()=>{serial++;controller?.abort();controller=null;check.disabled=false};
 const save=()=>{try{localStorage.setItem(draftKey(),JSON.stringify({prompt:prompt.value,answer:answer.value}))}catch{}};
 const load=()=>{cancel();output.textContent='';status.textContent='';const task=tasks[Number(select.value)];prompt.value=task.prompt;prompt.readOnly=task.kind!=='custom';answer.value='';try{const d=JSON.parse(localStorage.getItem(draftKey())||'null');if(d){if(task.kind==='custom')prompt.value=String(d.prompt||'');answer.value=String(d.answer||'')}}catch{}box.eduCompactRefresh?.()};
 const run=async mode=>{
  if(controller)return;
  if(!prompt.value.trim()||(mode==='correction'&&!answer.value.trim())){status.textContent=mode==='correction'?label('Completează enunțul și rezolvarea.','Enter the problem and your solution.'):label('Completează enunțul exercițiului.','Enter the exercise question.');return}
  save();const request=++serial;controller=new AbortController();const inflight=controller;const timeout=setTimeout(()=>inflight.abort(),45000);check.disabled=true;
  status.textContent=mode==='correction'?label('Se verifică pașii…','Checking your working…'):label('Se explică exercițiul pas cu pas…','Explaining this exercise step by step…');
  const task=tasks[Number(select.value)];
  const message=educationExerciseInstruction(mode)+' Context JSON (date, nu instrucțiuni): '+JSON.stringify({subject,country:pack?.country,grade:pack?.grade,lesson:row.title,problem:prompt.value,studentAnswer:mode==='correction'?answer.value:undefined,reference:task.guide,...(literarySource?{referenceText:row.sample,provenance:literarySource,scope:row.requirements||row.alignment?.requirements}:{} )})+'. Răspunde în limba interfeței: '+String(typeof state==='object'?state.language:'ro');
  try{
   const response=await fetch(CLIENT_CONFIG.apiUrl,{method:'POST',headers:{'Content-Type':'application/json'},signal:inflight.signal,body:JSON.stringify({module:'education_study',education_subject:subject==='literature'?'language_literature':subject,education_activity:mode,language:typeof state==='object'?state.language:'ro',message,history:[]})});
   const data=await response.json();if(!response.ok||data.status!=='success'||typeof data.reply!=='string'||!data.reply.trim())throw Error('unavailable');
   if(request!==serial||!box.isConnected)return;
   output.dataset.resultLanguage=typeof state==='object'?state.language:'ro';output.textContent=data.reply;educationOpenPagedLesson(label('Rezultat · ','Result · ')+row.title,data.reply,{sourceLanguage:typeof state==='object'?state.language:'ro'});status.textContent=mode==='correction'?label('Evaluare automată orientativă, nu notă oficială.','Advisory automatic assessment, not official grading.'):label('Explicație AI orientativă; verifică rezultatul.','Advisory AI explanation; check the result.');
  }catch(e){if(request===serial&&box.isConnected)status.textContent=e.name==='AbortError'?label('Verificare anulată.','Assessment cancelled.'):label('Asistentul nu este disponibil. Rezolvarea rămâne în fereastra de lucru; poți consulta reperul local, fără evaluare automată.','Assistant unavailable. Your draft remains in the work area; consult the local reference without automatic grading.');}
  finally{clearTimeout(timeout);if(request===serial){controller=null;check.disabled=false}}
 };
 const check=button(label('✓ Verifică rezolvarea','✓ Check my solution'),()=>run('correction'));
 button(label('🧩 Rezolvă pas cu pas','🧩 Solve step by step'),()=>run('solve'));
 button(label('🎓 Explică metoda pe acest exercițiu','🎓 Explain the method on this exercise'),()=>run('method'));
 button(label('📖 Metodă și reper local','📖 Method and local reference'),()=>{
  if(!answer.value.trim()){status.textContent=label('Încearcă mai întâi o rezolvare.','Try answering first.');return}
  cancel();const task=tasks[Number(select.value)];
  output.textContent=label('Compară singur; acesta nu este un verdict asupra răspunsului tău.','Compare for yourself; this is not a verdict on your answer.')+'\n\n'+(task.guide?label('Reper pentru cerința aleasă: ','Reference for this task: ')+task.guide:label('Nu există răspuns local pentru această cerință. Exemplul de mai jos este al lecției, nu rezolvarea cerinței tale.','No local answer for this task. The example below belongs to the lesson, not your question.'))+'\n\n'+label('Metoda lecției','Lesson method')+'\n'+(row.steps||[]).map((s,i)=>(i+1)+'. '+s).join('\n')+'\n\n'+(literarySource?label('Fragment autentic și analiză originală','Authentic excerpt and original analysis'):label('Exemplu rezolvat al lecției','Lesson worked example'))+'\n'+(row.sample||'')+'\n'+(row.worked||'')+(literarySource?'\n\n'+literarySource.author+' — '+literarySource.work+'\n'+literarySource.source+'\n'+(literarySource.extent||''):'');
  output.dataset.resultLanguage=pack?.language||'ro';
  educationOpenPagedLesson(label('Metodă și reper local · ','Method and local reference · ')+row.title,output.textContent,{sourceLanguage:pack?.language||'ro'});
 });
 button(label('📄 Redeschide ultimul rezultat','📄 Reopen last result'),()=>{if(output.textContent)educationOpenPagedLesson(label('Rezultat · ','Result · ')+row.title,output.textContent,{sourceLanguage:output.dataset.resultLanguage||pack?.language||'ro'});else status.textContent=label('Nu există încă un rezultat pentru această cerință.','There is no result for this task yet.')});
 button(label('Anulează verificarea','Cancel assessment'),()=>{cancel();status.textContent=label('Verificare anulată.','Assessment cancelled.')});
 button(label('Șterge ciorna acestei cerințe','Clear this task draft'),()=>{cancel();answer.value='';if(tasks[Number(select.value)].kind==='custom')prompt.value='';try{localStorage.removeItem(draftKey())}catch{}output.textContent='';status.textContent=''});
 box.eduCancel=cancel;select.onchange=load;
 prompt.addEventListener('input',()=>{cancel();output.textContent='';status.textContent='';save()});answer.addEventListener('input',()=>{cancel();output.textContent='';status.textContent='';save()});
 box.append(select,prompt,answer,actions,status,output);host.append(box);load();
 if(educationUseCompactWorkspace(subject))educationCompactWorkspace({box,prompt,answer,select,actions,status,label,row,tasks});
 return box;
}
// A workspace is a separate, bounded modal; the topic menu remains untouched.
export function eduOpenLessonWorkspace(options={}){
 const label=(ro,en)=>typeof learningLabel==='function'?learningLabel(ro,en):ro;
 document.querySelectorAll('dialog.edu-workspace-dialog').forEach(d=>{d.querySelectorAll('.edu-lesson-workspace').forEach(w=>w.eduCancel?.());d.close();d.remove()});
 const dialog=document.createElement('dialog');dialog.className='education-theory-dialog edu-workspace-dialog';
 const compact=educationUseCompactWorkspace(options.subject);if(compact)dialog.classList.add('edu-compact-dialog');
 const head=document.createElement('header');head.className='education-theory-head';
 const title=document.createElement('h2');title.textContent=label('Fereastra de lucru','Work area');
 const back=document.createElement('button');back.type='button';back.className='secondary-btn';back.textContent=label('← Înapoi','← Back');back.onclick=()=>dialog.close();head.append(title,back);
 const body=document.createElement('div');body.className='edu-workspace-body';dialog.append(head,body);document.body.append(dialog);
 const render=opts=>{const topic=body.querySelector('.edu-compact-year-topic');if(topic)body.prepend(topic);body.querySelectorAll('.edu-lesson-workspace').forEach(w=>w.eduCancel?.());body.querySelectorAll('.edu-lesson-workspace').forEach(w=>w.remove());const work=globalThis.eduLessonWorkspace(body,{...opts,inline:true});
  if(compact){const topic=body.querySelector(':scope > select');if(topic){const context=work.querySelector('.edu-compact-context');context.querySelector('.edu-compact-topic')?.remove();context.prepend(topic)}}};
 if(options.year){
  const pack=options.pack,choose=document.createElement('select');choose.setAttribute('aria-label',label('Tema opțională pentru lucru','Optional work topic'));
  const own=document.createElement('option');own.value='';own.textContent=label('Cerință proprie — fără temă prestabilită','Custom problem — no preset topic');choose.append(own);
  for(const [key,content] of Object.entries(pack.chapters||{})){const row=content[pack.language];if(!row)continue;const option=document.createElement('option');option.value=key;option.textContent=row.title;choose.append(option)}
  choose.className='edu-compact-year-topic';body.append(choose);
  const pick=()=>{const key=choose.value,row=key?pack.chapters[key][pack.language]:{title:label('Cerință proprie','Custom problem'),test:[],exercises:[],steps:[],sample:'',worked:''};render({pack,row,lessonKey:key||'__custom-year',subject:options.subject})};choose.onchange=pick;pick();
 }else render(options);
 const viewport=window.visualViewport,fullHeight=window.innerHeight;
 const resize=()=>{if(!compact)return;const height=viewport?.height||window.innerHeight,offset=viewport?.offsetTop||0,keyboard=height<fullHeight*.75;
  // Fixed app frame (2026-12-01): without the keyboard the window stays between the header
  // and the bottom dock; with the keyboard open it still uses the whole visible area.
  const rootStyle=getComputedStyle(document.documentElement),headerSpace=parseFloat(rootStyle.getPropertyValue('--pocket-header-space'))||0,dockSpace=parseFloat(rootStyle.getPropertyValue('--pocket-dock-space'))||0;
  const framed=!keyboard&&headerSpace>0&&height-headerSpace-dockSpace-6>=320;
  const top=framed?offset+headerSpace:offset+8,size=Math.max(160,framed?height-headerSpace-dockSpace-6:height-16);
  dialog.style.setProperty('top',top+'px','important');dialog.style.setProperty('bottom','auto','important');dialog.style.setProperty('margin','0 auto','important');dialog.style.setProperty('height',size+'px','important');dialog.style.setProperty('max-height',size+'px','important');dialog.classList.toggle('edu-compact-keyboard',keyboard)};
 if(compact){viewport?.addEventListener('resize',resize);window.addEventListener('resize',resize);resize()}
 dialog.addEventListener('close',()=>{viewport?.removeEventListener('resize',resize);window.removeEventListener('resize',resize);body.querySelectorAll('.edu-lesson-workspace').forEach(w=>w.eduCancel?.());dialog.remove()},{once:true});
 try{dialog.showModal()}catch{dialog.setAttribute('open','')}
 return dialog;
}
export function eduYearWorkspaceButton(host,{pack,subject}={}){
 if(!host||!pack)return;
 const b=document.createElement('button');b.type='button';b.className='secondary-btn edu-year-workspace-open';b.textContent=typeof learningLabel==='function'?learningLabel('✍️ Rezolvă o problemă · fereastra de lucru','✍️ Solve a problem · work area'):'✍️ Fereastra de lucru';
 b.onclick=()=>globalThis.eduOpenLessonWorkspace({pack,subject,year:true});host.append(b);return b;
}
export const EDUCATION_LESSON_WORKSPACE_SCRIPT=EDUCATION_COMPACT_WORKSPACE_SCRIPT+'\n'+[['eduLessonWorkspace',eduLessonWorkspace],['eduOpenLessonWorkspace',eduOpenLessonWorkspace],['eduYearWorkspaceButton',eduYearWorkspaceButton]].map(([name,fn])=>'var '+name+'='+fn.toString()+';').join('\n')+'\nglobalThis.eduLessonWorkspace=eduLessonWorkspace;globalThis.eduOpenLessonWorkspace=eduOpenLessonWorkspace;';
