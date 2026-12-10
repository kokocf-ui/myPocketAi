// assistant_intent_triggers.mjs
// USER RULE 2026-12-07: the assistant must NOT be a mechanical keyword dialog. The
// user is never required to phrase a question in a special way or count words.
// This file is the instruction set that maps ANY natural phrasing (RO/EN) to
// automatic directives: table presentation, exhaustive lists, hard filtering by
// given criteria (price, year, location...) where everything that does not match
// is thrown out, and amplified search.
//
// Triggers are deliberately synonym-rich and diacritic-tolerant: the user may say
// "tabel", "într-un tabel", "sub formă de tabel", "table", "matrix" and all must
// force a markdown table; "toate modelele", "lista completă", "all options" must
// force an exhaustive list; "sub 5000€", "până în 10000 lei", "under 5k" must
// hard-filter the results by price.

const DIACRITIC_FOLD = value => String(value||'')
  .toLowerCase()
  .replace(/ă/g,'a').replace(/â/g,'a').replace(/î/g,'i')
  .replace(/ș/g,'s').replace(/ş/g,'s').replace(/ț/g,'t').replace(/ţ/g,'t');

function normalizeNumber(raw) {
  const cleaned=String(raw||'').replace(/\./g,'').replace(/\s/g,'').replace(/,/g,'.');
  const value=Number(cleaned);
  return Number.isFinite(value)&&value>0?value:null;
}

function currencyFrom(fragment) {
  const f=DIACRITIC_FOLD(fragment);
  if(/\b(ron|lei)\b/.test(f)||/lei/.test(f))return 'RON';
  if(/€|eur|euro/.test(f))return 'EUR';
  if(/\$|usd|dollars?/.test(f))return 'USD';
  if(/£|gbp|pounds?/.test(f))return 'GBP';
  return null;
}

const PRICE_MAX_PATTERNS=[
  /(?:sub|pana\s*la|pana\s+in|maxim|cel\s+mult|nu\s+(?:mai\s+mult\s+de|depaseste)|nu\s+trece\s+de|in\s+bugetul|buget\s*(?:de|:)?|cel\s+tarziu)\s*(?:de\s+)?([\d.,]+)\s*(ron|lei|€|eur|euro|\$|usd|dollar[s]?|£|gbp|pound[s]?)/gi,
  /(?:under|below|less\s+than|up\s+to|at\s+most|max(?:imum)?|no\s+more\s+than|within|budget\s*(?:of|:)?|cheaper\s+than)\s*(?:of\s+)?([\d.,]+)\s*(ron|lei|€|eur|euro|\$|usd|dollars?|£|gbp|pounds?)/gi,
  /(?:sub|pana\s*la|pana\s+in|maxim|cel\s+mult|buget)\s*(?:de\s+)?([\d.,]+)\s*(?:k|m)\b/gi
];
const PRICE_MIN_PATTERNS=[
  /(?:peste|de\s+la|minim|incepand\s*(?:cu|de\s+la)|nu\s+sub)\s*(?:de\s+)?([\d.,]+)\s*(ron|lei|€|eur|euro|\$|usd|dollar[s]?|£|gbp|pound[s]?)/gi,
  /(?:over|above|more\s+than|from|at\s+least|starting\s*(?:at|from)|no\s+less\s+than)\s*(?:of\s+)?([\d.,]+)\s*(ron|lei|€|eur|euro|\$|usd|dollars?|£|gbp|pounds?)/gi
];
const PRICE_RANGE_PATTERNS=[
  /(?:intre|de\s+la)\s*([\d.,]+)\s*(?:si|-|–|to|and)\s*([\d.,]+)\s*(ron|lei|€|eur|euro|\$|usd|dollar[s]?|£|gbp|pound[s]?)/gi,
  /(?:between)\s*([\d.,]+)\s*(?:and|-|–|to)\s*([\d.,]+)\s*(ron|lei|€|eur|euro|\$|usd|dollars?|£|gbp|pounds?)/gi,
  /([\d.,]+)\s*(ron|lei|€|eur|euro|\$|usd|dollars?|£|gbp|pounds?)\s*(?:si|-|–|to|and)\s*([\d.,]+)\s*(?:\2)/gi
];

