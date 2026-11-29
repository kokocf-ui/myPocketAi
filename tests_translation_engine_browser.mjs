// Translation engine in a real mobile Chromium against the production dry-run
// bundle: a phone-locale change switches the whole app (European core applies
// instantly, deep keys fill through the AI pathway), opened lesson content in
// #moduleContent auto-translates, and exam-practice boxes keep the original
// examination language. Run against the bundle with POCKET_BUNDLE and a
// Chromium on PATH (CI) or CHROMIUM_PATH.
import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {pathToFileURL} from 'node:url';
import path from 'node:path';
import {chromium} from 'playwright-core';
const {default:frontend}=await import(process.env.POCKET_BUNDLE?pathToFileURL(path.resolve(process.env.POCKET_BUNDLE)).href:'./index.js');
let html=await(await frontend.fetch(new Request('https://pocket.example/'))).text();
assert.ok(html.includes('function pocketEngineBoot'), 'engine must be embedded in the served bundle');
const hook=String.raw`
window.__engineTest={
 reset(){Object.keys(localStorage).forEach(k=>{try{localStorage.removeItem(k)}catch{}});state.language='en'},
 setPhoneLocale(loc){Object.defineProperty(navigator,'language',{value:loc,configurable:true});Object.defineProperty(navigator,'languages',{value:[loc],configurable:true})},
 lang(){return state.language},
 hasDict(l){return !!UI_TEXT[l]},
 homeTitle(){return document.getElementById('home-title').textContent},
 docLang(){return document.documentElement.lang},
 lessonBox:null,
 injectLesson(text){const host=document.getElementById('moduleContent');host.replaceChildren();const box=document.createElement('section');const h=document.createElement('h3');h.textContent=text;const p=document.createElement('p');p.textContent='Modelul complet lucrat arată pașii.';box.append(h,p);host.append(box);this.lessonBox=box;return box},
 // Re-inject only when the box was wiped (late country re-render); calling
 // openModule on every poll tick would wipe the box faster than the engine's
 // 320ms scan debounce can run.
 ensureLesson(text){if(!this.lessonBox||!this.lessonBox.isConnected){this.openLearning();this.injectLesson(text)}},
 examBox:null,
 injectExamBox(text){const host=document.getElementById('moduleContent');const box=document.createElement('section');box.className='exam-written-practice';box.textContent=text;host.append(box);this.examBox=box;return box},
 ensureExam(text){if(!this.examBox||!this.examBox.isConnected){this.openLearning();this.injectExamBox(text)}},
 injectBodyDialog(text){const box=document.createElement('div');box.className='fake-country-dialog';box.setAttribute('role','dialog');box.textContent=text;document.body.append(box);return box},
 bodyDialogText(){const b=document.querySelector('.fake-country-dialog');return b?b.textContent:''},
 injectChatBubble(text){const host=document.getElementById('messages');if(!host)return null;const b=document.createElement('div');b.className='bubble assistant';const span=document.createElement('span');span.className='bubble-text';span.textContent=text;b.append(span);host.append(b);return b},
 lessonText(){return (document.getElementById('moduleContent')||{innerText:''}).innerText},
 examText(){const b=document.querySelector('.exam-written-practice');return b?b.textContent:''},
 sync(){return pocketEngineSyncPhoneLocale()},
 // The real user path: open the learning module (renders the education gate
 // and shows the view), so injected content lives in a visible container.
 openLearning(){try{openModule('learning')}catch{}},
 aiCount(){return aiRequestsRef()},
 deepReady(){const d=UI_TEXT.sv;return !!(d&&typeof d.send==='string'&&d.send.length>3)},
 manual(){try{localStorage.setItem('mypocketai.language.source','manual')}catch{}}
};
`;
html=html.replace('function examOpen(stage){',hook+'\nfunction examOpen(stage){');
const server=createServer(async(req,res)=>{
 if(req.url.startsWith('/education/')){
  try{const file=path.resolve('public','.'+req.url);assert.ok(file.startsWith(path.resolve('public')+path.sep));res.setHeader('Content-Type','application/json');res.end(await readFile(file))}catch{res.writeHead(404);res.end()}
 }else{res.setHeader('Content-Type','text/html; charset=utf-8');res.end(html)}
});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
const url='http://127.0.0.1:'+server.address().port+'/';
const executable=process.env.CHROMIUM_PATH||['google-chrome','google-chrome-stable','chromium','chromium-browser'].map(c=>{try{return require('node:child_process').execSync('which '+c,{encoding:'utf8'}).trim()}catch{return ''}}).find(Boolean);
assert.ok(executable,'Chromium/Chrome is required: cannot replace an actual browser test with mocks');
const browser=await chromium.launch({executablePath:executable,args:['--no-sandbox'],headless:true,env:{...process.env,LD_LIBRARY_PATH:process.env.LD_LIBRARY_PATH||''}});
const context=await browser.newContext({viewport:{width:390,height:844},serviceWorkers:'block'});
// Deterministic AI interception: every education_translate request is answered
// with a marker-prefixed translation of the same JSON shape.
let aiRequests=0;
const aiRequestsRef=()=>aiRequests;
context.route('**/*',async route=>{
 const request=route.request();
 const body=request.postData()||'';
 if(body.includes('"education_translate"')){
  aiRequests++;
  try{
   const parsed=JSON.parse(body);
   const at=parsed.message.indexOf('Input JSON: ');
   const input=JSON.parse(parsed.message.slice(at+12));
   const walk=v=>{
    if(typeof v==='string')return v.trim().length>1?('SVPLUS'+v):v;
    if(Array.isArray(v))return v.map(walk);
    if(v&&typeof v==='object'){const o={};for(const [k2,v2] of Object.entries(v))o[k2]=walk(v2);return o}
    return v;
   };
   const out={};for(const [k,v] of Object.entries(input))out[k]=walk(v);
   return route.fulfill({contentType:'application/json',body:JSON.stringify({status:'success',reply:JSON.stringify(out)})});
  }catch{}
 }
 return route.continue();
});
const page=await context.newPage();
const pageErrors=[];
page.on('pageerror',e=>pageErrors.push(String(e)));
await page.goto(url,{waitUntil:'domcontentloaded'});
await page.waitForTimeout(400);
// 1. Phone-locale follow: sv-SE switches the app instantly (European core) and
//    deep UI keys fill through the AI pathway.
await page.evaluate(()=>window.__engineTest.reset());
await page.evaluate(()=>window.__engineTest.setPhoneLocale('sv-SE'));
const synced=await page.evaluate(()=>window.__engineTest.sync());
assert.ok(synced,'phone-locale follow triggers for an engine language');
assert.equal(await page.evaluate(()=>window.__engineTest.lang()),'sv','language switched immediately');
assert.equal(await page.evaluate(()=>window.__engineTest.docLang()),'sv','document lang follows');
await page.waitForFunction(()=>window.__engineTest.homeTitle().includes('hjälpa'),null,{timeout:60000});
assert.ok(await page.evaluate(()=>window.__engineTest.deepReady()),'deep UI keys already present in the merged dictionary');
// The whole-app observer pre-translates the open screens in the background;
// wait until the first-run cascade drains so each step below is deterministic.
const drain=async()=>{
 let last=aiRequestsRef();
 for(let i=0;i<90;i++){
  await page.waitForTimeout(500);
  const now=aiRequestsRef();
  if(now===last)return now;
  last=now;
 }
 return last;
};
const baselineAi=await drain();
// 2. Opened lesson topic: Romanian text in the education view auto-translates.
// A late country-detection re-render can wipe the injected box, so the poll
// re-injects it (same content) until the engine's translation lands.
await page.evaluate(()=>window.__engineTest.openLearning());
await page.waitForFunction(()=>{const c=document.getElementById('moduleContent');return c&&c.getClientRects().length>0},null,{timeout:15000});
await page.evaluate(()=>window.__engineTest.injectLesson('Scrie rezolvarea pe pași.'));
try{
 await page.waitForFunction(()=>{window.__engineTest.ensureLesson('Scrie rezolvarea pe pași.');return window.__engineTest.lessonText().includes('SVPLUS')},null,{timeout:60000});
}catch(e){
 console.log('DIAG lesson: lang='+await page.evaluate(()=>window.__engineTest.lang())
  +' ai='+aiRequestsRef()
  +' boxConnected='+await page.evaluate(()=>!!(window.__engineTest.lessonBox&&window.__engineTest.lessonBox.isConnected))
  +' moduleChildren='+await page.evaluate(()=>document.getElementById('moduleContent').childElementCount)
  +' lessonText='+JSON.stringify(await page.evaluate(()=>window.__engineTest.lessonText())));
 throw e;
}
await drain();
assert.ok(aiRequests>baselineAi,'lesson content translated through the engine');
// 3. Exam-practice content is translated like every other screen (user
// directive: everything shows in the selected app language).
await page.evaluate(()=>window.__engineTest.injectExamBox('Originaltest på svenska för examen.'));
await page.waitForFunction(()=>{window.__engineTest.ensureExam('Originaltest på svenska för examen.');return window.__engineTest.examText().includes('SVPLUS')},null,{timeout:60000});
const afterExam=await drain();
// 4. The conversation transcript is never touched (user's own words and the
// assistant's replies stay exactly as written).
const chatRequestsBefore=await drain();
await page.evaluate(()=>window.__engineTest.injectChatBubble('Răspunsul asistentului în română rămâne neschimbat.'));
await page.waitForTimeout(2500);
assert.equal(await page.evaluate(()=>document.querySelector('.bubble-text').textContent),'Răspunsul asistentului în română rămâne neschimbat.','chat bubbles are never translated (selector-guarded, unit-tested)');
// 5. Whole-app coverage: a dialog rendered outside the education module is
// translated too (country-picker hints, notices, buttons).
await page.evaluate(()=>window.__engineTest.injectBodyDialog('The phone location suggests a country only when available.'));
await page.waitForFunction(()=>window.__engineTest.bodyDialogText().includes('SVPLUS'),null,{timeout:45000});
await drain();
// 6. A manual language choice blocks further phone-locale follow.
await page.evaluate(()=>{window.__engineTest.manual();window.__engineTest.setPhoneLocale('pl-PL')});
assert.equal(await page.evaluate(()=>window.__engineTest.sync()),false,'manual choice blocks locale follow');
assert.equal(await page.evaluate(()=>window.__engineTest.lang()),'sv');
assert.deepEqual(pageErrors,[],'no page errors during engine flows');
await browser.close();
server.close();
console.log('PASS translation engine browser: phone locale switches the whole app, every screen auto-translates (lessons, exam practice, dialogs), chat transcript untouched, manual override respected');
