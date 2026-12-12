// tests_request_failure_contract_20261211.mjs
// USER REPORT 2026-12-11 (phone screenshots 08:54–08:56): "Farmacii" and
// "Fast-food" quick searches, the West Thurrock rental search and the UK BMW
// search ended with "Căutarea nu s-a putut finaliza" /
// "Serverul a trimis un răspuns care nu poate fi citit. Cererea nu a reușit.",
// while weather and museum results worked.
//
// Root cause of that *symptom*: neither Worker had an error boundary. Any
// unexpected exception, or a platform error page (resource limit / crash),
// reached the Android client as HTML or plain text, so the app could only say
// "unreadable response": no retry, no diagnostic, and no way to tell it apart
// from a genuine "no results" answer.
//
// This test fixes the contract, not the market coverage:
//  1. /api/chat always answers JSON (localized message + diagnostic id).
//  2. the frontend proxy never forwards a non-JSON upstream body.
//  3. the client offers a retry for server-side failures.
//  4. the shared structured-data ingress cannot throw or explode in CPU on a
//     deeply nested page, and still reads JSON-LD/microdata.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import backend from './backend.js';
import frontend from './index.js';
import {structuredDataScripts} from './structured_offer_data.mjs';
import {extractPropertyOffers} from './property_listing_evidence.mjs';
import {extractSourcedCommerceOffers} from './sourced_commerce_listings.mjs';

const backendSource=readFileSync(new URL('./backend.js',import.meta.url),'utf8');
const frontendSource=readFileSync(new URL('./index.js',import.meta.url),'utf8');
const ctx={waitUntil(){},passThroughOnException(){}};
const chatRequest=(body,url='https://t.invalid/api/chat')=>new Request(url,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(body)});

// 1. The backend answers JSON even when handling fails unexpectedly.
{
  const explodingEnv=new Proxy({},{get(){throw new Error('synthetic handler failure')}});
  const response=await backend.fetch(chatRequest({message:'Caută farmacii în apropierea mea.',language:'ro'}),explodingEnv,ctx);
  assert.equal(response.status,500,'internal failure keeps a server status');
  assert.match(String(response.headers.get('content-type')),/application\/json/,'internal failure is still JSON');
  assert.equal(response.headers.get('access-control-allow-origin'),'*','CORS is kept for Android');
  const body=await response.json();
  assert.equal(body.status,'error');
  assert.equal(body.error_code,'internal_error');
  assert.equal(body.retryable,true,'the client is told it may retry');
  assert.match(body.diagnostic_id,/^[0-9a-f-]{8,}$/,'a diagnostic id is returned');
  assert.match(body.error,/eroare internă/,'the message follows the request language');
  // English request, English message.
  const english=await backend.fetch(chatRequest({message:'Find pharmacies near me.',language:'en'}),explodingEnv,ctx);
  assert.match((await english.json()).error,/internal error/,'localized without leaking internals');
  // The boundary is also described in the source so it cannot be dropped silently.
  assert.ok(backendSource.includes('safeHandleBackendRequest'),'exported handler uses the error boundary');
  assert.ok(backendSource.includes('request_unhandled_error'),'failures stay visible in Worker logs');
}

