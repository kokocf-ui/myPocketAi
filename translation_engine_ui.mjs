// Pocket translation engine — one engine for every language the phone can
// select. Two pillars:
// 1) APP SHELL: the static UI ships 10 dictionaries (UI_TEXT); the engine
//    builds any of the remaining 44 supported school languages on demand from
//    the same AI translation pathway the lessons use, caches the dictionary in
//    localStorage and registers it as UI_TEXT[lang], so "any phone language"
//    translates the whole interface. The phone locale itself is followed on
//    every resume unless the user has explicitly chosen a language in Settings
//    ('mypocketai.language.source'='manual').
// 2) LESSON CONTENT: a guarded MutationObserver over the education view
//    (#view-module) auto-translates whatever opened topic text is still in a
//    source language, using the shared string cache (EDUCATION_UI_TRANSLATIONS
//    + pocket-edu-str-v1-<lang>) and batched eduTranslateMaterial calls.
//    Exam-practice boxes keep the examination language by design and are
//    skipped via [data-ptr-skip], as are code blocks and form fields.
// Everything delegates the actual AI work to eduTranslateMaterial, so caching,
// chunking, in-flight deduplication, validation and the background queue stay
// in one place.
export const TRANSLATION_ENGINE_SCRIPT=String.raw`
const POCKET_ENGINE_LANGUAGES=Object.freeze(["ro","en","fr","de","it","es","pt","nl","ru","pl","hr","sr","hu","tr","cs","sk","sl","bg","el","fi","sv","no","da","is","et","lv","lt","uk","bs","mk","sq","be","ca","ga","cy","mt","eu","gl","lb","fo","hy","ka","az","rm"]);
const POCKET_ENGINE_MEMORY={inflight:{},seen:new WeakSet(),pending:new Set(),observer:null,booted:false};
function pocketEngineIsSupported(lang){return POCKET_ENGINE_LANGUAGES.includes(String(lang||''))}
function pocketEngineManualChoice(){try{return localStorage.getItem('mypocketai.language.source')==='manual'}catch{return false}}
function pocketEngineUiDictKey(lang){return 'mypocketai.ui-text-'+String(lang||'')}
function pocketEngineLoadUiDict(lang){
 try{const raw=localStorage.getItem(pocketEngineUiDictKey(lang));if(!raw)return null;
  const dict=JSON.parse(raw);
  return (dict&&typeof dict==='object'&&typeof dict.homeTitle==='string'&&typeof dict.settings==='string')?dict:null;
 }catch{return null}
}
function pocketEngineSaveUiDict(lang,dict){
 try{localStorage.setItem(pocketEngineUiDictKey(lang),JSON.stringify(dict));
  const list=JSON.parse(localStorage.getItem('mypocketai.ui-engine-langs')||'[]');
  if(Array.isArray(list)&&!list.includes(lang)){list.push(lang);localStorage.setItem('mypocketai.ui-engine-langs',JSON.stringify(list))}
 }catch{}
}
function pocketEngineAvailableLanguages(){
 const keys=Object.keys(UI_TEXT);
 try{const list=JSON.parse(localStorage.getItem('mypocketai.ui-engine-langs')||'[]');
  if(Array.isArray(list))for(const l of list)if(pocketEngineIsSupported(l)&&!keys.includes(l))keys.push(l);
 }catch{}
 return keys;
}
// Validate a built or cached dictionary before merging it into UI_TEXT.
function pocketEngineValidUiDict(dict,base){
 if(!dict||typeof dict!=='object')return false;
 if(typeof dict.homeTitle!=='string'||!dict.homeTitle.trim())return false;
 if(typeof dict.settings!=='string'||!dict.settings.trim())return false;
 if(!Array.isArray(dict.cards)||!base||!Array.isArray(base.cards)||dict.cards.length!==base.cards.length)return false;
 return true;
}
// Build UI_TEXT[lang] from the shipped English dictionary through the same
// educational translation pathway; validate the shape before registering.
async function pocketEngineBuildUiDictionary(lang){
 const base=UI_TEXT.en||UI_TEXT.ro;
 const translated=await eduTranslateMaterial(base,'uitext:'+String(lang),'en',{targetLanguage:lang,priority:true});
 if(!pocketEngineValidUiDict(translated,base))return null;
 return translated;
}
// Missing deep keys (settings labels, module titles, send actions) mark a
// locale that only carries the European core navigation dictionary.
function pocketEngineDictComplete(lang){
 const dict=UI_TEXT[lang];
 if(!dict)return false;
 for(const key of ['settingsLanguage','chooseDomain','quickTitle','send','clearHistory'])
  if(typeof dict[key]!=='string'||!dict[key].trim())return false;
 return true;
}
// Merge a dictionary so existing translations win and the AI output only
// fills gaps; moduleTitle merges per key.
function pocketEngineMergeUiDict(lang,dict){
 const current=UI_TEXT[lang]||{};
 return {...dict,...current,moduleTitle:{...(dict&&dict.moduleTitle||{}),...(current.moduleTitle||{})}};
}
async function pocketEngineBuildAndMerge(lang){
 try{
  const dict=await pocketEngineBuildUiDictionary(lang);
  if(dict){pocketEngineSaveUiDict(lang,dict);UI_TEXT[lang]=pocketEngineMergeUiDict(lang,dict);applyUiLanguage()}
 }catch{}
}
async function pocketEngineApplyLanguage(lang){
 if(!pocketEngineIsSupported(lang))return false;
 lang=String(lang);
 const applyNow=()=>{if(state.language!==lang){state.language=lang;applyUiLanguage();if(typeof syncLanguageMenu==='function')syncLanguageMenu()}};
 if(UI_TEXT[lang]){
  // Shipped or European-merged dictionary: switch instantly, then fill any
  // missing deep keys once through the AI pathway (cached afterwards).
  applyNow();
  if(!pocketEngineDictComplete(lang)){
   const cached=pocketEngineLoadUiDict(lang);
   if(cached&&pocketEngineValidUiDict(cached,UI_TEXT.en||UI_TEXT.ro)){UI_TEXT[lang]=pocketEngineMergeUiDict(lang,cached);applyUiLanguage()}
   else if(!POCKET_ENGINE_MEMORY.inflight[lang])POCKET_ENGINE_MEMORY.inflight[lang]=pocketEngineBuildAndMerge(lang).finally(()=>{delete POCKET_ENGINE_MEMORY.inflight[lang]});
  }
  return true;
 }
 applyNow();
 const cached=pocketEngineLoadUiDict(lang);
 if(cached&&pocketEngineValidUiDict(cached,UI_TEXT.en||UI_TEXT.ro)){
  UI_TEXT[lang]=pocketEngineMergeUiDict(lang,cached);
  applyUiLanguage();if(typeof syncLanguageMenu==='function')syncLanguageMenu();
  return true;
 }
 if(POCKET_ENGINE_MEMORY.inflight[lang])return POCKET_ENGINE_MEMORY.inflight[lang];
 POCKET_ENGINE_MEMORY.inflight[lang]=pocketEngineBuildUiDictionary(lang).then(dict=>{
  delete POCKET_ENGINE_MEMORY.inflight[lang];
  if(dict){UI_TEXT[lang]=pocketEngineMergeUiDict(lang,dict);pocketEngineSaveUiDict(lang,dict);applyUiLanguage();if(typeof syncLanguageMenu==='function')syncLanguageMenu()}
  return Boolean(dict);
 }).catch(()=>{delete POCKET_ENGINE_MEMORY.inflight[lang];return false});
 return POCKET_ENGINE_MEMORY.inflight[lang];
}
// Language-select interception: every user selection marks a manual choice;
// the engine only takes over when the language has no dictionary at runtime.
function pocketEngineHandleLanguageSelection(value){
 const lang=String(value||'');
 if(!pocketEngineIsSupported(lang))return false;
 try{localStorage.setItem('mypocketai.language.source','manual')}catch{}
 if(UI_TEXT[lang]){void pocketEngineApplyLanguage(lang);return false}
 pocketFirstInstallAutoLanguage=false;
 void pocketEngineApplyLanguage(lang);
 return true;
}
// Follow the phone locale across resume events unless the user chose manually.
function pocketEngineSyncPhoneLocale(){
 if(pocketEngineManualChoice()||pocketFirstInstallAutoLanguage===false)return false;
 const locale=String(navigator.language||navigator.languages&&navigator.languages[0]||'en');
 let last='';
 try{last=localStorage.getItem('mypocketai.phoneLocale')||''}catch{}
 if(last===locale)return false;
 try{localStorage.setItem('mypocketai.phoneLocale',locale)}catch{}
 const lang=pocketLanguageFromLocale(locale);
 if(!pocketEngineIsSupported(lang)||lang===state.language)return false;
 void pocketEngineApplyLanguage(lang);
 return true;
}
// ---- Lesson content auto-translation -------------------------------------
const POCKET_ENGINE_SKIP='SCRIPT,STYLE,NOSCRIPT,TEMPLATE,CODE,PRE,KBD,TEXTAREA,INPUT,SELECT,[data-ptr-skip]';
const POCKET_ENGINE_SAME_KEY='pocket-engine-same-';
function pocketEngineLoadSameCache(lang){
 try{return JSON.parse(localStorage.getItem(POCKET_ENGINE_SAME_KEY+lang)||'{}')||{}}catch{return{}}
}
function pocketEngineMarkSame(lang,list){
 try{const map=pocketEngineLoadSameCache(lang);
  for(const s of list)map[s]=1;
  const keys=Object.keys(map);if(keys.length>700)for(const old of keys.slice(0,keys.length-600))delete map[old];
  localStorage.setItem(POCKET_ENGINE_SAME_KEY+lang,JSON.stringify(map));
 }catch{}
}
function pocketEngineSkipped(node){
 let el=node.parentElement;
 while(el){if(el.matches&&el.matches(POCKET_ENGINE_SKIP))return true;el=el.parentElement}
 return false;
}
function pocketEngineCollect(root,lang){
 const map=new Map();
 const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode(node){
  const text=String(node.nodeValue||'');
  if(text.trim().length<2||POCKET_ENGINE_MEMORY.seen.has(node))return NodeFilter.FILTER_REJECT;
  if(pocketEngineSkipped(node))return NodeFilter.FILTER_REJECT;
  if(!/\p{L}/u.test(text))return NodeFilter.FILTER_REJECT;
  return NodeFilter.FILTER_ACCEPT;
 }});
 const nodes=[];
 while(walker.nextNode())nodes.push(walker.currentNode);
 for(const node of nodes){
  const text=String(node.nodeValue||'');
  const trimmed=text.trim();
  if(map.has(trimmed))map.get(trimmed).push(node);
  else map.set(trimmed,[node]);
 }
 return map;
}
function pocketEngineReplace(node,translation){
 const text=String(node.nodeValue||''),trimmed=text.trim();
 if(!trimmed||translation===trimmed)return;
 node.nodeValue=text.replace(trimmed,translation);
 POCKET_ENGINE_MEMORY.seen.add(node);
}
async function pocketEngineTranslateRoot(root,identity){
 const lang=String(state.language||'ro');
 if(!root||!root.isConnected||lang==='ro'||!pocketEngineIsSupported(lang))return;
 const map=pocketEngineCollect(root,lang);
 if(!map.size)return;
 const same=pocketEngineLoadSameCache(lang);
 const unknown=[];
 for(const [src] of map){
  const cached=eduGetCachedString(src,lang);
  if(cached&&cached!==src){for(const node of map.get(src))pocketEngineReplace(node,cached);continue}
  if(same[src])continue;
  unknown.push(src);
 }
 if(!unknown.length)return;
 const chunks=[];
 let cur=[],size=0;
 for(const src of unknown){
  const len=src.length;
  if(cur.length&&(cur.length>=10||size+len>6000)){chunks.push(cur);cur=[];size=0}
  if(len<=900){cur.push(src);size+=len}
 }
 if(cur.length)chunks.push(cur);
 const base=String(identity||'lesson');
 await Promise.all(chunks.map(async(chunk,idx)=>{
  const payload={};chunk.forEach((s,i)=>{payload['s'+i]=s});
  const translated=await eduTranslateMaterial(payload,'engine:'+base+'-c'+idx+'-'+lang,'ro',{targetLanguage:lang});
  if(!translated)return;
  const pairs=[],identical=[];
  chunk.forEach((s,i)=>{
   const out=translated['s'+i];
   if(typeof out!=='string'||!out.trim())return;
   if(out.trim()===s){identical.push(s);return}
   pairs.push([s,out]);
   for(const node of map.get(s)||[])pocketEngineReplace(node,out);
  });
  if(pairs.length)eduSetCachedStrings(pairs,lang);
  if(identical.length)pocketEngineMarkSame(lang,identical);
 }));
}
function pocketEngineScheduleRoot(root,identity){
 const key=(root&&root.id)||'view';
 if(POCKET_ENGINE_MEMORY.pending.has(key))return;
 POCKET_ENGINE_MEMORY.pending.add(key);
 setTimeout(()=>{
  POCKET_ENGINE_MEMORY.pending.delete(key);
  void pocketEngineTranslateRoot(document.getElementById(key)||root,identity||key).catch(()=>{});
 },320);
}
function pocketEngineObserve(){
 if(POCKET_ENGINE_MEMORY.observer||typeof MutationObserver!=='function')return;
 POCKET_ENGINE_MEMORY.observer=new MutationObserver(mutations=>{
  if(String(state.language||'ro')==='ro')return;
  for(const mutation of mutations){
   const target=mutation.target;
   if(!target||!target.closest)continue;
   const host=target.closest('#view-module,#moduleQuickLayer');
   if(!host)continue;
   const root=host.querySelector('#moduleContent')||host;
   pocketEngineScheduleRoot(root,'module');
   return;
  }
 });
 POCKET_ENGINE_MEMORY.observer.observe(document.body,{childList:true,subtree:true});
}
function pocketEngineAfterLanguageChange(){
 POCKET_ENGINE_MEMORY.seen=new WeakSet();
 if(String(state.language||'ro')==='ro')return;
 const root=document.getElementById('moduleContent')||document.getElementById('view-module');
 if(root)pocketEngineScheduleRoot(root,'module-lang');
}
function pocketEngineBoot(){
 if(POCKET_ENGINE_MEMORY.booted)return;
 POCKET_ENGINE_MEMORY.booted=true;
 void pocketEngineSyncPhoneLocale();
 if(!pocketEngineManualChoice()){
  window.addEventListener('pageshow',()=>{void pocketEngineSyncPhoneLocale()});
  document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')void pocketEngineSyncPhoneLocale()});
 }
 pocketEngineObserve();
}
`;
