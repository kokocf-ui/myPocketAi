import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {liveQuotaApproved,assertLiveQuotaApproval} from './scripts/live_quota_approval.mjs';
const env={GITHUB_ACTIONS:'true',GITHUB_EVENT_NAME:'workflow_dispatch',GITHUB_EVENT_PATH:'/synthetic/event.json'};
const options=(inputs,event='workflow_dispatch')=>({env:{...env,GITHUB_EVENT_NAME:event},argv:[],readEvent:()=>({inputs})});
for(const value of [undefined,false,'false',0,'0','TRUE',null])assert.equal(liveQuotaApproved(options({approve_live_quota:value})),false);
for(const value of [true,'true'])assert.equal(liveQuotaApproved(options({approve_live_quota:value})),true);
for(const event of ['push','pull_request','schedule','workflow_run'])assert.equal(liveQuotaApproved(options({approve_live_quota:true},event)),false,'Automatic triggers cannot approve spending');
assert.throws(()=>assertLiveQuotaApproval({env:{},argv:[]}),/LIVE_QUOTA_APPROVAL_REQUIRED/);
assert.equal(liveQuotaApproved({env:{},argv:['node','script','--approve-live-quota']}),true);
assert.equal(liveQuotaApproved({env:{...env,GITHUB_EVENT_NAME:'push'},argv:['--approve-live-quota']}),false,'CLI flag cannot bypass Actions event consent');
const read=p=>readFileSync(new URL(p,import.meta.url),'utf8');
for(const name of ['eva-creative-live-canary','live-poi-diagnostic','mixed-ground-live-probe','test-journey-live-city-prefix']){
 const s=read('.github/workflows/'+name+'.yml');
 assert.doesNotMatch(s,/^  (?:push|pull_request|schedule|workflow_run):/m,'Standalone live workflow must be manual: '+name);
 assert.match(s,/approve_live_quota:[\s\S]*?default: false/);
 assert.match(s,/if:.*github.event_name == 'workflow_dispatch'.*inputs.approve_live_quota == true/);
}
const deploy=read('.github/workflows/deploy-cloudflare.yml');
for(const name of ['Verify same-origin UI translation and Catalan Eva LIVE','Verify user-authorized Eva, weather and location corrections LIVE','Verify authorized Finland and Estonia public transport LIVE']){
 const block=deploy.split('- name: '+name+'\n')[1]?.split('- name:')[0];assert.ok(block);assert.match(block,/if:.*inputs.approve_live_quota == true/,'Deploy alone does not authorize live test: '+name);
}
for(const file of ['smoke_translation_live','smoke_eva_weather_release','eva-creative-live-canary','smoke_creator_live'])assert.match(read('scripts/'+file+'.mjs'),/assertLiveQuotaApproval\(/,'Direct script use is also guarded: '+file);
const diagnostics=read('.github/workflows/mixed-live-diagnostic.yml');
for(const job of diagnostics.split(/\n  [\w-]+:\n/).slice(1)){
 const first=job.split('\n').find(s=>s.startsWith('    if: '));if(first?.includes('test_listing_browser'))continue;
 if(first)assert.ok(first.includes('inputs.approve_live_quota == true'),'Live diagnostic job needs consent: '+first);
}
console.log('PASS per-run shared quota consent: default denied, push/PR/schedule denied, explicit manual approval only, direct AI scripts protected, offline tests unaffected');
