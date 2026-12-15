// End-to-end NL country selection and lesson-language audit in mobile Chromium.
// Translation replies are deterministic test fixtures; no AI quality is implied.
import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import path from 'node:path';
import app from './index.js';
import {chromium} from 'playwright-core';

const response=await app.fetch(new Request('https://education.test/'));
assert.equal(response.status,200);
let html=await response.text();
const hook=String.raw`
window.__educationNLAudit={
 init(moduleKey,language='ro'){
  state.language=language;state.location=null;state.locationStarted=false;
  localStorage.removeItem('pocket-edu-country-confirmed-v1');applyUiLanguage();
  state.currentModule='learning';showView('module');pocketRevealMainApp();
  $('view-module').classList.add('learning-active');
  educationCountryGate(moduleKey,()=>openLearningSubjectAfterCountry(moduleKey));
 },
 state(){return {language:state.language,documentLanguage:document.documentElement.lang,country:educationCountrySelection.code,
  countryLabel:educationCountrySelection.label,scienceStage:scienceJourney.stage,scienceSubject:scienceJourney.subject,
  scienceSchoolStage:scienceJourney.schoolStage,scienceGrade:scienceJourney.grade,scienceTopic:scienceJourney.topic,
  mathStage:mathJourney.stage,mathSchoolStage:mathJourney.schoolStage,mathGrade:mathJourney.grade,mathTopic:mathJourney.topic}},
 setLanguage(language){state.language=language;applyUiLanguage()},
 wrapReader(){
  if(this.readerWrapped)return;this.readerWrapped=true;this.opened=[];
  const open=educationOpenPagedLesson;
  educationOpenPagedLesson=function(title,body,options){window.__educationNLAudit.opened.push({title,body,options:options||{}});return open(title,body,options)};
  this.translationArgs=[];
  const translate=eduTranslateMaterial;
  eduTranslateMaterial=async function(payload,identity,sourceLanguage='ro',options){
   window.__educationNLAudit.translationArgs.push({identity,sourceLanguage,targetLanguage:options?.targetLanguage||state.language,payload});
   return translate(payload,identity,sourceLanguage,options);
  };
 },
 detection(){return {
  dutchTitle:eduDetectLessonSourceLang({title:'Nieuwe getallen en rekenvolgorde'}),
  dutchProse:eduDetectProseLang('Voorbeeld: bereken de verhouding tussen twee getallen.'),
  romanianProse:eduDetectProseLang('Calculăm suma și verificăm rezultatul.')
 }},
 clearTranslations(){
  if(typeof EDU_MEMORY_STR_CACHE==='object')for(const key of Object.keys(EDU_MEMORY_STR_CACHE))delete EDU_MEMORY_STR_CACHE[key];
  for(const key of Object.keys(localStorage))if(key.startsWith('pocket-education-translations-')||key.startsWith('pocket-edu-str-'))localStorage.removeItem(key);
 },
 reopenLast(){const item=this.opened.at(-1);return item?educationOpenPagedLesson(item.title,item.body,item.options):null}
};
`;
assert.ok(html.includes('function scienceStartSubject(subject){'));
html=html.replace('function scienceStartSubject(subject){',hook+'\nfunction scienceStartSubject(subject){');

const publicRoot=path.resolve('public');
const server=createServer(async(req,res)=>{
 const url=new URL(req.url,'http://127.0.0.1');
 if(url.pathname==='/favicon.ico'){res.writeHead(204);res.end();return}
 if(url.pathname==='/api/curriculum-pack'){
  res.writeHead(404,{'Content-Type':'application/json'});res.end(JSON.stringify({error:'pack_not_in_test_fixture'}));return;
 }
 if(url.pathname.startsWith('/education/')||url.pathname.startsWith('/packs/')){
  const file=path.resolve(publicRoot,'.'+decodeURIComponent(url.pathname));
  if(!file.startsWith(publicRoot+path.sep)){res.writeHead(400);res.end();return}
  try{const data=await readFile(file);res.writeHead(200,{'Content-Type':file.endsWith('.json')?'application/json':'application/octet-stream'});res.end(data);return}
  catch{res.writeHead(404);res.end();return}
 }
 res.writeHead(200,{'Content-Type':'text/html; charset=utf-8'});res.end(html);
});
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
const browser=await chromium.launch({headless:true,args:['--no-sandbox','--disable-dev-shm-usage'],
 ...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{})});
