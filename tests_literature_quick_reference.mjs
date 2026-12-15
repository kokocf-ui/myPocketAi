import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFile} from 'node:fs/promises';
import {LIT_QUICK_DICTIONARY,LIT_QUICK_GRAMMAR,literatureQuickSuggestions,
 literatureQuickDefinition,literatureQuickGrammarSearch} from './literature_quick_reference.mjs';
import {LITERATURE_TASK_UI_SCRIPT} from './literature_task_ui.mjs';
import {LIT_AUTHORED_DICTIONARY_LANGUAGES,LIT_WIKTIONARY_LANGUAGE_CODES,
 literatureDictionaryCoverage,literatureWiktionaryCode,literatureWiktionaryMeanings} from './literature_dictionary_support.mjs';

assert.ok(LIT_QUICK_DICTIONARY.ro.length>=90,'Romanian dictionary must not be a tiny sample');
assert.ok(LIT_QUICK_DICTIONARY.en.length>=50,'English offline coverage');
assert.ok(LIT_QUICK_GRAMMAR.ro.length>=50,'Romanian predicate/adjective/tenses and advanced grammar');
assert.ok(LIT_QUICK_GRAMMAR.en.length>=30,'English grammar reference');
for(const [letter,language] of [['a','ro'],['p','ro'],['b','ro'],['a','en'],['s','en']]){
 const candidates=literatureQuickSuggestions(letter,language);
 assert.ok(candidates.length>=3,'Autocomplete MUST work from first letter: '+letter+'/'+language);
 assert.ok(candidates.every(w=>w.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().startsWith(letter)),
  'Prefix suggestion mismatched '+letter+'/'+language);
}
assert.ok(literatureQuickSuggestions('pă','ro').some(w=>w==='pădure'),'Accent-sensitive display and accent-insensitive matching');
assert.equal(literatureQuickDefinition('PREDICAT','ro')?.word,'Predicat');
assert.match(literatureQuickDefinition('predicat','ro')?.definition||'',/subiect/);
assert.match(literatureQuickDefinition('adjectiv','ro')?.definition||'',/însușire/);
assert.match(literatureQuickDefinition('adverb','ro')?.definition||'',/acțiuni|stări/);
for(const part of ['Timpul prezent','Timpul trecut','Timpul viitor','Perfectul compus','Imperfectul']){
 const term=literatureQuickGrammarSearch(part,'ro').find(x=>x[1]===part);
 assert.ok(term&&term[2].length>48&&term[3].length>8,'Missing meaningful verb tense '+part);
}
assert.equal(literatureQuickDefinition('carte','ro')?.source,'local');
assert.equal(literatureQuickDefinition('nonexistentword','ro'),null);
assert.equal(literatureQuickDefinition('house','fr'),null,'Do not mislabel an English entry as French offline coverage');
assert.deepEqual(literatureQuickSuggestions('a','fr'),[],'Non-authored languages must not receive English offline suggestions');
assert.deepEqual(literatureQuickGrammarSearch('','fr'),[],'Non-authored languages must not receive English grammar entries');

const indexSource=await readFile(new URL('./index.js',import.meta.url),'utf8');
const choicesLiteral=indexSource.match(/const LIT_LANGUAGES=(\[[^\n]+\]);/);
assert.ok(choicesLiteral,'Could not audit the Literature language picker');
const pickerCodes=Array.from(vm.runInNewContext(choicesLiteral[1]),row=>String(row[0]));
assert.deepEqual([...LIT_WIKTIONARY_LANGUAGE_CODES].sort(),pickerCodes.slice().sort(),
 'Every selectable Literature language must have a correctly routed Wiktionary fallback');
const countryLiteral=indexSource.match(/const LIT_COUNTRIES=(\[[\s\S]*?\n\]);/);
assert.ok(countryLiteral,'Could not audit the Literature country defaults');
const countryRows=Array.from(vm.runInNewContext(countryLiteral[1]));
for(const country of countryRows){
 const defaultLanguage=String(country[3]||'');
 if(defaultLanguage)assert.ok(LIT_WIKTIONARY_LANGUAGE_CODES.includes(defaultLanguage),
  'Country default has no dictionary route: '+country[0]+'/'+defaultLanguage);
}
assert.deepEqual([...LIT_AUTHORED_DICTIONARY_LANGUAGES].sort(),Object.keys(LIT_QUICK_DICTIONARY).sort(),
 'Keep the offline coverage audit in sync with the authored dictionary tables');
for(const code of pickerCodes){
 const coverage=literatureDictionaryCoverage(code);
 assert.equal(coverage.wiktionary,true,'Missing online dictionary route for '+code);
 assert.equal(coverage.authoredOffline,Object.hasOwn(LIT_QUICK_DICTIONARY,code),
  'Offline status must match authored dictionary data for '+code);
}
assert.equal(literatureDictionaryCoverage('la').mode,'online-only');
assert.equal(literatureWiktionaryCode('nb'),'no','Norwegian Bokmål alias');
assert.equal(literatureWiktionaryCode('unsupported'),null);
const languageScopedMeanings=literatureWiktionaryMeanings({
 French:[{definitions:[{definition:'<p>sens&nbsp;premier &amp; clair</p>'},{definition:'Deuxième sens.'}]}],
 English:[{definitions:[{definition:'wrong language definition'}]}]
},'fr');
assert.deepEqual(languageScopedMeanings,['sens premier & clair','Deuxième sens.'],
 'Online definitions must be filtered to the selected study language and rendered as plain text');
