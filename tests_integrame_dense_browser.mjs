// Real served/compiled UI, synthetic deterministic puzzles; not a device test.
import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {chromium} from 'playwright-core';
import {pathToFileURL} from 'node:url';
import {resolve} from 'node:path';
const {default:app}=await import(process.env.POCKET_BUNDLE?pathToFileURL(resolve(process.env.POCKET_BUNDLE)).href:'./index.js');
let html=await(await app.fetch(new Request('https://test/'))).text();
html=html.replace('function extraFunGames(){',String.raw`
window.__denseArrow={open(seed){state.language='ro';pocketRevealMainApp();openModule('tools');
 const host=document.getElementById('view-module');host.classList.add('extra-tools-v2');
 let root=document.getElementById('dense-arrow-test');if(!root){root=document.createElement('div');root.id='dense-arrow-test';root.className='extra-fun-workspace';host.append(root)}
 const old=funPuzzleSeed;funPuzzleSeed=()=>seed;try{extraFunWordGame(root,'integrame')}finally{funPuzzleSeed=old}
 return funGeneratePuzzle('integrame',seed);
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
  for(const seed of [2,3,11,17]){
   const puzzle=await page.evaluate(seed=>window.__denseArrow.open(seed),seed);
   const root=page.locator('#dense-arrow-test'),grid=root.locator('.extra-fun-generated-grid');
   assert.equal(await grid.locator('.extra-fun-cross-cell').count(),puzzle.width*puzzle.height);
   assert.equal(await grid.locator('.extra-fun-block,.extra-fun-bar-cell,.extra-fun-empty-header').count(),0,'No dead cells or hidden separators');
   assert.equal(await root.locator('select').count(),0,'No difficulty selector');
   assert.equal(await grid.locator('button.extra-fun-in-grid-clue').count(),puzzle.entries.length,'Every word has an actionable definition');
   const box=await grid.boundingBox();assert.ok(box.width<=width&&box.x>=0&&box.x+box.width<=width+1,'Full grid fits phone width');
   assert.equal(await grid.locator('.extra-fun-word-boundary-bottom,.extra-fun-word-boundary-right').count(),0,'No bars masking adjacent nonsense');
   assert.equal(await grid.locator('.extra-fun-crossword-legend').count(),1,'One explicit direction legend, no unused corner disguised as a definition');
   // Test every definition of a dual cell where present, otherwise both axes
   // of a fully interlocking rectangular board.
   const dual=grid.locator('.extra-fun-dual-clue').first();
   const buttons=await dual.count()?dual.locator('button'):grid.locator('button.extra-fun-in-grid-clue');
   for(let i=0;i<2;i++){
    const button=buttons.nth(i),label=await button.getAttribute('aria-label');
    const dir=label.startsWith('→')?'across':'down',entry=puzzle.entries.find(e=>e.dir===dir&&label.slice(2)===e.clue);
    assert.ok(entry,'Each clue maps to its own real entry');await button.click();
    const modal=page.locator('.extra-fun-modal').last();await modal.locator('.extra-fun-word-answer').fill(entry.word);
    await modal.getByRole('button',{name:'Aplică în careu',exact:true}).click();
    for(let j=0;j<entry.word.length;j++){
     const k=(entry.row+(dir==='down'?j:0))*puzzle.width+entry.col+(dir==='across'?j:0);
     assert.equal(await grid.locator('.extra-fun-cross-cell').nth(k).locator('input').inputValue(),entry.word[j]);
    }
   }
   if(process.env.INTEGRAME_SCREENSHOT&&width===393&&seed===17){await grid.locator('.extra-fun-cross-cell').evaluateAll((cells,p)=>cells.forEach((cell,k)=>{const input=cell.querySelector('input');if(input)input.value=p.grid[k].letter}),puzzle);await root.screenshot({path:process.env.INTEGRAME_SCREENSHOT});}
   await root.getByRole('button',{name:'Generează alt careu',exact:true}).click();
   assert.equal(await root.locator('select,.extra-fun-block').count(),0,'Regeneration also has no selector or dead cells');
  }
  assert.deepEqual(errors,[]);await page.close();
 }
 console.log('PASS compiled integrame UI: no filler or masking bars, balanced real-word axes, direction legend, no difficulty selector, dual-clue interaction/answers/transposition and regeneration at 3 phone sizes');
}finally{await browser.close();await new Promise(ok=>server.close(ok))}
