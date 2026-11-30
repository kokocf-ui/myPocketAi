// Pocket translation engine — one engine for every language the phone can
// select. Two pillars:
// 1) APP SHELL: the static UI ships 10 dictionaries (UI_TEXT); the engine
//    builds any of the remaining 44 supported school languages on demand from
//    the same AI translation pathway the lessons use, caches the dictionary in
//    localStorage and registers it as UI_TEXT[lang], so "any phone language"
//    translates the whole interface. The phone locale itself is followed on
//    every resume unless the user has explicitly chosen a language in Settings
//    ('mypocketai.language.source'='manual').
// 2) WHOLE APP CONTENT: a guarded MutationObserver over the entire document
//    auto-translates every rendered text that is not in the selected app
//    language — lesson topics, country/subject/year screens, science cards,
//    study cards, dialog notices — using the shared string cache and batched
//    eduTranslateMaterial calls. The conversation transcript (#messages), the
//    status/toast lines, the avatar overlay and code/form fields are skipped.
//    New screens added to the app are translated automatically, with no
//    per-language manual dictionary work.
// Everything delegates the actual AI work to eduTranslateMaterial, so caching,
// chunking, in-flight deduplication, validation and the background queue stay
// in one place.
export const TRANSLATION_ENGINE_SCRIPT=String.raw`
const POCKET_ENGINE_LANGUAGES=Object.freeze(["ro","en","fr","de","it","es","pt","nl","ru","pl","hr","sr","hu","tr","cs","sk","sl","bg","el","fi","sv","no","da","is","et","lv","lt","uk","bs","mk","sq","be","ca","ga","cy","mt","eu","gl","lb","fo","hy","ka","az","rm"]);
const POCKET_ENGINE_MEMORY={inflight:{},seen:new WeakSet(),pending:new Set(),pendingRoots:new Set(),observer:null,booted:false};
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
// Conversation bubbles hold the user's own words and the assistant's
// replies (already in the conversation language); translating them would
// corrupt both mid-stream. The toast/status/avatar lines are transient.
const POCKET_ENGINE_SKIP='SCRIPT,STYLE,NOSCRIPT,TEMPLATE,CODE,PRE,KBD,TEXTAREA,INPUT,SELECT,[data-ptr-skip],#messages,#chatStatus,#notice,#avatarOverlay,.education-paged-translate-status';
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
// Hidden views (display:none screens, closed dialogs, [hidden] notes) are
// skipped: they cost requests nobody sees and are scanned when shown.
function pocketEngineVisible(el){
 if(!el||!el.getClientRects)return true;
 return el.getClientRects().length>0;
}
function pocketEngineCollect(root,lang){
 const map=new Map();
 const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode(node){
  const text=String(node.nodeValue||'');
  if(text.trim().length<2||POCKET_ENGINE_MEMORY.seen.has(node))return NodeFilter.FILTER_REJECT;
  if(pocketEngineSkipped(node))return NodeFilter.FILTER_REJECT;
  if(!/\p{L}/u.test(text))return NodeFilter.FILTER_REJECT;
  if(!pocketEngineVisible(node.parentElement))return NodeFilter.FILTER_REJECT;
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
 let applied=0;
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
  const translated=await eduTranslateMaterial(payload,'engine:'+base+'-c'+idx+'-'+lang,'mixed',{targetLanguage:lang});
  if(!translated)return;
  const pairs=[],identical=[];
  chunk.forEach((s,i)=>{
   const out=translated['s'+i];
   if(typeof out!=='string'||!out.trim())return;
   if(out.trim()===s){identical.push(s);return}
   pairs.push([s,out]);
   for(const node of map.get(s)||[])pocketEngineReplace(node,out);
  });
  if(pairs.length)applied+=pairs.length;
  if(pairs.length)eduSetCachedStrings(pairs,lang);
  if(identical.length)pocketEngineMarkSame(lang,identical);
 }));
 if(applied&&typeof root.querySelectorAll==='function'){
  // The in-card "translation unavailable, original shown" notice is stale
  // once this engine has actually translated the content around it.
  for(const note of root.querySelectorAll('.education-paged-translate-status'))note.hidden=true;
 }
}
function pocketEngineScheduleRoot(root,identity){
 if(!root)return;
 POCKET_ENGINE_MEMORY.pendingRoots.add(root);
 if(POCKET_ENGINE_MEMORY.pending.has('tick'))return;
 POCKET_ENGINE_MEMORY.pending.add('tick');
 setTimeout(()=>{
  POCKET_ENGINE_MEMORY.pending.delete('tick');
  const roots=[...POCKET_ENGINE_MEMORY.pendingRoots];
  POCKET_ENGINE_MEMORY.pendingRoots.clear();
  roots.forEach((r,i)=>void pocketEngineTranslateRoot(r,(identity||'live')+'-r'+i).catch(()=>{}));
 },320);
}
// Whole-app observer: every screen the app renders (education views, science
// cards, dialogs, settings sub-screens) is scanned as soon as it appears, so
// new features are translated automatically without per-language dict work.
function pocketEngineObserve(){
 if(POCKET_ENGINE_MEMORY.observer||typeof MutationObserver!=='function')return;
 POCKET_ENGINE_MEMORY.observer=new MutationObserver(mutations=>{
  if(String(state.language||'ro')==='ro')return;
  for(const mutation of mutations){
   const target=mutation.target;
   if(!target||!target.closest||target.closest(POCKET_ENGINE_SKIP))continue;
   if(mutation.type==='characterData'){if(target.parentElement)pocketEngineScheduleRoot(target.parentElement,'live');continue}
   if(mutation.type==='attributes'){
    // Screen switches toggle classes/attributes on containers (display:none
    // <-> block); a scan at debounce time sees the text only if the container
    // became visible, so newly shown screens translate on navigation.
    if(typeof target.matches==='function'&&target.matches('.view,dialog,[hidden],section,div'))pocketEngineScheduleRoot(target,'show');
    continue;
   }
   for(const node of mutation.addedNodes||[]){
    if(node.nodeType!==1||!node.closest||node.closest(POCKET_ENGINE_SKIP))continue;
    pocketEngineScheduleRoot(node,'live');
   }
  }
 });
 POCKET_ENGINE_MEMORY.observer.observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['class','open','hidden','style']});
}
function pocketEngineAfterLanguageChange(){
 POCKET_ENGINE_MEMORY.seen=new WeakSet();
 if(String(state.language||'ro')==='ro')return;
 pocketEngineScheduleRoot(document.body,'lang-change');
}
function pocketEngineBoot(){
 if(POCKET_ENGINE_MEMORY.booted)return;
 POCKET_ENGINE_MEMORY.booted=true;
 // Bridge used by legacy render helpers (learningLabel & co): every string
 // the engine has translated is served from the per-language cache, so old
 // code paths display the app language without their own dictionaries.
 try{window.pocketEngineString=(src,lang)=>{try{return eduGetCachedString(String(src||''),String(lang||state.language||'ro'))||''}catch{return ''}}}catch{}
 void pocketEngineSyncPhoneLocale();
 if(!pocketEngineManualChoice()){
  window.addEventListener('pageshow',()=>{void pocketEngineSyncPhoneLocale()});
  document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')void pocketEngineSyncPhoneLocale()});
 }
 pocketEngineObserve();
 // The initial screen is server-rendered (no mutation): scan it once when the
 // app opens with a saved non-Romanian language.
 setTimeout(()=>{if(String(state.language||'ro')!=='ro')pocketEngineScheduleRoot(document.body,'boot')},600);
 // Boot watchdog: the engine must be alive even if an init path skipped the
 // first boot call (native first-install flows, late language restore).
 setTimeout(()=>{if(!POCKET_ENGINE_MEMORY.booted)pocketEngineBoot()},2500);
 setTimeout(()=>{if(!POCKET_ENGINE_MEMORY.booted)pocketEngineBoot()},9000);
}
`;