const LIST_NOUNS='model\\w*|opti\\w*|variant\\w*|tip\\w*|exempl\\w*|ofert\\w*|masin\\w*|autoturism\\w*|telefon\\w*|smartphone\\w*|laptop\\w*|tablet\\w*|cas[ăa]\\w*|apartament\\w*|imobil\\w*|servici\\w*|produs\\w*|propriet\\w*|anunt\\w*|listar\\w*|candidat\\w*|facultat\\w*|universitat\\w*|oras\\w*|tar[ăa]\\w*|joc\\w*|film\\w*|cart\\w*|retet\\w*|exerciti\\w*|subiect\\w*|ofert\\w*|optiuni\\w*';
const TABLE_TRIGGERS=[
  /\btabel\w*/i,/\btabele\w*/i,/\bsub\s+forma\s+de\s+tabel\b/i,/\bintr[-o]\s+tabel\b/i,
  /\btable\b/i,/\bmatrix\b/i,/\bspreadsheet\b/i,/\bside[\s-]by[\s-]side\s+(?:table|comparison|view)\b/i,
  /\bcomparatie\s+pe\s+coloane\b/i,/\bcompare\s+side\s+by\s+side\b/i,/\bpune[\s-]?le\s+intr[-o]\s+tabel\b/i
];
const EXHAUSTIVE_TRIGGERS=[
  new RegExp(`\\btoate\\s+(?:${LIST_NOUNS})\\b`,'i'),
  new RegExp(`\\btote\\s+(?:${LIST_NOUNS})\\b`,'i'),
  new RegExp(`\\ball(?:\\s+[a-z]+){0,2}\\s+(?:${LIST_NOUNS})\\b`,'i'),
  new RegExp(`\\bevery(?:\\s+[a-z]+){0,2}\\s+(?:${LIST_NOUNS})\\b`,'i'),
  /\blista\s+completa\b/i,/\blist(?:a|ă)\s+completa\b/i,/\bcomplete\s+list\b/i,/\bexhaustiv\w*/i,
  /\bnu\s+ma\s+limita\b/i,/\bnu\s+te\s+limita\b/i,/\bcat\s+mai\s+multe\b/i,/\bdoar\s+lista\b/i,
  /\bcomprehensive\s+(?:list|overview|comparison)\b/i
];
const COMPARE_TRIGGERS=[
  /\bcompar\w*/i,/\bfata\s+de\b/i,/\bversus\b/i,/\bvs\.?\b/i,/\bcare\s+(?:e|este|sunt)\s+mai\s+bun/i,
  /\bcompare\b/i,/\bcompared\s+to\b/i,/\bdifference\s+between\b/i,/\bdiferenta\s+dintre\b/i
];
const SOURCES_TRIGGERS=[
  /\bcu\s+surse?\b/i,/\bsursa\b/i,/\bsursele\b/i,/\blinkuri?\b/i,/\bunde\s+(?:gasesc|le\s+gasesc|sunt)\b/i,
  /\bsources?\b/i,/\bwith\s+links?\b/i,/\bshow\s+(?:the\s+)?sources\b/i
];
const YEAR_PATTERNS=[
  /(?:din|dupa|incepand\s+cu|an(?:ul|ul)?|year|from|after|since|newer\s+than)\s+(?:anul\s+)?((?:19|20)\d{2})/i,
  /\bmodel\s+(?:year\s+)?((?:19|20)\d{2})\b/i
];

