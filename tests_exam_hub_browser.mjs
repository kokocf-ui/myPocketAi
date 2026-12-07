// Real mobile Chromium acceptance for the exam hub (EN VIII pilot):
// plan cards → diagnostic → recapitulare → antrenament → simulare → greșeli.
// Run against the production dry-run bundle with POCKET_BUNDLE=./.bundle-check/index.check.mjs.
import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {readFile,mkdir} from 'node:fs/promises';
import {pathToFileURL} from 'node:url';
import path from 'node:path';
import {chromium} from 'playwright-core';
const {default:frontend}=await import(process.env.POCKET_BUNDLE?pathToFileURL(path.resolve(process.env.POCKET_BUNDLE)).href:'./index.js');
let html=await(await frontend.fetch(new Request('https://pocket.test/'))).text();
const hook=String.raw`
window.__examTest={
 open(exam,subject,grade,country='RO',label='România',lang='ro'){state.language=lang;educationCountrySelection.code=country;educationCountrySelection.label=label;state.currentModule='learning';showView('module');pocketRevealMainApp();$('view-module').classList.add('learning-active');
  document.querySelectorAll('dialog[open]').forEach(d=>d.close());Object.assign(examJourney,{country,exam,subject,grade,topic:null,track:'',practiceVersion:0,view:'hub'});examOpen('workspace')},
 async session(file,id){const bank=await (await fetch('/education/exams/'+file)).json();const item=bank.items.find(x=>x.id===id);
  return examHubSession({country:['RO','România'],subject:{id:bank.subject,ro:'Test',en:'Test'},sections:[[item.chapter,'Capitol']],bank,key:'test'},'training',[item])}
};
`;
assert.ok(html.includes('function examOpen(stage){'));
html=html.replace('function examOpen(stage){',hook+'\nfunction examOpen(stage){');
const apiCalls=[];
const server=createServer(async(req,res)=>{
 if(req.url.startsWith('/education/')){
  try{const file=path.resolve('public','.'+req.url.split('?')[0]);assert.ok(file.startsWith(path.resolve('public')+path.sep));res.setHeader('Content-Type','application/json');res.end(await readFile(file))}catch{res.writeHead(404);res.end()}
 }else{res.setHeader('Content-Type','text/html; charset=utf-8');res.end(html)}
});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
const shots=process.env.EXAM_SHOTS||'';if(shots)await mkdir(shots,{recursive:true});
let browser;
try{
 let executablePath=process.env.CHROMIUM_PATH;let args=['--no-sandbox'];
 if(!executablePath){const {default:c}=await import('@sparticuz/chromium');executablePath=await c.executablePath();args=c.args}
 browser=await chromium.launch({executablePath,args,headless:true});
 const page=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
 const errors=[];page.on('pageerror',e=>{errors.push(e.message);console.error('BROWSER',e.message)});
 page.on('dialog',d=>d.accept());
 await page.route('**/*',async route=>{
  const req=route.request();
  if(req.method()==='POST'){let data={};try{data=req.postDataJSON()}catch{}if(data.module){apiCalls.push(data);return route.fulfill({contentType:'application/json',body:JSON.stringify({status:'success',reply:'Punctul 1: acordat. Punctul 2: neacordat. Punctaj estimat 3 din 5.'})})}}
  if(!req.url().startsWith('http://127.0.0.1:'))return route.abort();
  return route.continue();
 });
 await page.goto('http://127.0.0.1:'+server.address().port+'/');
 const shot=async name=>{if(shots)await page.screenshot({path:path.join(shots,name+'.png')})};

 // 1. Plan: six cards in two columns, no horizontal overflow, AI tools not on the main screen.
 await page.evaluate(()=>window.__examTest.open('en8','math','8'));
 await page.locator('.exam-hub-card').first().waitFor();
 assert.equal(await page.locator('.exam-hub-card').count(),6);
 assert.deepEqual(await page.locator('.exam-hub-card b').allTextContents(),['Diagnostic','Recapitulare','Antrenament','Simulare','Greșeli și progres','Asistent AI']);
 assert.equal(await page.locator('#examAnswerText').count(),0);
 assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+1),'No horizontal overflow on the plan');
 await shot('01-plan');

 // 2. Diagnostic → priority list → revision of the weakest chapter.
 await page.locator('.exam-hub-card[data-view="diagnostic"]').click();
 await page.getByRole('button',{name:'▶ Începe diagnosticul'}).click();
 const session=page.locator('dialog.exam-session-dialog[open]');await session.locator('.exam-question').waitFor();
 const diagCount=await session.locator('.exam-chip').count();assert.ok(diagCount>=8&&diagCount<=12,'about two items per chapter: '+diagCount);
 assert.equal(await session.getByRole('button',{name:'Verifică',exact:true}).count(),0,'Diagnostic hides answers until the end');
 await session.locator('.exam-question input[type=radio]').first().check().catch(()=>{});
 await session.locator('.exam-chip').last().click();await session.getByRole('button',{name:'✓ Predă lucrarea'}).click();
 const confirmSheet=page.locator('dialog.exam-confirm[open]');await confirmSheet.waitFor();
 assert.match(await confirmSheet.innerText(),/Predai oricum\?/,'Styled in-app confirmation instead of a native dialog');
 await confirmSheet.getByRole('button',{name:'Predă',exact:true}).click();
 await session.getByText('Lista ta de priorități').waitFor();await shot('02-diagnostic-report');
 await session.getByRole('button',{name:/Începe recapitularea cu:/}).click();
 await page.getByText('Mini-lecție · ~5 minute').waitFor();
 assert.ok(await page.locator('.exam-formula-list span').count()>=2,'Formula sheet in the micro-lesson');
 await shot('03-recapitulare');
 // Layout: one compact header, breadcrumb instead of a second burgundy Back, the card contains its content.
 const layout=await page.evaluate(()=>{const root=document.querySelector('.exam-hub-root'),more=document.querySelector('.exam-more'),crumb=document.querySelector('.exam-hub-back');
  return {contained:root.getBoundingClientRect().bottom>=more.getBoundingClientRect().bottom,crumbReturn:crumb.classList.contains('pocket-nav-return'),
   visibleH2:[...root.querySelectorAll('h2')].filter(h=>h.getBoundingClientRect().height>2).length,topicAfterHead:!!document.querySelector('.exam-hub-viewhead ~ .exam-topic')}});
 assert.equal(layout.contained,true,'The exam card grows with its content instead of being cut at the frame height');
 assert.equal(layout.crumbReturn,false,'Plan breadcrumb is not styled as a second Back button');
 assert.equal(layout.visibleH2,0,'No duplicate module title inside the exam card');
 assert.equal(layout.topicAfterHead,true,'Chapter picker sits under the view title');
 assert.equal(await page.locator('.exam-more').evaluate(d=>d.open),false,'Extra material starts collapsed');

 // 3. Quick practice with instant feedback for every item type in the chapter.
 await page.locator('.exam-hub-back').click();await page.locator('.exam-hub-card[data-view="training"]').click();
 await page.locator('.exam-quiz-launch').click();await session.locator('.exam-question').waitFor();
 for(let guard=0;guard<12;guard++){
  const q=session.locator('.exam-question');
  if(await q.locator('input[type=radio]').count())await q.locator('input[type=radio]').first().check();
  else if(await q.locator('.exam-numeric').count())await q.locator('.exam-numeric').fill('1');
  else if(await q.locator('.exam-match').count()){await q.locator('.exam-match button').nth(0).click();await q.locator('.exam-match button').nth(1).click()}
  await session.getByRole('button',{name:'Verifică',exact:true}).click();await session.locator('.exam-feedback').first().waitFor();
  if(guard===0)await shot('04-feedback');
  const next=session.getByRole('button',{name:'Următor →'});if(await next.count()){await next.click();continue}
  await session.getByRole('button',{name:'✓ Vezi rezultatul'}).click();break;
 }
 await session.getByText(/Punctaj: \d+ \/ \d+/).first().waitFor();
 await session.getByRole('button',{name:'Înapoi la plan'}).click();

 // 4. Mock exam: official structure 6 + 6 + 6, 120-minute timer, estimated grade, barem self-assessment.
 await page.locator('.exam-hub-back').click();await page.locator('.exam-hub-card[data-view="simulation"]').click();
 await page.getByText('Subiectul al III-lea · 30 de puncte (rezolvări complete)').waitFor();
 await page.getByRole('button',{name:'▶ Începe simularea'}).click();await session.locator('.exam-question').waitFor();
 assert.equal(await session.locator('.exam-chip').count(),18);
 assert.match(await session.locator('.exam-timer').textContent(),/⏱ 1(20:00|19:5\d)/);
 assert.equal(await session.getByRole('button',{name:'Verifică',exact:true}).count(),0,'No answers during the mock exam');
 await shot('05-simulare');
 await session.locator('.exam-chip').nth(13).click();assert.equal(await session.locator('.exam-open-answer').count(),1,'Subject III asks for a full written solution');
 await session.locator('.exam-chip').last().click();await session.getByRole('button',{name:'✓ Predă lucrarea'}).click();
 await session.getByText(/Notă estimată: 1,00/).waitFor();
 await session.locator('.exam-barem input[type=checkbox]').first().check();
 await session.getByText(/Notă estimată: 1,[1-9]0/).waitFor();
 await shot('06-raport-simulare');
 await session.locator('.exam-ai-check').first().click();await session.getByText(/Scrie sau fotografiază rezolvarea/).first().waitFor();
 await session.locator('.exam-report-item .exam-open-answer').first().fill('a) E(x)=5');
 const before=apiCalls.length;await session.locator('.exam-ai-check').first().click();await session.getByText('Verificare AI (orientativă)').first().waitFor();
 assert.equal(apiCalls.length,before+1);assert.match(apiCalls.at(-1).message,/Barem:/);
 await session.getByRole('button',{name:'Înapoi la plan'}).click();

 // 5. Mistakes come back through spaced repetition; dashboard shows sessions.
 await page.locator('.exam-hub-back').click();await page.locator('.exam-hub-card[data-view="progress"]').click();
 await page.getByText('Tablou de progres').waitFor();
 const reviewButton=page.getByRole('button',{name:'🔁 Repetă greșelile'});assert.equal(await reviewButton.isEnabled(),true,'Wrong answers are scheduled for review');
 await shot('07-progres');
 await reviewButton.click();await session.locator('.exam-question').waitFor();await page.locator('dialog.exam-session-dialog[open] .education-theory-head button').click();

 // 6. Romanian: long passages open in a bottom sheet; tap-to-match grading.
 await page.evaluate(()=>window.__examTest.open('en8','romanian','8'));
 await page.locator('.exam-hub-card[data-view="simulation"]').click();
 await page.getByRole('button',{name:'▶ Începe simularea'}).click();await session.locator('.exam-question').waitFor();
 assert.equal(await session.locator('.exam-chip').count(),18);
 await session.locator('.exam-passage-open').click();const sheet=page.locator('dialog.exam-sheet[open]');await sheet.waitFor();
 assert.ok((await sheet.textContent()).length>300);await shot('08-text-suport');
 {const tag=await session.locator('.exam-passage-kind').first().textContent();
  assert.ok(['Text de antrenament','Fragment din operă','Izvoare autentice + note de antrenament'].includes(tag),'Every passage carries a visible provenance tag: '+tag);
  await sheet.locator('.exam-passage-note').getByText(tag==='Text de antrenament'?/^Text de antrenament \(original\)/:tag==='Fragment din operă'?/^Fragment literar autentic/:/^Fragmente autentice citate textual/).waitFor();}
 assert.equal(await sheet.locator('.exam-official-links a').first().getAttribute('href'),'https://isj.vs.edu.ro/download/OMEC-5757_aprobarea-programelor_EN_VIII_2026-2027.pdf','Practice texts link to the reviewed official programme');
 await sheet.getByRole('button',{name:'Închide'}).click();
 await page.locator('dialog.exam-session-dialog[open] .education-theory-head button').click();
 // The complete EN 2027 training paper stays coherent/readable on narrow phones.
 for(const width of [360,390,430]){
  await page.setViewportSize({width,height:844});
  await page.evaluate(()=>window.__examTest.open('en8','romanian','8'));
  await page.locator('.exam-hub-card[data-view="simulation"]').click();
  await page.getByRole('button',{name:'▶ Începe simularea'}).click();
  await session.locator('.exam-question').waitFor();
  assert.equal(await session.locator('.exam-chip').count(),18);
  assert.match(await session.locator('.exam-timer').innerText(),/(120:00|119:5\d)/);
  for(let i=0;i<18;i++){
   await session.locator('.exam-chip').nth(i).click();
   assert.equal(await session.locator('.exam-question').count(),1);
   assert.equal(await session.locator('.exam-barem').count(),0,'No solutions during the mock');
   assert.ok(await session.evaluate(n=>n.scrollWidth<=n.clientWidth+1),'EN item '+(i+1)+' fits '+width);
  }
  assert.match(await session.locator('.exam-question legend').innerText(),/minimum 150/);
  assert.match(await session.locator('.exam-session-progress').innerText(),/20 p/);
  await session.locator('.exam-passage-open').click();await sheet.waitFor();
  assert.match(await sheet.innerText(),/TEXTUL 1.*fragment autentic/s);
  assert.match(await sheet.innerText(),/TEXTUL 2.*original/s);
  await sheet.getByRole('button',{name:'Închide'}).click();
  await session.locator('.education-theory-head button').click();
 }
 await page.setViewportSize({width:390,height:844});
 await page.evaluate(()=>window.__examTest.session('RO/en8-romanian.json','ro-en8-r-m02'));
 await session.locator('.exam-match').waitFor();
 const pairs=await session.locator('.exam-match button[data-right]').count();
 for(let i=0;i<pairs;i++){await session.locator('.exam-match button:not([data-right])').nth(i).click();await session.locator('.exam-match button[data-right="'+i+'"]').click()}
 await shot('09-potrivire');
 await session.getByRole('button',{name:'Verifică',exact:true}).click();await session.getByText(/✓ Corect · 5 \/ 5 p/).waitFor();
 await page.locator('dialog.exam-session-dialog[open] .education-theory-head button').click();

 // 6b. Bacalaureat Informatică: official 7-part mock, 3 hours, shared pseudocode shown monospace.
 await page.evaluate(()=>window.__examTest.open('bac','computing','12'));
 await page.locator('.exam-hub-card[data-view="simulation"]').click();
 await page.getByText('Subiectul al II-lea · 1 · 28 de puncte (algoritm în pseudocod)').waitFor();
 await page.getByRole('button',{name:'▶ Începe simularea'}).click();
 {const sim=page.locator('dialog.exam-session-dialog[open]');await sim.locator('.exam-question').waitFor();
  assert.equal(await sim.locator('.exam-chip').count(),14,'5 + 4 + 1 + 1 + 3 items');
  assert.match(await sim.locator('.exam-timer').textContent(),/⏱ 1(80:00|79:5\d)/);
  await sim.locator('.exam-chip').nth(5).click();await sim.locator('.exam-passage-open').click();
  const code=page.locator('dialog.exam-sheet[open] pre.exam-code');await code.waitFor();
  assert.match(await code.textContent(),/┌cât timp|┌pentru/);
  assert.equal(await code.evaluate(n=>getComputedStyle(n).whiteSpace),'pre-wrap');await shot('10-pseudocod');
  await page.locator('dialog.exam-sheet[open]').getByRole('button',{name:'Închide'}).click();
  await page.locator('dialog.exam-session-dialog[open] .education-theory-head button').click();}
 // 6b.1 RO computing: code is revealed only on checking, inert and readable on mobile.
 for(const width of [360,390,430]){
  await page.setViewportSize({width,height:844});
  await page.evaluate(()=>window.__examTest.session('RO/bac-computing.json','ro-bac-i-ii-matrix'));
  const sim=page.locator('dialog.exam-session-dialog[open]');
  assert.equal(await sim.locator('.exam-reference-code').count(),0,'No reference before checking');
  await sim.getByRole('button',{name:'Verifică',exact:true}).click();
  const reference=sim.locator('pre.exam-reference-code');await reference.waitFor();
  assert.equal(await reference.textContent(),JSON.parse(await readFile('public/education/exams/RO/bac-computing.json','utf8')).items.find(q=>q.id==='ro-bac-i-ii-matrix').referenceCode);
  assert.equal(await reference.locator('iostream').count(),0,'C++ includes rendered as text, not HTML');
  assert.equal(await reference.evaluate(n=>getComputedStyle(n).whiteSpace),'pre-wrap');
  assert.ok(await sim.evaluate(n=>n.scrollWidth<=n.clientWidth+1),'No horizontal overflow at '+width);
  await sim.locator('.exam-barem input[type=checkbox]').first().check();
  await sim.getByText('Punctaj: 1 / 6 puncte',{exact:true}).waitFor();
  await shot('10b-ro-computing-reference-'+width);
  await sim.locator('.education-theory-head button').click();
 }
 await page.setViewportSize({width:390,height:844});
 // Mock code is available after submission, never alongside a live question.
 await page.evaluate(()=>window.__examTest.open('bac','computing','12'));
 await page.locator('.exam-hub-card[data-view="simulation"]').click();
 await page.getByRole('button',{name:'▶ Începe simularea'}).click();
 {const sim=page.locator('dialog.exam-session-dialog[open]');
  await sim.locator('.exam-chip').nth(7).click();
  assert.equal(await sim.locator('.exam-reference-code').count(),0);
  assert.equal(await sim.locator('.exam-barem').count(),0);
  await sim.locator('.exam-chip').nth(5).click();
  await sim.locator('.exam-numeric').fill('999999'); // deliberate wrong answer for the review transition
  await sim.locator('.exam-chip').last().click();
  await sim.getByRole('button',{name:'✓ Predă lucrarea'}).click();
  await sim.locator('.exam-reference-code').first().waitFor();
  await sim.getByRole('button',{name:/🔁 Repetă greșelile/}).click();
  const review=page.locator('dialog.exam-session-dialog[open][data-mode="review"]');
  await review.locator('.exam-question').waitFor();
  // The previous dialog's queued close/refresh must not erase the new review.
  await review.getByRole('button',{name:'Verifică',exact:true}).waitFor();
  await review.locator('.education-theory-head button').click();}
 // 6c. Moldova EN9 Matematică: 12 items, 120 minutes, grade from the ANCE points→grade conversion table.
 await page.evaluate(()=>window.__examTest.open('en9','math','9','MD','Republica Moldova'));
 await page.locator('.exam-hub-card[data-view="simulation"]').click();
 await page.getByText('Itemul 11 · 6 puncte (expresii raționale)').waitFor();
 await page.getByRole('button',{name:'▶ Începe simularea'}).click();
 {const sim=page.locator('dialog.exam-session-dialog[open]');await sim.locator('.exam-question').waitFor();
  assert.equal(await sim.locator('.exam-chip').count(),12,'EN9: 12 items');
  assert.match(await sim.locator('.exam-timer').textContent(),/⏱ 1(20:00|19:5\d)/);
  await sim.locator('.exam-chip').last().click();await sim.getByRole('button',{name:'✓ Predă lucrarea'}).click();
  await sim.getByText('Notă estimată: 1 (barem de convertire orientativ)').waitFor();
  await sim.locator('.exam-barem input[type=checkbox]').first().check();
  await sim.getByText('Notă estimată: 2 (barem de convertire orientativ)').waitFor();
  await shot('11-md-en9-nota');
  await page.locator('dialog.exam-session-dialog[open] .education-theory-head button').click();}
 // 6d. Moldova BAC limba engleză: 13 items on one shared text, 180 minutes, English reading passage.
 await page.evaluate(()=>window.__examTest.open('bac12','foreign','12','MD','Republica Moldova'));
 await page.locator('.exam-hub-card[data-view="simulation"]').click();
 await page.getByText('Reading VI · 8 puncte (ordinea ideilor)').waitFor();
 await page.getByRole('button',{name:'▶ Începe simularea'}).click();
 {const sim=page.locator('dialog.exam-session-dialog[open]');await sim.locator('.exam-question').waitFor();
  assert.equal(await sim.locator('.exam-chip').count(),13,'MD BAC English: 13 items');
  assert.match(await sim.locator('.exam-timer').textContent(),/⏱ 1(80:00|79:5\d)/);
  await sim.locator('.exam-passage-open').click();
  await page.locator('dialog.exam-sheet[open]').getByText(/Reading · (The return of the paper book|The village that powers itself|A library of things)/).waitFor();
  await shot('12-md-bac-engleza');
  assert.deepEqual(await page.locator('dialog.exam-sheet[open] .exam-official-links a').evaluateAll(a=>a.map(x=>[x.textContent,x.getAttribute('href'),x.target,x.rel])),[['Test oficial (PDF)','https://ance.gov.md/sites/default/files/12_len_test_sb25.pdf','_blank','noopener noreferrer'],['Barem oficial (PDF)','https://ance.gov.md/sites/default/files/12_len_barem_sb25.pdf','_blank','noopener noreferrer']]);
  await page.locator('dialog.exam-sheet[open]').getByRole('button',{name:'Închide'}).click();
  await page.locator('dialog.exam-session-dialog[open] .education-theory-head button').click();}
 // 6e. Moldova BAC istorie: authentic source extracts are labelled as such; links to the official ANCE test and barem.
 await page.evaluate(()=>window.__examTest.open('bac12','history','12','MD','Republica Moldova'));
 await page.locator('.exam-hub-card[data-view="simulation"]').click();
 await page.locator('.exam-official-links a',{hasText:'Test oficial (PDF)'}).waitFor();
 assert.equal(await page.locator('.exam-official-links a',{hasText:'Barem oficial (PDF)'}).getAttribute('href'),'https://ance.gov.md/sites/default/files/12_ist_barem_u_ro_sb25.pdf');
 await page.getByRole('button',{name:'▶ Începe simularea'}).click();
 {const sim=page.locator('dialog.exam-session-dialog[open]');await sim.locator('.exam-question').waitFor();
  assert.equal(await sim.locator('.exam-chip').count(),14,'MD BAC history: 14 items');
  assert.equal(await sim.locator('.exam-passage-kind').first().textContent(),'Izvoare autentice + note de antrenament');
  await sim.locator('.exam-passage-open').first().click();const hs=page.locator('dialog.exam-sheet[open]');await hs.waitFor();
  assert.match(await hs.textContent(),/Noi, Ștefan voievod|Io Mihai Voievod|După vechiul obicei moldovenesc/,'Verbatim source extracts');
  assert.doesNotMatch(await hs.textContent(),/surse originale de sinteză/);
  await hs.locator('.exam-passage-note').getByText(/^Fragmente autentice citate textual/).waitFor();
  await shot('13-md-bac-istorie-izvoare');
  await hs.getByRole('button',{name:'Închide'}).click();
  await page.locator('dialog.exam-session-dialog[open] .education-theory-head button').click();}
 // 6f. Romanian literature: public-domain fragments are quoted verbatim and tagged „Fragment din operă”; originals stay „Text de antrenament”.
 await page.evaluate(()=>window.__examTest.session('MD/bac12-romanian.json','md-bac-r-i5-amintiri'));
 await session.locator('.exam-question').waitFor();
 assert.equal(await session.locator('.exam-passage-kind').first().textContent(),'Fragment din operă');
 await session.locator('.exam-passage-open').first().click();{const ls=page.locator('dialog.exam-sheet[open]');await ls.waitFor();
  assert.match(await ls.textContent(),/Ion Creangă, „Amintiri din copilărie”, partea a II-a \(fragment\)/);
  assert.match(await ls.textContent(),/Nu știu alții cum sunt, dar eu, când mă gândesc la locul nașterii mele/,'Verbatim Creangă');
  await ls.locator('.exam-passage-note').getByText(/^Fragment literar autentic, citat textual/).waitFor();
  assert.equal(await ls.locator('.exam-official-links a').first().getAttribute('href'),'https://ance.gov.md/sites/default/files/12_llro_test_r_sb25.pdf');
  await shot('14-md-bac-romana-creanga');
  await ls.getByRole('button',{name:'Închide'}).click();}
 await page.locator('dialog.exam-session-dialog[open] .education-theory-head button').click();
 await page.evaluate(()=>window.__examTest.session('MD/bac12-romanian.json','md-bac-r-i5-atelier'));
 await session.locator('.exam-question').waitFor();
 assert.equal(await session.locator('.exam-passage-kind').first().textContent(),'Text de antrenament');
 await page.locator('dialog.exam-session-dialog[open] .education-theory-head button').click();
 // 6g. England KS2 (English UI): exams sat as separate papers — one mock per paper, scaled-score estimate, three reading texts.
 await page.evaluate(()=>window.__examTest.open('ks2','math','6','GB-ENG','England','en'));
 await page.locator('.exam-hub-card[data-view="simulation"]').click();
 await page.locator('.exam-paper').first().waitFor();
 assert.equal(await page.locator('.exam-paper').count(),3,'KS2 maths: three papers');
 await page.getByRole('button',{name:'▶ Start: Paper 1 · Arithmetic · 40 marks'}).click();
 {const sim=page.locator('dialog.exam-session-dialog[open]');await sim.locator('.exam-question').waitFor();
  assert.equal(await sim.locator('.exam-chip').count(),36,'KS2 Paper 1: 36 calculations');
  assert.match(await sim.locator('.exam-timer').textContent(),/⏱ (30:00|29:5\d)/);
  await sim.locator('input').first().fill('1,000');
  await sim.locator('.exam-chip').last().click();await sim.getByRole('button',{name:'✓ Submit'}).click();
  await sim.getByText(/Score: \d+ \/ 40/).waitFor();
  await sim.getByText(/Estimated grade: (8\d|9\d) \(orientative conversion table\)/).waitFor();
  await shot('15-gb-ks2-paper1');
  await page.locator('dialog.exam-session-dialog[open] .education-theory-head button').click();}
 await page.evaluate(()=>window.__examTest.open('ks2','english','6','GB-ENG','England','en'));
 await page.locator('.exam-hub-card[data-view="simulation"]').click();
 await page.locator('.exam-paper').first().waitFor();
 assert.equal(await page.locator('.exam-paper').count(),2,'KS2 English: reading + GPS');
 await page.getByRole('button',{name:'▶ Start: English reading · 50 marks · three texts'}).click();
 {const sim=page.locator('dialog.exam-session-dialog[open]');await sim.locator('.exam-question').waitFor();
  assert.equal(await sim.locator('.exam-chip').count(),37,'KS2 reading: 13 + 11 + 13 questions');
  assert.equal(await sim.locator('.exam-passage-kind').first().textContent(),'Excerpt from the work');
  await sim.locator('.exam-passage-open').first().click();{const ps=page.locator('dialog.exam-sheet[open]');await ps.waitFor();
   assert.match(await ps.textContent(),/Kenneth Grahame|E\. Nesbit/);await ps.getByRole('button',{name:/Close|Închide/}).click();}
  await sim.locator('.exam-chip').last().click();
  assert.equal(await sim.locator('.exam-passage-kind').first().textContent(),'Practice text');
  await shot('16-gb-ks2-reading');
  await page.locator('dialog.exam-session-dialog[open] .education-theory-head button').click();}
 // 6h. England GCSE English Language: Paper 2 pairs two public-domain non-fiction sources; 7 reading questions + 1 writing task = 80 marks.
 await page.evaluate(()=>window.__examTest.open('gcse','english','11','GB-ENG','England','en'));
 await page.locator('.exam-hub-card[data-view="simulation"]').click();
 await page.locator('.exam-paper').first().waitFor();
 assert.equal(await page.locator('.exam-paper').count(),2,'GCSE English: Paper 1 + Paper 2');
 await page.getByRole('button',{name:/▶ Start: Paper 2/}).click();
 {const sim=page.locator('dialog.exam-session-dialog[open]');await sim.locator('.exam-question').waitFor();
  assert.equal(await sim.locator('.exam-chip').count(),8,'GCSE Paper 2: Q1 (4 × 1) + Q2–Q4 + Q5');
  assert.match(await sim.locator('.exam-timer').textContent(),/⏱ 1(05:00|04:5\d)/);
  assert.equal(await sim.locator('.exam-passage-kind').first().textContent(),'Authentic sources + practice notes');
  await sim.locator('.exam-passage-open').first().click();{const ps=page.locator('dialog.exam-sheet[open]');await ps.waitFor();
   assert.match(await ps.textContent(),/SOURCE A — (Mary Kingsley|Nellie Bly)[\s\S]*SOURCE B — (Ernest Shackleton|Jack London)/);await shot('17-gb-gcse-sources');await ps.getByRole('button',{name:/Close|Închide/}).click();}
  await page.locator('dialog.exam-session-dialog[open] .education-theory-head button').click();}
 // 6i. England GCSE History Paper 2: 8 questions = 84 marks; the Health source is a verbatim public-domain extract tagged as authentic.
 await page.evaluate(()=>window.__examTest.open('gcse','history','11','GB-ENG','England','en'));
 await page.locator('.exam-hub-card[data-view="simulation"]').click();
 await page.getByRole('button',{name:/▶ Start: Paper 2/}).click();
 {const sim=page.locator('dialog.exam-session-dialog[open]');await sim.locator('.exam-question').waitFor();
  assert.equal(await sim.locator('.exam-chip').count(),8,'GCSE History Paper 2: 8 questions');
  assert.match(await sim.locator('.exam-timer').textContent(),/⏱ 1(20:00|19:5\d)/);
  assert.equal(await sim.locator('.exam-passage-kind').first().textContent(),'Authentic source');
  await sim.locator('.exam-passage-open').first().click();{const ps=page.locator('dialog.exam-sheet[open]');await ps.waitFor();
   assert.match(await ps.textContent(),/healthy boy, about eight years old|nearly all the deaths had taken place within a short distance of the pump|TO KEEP THE AIR HE BREATHES AS PURE AS THE EXTERNAL AIR/);await shot('18-gb-gcse-history');await ps.getByRole('button',{name:/Close|Închide/}).click();}
  await page.locator('dialog.exam-session-dialog[open] .education-theory-head button').click();}
 // 6j. England GCSE Geography Paper 3: 7 issue-evaluation tasks on a fictional practice booklet + 10 fieldwork questions = 76 marks in 1 h 15.
 await page.evaluate(()=>window.__examTest.open('gcse','geography','11','GB-ENG','England','en'));
 await page.locator('.exam-hub-card[data-view="simulation"]').click();
 await page.getByRole('button',{name:/▶ Start: Paper 3/}).click();
 {const sim=page.locator('dialog.exam-session-dialog[open]');await sim.locator('.exam-question').waitFor();
  assert.equal(await sim.locator('.exam-chip').count(),17,'GCSE Geography Paper 3: 17 questions');
  assert.match(await sim.locator('.exam-timer').textContent(),/⏱ (75:00|74:5\d)/);
  assert.equal(await sim.locator('.exam-passage-kind').first().textContent(),'Practice text');
  await sim.locator('.exam-passage-open').first().click();{const ps=page.locator('dialog.exam-sheet[open]');await ps.waitFor();
   assert.match(await ps.textContent(),/fictional case written for this course/);await shot('19-gb-gcse-geography');await ps.getByRole('button',{name:/Close|Închide/}).click();}
  await page.locator('dialog.exam-session-dialog[open] .education-theory-head button').click();}
 // 6k. England GCSE Computer Science Paper 1: 35 questions = 90 marks in 2 hours; programs open as monospace practice code.
 await page.evaluate(()=>window.__examTest.open('gcse','computing','11','GB-ENG','England','en'));
 await page.locator('.exam-hub-card[data-view="simulation"]').click();
 await page.getByRole('button',{name:/▶ Start: Paper 1/}).click();
 {const sim=page.locator('dialog.exam-session-dialog[open]');await sim.locator('.exam-question').waitFor();
  assert.equal(await sim.locator('.exam-chip').count(),35,'GCSE Computer Science Paper 1: 35 questions');
  assert.match(await sim.locator('.exam-timer').textContent(),/⏱ 1(20:00|19:5\d)/);
  await sim.locator('.exam-chip').nth(14).click();
  assert.equal(await sim.locator('.exam-passage-kind').first().textContent(),'Practice text');
  await sim.locator('.exam-passage-open').first().click();{const ps=page.locator('dialog.exam-sheet[open]');await ps.waitFor();
   assert.equal(await ps.locator('pre.exam-code').count(),1,'Python program shown as monospace code');await shot('20-gb-gcse-computing');await ps.getByRole('button',{name:/Close|Închide/}).click();}
  await page.locator('dialog.exam-session-dialog[open] .education-theory-head button').click();}
 // 6l. England A-level Mathematics Paper 2: pure Section A + mechanics Section B = 24 questions, 100 marks in 2 hours.
 await page.evaluate(()=>window.__examTest.open('alevel','math','13','GB-ENG','England','en'));
 await page.locator('.exam-hub-card[data-view="simulation"]').click();
 assert.equal(await page.getByRole('button',{name:/▶ Start: Paper/}).count(),3,'A-level Maths: three papers');
 await page.getByRole('button',{name:/▶ Start: Paper 2/}).click();
 {const sim=page.locator('dialog.exam-session-dialog[open]');await sim.locator('.exam-question').waitFor();
  assert.equal(await sim.locator('.exam-chip').count(),24,'A-level Maths Paper 2: 24 questions');
  assert.match(await sim.locator('.exam-timer').textContent(),/⏱ 1(20:00|19:5\d)/);
  await sim.locator('.exam-chip').nth(23).click();assert.match(await sim.locator('.exam-question legend').first().textContent(),/g = 9\.8/);
  await shot('21-gb-alevel-math');
  await page.locator('dialog.exam-session-dialog[open] .education-theory-head button').click();}
 // 6m. England A-level Physics Paper 3: practical skills Section A + Astrophysics option Section B = 26 questions, 80 marks in 2 hours.
 await page.evaluate(()=>window.__examTest.open('alevel','physics','13','GB-ENG','England','en'));
 await page.locator('.exam-hub-card[data-view="simulation"]').click();
 assert.equal(await page.getByRole('button',{name:/▶ Start: Paper/}).count(),3,'A-level Physics: three papers');
 await page.getByRole('button',{name:/▶ Start: Paper 3/}).click();
 {const sim=page.locator('dialog.exam-session-dialog[open]');await sim.locator('.exam-question').waitFor();
  assert.equal(await sim.locator('.exam-chip').count(),26,'A-level Physics Paper 3: 26 questions');
  assert.match(await sim.locator('.exam-timer').textContent(),/⏱ 1(20:00|19:5\d)/);
  await sim.locator('.exam-chip').nth(25).click();assert.match(await sim.locator('.exam-question legend').first().textContent(),/star|CCD|Hertzsprung|exoplanet|universe/);
  await shot('22-gb-alevel-physics');
  await page.locator('dialog.exam-session-dialog[open] .education-theory-head button').click();}
 // 6n. England A-level Biology Paper 3: structured practical questions + critical analysis + 25-mark essay = 22 questions, 78 marks.
 await page.evaluate(()=>window.__examTest.open('alevel','biology','13','GB-ENG','England','en'));
 await page.locator('.exam-hub-card[data-view="simulation"]').click();
 assert.equal(await page.getByRole('button',{name:/▶ Start: Paper/}).count(),3,'A-level Biology: three papers');
 await page.getByRole('button',{name:/▶ Start: Paper 3/}).click();
 {const sim=page.locator('dialog.exam-session-dialog[open]');await sim.locator('.exam-question').waitFor();
  assert.equal(await sim.locator('.exam-chip').count(),22,'A-level Biology Paper 3: 22 questions');
  await sim.locator('.exam-chip').nth(20).click();assert.match(await sim.locator('.exam-question legend').first().textContent(),/PRACTICE DATA/);
  await sim.locator('.exam-chip').nth(21).click();assert.match(await sim.locator('.exam-question legend').first().textContent(),/Essay: The importance of/);
  await shot('23-gb-alevel-biology');
  await page.locator('dialog.exam-session-dialog[open] .education-theory-head button').click();}
 // 6o. England A-level Chemistry: three papers; Paper 3 = practical questions + 30 multiple-choice = 47 questions, 90 marks.
 await page.evaluate(()=>window.__examTest.open('alevel','chemistry','13','GB-ENG','England','en'));
 await page.locator('.exam-hub-card[data-view="simulation"]').click();
 assert.equal(await page.getByRole('button',{name:/▶ Start: Paper/}).count(),3,'A-level Chemistry: three papers');
 await page.getByRole('button',{name:/▶ Start: Paper 3/}).click();
 {const sim=page.locator('dialog.exam-session-dialog[open]');await sim.locator('.exam-question').waitFor();
  assert.equal(await sim.locator('.exam-chip').count(),47,'A-level Chemistry Paper 3: 47 questions');
  await shot('24-gb-alevel-chemistry');
  await page.locator('dialog.exam-session-dialog[open] .education-theory-head button').click();}
 // 6p. England A-level English Literature Paper 1: three 25-mark essays; Othello extracts are verbatim public-domain text.
 await page.evaluate(()=>window.__examTest.open('alevel','english','13','GB-ENG','England','en'));
 await page.locator('.exam-hub-card[data-view="simulation"]').click();
 await page.getByRole('button',{name:/▶ Start: Paper 1/}).click();
 {const sim=page.locator('dialog.exam-session-dialog[open]');await sim.locator('.exam-question').waitFor();
  assert.equal(await sim.locator('.exam-chip').count(),3,'A-level English Literature Paper 1: 3 essays');
  assert.equal(await sim.locator('.exam-passage-kind').first().textContent(),'Excerpt from the work');
  await sim.locator('.exam-passage-open').first().click();{const ps=page.locator('dialog.exam-sheet[open]');await ps.waitFor();
   assert.match(await ps.textContent(),/Othello/);await shot('25-gb-alevel-english');await ps.getByRole('button',{name:/Close|Închide/}).click();}
  await page.locator('dialog.exam-session-dialog[open] .education-theory-head button').click();}
 // 6q. England A-level History Component 2: authentic sources (Wilson, Article 231, Keynes) + two essays = 3 questions.
 await page.evaluate(()=>window.__examTest.open('alevel','history','13','GB-ENG','England','en'));
 await page.locator('.exam-hub-card[data-view="simulation"]').click();
 await page.getByRole('button',{name:/▶ Start: Component 2/}).click();
 {const sim=page.locator('dialog.exam-session-dialog[open]');await sim.locator('.exam-question').waitFor();
  assert.equal(await sim.locator('.exam-chip').count(),3,'A-level History Component 2: 3 questions');
  assert.equal(await sim.locator('.exam-passage-kind').first().textContent(),'Authentic source');
  await shot('26-gb-alevel-history');
  await page.locator('dialog.exam-session-dialog[open] .education-theory-head button').click();}
 // 6r. England A-level Computer Science Paper 2: 34 questions, 100 marks.
 await page.evaluate(()=>window.__examTest.open('alevel','computing','13','GB-ENG','England','en'));
 await page.locator('.exam-hub-card[data-view="simulation"]').click();
 await page.getByRole('button',{name:/▶ Start: Paper 2/}).click();
 {const sim=page.locator('dialog.exam-session-dialog[open]');await sim.locator('.exam-question').waitFor();
  assert.equal(await sim.locator('.exam-chip').count(),34,'A-level Computer Science Paper 2: 34 questions');
  await shot('27-gb-alevel-computing');
  await page.locator('dialog.exam-session-dialog[open] .education-theory-head button').click();}
 // 6s. England A-level Geography Paper 1: 3 sections = 13 questions, 120 marks.
 await page.evaluate(()=>window.__examTest.open('alevel','geography','13','GB-ENG','England','en'));
 await page.locator('.exam-hub-card[data-view="simulation"]').click();
 await page.getByRole('button',{name:/▶ Start: Paper 1/}).click();
 {const sim=page.locator('dialog.exam-session-dialog[open]');await sim.locator('.exam-question').waitFor();
  assert.equal(await sim.locator('.exam-chip').count(),13,'A-level Geography Paper 1: 13 questions');
  await shot('28-gb-alevel-geography');
  await page.locator('dialog.exam-session-dialog[open] .education-theory-head button').click();}
 // 6t. England A-level French Paper 1: two original reading texts + grammar + two translations = 36 questions, 70 marks.
 await page.evaluate(()=>window.__examTest.open('alevel','foreign','13','GB-ENG','England','en'));
 await page.locator('.exam-hub-card[data-view="simulation"]').click();
 await page.getByRole('button',{name:/▶ Start: Paper 1/}).click();
 {const sim=page.locator('dialog.exam-session-dialog[open]');await sim.locator('.exam-question').waitFor();
  assert.equal(await sim.locator('.exam-chip').count(),36,'A-level French Paper 1: 36 questions');
  assert.equal(await sim.locator('.exam-passage-kind').first().textContent(),'Practice text');
  await sim.locator('.exam-passage-open').first().click();{const ps=page.locator('dialog.exam-sheet[open]');await ps.waitFor();
   assert.match(await ps.textContent(),/Lecture · (Le bénévolat chez les jeunes|Une semaine sans smartphone)/);await shot('29-gb-alevel-french');await ps.getByRole('button',{name:/Close|Închide/}).click();}
  await page.locator('dialog.exam-session-dialog[open] .education-theory-head button').click();}
 // 6u. England GCSE French Paper 3 Reading (Higher): 25 questions, 50 marks, 60 minutes.
 await page.evaluate(()=>window.__examTest.open('gcse','foreign','11','GB-ENG','England','en'));
 await page.locator('.exam-hub-card[data-view="simulation"]').click();
 await page.getByRole('button',{name:/▶ Start: Paper 3/}).click();
 {const sim=page.locator('dialog.exam-session-dialog[open]');await sim.locator('.exam-question').waitFor();
  assert.equal(await sim.locator('.exam-chip').count(),25,'GCSE French Reading: 25 questions');
  assert.match(await sim.locator('.exam-timer').textContent(),/⏱ (60:00|59:5\d)/);
  await shot('30-gb-gcse-french');
  await page.locator('dialog.exam-session-dialog[open] .education-theory-head button').click();}
 // 6v. England GCSE Art: no written exam — a labelled practice check (20 knowledge + 3 planning tasks).
 await page.evaluate(()=>window.__examTest.open('gcse','art','11','GB-ENG','England','en'));
 await page.locator('.exam-hub-card[data-view="simulation"]').click();
 await page.getByRole('button',{name:/▶ Start: Practice check/}).click();
 {const sim=page.locator('dialog.exam-session-dialog[open]');await sim.locator('.exam-question').waitFor();
  assert.equal(await sim.locator('.exam-chip').count(),23,'GCSE Art practice check: 23 questions');
  await shot('31-gb-gcse-art');
  await page.locator('dialog.exam-session-dialog[open] .education-theory-head button').click();}
 await page.evaluate(()=>window.__examTest.open('en8','romanian','8'));await page.locator('.exam-hub-card[data-view="simulation"]').click();
 // 7. Hardware back: from a card view back to the plan, then out of the workspace.
 await page.locator('.exam-hub-back').click();await page.locator('.exam-hub-card[data-view="review"]').click();await page.locator('.exam-hub-back').waitFor();
 await page.evaluate(()=>window.pocketAndroidBack());await page.locator('.exam-hub-card').first().waitFor();
 assert.deepEqual(errors,[],'No browser runtime errors');
 console.log('PASS exam hub on mobile Chromium: 6-card plan, diagnostic priorities, micro-lesson, instant feedback, 18-item timed mock with barem grade, AI barem check, spaced repetition, Romanian bottom sheet and tap-to-match, Bacalaureat 7-part mock with monospace pseudocode, Moldova EN9 mock with points→grade conversion, Moldova BAC English mock on a shared text, England KS2 per-paper mocks with scaled scores and three reading texts, GCSE English Paper 2 with paired sources, A-level Physics Paper 3 with the Astrophysics option, A-level Biology Paper 3 with data analysis and essay, GCSE History with verbatim sources, GCSE Geography Paper 3 with a practice booklet, GCSE Computer Science with Python code, A-level Maths with three papers, practice-text tags, authentic-source labels and official test links');
}finally{await browser?.close();await new Promise(r=>server.close(r))}
