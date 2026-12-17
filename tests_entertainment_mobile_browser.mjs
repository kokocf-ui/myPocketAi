// Production bundle + mobile touch and actual geometry. No astrology predictive claims.
import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {mkdir} from 'node:fs/promises';
import {pathToFileURL} from 'node:url';
import path from 'node:path';
import {chromium} from 'playwright-core';
const {default:app}=await import(process.env.POCKET_BUNDLE?pathToFileURL(path.resolve(process.env.POCKET_BUNDLE)).href:'./index.js');
let html=await(await app.fetch(new Request('https://fun.test/'))).text();
html=html.replace('function extraFunGames(){',`window.__fun={init(){state.language='ro';showView('module');pocketRevealMainApp();extraToolsV2OpenGroup('fun')},open:extraFunOpen,back(){window.pocketAndroidBack()}};function extraFunGames(){`);
const server=createServer((req,res)=>{res.setHeader('content-type','text/html; charset=utf-8');res.end(html)});await new Promise(ok=>server.listen(0,'127.0.0.1',ok));
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH,headless:true,args:['--no-sandbox']});
await mkdir('.bundle-check/entertainment',{recursive:true});
try{
 for(const viewport of [{width:393,height:817},{width:360,height:640}]){
  const page=await browser.newPage({viewport,isMobile:true,hasTouch:true}),errors=[];page.on('pageerror',e=>{errors.push(e.message);console.error('PAGE',e.message)});
  await page.route('**/*',route=>{const url=route.request().url();if(url.includes('photon.komoot.io'))return route.fulfill({contentType:'application/json',body:JSON.stringify({features:[{geometry:{coordinates:[21.93,47.04]},properties:{name:'Oradea',country:'România'}}]})});if(!url.startsWith('http://127.0.0.1:'))return route.abort();return route.continue()});
  const tap=async locator=>{await locator.scrollIntoViewIfNeeded();assert.ok(await locator.evaluate(el=>{const r=el.getBoundingClientRect(),hit=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);return hit===el||el.contains(hit)}),'Unobstructed touch target');await locator.tap()};
  const stableBox=async locator=>{
   let previous=null;
   for(let attempt=0;attempt<10;attempt++){
    const current=await locator.boundingBox();if(!current)return null;
    if(previous&&['x','y','width','height'].every(key=>Math.abs(current[key]-previous[key])<0.5))return current;
    previous=current;await page.waitForTimeout(40);
   }
   return previous;
  };
  const back=()=>page.evaluate(()=>window.__fun.back());
  const bounded=async()=>{const v=await page.evaluate(()=>{const el=document.querySelector('.extra-fun-workspace'),r=el.getBoundingClientRect();return{bottom:r.bottom,width:el.scrollWidth,client:el.clientWidth,height:window.innerHeight,page:document.scrollingElement.scrollHeight}});assert.ok(v.bottom<=v.height+1&&v.width<=v.client+1,JSON.stringify(v))};
  const dialogInViewport=async dialog=>{const box=await dialog.locator('.extra-fun-dialog').boundingBox();assert.ok(box&&box.y>=0&&box.y+box.height<=viewport.height+1,'Dialog stays inside the phone viewport: '+JSON.stringify(box));assert.equal(await dialog.locator('.extra-fun-dialog-content').evaluate(el=>getComputedStyle(el).overflowY),'auto','Dialog content scrolls within its own window')};
  await page.goto('http://127.0.0.1:'+server.address().port+'/?nativeLaunch=1');await page.evaluate(()=>window.__fun.init());
  assert.equal(await page.locator('.extra-tools-v2-card').count(),4);
  await page.evaluate(()=>window.__fun.open('fun-jokes'));await bounded();
  const quote=page.locator('.extra-fun-joke-main blockquote'),first=await quote.innerText();await tap(page.getByRole('button',{name:'Alt banc',exact:true}));assert.notEqual(await quote.innerText(),first);
  await tap(page.getByRole('button',{name:'Colecția de bancuri',exact:true}));
  const pop=page.locator('.extra-fun-modal:not(.extra-fun-game-overlay)'),selected=pop.locator('blockquote'),archive=pop.locator('.extra-fun-jokes-archive');
  const before=await stableBox(selected);await archive.evaluate(el=>el.scrollTop=el.scrollHeight);assert.deepEqual(await stableBox(selected),before,'Joke stays pinned while list scrolls');
  await tap(archive.getByRole('button').last());assert.equal(await quote.innerText(),await selected.innerText());
  await tap(pop.getByRole('button',{name:'Mai multe bancuri',exact:true}));await tap(pop.getByRole('button',{name:'Mai multe bancuri',exact:true}));assert.ok(await archive.getByRole('button').count()>=30,'The archive progressively exposes at least 30 local jokes');assert.equal(await pop.getByRole('button',{name:'Mai multe bancuri',exact:true}).count(),0);
  await page.screenshot({path:'.bundle-check/entertainment/jokes-'+viewport.width+'.png'});await back();assert.equal(await pop.count(),0);
  await page.evaluate(()=>window.__fun.open('fun-maxim'));await bounded();
  await tap(page.locator('.extra-fun-quote-button'));await pop.getByRole('heading',{name:'Ce înseamnă?'}).waitFor();await back();
  await page.locator('.extra-fun-library').evaluate(el=>el.scrollTop=el.scrollHeight);await tap(page.locator('.extra-fun-library button').last());await pop.getByText('Întrebare pentru tine',{exact:true}).waitFor();await back();
  await page.evaluate(()=>window.__fun.open('fun-puzzles'));await bounded();assert.equal(await page.getByRole('button',{name:'Rebus',exact:true}).count(),0);
  await tap(page.getByRole('button',{name:'Sudoku',exact:true}));
  const cells=page.locator('.extra-fun-sudoku input'),empty=page.locator('.extra-fun-sudoku input[data-given=false]').first();
  await tap(empty);await tap(page.locator('.extra-fun-keypad').getByRole('button',{name:'5',exact:true}));assert.equal(await empty.inputValue(),'5');assert.equal(await empty.getAttribute('inputmode'),'none');
  await tap(page.locator('.extra-fun-keypad').getByRole('button',{name:'↶',exact:true}));assert.equal(await empty.inputValue(),'');
  await page.locator('.extra-fun-game-content select').selectOption('hard');assert.equal(await cells.count(),81);
  await tap(page.getByRole('button',{name:'Verifică',exact:true}));await page.getByText(/Corect până acum/).waitFor();await bounded();
  await page.screenshot({path:'.bundle-check/entertainment/sudoku-'+viewport.width+'.png'});
  await back();await tap(page.getByRole('button',{name:'Integrame',exact:true}));
  const clues=page.locator('.extra-fun-in-grid-clue');assert.ok(await clues.count()>=20,'Dense magazine grid has a meaningful clue count');await page.screenshot({path:'.bundle-check/entertainment/integrame-'+viewport.width+'.png',fullPage:true});
  for(const dir of ['→','↓']){
   const clue=clues.filter({hasText:dir}).first();await tap(clue);await pop.locator('.extra-fun-word-answer').waitFor();
   const field=pop.getByLabel('Răspuns întreg'),length=Number(await field.getAttribute('maxlength'));
   assert.match(await pop.locator('h2').innerText(),dir==='→'?/Orizontal/:/Vertical/);
   await page.setViewportSize({width:viewport.width,height:430});await field.fill('a');await tap(pop.getByRole('button',{name:'Aplică în careu',exact:true}));await pop.getByText('Scrie exact '+length+' litere.',{exact:true}).waitFor();
   await field.fill('ă'.repeat(length));await page.screenshot({path:'.bundle-check/entertainment/word-'+viewport.width+(dir==='→'?'-across':'-down')+'.png'});await tap(pop.getByRole('button',{name:'Aplică în careu',exact:true}));assert.equal(await pop.count(),0);
   assert.equal(await page.locator('.extra-fun-selected-word input').count(),length);assert.deepEqual(await page.locator('.extra-fun-selected-word input').evaluateAll(xs=>xs.map(x=>x.value)),Array(length).fill('A'));
   await page.setViewportSize(viewport);
  }
  await back();await page.evaluate(()=>window.__fun.open('fun-astro'));await bounded();
  const dialogs=page.locator('.extra-fun-modal:not(.extra-fun-game-overlay)'),signPicker=page.locator('[data-sign-picker]').first();
  await tap(signPicker);let picker=dialogs.last();await picker.getByRole('heading',{name:'Zodia ta',exact:true}).waitFor();
  assert.equal(await picker.locator('.extra-fun-sign-option').count(),12,'The app-owned zodiac chooser exposes every sign');
  await dialogInViewport(picker);
  const chooserState=await picker.locator('.extra-fun-dialog-content').evaluate(el=>{const clip=el.getBoundingClientRect(),options=[...el.querySelectorAll('.extra-fun-sign-option')];return{overflow:getComputedStyle(el).overflowY,scroll:el.scrollHeight,client:el.clientHeight,allVisible:options.length===12&&options.every(option=>{const r=option.getBoundingClientRect();return r.top>=clip.top&&r.bottom<=clip.bottom})}});
  assert.equal(chooserState.overflow,'auto');assert.ok(chooserState.scroll<=chooserState.client+1&&chooserState.allVisible,'All twelve zodiac choices fit in the compact picker on small phones');
  await tap(picker.locator('.extra-fun-sign-option').filter({hasText:'Pești'}));assert.match(await signPicker.innerText(),/Pești/);assert.match(await signPicker.getAttribute('aria-label'),/Pești/);assert.equal(await dialogs.count(),0,'Choosing a sign closes the complete chooser');
  await tap(page.getByRole('button',{name:'Citește horoscopul',exact:true}));assert.equal(await dialogs.count(),1);assert.match(await dialogs.last().locator('h2').innerText(),/Pești/,'The chosen zodiac sign drives the reading');assert.equal(await dialogs.last().locator('.extra-fun-reading-block').count(),8);await back();
  await page.getByLabel('Perioada',{exact:true}).selectOption('week');await tap(page.getByRole('button',{name:'Horoscop umoristic',exact:true}));
  assert.equal(await dialogs.count(),2,'Weekly selector and selected day are separate dialog windows');
  let selector=dialogs.first(),day=dialogs.last();await dialogInViewport(day);assert.equal(await selector.locator('.extra-fun-day-chip').count(),7);assert.equal(await selector.locator('.extra-fun-forecast-day').count(),0);assert.equal(await day.locator('.extra-fun-day-detail').count(),1);assert.ok(await day.locator('.extra-fun-reading-block').count()>0);
  const firstDayTitle=await day.locator('h2').innerText();await tap(day.getByRole('button',{name:'Ziua următoare ›'}));assert.notEqual(await day.locator('h2').innerText(),firstDayTitle,'Daily dialog navigation updates the displayed day');assert.equal(await dialogs.count(),2,'Changing day reuses the separate daily dialog');
  await back();assert.equal(await dialogs.count(),1,'Back from a day returns to the week selector');selector=dialogs.first();await tap(selector.locator('.extra-fun-day-chip').last());assert.equal(await dialogs.count(),2,'Selecting another date opens a separate daily dialog');assert.equal(await dialogs.last().locator('.extra-fun-day-detail').count(),1);await back();await back();assert.equal(await dialogs.count(),0);
  await page.getByLabel('Perioada',{exact:true}).selectOption('month');await tap(page.getByRole('button',{name:'Citește horoscopul',exact:true}));
  assert.equal(await dialogs.count(),2,'Monthly selector and selected day are separate dialog windows');selector=dialogs.first();day=dialogs.last();await dialogInViewport(day);assert.ok(await selector.locator('.extra-fun-day-chip').count()>=28);assert.equal(await selector.locator('.extra-fun-forecast-day').count(),0);assert.equal(await day.locator('.extra-fun-day-detail').count(),1);assert.ok(await day.locator('.extra-fun-reading-block').count()>0);await back();await back();
  await tap(page.getByRole('button',{name:'Compatibilitate în dragoste',exact:true}));await pop.getByText(/compatibilitatea reală/).waitFor();await back();
  await tap(page.getByRole('button',{name:/Astrogramă simplificată \/ ascendent/}));
  const birthForm=page.locator('.extra-fun-modal').last();await birthForm.getByRole('heading',{name:'Date pentru astrogramă'}).waitFor();
  await birthForm.getByLabel('Data nașterii',{exact:true}).fill('1990-08-20');await birthForm.getByLabel('UTC la naștere, inclusiv ora de vară',{exact:true}).fill('2');await birthForm.getByLabel('Orașul și țara nașterii',{exact:true}).fill('Oradea, România');
  await tap(birthForm.getByRole('button',{name:'Calculează astrograma simplificată',exact:true}));
  const chart=page.locator('.extra-fun-modal').last();await chart.getByRole('heading',{name:'Cum citești această hartă',exact:true}).waitFor();
  assert.equal(await page.locator('.extra-fun-modal').count(),1,'Calculation replaces the input window with a separate result window');
  assert.equal(await page.locator('#moduleContent .extra-fun-reading-block').count(),0,'Chart reading is not appended beneath the form');
  assert.equal(await chart.locator('.extra-fun-reading-block').count(),15,'Detailed reading and input provenance stay inside the result window');
  assert.equal(await chart.locator('svg').count(),1);assert.match(await chart.innerText(),/Întrebare de reflecție|Reflection question/);
  const chartBounds=await chart.evaluate(el=>{const r=el.querySelector('.extra-fun-dialog').getBoundingClientRect();return{top:r.top,bottom:r.bottom,height:innerHeight}});
  assert.ok(chartBounds.top>=0&&chartBounds.bottom<=chartBounds.height+1,JSON.stringify(chartBounds));
  await page.screenshot({path:'.bundle-check/entertainment/astro-'+viewport.width+'.png'});await back();assert.deepEqual(errors,[]);await page.close();
 }
 console.log('PASS entertainment production mobile: all 4 options, pinned coherent jokes/finite archive, linked maxim explanations, Sudoku keypad/undo/levels, no Rebus, across/down whole-word input + diacritics + keyboard, horoscope day/week/month + compatibility + interpreted partial birth chart. Geocoder mocked.');
}finally{await browser.close();server.close();server.closeAllConnections?.()}
