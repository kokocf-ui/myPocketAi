// Extract immutable UI literals automatically, without collecting runtime/user data.
// Regenerate when UI sources change; --check is intended for CI.
//
// Sources (union, so no previously catalogued label is lost):
//  1. quoted literals and literal HTML text from index.js and the client UI modules;
//  2. the fully rendered app document (GET /). Many client scripts are exported as
//     JSON-encoded or String.raw strings, so their inner literals only become visible
//     after rendering; this is what makes Communication, Fun, Creator, etc. translatable
//     in every UI language, not only the source languages;
//  3. static segments of template literals in the rendered document
//     (`<b>${n}</b> Lessons` contributes "Lessons").
import {readFileSync,readdirSync,writeFileSync} from 'node:fs';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {dirname,resolve} from 'node:path';
const root=resolve(dirname(fileURLToPath(import.meta.url)),'..');
// The rendered document contains day-specific content (daily maxim, horoscope,
// clock greeting, puzzle seed), so harvesting it with the real clock produced a
// catalogue that changed every few minutes and left `--check` red forever.
// Pin the clock and the time zone to one documented reference instant.
const REFERENCE_NOW=Date.UTC(2026,0,5,9,0,0);
process.env.TZ='UTC';
const RealDate=Date;
class FixedDate extends RealDate{
 constructor(...args){if(!args.length)super(REFERENCE_NOW);else super(...args)}
 static now(){return REFERENCE_NOW}
}
globalThis.Date=FixedDate;
const MAX=600;
const files=readdirSync(root).filter(name=>name==='index.js'||(!name.startsWith('test')&&/(?:_ui|_workspace|_practice)\.mjs$/.test(name))).sort();
const strings=new Set();
function add(raw){
 const value=raw.replace(/\\(['"\\])/g,'$1').replace(/\\u00a0|&nbsp;/g,' ').trim();
 if(value.length<2||value.length>MAX||!/[\p{L}]/u.test(value)||/[<>{}\\\n\r\t]/.test(value))return;
 if(/https?:|@|\$\{|\.js\b|(^|\s)(?:(?:function|const|return|var|let|async)(?:\s|\(|$)|window\.|document\.)/.test(value))return;
 if(/^[\w-]+$/.test(value)&&value.length>32)return;
 // CSS declarations, selectors and code fragments are never visible labels.
 if(/^[\w-]+:[^\s]/.test(value)&&/;/.test(value))return;
 if(/^[.#][\w-]+[\s,.#:[>]/.test(value)||/=>|===|&&|\|\||\(\)|\]\[/.test(value))return;
 strings.add(value);
 // "Completed goals: "+n is shown as "Completed goals: 0 / 0"; the engine splits the
 // visible text at separators, so the bare label must be catalogued as well.
 const bare=value.replace(/[\s:·—–\-|]+$/u,"");
 if(bare!==value&&bare.length>=2&&/\p{L}/u.test(bare))strings.add(bare);
}
function harvest(source){
 for(const m of source.matchAll(/("(?:\\.|[^"\\\r\n])*"|'(?:\\.|[^'\\\r\n])*')/g))add(m[0].slice(1,-1));
 // Each quote type is also paired on its own (single-quoted labels inside JSON-encoded
 // scripts) and an apostrophe inside visible text ("don't", "l'école") shifts quote pairing for the
 // rest of a line; the opposite parity recovers literals hidden by such a shift.
 for(const q of ["'",'"'])for(const line of source.split(/\r?\n/)){
  const at=[];for(let i=0;i<line.length;i++){if(line[i]==='\\'){i++;continue}if(line[i]===q)at.push(i)}
  for(let k=0;k+1<at.length;k++){const seg=line.slice(at[k]+1,at[k+1]);if(seg.length<=MAX&&(k%2===0||!/[(){};=+]/.test(seg)))add(seg)}
 }
 // Literal HTML text (dynamic interpolations and tags are rejected by add).
 for(const m of source.matchAll(/>([^<>\r\n]{2,600})</g))add(m[1]);
}
for(const file of files)harvest(readFileSync(resolve(root,file),'utf8'));
const {default:app}=await import(pathToFileURL(resolve(root,'index.js')).href);
const rawHtml=await (await app.fetch(new Request('https://catalog.invalid/'),{})).text();
// The boot document carries per-process values: a random UI boot token in
// data-pocket-ui-version and the current interface version in the settings
// line. Neither is a translatable label, and harvesting them rewrote the
// catalogue on every run (and on every version bump), so `--check` could never
// stay green.
const interfaceVersion=(readFileSync(resolve(root,'index.js'),'utf8').match(/version:\s*"([0-9][0-9.]*)"/)||[])[1];
const html=rawHtml
 .replace(/data-pocket-ui-version="[^"]*"/g,'data-pocket-ui-version=""')
 .replace(interfaceVersion?new RegExp(interfaceVersion.replace(/\./g,'\\.'),'g'):/^$/,'[version]');
harvest(html);
for(const m of html.matchAll(/`((?:\\.|[^`\\]){2,8000})`/g)){
 for(const piece of m[1].replace(/\$\{(?:[^{}]|\{[^{}]*\})*\}/g,'\u0000').replace(/<[^<>]*>/g,'\u0000').split('\u0000'))add(piece.replace(/^['"]|['"]$/g,''));
}
const out=JSON.stringify({version:1,labels:[...strings].sort()})+'\n';
const path=resolve(root,'public/education/ui-label-catalog-v1.json');
if(process.argv.includes('--check')){
 if(readFileSync(path,'utf8')!==out){console.error('UI label catalogue is out of date: run node scripts/build_ui_literal_catalog.mjs');process.exitCode=1;}
 else console.log('UI label catalogue is up to date');
}else{writeFileSync(path,out);console.log(`UI label catalogue: ${strings.size} strings, ${Buffer.byteLength(out)} bytes`)}
