// Real mobile Chromium acceptance for source-backed Romanian Literature.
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
 progress(action){
  if(action==='save'){Object.assign(examJourney,{country:'RO',exam:'bac',subject:'romanian',track:'real',session:2027});examHubSave({...examHubEntry(),sessions:[{id:'profile-isolation-test',mode:'simulation',score:60}]})}
  if(action==='human')examJourney.track='umanist';
  if(action==='2026'){examJourney.track='real';examJourney.session=2026}
  return examHubEntry().sessions.length;
 },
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
  await page.evaluate(()=>window.__examTest.literature());
  await page.locator('.exam-ro-study-card').first().waitFor();
  assert.equal(await page.locator('.exam-ro-study-card').count(),3);
  assert.equal(await page.locator('.exam-ro-session-warning').count(),0);
  assert.match(await page.locator('.exam-ro-literature').innerText(),/5211/);
  const study=page.locator('.exam-ro-literature');
  assert.equal(await study.locator('a[href^="https://www.edu.ro/"]').count(),1);
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+1),'No horizontal overflow '+width);
  await page.locator('.exam-ro-study-card[data-study-id="moara"] .exam-ro-study-open').click();
  const reader=page.locator('#educationPagedLessonDialog[open]');await reader.waitFor();
  assert.match(await reader.innerText(),/Moara cu noroc/);
  assert.ok(await reader.locator('.education-paged-text').count());
  assert.ok(!((await reader.innerText()).includes('\\n')),'No escaped line breaks');
  await page.evaluate(()=>document.querySelector('#educationPagedLessonDialog').close());
  await page.locator('.exam-ro-study-card[data-study-id="moara"] .edu-workspace-open').click();
  const workspace=page.locator('dialog.edu-workspace-dialog[open]');await workspace.waitFor();
  await workspace.locator('.edu-workspace-literary-source summary').click();
  assert.match(await workspace.innerText(),/Ioan Slavici/);
  assert.equal(await workspace.locator('a[href="https://ro.wikisource.org/wiki/Moara_cu_noroc"]').count(),1);
  await workspace.locator('textarea[aria-label="Rezolvarea ta"]').fill('Bătrâna opune bogăția liniștii familiei.');
  await workspace.getByRole('button',{name:'Alte opțiuni',exact:true}).click();
  await workspace.getByRole('button',{name:'📖 Metodă și reper local',exact:true}).click();
  await reader.waitFor();assert.match(await reader.innerText(),/Metodă și reper local/);
  await page.evaluate(()=>{document.querySelector('#educationPagedLessonDialog').close();document.querySelector('dialog.edu-workspace-dialog').close()});
 }
 for(const width of [360,390,430]){
  await page.setViewportSize({width,height:844});
  for(const [profile,pattern] of [['real',/Tudor Arghezi/],['umanist',/personaj într-o dramă/]]){
   await page.evaluate(profile=>window.__examTest.literature('bac',profile,2027,null,'simulation'),profile);
   await page.getByRole('button',{name:'▶ Începe simularea',exact:true}).click();
   const session=page.locator('dialog.exam-session-dialog[open]');await session.locator('.exam-question').waitFor();
   assert.equal(await session.locator('.exam-chip').count(),8);
   for(let i=0;i<8;i++){
    await session.locator('.exam-chip').nth(i).click();
    assert.equal(await session.locator('.exam-barem').count(),0);
    if(i===6)assert.match(await session.locator('.exam-passage-kind').innerText(),/Fragment din operă/);
    if(i===7)assert.equal(await session.locator('.exam-passage-open').count(),0,'Essay does not show unseen text from I');
    assert.ok(await session.evaluate(n=>n.scrollWidth<=n.clientWidth+1),'BAC '+profile+' item '+i+' fits '+width);
   }
   assert.match(await session.locator('legend').innerText(),pattern);
   assert.match(await session.locator('.exam-session-progress').innerText(),/30 p/);
   await session.locator('.education-theory-head button').click();
  }
  await page.evaluate(()=>window.__examTest.literature('bac','umanist',2027,'literary'));
  const guides=page.locator('.exam-author-guides');await guides.waitFor();await guides.locator('summary').click();
  assert.equal(await guides.locator('.exam-author-guide').count(),17);
  for(const author of ['Mihai Eminescu','Marin Sorescu']){
   await guides.locator('.exam-author-guide').filter({has:page.locator('h4',{hasText:author})}).locator('button').click();
   const reader=page.locator('#educationPagedLessonDialog[open]');await reader.waitFor();
   assert.match(await reader.innerText(),/Comentariu original/);
   await page.evaluate(()=>document.querySelector('#educationPagedLessonDialog').close());
  }
 }
 assert.equal(await page.evaluate(()=>window.__examTest.progress('save')),1);
 assert.equal(await page.evaluate(()=>window.__examTest.progress('human')),0,'Real progress not shown as human');
 assert.equal(await page.evaluate(()=>window.__examTest.progress('2026')),0,'2027 progress not shown as 2026');
 await page.evaluate(()=>window.__examTest.literature('bac','real',2028,'text'));
 await page.locator('.exam-ro-session-warning').waitFor();
 assert.match(await page.locator('.exam-ro-session-warning').innerText(),/2028/);
 await page.evaluate(()=>window.__examTest.literature('bac','secție cu predare în limba maghiară',2027,null,'simulation'));
 await page.locator('.exam-ro-simulation-gap').waitFor();
 assert.equal(await page.locator('.exam-hub-start').count(),0,'No standard mock passed off as an unmapped minority variant');
 await page.evaluate(()=>window.__examTest.literature('bac','real',2026,'writing'));
 await page.locator('.exam-ro-coverage-gap').waitFor();
 assert.equal(await page.locator('.exam-ro-study-card').count(),0,'No random IX–XII lesson for an unmapped topic');
 await page.evaluate(()=>window.__examTest.literature('en8','',2027,'reading'));
 await page.locator('.exam-ro-study-card').first().waitFor();
 assert.equal(await page.locator('.exam-ro-study-card').count(),2);
 assert.equal(apiCalls.length,0,'Reading/local reference must never call AI');
 assert.deepEqual(errors,[],'No browser runtime errors');
 console.log('PASS RO Literature mobile: 360/390/430px, source links, real excerpts, paged reader, source-aware workspace/local reference, two BAC profiles and all eight tasks at each width, 17 author guides, isolated session/profile progress and unsupported-variant guards; no AI calls');
}finally{await browser?.close();await new Promise(r=>server.close(r))}
