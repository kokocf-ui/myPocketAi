#!/usr/bin/env node
// Sync the lazy-loadable Computing curriculum asset from its authoring source.
// The inline UI no longer ships these bytes in the HTML document: the client
// fetches public/education/computing/curriculum-v1/computing.json instead.
// Run with --check in CI so the two copies can never drift.
import {readFile,writeFile,mkdir} from 'node:fs/promises';
import assert from 'node:assert/strict';
import {COMPUTING_LEVELS,COMPUTING_PATHS,COMPUTING_TOPICS} from '../computing_curriculum.mjs';
const target=new URL('../public/education/computing/curriculum-v1/computing.json',import.meta.url);
const pack={schema:'mypocket-computing-curriculum/v1',levels:COMPUTING_LEVELS,paths:COMPUTING_PATHS,topics:COMPUTING_TOPICS};
const expected=JSON.stringify(pack)+'\n';
if(process.argv.includes('--check')){
 const current=await readFile(target,'utf8').catch(()=>null);
 assert.equal(current,expected,'public/education/computing/curriculum-v1/computing.json is out of sync with computing_curriculum.mjs — run: node scripts/build_computing_curriculum_json.mjs');
 console.log('PASS computing curriculum json in sync: '+Buffer.byteLength(expected)+' bytes');
}else{
 await mkdir(new URL('../public/education/computing/curriculum-v1/',import.meta.url),{recursive:true});
 await writeFile(target,expected);
 console.log('WROTE public/education/computing/curriculum-v1/computing.json ('+Buffer.byteLength(expected)+' bytes)');
}
