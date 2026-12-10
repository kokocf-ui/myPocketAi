// Computing (Informatics) national year packs use the Literature engine: same
// schema, loader ({subject:'computing'}), renderer and shared reader. The
// Computing module opens the pack first (grade → track → chapters → lesson)
// and keeps the existing branches/chapters as fallback and as extra topics.
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {execFileSync} from 'node:child_process';
import {literatureLoadAuthoredCatalog,literatureLoadNationalYear} from './literature_authored_pack_loader.mjs';
import {literatureNationalYearMaterial} from './literature_national_authored_material.mjs';
import {COMPUTING_NATIONAL_PACKS_SCRIPT} from './computing_national_packs.mjs';
import {COMPUTING_UI_SCRIPT} from './computing_ui.mjs';
execFileSync(process.execPath,['scripts/build_literature_national_packs.mjs','--subject=computing'],{stdio:'pipe'});
const read=p=>readFile(new URL(p,import.meta.url),'utf8');
const catalog=JSON.parse(await read('./public/education/computing/authored/catalog.json'));
assert.ok(catalog.years.length>=1);
const urls=[];
const fetcher=async url=>{urls.push(url);const path=url.replace('/education/','./public/education/');return {ok:true,json:async()=>JSON.parse(await read(path))}};
const {catalog:loaded}=await literatureLoadAuthoredCatalog({subject:'computing',storage:null,fetcher});
assert.equal(urls[0],'/education/computing/authored/catalog.json');
const allowed={lower:['5','6','7','8'],medium:['9','10','11','12','tic-9','tic-10','tic-11','tic-12'],advanced:['uni-ba-1','uni-ba-2','uni-ba-3']};
assert.deepEqual([...new Set(loaded.years.map(y=>y.country))].sort(),['AT','DE','ES','FR','GB-ENG','IT','MD','PL','RO']);
// Austria: Digitale Grundbildung 5-8 (Pflicht), Informatik 5. Klasse AHS-Oberstufe (9. Schulstufe), Bachelor Informatik 1-3.
assert.deepEqual(loaded.years.filter(y=>y.country==='AT').map(y=>y.grade).sort(),['5','6','7','8','9','uni-ba-1','uni-ba-2','uni-ba-3']);
// Germany (Hessen): Informatik only Wahlpflicht in Sek I → Oberstufe 11-13 + Bachelor Informatik 1-3.
assert.deepEqual(loaded.years.filter(y=>y.country==='DE').map(y=>y.grade).sort(),['11','12','13','uni-ba-1','uni-ba-2','uni-ba-3']);
// France: SNT 2nde, NSI 1re/Terminale + Licence Informatique L1-L3.
assert.deepEqual(loaded.years.filter(y=>y.country==='FR').map(y=>y.grade).sort(),['1re','2nde','terminale','uni-ba-1','uni-ba-2','uni-ba-3']);
// Spain: Informática ESO 1-4, Bachillerato 1-2.
assert.deepEqual(loaded.years.filter(y=>y.country==='ES').map(y=>y.grade).sort(),['B1','B2','ESO1','ESO2','ESO3','ESO4','uni-ba-1','uni-ba-2','uni-ba-3']);
// Poland: Informática I-VIII, Liceum L1-L4.
assert.deepEqual(loaded.years.filter(y=>y.country==='PL').map(y=>y.grade).sort(),['I','II','III','IV','L1','L2','L3','L4','V','VI','VII','VIII','uni-ba-1','uni-ba-2','uni-ba-3']);
assert.deepEqual(loaded.years.filter(y=>y.country==='MD').map(y=>y.grade).sort(),['1','10','11','12','2','3','4','5','6','7','8','9','uni-ba-1','uni-ba-2','uni-ba-3']);
assert.deepEqual(loaded.years.filter(y=>y.country==='GB-ENG').map(y=>y.grade).sort(),['Y1','Y10','Y11','Y2','Y3','Y4','Y5','Y6','Y7','Y8','Y9']);
// Italy: Tecnologia e informatica across all grades — P1-P5 (primo ciclo), M1-M3, S1-S5 (licei), Laurea in Informatica anni 1-3.
assert.deepEqual(loaded.years.filter(y=>y.country==='IT').map(y=>y.grade).sort(),['M1','M2','M3','P1','P2','P3','P4','P5','S1','S2','S3','S4','S5','uni-ba-1','uni-ba-2','uni-ba-3']);
const LANG={RO:'ro',MD:'ro','GB-ENG':'en',DE:'de',FR:'fr',IT:'it',ES:'es',PL:'pl',AT:'de'},LABEL={RO:/Informatic|TIC/,MD:/Informatic/,'GB-ENG':/Computing/,DE:/Informatik/,FR:/Informatique|Licence|SNT|NSI/,IT:/Informatica/,ES:/Informática/,PL:/Informatyka/,AT:/Informatik|Digitale Grundbildung/};
for(const entry of loaded.years){
 const RO=entry.country==='RO',lang=LANG[entry.country];
 if(RO)assert.ok(allowed[entry.stage]?.includes(entry.grade),'RO Computing starts in grade 5; high school has Informatics and TIC tracks: '+entry.stage+' '+entry.grade);
 const pack=await literatureLoadNationalYear(entry,lang,{subject:'computing',storage:null,fetcher});
 assert.ok(urls.at(-1).startsWith('/education/computing/authored/'+entry.country+'/'));
 assert.ok(pack.units.length>=2&&Object.keys(pack.chapters).length>=24);
 assert.match(pack.labels[0],LABEL[entry.country]);
 for(const key of Object.keys(pack.chapters)){
  const row=pack.chapters[key][lang];
  if(RO)assert.ok(row.steps.at(-1).startsWith('Greșeala frecventă'));
  const m=literatureNationalYearMaterial({pack,country:entry.country,stage:entry.stage,grade:entry.grade,topicKey:key,mode:'test'});
  assert.ok(m.text.includes(row.answers[4]),'test shows answers');
 }
}
const index=await read('./index.js');
assert.match(index,/\$\{COMPUTING_NATIONAL_PACKS_SCRIPT\}\n\$\{COMPUTING_UI_SCRIPT\}/);
assert.match(COMPUTING_UI_SCRIPT,/computingWithNational\(\(\)=>computingOpen\('paths'\)\)/,'grade opens the national pack first, generic branches as fallback');
for(const stage of ['national-tracks','national-chapters','national-lesson'])assert.ok(COMPUTING_UI_SCRIPT.includes("stage==='"+stage+"'"));
assert.match(COMPUTING_UI_SCRIPT,/stage==='paths'\)computingOpen\(COMPUTING_NATIONAL\.pack\?'national-chapters':'levels'\)/);
for(const name of ['computingWithNational','computingOpenNationalYear','computingRenderNationalTracks','computingRenderNationalChapters','computingRenderNationalLesson'])
 assert.ok(COMPUTING_NATIONAL_PACKS_SCRIPT.includes('function '+name+'('));
assert.match(COMPUTING_NATIONAL_PACKS_SCRIPT,/literatureLoadAuthoredCatalog\(\{subject:'computing'\}\)/);
assert.match(COMPUTING_NATIONAL_PACKS_SCRIPT,/eduNationalShowMaterial\(row\.title,material\.text,out,pack\.language\)/,'shared reader');
new Function(COMPUTING_NATIONAL_PACKS_SCRIPT);
console.log('PASS Computing national packs:',loaded.years.map(y=>y.grade).join(', '),'— Literature engine, shared reader, generic branches kept');