const errors=[];
const sleep=ms=>new Promise(resolve=>setTimeout(resolve,ms));
async function newAuditPage(moduleKey){
 const context=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true,locale:'ro-RO'});
 const page=await context.newPage();
 page.on('pageerror',error=>errors.push(String(error)));
 await page.addInitScript(()=>{
  const nativeFetch=window.fetch.bind(window);
  window.__nlTranslation={mode:'success',hold:false,active:0,calls:[],resumes:[]};
  window.fetch=async(input,init={})=>{
   let data=null;try{data=JSON.parse(init.body||'{}')}catch{}
   if(!data?.education_translate)return nativeFetch(input,init);
   let original={};
   try{const match=String(data.message||'').match(/Input JSON: ([\s\S]*)$/);if(match)original=JSON.parse(match[1])}catch{}
   const control=window.__nlTranslation;
   control.active++;
   control.calls.push({language:data.language,message:data.message,input:original,url:String(input)});
   try{
    if(control.hold)await new Promise(resolve=>{control.resumes.push(resolve)});
    if(control.mode==='fail')return new Response(JSON.stringify({status:'unavailable'}),{status:503,headers:{'Content-Type':'application/json'}});
    const translate=value=>typeof value==='string'?'NL_TEST: '+value:
     Array.isArray(value)?value.map(translate):value&&typeof value==='object'?Object.fromEntries(Object.entries(value).map(([k,v])=>[k,translate(v)])):value;
    return new Response(JSON.stringify({status:'success',reply:JSON.stringify(translate(original))}),{headers:{'Content-Type':'application/json'}});
   }finally{control.active--}
  };
 });
 await page.goto('http://127.0.0.1:'+server.address().port+'/?nativeLaunch=1',{waitUntil:'domcontentloaded'});
 await page.waitForFunction(()=>Boolean(window.__educationNLAudit));
 await page.evaluate(key=>window.__educationNLAudit.init(key,'ro'),moduleKey);
 const countryInput=page.locator('#eduCountryInput');await countryInput.waitFor({state:'visible'});
 await countryInput.fill('Netherlands');
 await page.locator('.edu-country-matches button').first().waitFor({state:'visible'});
 await page.locator('.edu-country-matches button').first().click();
 await page.locator('.edu-country-panel .primary-btn').click();
  await page.waitForFunction(()=>window.__educationNLAudit.state().country==='NL');
 const afterCountry=await page.evaluate(()=>window.__educationNLAudit.state());
 assert.equal(afterCountry.country,'NL');
 assert.equal(afterCountry.countryLabel,'Țările de Jos');
 assert.equal(afterCountry.language,'ro','Selecting Netherlands must not silently change the app language');
 assert.equal(afterCountry.documentLanguage,'ro');
 await page.evaluate(()=>window.__educationNLAudit.wrapReader());
 return {context,page,afterCountry};
}
async function clickFirst(page,selector){
 const item=page.locator(selector).first();await item.waitFor({state:'visible',timeout:15000});await item.evaluate(el=>el.click());
}
async function openScienceLesson(subject='physics'){
 const audit=await newAuditPage('science');const {page}=audit;
 try{
  // Country confirmation starts the normal Science loader; wait for its menu
  // rather than invoking the journey picker directly.
  await page.waitForFunction(()=>window.__educationNLAudit.state().scienceStage==='subjects'&&
   document.querySelector('.science-subject-tile'),null,{timeout:30000});
  const subjectIndex=subject==='chemistry'?1:0;
  await page.locator('.science-subject-tile').nth(subjectIndex).evaluate(el=>el.click());
  await page.waitForSelector('.science-year-tile',{timeout:20000});
  const years=await page.locator('.science-year-tile').allTextContents();
  await clickFirst(page,'.science-year-tile');
  await page.waitForFunction(()=>window.__educationNLAudit.state().scienceStage==='topics'&&document.querySelector('.science-choice-list .science-choice-row'),null,{timeout:20000});
  const topics=await page.locator('.science-choice-list .science-choice-row').allTextContents();
  await clickFirst(page,'.science-choice-list .science-choice-row');
  await page.waitForFunction(()=>window.__educationNLAudit.state().scienceStage==='chemistry-lessons'&&document.querySelector('.science-pack-study-card'),null,{timeout:20000});
  const lessonCards=await page.locator('.science-pack-study-card').allTextContents();
  await clickFirst(page,'.science-pack-study-card');
  await page.locator('#educationPagedLessonDialog').waitFor({state:'visible'});
  await page.waitForFunction(()=>document.querySelector('#educationPagedLessonDialog .education-paged-text')?.innerText.length>0||
   document.querySelector('#educationPagedLessonDialog .education-paged-translate-status:not([hidden])'),null,{timeout:20000});
  await page.waitForFunction(()=>window.__nlTranslation.active===0,null,{timeout:20000});
  await page.waitForFunction(()=>{const status=document.querySelector('#educationPagedLessonDialog .education-paged-translate-status');return status&&(status.hidden||/niet beschikbaar|unavailable/i.test(status.textContent))},null,{timeout:20000});
  const result=await page.evaluate(()=>({
   state:window.__educationNLAudit.state(),title:document.querySelector('.education-paged-title')?.innerText,
   body:document.querySelector('.education-paged-text')?.innerText,
   status:document.querySelector('.education-paged-translate-status')?.innerText,
   statusHidden:document.querySelector('.education-paged-translate-status')?.hidden,
   calls:window.__nlTranslation.calls.map(call=>({language:call.language,input:call.input,message:call.message})),
   opened:window.__educationNLAudit.opened
  }));
  assert.equal(result.state.country,'NL');assert.equal(result.state.language,'ro');
  assert.equal(result.state.scienceSubject,subject);assert.equal(result.state.scienceSchoolStage,'lower');
  assert.equal(result.state.scienceGrade,'V1');
  assert.equal(result.opened.at(-1)?.options?.sourceLanguage,'nl','Dutch Science pack lesson declares its source language');
  assert.ok(result.calls.some(call=>call.language==='ro'),'Romanian app locale should translate native Dutch Science lesson text');
  assert.match(result.body,/NL_TEST:/,'Science reader should show the deterministic Romanian-target translation');
  return {...audit,result,years,topics,lessonCards};
 }catch(error){await audit.context.close();throw error}
}
async function openMathLesson(){
 const audit=await newAuditPage('math');const {page}=audit;
 try{
  // Let the country-confirmation flow finish loading the NL Math supplement;
  // invoking the journey picker directly would skip the real application path.
  await page.waitForFunction(()=>window.__educationNLAudit.state().mathStage==='stages'&&
   document.querySelector('.math-choice-list .math-choice-row'),null,{timeout:30000});
  const stageRows=page.locator('.math-choice-list .math-choice-row');
  await stageRows.nth(1).evaluate(el=>el.click()); // NL lower secondary
  await page.locator('.edu-grade-panel').waitFor({state:'visible',timeout:15000});
  const grades=await page.locator('.edu-grade-choice-grid button').allTextContents();
  await clickFirst(page,'.edu-grade-choice-grid button');
  await page.waitForFunction(()=>window.__educationNLAudit.state().mathStage==='branches'&&document.querySelector('.math-choice-list .math-choice-row'),null,{timeout:20000});
  const branches=await page.locator('.math-choice-list .math-choice-row').allTextContents();
  const algebra=page.locator('.math-choice-list .math-choice-row').filter({hasText:/Algebră|Algebra/});
  assert.ok(await algebra.count(),'NL lower-secondary Math should expose an Algebra route: '+branches.join(' | '));
  await algebra.first().evaluate(el=>el.click());
  await page.waitForFunction(()=>window.__educationNLAudit.state().mathStage==='chapters'&&document.querySelector('.math-choice-list .math-choice-row'),null,{timeout:20000});
  await page.waitForFunction(()=>window.__nlTranslation.active===0,null,{timeout:20000});
  const chapters=await page.locator('.math-choice-list .math-choice-row').allTextContents();
  const dutchLesson=page.locator('.math-choice-list .math-choice-row').filter({hasText:'Rekenvolgorde'});
  assert.ok(await dutchLesson.count(),'The Dutch-titled advisory lesson should be present: '+chapters.slice(0,10).join(' | '));
  await dutchLesson.first().evaluate(el=>el.click());
  await page.locator('#educationPagedLessonDialog').waitFor({state:'visible',timeout:15000});
  await page.waitForFunction(()=>document.querySelector('#educationPagedLessonDialog .education-paged-text')?.innerText.length>0||
   document.querySelector('#educationPagedLessonDialog .education-paged-translate-status:not([hidden])'),null,{timeout:20000});
  await page.waitForFunction(()=>window.__nlTranslation.active===0,null,{timeout:20000});
  await page.waitForFunction(()=>{const status=document.querySelector('#educationPagedLessonDialog .education-paged-translate-status');return status&&(status.hidden||/niet beschikbaar|unavailable/i.test(status.textContent))},null,{timeout:20000});
  const result=await page.evaluate(()=>({
   state:window.__educationNLAudit.state(),title:document.querySelector('.education-paged-title')?.innerText,
   body:document.querySelector('.education-paged-text')?.innerText,
   status:document.querySelector('.education-paged-translate-status')?.innerText,
   statusHidden:document.querySelector('.education-paged-translate-status')?.hidden,
   calls:window.__nlTranslation.calls.map(call=>({language:call.language,input:call.input,message:call.message})),
   opened:window.__educationNLAudit.opened
  }));
  assert.equal(result.state.country,'NL');assert.equal(result.state.language,'ro');
  assert.equal(result.state.mathSchoolStage,'lower');assert.equal(result.state.mathGrade,'V1');
  assert.equal(result.opened.at(-1)?.options?.sourceLanguage,'nl','Dutch Math lesson declares its source language');
  assert.ok(result.calls.some(call=>call.language==='ro'),'Romanian app locale should translate the native Dutch Math lesson');
  assert.match(result.body,/NL_TEST:/,'Math reader should show the deterministic Romanian-target translation');
  return {...audit,result,grades,branches,chapters};
 }catch(error){await audit.context.close();throw error}
}

