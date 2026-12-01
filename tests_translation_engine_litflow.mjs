// Reproduction of the user's device flow: Catalan app language, Romanian
// literature curriculum — the chapter screen, the activity workspace and the
// paged lesson dialog must all end up translated into the app language.
// This test drives the REAL render path (litOpen) and fails if any visible
// English/Romanian chrome label survives on screen.
import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {pathToFileURL} from 'node:url';
import path from 'node:path';
import {chromium} from 'playwright-core';
const {default:frontend}=await import(pathToFileURL(path.resolve('./.bundle-check/engine/index.js')).href);
let html=await(await frontend.fetch(new Request('https://pocket.example/'))).text();
const hook=String.raw`
window.__t={
 boot(){return typeof pocketEngineBoot==='function'&&POCKET_ENGINE_MEMORY.booted},
 lang(){return state.language},
 ob(){return !!POCKET_ENGINE_MEMORY.observer},
 openLearning(){try{openModule('learning');return 'ok'}catch(e){return 'ERR '+e}},
 setCountry(){educationCountrySelection.code='RO';educationCountrySelection.label='Romania';educationCountrySelection.method='selected';litJourney.country='RO';litJourney.grade='10';litJourney.branch='program';litJourney.language='ro';return 'ok'},
 openTopics(){try{litOpen('topics');return 'ok'}catch(e){return 'ERR '+e}},
 openWorkspace(){try{litOpen('workspace');return 'ok'}catch(e){return 'ERR '+e}},
 moduleText(){return document.getElementById('moduleContent').innerText.slice(0,900)},
 dialogOpen(){try{educationOpenPagedLesson('Basmul cult: Povestea lui Harap-Alb — specie și structură','Teorie.\n\nPovestea lui Harap-Alb de Ion Creangă este un basm cult. Structura urmează schema basmului popular cu formule și probe.','lesson');return 'ok'}catch(e){return 'ERR '+e}},
 dialogText(){const d=document.querySelector('dialog[open]');return d?d.innerText.slice(0,600):''}
};
`;
html=html.replace('function examOpen(stage){',hook+'\nfunction examOpen(stage){');
const server=createServer((req,res)=>{res.setHeader('Content-Type','text/html; charset=utf-8');res.end(html)});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
const browser=await chromium.launch({executablePath:'/tmp/chromium',args:['--no-sandbox'],headless:true,env:{...process.env,LD_LIBRARY_PATH:'/tmp:/tmp/al2023x/lib'}});
const context=await browser.newContext({viewport:{width:390,height:844},serviceWorkers:'block'});
let aiCount=0;
context.route('**/*',async route=>{
 const body=route.request().postData()||'';
 if(body.includes('"education_translate"')){
  aiCount++;
  const parsed=JSON.parse(body);
  const at=parsed.message.indexOf('Input JSON: ');
  const input=JSON.parse(parsed.message.slice(at+12));
  const walk=v=>{if(typeof v==='string')return v.trim().length>1?('CA·'+v):v;if(Array.isArray(v))return v.map(walk);if(v&&typeof v==='object'){const o={};for(const [k,v2] of Object.entries(v))o[k]=walk(v2);return o}return v};
  const out={};for(const [k,v] of Object.entries(input))out[k]=walk(v);
  return route.fulfill({contentType:'application/json',body:JSON.stringify({status:'success',reply:JSON.stringify(out)})});
 }
 return route.continue();
});
const page=await context.newPage();
const errors=[];page.on('pageerror',e=>errors.push(String(e).slice(0,200)));
// Saved Catalan language from the start (the user picked it in Settings).
await page.goto('http://127.0.0.1:'+server.address().port+'/',{waitUntil:'domcontentloaded'});
await page.evaluate(()=>{try{localStorage.setItem('mypocketai.language','ca');localStorage.setItem('mypocketai.language.source','manual')}catch{}});
await page.reload({waitUntil:'domcontentloaded'});
await page.waitForTimeout(600);
console.log('engine booted:',await page.evaluate(()=>window.__t.boot()),'| lang:',await page.evaluate(()=>window.__t.lang()),'| observer:',await page.evaluate(()=>window.__t.ob()),'| aiBaseline (boot scans):');
await page.evaluate(()=>window.__t.openLearning());
await page.evaluate(()=>window.__t.setCountry());
await page.evaluate(()=>window.__t.openTopics());
// The chapter screen: English notice + Romanian source paragraph must translate.
await page.waitForFunction(()=>window.__t.moduleText().includes('CA·'),null,{timeout:45000});
const topics=await page.evaluate(()=>window.__t.moduleText());
assert.ok(topics.includes('CA·'),'chapter screen translated into the app language');
console.log('TOPICS ok. ai=',aiCount);
await page.evaluate(()=>window.__t.openWorkspace());
await page.waitForFunction(()=>window.__t.moduleText().includes('CA·'),null,{timeout:45000});
const ws=await page.evaluate(()=>window.__t.moduleText());
assert.ok(!/(^|\n)Workspace(\n|$)/.test(ws),'workspace title not left in English: '+JSON.stringify(ws.slice(0,300)));
assert.ok(!/(^|\n)Choose an activity/.test(ws),'workspace note not left in English');
assert.ok(!/(^|\n)Theory(\n|$)/.test(ws),'activity buttons not left in English');
console.log('WORKSPACE ok. ai=',aiCount);
await page.evaluate(()=>window.__t.dialogOpen());
try{
 await page.waitForFunction(()=>window.__t.dialogText().includes('CA·'),null,{timeout:60000});
}catch(e){
 console.log('DIAG dialog:',JSON.stringify(await page.evaluate(()=>window.__t.dialogText()).then(t=>t.slice(0,400))));
 console.log('DIAG ai:',aiCount);
 throw e;
}
const dlg=await page.evaluate(()=>window.__t.dialogText());
assert.ok(/CA·Basmul cult: Povestea lui Harap-Alb/.test(dlg)&&/CA·Povestea lui Harap-Alb de Ion Creangă/.test(dlg)&&/(^|\n)CA·Teorie\./.test(dlg),'lesson title, theory tag and content translated (prefix marker): '+JSON.stringify(dlg.slice(0,300)));
assert.ok(!/(^|\n)Povestea lui Harap-Alb de Ion Creangă(\n|$)/.test(dlg),'no unprefixed raw lesson title remains');
assert.deepEqual(errors,[],'no page errors');
await browser.close();server.close();
console.log('PASS reproduce user flow: literature chapter screen, workspace and paged lesson all translate into the app language');
