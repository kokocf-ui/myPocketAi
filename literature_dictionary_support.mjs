// Coverage contract for the Language & Literature quick dictionary.
// Only Romanian and English currently have authored offline entries. Every
// study-language choice is mapped to its Wiktionary language subdomain so the
// UI can offer an explicitly online, language-filtered lookup when available.
export const LIT_AUTHORED_DICTIONARY_LANGUAGES=Object.freeze(['ro','en']);

export const LIT_WIKTIONARY_LANGUAGE_NAMES=Object.freeze({
 ro:Object.freeze(['Romanian']),
 en:Object.freeze(['English']),
 fr:Object.freeze(['French']),
 de:Object.freeze(['German']),
 it:Object.freeze(['Italian']),
 es:Object.freeze(['Spanish']),
 pt:Object.freeze(['Portuguese']),
 nl:Object.freeze(['Dutch']),
 pl:Object.freeze(['Polish']),
 ru:Object.freeze(['Russian']),
 la:Object.freeze(['Latin']),
 el:Object.freeze(['Greek']),
 cy:Object.freeze(['Welsh']),
 ga:Object.freeze(['Irish']),
 fi:Object.freeze(['Finnish']),
 sv:Object.freeze(['Swedish']),
 no:Object.freeze(['Norwegian','Norwegian Bokmål','Norwegian Nynorsk']),
 da:Object.freeze(['Danish']),
 is:Object.freeze(['Icelandic']),
 cs:Object.freeze(['Czech']),
 sk:Object.freeze(['Slovak']),
 hu:Object.freeze(['Hungarian']),
 bg:Object.freeze(['Bulgarian']),
 hr:Object.freeze(['Croatian']),
 sl:Object.freeze(['Slovene','Slovenian']),
 sr:Object.freeze(['Serbo-Croatian','Serbian']),
 bs:Object.freeze(['Bosnian']),
 mk:Object.freeze(['Macedonian']),
 sq:Object.freeze(['Albanian']),
 uk:Object.freeze(['Ukrainian']),
 lt:Object.freeze(['Lithuanian']),
 lv:Object.freeze(['Latvian']),
 et:Object.freeze(['Estonian']),
 tr:Object.freeze(['Turkish']),
 be:Object.freeze(['Belarusian']),
 ca:Object.freeze(['Catalan']),
 mt:Object.freeze(['Maltese'])
});

export const LIT_WIKTIONARY_LANGUAGE_CODES=Object.freeze(Object.keys(LIT_WIKTIONARY_LANGUAGE_NAMES));

export function literatureWiktionaryCode(language=''){
 const code=String(language||'').trim().toLocaleLowerCase();
 // Older Norwegian course data can use the Bokmål code; the app's picker uses no.
 const normalized=code==='nb'?'no':code;
 return Object.prototype.hasOwnProperty.call(LIT_WIKTIONARY_LANGUAGE_NAMES,normalized)?normalized:null;
}

export function literatureDictionaryCoverage(language=''){
 const code=String(language||'').trim().toLocaleLowerCase();
 const wiktionaryCode=literatureWiktionaryCode(code);
 const offline=LIT_AUTHORED_DICTIONARY_LANGUAGES.includes(code);
 return Object.freeze({
  language:code,
  authoredOffline:offline,
  wiktionary:!!wiktionaryCode,
  wiktionaryCode,
  mode:offline?'authored-offline-plus-online':wiktionaryCode?'online-only':'unsupported'
 });
}

// Extract only definitions belonging to the selected study language from the
// structured Wiktionary REST response. Never show another language's gloss
// just because it shares a page title.
export function literatureWiktionaryMeanings(payload,language=''){
 const code=literatureWiktionaryCode(language);
 if(!code||!payload||typeof payload!=='object')return [];
 const accepted=new Set([...LIT_WIKTIONARY_LANGUAGE_NAMES[code],code]
  .map(name=>String(name).trim().toLocaleLowerCase()));
 const keys=Object.keys(payload).filter(key=>accepted.has(String(key).trim().toLocaleLowerCase()));
 const rows=keys.flatMap(key=>{
  const value=payload[key];
  return Array.isArray(value)?value:value&&typeof value==='object'?[value]:[];
 });
 const clean=value=>String(value||'')
  .replace(/<br\s*\/?\s*>/gi,' ')
  .replace(/<[^>]*>/g,' ')
  .replace(/&nbsp;|&#160;/gi,' ')
  .replace(/&amp;/gi,'&').replace(/&lt;/gi,'<').replace(/&gt;/gi,'>')
  .replace(/&quot;/gi,'"').replace(/&#39;|&apos;/gi,"'")
  .replace(/&#(\d+);/g,(_match,number)=>{
   const point=Number(number);
   return point>=0&&point<=0x10ffff?String.fromCodePoint(point):'';
  })
  .replace(/\s+/g,' ').trim().slice(0,650);
 const definitions=rows.flatMap(row=>Array.isArray(row?.definitions)?row.definitions:[])
  .map(item=>clean(item?.definition))
  .filter(text=>text.length>=3);
 return [...new Set(definitions)].slice(0,3);
}