// 2. The frontend proxy converts a non-JSON upstream body into JSON.
{
  const payload={message:'Case de închiriat în zona West Thurrock',language:'ro',module:'assistant',history:[]};
  const request=()=>chatRequest(payload,'https://lifewise-ai-v2.kokocf.workers.dev/api/chat');
  const htmlPage='<!DOCTYPE html><html><head><title>Error 1102</title></head><body>Worker exceeded resource limits</body></html>';
  // The binding deliberately falls through to the public backend on HTML. Stub
  // that second hop too, so this contract test never depends on sandbox egress.
  const originalFetch=globalThis.fetch;
  let crashed,okHtml;
  try{
    globalThis.fetch=async()=>new Response(htmlPage,{status:500,headers:{'content-type':'text/html; charset=utf-8'}});
    crashed=await frontend.fetch(request(),{POCKET_API:{fetch:async()=>new Response(htmlPage,{status:500,headers:{'content-type':'text/html; charset=utf-8'}})}});
    globalThis.fetch=async()=>new Response('<html>proxy page</html>',{status:200,headers:{'content-type':'text/html'}});
    // A 200 with a non-JSON body is equally unusable: report 502 instead of success.
    okHtml=await frontend.fetch(request(),{POCKET_API:{fetch:async()=>new Response('<html>proxy page</html>',{status:200,headers:{'content-type':'text/html'}})}});
  }finally{globalThis.fetch=originalFetch}
  assert.equal(crashed.status,500,'the real upstream status is preserved');
  assert.match(String(crashed.headers.get('content-type')),/application\/json/,'Android always receives JSON');
  const crashedBody=await crashed.json();
  assert.equal(crashedBody.error_code,'backend_non_json_response');
  assert.equal(crashedBody.backend_http_status,500);
  assert.equal(crashedBody.retryable,true);
  assert.ok(crashedBody.diagnostic_id,'the proxy reports its own diagnostic id');
  assert.doesNotMatch(JSON.stringify(crashedBody),/DOCTYPE|<html/i,'no HTML leaks into the client payload');
  assert.equal(okHtml.status,502);
  assert.equal((await okHtml.json()).error_code,'backend_non_json_response');

  // A healthy JSON answer still passes through untouched.
  const healthy=await frontend.fetch(request(),{POCKET_API:{fetch:async()=>Response.json({status:'success',reply:'Anunțuri verificate'})}});
  assert.equal(healthy.status,200);
  assert.equal((await healthy.json()).reply,'Anunțuri verificate');

  // The auxiliary place endpoints use the same contract.
  const placeMedia=await frontend.fetch(new Request('https://lifewise-ai-v2.kokocf.workers.dev/api/place-media?name=Test'),{POCKET_API:{fetch:async()=>new Response('Bad gateway',{status:502,headers:{'content-type':'text/plain'}})}});
  assert.match(String(placeMedia.headers.get('content-type')),/application\/json/);
}

// 3. The client can retry server-side failures instead of dead-ending.
{
  assert.ok(frontendSource.includes("unreadable.code='SERVER_RESPONSE_UNREADABLE'"),'unreadable bodies carry a machine code');
  assert.ok(frontendSource.includes("const retryable=transportError||error?.retryable===true||['SERVER_RESPONSE_UNREADABLE','internal_error','backend_non_json_response','AI_CALL_FAILED']"),'server errors are retryable');
  assert.ok(frontendSource.includes('if(retryable){\n   const retry=document.createElement(\'button\')'),'the retry button is shown for server errors');
  assert.ok(frontendSource.includes("diagnosticId:String(error?.diagnosticId||'').slice(0,80)"),'diagnostics remain available in developer logs');
  assert.ok(!frontendSource.includes("(error?.code?' · '+String(error.code).slice(0,48):'')"),'internal codes are not shown to users');
}

// 4. Structured data ingress: cheap, bounded and unable to throw.
{
  const jsonLd='<script type="application/ld+json">{"@type":"Product","name":"Lantern","offers":{"@type":"Offer","price":19,"priceCurrency":"GBP"}}</script>';
  const long='<html><head>'+jsonLd+'</head><body>'+'<div class="card"><a href="/p/1">item</a><span>text</span></div>'.repeat(4000)+'</body></html>';
  const started=Date.now();
  const fromJsonLd=structuredDataScripts(long);
  const elapsed=Date.now()-started;
  assert.equal(fromJsonLd.length,1,'JSON-LD-only pages keep their structured record');
  assert.equal(fromJsonLd[0][2],'jsonld');
  assert.ok(elapsed<250,'no full DOM parse for JSON-LD-only pages ('+elapsed+'ms)');

  const plain='<html><body>'+'<div>only text</div>'.repeat(2000)+'</body></html>';
  assert.deepEqual(structuredDataScripts(plain),[],'pages without structured data cost nothing');

  const microdata='<html><body><div itemscope itemtype="https://schema.org/Product"><span itemprop="name">Y</span><span itemprop="offers" itemscope itemtype="https://schema.org/Offer"><span itemprop="price">1</span><span itemprop="priceCurrency">GBP</span></span></div></body></html>';
  assert.ok(structuredDataScripts(microdata).some(entry=>entry[2]==='html-microdata'),'microdata still uses the DOM path');

  // Pathologically deep markup used to raise "Maximum call stack size exceeded"
  // inside the extractors and abort the whole search.
  const deep='<html><body>'+'<div>'.repeat(9000)+jsonLd+'</div>'.repeat(9000)+'</body></html>';
  assert.doesNotThrow(()=>structuredDataScripts(deep),'deep markup never throws');
  assert.doesNotThrow(()=>extractPropertyOffers(deep,'https://a.example/p/1'),'property extraction survives deep markup');
  assert.doesNotThrow(()=>extractSourcedCommerceOffers(deep,'https://a.example/p/1'),'commerce extraction survives deep markup');
  assert.equal(structuredDataScripts(deep).filter(entry=>entry[2]==='jsonld').length,1,'JSON-LD survives a deep page');
}

