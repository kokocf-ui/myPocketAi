// Geography national year packs use the Literature engine: same schema, loader
// ({subject:'geography'}), renderer and shared reader; HG chapters/lesson stages
// switch to the pack only when one exists for the selected country and year.
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {execFileSync} from 'node:child_process';
import {literatureLoadAuthoredCatalog,literatureLoadNationalYear} from './literature_authored_pack_loader.mjs';
import {literatureNationalYearMaterial} from './literature_national_authored_material.mjs';
import {EDUCATION_NATIONAL_SUBJECT_PACKS_SCRIPT} from './education_national_subject_packs.mjs';
execFileSync(process.execPath,['scripts/build_literature_national_packs.mjs','--subject=geography'],{stdio:'pipe'});
const read=p=>readFile(new URL(p,import.meta.url),'utf8');
const catalog=JSON.parse(await read('./public/education/geography/authored/catalog.json'));
assert.ok(catalog.years.length>=1);
const urls=[];
const fetcher=async url=>{urls.push(url);const path=url.replace('/education/','./public/education/');return {ok:true,json:async()=>JSON.parse(await read(path))}};
const {catalog:loaded}=await literatureLoadAuthoredCatalog({subject:'geography',storage:null,fetcher});
assert.equal(urls[0],'/education/geography/authored/catalog.json');
assert.deepEqual([...new Set(loaded.years.map(y=>y.country))].sort(),['AT','DE','ES','FR','GB-ENG','IT','MD','PL','RO']);
// Austria: Geographie 5-8 (Pflichtschule), 9-12 (AHS-Oberstufe), Bachelor Geographie years 1-3 (Uni Wien UA 033 655).
assert.deepEqual(loaded.years.filter(y=>y.country==='AT').map(y=>y.grade).sort(),['10','11','12','5','6','7','8','9','uni-ba-1','uni-ba-2','uni-ba-3']);
// Germany (Hessen G9): Erdkunde Sek I 5-10, Oberstufe 11-13, Bachelor Geographie years 1-3.
assert.deepEqual(loaded.years.filter(y=>y.country==='DE').map(y=>y.grade).sort(),['10','11','12','13','5','6','7','8','9','uni-ba-1','uni-ba-2','uni-ba-3']);
// France: cycle 3 CM1-6e, cycle 4 5e-3e, lycée 2nde-terminale, Licence Géographie L1-L3.
assert.deepEqual(loaded.years.filter(y=>y.country==='FR').map(y=>y.grade).sort(),['1re','2nde','3e','4e','5e','6e','CM1','CM2','terminale','uni-ba-1','uni-ba-2','uni-ba-3']);
// Spain: Ciencias sociales y geografía P1-P6, ESO 1-4, Bachillerato 1-2.
assert.deepEqual(loaded.years.filter(y=>y.country==='ES').map(y=>y.grade).sort(),['B1','B2','ESO1','ESO2','ESO3','ESO4','P1','P2','P3','P4','P5','P6','uni-ba-1','uni-ba-2','uni-ba-3']);
// Poland: classes I-VIII, Liceum L1-L4.
assert.deepEqual(loaded.years.filter(y=>y.country==='PL').map(y=>y.grade).sort(),['I','II','III','IV','L1','L2','L3','L4','V','VI','VII','VIII','uni-ba-1','uni-ba-2','uni-ba-3']);
assert.deepEqual(loaded.years.filter(y=>y.country==='MD').map(y=>y.grade).sort(),['1','10','11','12','2','3','4','5','6','7','8','9','uni-ba-1','uni-ba-2','uni-ba-3']);
assert.deepEqual(loaded.years.filter(y=>y.country==='GB-ENG').map(y=>y.grade).sort(),['Y1','Y10','Y11','Y12','Y13','Y2','Y3','Y4','Y5','Y6','Y7','Y8','Y9']);
// Italy: Geografia primo ciclo P1–P5, middle M1–M3, secondary S1–S5, laurea in Geografia anni 1–3.
assert.deepEqual(loaded.years.filter(y=>y.country==='IT').map(y=>y.grade).sort(),['M1','M2','M3','P1','P2','P3','P4','P5','S1','S2','S3','S4','S5','uni-ba-1','uni-ba-2','uni-ba-3']);
const LANG={AT:'de',RO:'ro',MD:'ro','GB-ENG':'en',DE:'de',FR:'fr',IT:'it',ES:'es',PL:'pl'},LABEL={AT:/Geographie( und wirtschaftliche Bildung| und Wirtschaftskunde| · Bachelor, [123]\. Studienjahr)/,RO:/Geografie/,MD:/Geografie/,'GB-ENG':/Geography/,DE:/Erdkunde|Geographie/,FR:/Géographie/,IT:/Geografia/,ES:/Geografía/,PL:/Geografia/};
for(const entry of loaded.years){
 const RO=entry.country==='RO',lang=LANG[entry.country];
 if(RO&&entry.stage==='beginner')assert.equal(entry.grade,'4','RO Geography starts in grade 4');
 const pack=await literatureLoadNationalYear(entry,lang,{subject:'geography',storage:null,fetcher});
 assert.ok(urls.at(-1).startsWith('/education/geography/authored/'+entry.country+'/'));
 assert.ok(pack.units.length>=2&&Object.keys(pack.chapters).length>=24);
 assert.match(pack.labels[0],LABEL[entry.country]);
 for(const key of Object.keys(pack.chapters)){
  const row=pack.chapters[key][lang];
  if(RO)assert.ok(row.steps.at(-1).startsWith('Greșeala frecventă'));
  const m=literatureNationalYearMaterial({pack,country:entry.country,stage:entry.stage,grade:entry.grade,topicKey:key,mode:'test'});
  assert.ok(m.text.includes(row.answers[4]),'test shows answers');
 }
}
// Literature keeps its own path and storage keys.
const litUrls=[];
await literatureLoadAuthoredCatalog({storage:null,fetcher:async u=>{litUrls.push(u);return {ok:true,json:async()=>JSON.parse(await read('./public/education/literature/authored/catalog.json'))}}});
assert.equal(litUrls[0],'/education/literature/authored/catalog.json');
const index=await read('./index.js');
assert.match(index,/\$\{EDUCATION_NATIONAL_SUBJECT_PACKS_SCRIPT\}/);
assert.match(index,/hgWithNationalYear\(\(\)=>hgOpen\('chapters'\),general\)/,'year tile opens the national pack first');
assert.match(index,/hgRenderNationalChapters\(panel\)/);
assert.match(index,/hgRenderNationalLesson\(panel\)\)\)hgLesson\(panel\)/,'existing lessons stay as fallback');
for(const name of ['hgNationalPackActive','hgWithNationalYear','hgRenderNationalChapters','hgRenderNationalLesson'])
 assert.ok(EDUCATION_NATIONAL_SUBJECT_PACKS_SCRIPT.includes('function '+name+'('));
new Function(EDUCATION_NATIONAL_SUBJECT_PACKS_SCRIPT);
console.log('PASS Geography national packs:',loaded.years.map(y=>y.grade).join(', '),'— Literature engine, shared reader, generic fallback kept');
