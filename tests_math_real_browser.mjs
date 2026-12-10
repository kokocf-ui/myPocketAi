import assert from 'node:assert/strict';
import http from 'node:http';
import fs from 'node:fs';
import app from './index.js';
import {chromium} from 'playwright';

const origin='http://127.0.0.1:3992';
fs.mkdirSync('math-browser-audit',{recursive:true});
const server=http.createServer(async(req,res)=>{
 try{
  if(['/education/math/depth-v1/math-depth.json','/education/theory/entries-v1/theory-entries.json'].includes(req.url)||
   /^\/education\/study-v1\/(math|physics|chemistry|biology)\.json$/.test(req.url)||
   /^\/education\/math\/authored\/(?:catalog\.json|[A-Z-]+\/[A-Za-z0-9_-]+\.json)$/.test(req.url)){
   res.writeHead(200,{'Content-Type':'application/json'});
   res.end(fs.readFileSync(new URL('./public'+req.url,import.meta.url)));return;
  }
  const asset=req.url.match(/^\/education\/math\/supplements\/([A-Z-]+)\.json$/);
  if(asset){res.writeHead(200,{'Content-Type':'application/json'});res.end(fs.readFileSync(new URL('./public/education/math/supplements/'+asset[1]+'.json',import.meta.url)));return}
  const response=await app.fetch(new Request(origin+req.url),{COMMUNICATION_ORACLE_ORIGIN:''});
  res.writeHead(response.status,Object.fromEntries(response.headers));
  res.end(Buffer.from(await response.arrayBuffer()));
 }catch(error){res.writeHead(500);res.end(String(error))}
});
await new Promise(resolve=>server.listen(3992,'127.0.0.1',resolve));
const browser=await chromium.launch({headless:true,args:['--no-sandbox'],...(process.env.CHROMIUM_EXECUTABLE_PATH?{executablePath:process.env.CHROMIUM_EXECUTABLE_PATH}:{})});
const page=await browser.newPage({viewport:{width:390,height:844},deviceScaleFactor:1,isMobile:true,hasTouch:true,locale:'ro-RO'});
const errors=[];
page.on('pageerror',err=>errors.push(String(err)));
async function click(locator){
 await locator.waitFor({state:'attached',timeout:10000});
 await locator.evaluate(el=>el.click());
}
async function chooseCountry(name){
 const input=page.locator('#eduCountryInput');
 await input.waitFor({state:'visible',timeout:10000});
 await input.fill(name);
 const match=page.locator('#view-module .edu-country-matches button').filter({hasText:name}).first();
 await match.waitFor({state:'visible',timeout:5000});
 await click(match);
 await click(page.locator('#view-module button').filter({hasText:'Continuă'}).first());
}
async function pickMathStage(stage){
 await click(page.locator('#view-module .math-choice-row').filter({hasText:stage}).first());
}
// The branch list renders asynchronously after a grade is chosen (the RO/MD
// cohort rules and supplements load first). Wait until the grade panel has
// closed and branch rows exist instead of reading a still-empty list.
async function readBranches(){
 await page.waitForFunction(()=>!document.querySelector('#view-module .edu-grade-panel')&&
  document.querySelectorAll('#view-module .math-choice-list .math-choice-row').length>0,null,{timeout:15000});
 return page.locator('#view-module .math-choice-list .math-choice-row').allTextContents();
}
async function readAuthoredYearTitles(){
 const titles=page.locator('#view-module .math-national-lessons .math-national-lesson strong');
 await titles.first().waitFor({state:'attached',timeout:15000});
 return titles.allTextContents();
}
async function openAuthoredYearLesson(title){
 await click(page.locator('#view-module .math-national-lessons .math-national-lesson').filter({hasText:title}).first());
 const action=page.locator('#view-module .math-national-actions .math-national-action').first();
 await action.waitFor({state:'attached',timeout:10000});
 await click(action);
 const reader=page.locator('#educationPagedLessonDialog');
 await reader.waitFor({state:'visible',timeout:10000});
 return reader;
}
async function returnToGradePicker(){
 const picker=page.locator('#view-module .edu-grade-panel');
 for(let i=0;i<5;i++){
  if(await picker.count())return;
  await click(page.locator('#view-module .math-stage-back').first());
 }
 await picker.waitFor({state:'attached',timeout:5000});
}
async function pickGrade(label){
 const search=page.locator('#view-module .edu-grade-panel input');
 await search.waitFor({state:'attached',timeout:10000});
 await search.fill(label);
 const buttons=page.locator('#view-module .edu-grade-choice-grid button');
 await click(buttons.first());
}
try{
 await page.goto(origin+'/?nativeLaunch=1&mathQa=1',{waitUntil:'domcontentloaded',timeout:30000});
 await click(page.locator('[data-module="learning"]').first());
 // The first-use disclosure is a real modal: dismiss it through its visible
 // acknowledgement button before assessing screen content or navigation.
 const firstNotice=page.locator('#education-first-use-notice');
 if(await firstNotice.count()){
  await firstNotice.locator('button').first().click();
  await firstNotice.waitFor({state:'detached',timeout:5000});
 }
 await click(page.locator('#view-module .education-card').filter({hasText:'Matematică'}).first());
 await chooseCountry('România');
 await page.locator('#view-module .math-choice-row').first().waitFor({state:'attached',timeout:15000});
 const stageButtons=await page.locator('#view-module .math-choice-row').allTextContents();
 for(const stage of ['Primar','Gimnaziu','Liceu','Universitate'])
  assert.ok(stageButtons.some(x=>x.includes(stage)),'Missing Maths school stage: '+stage);
 await page.locator('#math-theory-quick-reference').waitFor({state:'visible',timeout:10000});
 await click(page.locator('#math-theory-quick-reference'));
 const theoremList=page.locator('#moduleContent .math-theory-scroll-list');
 await theoremList.waitFor({state:'visible'});
 // Regression for Android's global picker: a branch selector must allow
 // swiping through ALL mathematical branches, not just the first four.
 const branchPicker=page.locator('#moduleContent .math-theory-reference-panel select');
 assert.equal(await branchPicker.getAttribute('data-pocket-picker-mode'),'scroll',
  'Theorem branch picker must request the swipeable Android modal');
 await branchPicker.evaluate(el=>el.dispatchEvent(new MouseEvent('click',{bubbles:true,cancelable:true,button:0})));
 await page.locator('#pocketSelectDialog').waitFor({state:'visible'});
 assert.ok(await page.locator('#pocketSelectDialog').evaluate(el=>el.classList.contains('pocket-select-scroll-mode')),
  'Theorem branch picker must use the scroll modal, not a four-item-only modal');
 const pickerItems=await page.locator('#pocketSelectList .pocket-select-option').count();
 assert.ok(pickerItems>=8,'More than four theorem branches must be rendered before typing');
 const pickerScroll=await page.locator('#pocketSelectList').evaluate(el=>{
  el.scrollTop=el.scrollHeight;return {top:el.scrollTop,scrollHeight:el.scrollHeight,clientHeight:el.clientHeight}
 });
 assert.ok(pickerScroll.scrollHeight>pickerScroll.clientHeight&&pickerScroll.top>0,
  'Android theorem branch picker must physically scroll');
 await click(page.locator('#pocketSelectClose'));
 const scroll=await theoremList.evaluate(el=>{el.scrollTop=el.scrollHeight;return {top:el.scrollTop,height:el.scrollHeight,client:el.clientHeight}});
 assert.ok(scroll.height>scroll.client&&scroll.top>0,'Mathematics reference list must scroll by touch');
 await page.locator('#moduleContent input[type="search"]').fill('Pitagora');
 await click(theoremList.locator('button').filter({hasText:'Pitagora'}).first());
 // Selecting a theorem opens its own full-screen study window (regression fix).
 const paged=page.locator('#educationPagedLessonDialog');
 await paged.waitFor({state:'visible',timeout:10000});
 assert.ok((await paged.innerText()).includes('triunghi'),'The Pitagora study window must contain the theorem text');
 await click(paged.locator('.education-theory-head button').first());
 await paged.waitFor({state:'detached',timeout:5000});
 // Return from the theory reference panel to the stage picker.
 await click(page.locator('#view-module .module-actions-row > .pocket-edu-back, #moduleContent > button').first());
 await pickMathStage('Primar');
 await pickGrade('1');
 let branches=await readBranches();
 let firstBackState=null,secondBackState=null;
 const authoredPrimary=page.locator('#view-module .math-national-lessons .math-national-lesson');
 if(await authoredPrimary.count()){
  assert.ok(await authoredPrimary.count()>=8,'Romanian primary authored curriculum must show a meaningful set of original lessons');
  await click(authoredPrimary.first());
  const authoredActions=page.locator('#view-module .math-national-actions .math-national-action');
  await authoredActions.first().waitFor({state:'attached',timeout:10000});
  assert.ok(await authoredActions.count()>=4,'An authored primary lesson must expose theory, examples, exercises and tests');
  await click(authoredActions.first());
  const authoredReader=page.locator('#educationPagedLessonDialog');
  await authoredReader.waitFor({state:'visible',timeout:10000});
  assert.ok((await authoredReader.innerText()).length>=350,'Romanian primary authored reader must contain the complete lesson');
  await click(authoredReader.locator('.education-theory-head button').first());
  await authoredReader.waitFor({state:'detached',timeout:5000});
  await page.screenshot({path:'math-browser-audit/romanian-primary.png'});
  await click(page.locator('#view-module .math-stage-back').first()); // lesson -> national-year lessons
  await click(page.locator('#view-module .math-stage-back').first()); // national-year lessons -> grades
 }else{
  assert.ok(branches.some(x=>x.includes('Aritmetică')),'Primary arithmetic missing');
  assert.ok(branches.some(x=>x.includes('Forme geometrice')),'Primary shapes missing');
  assert.ok(!branches.some(x=>x.includes('Algebră')),'Algebra branch must not appear in first primary year');
  await click(page.locator('#view-module .math-choice-row').filter({hasText:'Aritmetică'}).first());
  let chapters=await page.locator('#view-module .math-choice-row').count();
  assert.ok(chapters>=10&&chapters<=12,'Primary year one must expose at least ten distinct age-appropriate arithmetic lessons; found '+chapters+
   '; titles='+JSON.stringify(await page.locator('#view-module .math-choice-row strong').allTextContents())+
   '; errors='+JSON.stringify(errors.slice(0,3)));
  assert.equal(await page.locator('#view-module .math-choice-row').filter({hasText:'Teorie'}).count(),0,
   'No duplicate Theory tile beside real chapters');
  assert.equal(await page.locator('#view-module .math-practice-entry').count(),1,
   'Exactly one exercise workspace entry per branch');
  assert.equal(await page.locator('#education-first-use-notice').count(),0,'First-use disclosure must not cover lesson tiles');
  await page.screenshot({path:'math-browser-audit/romanian-primary.png'});
  // Back via the actual Android-sized controls: chapter → branches → grades → stages.
  await click(page.locator('#view-module .math-stage-back').first());
  firstBackState=await page.locator('#view-module').evaluate(el=>({stage:el.dataset.mathStage,text:el.innerText.slice(0,180)}));
  await click(page.locator('#view-module .math-stage-back').first());
  secondBackState=await page.locator('#view-module').evaluate(el=>({stage:el.dataset.mathStage,text:el.innerText.slice(0,180)}));
 }
 {const gradePanel=page.locator('#view-module .edu-grade-panel');
 if(!await gradePanel.count()){
  const snapshot=await page.locator('#moduleContent').evaluate(node=>({text:node.innerText.slice(0,1200),html:node.innerHTML.slice(0,1600)}));
  throw Error('Grade picker missing after branch Back: '+JSON.stringify({firstBackState,secondBackState,snapshot}));
 }
 await click(page.locator('#view-module .module-actions-row > .pocket-edu-back, #view-module .module-actions-row .pocket-inline-back, #view-module .education-toolbar button').first());}
 await pickMathStage('Gimnaziu');
 await pickGrade('5');
 branches=await readBranches();
 const authoredClass5=page.locator('#view-module .math-national-lessons .math-national-lesson');
 if(await authoredClass5.count()){
  const titles=await page.locator('#view-module .math-national-lessons .math-national-lesson strong').allTextContents();
  assert.ok(titles.length>=35,'Romanian class V authored pack must expose at least 35 distinct lessons');
  assert.equal(new Set(titles).size,titles.length,'Romanian class V authored lesson titles duplicated');
  assert.ok(titles.some(x=>x.includes('Metoda falsei ipoteze')),'Romanian class V missing the false-assumption method');
  assert.ok(titles.some(x=>x.includes('Reguli de calcul cu puteri')),'Romanian class V missing power laws');
  assert.ok(!titles.some(x=>x.includes('Ecuații cu o necunoscută')),'Romanian class V must not teach formal algebraic equations');
  assert.ok(await page.locator('.math-lesson-unit-heading').count()>=5,'The theory must be grouped by curricular units');
  await page.screenshot({path:'math-browser-audit/romanian-lower.png'});
  await click(authoredClass5.filter({hasText:'Scrierea, citirea, compararea'}).first());
  const action=page.locator('#view-module .math-national-actions .math-national-action').first();
  await action.waitFor({state:'attached',timeout:10000});
  await click(action);
  const reader=page.locator('#educationPagedLessonDialog');
  await reader.waitFor({state:'visible',timeout:10000});
  const lessonText=await reader.innerText();
  assert.ok(lessonText.includes('Teorie pe înțeles')&&lessonText.length>400,
   'Opening an authored class V lesson must show its full explanation');
  assert.ok(lessonText.length>400,'Class V maths lesson is too short');
  await click(reader.locator('.education-theory-head button').first());
  await click(page.locator('#view-module .math-stage-back').first());
  await click(page.locator('#view-module .math-stage-back').first());
 }else{
  assert.ok(branches.some(x=>x.includes('Algebră')),'Romanian class V must show algebra');
  assert.ok(!branches.some(x=>x.includes('Aritmetică')),'Romanian class V must not show standalone arithmetic');
  await click(page.locator('#view-module .math-choice-row').filter({hasText:'Algebră'}).first());
  const algebraChapterTitles=await page.locator('#view-module .math-choice-row strong').allTextContents();
  assert.ok(algebraChapterTitles.length>=40,'Romanian class V must expose its full authored annual algebra curriculum, not five placeholders');
  assert.equal(new Set(algebraChapterTitles).size,algebraChapterTitles.length,'Algebra school-year chapter titles duplicated');
  assert.ok(algebraChapterTitles.some(x=>x.includes('Metoda falsei ipoteze')),'Romanian class V missing the false-assumption method');
  assert.ok(algebraChapterTitles.some(x=>x.includes('Reguli de calcul cu puteri')),'Romanian class V missing power laws');
  assert.ok(!algebraChapterTitles.some(x=>x.includes('Ecuații cu o necunoscută')),'Romanian class V must not teach formal algebraic equations');
  assert.ok(await page.locator('.math-lesson-unit-heading').count()>=5,'The theory must be grouped by curricular units');
  await page.screenshot({path:'math-browser-audit/romanian-lower.png'});
  await click(page.locator('#view-module .math-choice-row').filter({hasText:'Scrierea și citirea numerelor naturale'}).first());
  assert.equal(await page.locator('#mathEducationWorkspace').count(),0,
   'Chapter must open its own lesson rather than the shared editor');
  const reader=page.locator('#educationPagedLessonDialog');
  await reader.waitFor({state:'visible',timeout:10000});
  const lessonText=await reader.innerText();
  assert.ok(lessonText.includes('Definiție și explicație')&&lessonText.includes('Exersează singur'),
   'Opening a chapter must show its full explanation, worked example and practice');
  assert.ok(lessonText.length>400,'Class V maths lesson is too short');
  await click(reader.locator('.education-theory-head button').first());
  await click(page.locator('#view-module .math-practice-entry'));
  await page.locator('#mathEducationWorkspace').waitFor({state:'attached',timeout:10000});
  await click(page.locator('#view-module .math-workspace-back').first());
  await click(page.locator('#view-module .math-stage-back').first());
  await click(page.locator('#view-module .math-stage-back').first());
 }
 {const gradePanel=page.locator('#view-module .edu-grade-panel');
 if(!await gradePanel.count()){
  const snapshot=await page.locator('#moduleContent').evaluate(node=>({text:node.innerText.slice(0,1200),html:node.innerHTML.slice(0,1600)}));
  throw Error('Grade picker missing after branch Back: '+JSON.stringify(snapshot));
 }
 await click(page.locator('#view-module .module-actions-row > .pocket-edu-back, #view-module .module-actions-row .pocket-inline-back, #view-module .education-toolbar button').first());}
 await click(page.locator('#view-module .math-stage-back').first()); // country picker
 await chooseCountry('Anglia');
 await pickMathStage('Primar');
 await pickGrade('Year 1');
 let englandTitles=await readAuthoredYearTitles();
 assert.equal(englandTitles.length,24,'England Year 1 must render its 24 authored year-pack lessons');
 assert.ok(['Counting and place value','Addition','Fractions','Graphs and tables'].every(title=>
  englandTitles.some(row=>row.includes(title))),
  'England Year 1 authored lessons must include number, fractions and data topics');
 assert.ok(!englandTitles.some(row=>/algebra|equation/i.test(row)),
  'England Year 1 must not expose formal algebra');
 assert.equal(await page.locator('#view-module .math-lesson-unit-heading').count(),3,
  'England Year 1 lessons must retain their three authored curriculum units');
 await page.screenshot({path:'math-browser-audit/england-year1.png'});
 await returnToGradePicker();
 await pickGrade('Year 3');
 const y3Titles=await readAuthoredYearTitles();
 assert.equal(y3Titles.length,24,'England Year 3 must render its authored year-pack lessons');
 assert.ok(['Counting and place value','Length and perimeter','Graphs and tables'].every(title=>
  y3Titles.some(row=>row.includes(title))),
  'England Year 3 authored lessons must cover the pack’s number, measure and data strands');
 const y3Reader=await openAuthoredYearLesson('Counting and place value');
 const y3Text=await y3Reader.innerText();
 assert.ok(y3Text.includes('Mathematics studies counting and place value')&&y3Text.length>400,
  'England Year 3 must open its own authored lesson material');
 await click(y3Reader.locator('.education-theory-head button').first());
 await y3Reader.waitFor({state:'detached',timeout:5000});
 await page.screenshot({path:'math-browser-audit/england-year3-authored.png'});
 await returnToGradePicker();
 await pickGrade('Year 4');
 const y4Titles=await readAuthoredYearTitles();
 assert.equal(y4Titles.length,24,'England Year 4 must render its authored year-pack lessons');
 assert.ok(['Counting and place value','Fractions','Area','Time'].every(title=>
  y4Titles.some(row=>row.includes(title))),
  'England Year 4 must retain the authored year-pack number, fraction, measure and geometry topics');
 assert.equal(await page.locator('#view-module .math-lesson-unit-heading').count(),3);
 await page.screenshot({path:'math-browser-audit/england-year4-authored.png'});
 await returnToGradePicker();
 await pickGrade('Year 6');
 const y6Titles=await readAuthoredYearTitles();
 assert.equal(y6Titles.length,24,'England Year 6 must render its authored year-pack lessons');
 assert.ok(['Properties of operations','Coordinates','Probability','Communicating mathematics'].every(title=>
  y6Titles.some(row=>row.includes(title))),
  'England Year 6 must retain the authored year-pack reasoning, data and communication topics');
 assert.ok(!y6Titles.some(row=>/algebra|equation/i.test(row)),
  'England Year 6 authored pack must not be misrepresented as a formal algebra branch');
 await page.screenshot({path:'math-browser-audit/england-year6-authored.png'});
 await returnToGradePicker();
 // University years must have their own advanced material, not reuse the
 // same primary-school pictures or a single empty "university" placeholder.
 const gradeBack=page.locator('#view-module .module-actions-row > .pocket-edu-back, #view-module .module-actions-row .pocket-inline-back, #view-module .education-toolbar button').first();
 await click(gradeBack);
 await pickMathStage('Liceu');
 await pickGrade('Year 10');
 const upperTitles=await readAuthoredYearTitles();
 assert.equal(upperTitles.length,24,'England Year 10 must render its authored upper-secondary year pack');
 assert.ok(['Real numbers','Algebraic manipulation','Equations and inequalities','Differentiation'].every(title=>
  upperTitles.some(row=>row.includes(title))),
  'England Year 10 pack must expose its listed upper-secondary lesson topics');
 assert.equal(await page.locator('#view-module .math-curriculum-status').count(),1,
  'The authored year-pack advisory note must be visible on the phone');
 assert.match(await page.locator('#view-module .math-curriculum-status').innerText(),/original/i,
  'The note must distinguish authored study material from an official examination');
 assert.match(await page.locator('#view-module .math-national-panel a').first().getAttribute('href'),
  /^https:\/\/www\.gov\.uk\/government\/publications\/national-curriculum-in-england-secondary-curriculum$/,
  'England upper-secondary pack must link its cited national curriculum source');
 const upperReader=await openAuthoredYearLesson('Real numbers');
 const upperText=await upperReader.innerText();
 assert.ok(/real numbers/i.test(upperText)&&upperText.length>400,
  'England Year 10 must open its selected authored lesson in the paged reader');
 await page.screenshot({path:'math-browser-audit/england-upper-secondary.png'});
 await click(upperReader.locator('.education-theory-head button').first());
 await upperReader.waitFor({state:'detached',timeout:5000});
 await returnToGradePicker();
 await pickGrade('Year 11');
 const year11Titles=await readAuthoredYearTitles();
 assert.equal(year11Titles.length,24,'England Year 11 must render its authored upper-secondary year pack');
 assert.ok(['Real numbers','Sequences','Probability','Problem solving'].every(title=>
  year11Titles.some(row=>row.includes(title))),
  'England Year 11 must expose its distinct upper-secondary pack topics');
 await page.screenshot({path:'math-browser-audit/england-year11-authored.png'});
 await returnToGradePicker();
 await click(gradeBack);
 await pickMathStage('Universitate');
 await pickGrade('1');
 await readBranches();
 const universityBranches=await page.locator('#view-module .math-choice-list .math-choice-row strong').allTextContents();
 assert.ok(universityBranches.some(x=>x.includes('Analiză matematică')),'University analysis branch unavailable');
 assert.ok(universityBranches.some(x=>x.includes('Algebră liniară')),'University linear algebra branch unavailable');
 await click(page.locator('#view-module .math-choice-row').filter({hasText:'Analiză matematică'}).first());
 const universityLessons=await page.locator('#view-module .math-choice-list .math-choice-row strong').allTextContents();
 assert.ok(universityLessons.length>=3,'University analysis needs multiple distinct complete lessons');
 await page.screenshot({path:'math-browser-audit/england-university.png'});
 await click(page.locator('#view-module .math-choice-row').filter({hasText:'Secvențe numerice și limita lor'}).first());
 assert.equal(await page.locator('#mathEducationWorkspace').count(),0,
  'University chapters must open lessons, not a generic problem workspace');
 await page.locator('#educationPagedLessonDialog').waitFor({state:'visible',timeout:10000});
 assert.match(await page.locator('#educationPagedLessonDialog').innerText(),/convergență|Convergență|limita/i,
  'University Year 1 analysis must contain the actual lesson, not a placeholder');
 await click(page.locator('#educationPagedLessonDialog .education-theory-head button').first());
 const newUniversity=page.locator('#view-module .math-choice-row').filter({hasText:'Definiția epsilon-delta a limitei'});
 assert.equal(await newUniversity.count(),1,'New university analysis lesson must be selectable');
 await click(newUniversity);
 await page.locator('#educationPagedLessonDialog').waitFor({state:'visible',timeout:10000});
 const newUniversityText=await page.locator('#educationPagedLessonDialog').innerText();
 assert.ok(newUniversityText.includes('epsilon-delta')&&newUniversityText.includes('Exersează singur'),
  'New university theory must open a complete original worked explanation');
 assert.equal(errors.length,0,'Unexpected JavaScript errors: '+errors.slice(0,5).join('; '));
 console.log('PASS mobile Chromium maths: Romania primary + lower, theorem reference, England authored Y1/Y3/Y4/Y6 and upper-secondary packs, plus university lessons and Back navigation');
}finally{
 await browser.close();await new Promise(resolve=>server.close(resolve));
}
