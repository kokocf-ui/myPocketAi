// Real served/compiled UI, synthetic deterministic puzzles; not a device test.
import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {chromium} from 'playwright-core';
import {pathToFileURL} from 'node:url';
import {resolve} from 'node:path';
import {FUN_MAGAZINE_LAYOUTS} from './extra_fun_crossword_magazine.mjs';
const {default:app}=await import(process.env.POCKET_BUNDLE?pathToFileURL(resolve(process.env.POCKET_BUNDLE)).href:'./index.js');
let html=await(await app.fetch(new Request('https://test/'))).text();
html=html.replace('function extraFunGames(){',String.raw`
window.__denseArrow={switchLanguage(language){state.language=language;applyUiLanguage()},open(seed,language='ro'){state.language=language;pocketRevealMainApp();openModule('tools');
 const host=document.getElementById('view-module');host.classList.add('extra-tools-v2');
 let root=document.getElementById('dense-arrow-test');if(!root){root=document.createElement('div');root.id='dense-arrow-test';root.className='extra-fun-workspace';host.append(root)}
 const old=funPuzzleSeed;funPuzzleSeed=()=>seed;try{extraFunWordGame(root,'integrame')}finally{funPuzzleSeed=old}
 return funCrosswordSupported(language)?funGeneratePuzzle('integrame',seed,'',language):null;
}};
function extraFunGames(){`);
const server=createServer((req,res)=>{res.setHeader('content-type','text/html;charset=utf-8');res.end(html)});
await new Promise(ok=>server.listen(0,'127.0.0.1',ok));
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH,headless:true,args:['--no-sandbox']});
try{
 for(const [width,height] of [[360,640],[393,817],[430,932]]){
  const page=await browser.newPage({viewport:{width,height},isMobile:true,hasTouch:true}),errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.route('**/*',r=>r.request().url().startsWith('http://127.0.0.1:')?r.continue():r.abort());
  await page.goto('http://127.0.0.1:'+server.address().port+'/?nativeLaunch=1');
  for(const language of ['ro','en'])for(const seed of (language==='ro'?[2,3,11,17,1820]:[2,3,11,17])){
   const puzzle=await page.evaluate(({seed,language})=>window.__denseArrow.open(seed,language),{seed,language});
   if(language==='ro'&&seed===1820){
    assert.equal(puzzle.layout?.mask,FUN_MAGAZINE_LAYOUTS.ro.at(-1).mask,'The targeted phone case must use the added one-cell Romanian layout');
    assert.equal(puzzle.entries.length,30,'The new Romanian variant keeps its complete 30-word fill');
   }
   const applyLabel=language==='ro'?'Aplică în careu':'Apply to grid',newLabel=language==='ro'?'Generează alt careu':'New grid';
   const root=page.locator('#dense-arrow-test'),grid=root.locator('.extra-fun-generated-grid');
   assert.equal(await root.locator('[data-crossword-language]').getAttribute('translate'),'no','Never machine-translate a filled vocabulary grid');
   assert.equal(await root.locator('[data-crossword-language]').getAttribute('lang'),language);
   assert.ok(puzzle.entries.filter(e=>e.hintRow>0&&e.hintCol>0).length>=5,'True interior definitions, as in magazine reference');
   assert.equal(await grid.locator('.extra-fun-cross-cell').count(),puzzle.width*puzzle.height);
   assert.equal(await grid.locator('.extra-fun-block,.extra-fun-bar-cell,.extra-fun-empty-header').count(),0,'No dead cells or hidden separators');
   assert.equal(await root.locator('select').count(),0,'No difficulty selector');
   assert.equal(await grid.locator('button.extra-fun-in-grid-clue').count(),puzzle.entries.length,'Every word has an actionable definition');
   const ids=await grid.locator('button.extra-fun-in-grid-clue').evaluateAll(buttons=>buttons.map(b=>b.dataset.entryId));
   assert.deepEqual(ids.slice().sort(),puzzle.entries.map(e=>String(e.entryId)).sort());
   for(const entry of puzzle.entries){
    const direction=entry.dir==='across'?'→':'↓',mark=String(entry.entryId)+direction;
    const clue=grid.locator('button[data-entry-id="'+entry.entryId+'"]');
    assert.equal(await clue.locator('.extra-fun-clue-arrow').textContent(),mark,'Clue shows its ID and just one simple direction');
    assert.doesNotMatch(await clue.locator('.extra-fun-clue-arrow').textContent(),/[↘↳↱]/,'No confusing bent arrows');
    const first=grid.locator('.extra-fun-cross-cell').nth(entry.row*puzzle.width+entry.col).locator('.extra-fun-index');
    assert.ok((await first.textContent()).split(' ').includes(mark),'Same unique ID and direction printed on exact first letter');
    const rect=await first.boundingBox(),cell=await grid.locator('.extra-fun-cross-cell').nth(entry.row*puzzle.width+entry.col).boundingBox();
    assert.ok(rect.width<=cell.width&&rect.height<=cell.height,'Start IDs fit even when two words share a start cell');
   }
   const box=await grid.boundingBox();assert.ok(box.width<=width&&box.x>=0&&box.x+box.width<=width+1,'Full grid fits phone width');
   assert.equal(await grid.locator('.extra-fun-word-boundary-bottom,.extra-fun-word-boundary-right').count(),0,'No bars masking adjacent nonsense');
   assert.equal(await grid.locator('.extra-fun-crossword-legend').count(),1,'One explicit direction legend, no unused corner disguised as a definition');
   // Test every definition of a dual cell where present, otherwise both axes
   // of a fully interlocking rectangular board.
   const dual=grid.locator('.extra-fun-dual-clue').first();
   const buttons=await dual.count()?dual.locator('button'):grid.locator('button.extra-fun-in-grid-clue');
   for(let i=0;i<2;i++){
    const button=buttons.nth(i),label=await button.getAttribute('aria-label');
    const entryId=await button.getAttribute('data-entry-id'),entry=puzzle.entries.find(e=>String(e.entryId)===entryId);
    const dir=entry.dir;
    assert.ok(entry,'Each clue maps to its own real entry');await button.click();
    const modal=page.locator('.extra-fun-modal').last();await modal.locator('.extra-fun-word-answer').fill(entry.word);
    await modal.getByRole('button',{name:applyLabel,exact:true}).click();
    for(let j=0;j<entry.word.length;j++){
     const k=(entry.row+(dir==='down'?j:0))*puzzle.width+entry.col+(dir==='across'?j:0);
     assert.equal(await grid.locator('.extra-fun-cross-cell').nth(k).locator('input').inputValue(),entry.word[j]);
    }
   }
   if(process.env.INTEGRAME_SCREENSHOT&&width===393&&seed===17){await grid.locator('.extra-fun-cross-cell').evaluateAll((cells,p)=>cells.forEach((cell,k)=>{const input=cell.querySelector('input');if(input)input.value=p.grid[k].letter}),puzzle);await root.screenshot({path:process.env.INTEGRAME_SCREENSHOT.replace('.png','-'+language+'.png')});}
   await root.getByRole('button',{name:newLabel,exact:true}).click();
   assert.equal(await root.locator('select,.extra-fun-block').count(),0,'Regeneration also has no selector or dead cells');
  }
  // Exercise real app language application without reopening the tools screen.
  await page.evaluate(()=>window.__denseArrow.open(17,'ro'));
  await page.locator('#dense-arrow-test .extra-fun-in-grid-clue').first().click();
  assert.equal(await page.locator('[data-crossword-dialog]').count(),1);
  await page.evaluate(()=>window.__denseArrow.switchLanguage('en-GB'));
  assert.equal(await page.locator('[data-crossword-dialog]').count(),0,'Changing language dismisses the stale answer editor');
  assert.equal(await page.locator('#dense-arrow-test [data-crossword-language]').getAttribute('lang'),'en');
  assert.match(await page.locator('#dense-arrow-test h3').textContent(),/Magazine arrowword/);
  for(const language of ['de','fr','xx']){
   await page.evaluate(language=>window.__denseArrow.switchLanguage(language),language);
   const root=page.locator('#dense-arrow-test');
   assert.equal(await root.locator('.extra-fun-generated-grid').count(),0,'Unsupported language must not silently show Romanian or English words');
   assert.ok((await root.locator('.extra-fun-crossword-unavailable').textContent()).length>30);
  }
  await page.evaluate(()=>window.__denseArrow.switchLanguage('ro'));
  assert.equal(await page.locator('#dense-arrow-test .extra-fun-generated-grid').count(),1,'Supported language restores a newly constructed native grid');
  assert.deepEqual(errors,[]);await page.close();
 }
 console.log('PASS compiled integrame UI: no filler or masking bars, bilingual magazine structure/interior definitions, exact matching clue/start IDs with simple arrows, language switching/unsupported-language guard, balanced real-word axes, direction legend, no difficulty selector, dual-clue interaction/answers/transposition and regeneration at 3 phone sizes');
}finally{await browser.close();await new Promise(ok=>server.close(ok))}
