// UI translation engine. Only known application labels are sent for translation:
// never sweep arbitrary DOM text (messages, addresses and user documents can be private).
export const TRANSLATION_ENGINE_SCRIPT=String.raw`
const POCKET_ENGINE_MEMORY={observer:null,booted:false,timer:null,scheduled:false,inflight:new Map(),rendered:new Map(),attributes:new Map(),labels:new Set(),catalogReady:false,catalogJob:null,catalogRetryAt:0,same:new Set()};
async function pocketEngineLoadCatalog(){
 if(POCKET_ENGINE_MEMORY.catalogReady)return true;
 if(POCKET_ENGINE_MEMORY.catalogJob)return POCKET_ENGINE_MEMORY.catalogJob;
 if(Date.now()<POCKET_ENGINE_MEMORY.catalogRetryAt)return false;
 POCKET_ENGINE_MEMORY.catalogJob=(async()=>{
  try{
   const response=await fetch('/education/ui-label-catalog-v1.json',{cache:'force-cache'});
   if(!response.ok)return false;
   const catalog=await response.json();
   if(catalog?.version!==1||!Array.isArray(catalog.labels)||catalog.labels.length>50000)return false;
   POCKET_ENGINE_MEMORY.labels=new Set(catalog.labels.filter(x=>typeof x==='string'&&x.length<=180));
   POCKET_ENGINE_MEMORY.catalogReady=true;return true;
  }catch{return false}
 })();
 try{return await POCKET_ENGINE_MEMORY.catalogJob}finally{
  if(!POCKET_ENGINE_MEMORY.catalogReady)POCKET_ENGINE_MEMORY.catalogRetryAt=Date.now()+15000;
  POCKET_ENGINE_MEMORY.catalogJob=null;
 }
}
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
function pocketEngineSafeAttribute(el){
 if(!el||!el.isConnected||!el.getClientRects().length)return false;
 return !el.closest('script,style,noscript,template,[contenteditable],[data-ptr-skip],#messages,#notice,#avatarOverlay,#pocketEngineStatus');
}
function pocketEngineRestore(){
 for(const [node,record] of POCKET_ENGINE_MEMORY.rendered){
  if(node.isConnected&&node.nodeValue===record.value)node.nodeValue=record.original;
 }
 POCKET_ENGINE_MEMORY.rendered.clear();
 for(const [el,records] of POCKET_ENGINE_MEMORY.attributes){
  if(el.isConnected)for(const [attr,record] of records)if(el.getAttribute(attr)===record.value)el.setAttribute(attr,record.original);
 }
 POCKET_ENGINE_MEMORY.attributes.clear();
}
function pocketEngineApplyAttribute(el,attr,source,value,lang){
 if(state.language!==lang||el.getAttribute(attr)!==source||!pocketEngineSafeAttribute(el))return;
 const trimmed=source.trim();if(!trimmed||value===trimmed)return;
 const result=source.replace(trimmed,value);el.setAttribute(attr,result);
 let records=POCKET_ENGINE_MEMORY.attributes.get(el);
 if(!records){records=new Map();POCKET_ENGINE_MEMORY.attributes.set(el,records)}
 records.set(attr,{original:source,value:result});
}
function pocketEngineApply(node,source,value,lang){
 if(state.language!==lang||!node.isConnected||node.nodeValue!==source||!pocketEngineSafeNode(node))return;
 const trimmed=source.trim();if(!trimmed||value===trimmed)return;
 const result=source.replace(trimmed,value);
 node.nodeValue=result;POCKET_ENGINE_MEMORY.rendered.set(node,{original:source,value:result});
}
async function pocketEngineTranslateRoot(){
 const lang=String(state.language||'');if(!lang||!document.body)return;
 if(!await pocketEngineLoadCatalog()||state.language!==lang)return;
 for(const node of POCKET_ENGINE_MEMORY.rendered.keys())if(!node.isConnected)POCKET_ENGINE_MEMORY.rendered.delete(node);
 for(const el of POCKET_ENGINE_MEMORY.attributes.keys())if(!el.isConnected)POCKET_ENGINE_MEMORY.attributes.delete(el);
 const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);const entries=new Map();
 while(walker.nextNode()){
  const node=walker.currentNode,source=String(node.nodeValue||''),text=source.trim();
  const record=POCKET_ENGINE_MEMORY.rendered.get(node);
  if(record&&record.value!==source)POCKET_ENGINE_MEMORY.rendered.delete(node);
  if(!POCKET_ENGINE_MEMORY.labels.has(text)||!pocketEngineSafeNode(node)||POCKET_ENGINE_MEMORY.rendered.has(node))continue;
  if(!entries.has(text))entries.set(text,[]);entries.get(text).push({node,source});
 }
 // Only known static accessibility labels, placeholders and titles are sent;
 // never read an input value or arbitrary user-provided attributes.
 for(const el of document.querySelectorAll('[placeholder],[title],[aria-label]')){
  if(!pocketEngineSafeAttribute(el))continue;
  for(const attr of ['placeholder','title','aria-label']){
   const source=el.getAttribute(attr);if(!source)continue;
   const record=POCKET_ENGINE_MEMORY.attributes.get(el)?.get(attr);
   if(record&&record.value===source)continue;
   if(record)POCKET_ENGINE_MEMORY.attributes.get(el).delete(attr);
   const text=source.trim();if(!POCKET_ENGINE_MEMORY.labels.has(text))continue;
   if(!entries.has(text))entries.set(text,[]);entries.get(text).push({el,attr,source});
  }
 }
 const apply=(item,value)=>item.node?pocketEngineApply(item.node,item.source,value,lang):pocketEngineApplyAttribute(item.el,item.attr,item.source,value,lang);
 const pending=[];
 for(const [text,nodes] of entries){
  const cached=eduGetCachedString(text,lang);
  if(cached){for(const item of nodes)apply(item,cached);continue}
  if(!POCKET_ENGINE_MEMORY.same.has(lang+'|'+text))pending.push(text);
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
   if(value.trim()===text){POCKET_ENGINE_MEMORY.same.add(lang+'|'+text);continue}
   for(const item of entries.get(text))apply(item,value);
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
  observer.observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['class','open','hidden','style','placeholder','title','aria-label']});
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
