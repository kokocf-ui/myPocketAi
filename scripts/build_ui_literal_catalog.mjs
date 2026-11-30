// Extract immutable UI literals automatically, without collecting runtime/user data.
// Regenerate when UI sources change; --check is intended for CI.
import {readFileSync,readdirSync,writeFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {dirname,resolve} from 'node:path';
const root=resolve(dirname(fileURLToPath(import.meta.url)),'..');
const files=readdirSync(root).filter(name=>name==='index.js'||(!name.startsWith('test')&&/(?:_ui|_workspace|_practice)\.mjs$/.test(name))).sort();
const strings=new Set();
function add(raw){
 const value=raw.replace(/\\(['"\\])/g,'$1').trim();
 if(value.length<2||value.length>180||!/[\p{L}]/u.test(value)||/[<>{}\\\n\r\t]/.test(value))return;
 if(/https?:|@|\$\{|\.js\b|(^|\s)(?:function|const|return|var|async|window\.|document\.)/.test(value))return;
 if(/^[\w-]+$/.test(value)&&value.length>32)return;
 strings.add(value);
}
for(const file of files){
 const source=readFileSync(resolve(root,file),'utf8');
 for(const m of source.matchAll(/("(?:\\.|[^"\\\r\n])*"|'(?:\\.|[^'\\\r\n])*')/g))add(m[0].slice(1,-1));
 // Literal HTML text (dynamic interpolations and tags are rejected by add).
 for(const m of source.matchAll(/>([^<>\r\n]{2,180})</g))add(m[1]);
}
const out=JSON.stringify({version:1,labels:[...strings].sort()})+'\n';
const path=resolve(root,'public/education/ui-label-catalog-v1.json');
if(process.argv.includes('--check')){
 if(readFileSync(path,'utf8')!==out){console.error('UI label catalogue is out of date: run node scripts/build_ui_literal_catalog.mjs');process.exitCode=1;}
 else console.log('UI label catalogue is up to date');
}else{writeFileSync(path,out);console.log(`UI label catalogue: ${strings.size} strings, ${Buffer.byteLength(out)} bytes`)}