assert.deepEqual(literatureWiktionaryMeanings({English:[{definitions:[{definition:'wrong'}]}]},'fr'),[]);

class Element {
 constructor(tag='div'){
  this.tagName=tag.toUpperCase();this.children=[];this.listeners={};this.className='';this.style={cssText:''};
  this.value='';this.type='';this.hidden=false;this.attrs={};this.focused=false;this.parentNode=null;
  this._text='';
 }
 get textContent(){return this._text}
 set textContent(v){this._text=String(v||'');this.children=[]}
 append(...kids){for(const k of kids){this.children.push(k);k.parentNode=this}}
 prepend(...kids){this.children.unshift(...kids);for(const k of kids)k.parentNode=this}
 replaceChildren(...kids){this.children=[];this._text='';this.append(...kids)}
 addEventListener(type,callback){this.listeners[type]=callback}
 setAttribute(key,val){this.attrs[key]=val}
 getAttribute(key){return this.attrs[key]}
 querySelector(selector){
  if(selector==='button')return walk(this).find(x=>x.tagName==='BUTTON')||null;
  const attr=selector.match(/^\[([a-z0-9-]+)\]$/i);
  return attr?walk(this).find(x=>x.attrs?.[attr[1]]!==undefined)||null:null;
 }
 remove(){if(this.parentNode){this.parentNode.children=this.parentNode.children.filter(x=>x!==this);this.parentNode=null}}
 focus(){this.focused=true}
}
const walk=x=>[x,...(x.children||[]).flatMap(walk)];
const text=x=>walk(x).map(y=>y.textContent).filter(Boolean).join(' ');
const body=new Element('body'),host=new Element('div'),panel=new Element('section');
panel.className='lit-panel';host.append(panel);
const doc={
 body,
 createElement:tag=>new Element(tag),
 querySelector:selector=>selector==='[data-lit-quick-overlay]'?
  walk(body).find(x=>x.attrs?.['data-lit-quick-overlay']!==undefined)||null:null
};
const journey={country:'RO',grade:'5',level:'lower',language:'ro',branch:'program',stage:'grades'};
let originalBackCount=0;
const requestedUrls=[];
const ctx={
 document:doc,
 litJourney:journey,litProgram:()=>({units:[]}),litOpen:stage=>stage,
 litBack:()=>{originalBackCount++},
 LIT_BRANCHES:[],LIT_TOPICS:{grammar:[]},
 LIT_LANGUAGES:[['ro','Română','Romanian']],
 $:id=>id==='moduleContent'?host:null,
 state:{language:'ro'},
 setTimeout:()=>99,clearTimeout:()=>{},AbortController,
 URLSearchParams,
 fetch:async url=>{requestedUrls.push(String(url));throw Error('simulated network outage')}
};
vm.runInNewContext(LITERATURE_TASK_UI_SCRIPT,ctx,{filename:'lit-quick-reference-browser'});
assert.equal(typeof ctx.literatureWiktionaryCode,'function','Bundled UI must include online language routing');
assert.equal(ctx.literatureWiktionaryCode('sq'),'sq','Bundled UI must route recently omitted language codes');
assert.deepEqual(Array.from(ctx.literatureWiktionaryMeanings({
 Latin:[{definitions:[{definition:'<b>love</b>'}]}],English:[{definitions:[{definition:'not Latin'}]}]
},'la')),['love'],'Bundled definitions must be language-filtered');
ctx.litOpen('levels');
let toolbar=walk(panel).find(x=>x.attrs['data-lit-quick-entry']==='true');
assert.ok(toolbar,'Quick buttons must appear in the first window AFTER language selection, BEFORE cycles');
const actions=walk(toolbar).filter(x=>x.tagName==='BUTTON');
assert.equal(actions.length,2,'Separate dictionary and grammar buttons');
assert.match(text(actions[0]),/Dicționar/);
assert.match(text(actions[1]),/Gramatică rapidă/);
actions[0].onclick();
let overlay=doc.querySelector('[data-lit-quick-overlay]');
assert.ok(overlay,'Dictionary button must open working one-screen panel');
let input=walk(overlay).find(x=>x.tagName==='INPUT');
assert.ok(input?.focused,'Keyboard focus only after dictionary is opened');
input.value='p';input.listeners.input();
let candidates=walk(overlay).filter(x=>x.tagName==='BUTTON'&&x.getAttribute('role')==='option');
assert.ok(candidates.length>2,'First letter MUST show clickable word suggestions immediately');
assert.ok(walk(overlay).some(x=>x.className==='lit-quick-pinned'&&x.children.length>=2),
 'Mobile keyboard must never hide every suggestion: pin them directly under input');