// 5. The four reported requests still answer with JSON (provider data simulated;
//    this proves the response contract, not live market coverage).
{
  const originalFetch=globalThis.fetch;
  globalThis.fetch=async input=>{
    const url=new URL(typeof input==='string'?input:input.url||String(input));
    if(url.hostname==='api.geoapify.com')return Response.json({type:'FeatureCollection',features:[
      {type:'Feature',properties:{place_id:'1',name:'Boots Pharmacy',formatted:'1 High St, Grays RM17',categories:['healthcare.pharmacy'],lat:51.475,lon:0.32},geometry:{type:'Point',coordinates:[0.32,51.475]}}
    ]});
    if(url.hostname==='photon.komoot.io')return Response.json({type:'FeatureCollection',features:[]});
    if(url.hostname==='api.tavily.com')return Response.json({results:[
      {title:'3 bedroom house to rent West Thurrock',url:'https://www.colubrid.co.uk/properties/three',content:'3 bedroom house to rent West Thurrock £1350 pcm'}
    ]});
    if(url.hostname==='api.exa.ai'||url.hostname==='api.search.brave.com')return new Response('{"error":"payment required"}',{status:402,headers:{'content-type':'application/json'}});
    if(url.hostname.endsWith('colubrid.co.uk')){
      if(url.pathname==='/robots.txt')return new Response('User-agent: *\nAllow: /\n',{headers:{'content-type':'text/plain'}});
      return new Response('<!doctype html><html><body><h1>3 Bedroom House West Thurrock</h1></body></html>',{headers:{'content-type':'text/html'}});
    }
    if(url.hostname==='nominatim.openstreetmap.org')return Response.json({address:{town:'Grays',country:'United Kingdom'}});
    return new Response('{}',{status:200,headers:{'content-type':'application/json'}});
  };
  try{
    const env={AI:{run:async()=>{throw new Error('AI must not be needed')}},TAVILY_API_KEY:'t',EXA_API_KEY:'e',BRAVE_API_KEY:'b',GEOAPIFY_API_KEY:'g'};
    const location={latitude:51.479,longitude:0.29,accuracy:20,updatedAt:Date.now()};
    const cases=[
      {message:'Caută farmacii, drogherii și magazine naturiste în apropierea mea.',language:'ro',module:'travel',history:[],quick_place_search:true,place_category:'pharmacy',location_requested:true,location},
      {message:'Caută fast-food-uri, kebab și takeaway în apropierea mea.',language:'ro',module:'travel',history:[],quick_place_search:true,place_category:'fast_food',location_requested:true,location},
      {message:'Găsește muzee în apropierea mea.',language:'ro',module:'maps',history:[],quick_place_search:true,place_category:'museum',location_requested:true,location},
      {message:'Case de închiriat în zona West Thurrock',language:'ro',module:'assistant',history:[],location_requested:true,location},
      {message:'BMW seria 5 de vânzare în UK',language:'ro',module:'assistant',history:[],location_requested:true,location}
    ];
    for(const body of cases){
      const response=await backend.fetch(chatRequest(body),env,ctx);
      const text=await response.text();
      const parsed=JSON.parse(text); // must never be HTML/plain text
      assert.equal(parsed.status,'success',body.message+': '+text.slice(0,200));
      assert.equal(typeof parsed.reply,'string');
      assert.ok(parsed.reply.trim().length>0);
      assert.match(String(parsed.version),/^v2(?:3[1-9]|[4-9]\d)$/,'backend reports a version at least v231');
    }
  }finally{globalThis.fetch=originalFetch}
}

console.log('PASS request failure contract: JSON error boundary, proxy normalization, retryable server errors, bounded structured-data ingress');
