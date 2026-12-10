// Universal exam engine + EN VIII pilot banks (no browser).
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import * as E from './exam_engine.mjs';
import {EXAM_ORDERED_PATHWAYS} from './exam_ordered_pathways.mjs';
import {EXAM_UI_SCRIPT} from './exam_ui.mjs';
assert.match(EXAM_UI_SCRIPT,/function examHubLessonQuiz/,'lesson quiz is serialized for the WebView');
assert.match(EXAM_UI_SCRIPT,/examHubLessonQuiz\(box,ctx\)/,'lesson panel wires the quiz');
assert.match(EXAM_UI_SCRIPT,/Conținut avansat/,'advanced lesson content renders in the hub');

// Grading for every item type.
const single={id:'s',type:'single',chapter:'a',prompt:'p',choices:['x','y','z'],correct:1,points:5};
assert.deepEqual(E.examEngineGrade(single,1),{score:5,max:5,ok:true,answered:true});
assert.equal(E.examEngineGrade(single,0).score,0);assert.equal(E.examEngineGrade(single,null).answered,false);
const multi={id:'m',type:'multi',chapter:'a',prompt:'p',choices:['a','b','c'],correct:[0,2],points:2};
assert.equal(E.examEngineGrade(multi,[2,0]).ok,true);assert.equal(E.examEngineGrade(multi,[0]).ok,false);
const numeric={id:'n',type:'numeric',chapter:'a',prompt:'p',answer:0.4,accept:['2/5','40%'],points:5};
for(const v of ['0,4','0.4','2/5',' 2 / 5 ','40%'])assert.equal(E.examEngineGrade(numeric,v).ok,true,v);
assert.equal(E.examEngineGrade(numeric,'0,5').ok,false);
assert.equal(E.examEngineParseNumber('−3,5'),-3.5);assert.equal(E.examEngineParseNumber('12 cm²'),12);assert.equal(E.examEngineParseNumber('1 1/2'),1.5);assert.ok(Number.isNaN(E.examEngineParseNumber('abc')));
for(const [v,n] of [['0.010 g/s',0.01],['2 cm³/s',2],['−185 kJ/mol',-185],['9.8 m/s²',9.8],['30 µm',30],['50 g/dm³',50],['.4',0.4],['£84',84],['100 °C',100],['2.76 eV',2.76],['200 kPa',200],['5800 K',5800],['0.208 µrad',0.208],['3.73 N/kg',3.73],['25 kV/m',25],['28.3 MeV',28.3]])assert.equal(E.examEngineParseNumber(v),n,'units and decimals: '+v);
const match={id:'t',type:'match',chapter:'a',prompt:'p',pairs:[['a','1'],['b','2'],['c','3'],['d','4']],points:4};
assert.equal(E.examEngineGrade(match,[0,1,2,3]).score,4);assert.equal(E.examEngineGrade(match,[0,1,3,2]).score,2);
const order={id:'o',type:'order',chapter:'a',prompt:'p',sequence:['a','b','c'],points:3};
assert.equal(E.examEngineGrade(order,[0,1,2]).ok,true);assert.equal(E.examEngineGrade(order,[1,0,2]).ok,false);
const open={id:'x',type:'open',chapter:'a',prompt:'p',barem:[{text:'a',points:2},{text:'b',points:3}]};
assert.equal(E.examEngineItemPoints(open),5);assert.equal(E.examEngineGrade(open,[1]).score,3);assert.equal(E.examEngineGrade(open,[0,1,1]).score,5);assert.equal(E.examEngineGrade(open,[]).score,0);

