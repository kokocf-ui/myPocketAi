import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {parseAnswerPages,ANSWER_PAGES_UI_SCRIPT} from './assistant_answer_pages_ui.mjs';
import {planAnswerFocus} from './answer_focus.mjs';

// ── 1. parseAnswerPages: short answers never paginate ──
assert.deepEqual(parseAnswerPages('Un răspuns scurt și clar.').pages,[],'short answer stays unpaginated');
assert.deepEqual(parseAnswerPages('A\n\nB\n\nC').pages,[],'few short blocks stay unpaginated');

// ── 2. Long structured answer paginates with section titles ──
const section=title=>'**'+title+'**\n'+Array.from({length:9},(_,i)=>'Paragraf informativ '+i+' despre subiect, cu detalii concrete și cifre reale din dovezi.').join(' ');
const longAnswer=[
 section('Prezentare generală'),
 section('Specificații tehnice'),
 section('Prețuri și oferte'),
 section('Concluzie practică')
].join('\n\n');
const parsed=parseAnswerPages(longAnswer);
assert.ok(parsed.pages.length>=2,'long structured answer is paginated');
assert.equal(parsed.pages[0].title,'Prezentare generală','first page takes its section heading');
assert.ok(parsed.pages.every(p=>p.number>=1),'pages are numbered');
const recombined=parsed.pages.map(p=>p.text).join('\n\n');
for(const piece of ['Prezentare generală','Specificații tehnice','Prețuri și oferte','Concluzie practică'])
  assert.ok(recombined.includes(piece),'all sections survive pagination: '+piece);
assert.ok(parsed.pages.every(p=>p.text.length<=2600),'no page explodes past the hard cap without a reason');

// ── 3. A large markdown table never splits across pages ──
const tableLines=['| Model | Motor | Preț | Sursă |','|---|---|---|---|'];
for(let i=1;i<=14;i++)tableLines.push('| Model '+i+' | 2.0 diesel '+i+' | '+(10000+i*500)+' € | site'+i+'.ro |');
const tableAnswer='**Comparație mașini**\nDate verificate din surse.\n\n'+tableLines.join('\n')+'\n\n'+
  Array.from({length:12},(_,i)=>'Analiză detaliată '+i+' a ofertelor de pe piață, cu argumente și repere verificate.').join('\n\n');
const tableParsed=parseAnswerPages(tableAnswer);
assert.ok(tableParsed.pages.length>=2,'table answer paginates');
const tablePages=tableParsed.pages.filter(p=>p.text.includes('| Model |'));
assert.equal(tablePages.length,1,'the table lives in exactly one page');
assert.ok(tablePages[0].text.split('\n').filter(l=>l.trim().startsWith('|')).length===16,'all 16 table lines stay together');

// ── 4. Page order preserves reading order ──
const orderAnswer=Array.from({length:10},(_,i)=>'Blocul numerotat '+i+' conține informații distincte despre subiectul cerut de utilizator, suficient de lung cât să declanșeze paginarea în ferestre și să păstreze ordinea firească a lecturii pentru orice cititor atent.').join('\n\n');
const orderParsed=parseAnswerPages(orderAnswer);
assert.ok(orderParsed.pages.length>=2,'ordered answer paginates');
const seen=orderParsed.pages.map(p=>p.text).join('\n');
for(let i=0;i<10;i++)assert.ok(seen.indexOf('Blocul numerotat '+i)>=0,'block '+i+' survives');
let cursor=-1;
for(const page of orderParsed.pages){const at=seen.indexOf(page.text.slice(0,30));assert.ok(at>cursor,'pages keep the original order');cursor=at}

