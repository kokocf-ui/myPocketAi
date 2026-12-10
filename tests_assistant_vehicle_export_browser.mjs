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
 parse(text){return {data:assistantListingData(text),exported:assistantListingText(text)}},
 start(){
  state.language='ro';pocketRevealMainApp();showView('assistant');
  state.messages=[{role:'user',text:'Caută BMW seria 5, 2012-2015 vîndute în UK și afișează-mi o listă pdf'}];
  addBubble('| An | Model | Preț | Kilometraj | Vânzător | Telefon | Email | Anunț |\n| --- | --- | --- | --- | --- | --- | --- | --- |\n| Nespecificat (an în anunț, fabricație neconfirmată 2012) | Used 2012 BMW 5 Series for sale | GBP 4000 | 120,000 mi | Example Motors | 01234567890 | Nespecificat | https://classified.example/one |\n| Nespecificat | Used 2014 BMW 5 Series for sale | GBP 5000 | Nespecificat | Dealer Two | Nespecificat | Nespecificat | https://classified.example/two |','assistant');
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
 await page.locator('.answer-reader-open').last().waitFor();
 assert.equal(await page.locator('.bubble .assistant-file-export').count(),0,'download is not in chat');
 assert.match(await page.locator('.bubble.assistant .bubble-text').last().innerText(),/2 rezultate/);
 await page.locator('.answer-reader-open').last().tap();
 assert.equal(await page.locator('.answer-reader .assistant-listing-card').count(),2);
 assert.equal(await page.locator('.answer-reader .assistant-listing-card').first().locator('h3').innerText(),'2012 BMW 5 Series');
 assert.match(await page.locator('.assistant-listing-card').first().innerText(),/120,000 mi/);
 assert.match(await page.locator('.assistant-listing-card').first().innerText(),/2012/);
 assert.doesNotMatch(await page.locator('.assistant-listing-card').first().innerText(),/Preț:/,'self-describing price remains compact');
 assert.match(await page.locator('.assistant-listing-card').first().innerText(),/Kilometraj:/,'mileage retains its field label');
 assert.doesNotMatch(await page.locator('.assistant-listing-card').first().innerText(),/Nespecificat|for sale|fabricație neconfirmată/);
 assert.equal(await page.locator('.assistant-listing-card').first().locator('a').getAttribute('href'),'https://classified.example/one');
 assert.ok(await page.locator('.answer-reader-body').evaluate(el=>el.scrollWidth<=el.clientWidth+1),'cards fit without horizontal scrolling');
 const row=page.locator('.answer-reader .assistant-file-export');
 assert.equal(await row.locator('button').count(),1);
 await row.getByText('⬇ Descarcă .pdf').tap();await page.waitForFunction(()=>window.__exported.length===1&&window.__library.length===1);
 await page.waitForFunction(()=>window.pocketEduPrintResult===null);
 const files=await page.evaluate(()=>window.__exported);
 assert.equal(files[0].mime,'application/pdf');
 const pdf=Buffer.from(files[0].base64,'base64').toString('latin1');
 assert.ok(pdf.startsWith('%PDF-1.4'));assert.match(pdf,/\/Type \/Page \/Parent 2 0 R[^\n]*\/F1 5 0 R[^\n]*\/Contents 3 0 R >>/);
 assert.ok(pdf.includes('https://classified.example/one'));assert.ok(pdf.includes('120,000 mi'));assert.ok(!pdf.includes('| --- |'));
 const saved=await page.evaluate(()=>window.__library[0]);assert.equal(saved.mode,'save');assert.deepEqual(saved.figures,[]);
 assert.ok(saved.text.includes('https://classified.example/one'));assert.doesNotMatch(saved.text,/fabricație neconfirmată/);assert.match(saved.text,/An în anunț: 2012/);
 await page.locator('.answer-reader-close').tap();
 const generic=await page.evaluate(()=>window.__vehicleExportTest.parse('| Obiect | Preț | Sursă |\n| --- | --- | --- |\n| Ceas | GBP 40 | https://shop.example/watch |'));
 const registration=await page.evaluate(()=>window.__vehicleExportTest.parse('| An | Model | Sursă |\n| --- | --- | --- |\n| Nespecificat (prima înmatriculare 2015) | BMW 5 | https://example.com/car |'));
 assert.match(registration.data.items[0].fields[0].value,/prima înmatriculare 2015/);assert.match(registration.exported,/prima înmatriculare 2015/);
 assert.equal(generic.data.items[0].title,'Ceas');assert.match(generic.exported,/GBP 40/);assert.match(generic.exported,/https:\/\/shop.example\/watch/);
 await page.evaluate(()=>window.__vehicleExportTest.openDocs());
 await page.locator('.my-documents-open').getByText('Raspuns_Eva.pdf').waitFor();
 assert.deepEqual(errors,[]);
 await page.close();console.log('PASS real mobile browser: exact vehicle request displays compact cards and requested PDF and sends source-backed content to simulated Android export and My Documents bridges');
}finally{await browser.close();await new Promise(ok=>server.close(ok))}
