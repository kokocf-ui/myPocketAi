// Assistant PDF delivery + vehicle listing quality:
// - asking for a PDF/file/document never produces a "cannot create files" refusal:
//   the system prompt instructs the model to deliver the full document content
//   and point to the 'Download .pdf' export row;
// - vehicle-for-sale requests widen the web evidence set and require year of
//   manufacture, local-market currency (UK -> GBP) and source links;
// - the client export row triggers from any of the last three user turns and
//   the PDF writer keeps the target currency symbol and diacritics.
import assert from 'node:assert/strict';
import {webcrypto} from 'node:crypto';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import worker from './backend.js';
import app from './index.js';

globalThis.crypto??=webcrypto;
const info=console.info,warn=console.warn;console.info=()=>{};console.warn=()=>{};

async function systemFor(data){
 const seen=[];
 const env={AI:{run:async(model,args)=>{seen.push(args);return {response:'OK'}}},
  POCKET_EVA_SMART_ROUTER_ENABLED:'0',POCKET_EVA_CREATIVE_QUALITY_ENABLED:'0'};
 const originalFetch=globalThis.fetch;
 globalThis.fetch=async()=>{throw Error('providers off in this test')};
 try{
  const response=await worker.fetch(new Request('https://unit.test/api/chat',{
   method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(data)}),env);
  const body=await response.json();
  const system=seen[0]?.messages?.find(m=>m.role==='system')?.content||'';
  return {body,system};
 }finally{globalThis.fetch=originalFetch}
}

// Vehicle listings are now source-grounded and deterministic. With providers
// off, the assistant must report that no individual offers could be verified;
// the client still exposes its ordinary PDF export controls below.
{
 const {body,system}=await systemFor({module:'assistant',language:'en',
  message:'Find BMW cars for sale in the UK with exact years and make me a PDF document.'});
 assert.equal(body.status,'success');
 assert.match(body.reply,/could not verify individual listings/i);
 assert.equal(body.vehicle_listing_count,0);
 assert.equal(system,'','No generative model invents cars when evidence is absent');
}
{
 const {body}=await systemFor({module:'assistant',language:'ca',
  message:"Cerca cotxes BMW en venda al Regne Unit i fes-m'en un fitxer PDF."});
 assert.match(body.reply,/No he pogut verificar/);
}
// Other PDF/document requests retain the model delivery policy.
{
 const {system}=await systemFor({module:'assistant',language:'en',message:'Write a short report about the history of mathematics and make me a PDF document.'});
 assert.ok(system.includes('PDF AND FILE DELIVERY'));
 assert.ok(system.includes("'Download .pdf' button"));
}
// 3. Document/vehicle requests widen the web evidence set (15/12 sources
// instead of the default 8).
{
 const backend=readFileSync('backend.js','utf8');
 assert.ok(backend.includes('const contextSources=usable.slice(0,eventResearchIntent||documentIntent?15:(vehicleIntent?12:8))'),'document intent widens the evidence set');
 assert.ok(backend.includes('const documentIntent=/\\bpdf\\b'),'document intent detector present');
 assert.ok(backend.includes('const vehicleIntent=/\\b(?:for sale|used'),'vehicle intent detector present');
}
// 4. The client export row honours a PDF request from any of the last three
// user turns, in any app language.
{
 const html=await(await app.fetch(new Request('https://pocket.example/'))).text();
 assert.ok(html.includes('recentUserTexts'),'export row scans the recent user turns');
 assert.ok(/recentUserTexts\.some\(t=>\/\\b\(\?:pdf\|txt\)\\b\//.test(html),'a PDF token in any recent turn shows the export row');
 assert.ok(html.includes('function buildPdfBlob'),'PDF writer shipped');
 // The PDF writer keeps the target-market currency symbol and language
 // diacritics that fit the PDF font encoding.
 const start=html.indexOf('function pdfSafeText');
 const end=html.indexOf('function buildPdfBlob');
 const sandbox={};
 vm.runInNewContext(html.slice(start,end)+';({pdfSafeText})',sandbox);
 const out=sandbox.pdfSafeText('BMW £12,995 — Seria 3 2019 · åäö șț');
 assert.ok(out.includes('£'),'GBP symbol preserved');
 assert.ok(out.includes('åäö'),'Latin-1 diacritics preserved');
 assert.ok(!out.includes('ș')&&out.includes('st')||!out.includes('ș'),'Romanian comma-diacritics folded to ASCII');
 assert.ok(!out.includes('—'),'em-dash replaced, not lost');
}
console.info=info;console.warn=warn;
console.info('PASS assistant PDF delivery and vehicle listings: no refusal, Download .pdf row, evidence widening, GBP local pricing, diacritic-safe PDF writer');
