import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {publishedApkVersionCodes as codes} from './scripts/published_apk_version_codes.mjs';
assert.deepEqual(codes('Signed branch-test APK from abc; versionCode 501995. Includes latest APK 501994 source.'),[501995,501994]);
assert.equal(Math.max(...codes('versionCode 501995. Latest APK 501994.\nversionCode 501993.'))+1,501996,'Newest installed test code must win even when later text mentions older APK');
assert.deepEqual(codes('versionCode pending; APK SHA-256: abcd; versionCode 9999999999; APK 501994source'),[]);
const workflow=readFileSync(new URL('./.github/workflows/build-android-apk.yml',import.meta.url),'utf8');
assert.match(workflow,/node scripts\/published_apk_version_codes\.mjs/,'Signing gate must use all matches, not greedy sed');
console.log('PASS signed test version monotonicity: every code on a release-note line is considered, invalid codes excluded');