// Estimate (Romanian scale with 10 office points), priorities, spaced repetition, streak.
assert.equal(E.examEngineEstimate(0,90,10),1);assert.equal(E.examEngineEstimate(90,90,10),10);assert.equal(E.examEngineEstimate(45,90,10),5.5);
// Conversion tables (ANCE Moldova style): thresholds on the test total.
{const sc=[[0,1],[1,2],[9,3],[17,4],[25,5],[42,6],[58,7],[74,8],[87,9],[96,10]];assert.equal(E.examEngineScaleGrade(0,100,sc,100),1);assert.equal(E.examEngineScaleGrade(41,100,sc,100),5);assert.equal(E.examEngineScaleGrade(42,100,sc,100),6);assert.equal(E.examEngineScaleGrade(100,100,sc,100),10);assert.equal(E.examEngineScaleGrade(5,10,sc,100),6);assert.equal(E.examEngineScaleGrade(1,0,sc,100),null)}
const pr=E.examEnginePriorities({a:{score:1,max:4},b:{score:4,max:4}},[['a','A'],['b','B'],['c','C']]);
assert.deepEqual(pr.map(p=>[p.id,p.level]),[['a','urgent'],['c','unknown'],['b','strong']]);
const day=86400000,t0=Date.UTC(2026,11,4,12);
let srs=E.examEngineSchedule(undefined,false,t0);assert.equal(srs.box,1);assert.deepEqual(E.examEngineDue({q:srs},t0),['q']);
srs=E.examEngineSchedule(srs,true,t0);assert.equal(srs.box,2);assert.deepEqual(E.examEngineDue({q:srs},t0+2*day),[]);assert.deepEqual(E.examEngineDue({q:srs},t0+3*day),['q']);
srs=E.examEngineSchedule(srs,false,t0);assert.equal(srs.box,1,'A new mistake restarts the item');
const k=x=>E.examEngineDayKey(t0-x*day);assert.equal(E.examEngineStreak([k(0),k(1),k(2),k(4)],t0),3);assert.equal(E.examEngineStreak([k(1),k(2)],t0),2);assert.equal(E.examEngineStreak([k(3)],t0),0);
// Deterministic selection spread over chapters.
const pool=Array.from({length:30},(_,i)=>({id:'i'+i,chapter:'c'+(i%3)}));
const pick=E.examEngineSelect(pool,{count:6,seed:5});assert.equal(pick.length,6);assert.deepEqual([...new Set(pick.map(x=>x.chapter))].length,3);
assert.deepEqual(pick,E.examEngineSelect(pool,{count:6,seed:5}));
assert.ok(E.examEngineSelect(pool,{count:6,seed:5,avoid:pick.map(x=>x.id)}).every(x=>!pick.some(p=>p.id===x.id)),'Recently seen items are avoided');
// The serialized engine is self-contained.
new Function(E.EXAM_ENGINE_SCRIPT+';return examEngineGrade;')();

