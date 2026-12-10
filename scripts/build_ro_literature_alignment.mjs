// Install the same source-backed study material into the existing national
// lessons; preserve their keys, titles, units and other, unrelated lessons.
// Run --write, then build_literature_national_packs.mjs --write to refresh hashes.
import {readFile,writeFile} from 'node:fs/promises';
import {RO_LITERATURE_ALIGNMENT as data} from '../exam_ro_literature_alignment.mjs';
const write=process.argv.includes('--write');
const groups=new Map();
for(const [grade,stage,suffix,id] of data.nationalTargets){
 const file='public/education/literature/authored/RO/ro-'+grade+'.json';
 if(!groups.has(file))groups.set(file,JSON.parse(await readFile(file,'utf8')));
 const pack=groups.get(file),key='eu-year-ro-'+stage+'-'+grade+'-'+suffix;
 const old=pack.chapters[key]?.ro,guide=data.lessons.find(r=>r.id===id);
 if(!old||!guide)throw Error('missing alignment target '+key);
 const {id:unused,requirements,...content}=guide;
 const expected={...old,...content,title:old.title,alignment:{studyId:id,studyTitle:guide.title,requirements,scope:'partial-fragment-study'}};
 if(!write&&JSON.stringify(old)!==JSON.stringify(expected))throw Error('stale real-work lesson '+key+'; run --write and refresh national catalog');
 pack.chapters[key].ro=expected;
}
if(write)for(const [file,pack] of groups)await writeFile(file,JSON.stringify(pack)+'\n');
console.log((write?'Updated':'PASS')+' RO Literature alignment: '+data.nationalTargets.length+' lessons in '+groups.size+' packs; unrelated lessons unchanged');