function detectCriteria(text) {
  // Match on diacritic-folded text and collapse "10.000 de lei" -> "10.000 lei"
  // so any natural phrasing ("până în 10.000 de lei", "under 5k") is caught.
  const t=DIACRITIC_FOLD(String(text||'')).replace(/(\d)\s+de\s+(?=(?:lei|ron)\b)/gi,'$1 ');
  const criteria=[];
  const run=(patterns,build)=>{for(const pattern of patterns){const re=new RegExp(pattern.source,pattern.flags.includes('g')?pattern.flags:pattern.flags+'g');let match;while((match=re.exec(t))!==null){const item=build(match);if(item&&!criteria.some(c=>c.type===item.type&&c.value===item.value&&c.operator===item.operator))criteria.push(item);if(match.index===re.lastIndex)re.lastIndex++;}}};
  run(PRICE_MAX_PATTERNS,m=>{
    const value=normalizeNumber(m[1]);if(!value)return null;
    return {type:'price',operator:'max',value,currency:currencyFrom(m[2])||currencyFrom(m[0])||'any',raw:m[0].trim()};
  });
  run(PRICE_MIN_PATTERNS,m=>{
    const value=normalizeNumber(m[1]);if(!value)return null;
    return {type:'price',operator:'min',value,currency:currencyFrom(m[2])||currencyFrom(m[0])||'any',raw:m[0].trim()};
  });
  run(PRICE_RANGE_PATTERNS,m=>{
    const low=normalizeNumber(m[1]),high=normalizeNumber(m[2]);if(!low||!high)return null;
    return {type:'price',operator:'range',value:low,value2:high,currency:currencyFrom(m[3])||currencyFrom(m[0])||'any',raw:m[0].trim()};
  });
  run(YEAR_PATTERNS,m=>({type:'year',operator:'from',value:Number(m[1]),raw:m[0].trim()}));
  return criteria;
}

export function detectAnswerDirectives(text) {
  const raw=String(text||'');
  const folded=DIACRITIC_FOLD(raw);
  const match=patterns=>patterns.some(p=>p.test(raw)||p.test(folded));
  const forceTable=match(TABLE_TRIGGERS);
  const exhaustive=match(EXHAUSTIVE_TRIGGERS);
  const compare=match(COMPARE_TRIGGERS);
  const sources=SOURCES_TRIGGERS.some(p=>p.test(raw));
  const criteria=detectCriteria(raw);
  const hasCriteria=criteria.length>0;
  return {forceTable,exhaustive,compare,sources,criteria,hasCriteria,
    any:forceTable||exhaustive||compare||hasCriteria};
}

function criterionLabel(c,lang) {
  if(c.type==='price'){
    const cur=c.currency==='any'?(lang==='ro'?'lei/moneda ceruta':'requested currency'):c.currency;
    if(c.operator==='max')return lang==='ro'?`preț cel mult ${c.value} ${cur}`:`price at most ${c.value} ${cur}`;
    if(c.operator==='min')return lang==='ro'?`preț cel puțin ${c.value} ${cur}`:`price at least ${c.value} ${cur}`;
    return lang==='ro'?`preț între ${c.value} și ${c.value2} ${cur}`:`price between ${c.value} and ${c.value2} ${cur}`;
  }
  if(c.type==='year')return lang==='ro'?`an cel puțin ${c.value}`:`model year at least ${c.value}`;
  return c.raw;
}

