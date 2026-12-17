import assert from 'node:assert/strict';
import {webcrypto} from 'node:crypto';
import app from './backend.js';

globalThis.crypto??=webcrypto;
const originalFetch=globalThis.fetch;
const originalInfo=console.info,originalWarn=console.warn;
const braveRequests=[],modelCalls=[],pageReads=[];
const routeUrl='https://www.gov.uk/immigration-rules';
const requirementsUrl='https://www.gov.uk/eta';
const govPages=new Map([
 [routeUrl,'<html><body><h1>Mock official immigration route guidance</h1><p>This fixture stands for a fetched GOV.UK route page.</p></body></html>'],
 [requirementsUrl,'<html><body><h1>Mock official eligibility guidance</h1><p>This fixture stands for a fetched GOV.UK conditions page.</p></body></html>']
]);
let officialPagesAvailable=true;
const env={
 BRAVE_API_KEY:'mock-brave-key',
 AI:{run:async(model,options)=>{modelCalls.push({model,options});return {response:'Voi răspunde numai după verificarea rutei și a condițiilor în surse oficiale.'};}}
};

globalThis.fetch=async(input,options={})=>{
 const url=new URL(typeof input==='string'?input:input?.url||input);
 if(url.hostname==='api.search.brave.com'){
  braveRequests.push({url,query:url.searchParams.get('q'),country:url.searchParams.get('country'),language:url.searchParams.get('search_lang')});
  const results=officialPagesAvailable
    ?braveRequests.at(-1).query?.includes('eligibility requirements conditions')
      ?[{title:'Mock GOV.UK eligibility guidance',url:requirementsUrl,description:'Official eligibility conditions and evidence.'}]
      :[{title:'Mock GOV.UK immigration route guidance',url:routeUrl,description:'Official UK immigration route and ETA guidance.'}]
    :[{title:'Unofficial immigration discussion',url:'https://immigration-blog.example/eta-and-residence',description:'An unverified discussion, not an official eligibility source.'}];
  return Response.json({web:{results}});
 }
 if(url.hostname==='www.gov.uk'){
  pageReads.push(url.href);
  const body=govPages.get(url.href)||'<html><body>Mock official GOV.UK page.</body></html>';
  return new Response(body,{status:200,headers:{'content-type':'text/html; charset=utf-8'}});
 }
 if(url.hostname==='immigration-blog.example'){
  pageReads.push(url.href);
  return new Response('<html><body>Unverified third-party immigration discussion.</body></html>',{status:200,headers:{'content-type':'text/html; charset=utf-8'}});
 }
 throw new Error('Unexpected mocked network request: '+url.href);
};
console.info=()=>{};console.warn=()=>{};

const history=[
 {role:'user',content:'Cum pot obține informațiile?'},
 {role:'assistant',content:'În România poți căuta la instituții și în ROEPAS.'},
 {role:'user',content:'Locuiesc în UK, nu în România.'},
 {role:'assistant',content:'Am înțeles. Voi ține cont de UK.'},
 {role:'user',content:'Cum pot obține ședere legală în UK după un an acolo și cu ETA?'},
 {role:'assistant',content:'Răspuns generic despre mai multe țări.'}
];

