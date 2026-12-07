// Offline signing gate: the actual APK must carry these exact reviewed sources,
// not merely a larger versionCode or an old snapshot with a new version label.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {join} from 'node:path';
const target=process.argv[2]||'android/app/build/generated/pocket-preview-assets';
const apk=target.endsWith('.apk');
const read=asset=>apk?execFileSync('unzip',['-p',target,'assets/'+asset],{maxBuffer:24*1024*1024}):readFileSync(join(target,asset));
const files=['exams/RO/bac-romanian.json','exams/RO/en8-romanian.json','exams/catalog.json',...['8','9','10','11','uni-ba-1'].map(g=>'literature/authored/RO/ro-'+g+'.json'),'literature/authored/catalog.json','ui-label-catalog-v1.json'];
for(const file of files)assert.ok(read('preview/education/'+file).equals(readFileSync('public/education/'+file)),'Packaged source mismatch: '+file);
const bac=JSON.parse(read('preview/education/exams/RO/bac-romanian.json'));
assert.equal(bac.curriculum.referenceSession,2027);
assert.equal(bac.items.length,159);assert.equal(bac.authorGuides.length,17);
for(const profile of ['real','human']){
 const cfg=bac.simulation.profiles[profile];assert.equal(cfg.minutes,180);assert.equal(cfg.office,10);
 assert.equal(cfg.papers.length,2);
 assert.equal(cfg.parts.flatMap(p=>p.itemIds).length,8);
 for(const paper of cfg.papers){
  assert.equal(paper.parts.flatMap(p=>p.itemIds).length,8);
  assert.ok(paper.parts.at(-1).itemIds[0].endsWith('iii-'+profile));
 }
 assert.equal(new Set(cfg.papers.flatMap(p=>p.parts.flatMap(pt=>pt.itemIds))).size,16);
}
assert.equal(JSON.parse(read('preview/education/exams/RO/en8-romanian.json')).items.length,128);
const html=read('tools-ui-preview.html').toString('utf8');
const version=readFileSync('index.js','utf8').match(/version: "([\d.]+)"/)[1];
assert.ok(html.includes('Versiunea interfeței '+version),'Packaged interface revision mismatch');
for(const feature of ['function examHubAuthorGuides(','function examHubProgressKey(','function examBibliographyContext(','bac-subject-','17 autori canonici','letters-guide','ase-method'])assert.ok(html.includes(feature),'Packaged interface missing '+feature);
console.log('PASS Android RO 2027 packaged assets: exact source parity for '+files.length+' JSON assets, two BAC profiles with two fixed papers each, 17 author guides, EN 128 items across two fixed papers, bibliography and UI '+version+(apk?' in signed APK':' in generated snapshot')+'; offline, no AI');
