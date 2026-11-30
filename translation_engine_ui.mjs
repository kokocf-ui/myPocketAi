// UI translation engine. Only known application labels are sent for translation:
// never sweep arbitrary DOM text (messages, addresses and user documents can be private).
export const TRANSLATION_ENGINE_SCRIPT=String.raw`
const POCKET_ENGINE_MEMORY={observer:null,booted:false,timer:null,scheduled:false,inflight:new Map(),rendered:new Map(),labels:new Set([
 'Choose level','Alege nivelul','What would you like to study?','Ce dorești să studiezi?','Theory','Teorie','Examples','Exemple','Exercises','Exerciții','Tests','Teste','Workspace','Spațiu de lucru','Place details','Detalii despre loc','Address','Adresă','Category','Categorie','Distance','Distanță','Hotels','Hoteluri','Pharmacies','Farmacii','Searching...','Searching…','Căutare…','nearby','în apropiere','Translating the original lesson…','Translating the lesson…','Se traduce lecția…'
])};
function pocketEngineStatus(){
 const el=document.getElementById('pocketEngineStatus');if(!el)return;
 const active=POCKET_ENGINE_MEMORY.booted;
 const lang=state.language;
 const labels={ca:active?'Motor de traducció actiu':'Motor de traducció inactiu',ro:active?'Motor de traducere activ':'Motor de traducere inactiv',en:active?'Translation engine active':'Translation engine inactive'};
 el.textContent=labels[lang]||learningLabel(active?'Motor de traducere activ':'Motor de traducere inactiv',active?'Translation engine active':'Translation engine inactive');
}
function pocketEngineSafeNode(node){
 const el=node.parentElement;
 if(!el||!el.isConnected||!el.getClientRects().length)return false;
 return !el.closest('script,style,noscript,template,code,pre,kbd,input,textarea,select,[contenteditable],[data-ptr-skip],#messages,#notice,#avatarOverlay,#pocketEngineStatus');
}
function pocketEngineRestore(){
 for(const [node,record] of POCKET_ENGINE_MEMORY.rendered){
  if(node.isConnected&&node.nodeValue===record.value)node.nodeValue=record.original;
 }
 POCKET_ENGINE_MEMORY.rendered.clear();
}
function pocketEngineApply(node,source,value,lang){
 if(state.language!==lang||!node.isConnected||node.nodeValue!==source||!pocketEngineSafeNode(node))return;
 const trimmed=source.trim();if(!trimmed||value===trimmed)return;
 const result=source.replace(trimmed,value);
 node.nodeValue=result;POCKET_ENGINE_MEMORY.rendered.set(node,{original:source,value:result});
}
async function pocketEngineTranslateRoot(){
 const lang=String(state.language||'');if(!lang||!document.body)return;
 for(const node of POCKET_ENGINE_MEMORY.rendered.keys())if(!node.isConnected)POCKET_ENGINE_MEMORY.rendered.delete(node);
 const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);const entries=new Map();
 while(walker.nextNode()){
  const node=walker.currentNode,source=String(node.nodeValue||''),text=source.trim();
  const record=POCKET_ENGINE_MEMORY.rendered.get(node);
  if(record&&record.value!==source)POCKET_ENGINE_MEMORY.rendered.delete(node);
  if(!POCKET_ENGINE_MEMORY.labels.has(text)||!pocketEngineSafeNode(node)||POCKET_ENGINE_MEMORY.rendered.has(node))continue;
  if(!entries.has(text))entries.set(text,[]);entries.get(text).push({node,source});
 }
 const pending=[];
 for(const [text,nodes] of entries){
  const cached=eduGetCachedString(text,lang);
  if(cached){for(const {node,source} of nodes)pocketEngineApply(node,source,cached,lang);continue}
  pending.push(text);
 }
 for(let i=0;i<pending.length;i+=8){
  const chunk=pending.slice(i,i+8),key=lang+'|'+JSON.stringify(chunk);
  let job=POCKET_ENGINE_MEMORY.inflight.get(key);
  if(!job){
   const payload={};chunk.forEach((s,n)=>payload['s'+n]=s);
   job=Promise.resolve().then(()=>eduTranslateMaterial(payload,'ui-engine', 'mixed',{targetLanguage:lang})).finally(()=>POCKET_ENGINE_MEMORY.inflight.delete(key));
   POCKET_ENGINE_MEMORY.inflight.set(key,job);
  }
  let result;try{result=await job}catch{continue}
  if(!result)continue;
  for(let n=0;n<chunk.length;n++){
   const text=chunk[n],value=result['s'+n];if(typeof value!=='string'||!value.trim())continue;
   for(const {node,source} of entries.get(text))pocketEngineApply(node,source,value,lang);
  }
 }
}
function pocketEngineSchedule(){
 if(POCKET_ENGINE_MEMORY.scheduled)return;POCKET_ENGINE_MEMORY.scheduled=true;
 setTimeout(()=>{POCKET_ENGINE_MEMORY.scheduled=false;void pocketEngineTranslateRoot().catch(e=>console.warn('Translation scan failed',e))},320);
}
function pocketEngineAfterLanguageChange(){pocketEngineRestore();pocketEngineStatus();pocketEngineSchedule()}
function pocketEngineBoot(){
 if(POCKET_ENGINE_MEMORY.booted)return true;
 try{
  if(!document.body||typeof MutationObserver!=='function')return false;
  const observer=new MutationObserver(()=>pocketEngineSchedule());
  observer.observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['class','open','hidden','style']});
  POCKET_ENGINE_MEMORY.observer=observer;
  window.pocketEngineString=(src,lang)=>eduGetCachedString(String(src||''),String(lang||state.language||''))||'';
  window.pocketEngineAfterLanguageChange=pocketEngineAfterLanguageChange;
  POCKET_ENGINE_MEMORY.timer=setInterval(()=>{if(document.visibilityState!=='hidden')pocketEngineSchedule()},15000);
  POCKET_ENGINE_MEMORY.booted=true;
  pocketEngineStatus();pocketEngineSchedule();return true;
 }catch(e){POCKET_ENGINE_MEMORY.observer?.disconnect();POCKET_ENGINE_MEMORY.observer=null;if(POCKET_ENGINE_MEMORY.timer)clearInterval(POCKET_ENGINE_MEMORY.timer);POCKET_ENGINE_MEMORY.timer=null;POCKET_ENGINE_MEMORY.booted=false;console.warn('Translation engine boot failed',e);return false}
}
function pocketEngineStart(){
 try{pocketEngineBoot()}catch(e){console.warn('Translation engine startup failed',e)}
 for(const delay of [2500,9000,15000])setTimeout(()=>{if(!POCKET_ENGINE_MEMORY.booted)pocketEngineBoot()},delay);
}
`;
