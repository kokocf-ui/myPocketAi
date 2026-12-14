// Build-only, isolated Android preview of this branch. Never bundle secrets or
// use this snapshot for a production release. Online API calls remain remote.
import assert from 'node:assert/strict';
import {writeFileSync,mkdirSync,cpSync,rmSync,readdirSync,readFileSync,copyFileSync} from 'node:fs';
import {resolve,join} from 'node:path';
import app from '../index.js';
import {practicalValidatePack} from '../practical_course_pack_loader.mjs';
import {ALL_DECOUPLED_CURRICULUM_PACKS} from '../curriculum_pack_catalog.mjs';
import {curriculumPackAssetName} from '../curriculum_pack_protocol.mjs';
import {createHash} from 'node:crypto';

const response=await app.fetch(new Request('https://lifewise-ai-v2.kokocf.workers.dev/'));
assert.equal(response.status,200,'Frontend generator did not return HTTP 200');
const html=await response.text();
assert.ok(Buffer.byteLength(html)<7500000,'Offline preview HTML exceeds the 7.5MB budget');
assert.ok(html.includes('PocketAndroidAttachmentExport')&&html.includes('function funBirthReading(')&&html.includes('extra-fun-word-answer')&&html.includes('extra-fun-joke-reader')&&html.includes('comm-inline-image'),'Chat media / entertainment physical-feedback correction missing');
assert.ok(html.includes('function foreignPracticeOpen(')&&html.includes('comm-voice-receipt-footer')&&html.includes('commChatSyncStatus'),'Adaptive languages / chat receipt correction missing');
assert.ok(html.includes('edu-workspace-dialog')&&html.includes('foreign-resource-progression'),'Separate work area and language progression missing');
assert.ok(html.includes('language-tutor-body')&&html.includes('foreign-resource-head'),'Mobile dialog containment missing');
assert.ok(html.includes('function practicalWorkshopOpen('),'Guided practical workshop missing');
assert.ok(html.includes('async function languageResourcesOpen('),'Language resources missing');
assert.ok(html.length>100000,'Unexpectedly short frontend bundle');
for(const required of ['extraCreatorHome(work)','extraCreatorLocalHtml','Creare pagini și imagini','extraToolsMountNavigation','extra-work-nav','eduTranslateSourceText'])
 assert.ok(html.includes(required),'Missing branch UI feature: '+required);
assert.ok(html.includes('EXTRA_TOOLS_CATEGORIES'),'Tools navigation not found in UI bundle');
const root=resolve('android/app/build/generated/pocket-preview-assets');
rmSync(root,{recursive:true,force:true});mkdirSync(root,{recursive:true});
writeFileSync(join(root,'tools-ui-preview.html'),html,'utf8');
// Bundle only known Education assets, never local environment files or secrets.
// The hash-based annual pack names and source paths are unchanged.
cpSync(resolve('public','education'),join(root,'preview','education'),{recursive:true,errorOnExist:true});
const packsDir=join(root,'preview','packs');mkdirSync(packsDir,{recursive:true});
const expectedPackFiles=await Promise.all(ALL_DECOUPLED_CURRICULUM_PACKS.map(pack=>
 curriculumPackAssetName(pack.subject,pack.country,pack.grade)));
assert.ok(expectedPackFiles.every(Boolean),'Curriculum catalog contains an invalid pack tuple');
for(const file of expectedPackFiles)copyFileSync(resolve('public','packs',file),join(packsDir,file));
const packs=readdirSync(packsDir).filter(x=>/^p-[0-9a-f]{24}\.json$/.test(x));
// Bundle only registry-addressable packs. A tracked obsolete asset left behind
// after a route is removed must not break or leak into the signed preview.
assert.equal(packs.length,ALL_DECOUPLED_CURRICULUM_PACKS.length,'Bundled annual packs do not match the curriculum catalog');
for(const file of ['FR/CP','HU/1','HU/2','HU/3','HU/4']){
 const data=JSON.parse(readFileSync(join(root,'preview/education/literature/authored',file+'.json'),'utf8'));
 assert.equal(data.schema,'mypocket-literature-authored/v2','Unexpected authored pack schema '+file);
}
const computingCurriculum=JSON.parse(readFileSync(join(root,'preview/education/computing/curriculum-v1/computing.json'),'utf8'));
assert.equal(computingCurriculum.schema,'mypocket-computing-curriculum/v1','Missing lazy Computing curriculum asset in preview');
const hgSchoolPaths=JSON.parse(readFileSync(join(root,'preview/education/hg/school-plans-v1/hg-school-plans.json'),'utf8'));
assert.equal(hgSchoolPaths.schema,'mypocket-education-hg-school-paths/v1','Missing lazy HG school paths asset in preview');
const theoryEntries=JSON.parse(readFileSync(join(root,'preview/education/theory/entries-v1/theory-entries.json'),'utf8'));
assert.equal(theoryEntries.schema,'mypocket-education-theory/v1','Missing lazy theory catalog asset in preview');
const worldwideSchemes=JSON.parse(readFileSync(join(root,'preview/education/worldwide/schemes-v1/worldwide-schemes.json'),'utf8'));
assert.equal(worldwideSchemes.schema,'mypocket-education-worldwide/v1','Missing lazy worldwide schemes asset in preview');
const examBankAsset=JSON.parse(readFileSync(join(root,'preview/education/exam/bank-v1/exam-bank.json'),'utf8'));
assert.equal(examBankAsset.schema,'mypocket-education-exam-bank/v1','Missing lazy exam bank asset in preview');
assert.ok(examBankAsset.bank&&Object.keys(examBankAsset.bank).length>10,'Exam bank asset lost its subjects');
const hgGuidesAsset=JSON.parse(readFileSync(join(root,'preview/education/hg/local-guides-v1/hg-local-guides.json'),'utf8'));
assert.equal(hgGuidesAsset.schema,'mypocket-education-hg-local-guides/v1','Missing lazy HG local guides asset in preview');
const hgThemeAsset=JSON.parse(readFileSync(join(root,'preview/education/hg/theme-v1/hg-theme.json'),'utf8'));
assert.equal(hgThemeAsset.schema,'mypocket-education-hg-theme/v1','Missing lazy HG theme asset in preview');
assert.ok(Array.isArray(hgThemeAsset.theme)&&hgThemeAsset.theme.length>=30,'HG theme anchors lost');
const physicsAsset=JSON.parse(readFileSync(join(root,'preview/education/science/physics-v1/physics-pack.json'),'utf8'));
assert.equal(physicsAsset.schema,'mypocket-education-physics/v1','Missing lazy physics pack asset in preview');
assert.ok(Buffer.byteLength(JSON.stringify(physicsAsset))>350000,'Physics pack lost its data');
console.log('DEBUG PREVIEW: branch HTML and '+packs.length+' annual Education packs bundled; online API remains remote.');

for(const id of ['finance','trades','business','digital','career','daily']){
 const pack=JSON.parse(readFileSync(join(root,'preview/education/practical/course-v1',id+'.json'),'utf8'));
 assert.ok(practicalValidatePack(pack,id),'Invalid practical preview pack: '+id);
 assert.equal(pack.version,createHash('sha256').update(JSON.stringify(pack.content)).digest('hex'));
}
