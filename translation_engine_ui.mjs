// UI translation engine. Only known application labels are sent for translation:
// never sweep arbitrary DOM text (messages, addresses and user documents can be private).
export const TRANSLATION_ENGINE_SCRIPT=String.raw`
const POCKET_ENGINE_MAX_LABEL=600;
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
   if(catalog?.version!==1||!Array.isArray(catalog.labels)||catalog.labels.length>150000)return false;
   POCKET_ENGINE_MEMORY.labels=new Set(catalog.labels.filter(x=>typeof x==='string'&&x.length<=POCKET_ENGINE_MAX_LABEL));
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
 if(!el||!el.isConnected)return false;
 const option=el.tagName==='OPTION'&&el.parentElement?.tagName==='SELECT';
 const visibleHost=option?el.parentElement:el;
 if(!visibleHost.getClientRects().length)return false;
 // Native select options have no layout rect of their own. Treat only static,
 // catalogued option labels as visible through their rendered select control.
 const excluded=option
  ?'script,style,noscript,template,code,pre,kbd,input,textarea,[contenteditable],[data-ptr-skip],[translate="no"],.notranslate,#messages,#notice,#avatarOverlay'
  :'script,style,noscript,template,code,pre,kbd,input,textarea,select,[contenteditable],[data-ptr-skip],[translate="no"],.notranslate,#messages,#notice,#avatarOverlay';
 return !el.closest(excluded);
}
function pocketEngineSafeAttribute(el){
 if(!el||!el.isConnected||!el.getClientRects().length)return false;
 return !el.closest('script,style,noscript,template,[contenteditable],[data-ptr-skip],[translate="no"],.notranslate,#messages,#notice,#avatarOverlay');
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
// A visible text is translated when it IS an app label, or when it is composed only of app
// labels joined by separators (" · ", ": ", " — ", " | ", " / ") and decorated with icons,
// numbering or final punctuation ("✨ New image", "Thought of the day: …", "A2 · Elementary").
// Only the catalogued label parts are sent; the other parts (numbers, names) stay as they are.
const POCKET_ENGINE_SEPARATORS=/(\s+[·•|—–\/]\s+|:\s+|\s+→\s+)/;
function pocketEngineCore(part){
 const labels=POCKET_ENGINE_MEMORY.labels;
 if(labels.has(part))return {pre:'',key:part,post:''};
 const m=part.match(/^([^\p{L}\p{N}]*(?:\d{1,6}(?:[.)])?\s+)?)([\s\S]*?)([\s:;,.!?…→←›»)\]]*)$/u);
 if(!m||!m[2])return null;
 if(labels.has(m[2]))return {pre:m[1],key:m[2],post:m[3]};
 return null;
}
function pocketEnginePlan(text){
 if(!text||text.length>POCKET_ENGINE_MAX_LABEL*2)return null;
 if(POCKET_ENGINE_MEMORY.labels.has(text))return [{pre:'',key:text,post:''}];
 const pieces=text.split(POCKET_ENGINE_SEPARATORS);if(pieces.length>17)return null;
 const plan=[];let keys=0;
 for(let i=0;i<pieces.length;i++){
  const piece=pieces[i];
  if(i%2===1||!piece.trim()){plan.push({text:piece});continue}
  const core=pocketEngineCore(piece);
  if(core){plan.push(core);keys++}else plan.push({text:piece});
 }
 return keys?plan:null;
}
function pocketEngineRender(plan,resolved){
 return plan.map(p=>p.key?p.pre+(resolved.get(p.key)||p.key)+p.post:p.text).join('');
}
async function pocketEngineTranslateRoot(){
 const lang=String(state.language||'');if(!lang||!document.body)return;
 if(!await pocketEngineLoadCatalog()||state.language!==lang)return;
 for(const node of POCKET_ENGINE_MEMORY.rendered.keys())if(!node.isConnected)POCKET_ENGINE_MEMORY.rendered.delete(node);
 for(const el of POCKET_ENGINE_MEMORY.attributes.keys())if(!el.isConnected)POCKET_ENGINE_MEMORY.attributes.delete(el);
 const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);const items=[];
 while(walker.nextNode()){
  const node=walker.currentNode,source=String(node.nodeValue||''),text=source.trim();
  const record=POCKET_ENGINE_MEMORY.rendered.get(node);
  if(record&&record.value!==source)POCKET_ENGINE_MEMORY.rendered.delete(node);
  if(!text||POCKET_ENGINE_MEMORY.rendered.has(node))continue;
  const plan=pocketEnginePlan(text);if(!plan||!pocketEngineSafeNode(node))continue;
  items.push({node,source,plan});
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
   const plan=pocketEnginePlan(source.trim());if(!plan)continue;
   items.push({el,attr,source,plan});
  }
 }
 const resolved=new Map(),settled=new Set(),keys=new Set();
 for(const item of items)for(const p of item.plan)if(p.key)keys.add(p.key);
 const pending=[];
 for(const key of keys){
  const cached=eduGetCachedString(key,lang);
  if(cached){resolved.set(key,cached);settled.add(key)}
  else if(POCKET_ENGINE_MEMORY.same.has(lang+'|'+key))settled.add(key);
  else pending.push(key);
 }
 const render=final=>{
  for(const item of items){
   if(item.done||!item.plan.every(p=>!p.key||settled.has(p.key)||final))continue;
   item.done=true;
   const value=pocketEngineRender(item.plan,resolved);
   if(item.node)pocketEngineApply(item.node,item.source,value,lang);else pocketEngineApplyAttribute(item.el,item.attr,item.source,value,lang);
  }
 };
 render(false);
 for(let i=0;i<pending.length;i+=8){
  const chunk=pending.slice(i,i+8),key=lang+'|'+JSON.stringify(chunk);
  let job=POCKET_ENGINE_MEMORY.inflight.get(key);
  if(!job){
   const payload={};chunk.forEach((s,n)=>payload['s'+n]=s);
   job=Promise.resolve().then(()=>eduTranslateMaterial(payload,'ui-engine', 'mixed',{targetLanguage:lang})).finally(()=>POCKET_ENGINE_MEMORY.inflight.delete(key));
   POCKET_ENGINE_MEMORY.inflight.set(key,job);
  }
  let result=null;try{result=await job}catch{}
  for(let n=0;n<chunk.length;n++){
   const text=chunk[n],value=result?.['s'+n];settled.add(text);
   if(typeof value!=='string'||!value.trim())continue;
   if(value.trim()===text){POCKET_ENGINE_MEMORY.same.add(lang+'|'+text);continue}
   resolved.set(text,value.trim());
  }
  if(state.language!==lang)return;
  render(false);
 }
 render(true);
}
function pocketEngineSchedule(){
 if(POCKET_ENGINE_MEMORY.scheduled)return;POCKET_ENGINE_MEMORY.scheduled=true;
 setTimeout(()=>{POCKET_ENGINE_MEMORY.scheduled=false;void pocketEngineTranslateRoot().catch(e=>console.warn('Translation scan failed',e))},320);
}
function pocketEngineAfterLanguageChange(){
 pocketEngineRestore();pocketEngineStatus();
 // The selected language is authoritative; do not wait for the mutation debounce.
 void pocketEngineTranslateRoot().catch(e=>console.warn('Language-change translation scan failed',e));
}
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
  pocketEngineStatus();
  // Begin translating the selected-language screen as soon as startup finishes
  // its first static render. Keep the debounce only for later DOM mutations.
  void pocketEngineTranslateRoot().catch(e=>console.warn('Initial translation scan failed',e));
  return true;
 }catch(e){POCKET_ENGINE_MEMORY.observer?.disconnect();POCKET_ENGINE_MEMORY.observer=null;if(POCKET_ENGINE_MEMORY.timer)clearInterval(POCKET_ENGINE_MEMORY.timer);POCKET_ENGINE_MEMORY.timer=null;POCKET_ENGINE_MEMORY.booted=false;console.warn('Translation engine boot failed',e);return false}
}
function pocketEngineStart(){
 try{pocketEngineBoot()}catch(e){console.warn('Translation engine startup failed',e)}
 for(const delay of [2500,9000,15000])setTimeout(()=>{if(!POCKET_ENGINE_MEMORY.booted)pocketEngineBoot()},delay);
}
`;
