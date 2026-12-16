// End-to-end mobile Chromium test of real Chemistry year routing and teaching.
import assert from 'node:assert/strict';
import frontend from './index.js';
import {EDUCATION_EUROPE_COUNTRIES} from './education_all_country_subject_matrix.mjs';
import http from 'node:http';
import fs from 'node:fs';
import {chromium} from 'playwright';
fs.mkdirSync('chemistry-browser-audit',{recursive:true});
const server=http.createServer(async(req,res)=>{
 try{
  if(req.url==='/education/theory/entries-v1/theory-entries.json'||req.url==='/education/science/physics-v1/physics-pack.json'||req.url==='/education/worldwide/schemes-v1/worldwide-schemes.json'||/^\/education\/study-v1\/(math|physics|chemistry|biology)\.json$/.test(req.url)){res.writeHead(200,{'Content-Type':'application/json'});res.end(fs.readFileSync(new URL('./public'+req.url,import.meta.url)));return}
  const asset=req.url.match(/^\/education\/science\/shared-v2\/(physics|chemistry|biology|astronomy)\.json$/);
  if(asset){res.writeHead(200,{'Content-Type':'application/json'});res.end(fs.readFileSync(new URL('./public/education/science/shared-v2/'+asset[1]+'.json',import.meta.url)));return}

  const answer=await frontend.fetch(new Request('http://localhost:3881'+req.url,{headers:req.headers}),
   {COMMUNICATION_ORACLE_ORIGIN:''});
  res.writeHead(answer.status,Object.fromEntries(answer.headers));
  res.end(Buffer.from(await answer.arrayBuffer()));
 }catch(err){res.writeHead(500);res.end(String(err))}
});
await new Promise(resolve=>server.listen(3881,'127.0.0.1',resolve));
const browser=await chromium.launch({headless:true,args:['--no-sandbox'],...(process.env.CHROMIUM_EXECUTABLE_PATH?{executablePath:process.env.CHROMIUM_EXECUTABLE_PATH}:{})});
const open=async(target)=>{
 await target.waitFor({state:'attached',timeout:12000});
 await target.evaluate(element=>element.click());
};
const navigate=async(page,code)=>{
 await page.goto('http://127.0.0.1:3881/?nativeLaunch=1&chemistryQa=1',
  {waitUntil:'domcontentloaded',timeout:30000});
 await open(page.locator('[data-module="learning"]').first());
 const disclosure=page.locator('#education-first-use-notice');
 if(await disclosure.count()){
  await open(disclosure.locator('button').first());
  await disclosure.waitFor({state:'detached',timeout:5000});
 }
 await open(page.locator('#view-module .education-card:has-text("Științe")').first());
 const field=page.locator('#eduCountryInput');
 await field.waitFor({state:'visible',timeout:15000});
 if(await field.count()&&await field.isVisible()){
  await field.fill(code);
  const match=page.locator('#view-module .edu-country-matches button').first();
  await match.waitFor({state:'visible',timeout:5000});
  await open(match);
  await open(page.locator('#view-module button:has-text("Continuă")').first());
  await field.waitFor({state:'detached',timeout:10000});
  await page.locator('#view-module .science-subject-tile').first().waitFor({state:'attached',timeout:10000});
 }
 await open(page.locator('#view-module .science-subject-tile').filter({hasText:/Chimie|Chemistry/}).first());
 const tiles=page.locator('#view-module .science-year-tile');
 await tiles.first().waitFor({state:'attached',timeout:12000});
 return tiles;
};
let checked=0,roLessons=0,roEnquiries=0;
const exceptions=[];
const page=await browser.newPage({viewport:{width:390,height:844},deviceScaleFactor:1,
 isMobile:true,hasTouch:true,locale:'ro-RO'});
