#!/usr/bin/env node
// Sync lazy-loadable data assets from their authoring modules (Faza 2b+).
// Every entry below is a JSON.stringify payload that used to ship inline in
// the HTML document; the client now fetches the generated file on demand.
// Run with --check in CI so asset and source can never drift apart.
import {readFile,writeFile,mkdir} from 'node:fs/promises';
import assert from 'node:assert/strict';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
const root=path.resolve(path.dirname(new URL(import.meta.url).pathname),'..');
const entries=[
 {file:'public/education/hg/school-plans-v1/hg-school-plans.json',schema:'mypocket-education-hg-school-paths/v1',source:'education_school_paths.mjs',pick:{plans:'HG_SCHOOL_PLANS',general:'HG_SCHOOL_GENERAL',sources:'HG_SCHOOL_SOURCES'}},
];
const check=process.argv.includes('--check');
for(const entry of entries){
 const mod=await import(pathToFileURL(path.join(root,entry.source)).href);
 const pack={schema:entry.schema};
 for(const [key,name] of Object.entries(entry.pick)){
  assert.ok(mod[name]!==undefined,entry.source+' is missing export '+name);
  pack[key]=mod[name];
 }
 const expected=JSON.stringify(pack)+'\n';
 const target=path.join(root,entry.file);
 if(check){
  const current=await readFile(target,'utf8').catch(()=>null);
  assert.equal(current,expected,entry.file+' is out of sync with '+entry.source+' — run: node scripts/build_lazy_data_json.mjs');
 }else{
  await mkdir(path.dirname(target),{recursive:true});
  await writeFile(target,expected);
  console.log('WROTE '+entry.file+' ('+Buffer.byteLength(expected)+' bytes)');
 }
}
console.log((check?'PASS lazy data assets in sync: ':'DONE ')+entries.length+' asset(s)');
