// Real-browser test of the UI translation pipeline and privacy boundary.
import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {pathToFileURL} from 'node:url';
import path from 'node:path';
import {chromium} from 'playwright-core';
const {default:frontend}=await import(process.env.POCKET_BUNDLE?pathToFileURL(path.resolve(process.env.POCKET_BUNDLE)).href:'./index.js');
let html=await(await frontend.fetch(new Request('https://pocket.example/'))).text();
assert.match(html,/<body[^>]*>/i,'the app document has a body for a pre-boot visible label');
html=html.replace(/<body([^>]*)>/i,'<body$1><div id="test-boot-label" style="position:fixed;top:1px;left:1px;z-index:99999">Place details</div>');
const hook=String.raw`
window.__translationTest={
 init(){state.language='ca';applyUiLanguage();
  const panel=document.createElement('div');panel.id='test-ui-translation';panel.style.cssText='position:fixed;top:20px;left:10px;z-index:99999;display:block';
  const label=document.createElement('span');label.id='test-ui-label';label.textContent='Place details';panel.append(label);
  const field=document.createElement('input');field.id='test-ui-field';field.placeholder='Place details';field.value='Private address 12 Oxford Street';panel.append(field);document.body.append(panel);
  const privateNode=document.createElement('div');privateNode.textContent='Private address 12 Oxford Street';document.getElementById('messages').append(privateNode);
  pocketEngineSchedule();
 },quickChoices(){state.language='ca';state.currentModule='travel';applyUiLanguage();showView('module');renderModuleLandingChoices()},
 language(){return state.language},status(){return document.getElementById('pocketEngineStatus').textContent}
};
`;
assert.ok(html.includes('function examOpen(stage){'));html=html.replace('function examOpen(stage){',hook+'\nfunction examOpen(stage){');
const server=createServer(async(req,res)=>{
 if(req.url.startsWith('/education/')){
  try{const file=path.resolve('public','.'+new URL(req.url,'http://example.test').pathname);assert.ok(file.startsWith(path.resolve('public')+path.sep));res.setHeader('Content-Type','application/json');res.end(await readFile(file))}catch{res.writeHead(404);res.end()}
 }else{res.setHeader('Content-Type','text/html; charset=utf-8');res.end(html)}
});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
const browser=await chromium.launch({...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{}),args:['--no-sandbox'],headless:true});
try{
 const context=await browser.newContext({viewport:{width:390,height:844},serviceWorkers:'block'});
 await context.addInitScript(()=>localStorage.setItem('mypocketai.language','ca'));
 const payloads=[];
 await context.route('**/api/chat',async route=>{
  const body=JSON.parse(route.request().postData()||'{}');
  if(body.education_translate){
   const input=JSON.parse(body.message.split('Input JSON: ')[1]);payloads.push(input);
   const out={};for(const [k,v] of Object.entries(input))out[k]=typeof v==='string'?('Traduït '+v):v;
   return route.fulfill({contentType:'application/json',body:JSON.stringify({status:'success',reply:JSON.stringify(out)})});
  }
  return route.fulfill({contentType:'application/json',body:JSON.stringify({status:'unavailable'})});
 });
 const page=await context.newPage();const errors=[];page.on('pageerror',e=>errors.push(String(e)));
 await page.goto('http://127.0.0.1:'+server.address().port+'/',{waitUntil:'domcontentloaded'});
 try{await page.waitForFunction(()=>window.__translationTest,null,{timeout:10000})}
 catch(e){console.error('Startup diagnostics:',JSON.stringify({errors,readyState:await page.evaluate(()=>document.readyState),hook:await page.evaluate(()=>typeof window.__translationTest),engine:await page.evaluate(()=>typeof pocketEngineBoot)}));throw e}
 await page.waitForFunction(()=>window.__translationTest.language()==='ca',null,{timeout:10000});
 await page.waitForFunction(()=>document.getElementById('test-boot-label')?.textContent==='Traduït Place details',null,{timeout:45000});
 assert.ok(payloads.some(p=>Object.values(p).includes('Place details')),'the first selected-language screen was translated during startup');
 await page.evaluate(()=>window.__translationTest.init());
 await page.waitForFunction(()=>document.getElementById('test-ui-label')?.textContent==='Traduït Place details'&&document.getElementById('test-ui-field')?.getAttribute('placeholder')==='Traduït Place details',null,{timeout:45000});
 await page.evaluate(()=>window.__translationTest.quickChoices());
 try{await page.waitForFunction(()=>[...document.querySelectorAll('.module-landing-choice small')].some(node=>node.textContent==='Traduït Caută hoteluri și hosteluri'),null,{timeout:45000})}
 catch(error){console.error('Quick-choice diagnostics:',JSON.stringify({notes:await page.locator('.module-landing-choice small').allTextContents(),payloads:payloads.slice(-5),errors}));throw error}
 assert.equal(await page.inputValue('#test-ui-field'),'Private address 12 Oxford Street');
 assert.equal(await page.evaluate(()=>window.__translationTest.status()),'Motor de traducció actiu');
 assert.ok(payloads.some(p=>Object.values(p).includes('Place details')));
 assert.ok(!JSON.stringify(payloads).includes('Private address 12 Oxford Street'));
 assert.deepEqual(errors,[]);
 console.log('PASS browser: boot-time selected-language translation, dynamic quick-choice descriptions, generated catalogue and private chat isolation');
}finally{await browser.close();server.close()}
