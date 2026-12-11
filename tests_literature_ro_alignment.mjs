// Offline content/integration regression. No AI or external requests.
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import vm from 'node:vm';
import {RO_LITERATURE_STUDY as lessons,RO_BAC_CANONICAL_AUTHORS as authors} from './scripts/exam_authoring/_ro_literature_study.mjs';
import {RO_FRAGMENTS} from './scripts/exam_authoring/_ro_fragments.mjs';
import {RO_LITERATURE_ALIGNMENT as data,EXAM_RO_LITERATURE_SCRIPT,examRoLiteratureContext as context,examRoLiteratureText} from './exam_ro_literature_alignment.mjs';
import {literatureNationalYearMaterial} from './literature_national_authored_material.mjs';
const j={country:'RO',exam:'bac',subject:'romanian',track:'real',session:2026};
assert.equal(authors.length,17);assert.equal(new Set(authors).size,17);
for(const a of ['Marin Preda','Nichita Stănescu','Marin Sorescu','Titu Maiorescu','Eugen Lovinescu'])assert.ok(authors.includes(a));
assert.equal(context({...j,country:'MD'}),null);
assert.equal(context({...j,subject:'math'}),null);
assert.equal(context(j).verifiedSession,true);
assert.equal(context({...j,session:2027}).verifiedSession,true);
assert.equal(context({...j,session:2028}).verifiedSession,false);
assert.equal(context({...j,track:'umanist'}).profile,'human');
assert.equal(context({...j,track:'secție cu predare în limba maghiară'}).profile,null);
assert.deepEqual(context({...j,topic:'literary'}).lessons.map(r=>r.id),['moara','luceafarul']);
for(const topic of ['reading','writing','unknown'])assert.deepEqual(context({...j,topic}).lessons,[]);
assert.deepEqual(context({...j,exam:'en8',topic:'reading'}).lessons.map(r=>r.id),['goe','ciresele']);
assert.deepEqual(context({...j,exam:'en8',topic:'grammar'}).lessons,[]);
assert.deepEqual(context({...j,exam:'university-course'}).lessons.map(r=>r.id),['focalizare','citare']);
for(const row of lessons){
 assert.equal(row.test.length,5);assert.equal(row.answers.length,5);assert.equal(row.exercises.length,5);
 assert.equal(row.provenance.kind,'literary');assert.match(row.provenance.source,/^https:\/\/ro\.wikisource\.org\//);
 const fragment=Object.values(RO_FRAGMENTS).find(f=>f.author===row.provenance.author&&f.work===row.provenance.work&&f.text.replaceAll('\\n','\n')===row.sample);
 assert.ok(fragment,'sample must be an attributed corpus excerpt: '+row.id);
 assert.ok(!row.sample.includes('\\n'),'No literal escaped line breaks in rendered text');
 // Every quoted prose phrase in the analysis must occur in the selected excerpt.
 // Slash joins successive verse lines in conventional quotation.
 const normal=s=>s.normalize('NFC').toLowerCase().replace(/\s*\/\s*/g,' ').replace(/\s+/g,' ').trim();
 for(const quoted of row.worked.matchAll(/„([^”]+)”/g))assert.ok(normal(row.sample).includes(normal(quoted[1])),row.id+': unsupported quotation '+quoted[1]);
 const text=examRoLiteratureText(row);assert.ok(text.includes(row.sample));assert.ok(text.includes(row.provenance.source));
 assert.match(text,/nu subiect sau barem oficial/);
}
for(const [grade,stage,part,id] of data.nationalTargets){
 const pack=JSON.parse(await readFile('public/education/literature/authored/RO/ro-'+grade+'.json','utf8'));
 pack.language=pack.sourceLanguage;
 const key='eu-year-ro-'+stage+'-'+grade+'-'+part,row=pack.chapters[key].ro,guide=lessons.find(r=>r.id===id);
 assert.equal(row.sample,guide.sample);assert.deepEqual(row.provenance,guide.provenance);
 assert.deepEqual(row.alignment.requirements,guide.requirements);
 for(const mode of ['lesson','examples','test','exercises']){
  const m=literatureNationalYearMaterial({pack,country:'RO',stage,grade,topicKey:key,mode});
  assert.ok(m.text.includes('Fragment autentic — '+row.provenance.author));
  assert.ok(m.text.includes(row.provenance.source));assert.ok(m.text.includes(row.sample));
 }
}
for(const row of lessons){assert.ok(!EXAM_RO_LITERATURE_SCRIPT.includes(row.sample),'Excerpts must stay in versioned packs');assert.ok(!EXAM_RO_LITERATURE_SCRIPT.includes(row.worked),'Analysis must stay in versioned packs')}
const sandbox={literatureLoadAuthoredCatalog:async()=>({catalog:JSON.parse(await readFile('public/education/literature/authored/catalog.json','utf8'))}),literatureLoadNationalYear:async entry=>{
 const pack=JSON.parse(await readFile('public/education/literature/authored/RO/ro-'+entry.grade+'.json','utf8'));return {...pack,language:'ro'};
}};vm.createContext(sandbox);vm.runInContext(EXAM_RO_LITERATURE_SCRIPT,sandbox);
assert.equal(sandbox.examRoLiteratureContext(j).profile,'real');
const loaded=await sandbox.examRoLiteratureLoad(lessons.map(r=>r.id));
for(const row of loaded){const guide=lessons.find(r=>r.id===row.id);assert.equal(row.title,guide.title);assert.equal(row.worked,guide.worked);assert.equal(row.sample,guide.sample)}
await assert.rejects(sandbox.examRoLiteratureLoad(['unknown']),/Unmapped study/);
assert.equal(sandbox.examRoLiteratureText(lessons[0]),examRoLiteratureText(lessons[0]));
const bank=JSON.parse(await readFile('public/education/exams/RO/bac-romanian.json','utf8'));
assert.equal(bank.curriculum.referenceSession,2027);assert.deepEqual(bank.curriculum.canonicalAuthors,authors);
assert.equal(bank.curriculum.coverage,'scoped-training-two-papers');assert.equal(bank.items.length,159);
assert.doesNotMatch(bank.notice,/autorii de la eseu diferă/);
console.log('PASS RO Literature alignment: 17 canonical authors, 6 authentic-excerpt guides, exact quotations, 7 installed lessons, topic/profile/session guards, explicit gaps and paged-reader text');