// ── 5. Reader script: navigation, counter, no auto-scroll, renderPage callback ──
assert.match(ANSWER_PAGES_UI_SCRIPT,/layer\.insertBefore\(nav,body\)/,'page nav sits above the body');
assert.match(ANSWER_PAGES_UI_SCRIPT,/body\.scrollTop=0/,'each page starts at the top');
assert.match(ANSWER_PAGES_UI_SCRIPT,/← Anterioara/,'Romanian previous-page label');
assert.match(ANSWER_PAGES_UI_SCRIPT,/Următoarea →/,'Romanian next-page label');
assert.match(ANSWER_PAGES_UI_SCRIPT,/Pagina '\+\(active\+1\)\+' din '\+pages\.length/,'page counter shows X of Y');
assert.match(ANSWER_PAGES_UI_SCRIPT,/renderPage\(body,page\.text\)/,'pages render through the injected renderer');
assert.match(ANSWER_PAGES_UI_SCRIPT,/aria-pressed/,'page buttons expose pressed state');

// ── 5b. The in-page script actually EXECUTES (the device bug of 2026-12-07: a
// toString()-built script referenced module constants that never serialized,
// crashing openAnswerReader for every plain-text reply) ──
{
 const vm=await import('node:vm');
 const makeEl=tag=>{const el={tagName:tag,children:[],style:{},attrs:{},type:'',textContent:'',title:'',disabled:false,className:'',scrollTop:0,
  setAttribute(k,v){this.attrs[k]=String(v)},getAttribute(k){return k in this.attrs?this.attrs[k]:null},
  append(...nodes){this.children.push(...nodes)},
  insertBefore(node,ref){const i=this.children.indexOf(ref);this.children.splice(i<0?this.children.length:i,0,node)},
  replaceChildren(...nodes){this.children=[...nodes]},
  scrollIntoView(){}};return el};
 const sandbox={document:{createElement:makeEl},String,Math};
 vm.createContext(sandbox);
 new vm.Script(ANSWER_PAGES_UI_SCRIPT).runInContext(sandbox);
 assert.equal(typeof sandbox.parseAnswerPages,'function','in-page parser is defined');
 assert.equal(typeof sandbox.renderAnswerPages,'function','in-page renderer is defined');
 const layer=makeEl('section'),body=makeEl('div');
 let rendered=null;
 const ok=sandbox.renderAnswerPages(layer,body,longAnswer,(host,text)=>{rendered=text;host.append(makeEl('p'))});
 assert.equal(ok,true,'long answer paginates inside the page');
 assert.ok(rendered&&rendered.length>100,'page 1 rendered through the callback');
 assert.ok(layer.children.length===1&&layer.children[0].className==='answer-reader-pages-nav','nav inserted above body');
 assert.ok(body.children.length>=1,'body has rendered content and footer');
 const shortLayer=makeEl('section'),shortBody=makeEl('div');
 assert.equal(sandbox.renderAnswerPages(shortLayer,shortBody,'Un răspuns scurt.',()=>{}),false,'short answers skip pagination at runtime');
}

// ── 6. Answer focus: product/comparison questions open the research budget ──
const report=planAnswerFocus('Vreau să compar două mașini de familie, un BMW X3 și un Audi Q5, care merită cumpărată și de ce',{});
assert.equal(report.mode,'research_report','comparison question gets the research report mode');
assert.ok(report.max_tokens>=2000,'research report budget is roomy');
const priced=planAnswerFocus('Ce preț are acest model și ce oferte există acum?',{priceResearch:true});
assert.equal(priced.mode,'research_report','price research gets the research report mode');
const vehicle=planAnswerFocus('caut o mașină',{individualVehicleSearch:true});
assert.equal(vehicle.mode,'research_report','vehicle search gets the research report mode');
const casual=planAnswerFocus('salut, ce mai faci?',{});
assert.notEqual(casual.mode,'research_report','casual chat does not get the research report mode');

// ── 7. Backend wiring: amplified queries, honest tables, depth instructions ──
const backend=readFileSync(new URL('./backend.js',import.meta.url),'utf8');
assert.match(backend,/ANSWER DEPTH, TABLES AND HONESTY/,'English depth/table/honesty instructions exist');
assert.match(backend,/ADÂNCIME, TABELE ȘI ONESTITATE/,'Romanian depth/table/honesty instructions exist');
assert.match(backend,/const researchDetailQueries=\[\]/,'bounded amplified research queries exist');
assert.match(backend,/specificații tehnice date detaliate comparație/,'Romanian specification depth query exists');
assert.match(backend,/prețuri oferte recenzii păreri/,'Romanian prices/offers depth query exists');
assert.match(backend,/header row and a \|---\| separator row/,'markdown table contract is instructed');
assert.match(backend,/Never complete an unknown cell to look thorough/,'anti-fabrication for table cells is explicit');
assert.match(backend,/Never invent prices, model years, trims/,'anti-fabrication for products is explicit');
assert.match(backend,/never pad a list to look complete/,'list padding is forbidden (live-test fix)');
assert.match(backend,/fabrication red flags/,'uniform repeated prices flagged as fabrication');
assert.match(backend,/Never reference app buttons, downloads, PDF exports/,'no fake UI references (live-test fix)');
assert.match(backend,/MULTI-RESULT = TABLE/,'multi-result answers must be markdown tables (EN)');
assert.match(backend,/REZULTATE MULTIPLE = TABEL/,'multi-result answers must be markdown tables (RO)');
assert.match(backend,/chiar și unul singur/,'the table rule covers a single result too');
assert.match(backend,/chiar dacă utilizatorul nu a cerut/,'the table rule applies without the word table');
assert.match(backend,/prices may vary/,'boilerplate phrases explicitly forbidden');
assert.match(backend,/shorten earlier sections rather than cut mid-sentence/,'complete final sentence rule');
assert.match(backend,/researchDetailQueries\.length\?10:6/,'Exa widens results when depth queries are active');
assert.match(backend,/extraDepthQueries\.map\(q=>tavilyFetch\(q\)\)/,'Tavily runs the bounded depth queries');
assert.match(backend,/const API_VERSION = "v2(?:2[2-9]|[3-9]\d)"/,'API version is at least v222 for the assistant upgrade (never assert one exact number: every later backend delivery bumps it)');

// ── 8. Frontend wiring: paginated reader for long answers ──
const frontend=readFileSync(new URL('./index.js',import.meta.url),'utf8');
assert.match(frontend,/ANSWER_PAGES_UI_SCRIPT/,'answer pages script is imported and injected');
assert.match(frontend,/answerPaged=typeof renderAnswerPages==='function'&&renderAnswerPages\(/,'reader pages long answers (guarded against a missing pager script)');
assert.match(frontend,/!recipePaged&&!answerPaged&&!appendRecipeReaderText/,'unpaginated fallback preserved');
assert.match(frontend,/!recipePaged&&!answerPaged&&!/,'paged answers disable auto-scroll');
assert.match(frontend,/version: "1\.0\.(?:19[6-9]|[2-9]\d\d)"/,'UI version is at least 1.0.196 for the assistant upgrade (never assert one exact number)');
console.log('PASS: assistant answers are deep, tabular, honest and paginated');
