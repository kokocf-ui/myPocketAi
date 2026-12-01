// Fail closed before publishing a branch test or deploying the backend when a
// newer published test APK is not in this commit's Git ancestry. A higher
// Android versionCode alone does not prove that the source is newer.
import {execFileSync} from 'node:child_process';
import {pathToFileURL} from 'node:url';
import {appendFileSync} from 'node:fs';

// Minimum backend source known to have been published. This is a floor, not
// live discovery: update it after every later deploy and recheck the remote.
export const PUBLISHED_BACKEND_FLOOR='4adc1349cb61cf0a79f14ee2f4d2e0135bc3985b';

export function latestTestRelease(releases){
 const eligible=releases.filter(r=>r.prerelease&&!r.draft&&/^education-test-\d+$/.test(r.tag_name||'')&&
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
   api:path=>JSON.parse(execFileSync('gh',['api',path],{encoding:'utf8',maxBuffer:64*1024*1024}))});
  if(process.env.GITHUB_ENV)appendFileSync(process.env.GITHUB_ENV,`POCKET_PREVIOUS_TEST_TAG=${release.tag}\nPOCKET_PREVIOUS_TEST_SHA=${release.sha}\n`);
  console.log(`Provenance OK: ${process.env.GITHUB_SHA} includes ${release.tag} source ${release.sha} and recorded backend floor ${PUBLISHED_BACKEND_FLOOR}. Compare this floor with the latest live deployment; it is not automatically updated.`);
 }catch(e){console.error('Provenance check failed:',e.message);process.exitCode=1;}
}
