// Builds the static exam banks used by the exam hub:
//   public/education/exams/catalog.json
//   public/education/exams/<CC>/<exam>-<subject>.json
// Usage: node scripts/build_exam_banks.mjs --write | --check
import {createHash} from 'node:crypto';
import {mkdir,readFile,readdir,writeFile} from 'node:fs/promises';
import path from 'node:path';
import {examEngineValidBank} from '../exam_engine.mjs';

// Every authoring module in scripts/exam_authoring/ is one bank (sorted for a stable catalog order).
const here=path.dirname(new URL(import.meta.url).pathname);
const SOURCES=(await readdir(path.join(here,'exam_authoring'))).filter(f=>f.endsWith('.mjs')&&!f.startsWith('_')).sort().map(f=>'./exam_authoring/'+f);
const root=path.resolve(path.dirname(new URL(import.meta.url).pathname),'..','public','education','exams');
const mode=process.argv.includes('--write')?'write':'check';
const sha=text=>createHash('sha256').update(text).digest('hex');
// Authors write the correct choice first; the published bank permutes choices
// deterministically per item id so the key is not always "A".
function shuffleChoices(item){
 if((item.type!=='single'&&item.type!=='multi')||!Array.isArray(item.choices))return item;
 const order=item.choices.map((_,i)=>i);let h=sha(item.id);
 for(let i=order.length-1;i>0;i--){if(h.length<8)h=sha(h);const r=parseInt(h.slice(0,8),16);h=h.slice(8);const j=r%(i+1);[order[i],order[j]]=[order[j],order[i]]}
 const choices=order.map(i=>item.choices[i]);const at=old=>order.indexOf(old);
 return {...item,choices,correct:item.type==='single'?at(item.correct):item.correct.map(at).sort((a,b)=>a-b)};
}

const files=[],catalog={schema:'mypocket-exam-catalog/v1',banks:[]};
for(const src of SOURCES){
 const authored=(await import(src)).default;
 const bank={...authored,items:authored.items.map(shuffleChoices)};
 if(!examEngineValidBank(bank))throw Error('invalid bank '+src);
 const ids=new Set();for(const item of bank.items){if(ids.has(item.id))throw Error('duplicate item '+item.id);ids.add(item.id)}
 const body={...bank};delete body.version;
 const version=sha(JSON.stringify(body));
 const file=bank.country+'/'+bank.exam+'-'+bank.subject+'.json';
 files.push([file,JSON.stringify({...body,version},null,1)+'\n']);
 catalog.banks.push({country:bank.country,exam:bank.exam,subject:bank.subject,file,version,items:bank.items.length,title:bank.title});
}
catalog.version=sha(JSON.stringify(catalog.banks));
files.push(['catalog.json',JSON.stringify(catalog,null,1)+'\n']);
let stale=0;
for(const [file,text] of files){
 const target=path.join(root,file);
 if(mode==='write'){await mkdir(path.dirname(target),{recursive:true});await writeFile(target,text)}
 else{let current='';try{current=await readFile(target,'utf8')}catch{}if(current!==text){stale++;console.error('stale: '+file)}}
}
if(stale){console.error('Run: node scripts/build_exam_banks.mjs --write');process.exit(1)}
console.log((mode==='write'?'wrote ':'up to date: ')+files.length+' files · '+catalog.banks.map(b=>b.file+' ('+b.items+')').join(', '));
