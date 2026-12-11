import {parse} from 'parse5';
// Shared structured-data ingress for property/product/service extractors.
// Never execute page scripts or infer prices from arbitrary page text.
const attrs=n=>Object.fromEntries((n.attrs||[]).map(a=>[a.name,a.value]));
const text=n=>n.nodeName==='#text'?n.value:['script','style','template'].includes(n.tagName)?'':(n.childNodes||[]).map(text).join(' ');
// REPORTED 2026-12-11: ordinary mobile searches ended with "serverul a trimis un
// răspuns care nu poate fi citit" (no usable answer). The full DOM parser added
// on 2026-12-10 ran on every fetched page (up to 12 pages × 350 KB), costing
// 40–140 ms of CPU per page, while the same JSON-LD can be read directly.
// A whole-document parse is now used ONLY when the page really carries
// microdata, RDFa or product OpenGraph metadata; JSON-LD-only pages (the
// common case for portals and agencies) take the bounded direct path.
const LD_JSON_SCRIPT=/<script\b[^>]*\btype\s*=\s*["']?application\/ld\+json["']?[^>]*>([\s\S]*?)<\/script\s*>/gi;
const MARKER_MICRODATA=/\bitemtype\s*=/i;
const MARKER_RDFA=/\btypeof\s*=/i;
const MARKER_VOCAB=/\bvocab\s*=\s*["']?https?:\/\/schema\.org\b/i;
const MARKER_OPENGRAPH=/\bproperty\s*=\s*["']?(?:og:type|og:url|product:price)/i;
function jsonLdScripts(raw){
 const out=[];
 LD_JSON_SCRIPT.lastIndex=0;
 let match;
 while((match=LD_JSON_SCRIPT.exec(raw))){
  out.push([null,match[1],'jsonld']);
  if(out.length>=40)break;
 }
 return out;
}
export function structuredDataScripts(html){
 const raw=String(html||'').slice(0,350000);
 const jsonLd=jsonLdScripts(raw);
 // Nothing structured at all: never pay for a DOM.
 if(!jsonLd.length&&!MARKER_MICRODATA.test(raw)&&!MARKER_RDFA.test(raw)&&!MARKER_VOCAB.test(raw)&&!MARKER_OPENGRAPH.test(raw))return [];
 if(!MARKER_MICRODATA.test(raw)&&!MARKER_RDFA.test(raw)&&!MARKER_VOCAB.test(raw)&&!MARKER_OPENGRAPH.test(raw))return jsonLd;
 let tree=null;
 try{tree=parse(raw)}catch{return jsonLd}
 const out=[],found=[];
 // Standard product metadata is useful when a detail page has neither
 // JSON-LD nor microdata. Require an explicit product type and individual URL.
 const metadata=Object.create(null),canonicals=[];
 function head(n){
  const a=attrs(n);
  if(n.tagName==='meta'&&a.property&&a.content){const k=a.property.toLowerCase();(metadata[k]??=[]).push(a.content)}
  if(n.tagName==='link'&&a.rel?.toLowerCase()==='canonical'&&a.href)canonicals.push(a.href);
  for(const c of n.childNodes||[])head(c);
 }
 const headNode=tree.childNodes?.find(n=>n.tagName==='html')?.childNodes?.find(n=>n.tagName==='head');if(headNode)try{head(headNode)}catch{/* a malformed head must not fail the page */}
 const unique=k=>{const values=[...new Set(metadata[k]||[])];return values.length===1?values[0]:null};
 const productUrl=unique('og:url'),productType=unique('og:type');
 if(productType==='product'&&productUrl&&(!canonicals.length||canonicals.every(u=>u===productUrl))){
  const title=unique('og:title'),price=unique('product:price:amount'),currency=unique('product:price:currency');
  if(title&&price&&currency){
   const state=(unique('product:availability')||'').toLowerCase().replace(/[ _-]/g,'');
   found.push({format:'opengraph-product',data:{'@type':'Product',url:productUrl,name:title,offers:{'@type':'Offer',url:productUrl,price,priceCurrency:currency,availability:/^(?:sold|soldout|outofstock|discontinued)$/.test(state)?'SoldOut':state}}});
  }
 }

 const type=(a,rdfa)=>{
  const value=rdfa?a.typeof:a.itemtype;
  if(!value)return '';
  const allowed=(rdfa&&a.vocab==='https://schema.org/')||/https?:\/\/schema\.org\//i.test(value);
  return allowed?value.split(/\s+/).map(t=>t.replace(/^https?:\/\/schema\.org\//i,'')).filter(t=>/^[A-Za-z]+$/.test(t)):[];
 };
 function scope(node,rdfa,inheritedVocab=''){
  const a=attrs(node),types=type({...a,vocab:a.vocab||inheritedVocab},rdfa);
  if(!types?.length)return null;
  const object={'@type':types.length===1?types[0]:types};
  const id=rdfa?a.about||a.resource:a.itemid;if(id)object.url=id;
  function children(parent,vocab){
   for(const child of parent.childNodes||[]){
    if(['script','style','template'].includes(child.tagName))continue;
    const ca=attrs(child),cv=ca.vocab||vocab;
    const scoped=rdfa?Boolean(ca.typeof):Object.hasOwn(ca,'itemscope');
    const props=(rdfa?ca.property:ca.itemprop)?.split(/\s+/).filter(Boolean)||[];
    const value=scoped?scope(child,rdfa,cv):ca.content??(child.tagName==='a'||child.tagName==='link'?ca.href:child.tagName==='time'?ca.datetime:child.tagName==='data'?ca.value:undefined)??text(child).replace(/\s+/g,' ').trim();
    for(const prop of props){
     const key=prop.replace(/^https?:\/\/schema\.org\//i,'');
     if(!/^[A-Za-z][A-Za-z0-9]*$/.test(key)||['__proto__','constructor','prototype'].includes(key)||value==null)continue;
     if(Object.hasOwn(object,key))object[key]=Array.isArray(object[key])?[...object[key],value]:[object[key],value];else object[key]=value;
    }
    if(!scoped)children(child,cv);
   }
  }
  children(node,a.vocab||inheritedVocab);return object;
 }
 function walk(n,vocab=''){
  if(['script','style','template'].includes(n.tagName))return;
  const a=attrs(n),v=a.vocab||vocab;
  if(Object.hasOwn(a,'itemscope')){const data=scope(n,false);if(data)found.push({data,format:'html-microdata'})}
  if(a.typeof){const data=scope(n,true,v);if(data)found.push({data,format:'html-rdfa'})}
  for(const child of n.childNodes||[])walk(child,v);
 }
 // A pathologically deep document used to raise "Maximum call stack size
 // exceeded" and abort the whole search; the JSON-LD already read stays valid.
 try{walk(tree)}catch{}
 for(const object of found)out.push([null,JSON.stringify(object.data),object.format]);
 return [...jsonLd,...out];
}

// Multiple encodings for one page must corroborate, not win by parser order.
export function consistentStructuredOffers(rows){
 const groups=new Map();
 for(const row of rows){const group=groups.get(row.url)||[];group.push(row);groups.set(row.url,group)}
 const result=[];
 for(const group of groups.values()){
  if(group.some(row=>row.evidenceUnavailable))continue;
  const fields=['price','currency','kind','mode','period','bedrooms'];
  if(fields.some(field=>new Set(group.map(row=>row[field]).filter(v=>v!==null&&v!==undefined&&v!=='')).size>1))continue;
  const row={...group[0]};
  for(const other of group.slice(1))for(const [field,value] of Object.entries(other))if((row[field]==null||row[field]==='')&&value!=null)row[field]=value;
  result.push(row);
 }
 return result;
}
