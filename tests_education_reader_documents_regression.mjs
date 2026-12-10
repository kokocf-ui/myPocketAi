import assert from 'node:assert/strict';
import vm from 'node:vm';
import frontend from './index.js';
import {LITERATURE_TASK_UI_SCRIPT} from './literature_task_ui.mjs';
import {readFileSync} from 'node:fs';

const html=await(await frontend.fetch(new Request('https://edu-documents-regression.test/'))).text();
const boot=html.match(/<script>([\s\S]*?)<\/script>/)?.[1];
assert.ok(boot,'App boot script must render');
new vm.Script(boot,{filename:'pocket-edu-reader-docs.js'});
new vm.Script(LITERATURE_TASK_UI_SCRIPT,{filename:'pocket-literature-reader.js'});

assert.match(html,/id="lit-reader-documents-fix"/,'Reader and document styles must be loaded');
assert.match(html,/\.lit-material-reader\[open\]\{display:flex!important\}/,'Reader must open as independent modal');
assert.match(html,/\.lit-material-reader \.lit-reader-scroll\{[\s\S]*?overflow:auto!important/,'Reader text must scroll inside the overlay');
assert.match(html,/\.lit-material-reader \.lit-reader-footer\{[\s\S]*?grid-template-columns:1fr 1fr!important/,'Reader Save and Print share the footer');
assert.match(html,/#view-module\.learning-literature \.lit-toolbar\{[\s\S]*?grid-template-columns:minmax\(106px,\.82fr\)/,'Back row matches Home header geometry');
assert.doesNotMatch(boot,/bar\.append\(litBtn\(learningLabel\('← Înapoi','← Back'\),litBack,'secondary-btn lit-back'\)\);eduAttachPrintAction\(bar\)/,'No duplicate literature Save/Print toolbar buttons');

assert.match(LITERATURE_TASK_UI_SCRIPT,/function litShowMaterialReader\(title,text(?:,options=\{\})?\)/);
assert.match(LITERATURE_TASK_UI_SCRIPT,/overlay\.className='lit-reader-overlay'/,'Reader opens in independent Android-safe overlay');
assert.match(LITERATURE_TASK_UI_SCRIPT,/host\.append\(overlay\)/,'Reader must be attached above application chrome');
assert.match(LITERATURE_TASK_UI_SCRIPT,/reader\.setAttribute\('aria-modal','true'\)/,'Reader is accessible and modal');
assert.match(LITERATURE_TASK_UI_SCRIPT,/litShowMaterialReader\(title\+' · '/,'Lessons open in reader after actual result');
assert.match(LITERATURE_TASK_UI_SCRIPT,/litShowMaterialReader\(chosen\.name\+' — '/,'Literary studies and essays use same reader');
assert.match(LITERATURE_TASK_UI_SCRIPT,/litShowMaterialReader\(litSimpleLabel\('Corectarea/,'Corrected exercises use the reader');
assert.match(LITERATURE_TASK_UI_SCRIPT,/eduOpenPrint\('save',material,close\)/,'Reader Save closes only after a confirmed export');
assert.match(LITERATURE_TASK_UI_SCRIPT,/eduOpenPrint\('print',material,close\)/,'Reader Print closes after successful PDF save and print handoff');

assert.match(boot,/function resetExtraToolsScreen\(\)/,'Explicit reset of inherited learning state');
for(const oldClass of ['learning-literature','learning-hg','learning-math','learning-active']){
 assert.ok(boot.includes("'"+oldClass+"'"),'Restore document view by clearing '+oldClass);
}
assert.match(boot,/function renderMyDocuments\(\)\{\s*resetExtraToolsScreen\(\)/,'My Documents must not inherit Education grid');
assert.match(boot,/root\.classList\.add\('extra-tools-active','my-documents-active'\)/,'Documents have a dedicated full-width layout');
assert.match(boot,/back\.textContent=learningLabel\('← Înapoi','← Back'\);back\.onclick=renderExtraToolsChoices/,'Back button returns from Documents to Tools');
assert.match(html,/#view-module\.my-documents-active #moduleContent\{[\s\S]*?grid-column:1\/-1!important/,'Documents use entire width rather than left column');
assert.match(html,/#view-module\.my-documents-active \.my-documents-batch\{[\s\S]*?display:flex!important/,'Print/share/delete actions remain visible');
const finalLayout=html.slice(html.lastIndexOf('main.page:has(#view-module.learning-science.science-scroll-stage.active){'));
assert.ok(finalLayout.length>5000,'Last-scoped viewport CSS must be present after the legacy style rules');
assert.match(finalLayout,/main\.page:has\(#view-module\.my-documents-active\.active\)\{[\s\S]*?overflow:hidden!important/,'Document window is fixed, page does not scroll');
assert.match(finalLayout,/#view-module\.my-documents-active \.my-documents-list\{[\s\S]*?overflow-y:auto!important/,'Only the inner PDF list scrolls');
assert.match(finalLayout,/#view-module\.my-documents-active>\.module-actions-row\.pocket-docs-nav\{[\s\S]*?display:flex!important/,'Home and Back share the fixed header row');
assert.match(boot,/topActions\?\.append\(back\)/,'Documents Back is mounted directly beside Home');
assert.doesNotMatch(boot.slice(boot.indexOf('function renderMyDocuments(){'),boot.indexOf('\nfunction openExtraTool(key){')),/bar\.append\(back\);panel\.append\(bar\)/,'No duplicate Back inside the list');
assert.match(boot,/window\.PocketAndroidDocuments\.postMessage\('list'\)/,'Document list is fetched from Android storage');
assert.match(boot,/window\.PocketAndroidDocuments\?\.postMessage\('print:'/);
assert.match(boot,/share-many:'\+JSON\.stringify\(names\)/);
assert.match(boot,/window\.PocketAndroidDocuments\?\.postMessage\('delete-many:'/);

const pdf=boot.slice(boot.indexOf("function eduOpenPrint(mode='save')"),boot.indexOf("function eduAttachPrintAction(bar)"));
assert.ok(pdf.length>1000);
assert.match(pdf,/if\(state==='saved'\)/,'Only a native success event confirms save');
assert.doesNotMatch(pdf,/document\.createElement\('dialog'\)/,'Do not open a second save/print dialog after tapping the reader action');
assert.doesNotMatch(pdf,/dialog\.showModal\(\)/,'No duplicate PDF modal');
assert.match(pdf,/eduPdfExportPending=true/,'Prevent repeated direct export taps');
assert.match(pdf,/window\.pocketEduPrintResult=state=>/,'Native result callback remains wired');
assert.match(pdf,/closeReaderAfterExport\?\.\(\)/,'Only the native saved callback closes the reader');
assert.match(pdf,/mode:mode==='print'\?'print':'save'/,'Printing still saves PDF first through the native bridge');
assert.match(pdf,/window\.PocketAndroidPrint\.postMessage/,'Native bridge remains the source of PDF success');
assert.match(pdf,/PocketAndroidPrint/);
assert.match(boot,/const lesson=root\.querySelector\('\.lit-activity-heading'\)/,'PDF filename includes lesson');
const java=readFileSync(new URL('./android/app/src/main/java/ai/mypocket/mobile/MainActivity.java',import.meta.url),'utf8');
assert.match(java,/new File\(getFilesDir\(\),"documentele_mele"\)/,'Saved files are private native PDFs');
assert.match(java,/notifyEducationPdf\(essayPdf\?"saved:"\+actualPages:"saved"\)/,'Android acknowledges save only after native PDF success, including verified A4 essay sheet count');
assert.match(java,/if\("list"\.equals\(request\)\)listEducationDocuments\(\)/,'Library bridge returns saved files');

console.log('PASS: documents page scrolls; one reader export toolbar; reader closes on confirmed Android save');