page.on('pageerror',e=>exceptions.push(String(e)));
const dialog=page.locator('#educationPagedLessonDialog');
try{
 const tiles=await navigate(page,'RO');
 // Home is shown on the top-left of the Education header (user-requested
 // restore); Back stays pinned on the right of the same row, so the two
 // are visually distinct.
 const topHome=page.locator('#view-module .module-actions-row > .module-home-btn');
 if(await topHome.count())assert.equal(await topHome.isVisible(),true,
  'The header Acasă (Home) button must be visible again');

 let labels=await tiles.allTextContents();
 assert.ok(!labels.some(x=>/Clasa\s+(?:a\s+)?(?:5|6)\b|Grade\s+(?:5|6)\b/i.test(x)),
  'Romanian Chemistry must not fabricate standalone grade V or VI');
 const back=async()=>open(page.locator('#view-module .science-stage-back').first());
 let lastChapters=null;
 for(const grade of [7,8,9,12]){
  labels=await tiles.allTextContents();
  const regexp=new RegExp('(?:Clasa\\s+(?:a\\s+)?|Grade\\s+)'+grade+'\\b','i');
  const index=labels.findIndex(x=>regexp.test(x));
  assert.ok(index>=0,'Missing Chemistry in actual Romanian grade '+grade);
  await open(tiles.nth(index));
  const chapters=page.locator('#view-module .science-choice-list > .science-choice-row');
  await chapters.first().waitFor({state:'attached',timeout:15000});
  const chapterLabels=await chapters.allTextContents();
  assert.ok(chapterLabels.length>=3,'Chemistry must have several real chapters in grade '+grade);
  const scrollBar=await page.locator('#view-module .science-choice-list').evaluate(element=>
   getComputedStyle(element,'::-webkit-scrollbar').width);
  assert.equal(scrollBar,'0px','Native WebView scrollbar must be hidden beside custom drag grip');
  const backButton=page.locator('#view-module .pocket-inline-back').first();
  if(await backButton.count()){
   const [b,r]=await Promise.all([backButton.boundingBox(),page.locator('#view-module').boundingBox()]);
   if(b&&r)assert.ok(b.x+b.width/2<=r.x+r.width/2,
    'Education Back stays on the left; Home/close remains on the right');
  }
  assert.equal(new Set(chapterLabels).size,chapterLabels.length);
  if(lastChapters&&grade===8)assert.notDeepEqual(chapterLabels,lastChapters,
   'Romanian Chemistry VII/VIII cannot show the exact same chapter list');
  lastChapters=chapterLabels;
  await open(chapters.first());
  const options=page.locator('#view-module .chemistry-section-tile');
  assert.equal(await options.count(),3,'Chemistry chapter needs study, exercises, lab');
  await open(options.first());
  const cards=page.locator('#view-module .science-inline-theory-item');
  assert.ok(await cards.count()>=1,'Chemistry lesson cards missing for grade '+grade);
  const titles=await cards.allTextContents();
  assert.equal(new Set(titles).size,titles.length,'Repeated Chemistry chapter lessons');
  await open(cards.first());
  await dialog.waitFor({state:'visible',timeout:9000});
  const header=dialog.locator('.education-theory-head').first();
  const backInReader=header.locator('button.pocket-nav-return').first();
  if(await backInReader.count()){
   const [btn,area]=await Promise.all([backInReader.boundingBox(),header.boundingBox()]);
   if(btn&&area)assert.ok(btn.x+btn.width/2<=area.x+area.width/2,
    'Lesson reader Back stays left; the close action remains on the right');
  }
  const body=await dialog.locator('.education-paged-text').innerText();
  assert.ok(body.length>=200,'One-paragraph Chemistry lesson '+grade);
  assert.match(await dialog.locator('.education-paged-controls').innerText(),/Pagina\s+1\s*\/\s*\d+/);
  if(grade===7||grade===12)await dialog.screenshot({path:'chemistry-browser-audit/lesson-'+grade+'.png'});
  roLessons++;
  await open(dialog.locator('.education-theory-head button').first());
  await back();
  await open(page.locator('#view-module .chemistry-section-tile').nth(2));
  const labOptions=page.locator('#view-module .chemistry-section-tile');
  assert.ok(await labOptions.count()>=1,'Chemistry has no authentic investigation');
  const enquiry=labOptions.filter({hasText:/Investigație explicată|Explained enquiry/i}).first();
  assert.ok(await enquiry.count()===1,'Chemistry has no authored investigation, only an illustrative diagram');
  await open(enquiry);
  await dialog.waitFor({state:'visible',timeout:9000});
  const lab=await dialog.locator('.education-paged-text').innerText();
  assert.ok(lab.length>=160,'Chemistry investigation is empty or not explained');
  assert.ok(/siguran|safety|date|observa/i.test(lab),
   'Chemistry investigation lacks evidence or safety discussion');
  roEnquiries++;
  await open(dialog.locator('.education-theory-head button').first());
  await back();await back();await back();
  await tiles.first().waitFor({state:'attached',timeout:10000});
 }
 // Exercise all national entry choices in a fresh mobile profile and click
 // into a real Chemistry chapter. This catches a country with no actual
 // browser-visible lessons despite a populated server-side registry.
 // Vatican City is no longer offered in Education (user decision); the
 // picker hides it, so it cannot be navigated in a real browser.
 for(const code of EDUCATION_EUROPE_COUNTRIES.filter(code=>code!=='VA')){
  const p=await browser.newPage({viewport:{width:390,height:844},deviceScaleFactor:1,
   isMobile:true,hasTouch:true,locale:'ro-RO'});
  try{
   const countryTiles=await navigate(p,code);
   assert.ok(await countryTiles.count()>=2,code+' Chemistry missing school years');
   await open(countryTiles.first());
   const chapters=p.locator('#view-module .science-choice-list > .science-choice-row');
   const authoredLessons=p.locator('#view-module .math-national-lessons .math-national-lesson');
   await p.waitForFunction(()=>document.querySelector('#view-module .science-choice-list > .science-choice-row')||
    document.querySelector('#view-module .math-national-lessons .math-national-lesson'),null,{timeout:15000});
   const heading=p.locator('#moduleContent h2').first();
   if((await heading.count())&&/Alege specializarea|Choose university specialization/i.test(await heading.innerText())){
    assert.ok(await chapters.count()>=1,code+' Chemistry has no university specialization choices');
    await open(chapters.first());
    await p.waitForFunction(()=>document.querySelector('#view-module .science-choice-list > .science-choice-row')||
     document.querySelector('#view-module .math-national-lessons .math-national-lesson'),null,{timeout:15000});
   }
   if(await authoredLessons.count()){
    await open(authoredLessons.first());
    const activities=p.locator('#view-module .math-national-actions .math-national-action');
    await activities.first().waitFor({state:'attached',timeout:10000});
    assert.ok(await activities.count()>=4,
     code+' authored Chemistry lesson must offer its real study/exercise/test actions');
    checked++;
    continue;
   }
   assert.ok(await chapters.count()>=1,code+' Chemistry has no chapter in first offered school year');
   await open(chapters.first());
   if(code==='NL'){
    // Dutch school routes open the authored advisory lesson list directly;
    // they intentionally bypass the generic Study / Exercises / Lab menu.
    const dutchLessons=p.locator('#view-module .science-inline-theory-item');
    await dutchLessons.first().waitFor({state:'attached',timeout:10000});
    assert.ok(await dutchLessons.count()>=1,
     'NL Chemistry should open a real Dutch lesson instead of an empty chapter');
    await open(dutchLessons.first());
    const dutchDialog=p.locator('#educationPagedLessonDialog');
    await dutchDialog.waitFor({state:'visible',timeout:9000});
    const dutchBody=await dutchDialog.locator('.education-paged-text').innerText();
    assert.ok(dutchBody.length>=160,'NL Chemistry direct lesson reader is empty');
    await open(dutchDialog.locator('.education-theory-head button').first());
    await dutchDialog.waitFor({state:'hidden',timeout:5000});
   }else{
    const sectionTiles=p.locator('#view-module .chemistry-section-tile');
    await sectionTiles.first().waitFor({state:'attached',timeout:10000});
    assert.equal(await sectionTiles.count(),3,
     code+' Chemistry chapter menu is missing expected actions');
   }
   checked++;
  }catch(e){
   await p.screenshot({path:'chemistry-browser-audit/failure-'+code+'.png',fullPage:true}).catch(()=>{});
   throw Error('Chemistry real mobile navigation '+code+': '+String(e)+' | screen: '+
    (await p.locator('#view-module').innerText().catch(()=>'')).slice(0,450));
  }finally{await p.close()}
 }
 // Validate Dutch upper-secondary Chemistry as three distinct, navigable
 // routes, not the old shared V4/V5/V6 list. The lessons stay advisory and link
 // back to the stage/examination references.
 const nlPaths=[
  {id:'VMBO',heading:/VMBO · NaSk 2/,grades:['V4'],yearIndex:0},
  {id:'HAVO',heading:/HAVO · Scheikunde/,grades:['V4','V5'],yearIndex:1},
  {id:'VWO',heading:/VWO · Scheikunde/,grades:['V4','V5','V6'],yearIndex:2}
 ];
 for(const route of nlPaths){
  const p=await browser.newPage({viewport:{width:390,height:844},deviceScaleFactor:1,
   isMobile:true,hasTouch:true,locale:'ro-RO'});
  try{
   await navigate(p,'NL');
   const band=p.locator('#view-module .science-year-band').filter({hasText:route.heading});
   await band.waitFor({state:'attached',timeout:12000});
   assert.equal(await band.count(),1,'NL '+route.id+' Chemistry route should be a distinct visible group');
   const years=band.locator('.science-year-tile');
   assert.equal(await years.count(),route.grades.length,'NL '+route.id+' has the right structural years');
   const yearLabels=await years.allTextContents();
   assert.deepEqual(yearLabels.map(label=>label.match(/\bV[4-6]\b/)?.[0]||''),route.grades,
    'NL '+route.id+' labels each structural year without losing its V4–V6 identifier');
   if(route.id==='VMBO'){
    const lower=p.locator('#view-module .science-year-band').filter({hasText:/VO · onderbouw · Scheikunde \/ NaSk/});
    await lower.waitFor({state:'attached',timeout:12000});
    const lowerLabels=await lower.locator('.science-year-tile').allTextContents();
    assert.deepEqual(lowerLabels.map(label=>label.match(/\bV[1-3]\b/)?.[0]||''),['V1','V2','V3'],
     'NL Chemistry underbouw tiles must visibly use the structural V1–V3 labels');
   }
   const selectedGrade=route.grades[route.yearIndex];
   await open(years.nth(route.yearIndex));
   const chapters=p.locator('#view-module .science-choice-list > .science-choice-row');
   await chapters.first().waitFor({state:'attached',timeout:15000});
   assert.ok(await chapters.count()>=8,'NL '+route.id+' study map should have substantive chapters');
   const note=await p.locator('#view-module .science-choice-panel > p').first().innerText();
   assert.ok(note.includes('An selectat: '+selectedGrade),'NL '+route.id+' selected year must remain visible on the chapter screen');
   assert.ok(note.includes('Filieră selectată: '+route.id),'NL '+route.id+' selected track must remain visible on the chapter screen');
   assert.ok(/nu |not /i.test(note),'NL '+route.id+' study map must state its non-official boundary');
   const links=p.locator('#view-module .science-choice-panel .science-year-sources a');
   assert.ok(await links.count()>=2,'NL '+route.id+' should link to SLO/Examenblad reference points');
   assert.ok((await links.allTextContents()).some(x=>/Examenblad/i.test(x)),
    'Dutch Chemistry tracks should retain the Examenblad reference point');
   if(route.id==='VMBO'){
    await open(chapters.first());
    const lessonNote=p.locator('#view-module .chemistry-section-panel > p').first();
    await lessonNote.waitFor({state:'attached',timeout:5000});
    assert.match(await lessonNote.innerText(),/V4.*VMBO|VMBO.*V4/,
     'The selected VMBO track and structural year should remain visible after opening a chapter');
    const dutchLessons=p.locator('#view-module .science-inline-theory-item');
    await dutchLessons.first().waitFor({state:'attached',timeout:12000});
    assert.ok(await dutchLessons.count()>=1,'Dutch VMBO route must expose an authored lesson');
    await open(dutchLessons.first());
    const nlDialog=p.locator('#educationPagedLessonDialog');
    await nlDialog.waitFor({state:'visible',timeout:9000});
    const authoredBody=await nlDialog.locator('.education-paged-text').innerText();
    assert.ok(authoredBody.length>=200&&/V4/.test(authoredBody),
     'The Dutch VMBO lesson should be substantive and keep its structural-year progression');
    await open(nlDialog.locator('.education-theory-head button').first());
    await nlDialog.waitFor({state:'hidden',timeout:5000});
    await open(p.locator('#view-module .science-stage-toolbar button').filter({hasText:/Alte activități|More activities/}).first());
    const activities=p.locator('#view-module .chemistry-section-tile');
    assert.equal(await activities.count(),3,'Dutch VMBO route should retain study, exercise and laboratory actions');
    await open(activities.nth(2));
    const enquiry=p.locator('#view-module .chemistry-section-tile').filter({hasText:/Investigație explicată|Explained enquiry/}).first();
    await enquiry.waitFor({state:'attached',timeout:10000});
    await open(enquiry);
    await nlDialog.waitFor({state:'visible',timeout:9000});
    const documentBody=await nlDialog.locator('.education-paged-text').innerText();
    assert.match(documentBody,/Rută: VMBO|Track: VMBO/i,
     'A Chemistry study document should retain the selected Dutch route');
    assert.match(documentBody,/V4/,'The Chemistry study document should retain the selected structural year');
   }
  }catch(e){
   await p.screenshot({path:'chemistry-browser-audit/failure-NL-'+route.id+'.png',fullPage:true}).catch(()=>{});
   throw Error('Chemistry real mobile Netherlands '+route.id+': '+String(e)+' | screen: '+
    (await p.locator('#view-module').innerText().catch(()=>'')).slice(0,450));
  }finally{await p.close()}
 }
 assert.equal(checked,49); // 50 European systems minus Vatican City (not offered in Education)
 assert.equal(roLessons,4);
 assert.equal(roEnquiries,4);
 assert.deepEqual(exceptions,[],'Uncaught real Chromium errors in Chemistry');
 console.log('PASS Chemistry mobile: 49 country paths, four Romanian lessons/investigations, Dutch V1–V3 labels, distinct VMBO/HAVO/VWO routes and route-preserving study documents.');
}catch(e){
 console.error('::error::Chemistry browser: '+String(e).replace(/\r?\n/g,' '));
 await page.screenshot({path:'chemistry-browser-audit/failure.png',fullPage:true}).catch(()=>{});
 fs.writeFileSync('chemistry-browser-audit/failure.txt',JSON.stringify({
  message:String(e),exceptions,visible:await page.locator('#view-module').innerText().catch(()=>null)
 },null,2));
 throw e;
}finally{await browser.close();await new Promise(resolve=>server.close(resolve))}
