// Fail closed before publishing a branch test or deploying the backend when a
// newer published test APK is not in this commit's Git ancestry. A higher
// Android versionCode alone does not prove that the source is newer.
import {execFileSync} from 'node:child_process';
import {pathToFileURL} from 'node:url';
import {appendFileSync} from 'node:fs';

// Minimum backend source known to have been published. This is a floor, not
// live discovery: update it after every later deploy and recheck the remote.
export const PUBLISHED_BACKEND_FLOOR='74bf43e04bf251cd2811c5da47d0395a7dfc0476';

// Test APKs the user explicitly rejected (2026-12-01): built from the defective
// global-header redesign line arena/7548acf3 (57f7bf3…e1a8dcc), which the
// correct line (caa7978e → arena/436a0587) intentionally does not contain.
// Exact tag + source commit only; any other release is still enforced.
export const REJECTED_TEST_RELEASES=Object.freeze({
 'education-test-46711869621':'0e18c51da0c53176063a8985d22b5b63c8e6c3b0',
 'education-test-46725814088':'e1a8dcc330ad5803c8cbdd4a1a5e89d64fbfc0e6'
});
export function isRejectedTestRelease(r){
 const sha=REJECTED_TEST_RELEASES[r?.tag_name||''];if(!sha)return false;
 const body=String(r.body||'').match(/Signed branch-test APK from ([a-f0-9]{40})\b/i)?.[1]?.toLowerCase();
 return body===sha&&(!/^[a-f0-9]{40}$/i.test(r.target_commitish||'')||r.target_commitish.toLowerCase()===sha);
}
export function latestTestRelease(releases){
 const eligible=releases.filter(r=>r.prerelease&&!r.draft&&!isRejectedTestRelease(r)&&/^education-test-\d+$/.test(r.tag_name||'')&&
   Array.isArray(r.assets)&&r.assets.some(a=>a.name==='myPocketAI-signed-education-test.apk'));
 eligible.sort((a,b)=>String(b.published_at||b.created_at).localeCompare(String(a.published_at||a.created_at)));
 if(!eligible.length)throw Error('No published signed test APK found; review provenance manually.');
 const r=eligible[0],match=String(r.body||'').match(/Signed branch-test APK from ([a-f0-9]{40})\b/i);
 if(!match)throw Error(`Cannot prove the source commit for ${r.tag_name}; review provenance manually.`);
 if(/^[a-f0-9]{40}$/i.test(r.target_commitish||'')&&r.target_commitish.toLowerCase()!==match[1].toLowerCase())
  throw Error(`Conflicting source commits in release ${r.tag_name}.`);
 return {tag:r.tag_name,sha:match[1].toLowerCase()};
}
export function assertReleaseAncestor(release,head,comparison){
 if(!/^[a-f0-9]{40}$/i.test(head||''))throw Error('Full candidate source commit required.');
 if(!['ahead','identical'].includes(comparison?.status)||comparison.behind_by!==0)
  throw Error(`Candidate ${head} does not include latest test ${release.tag} (${release.sha}); compare and integrate intentionally before publishing.`);
}
export function checkLatestTestBase({repo,head,api}){
 if(!/^[\w.-]+\/[\w.-]+$/.test(repo||''))throw Error('Expected GitHub owner/repository.');
 const release=latestTestRelease(api(`repos/${repo}/releases?per_page=100`));
 const comparison=api(`repos/${repo}/compare/${release.sha}...${head}`);
 assertReleaseAncestor(release,head,comparison);
 const backend=api(`repos/${repo}/compare/${PUBLISHED_BACKEND_FLOOR}...${head}`);
 if(!['ahead','identical'].includes(backend?.status)||backend.behind_by!==0)
  throw Error(`Candidate ${head} does not include the recorded published backend floor ${PUBLISHED_BACKEND_FLOOR}; compare current deployments before publishing.`);
 return release;
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
 try{
  const release=checkLatestTestBase({repo:process.env.GITHUB_REPOSITORY,head:process.env.GITHUB_SHA,
   // Compare responses embed file patches (curriculum packs are multi-MB single-line
   // JSON files), so only the fields used by the check are requested.
   api:path=>JSON.parse(execFileSync('gh',['api',path,...(path.includes('/compare/')?['--jq','{status,ahead_by,behind_by}']:[])],
    {encoding:'utf8',maxBuffer:256*1024*1024}))});
  if(process.env.GITHUB_ENV)appendFileSync(process.env.GITHUB_ENV,`POCKET_PREVIOUS_TEST_TAG=${release.tag}\nPOCKET_PREVIOUS_TEST_SHA=${release.sha}\n`);
  console.log(`Provenance OK: ${process.env.GITHUB_SHA} includes ${release.tag} source ${release.sha} and recorded backend floor ${PUBLISHED_BACKEND_FLOOR}. Compare this floor with the latest live deployment; it is not automatically updated.`);
 }catch(e){console.error('Provenance check failed:',e.message);process.exitCode=1;}
}