async function checkDutchTranslationStates(audit,label){
 const {page}=audit;
 const opened=await page.evaluate(()=>window.__educationNLAudit.opened.at(-1));
 assert.ok(opened?.body,'The lesson reader must expose its original source body');
 assert.equal(opened.options?.sourceLanguage,'nl',label+' native lesson must declare Dutch as its source language');
 const sourceLine=opened.body.split(/\r?\n/).map(line=>line.trim()).find(line=>
  line.length>60&&!line.startsWith('#'));
 assert.ok(sourceLine,label+' source body should include a Dutch prose passage');
 assert.equal(audit.result.state.language,'ro');
 assert.ok(audit.result.calls.some(call=>call.language==='ro'),label+' should translate Dutch source into the Romanian UI language');
 assert.match(audit.result.body,/NL_TEST:/,label+' should display the deterministic mock translation');

 // Keep the selected curriculum fixed and switch only the UI to Dutch. Native
 // Dutch source should display as authored, with no redundant nl -> nl request.
 await page.evaluate(()=>{
  document.querySelector('#educationPagedLessonDialog')?.close();
  window.__educationNLAudit.clearTranslations();
  window.__educationNLAudit.setLanguage('nl');
  const control=window.__nlTranslation;control.calls.length=0;control.resumes=[];
  control.mode='success';control.hold=false;
  window.__educationNLAudit.reopenLast();
 });
 await page.locator('#educationPagedLessonDialog').waitFor({state:'visible'});
 await page.waitForFunction(()=>document.querySelector('#educationPagedLessonDialog .education-paged-text')?.innerText.length>0);
 await page.waitForFunction(()=>window.__nlTranslation.active===0,null,{timeout:20000});
 const native=await page.evaluate(()=>({
  title:document.querySelector('.education-paged-title')?.innerText,
  body:document.querySelector('.education-paged-text')?.innerText,
  statusHidden:document.querySelector('.education-paged-translate-status')?.hidden,
  calls:window.__nlTranslation.calls
 }));
 assert.equal(native.statusHidden,true,label+' should not show translation state when source and UI are both Dutch');
 assert.equal(native.calls.length,0,label+' must avoid a redundant Dutch-to-Dutch translation');
 assert.equal(native.title,opened.title,label+' should preserve the Dutch source title in the Dutch UI');
 assert.ok(native.body.includes(sourceLine),label+' native Dutch UI should retain the authored source passage');
 assert.doesNotMatch(native.body,/NL_TEST:/);

 // Re-open with the Romanian UI and simulate an unavailable translation. The
 // original Dutch passage must remain visible and be identified as a fallback.
 await page.evaluate(()=>{
  document.querySelector('#educationPagedLessonDialog')?.close();
  window.__educationNLAudit.clearTranslations();
  window.__educationNLAudit.setLanguage('ro');
  const control=window.__nlTranslation;control.calls.length=0;control.resumes=[];
  control.mode='fail';control.hold=false;
  window.__educationNLAudit.reopenLast();
 });
 await page.locator('#educationPagedLessonDialog').waitFor({state:'visible'});
 await page.waitForFunction(()=>{
  const status=document.querySelector('#educationPagedLessonDialog .education-paged-translate-status');
  return status&&!status.hidden&&/niet beschikbaar|unavailable/i.test(status.textContent);
 },null,{timeout:20000});
 const failed=await page.evaluate(()=>({
  title:document.querySelector('.education-paged-title')?.innerText,
  body:document.querySelector('.education-paged-text')?.innerText,
  status:document.querySelector('.education-paged-translate-status')?.innerText,
  retry:document.querySelector('.education-paged-translate-status button')?.innerText,
  hidden:document.querySelector('.education-paged-translate-status')?.hidden,
  calls:window.__nlTranslation.calls,
  args:window.__educationNLAudit.translationArgs
 }));
 assert.equal(failed.hidden,false);
 assert.match(failed.status,/Traducerea nu este disponibilă|Translation is unavailable/i);
 assert.ok(failed.calls.some(call=>call.language==='ro'),label+' failure should target the Romanian UI language');
 assert.match(failed.retry,/Încearcă din nou|Try again/i);
 assert.ok(failed.body.includes(sourceLine),label+' should show the original Dutch fallback');
 assert.doesNotMatch(failed.body,/NL_TEST:/);
 const payloadCapture=failed.args.find(call=>String(call.identity).startsWith('paged-v3:')&&
  call.sourceLanguage==='nl'&&call.targetLanguage==='ro'&&JSON.stringify(call.payload).includes(sourceLine));
 assert.ok(payloadCapture,label+' reader request should carry sourceLanguage=nl and targetLanguage=ro');
 return {
  sourceLine,sourceLanguage:payloadCapture.sourceLanguage,targetLanguage:payloadCapture.targetLanguage,
  payloadIdentity:payloadCapture.identity,payloadFields:Object.keys(payloadCapture.payload||{}),
  translatedTitle:audit.result.title,syntheticSuccess:audit.result.body.includes('NL_TEST:'),
  nativeDutchPreserved:native.body.includes(sourceLine)&&native.calls.length===0,
  failedStatus:failed.status,retry:failed.retry,sourceFallbackVisible:failed.body.includes(sourceLine),
  translationRequests:audit.result.calls.length
 };
}
let science,chemistry,math;
try{
 science=await openScienceLesson('physics');
 const scienceLocale=await checkDutchTranslationStates(science,'Physics');
 chemistry=await openScienceLesson('chemistry');
 const chemistryLocale=await checkDutchTranslationStates(chemistry,'Chemistry');
 math=await openMathLesson();
 assert.equal(math.result.state.mathGrade,'V1');
 assert.equal(math.result.opened.at(-1)?.title,'Rekenvolgorde','The authored Dutch Math source title should remain available to the reader');
 assert.equal(math.result.opened.at(-1)?.options?.sourceLanguage,'nl');
 assert.match(math.result.title,/^NL_TEST:/,'The default Romanian UI should receive a translated Math title');
 assert.match(math.result.body,/NL_TEST:/,'The default Romanian UI should receive translated Math prose');
 const mathLocale=await checkDutchTranslationStates(math,'Math');
 assert.deepEqual(await science.page.evaluate(()=>window.__educationNLAudit.detection()),{dutchTitle:'nl',dutchProse:'nl',romanianProse:'ro'});
 assert.deepEqual(errors,[],'No uncaught browser exceptions');
 const translationSummary=result=>({sourceLanguage:result.sourceLanguage,targetLanguage:result.targetLanguage,
  payloadIdentity:result.payloadIdentity,payloadFields:result.payloadFields,sourcePassage:result.sourceLine,
  syntheticSuccess:result.syntheticSuccess,nativeDutchPreserved:result.nativeDutchPreserved,
  failure:result.failedStatus,retry:result.retry,sourceFallbackVisible:result.sourceFallbackVisible,
  requests:result.translationRequests});
 console.log('PASS Netherlands country-first Dutch Science and Math lesson locale audit '+JSON.stringify({
  selectedCountry:'NL',defaultAppLanguage:'ro',physics:{grade:science.result.state.scienceGrade,title:science.result.title,
   sourceMaterialPassage:scienceLocale.sourceLine,translation:translationSummary(scienceLocale)},
  chemistry:{grade:chemistry.result.state.scienceGrade,title:chemistry.result.title,
   sourceMaterialPassage:chemistryLocale.sourceLine,translation:translationSummary(chemistryLocale)},
  math:{grade:math.result.state.mathGrade,title:math.result.title,sourceMaterialPassage:mathLocale.sourceLine,
   translation:translationSummary(mathLocale)},
  dutchSourceDetection:'passed; source-language metadata is distinct from UI locale'
 }));
}finally{
 if(science)await science.context.close();if(chemistry)await chemistry.context.close();if(math)await math.context.close();
 await browser.close();await new Promise(resolve=>server.close(resolve));
}
