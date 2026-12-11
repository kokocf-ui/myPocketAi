// Offline 2027 evidence/context and fixed EN/BAC paper regressions. No network or AI.
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import vm from 'node:vm';
import {examEngineBuildSimulation as build,examEngineItemPoints as points,examEngineGrade as grade,EXAM_ENGINE_SCRIPT} from './exam_engine.mjs';
import {examBibliographyContext as bibliography} from './exam_bibliography.mjs';
import {RO_LITERATURE_STUDY} from './scripts/exam_authoring/_ro_literature_study.mjs';
const bank=JSON.parse(await readFile('public/education/exams/RO/en8-romanian.json','utf8'));
assert.equal(bank.curriculum.referenceSession,2027);
assert.equal(bank.curriculum.coverage,'partial');
assert.equal(bank.items.length,128);
assert.equal(bank.simulation.minutes,120);assert.equal(bank.simulation.office,10);
assert.equal(bank.simulation.papers.length,2,'Two fixed EN papers, both authored');
const expected=[2,2,2,2,6,6,6,6,6,2,2,2,2,6,6,6,6,20];
const sandbox={};vm.createContext(sandbox);vm.runInContext(EXAM_ENGINE_SCRIPT,sandbox);
for(const [pi,paperCfg,passageKey] of [[0,bank.simulation.papers[0],'en2027-pair'],[1,bank.simulation.papers[1],'en2027-pair-b']]){
 for(const seed of [1,2,77,99999]){
  const items=build(bank,seed,paperCfg);
  assert.equal(items.length,18);assert.deepEqual(items.map(points),expected);
  assert.equal(new Set(items.map(x=>x.id)).size,18);
  assert.equal(items.reduce((s,x)=>s+points(x),0)+bank.simulation.office,100);
  for(const [part,take,total] of [['I.A',9,38],['I.B',8,32],['II',1,20]]){
   const rows=items.filter(x=>x.simPart===part);assert.equal(rows.length,take);assert.equal(rows.reduce((s,x)=>s+points(x),0),total);
  }
  assert.ok(items.every(x=>x.passage===passageKey&&!x.practiceOnly));
  assert.deepEqual(items.map(x=>x.id),build(bank,1,paperCfg).map(x=>x.id),'Fixed papers, not claimed as random variants');
  assert.equal(JSON.stringify(sandbox.examEngineBuildSimulation(bank,seed,paperCfg)),JSON.stringify(items),'Production serialized engine keeps authored order');
  for(const item of items){
   const full=item.type==='single'?item.correct:item.barem.map((_,i)=>i);
   assert.equal(grade(item,full).score,points(item));
   if(item.type==='open')assert.equal(grade(item,[]).score,0);
  }
 }
}
const pair=bank.passages['en2027-pair'];
assert.equal(pair.kind,'mixed');assert.deepEqual(pair.components.map(x=>x.kind),['literary','training']);
assert.ok(pair.text.includes(RO_LITERATURE_STUDY.find(x=>x.id==='goe').sample));
assert.match(pair.text,/TEXTUL 2.*original/);
assert.ok(!pair.text.includes('Caise cu ceapă'),'The reviewed model texts are linked, not reprinted or imitated');
const pairB=bank.passages['en2027-pair-b'];
assert.equal(pairB.kind,'mixed');assert.deepEqual(pairB.components.map(x=>x.kind),['literary','training']);
assert.ok(pairB.text.includes('Bubico')&&pairB.components[0].work==='Bubico','Second paper quotes the authentic public-domain Bubico');
assert.match(pairB.text,/TEXTUL 2 — Muzeul din sertar\. Text explicativ original/);
assert.ok(!pairB.text.includes('Caise cu ceapă'));
const rows=build(bank,1,bank.simulation.papers[0]);
assert.match(rows[6].prompt,/Compară.*30 de cuvinte/);assert.match(rows[6].explanation,/citarea nu este obligatorie/);
assert.match(rows[7].prompt,/50–100/);assert.match(rows[8].prompt,/50–100/);
const essay=rows.at(-1);assert.match(essay.prompt,/150 de cuvinte/);
assert.equal(essay.barem.slice(0,12).reduce((s,r)=>s+r.points,0),12);
assert.equal(essay.barem.slice(12).reduce((s,r)=>s+r.points,0),8);
assert.ok(essay.barem.slice(12).every(r=>/150 de cuvinte.*dezvoltă/.test(r.text)),'Writing gate remains visible for manual marking');
const rowsB=build(bank,1,bank.simulation.papers[1]);
assert.match(rowsB[0].prompt,/Completează: călătorul urcă în tren/);
assert.match(rowsB[0].choices[rowsB[0].correct],/nouă ceasuri și nouă minute/,'Second paper starts from the Bubico timing');
assert.match(rowsB[6].prompt,/Compară.*30 de cuvinte/);
assert.match(rowsB.at(-1).prompt,/Bubico/);
assert.equal(rowsB.at(-1).barem.slice(0,12).reduce((s,r)=>s+r.points,0),12);
assert.equal(rowsB.at(-1).barem.slice(12).reduce((s,r)=>s+r.points,0),8);
assert.match(bank.notice,/autoevaluate/);
const broken=structuredClone(bank);broken.simulation.parts[0].itemIds[0]='unknown';
assert.throws(()=>build(broken,1),/Invalid fixed-paper item/);
const duplicate=structuredClone(bank);duplicate.simulation.parts[0].itemIds[1]=duplicate.simulation.parts[0].itemIds[0];
assert.throws(()=>build(duplicate,1),/Invalid fixed-paper item/);
const short=structuredClone(bank);short.simulation.parts[0].take=8;assert.throws(()=>build(short,1),/Invalid fixed-paper size/);
const wrongPart=structuredClone(bank);wrongPart.simulation.parts[0].itemIds[0]=bank.simulation.parts[1].itemIds[0];
assert.throws(()=>build(wrongPart,1),/Invalid fixed-paper item/);
const base={country:'RO',exam:'bac',subject:'romanian',session:2027};
for(const [track,own,other] of [['real','real','human'],['umanist','human','real']]){
 const ctx=bibliography({...base,track});assert.equal(ctx.hasSessionMismatch,false);
 assert.ok(ctx.resources.some(r=>r.id==='bac-'+own+'-model-2027'));
 assert.ok(!ctx.resources.some(r=>r.id==='bac-'+other+'-model-2027'));
}
assert.equal(bibliography({...base,exam:'en8'}).hasSessionMismatch,false);
assert.equal(bibliography({...base,session:2028}).hasSessionMismatch,true);
assert.ok(!bibliography({...base,exam:'en8',subject:'math'}).resources.some(r=>r.id==='en-model-ro-2027'));
const bac=JSON.parse(await readFile('public/education/exams/RO/bac-romanian.json','utf8'));
assert.equal(bac.items.length,159);assert.equal(bac.passages['bac2027-goe'].kind,'literary');assert.ok(bac.passages['bac2027-goe'].text.includes(RO_LITERATURE_STUDY.find(x=>x.id==='goe').sample));assert.equal(bac.curriculum.simulationStructureSession,2027);
assert.equal(bac.passages['bac2027-moara'].kind,'literary');
assert.ok(bac.passages['bac2027-moara'].text.includes(RO_LITERATURE_STUDY.find(x=>x.id==='moara').sample),'Second BAC paper quotes the authentic Moara cu noroc incipit');
assert.equal(bac.passages['bac2027-writing-b'].kind,'training');
for(const [profile,own] of [['real','real'],['human','human']]){
 const cfg=bac.simulation.profiles[profile];assert.equal(cfg.minutes,180);assert.equal(cfg.office,10);
 assert.equal(cfg.papers.length,2,profile+' has two fixed papers');
 for(const [vi,paperCfg,essayPattern,textPattern] of [
  [0,cfg.papers[0],profile==='real'?/Tudor Arghezi/:/personaj într-o dramă/,'bac2027-goe'],
  [1,cfg.papers[1],profile==='real'?/George Bacovia/:/comedie/,'bac2027-moara']]){
  for(const seed of [1,7,999]){
   const paper=build(bac,seed,paperCfg);assert.equal(paper.length,8);
   assert.deepEqual(paper.map(points),[6,6,6,6,6,20,10,30]);
   assert.match(paper.at(-1).prompt,essayPattern);assert.equal(paper.at(-1).passage,undefined,'Studied-work essay must not show the unseen text from I');assert.equal(paper[6].passage,textPattern);assert.ok(paper.every(x=>!x.practiceOnly));
   assert.equal(paper.reduce((n,x)=>n+points(x),0)+paperCfg.office,100);
   const arg=paper[5];assert.equal(arg.barem.slice(0,14).reduce((n,b)=>n+b.points,0),14);
   assert.equal(arg.barem.slice(14).reduce((n,b)=>n+b.points,0),6);
   assert.equal(paper[6].barem.slice(0,6).reduce((n,b)=>n+b.points,0),6);
   const es=paper.at(-1);assert.equal(es.barem.filter(x=>x.text.startsWith('Redactare')).reduce((n,b)=>n+b.points,0),12);
   for(const item of paper)assert.equal(grade(item,item.barem.map((_,i)=>i)).score,points(item));
  }
 }
 assert.equal(cfg.parts.flatMap(p=>p.itemIds).length,8,'Default mock keeps one authored paper');
 assert.equal(new Set(cfg.papers.flatMap(p=>p.parts.flatMap(pt=>pt.itemIds))).size,16,'The two papers share no task IDs');
}
const humanItem=build(bac,3,bac.simulation.profiles.human).at(-1);
for(const [ticks,expected] of [[[],0],[[0],1],[[0,1],1],[[0,1,2],3],[[0,1,2,3,4],3],[[0,1,2,3,4,5],6]])assert.equal(grade(humanItem,ticks).score,expected,'Status uses official 0/1/3/6 bands');
const humanItemB=build(bac,3,bac.simulation.profiles.human.papers[1]).at(-1);
for(const [ticks,expected] of [[[],0],[[0],1],[[0,1,2],3],[[0,1,2,3,4,5],6]])assert.equal(grade(humanItemB,ticks).score,expected,'Second human paper keeps the 0/1/3/6 status bands');
assert.equal(JSON.stringify(sandbox.examEngineBuildSimulation(bac,5,bac.simulation.profiles.human)),JSON.stringify(build(bac,5,bac.simulation.profiles.human)));
assert.equal(sandbox.examEngineGrade(humanItem,[0,1,2,3,4]).score,3,'Serialized grader preserves fixed bands');
assert.ok(sandbox.examEngineValidBank(bac));
for(const groups of [[{indices:[0,0],allowed:[0,2]}],[{indices:[9999],allowed:[0,1]}],[{indices:[0],allowed:[1]}]]){
 const invalid=structuredClone(bac);invalid.items.find(x=>x.id===humanItem.id).rubricGroups=groups;
 assert.equal(sandbox.examEngineValidBank(invalid),false,'Invalid rubric grouping is rejected');
}
assert.equal(bac.authorGuides.length,17);
assert.deepEqual(new Set(bac.authorGuides.map(x=>x.author)),new Set(bac.curriculum.canonicalAuthors));
for(const guide of bac.authorGuides){
 assert.equal(guide.kind,'original-commentary');assert.equal(guide.test.length,5);assert.equal(guide.answers.length,5);
 assert.equal(guide.evidence.length,2);assert.ok(guide.theory.length>220&&guide.worked.length>500);assert.ok(!guide.sample,'Commentary must not be passed off as an authentic excerpt');
}
for(const subject of ['math','physics','chemistry','biology','history','geography','computing','philosophy','foreign']){
 const ctx=bibliography({...base,subject});assert.ok(ctx.resources.some(r=>r.id==='bac-subject-'+subject));assert.equal(ctx.hasSessionMismatch,false);
}
console.log('PASS RO 2027: two coherent 18-task EN papers (38+32+20+10, 120 minutes, authentic excerpt + original text each), four 8-task BAC profile papers (2 per profile) with 30+20+10+30+10, fixed marking bands, 17 author guides and nine subject programmes; no network/AI');