const predicate=candidates.find(x=>/^Predicat/.test(x.textContent));
assert.ok(predicate,'Autocomplete must suggest grammatical terms as well as words');
predicate.onclick();
assert.match(text(overlay),/Parte principală de propoziție|predicat verbal/,'Tapping a suggestion must display its meaning');
ctx.litBack();
assert.equal(doc.querySelector('[data-lit-quick-overlay]'),null,'Back should close only quick reference overlay');
assert.equal(originalBackCount,0,'Back must not navigate away from study years when dictionary is open');
actions[1].onclick();
overlay=doc.querySelector('[data-lit-quick-overlay]');
assert.ok(overlay,'Grammar quick reference must open');
input=walk(overlay).find(x=>x.tagName==='INPUT');
assert.equal(input.focused,false,'Do not open keyboard automatically for grammar chips');
assert.ok(text(overlay).includes('Predicat'),'Grammar terms visible without typing');
assert.ok(walk(overlay).some(x=>x.className==='lit-quick-pinned'&&x.children.some(y=>y.textContent==='Predicat')),
 'Predicate/Adjective/Adverb quick chips must be visible without keyboard');
input.value='adve';input.listeners.input();
let matches=walk(overlay).filter(x=>x.tagName==='BUTTON'&&x.getAttribute('role')==='option');
assert.ok(matches.some(x=>x.textContent.includes('Adverb')),'Quick grammar filter must work live');
matches.find(x=>x.textContent.includes('Adverb')).onclick();
assert.match(text(overlay),/Parte de vorbire/,'Grammar term opens definition immediately');
ctx.litBack();
assert.equal(doc.querySelector('[data-lit-quick-overlay]'),null);
ctx.litBack();assert.equal(originalBackCount,1,'Normal literature Back works after closing reference');

const latinPanel=new Element('section');
const latinToolbar=ctx.literatureQuickReferenceAttach(latinPanel,{studyLanguage:'la',interfaceLanguage:'en'});
assert.ok(latinToolbar,'Dictionary must remain available for a non-Romanian/non-English study language');
const latinAction=walk(latinToolbar).find(x=>x.tagName==='BUTTON');
latinAction.onclick();
const latinOverlay=doc.querySelector('[data-lit-quick-overlay]');
const latinInfo=walk(latinOverlay).find(x=>x.className==='lit-quick-foot');
assert.match(latinInfo.textContent,/No offline entries are authored/,
 'Be explicit that a language without local entries requires online lookup');
const latinInput=walk(latinOverlay).find(x=>x.tagName==='INPUT');
latinInput.value='amor';latinInput.listeners.input();
const latinLookup=walk(latinOverlay).find(x=>x.className==='lit-quick-lookup');
assert.ok(latinLookup,'Online-only languages need a direct lookup even without local suggestions');
latinLookup.onclick();
await new Promise(resolve=>setImmediate(resolve));
assert.ok(requestedUrls.some(url=>url.startsWith('https://en.wiktionary.org/api/rest_v1/page/definition/amor')),
 'Structured central Wiktionary definitions should be tried first');
assert.ok(requestedUrls.some(url=>url.startsWith('https://la.wiktionary.org/api/rest_v1/page/definition/amor')),
 'Latin fallback must query the selected language subdomain rather than English');
assert.ok(walk(latinOverlay).some(x=>x.tagName==='A'&&x.href==='https://la.wiktionary.org/wiki/amor'),
 'The online definition must retain a direct source link in the selected language');
latinOverlay.litQuickClose();

ctx.fetch=async url=>{
 requestedUrls.push(String(url));
 return {ok:true,json:async()=>({
  French:[{definitions:[{definition:'<b>sens français</b> · premier sens'}]}],
  English:[{definitions:[{definition:'wrong English meaning'}]}]
 })};
};
const frenchPanel=new Element('section');
const frenchToolbar=ctx.literatureQuickReferenceAttach(frenchPanel,{studyLanguage:'fr',interfaceLanguage:'en'});
walk(frenchToolbar).find(x=>x.tagName==='BUTTON').onclick();
const frenchOverlay=doc.querySelector('[data-lit-quick-overlay]');
const frenchInput=walk(frenchOverlay).find(x=>x.tagName==='INPUT');
frenchInput.value='bonjour';frenchInput.listeners.input();
walk(frenchOverlay).find(x=>x.className==='lit-quick-lookup').onclick();
await new Promise(resolve=>setImmediate(resolve));
assert.match(text(frenchOverlay),/sens français/,'The selected-language Wiktionary definition should render');
assert.doesNotMatch(text(frenchOverlay),/wrong English meaning/,'Never leak another language\'s gloss into the result');
assert.ok(walk(frenchOverlay).some(x=>x.className==='lit-quick-source-note'),
 'Online definitions need visible Wiktionary source attribution');
assert.ok(walk(frenchOverlay).some(x=>x.tagName==='A'&&x.href==='https://fr.wiktionary.org/wiki/bonjour'));
frenchOverlay.litQuickClose();
console.log('PASS: Romanian/English offline coverage, all 37 language routes, source-language definitions, online-only disclosure, autocomplete and Back navigation');