// Pilot banks: valid, original structure, enough items for repeated mocks.
const catalog=JSON.parse(await readFile('public/education/exams/catalog.json','utf8'));
assert.equal(catalog.schema,'mypocket-exam-catalog/v1');
for(const entry of catalog.banks){
 const bank=JSON.parse(await readFile('public/education/exams/'+entry.file,'utf8'));
 assert.ok(E.examEngineValidBank(bank),entry.file);assert.equal(bank.version,entry.version);assert.equal(bank.items.length,entry.items);
 assert.equal(new Set(bank.items.map(x=>x.id)).size,bank.items.length,'unique ids');
 assert.equal(new Set(bank.items.map(x=>x.prompt+(x.passage||''))).size,bank.items.length,'unique prompts '+entry.file);
 const sections=EXAM_ORDERED_PATHWAYS[bank.country+':'+bank.exam+':'+bank.subject];assert.ok(sections,'official chapter order exists');
 const ids=new Set(sections.map(x=>x[0]));
 for(const item of bank.items){assert.ok(ids.has(item.chapter),item.id+' chapter '+item.chapter);assert.ok(item.explanation&&item.explanation.length>=15,item.id+' explanation');
  if(item.type==='single'){assert.equal(item.choices.length,4,item.id);assert.equal(new Set(item.choices).size,4,item.id+' distinct choices')}
  if(item.passage||item.ref)assert.ok(bank.passages[item.passage||item.ref],item.id+' passage');}
 for(const c of bank.chapters)assert.ok(ids.has(c.id)&&c.lesson.summary.length>60&&c.lesson.keyPoints.length>=3,c.id+' micro-lesson');
 for(const c of bank.chapters){const a=c.lesson.advanced;if(a)assert.ok(Array.isArray(a.points)&&a.points.length>=2&&a.points.every(x=>typeof x==='string'&&x.length>15)&&typeof a.example==='string'&&a.example.length>20,c.id+' advanced lesson block')}
 for(const id of ids)if(id!=='revision')assert.ok(bank.items.filter(x=>x.chapter===id).length>=8,'chapter depth '+id);
 if(bank.simulation.gradeScale){const sc=bank.simulation.gradeScale;assert.ok(bank.simulation.total>0&&sc[0][0]===0&&sc.at(-1)[1]===10&&sc.every((r,i)=>!i||(r[0]>sc[i-1][0]&&r[1]>sc[i-1][1]))&&sc.at(-1)[0]<=bank.simulation.total,entry.file+' conversion table')}
 // Five different mocks must all follow the official structure (exams sat as separate papers: every paper).
 const papers=Array.isArray(bank.simulation.papers)?bank.simulation.papers:null;
 for(const cfg of papers||[bank.simulation]){
  if(papers){const sc=cfg.gradeScale;assert.ok(cfg.minutes>0&&cfg.marks>0&&cfg.total>=cfg.marks&&Array.isArray(sc)&&sc[0][0]===0&&sc.every((r,i)=>!i||r[0]>sc[i-1][0])&&sc.at(-1)[0]<=cfg.total,entry.file+' paper '+cfg.id)}
  for(let seed=1;seed<=5;seed++){
   const sim=E.examEngineBuildSimulation(bank,seed,papers?cfg:undefined);
   assert.equal(sim.length,cfg.parts.reduce((n,p)=>n+p.take,0),entry.file+' mock size '+(cfg.id||''));
   assert.equal(new Set(sim.map(x=>x.id)).size,sim.length);
   const total=sim.reduce((n,x)=>n+E.examEngineItemPoints(x),0);assert.equal(total,papers?cfg.marks:(bank.simulation.total??90),entry.file+' mock total '+(cfg.id||''));
   for(const p of cfg.parts)assert.ok(sim.filter(x=>x.simPart===p.id).every(x=>!p.types||p.types.includes(x.type)));
   if(papers){for(const p of cfg.parts.filter(p=>p.passage)){const linked=[...new Set(sim.filter(x=>x.simPart===p.id&&x.passage).map(x=>x.passage))];assert.equal(linked.length,1,'one text per reading part '+p.id);assert.ok(!p.passages||p.passages.includes(linked[0]))}}
   else if(bank.passages){const linked=[...new Set(sim.filter(x=>x.passage).map(x=>x.passage))];assert.equal(linked.length,bank.country==='RO'&&bank.exam==='bac'&&bank.subject==='romanian'?2:1,'coherent reading passages per mock');for(const id of linked)assert.ok(bank.passages[id],'reading passage exists')}
  }
 }
 const diag=E.examEngineDiagnostic(bank.items,[...ids].filter(x=>x!=='revision'),2,3);assert.ok(diag.length>=8&&diag.every(x=>x.type!=='open'));
}
const math=JSON.parse(await readFile('public/education/exams/RO/en8-math.json','utf8'));
for(const type of ['single','numeric','match','order','open'])assert.ok(math.items.some(x=>x.type===type),'math has '+type);
assert.ok(math.items.filter(x=>x.part==='III').every(x=>x.type==='open'&&E.examEngineItemPoints(x)===5),'Subiectul III: 5 points per problem, barem steps');
const ro=JSON.parse(await readFile('public/education/exams/RO/en8-romanian.json','utf8'));
assert.ok(ro.items.filter(x=>x.type==='open'&&x.practiceOnly).every(x=>E.examEngineItemPoints(x)===30),'Legacy practice essays remain 30-point, excluded from the fixed mock');
for(const kind of ['Rezumă','caracteriz','argumentativ','compari'])assert.ok(ro.items.some(x=>x.type==='open'&&x.prompt.includes(kind)||x.type==='open'&&x.explanation.includes(kind)),'essay template '+kind);
for(const meta of catalog.banks){const b=JSON.parse(await readFile('public/education/exams/'+meta.file,'utf8'));const s=b.items.filter(x=>x.type==='single');if(s.length>=8){const h=[0,0,0,0];s.forEach(x=>h[x.correct]++);assert.ok(Math.max(...h)<=s.length*0.5,meta.file+': correct choice position is shuffled '+h)}}
const bacM=JSON.parse(await readFile('public/education/exams/RO/bac-math.json','utf8'));
assert.equal(bacM.simulation.minutes,180,'BAC: 3 hours');
assert.ok(bacM.items.filter(x=>x.part&&x.part!=='I').every(x=>x.type==='open'&&E.examEngineItemPoints(x)===5),'BAC math SII/SIII: 5-point a/b/c barem');
for(let seed=1;seed<=5;seed++){const sim=E.examEngineBuildSimulation(bacM,seed*11);for(const part of ['I','II','III'])assert.equal(sim.filter(x=>String(x.simPart).split('.')[0]===part).reduce((n,x)=>n+E.examEngineItemPoints(x),0),30,'BAC math subiect '+part+' = 30p')}
const bacR=JSON.parse(await readFile('public/education/exams/RO/bac-romanian.json','utf8'));
for(let seed=1;seed<=5;seed++){const sim=E.examEngineBuildSimulation(bacR,seed*13);const pts=id=>sim.filter(x=>x.simPart===id).reduce((n,x)=>n+E.examEngineItemPoints(x),0);
 assert.deepEqual([pts('I.A'),pts('I.B'),pts('II'),pts('III')],[30,20,10,30],'BAC Romanian 30/20/10/30');
 assert.equal(new Set(sim.filter(x=>x.simPart.startsWith('I.')).map(x=>x.passage)).size,1,'I.A and I.B share the unseen text')}
