import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {pathToFileURL} from 'node:url';
import path from 'node:path';
import {chromium} from 'playwright-core';
const {default:app}=await import(process.env.POCKET_BUNDLE?pathToFileURL(path.resolve(process.env.POCKET_BUNDLE)).href:'./index.js');
let html=await(await app.fetch(new Request('https://test.example/'))).text();
const hook=String.raw`
window.__vehicleExportTest={
 openDocs(){openModule('tools');renderMyDocuments()},
 start(){
  state.language='ro';pocketRevealMainApp();showView('assistant');
  state.messages=[{role:'user',text:'Caută BMW seria 5, fabricație 2012 și 2015, de vânzare în UK și prezintă-mi o listă pregătită pentru descărcare'}];
  addBubble('| An | Model | Preț | Anunț |\n| 2012 | BMW 5 Series | GBP 4000 | https://classified.example/one |','assistant');
 }
};`;
html=html.replace('function extraFunGames(){',hook+'\nfunction extraFunGames(){');
const server=createServer((req,res)=>{res.setHeader('Content-Type','text/html;charset=utf-8');res.end(html)});
await new Promise(ok=>server.listen(0,'127.0.0.1',ok));
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH,headless:true,args:['--no-sandbox']});
try{
 const page=await browser.newPage({viewport:{width:393,height:817},isMobile:true,hasTouch:true});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.route('**/*',route=>route.request().url().startsWith('http://127.0.0.1:')?route.continue():route.abort());
 await page.goto('http://127.0.0.1:'+server.address().port+'/?nativeLaunch=1');
 await page.evaluate(()=>{
  window.__exported=[];window.__library=[];
  window.PocketAndroidPrint={postMessage(raw){const msg=JSON.parse(raw);window.__library.push(msg);setTimeout(()=>window.pocketEduPrintResult?.('saved'),0)}};
  window.PocketAndroidDocuments={postMessage(cmd){if(cmd==='list')setTimeout(()=>window.pocketEducationDocuments?.([{name:'Raspuns_Eva.pdf',date:Date.now(),bytes:1200}]),0)}};
  window.PocketAndroidAttachmentExport={postMessage(raw){
   const msg=JSON.parse(raw);window.__exported.push(msg);
   setTimeout(()=>window.dispatchEvent(new CustomEvent('pocket-attachment-export',{detail:{id:msg.id,status:'saved'}})),0);
  }};
  window.__vehicleExportTest.start();
 });
 const row=page.locator('.assistant-file-export').last();
 assert.equal(await row.locator('button').count(),3);
 await row.getByText('⬇ Descarcă .txt').tap();await page.waitForFunction(()=>window.__exported.length===1);
 await row.getByText('⬇ Descarcă .pdf').tap();await page.waitForFunction(()=>window.__exported.length===2&&window.__library.length===1);
 await page.waitForFunction(()=>window.pocketEduPrintResult===null);
 const files=await page.evaluate(()=>window.__exported);
 assert.equal(files[0].mime,'text/plain;charset=utf-8');assert.equal(files[1].mime,'application/pdf');
 assert.ok(Buffer.from(files[0].base64,'base64').toString('utf8').includes('https://classified.example/one'));
 const pdf=Buffer.from(files[1].base64,'base64').toString('latin1');
 assert.ok(pdf.startsWith('%PDF-1.4'));assert.match(pdf,/\/Type \/Page \/Parent 2 0 R[^\n]*\/F1 5 0 R[^\n]*\/Contents 3 0 R >>/);
 assert.ok(pdf.includes('https://classified.example/one'));
 await row.getByText('💾 Salvează în Documentele mele').tap();await page.waitForFunction(()=>window.__library.length===2);
 const saved=await page.evaluate(()=>window.__library[1]);assert.equal(saved.mode,'save');assert.deepEqual(saved.figures,[]);
 assert.ok(saved.text.includes('https://classified.example/one'));
 await page.evaluate(()=>window.__vehicleExportTest.openDocs());
 await page.locator('.my-documents-open').getByText('Raspuns_Eva.pdf').waitFor();
 assert.deepEqual(errors,[]);
 await page.close();console.log('PASS real mobile browser: exact vehicle request displays TXT/PDF and sends source-backed content to simulated Android export and My Documents bridges');
}finally{await browser.close();await new Promise(ok=>server.close(ok))}
