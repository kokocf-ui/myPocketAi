// Offline, no network or AI. Requires a local C++17 compiler (CXX or g++).
// Compile the EXACT code delivered to pupils, not a separate reimplementation.
import assert from 'node:assert/strict';
import {readFile,mkdtemp,writeFile,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
import {examEngineBuildSimulation,examEngineItemPoints,examEngineGrade} from './exam_engine.mjs';
const bank=JSON.parse(await readFile('public/education/exams/RO/bac-computing.json','utf8'));
const item=id=>{const q=bank.items.find(q=>q.id==='ro-bac-i-'+id);assert.ok(q,id);return q};
const sumEven=n=>[...String(n)].map(Number).filter(d=>d%2===0).reduce((a,b)=>a+b,0);
assert.equal(item('a1b').answer,Array.from({length:900},(_,i)=>i+100).find(n=>sumEven(n)===0));
assert.equal(examEngineGrade(item('a1b'),'100').ok,true);
assert.equal(examEngineGrade(item('a1b'),'111').ok,false,'111 is possible, but is not the minimum');
const gcd=(a,b)=>b?gcd(b,a%b):a;
assert.equal(item('a2b').answer,Array.from({length:90},(_,i)=>i+10).filter(b=>gcd(15,b)===5).at(-1));
const divisors=n=>Array.from({length:n},(_,i)=>i+1).filter(d=>n%d===0).length;
const countThree=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i).filter(n=>divisors(n)===3).length;
const answers={t25:sumEven(100),t26:1,t27:countThree(4,49),t28:1,t29:3,t30:2,t31:3,t32:23};
for(const [id,answer] of Object.entries(answers))assert.equal(item(id).answer,answer,id);
assert.equal(bank.items.length,66);
for(let seed=1;seed<=100;seed++){
 const sim=examEngineBuildSimulation(bank,seed);
 assert.equal(sim.reduce((s,q)=>s+examEngineItemPoints(q),0),90);
 assert.deepEqual([...new Set(sim.filter(q=>q.passage).map(q=>q.passage))].length,1);
 assert.ok(sim.every(q=>!/^ro-bac-i-t/.test(q.id)),'practice-only additions do not enter mocks');
}
const dir=await mkdtemp(path.join(tmpdir(),'pocket-ro-bac-'));
let runs=0,compiled=0;
const norm=s=>String(s).trim().replace(/\s+/g,' ');
try{
 for(const q of bank.items.filter(q=>q.referenceCode)){
  const id=q.id.replace('ro-bac-i-','');
  let code=q.referenceCode;
  if(id==='iii-digits')code='#include <iostream>\nusing namespace std;\n'+code+'\nint main(){int n; while(cin>>n) cout<<nrpare(n)<<" ";}';
  if(id==='iii-three')code='#include <iostream>\nusing namespace std;\n'+code+'\nint main(){int a,b; while(cin>>a>>b) cout<<trei(a,b)<<" ";}';
  if(id==='ii-struct')code=code.replace('    return 0;','    cout<<p[0].pret;\n    return 0;'); // observe the requested modification
  const src=path.join(dir,id+'.cpp'),exe=path.join(dir,id);
  await writeFile(src,code);
  execFileSync(process.env.CXX||'g++',['-std=c++17','-Wall','-Wextra','-pedantic',src,'-o',exe],{stdio:'pipe',timeout:15000});compiled++;
  const run=async(input,expected,file=false)=>{
   if(file)await writeFile(path.join(dir,'bac.txt'),input);
   const out=execFileSync(exe,[],{cwd:dir,input:file?'':input,encoding:'utf8',timeout:3000});
   assert.equal(norm(out),norm(expected),id+' input='+JSON.stringify(input));runs++;
  };
  if(id==='a1c')for(const n of [0,100,111,52381,24680,999999999])await run(String(n),sumEven(n));
  if(id==='a2c')for(const [a,b] of [[24,36],[7,7],[1,99],[95,15],[17,19]])await run(`${a} ${b}`,gcd(a,b));
  if(id==='a3c')for(let n=2;n<=100;n++)await run(String(n),divisors(n)===2?'DA':'NU');
  if(id==='ii-struct')await run('','10');
  if(id==='ii-string')for(const [s,out] of [['bacalaureat','bAcAlAUrEAt'],['aeiou','AEIOU'],['bcdf','bcdf'],['a','A']])await run(s,out);
  if(id==='ii-matrix')for(const n of [2,3,20])await run(String(n),Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?0:i<j?1:2).join(' ')).join('\n'));
  if(id==='ii-count')for(const a of [[1,2],[-2,-1],[7,7],[2147483647,-2147483648],Array(50).fill(2147483647),[0,0,-1,1]]){
   const sum=a.reduce((s,x)=>s+BigInt(x),0n);await run(a.length+'\n'+a.join(' '),a.filter(x=>BigInt(x)*BigInt(a.length)>sum).length);
  }
  if(id==='iii-digits'){
   const ns=[0,24051,1000000000,...Array.from({length:1000},(_,i)=>i)];
   await run(ns.join(' '),ns.map(n=>[...String(n)].filter(d=>Number(d)%2===0).length).join(' '));
  }
  if(id==='iii-three'){
   const ranges=[[1,1],[1,30],[4,49],[16,16],[49,49],...[1,7,13,25,63].map(a=>[a,a+40])];
   await run(ranges.flat().join(' '),ranges.map(([a,b])=>countThree(a,b)).join(' '));
   await run('1 1000000',168); // primes <=1000, squares <=10^6
  }
  if(id==='iii-words')for(const [s,out] of [['ana are o cana rosie','ana\no'],['are cana','nu exista'],['a','a'],['a'.repeat(100),'a'.repeat(100)]])await run(s,out);
  if(id==='iii-columns')for(const [s,out] of [['2 3\n2 3 4\n6 8 10','1 3'],['2 2\n1 3\n2 4','nu exista'],['2 2\n0 0\n0 0','1 2']])await run(s,out);
  if(id==='iii-freq')for(const [s,out] of [['5 2 5 2 9','2 5'],['',''],['1 100 1 100','1 100'],['1 2 3','']])await run(s,out,true);
  if(id==='iii-even')for(const [s,out] of [['2 4 1 0 6 8',3],['',0],['1 3 5',0],['0',1],[Array(10000).fill(2).join(' '),10000]])await run(s,out,true);
 }
 assert.equal(compiled,13,'all published code examples compiled');
 console.log(`PASS RO BAC computing: corrected minimum, 8 new practice items, 100 mocks, ${compiled} compiled references, ${runs} executions (including 1003 digit cases)`);
}finally{await rm(dir,{recursive:true,force:true})}