assert.ok(bacR.items.filter(x=>x.part==='III').every(x=>x.barem.filter(b=>b.text.startsWith('Redactare')).reduce((n,b)=>n+b.points,0)===12),'BAC essay: 12 writing points');
// Per-part point distribution of the RO Bacalaureat banks (official structure of each probă).
const partPoints={
 'bac-physics':{'A.I':15,'A.II':15,'A.III':15,'X.I':15,'X.II':15,'X.III':15},
 'bac-chemistry':{'I.A':10,'I.B':10,'I.C':10,'II':30,'III':30},
 'bac-biology':{'I.A':4,'I.B':6,'I.C':10,'I.D':10,'II.A':18,'II.B':12,'III.1':14,'III.2':16},
 'bac-history':{'I':30,'II':30,'III':30},
 'bac-computing':{'I':20,'II.1':28,'II.2':6,'II.3':6,'III.1':10,'III.2':10,'III.3':10},
 'bac-geography':{'I':30,'II.A':10,'II.B':20,'III':30},
 'bac-philosophy':{'I':30,'II':30,'III':30},
 'bac-foreign':{'R':40,'UE':30,'W':20},
 'bac-native':{'I':30,'II':30,'III':30},
 'en8-native':{'I.A':30,'I.B':30,'II':30},
 'MD/en9-math':{P1:3,P2:2,P3:2,P4:5,P5:5,P6:4,P7:5,P8:5,P9:5,P10:4,P11:6,P12:4},
 'MD/en9-history':{I:12,II:23,III:15},
 'MD/bac12-math':{I1:5,I2:5,I3:8,I4:8,I5:8,I6:5,I7:8,I8:8,I9:5,I10a:8,I10b:8,I10c:8,I11:8,I12:8},
 'MD/bac12-romanian':{I1:4,I2:6,I3:5,I4:5,I5:5,I6:6,I7:6,I8:3,I9:4,I10:10,I11:6,I12:20,R:20},
 'MD/bac12-history':{I1:3,I2:2,I3:5,I4:7,I5:7,II1:2,II2:2,II3:5,II4:5,II5:6,III1:7,III2:7,III3:7,IV:35},
 'MD/bac12-biology':{B1:5,B2:6,B3:8,B4:4,B5:4,B6:7,B7:10,B8:11,B9:6,B10:5,B11:4,B12:9,B13:11,B14:10},
 'MD/bac12-chemistry':{C1:5,C2:6,C3:7,C4:6,C5:14,C6:8,C7:6,C8:6,C9:8,C10:12,C11:10,C12:12},
 'MD/bac12-physics':{F1:10,F2:10,F3:10,F4:4,F5:6,F6:5,F7:7,F8:9,F9:9,F10:11,F11:11,F12:8},
 'MD/bac12-geography':{G1:6,G2:6,G3:6,G4:6,G5:6,G6:4,G7:7,G8:6,G9:8,G10:7,G11:8,G12:6,G13:8,G14:8,G15:8},
 'MD/bac12-computing':{I1:9,I2:9,I3:7,II1:9,II2:8,II3:8,II4:7,III1:7,III2:15,III3:8,IV:13},
 'MD/bac12-foreign':{R1:4,R2:2,R3:4,R4:4,R5:6,R6:8,R7:2,W:40,C:30},
 'MD/en9-romanian':{P1:3,P2:2,P3:5,P4:5,P5:6,P6:4,P7:3,P8:2,P9:5,P10:2,P11:4,P12:4,L:5}
};
for(const [name,want] of Object.entries(partPoints)){
 const b=JSON.parse(await readFile('public/education/exams/'+(name.includes('/')?name:'RO/'+name)+'.json','utf8'));
 for(let seed=1;seed<=8;seed++){const sim=E.examEngineBuildSimulation(b,seed*7+3);const got={};for(const x of sim)got[x.simPart]=(got[x.simPart]||0)+E.examEngineItemPoints(x);assert.deepEqual(got,want,name+' part points (seed '+seed+')')}
}
{const b=JSON.parse(await readFile('public/education/exams/RO/bac-physics.json','utf8'));const areas=new Set();for(let seed=1;seed<=12;seed++){const sim=E.examEngineBuildSimulation(b,seed);const x=new Set(sim.filter(i=>i.simPart.startsWith('X.')).map(i=>i.passage));assert.equal(x.size,1,'one second area per mock');areas.add([...x][0]);assert.ok(sim.filter(i=>i.simPart.startsWith('A.')).every(i=>i.chapter==='mechanics'))}assert.ok(areas.size>=2,'second area varies between mocks')}
{const b=JSON.parse(await readFile('public/education/exams/RO/bac-computing.json','utf8'));assert.ok(Object.values(b.passages).every(p=>p.code===true),'pseudocode passages render monospace')}
console.log('PASS exam engine: 6 item types, barem scoring, grade estimate, priorities, spaced repetition, streaks, '+catalog.banks.length+' banks ('+catalog.banks.map(b=>b.exam+'-'+b.subject+' '+b.items).join(' + ')+' items) with valid 100-point mocks');
