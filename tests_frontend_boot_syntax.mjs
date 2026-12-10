import assert from 'node:assert/strict';
import vm from 'node:vm';
import frontend from './index.js';

// Browser boot uses one large inline strict script. A single duplicate declaration
// prevents the whole interface from appearing after the native avatar finishes.
const response=await frontend.fetch(new Request('https://boot-check.test/'));
assert.equal(response.status,200,'frontend HTML is served');
const html=await response.text();
const script=html.match(/<script>([\s\S]*?)<\/script>/)?.[1];
assert.ok(script&&script.length>100000,'generated app script exists');
new vm.Script(script,{filename:'mypocketai-embedded-app.js'});

// Wrangler/esbuild wraps nested parser helpers with __name(...) during
// production bundling. The inline WebView script must provide that helper.
const helperAt=script.indexOf('const __name=(target,value)=>');
const parserAt=script.indexOf('function parseJourneyExpression(');
assert.ok(helperAt>0&&parserAt>helperAt,
 'Embedded destination parser must include its esbuild name helper BEFORE the parser');
const helperLine=script.slice(helperAt,script.indexOf('\n',helperAt));
const named=vm.runInNewContext(helperLine+'\n__name((x)=>x.trim(), "cleanSuffix")');
assert.equal(named.name,'cleanSuffix','Production-style compiled helper is available');
assert.equal(named('  Basildon  '),'Basildon','Wrapped parser helper remains callable');

assert.ok(script.includes('function foreignStudyButton('),'languages button has isolated name');
assert.ok(script.includes('function languageOpen(stage)'),'language learning mounted');
assert.ok(script.includes('function scienceJourneyShowChoices(stage)'),'sciences preserved');
assert.ok(script.includes('function openLearningSubject(key)'),'education navigation preserved');
console.log('PASS frontend boot: generated inline JavaScript compiles without duplicate declarations');

// Device capture 2026-12-08: compactTablesForNarrowScreens turns listing
// tables into one-line rows ("value · value · link") with no label prefixes.
{
 const fnStart=script.indexOf('function compactTablesForNarrowScreens(host){');
 const fnEnd=script.indexOf('function appendStructuredCollectionTable(host,record){');
 assert.ok(fnStart>0&&fnEnd>fnStart,'compact table function is in the app script');
 const mk=tag=>{const el={tagName:tag.toUpperCase(),children:[],style:{},className:'',_text:'',
  get textContent(){return this._text||this.children.map(c=>c.textContent).join('')},
  set textContent(v){this._text='';this.children=[];if(String(v)){const t=mk('#text');t._text=String(v);t._parent=this;this.children.push(t)}},
  append(...n){for(const x of n){if(x&&x._parent)x._parent.children=x._parent.children.filter(c=>c!==x);this.children.push(x);if(x)x._parent=this}},
  removeChild(n){this.children=this.children.filter(c=>c!==n)},
  querySelector(sel){const t=sel.split(' ').pop().toUpperCase();const find=el=>el.children.find(c=>c.tagName===t)||el.children.map(find).find(Boolean);return find(this)||null},
  querySelectorAll(sel){const t=sel.toUpperCase();const out=[];const walk=e=>{for(const c of e.children){if(c.tagName===t)out.push(c);walk(c)}};walk(this);return out},
  closest(){return this._wrap||null},
  replaceWith(n){this._replacedWith=n},
  get firstChild(){return this.children[0]||null},
  setAttribute(){}};return el};
 const ctx={document:{createElement:mk}};
 vm.createContext(ctx);
 new vm.Script(script.slice(fnStart,fnEnd)).runInContext(ctx);
 const table=mk('table'),wrap=mk('div');table._wrap=wrap;
 const thead=mk('thead'),htr=mk('tr');['Adresă','Preț','Sursă'].forEach(h=>{const th=mk('th');th.textContent=h;htr.append(th)});thead.append(htr);table.append(thead);
 const tbody=mk('tbody');
 for(const vals of [['Grays, RM17','£995 pcm','Rightmove'],['Chafford','£1,500 pcm','']]){
  const tr=mk('tr');for(const v of vals){const td=mk('td');if(v==='Rightmove'){const a=mk('a');a.textContent='Rightmove';td.append(a)}else td.textContent=v;tr.append(td)}tbody.append(tr);
 }
 table.append(tbody);
 const host=mk('div');host.append(table);
 ctx.compactTablesForNarrowScreens(host);
 const list=wrap._replacedWith;
 assert.ok(list&&list.className==='answer-list-compact','table replaced with the compact list');
 assert.equal(list.children.length,2,'two visible rows (the empty-source row still lists)');
 assert.ok(!/Adresă|Preț|Sursă/.test(list.textContent),'no label prefixes in the compact rows');
 assert.ok(list.textContent.includes('£995 pcm')&&list.textContent.includes('Rightmove'),'values and source link kept');
}
