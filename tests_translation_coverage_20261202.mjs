// Translation engine coverage for the whole app (2 Dec 2026): the app is used across
// Europe, so every visible app label must reach the translation engine in every UI language.
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFileSync} from 'node:fs';
import {TRANSLATION_ENGINE_SCRIPT} from './translation_engine_ui.mjs';
import {EXTRA_FUN_UI_SCRIPT} from './extra_fun_ui.mjs';

// 1. The generated catalogue includes labels from JSON-encoded client scripts
//    (Communication), labels containing "var"/"return" as a word fragment, and bare
//    labels of "Label: value" lines.
const catalogue=new Set(JSON.parse(readFileSync('public/education/ui-label-catalog-v1.json','utf8')).labels);
for(const label of ['Conectare parteneri','Activează Comunicarea','Invită un prieten','Creează invitație',
 'Ai primit un cod de invitație?','Setări conectare parteneri','Prenumele tău',
 'Activate Communication to send friend invitations.','Choose variant','Completed goals','Checked by you',
 'Thought of the day','Translation engine active','About the educational content','Joke of the day'])
 assert.ok(catalogue.has(label),'catalogue misses '+label);
assert.ok(!catalogue.has('Private address 12 Oxford Street'));
assert.ok(catalogue.size<150000,'engine accepts at most 150000 labels');

// 2. Composed visible texts: only catalogued parts are sent, decorations and values stay.
const make=(text,options={})=>({nodeValue:text,isConnected:true,parentElement:{isConnected:true,getClientRects:()=>[1],closest:()=>options.private?{}:null}});
const option=make('Pack size');option.parentElement={tagName:'OPTION',isConnected:true,getClientRects:()=>[],
 parentElement:{tagName:'SELECT',isConnected:true,getClientRects:()=>[1]},closest:()=>null};
const nodes=[make('Thought of the day:'),make('A2 · Elementary'),make('✨ Choose level'),make('Completed goals: 0 / 0'),
 make('2. Choose variant'),make('John Smith, 12 Oxford Street'),make('Choose level',{private:true}),option,make('2 packs'),make('Grafic calculat local: f(x) = x²')];
const sent=[];
const context={window:{},state:{language:'el'},console,NodeFilter:{SHOW_TEXT:4},
 document:{body:{},visibilityState:'visible',getElementById:()=>null,querySelectorAll:()=>[],createTreeWalker:()=>{let i=-1;return {nextNode(){return ++i<nodes.length},get currentNode(){return nodes[i]}}}},
 MutationObserver:class{observe(){}disconnect(){}},setTimeout:()=>1,clearTimeout(){},setInterval:()=>1,clearInterval(){},
 fetch:async()=>({ok:true,json:async()=>({version:1,labels:['Thought of the day','A2','Elementary','Choose level','Completed goals','Choose variant','Pack size','packs','Grafic calculat local']})}),
 learningLabel:(ro,en)=>en,eduGetCachedString:()=>'',
 eduTranslateMaterial:async payload=>{sent.push(...Object.values(payload));return Object.fromEntries(Object.entries(payload).map(([k,v])=>[k,'EL<'+v+'>']))}};
const engine=vm.runInNewContext(TRANSLATION_ENGINE_SCRIPT+';({scan:pocketEngineTranslateRoot})',context);
await engine.scan();
assert.deepEqual(nodes.map(n=>n.nodeValue),['EL<Thought of the day>:','EL<A2> · EL<Elementary>','✨ EL<Choose level>',
 'EL<Completed goals>: 0 / 0','2. EL<Choose variant>','John Smith, 12 Oxford Street','Choose level','EL<Pack size>','2 EL<packs>','EL<Grafic calculat local>: f(x) = x²']);
assert.ok(sent.every(s=>['Thought of the day','A2','Elementary','Choose level','Completed goals','Choose variant','Pack size','packs','Grafic calculat local'].includes(s)),'only catalogued labels are sent: '+sent);
assert.ok(!sent.some(s=>/John|Oxford|0 \/ 0/.test(s)));

// 3. The engine status line is itself translated; the user content areas stay excluded.
const html=readFileSync('index.js','utf8');
assert.ok(html.includes('id="pocketEngineStatus" class="small">'));
assert.ok(TRANSLATION_ENGINE_SCRIPT.includes('#messages')&&!TRANSLATION_ENGINE_SCRIPT.includes('#pocketEngineStatus\')'));

// 4. Dates follow the UI language (not only ro/en).
assert.ok(!html.includes("state.language==='ro'?'ro-RO':'en-GB'"));

// 5. Jokes are translated in cached batches like the maxims.
assert.ok(EXTRA_FUN_UI_SCRIPT.includes("'fun-jokes-'+chunk"));
assert.ok(/function extraFunJokes\(\)[\s\S]*?showJoke\(line,current\)/.test(EXTRA_FUN_UI_SCRIPT));
const jokeCtx={setTimeout:()=>0,state:{language:'pl'},FUN_JOKES:['— A? — B.','C — D'],document:{},window:{},
 eduGetCachedString:()=>'',eduSetCachedStrings(){},learningLabel:(ro,en)=>en,
 eduTranslateMaterial:async payload=>Object.fromEntries(Object.entries(payload).map(([k,v])=>[k,'PL:'+v]))};
const fun=vm.runInNewContext(EXTRA_FUN_UI_SCRIPT+';({show:extraFunJokeShow})',jokeCtx);
const node={dataset:{},isConnected:true,setAttribute(){},removeAttribute(){},textContent:''};
fun.show(node,'C\n— D',v=>{node.textContent=v});
assert.equal(node.textContent,'C\n— D');
await new Promise(r=>setTimeout(r,10));
assert.equal(node.textContent,'PL:C\n— D');
console.log('PASS whole-app translation coverage: generated catalogue, composed labels, status, dates and jokes');
