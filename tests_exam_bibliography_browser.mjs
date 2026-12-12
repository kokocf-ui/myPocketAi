// Mobile acceptance for contextual exam and admission bibliographies.
// All external traffic is blocked; API responses are mocked, never live.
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
 bibliography(exam='bac',subject='romanian',id=null,session=2027){
  this.open(exam,subject,exam==='en8'?'8':exam==='university'?'Universitate':'12');
  const record=id?UNIVERSITY_ADMISSION_ENTRIES_DATA.find(r=>r.bibliographyId===id):null;
  Object.assign(examJourney,{session,track:'umanist',programme:record?.program||'',institution:record?.name||'',admissionRecord:record,domain:record?UNIVERSITY_PROGRAM_OPTIONS_DATA.find(p=>p.id===record.program)?.domain:null});examOpen('workspace');
 },
 institutionPicker(){this.open('university','romanian','Universitate');Object.assign(examJourney,{domain:'law',programme:'law',session:2027});examOpen('universityInstitutions')},
 italy(exam,subject,grade,track=''){this.open(exam,subject,grade,'IT','Italia','ro');Object.assign(examJourney,{track,session:2027});examOpen('workspace')},
 literature(exam='bac',track='real',session=2027,topic='text',view='review'){
  this.open(exam,'romanian',exam==='en8'?'8':'12');
  Object.assign(examJourney,{track,session,topic});examHubOpenView(view);
 },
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
 const page=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true,locale:'ro-RO'});
 await page.addInitScript(()=>{localStorage.setItem('mypocketai.language','ro');localStorage.setItem('mypocketai.language.source','manual')});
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

 for(const width of [360,390,430]){
  await page.setViewportSize({width,height:844});
  await page.evaluate(()=>window.__examTest.bibliography());
  await page.locator('.exam-bibliography-open').click();
  const dialog=page.locator('dialog.exam-bibliography-dialog[open]');await dialog.waitFor();
  assert.ok((await dialog.locator('.exam-bibliography-item').count())>=5);
  assert.equal(await dialog.locator('[data-resource-id="bac-real"]').count(),0,'Humanist context excludes real-profile syllabus');
  assert.equal(await dialog.locator('[data-resource-id="bac-human"]').count(),1);
  assert.equal(await dialog.locator('.exam-bibliography-year-warning').count(),0,'2027 applicability is verified');
  assert.equal(await dialog.locator('[data-resource-id="bac-order-2027"]').count(),1);
  for(const link of await dialog.locator('a').evaluateAll(links=>links.map(a=>({href:a.href,rel:a.rel,target:a.target})))){
   assert.ok(link.href.startsWith('https://'));assert.match(link.rel,/noopener/);assert.equal(link.target,'_blank');
  }
  assert.ok(await dialog.evaluate(d=>d.scrollWidth<=d.clientWidth+1),'No dialog horizontal overflow '+width);
  await dialog.getByRole('button',{name:'📄 Deschide lista în cititor / export',exact:true}).click();
  await page.locator('#educationPagedLessonDialog[open]').waitFor();
  await page.evaluate(()=>document.querySelector('#educationPagedLessonDialog').close());
  await dialog.getByRole('button',{name:'← Înapoi',exact:true}).click();
  await page.evaluate(()=>window.__examTest.bibliography('en8','math'));
  await page.locator('.exam-bibliography-open').click();await dialog.waitFor();
  assert.equal(await dialog.locator('[data-resource-id="en-programme-2027"]').count(),1);
  assert.equal(await dialog.locator('[data-resource-id="doom"]').count(),0,'No literature bibliography for Maths');
  await dialog.getByRole('button',{name:'← Înapoi',exact:true}).click();
 }
 // Actual faculty picker -> subjects -> bibliography, not a manually typed school match.
 await page.evaluate(()=>window.__examTest.institutionPicker());
 await page.getByRole('button',{name:/Universitatea din București — Facultatea de Drept — IF/}).click();
 await page.locator('.exam-bibliography-open').click();
 const dialog=page.locator('dialog.exam-bibliography-dialog[open]');await dialog.waitFor();
 assert.equal(await dialog.locator('[data-resource-id="law-econ"]').count(),1);
 assert.equal(await dialog.locator('[data-resource-id="law-logic"]').count(),1);
 assert.equal(await dialog.locator('[data-resource-id="iasi-biology"]').count(),0);
 assert.match(await dialog.locator('.exam-bibliography-year-warning').innerText(),/alt an/);
 await dialog.getByRole('button',{name:'← Înapoi',exact:true}).click();
 await page.evaluate(()=>window.__examTest.bibliography('university','art','uauim-arhitectura'));
 await page.locator('.exam-bibliography-open').click();await dialog.waitFor();
 assert.equal(await dialog.locator('[data-kind="prescribed"]').count(),0,'UAUIM suggestions are not compulsory books');
 assert.equal(await dialog.locator('[data-kind="recommended"] [data-resource-id="arch-books"]').count(),1);
 assert.match(await dialog.innerText(),/nu către cartea integrală/);
 await dialog.getByRole('button',{name:'← Înapoi',exact:true}).click();
 await page.evaluate(()=>window.__examTest.bibliography('university','romanian'));
 await page.locator('.exam-bibliography-open').click();await dialog.waitFor();
 assert.equal(await dialog.locator('.exam-bibliography-gap').count(),1);
 assert.equal(await dialog.locator('a').count(),0,'No invented bibliography for an unknown school');
 await page.evaluate(()=>window.__examTest.italy('esame-primo','italian','M3'));
 await page.locator('.exam-bibliography-open').click();await dialog.waitFor();
 await dialog.locator('[data-resource-id="it-pack-citation"]').waitFor();
 assert.equal(await dialog.locator('[data-resource-id="it-pack-citation"]').count(),1,'Italian first-cycle exam shows its linked curriculum source');
 assert.ok((await dialog.locator('.exam-bibliography-group').count())>0,'Italian M3 authored study units are shown');
 assert.ok((await dialog.innerText()).includes('Esame di Stato'));
 assert.ok((await dialog.locator('a').first().getAttribute('href')).includes('gazzettaufficiale.it'));
 await dialog.getByRole('button',{name:'📖 Deschide această lecție',exact:true}).first().click();
 await page.locator('#educationPagedLessonDialog[open]').waitFor();await page.evaluate(()=>document.querySelector('#educationPagedLessonDialog').close());
 await dialog.getByRole('button',{name:'← Înapoi',exact:true}).click();
 await page.evaluate(()=>window.__examTest.italy('maturita','math','S5',''));
 assert.equal(await page.locator('.exam-bibliography-open').count(),0,'No Italian Maturità pack until the track is selected');
 await page.evaluate(()=>window.__examTest.italy('maturita','math','S5','Liceo'));
 await page.locator('.exam-bibliography-open').click();await dialog.waitFor();
 assert.ok((await dialog.innerText()).includes('Filiera selectată: Liceo'));
 await dialog.getByRole('button',{name:'← Înapoi',exact:true}).click();
 assert.equal(apiCalls.length,0,'Bibliography reading/export does not call AI');
 assert.deepEqual(errors,[],'No runtime errors');
 console.log('PASS bibliography mobile 360/390/430px: selected school/programme, profile, year warnings, book-access labels, safe links, paged export and explicit gaps; zero AI calls');
}finally{await browser?.close();await new Promise(r=>server.close(r))}