// Prompt block appended to the assistant system message. States plainly that the
// user phrased things naturally and the directives must be honored automatically.
export function directivePromptBlock(directives,lang='ro') {
  if(!directives||!directives.any)return '';
  const parts=[];
  if(directives.forceTable)parts.push(lang==='ro'
    ?'Utilizatorul a cerut un TABEL. Răspunsul trebuie să includă obligatoriu un tabel markdown complet (antet + separator |---|) cu toate datele cerute; când există surse web pentru rânduri, ultima coloană conține obligatoriu linkul clicabil Markdown `[Nume sursă](https://...)` al paginii acelui element (nu scrie niciodată doar numele portalului fără URL); textul în jurul tabelului rămâne scurt.'
    :'The user asked for a TABLE. The answer must include a complete markdown table (header + |---| separator) with all requested data; when web sources exist for rows, the last column must carry a clickable Markdown link `[Source name](https://...)` to that item\'s source page (never write a plain portal name without a URL); keep surrounding text short.');
  if(directives.exhaustive)parts.push(lang==='ro'
    ?'Utilizatorul cere o listă EXHAUSTIVĂ („toate...”). Listează TOATE rezultatele confirmate găsite în surse, fără să te oprești la câteva exemple și fără să inventezi rânduri ca să umpli lista. Un element înseamnă o listare reală verificată (cu datele ei), nu un nume de model gol; prețuri identice repetate pe multe rânduri sau „an necunoscut” la grămadă = fabricație: șterge acele rânduri. Dacă sursele nu acoperă totul, listează doar ce e verificat și spune explicit acoperirea reală — o listă mai scurtă onestă bate una lungă inventată. Pentru liste comparative de produse/mașini/prețuri folosește un tabel markdown compact (coloane: Model | An | Specificații | Preț | Sursă), nu înșiruire. Lista se ordonează după preț crescător (sau grupată pe mărci când cererea e pe marcă) și fiecare element poartă linkul sursei și detaliile lui cheie. Încheie cu o propoziție întreagă și rămâne integral în limba conversației.'
    :'The user asked for an EXHAUSTIVE list ("all..."). List EVERY confirmed result found in the sources, never stop at a few examples and never invent rows to fill the list. An item means its own verified listing with its data, not a bare model name; repeated identical prices across rows or mass "unknown year" placeholders = fabrication: drop those rows. If sources do not cover everything, list only verified items and state the real coverage — a shorter honest list beats a longer invented one. For product/vehicle/price comparison lists use a compact markdown table (columns: Model | Year | Specs | Price | Source), not prose. The list is ordered by price ascending (or grouped by brand when brand-oriented) and every item carries its source link and key details. End with a complete sentence and keep the whole answer in the conversation language.');
  if(directives.hasCriteria){
    const labels=directives.criteria.map(c=>criterionLabel(c,lang)).join(', ');
    parts.push(lang==='ro'
      ?`FILTRE FERME (${labels}): aruncă la o parte ORICE rezultat care nu corespunde criteriului/criteriilor — nu îl include nici măcar cu mențiuni, în afară de o frază scurtă de final care spune că au fost excluse rezultate în afara criteriilor (fără a le inventa). Niciun element neconfirmat nu trece de filtru. Fiecare element trecut trebuie să aibă valoarea reală a criteriului verificată individual (ex. prețul lui propriu, nu un preț repetat uniform pentru toate rândurile).`
      :`HARD FILTERS (${labels}): throw out EVERY result that does not match the criteria — do not include them even as mentions, except one short closing line saying out-of-criteria results were excluded (never invent them). No unconfirmed item passes the filter. Every kept item must have the criterion value individually verified (its own price, not one uniform price repeated across all rows).`);
  }
  if(directives.compare)parts.push(lang==='ro'
    ?'Utilizatorul cere COMPARAȚIE: organizează răspunsul comparativ (aceleași criterii pentru fiecare variantă, tabel sau secțiuni paralele) și spune clar care variantă câștigă pe ce criteriu.'
    :'The user asks for a COMPARISON: organize the answer comparatively (same criteria for each option, table or parallel sections) and state clearly which option wins on which criterion.');
  if(directives.sources)parts.push(lang==='ro'
    ?'Cere surse: indică sursa fiecărei informații verificabile (nume + link).'
    :'Sources requested: attribute each verifiable fact to its source (name + link).');
  parts.push(lang==='ro'
    ?'Aceste directive vin din formularea liberă a utilizatorului — el NU trebuie să folosească cuvinte cheie anume. Onorează-le automat și discret, fără să-i ceri reformulări.'
    :'These directives come from the user\'s natural phrasing — they must NEVER be asked to rephrase. Honor them automatically and silently.');
  return (lang==='ro'?'\n\nDIRECTIVELE UTILIZATORULUI (detectate automat din formularea liberă):\n- ':'\n\nUSER DIRECTIVES (detected automatically from natural phrasing):\n- ')+parts.join('\n- ');
}

// Query fragment so the web search itself already respects the criteria.
export function criteriaSearchFragment(directives,lang='ro') {
  if(!directives||!directives.hasCriteria)return '';
  return directives.criteria.map(c=>{
    if(c.type==='price'){
      const cur=c.currency==='any'?'':c.currency;
      if(c.operator==='max')return lang==='ro'?`pret sub ${c.value} ${cur}`.trim():`price under ${c.value} ${cur}`.trim();
      if(c.operator==='min')return lang==='ro'?`pret peste ${c.value} ${cur}`.trim():`price over ${c.value} ${cur}`.trim();
      return lang==='ro'?`pret intre ${c.value} si ${c.value2} ${cur}`.trim():`price between ${c.value} and ${c.value2} ${cur}`.trim();
    }
    if(c.type==='year')return lang==='ro'?`an ${c.value}`:`year ${c.value}`;
    return '';
  }).filter(Boolean).join(' ');
}