try{
 const response=await app.fetch(new Request('https://unit.test/api/chat',{
  method:'POST',headers:{'content-type':'application/json'},
  body:JSON.stringify({message:'Care sunt condițiile?',language:'ro',module:'assistant',history})
 }),env);
 const data=await response.json();
 assert.equal(response.status,200,JSON.stringify(data));
 assert.equal(data.context_diagnostics?.research_context_applied,true,'The conditions follow-up must carry the previous immigration topic');
 assert.equal(data.context_diagnostics?.research_context_reason,'requirements_followup');
 assert.equal(data.context_diagnostics?.answer_focus_mode,'detailed','The short follow-up must have room for a useful legal answer');
 assert.equal(data.web_search_diagnostics?.searchCountry,'GB','Search jurisdiction must remain the explicitly stated UK, never Romania');
 assert.ok(braveRequests.some(call=>call.country==='GB'),'The general search is geographically scoped to GB');
 assert.ok(braveRequests.some(call=>call.query?.startsWith('site:gov.uk')&&call.language==='en'),
  'UK immigration receives separate official-English GOV.UK discovery');
 assert.ok(braveRequests.some(call=>call.query?.includes('UK immigration route')),'The route is searched as an explicit GOV.UK research target');
 assert.ok(braveRequests.some(call=>call.query?.includes('eligibility requirements conditions')),'Conditions are searched separately from the route');
 assert.ok(pageReads.some(url=>url===routeUrl)&&pageReads.some(url=>url===requirementsUrl),
  'The candidate route and eligibility pages are fetched as official source evidence');
 assert.ok(data.sources?.some(source=>source.url===routeUrl&&source.page_fetch_status==='fetched'));
 assert.ok(data.sources?.some(source=>source.url===requirementsUrl&&source.page_fetch_status==='fetched'));
 const system=String(modelCalls[0]?.options?.messages?.[0]?.content||'');
 assert.match(system,/CONVERSATIONAL FOLLOW-UP/);
 assert.match(system,/LEGAL CHECK, EVERY COUNTRY/);
 assert.match(system,/USER-ESTABLISHED LEGAL JURISDICTION:.*GB/s);
 assert.match(system,/UK IMMIGRATION ROUTE AND CONDITIONS/);
 assert.match(system,/Do not infer eligibility from an ETA or from spending one year in the UK/);
 assert.doesNotMatch(system,/NO FETCHED GOV\.UK IMMIGRATION EVIDENCE/,
  'Fetched official pages enable evidence-grounded route and conditions checks');
 // Without a fetched official page, route-specific eligibility must not be
 // presented as verified merely because a third-party result is available.
 officialPagesAvailable=false;braveRequests.length=0;modelCalls.length=0;pageReads.length=0;
 const unsupportedResponse=await app.fetch(new Request('https://unit.test/api/chat',{
  method:'POST',headers:{'content-type':'application/json'},
  body:JSON.stringify({message:'Care sunt condițiile?',language:'ro',module:'assistant',history})
 }),env);
 const unsupported=await unsupportedResponse.json();
 assert.equal(unsupportedResponse.status,200,JSON.stringify(unsupported));
 assert.ok(unsupported.sources?.some(source=>source.url.includes('immigration-blog.example')));
 assert.equal(unsupported.sources?.some(source=>/\.gov\.uk\//.test(source.url)),false);
 const cautiousSystem=String(modelCalls[0]?.options?.messages?.[0]?.content||'');
 assert.match(cautiousSystem,/NO FETCHED GOV\.UK IMMIGRATION EVIDENCE/,
  'No official page means current eligibility cannot be represented as verified');

 // A correction on its own is context to retain, not a web query or a place search.
 braveRequests.length=0;modelCalls.length=0;pageReads.length=0;
 const correctionResponse=await app.fetch(new Request('https://unit.test/api/chat',{
  method:'POST',headers:{'content-type':'application/json'},
  body:JSON.stringify({message:'Locuiesc în UK, nu în România.',language:'ro',module:'assistant',history})
 }),env);
 const correction=await correctionResponse.json();
 assert.equal(correctionResponse.status,200,JSON.stringify(correction));
 assert.equal(correction.web_search_status,'not_needed');
 assert.equal(braveRequests.length,0,'A standalone location correction is not sent to web search');
 assert.equal(pageReads.length,0,'A country correction is not routed as a place lookup');

 // Romanian language alone must not select a country or immigration route.
 braveRequests.length=0;modelCalls.length=0;pageReads.length=0;
 const noContextResponse=await app.fetch(new Request('https://unit.test/api/chat',{
  method:'POST',headers:{'content-type':'application/json'},
  body:JSON.stringify({message:'Care sunt condițiile?',language:'ro',module:'assistant',history:[]})
 }),env);
 const noContext=await noContextResponse.json();
 assert.equal(noContextResponse.status,200,JSON.stringify(noContext));
 assert.equal(noContext.context_diagnostics?.research_context_applied,false);
 assert.equal(noContext.web_search_diagnostics?.searchCountry,'ALL');
 assert.equal(braveRequests.some(call=>call.country!=='ALL'),false,'Romanian wording does not infer a search country');
 assert.equal(braveRequests.some(call=>call.query?.startsWith('site:gov.uk')),false,'An unrelated short question does not get an immigration-specific UK query');
 const noContextSystem=String(modelCalls[0]?.options?.messages?.[0]?.content||'');
 assert.doesNotMatch(noContextSystem,/UK IMMIGRATION ROUTE AND CONDITIONS/);

 // An opt-in memory carries an explicit residence into a new conversation,
 // without inferring citizenship, immigration status, or a route.
 officialPagesAvailable=true;braveRequests.length=0;modelCalls.length=0;pageReads.length=0;
 const rememberedResponse=await app.fetch(new Request('https://unit.test/api/chat',{
  method:'POST',headers:{'content-type':'application/json'},
  body:JSON.stringify({message:'Can I settle legally after a year on my ETA?',language:'en',module:'assistant',history:[],
   assistant_memory:{version:1,enabled:true,residence_country:'GB',preferences:{stay_on_topic:true,preserve_context:true}}})
 }),env);
 const remembered=await rememberedResponse.json();
 assert.equal(rememberedResponse.status,200,JSON.stringify(remembered));
 assert.equal(remembered.web_search_diagnostics?.searchCountry,'GB','Saved residence memory scopes a new immigration question to GB');
 assert.ok(braveRequests.some(call=>call.query?.startsWith('site:gov.uk')),'Remembered UK residence enables official UK route research');
 const rememberedSystem=String(modelCalls[0]?.options?.messages?.[0]?.content||'');
 assert.match(rememberedSystem,/USER-ENABLED PERSONAL MEMORY/);
 assert.match(rememberedSystem,/explicitly stated that they reside in United Kingdom \(GB\)/);
 assert.match(rememberedSystem,/does NOT establish citizenship, nationality, immigration status, visa route, or eligibility/);
 assert.match(rememberedSystem,/The user explicitly corrected off-topic answers/);

 // A standalone correction is returned as a small normalized memory update
 // only when the user has opted in; the raw correction is never returned.
 braveRequests.length=0;modelCalls.length=0;pageReads.length=0;
 const memoryCorrectionResponse=await app.fetch(new Request('https://unit.test/api/chat',{
  method:'POST',headers:{'content-type':'application/json'},
  body:JSON.stringify({message:'Locuiesc în UK, nu în România.',language:'ro',module:'assistant',history:[],
   assistant_memory:{version:1,enabled:true,residence_country:'',preferences:{}}})
 }),env);
 const memoryCorrection=await memoryCorrectionResponse.json();
 assert.equal(memoryCorrectionResponse.status,200,JSON.stringify(memoryCorrection));
 assert.deepEqual(memoryCorrection.assistant_memory_proposal,{
  version:1,changes:[{key:'residence_country',action:'set',value:'GB',previous:''}]
 },'A new residence is proposed as a discrete item, not silently applied');
 assert.equal(JSON.stringify(memoryCorrection.assistant_memory_proposal).includes('Locuiesc'),false,
  'The memory endpoint returns structured fields, not the original user message');
 assert.equal(braveRequests.length,0,'Remembering an explicit correction does not trigger a search');

 // A request to forget an outdated residence is also a proposal. Until the
 // user approves it, the client retains the previously approved value.
 braveRequests.length=0;modelCalls.length=0;pageReads.length=0;
 const residenceRetractionResponse=await app.fetch(new Request('https://unit.test/api/chat',{
  method:'POST',headers:{'content-type':'application/json'},
  body:JSON.stringify({message:'Nu mai locuiesc în UK.',language:'ro',module:'assistant',history:[],
   assistant_memory:{version:1,enabled:true,residence_country:'GB',preferences:{}}})
 }),env);
 const residenceRetraction=await residenceRetractionResponse.json();
 assert.deepEqual(residenceRetraction.assistant_memory_proposal,{
  version:1,changes:[{key:'residence_country',action:'delete',previous:'GB'}]
 },'Removing an approved memory also requires an explicit decision');
 assert.equal(braveRequests.length,0,'Remembering an explicit correction does not trigger a search');

 // Disabled memory cannot be reactivated by a stale local country value.
 braveRequests.length=0;modelCalls.length=0;pageReads.length=0;
 const disabledMemoryResponse=await app.fetch(new Request('https://unit.test/api/chat',{
  method:'POST',headers:{'content-type':'application/json'},
  body:JSON.stringify({message:'Can I settle legally after a year on my ETA?',language:'en',module:'assistant',history:[],
   assistant_memory:{version:1,enabled:false,residence_country:'GB',preferences:{}}})
 }),env);
 const disabledMemory=await disabledMemoryResponse.json();
 assert.equal(disabledMemoryResponse.status,200,JSON.stringify(disabledMemory));
 assert.equal(disabledMemory.web_search_diagnostics?.searchCountry,'ALL','Opted-out memory does not establish jurisdiction');
 assert.equal(disabledMemory.assistant_memory_proposal,undefined,'Opted-out users receive no personal-memory proposal');
 assert.doesNotMatch(String(modelCalls[0]?.options?.messages?.[0]?.content||''),/USER-ENABLED PERSONAL MEMORY/);
 console.log('PASS Worker research routing and opt-in personal memory: continuity, GOV.UK evidence, cautious eligibility, explicit corrections, no locale inference, and no memory after opt-out (providers/model mocked)');
}finally{
 globalThis.fetch=originalFetch;console.info=originalInfo;console.warn=originalWarn;
}
