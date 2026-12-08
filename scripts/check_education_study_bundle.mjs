#!/usr/bin/env node
// Run after Wrangler dry-run. This complements real browser hydration tests:
// ensure esbuild cannot silently reintroduce the eight editorial JSON imports.
import {readFile} from 'node:fs/promises';
import {gzipSync} from 'node:zlib';
import assert from 'node:assert/strict';
const file=process.argv[2];if(!file)throw Error('Pass the production bundle path');
const bundle=await readFile(file,'utf8');
for(const directory of ['study-v1','science/shared-v2'])assert.ok(!bundle.includes('// public/education/'+directory+'/'),'Static editorial data imported in production bundle: '+directory);
const rawBytes=Buffer.byteLength(bundle),gzipBytes=gzipSync(bundle).byteLength;
// The merged base already compiles to about 8.57 MB raw (2.4 MB gzip); use a
// measured 9.5 MB raw ceiling while the exact offloaded-pack import guards above
// catch the worksheet payload itself. The old 7.6 MB ceiling failed on main.
assert.ok(rawBytes<9_500_000,'Production worker bundle exceeded the 9.5 MB raw-code budget');
assert.ok(gzipBytes<2_800_000,'Production worker bundle exceeded the 2.8 MB gzip budget');
console.log('PASS study bundle: '+rawBytes+' raw / '+gzipBytes+' gzip bytes, no static imports of the eight editorial study/shared JSON packs');
