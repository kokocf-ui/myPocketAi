// This is an explicit per-run consent gate, not a meter or quota grant.
// An APK build, push, PR or deployment is NOT approval to run an AI test.
import {readFileSync} from 'node:fs';
export function liveQuotaApproved({env=process.env,argv=process.argv,readEvent=path=>JSON.parse(readFileSync(path,'utf8')),input='approve_live_quota'}={}){
 if(env.GITHUB_ACTIONS==='true'){
  if(env.GITHUB_EVENT_NAME!=='workflow_dispatch'||!env.GITHUB_EVENT_PATH)return false;
  try{const value=readEvent(env.GITHUB_EVENT_PATH)?.inputs?.[input];return value===true||value==='true';}catch{return false;}
 }
 return argv.includes('--approve-live-quota');
}
export function assertLiveQuotaApproval(options){
 if(!liveQuotaApproved(options))throw Error('LIVE_QUOTA_APPROVAL_REQUIRED: obtain explicit user approval for this test run before using shared AI/provider quota. Offline tests do not need this approval.');
}
