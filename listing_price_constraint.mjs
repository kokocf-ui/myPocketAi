// A price is a constraint only if explicitly expressed as a bound. Never infer
// currency from location; ambiguous bounds fall back to no filter — the caller
// presents results honestly instead of refusing or inventing.
// USER RULE 2026-12-07: "între X și Y" (range) and minimum bounds are first-class
// filters, never a mechanical refusal or an empty list.
export function listingPriceConstraint(message){
 const q=String(message||'').normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase()
  // "2500 de lire" / "3000 of pounds": the article between number and currency
  // is dropped so any natural phrasing parses.
  .replace(/(\d)\s+(?:de|of|in)\s+(?=(?:lei|ron|lire|euro|pounds?|dollars?)\b)/g,'$1 ');
 const marker=/\b(?:buget(?:ul)?|budget|maximum|maxim|max|pana la|sub|under|up to|at most|cel mult|mai ieftin(?:e)? de|nu mai mult de|no more than|not more than|(?:less|fewer|cheaper) than|pret(?:ul)?(?: maxim| de cel mult)?|price(?: cap| limit| maximum)?)\b/;
 const priceContext=/£|€|\$|\b(?:pret|pretul|price|buget|budget|lire|euro|lei|gbp|eur|usd|ron)\b/.test(q);
 const num=raw=>{let s=String(raw).replace(/ /g,'');if(/^[\d]{1,3}(?:[,.]\d{3})+$/.test(s))s=s.replace(/[,.]/g,'');else if(s.includes(',')&&s.includes('.')){const d=Math.max(s.lastIndexOf(','),s.lastIndexOf('.'));s=s.slice(0,d).replace(/[,.]/g,'')+'.'+s.slice(d+1)}else s=s.replace(',','.');const n=Number(s);return Number.isFinite(n)&&n>0?n:null};
 const cur=token=>/^(?:£|gbp|lire|lire sterline|sterline|sterling|pounds?|pounds? sterling)$/i.test(token||'')?'GBP':/^(?:€|eur|euro)$/i.test(token||'')?'EUR':/^(?:\\$|usd|dollars?)$/i.test(token||'')?'USD':/^(?:ron|lei)$/i.test(token||'')?'RON':'';
 const unit='(?:£|€|\\$|gbp|eur|usd|ron|lei|lire\\s+sterline|sterline|sterling|lire|euro|dollars?|pounds?\\s+sterling|pounds?)';
 // Range: "între 2500 și 3000 de lire" / "between 500 and 700 euro" / "2500-3000 lei".
 // Range: "între 2500 și 3000 de lire" / "între 2500 de lire sterline și 3500 de lire sterline" / "2500-3000 lei".
 const rangeRe=new RegExp('\\b(?:intre|between)\\s*(\\d[\\d.,]*)\\s*(?:(?:de|in)\\s+)?('+unit+')?\\s*(?:si|and|-|–|to)\\s*(\\d[\\d.,]*)\\s*(?:(?:de|in)\\s+)?('+unit+')?','g');
 const ranges=[...q.matchAll(rangeRe)].map(m=>({min:m[1],max:m[3],unit:(m[2]||m[4]||'').toLowerCase()}))
  .concat([...q.matchAll(new RegExp('(\\d[\\d.,]*)\\s*'+unit+'\\s*(?:si|and|-|–|to)\\s*(\\d[\\d.,]*)\\s*(?:'+unit+')?','g'))].map(m=>({min:m[1],max:m[3],unit:(m[2]||'').toLowerCase()})));
 const realRange=ranges.find(r=>!(/^(?:19|20)\d{2}$/.test(r.min)&&/^(?:19|20)\d{2}$/.test(r.max)));
 if(priceContext&&realRange){
  const min=num(realRange.min),max=num(realRange.max);
  let currency=cur(realRange.unit);
  if(!currency){const u=q.match(/£|€|\$|\b(?:gbp|eur|usd|ron|lei|lire\s+sterline|sterline|sterling|lire|euro|dollars?|pounds?)\b/);currency=cur(u?u[0].toLowerCase():'')}
  if(min!==null&&max!==null&&max>min&&currency)return {kind:'range',min,max,currency};
 }
 // Minimum: "peste 2000 de lei", "de la 2500 lire", "minim 3000€", "at least 2500".
 const minimums=[...q.matchAll(new RegExp('\\b(?:minimum|minim|at least|peste|above|de la|starting\\s*(?:at|from)|no\\s+less\\s+than)\\s*(?:£|€|\\$)?\\s*(\\d[\\d.,]*)\\s*(?:(?:de|of)\\s+)?('+unit+'|dormitoare?|bedrooms?|beds?|camere?|rooms?)?','g'))];
 const priceMinimum=minimums.find(m=>!/^(?:dormitoare?|bedrooms?|beds?|camere?|rooms?)$/.test(m[2]||''));
 if(priceContext&&priceMinimum){
  const value=num(priceMinimum[1]);let currency=cur((priceMinimum[2]||'').toLowerCase());
  if(!currency){const u=q.match(/£|€|\$|\b(?:gbp|eur|usd|ron|lei|lire\s+sterline|sterline|sterling|lire|euro|dollars?|pounds?)\b/);currency=cur(u?u[0].toLowerCase():'')}
  if(value!==null&&currency)return {kind:'min',value,currency};
 }
 if(!marker.test(q))return {kind:'none'};
 // A request to show the price is not itself a maximum.
 if(!/\b(?:buget(?:ul)?|budget|maximum|maxim|max|pana la|sub|under|up to|at most|cel mult|mai ieftin(?:e)? de|nu mai mult de|no more than|not more than|(?:less|fewer|cheaper) than|pret(?:ul)? maxim|price (?:cap|limit|maximum))\b/.test(q)&&!/\b(?:pret(?:ul)?|price)\s*(?:de|:|=)?\s*(?:£|€|\$|gbp|eur|usd|ron)?\s*\d/.test(q))return {kind:'none'};
 const number='(\\d{1,3}(?:[,. ]\\d{3})+(?:[.,]\\d{1,2})?|\\d+(?:[.,]\\d{1,2})?)';
 const pattern=new RegExp('(?:\\b(?:buget(?:ul)?|budget|maximum|maxim|max|pana la|sub|under|up to|at most|cel mult|mai ieftin(?:e)? de|nu mai mult de|no more than|not more than|(?:less|fewer|cheaper) than|pret(?:ul)?(?: maxim| de cel mult)?|price(?: cap| limit| maximum)?)\\b)\\s*(?:(?:de|is|este|maxim|maximum|pana la|:|=)\\s*)*('+unit+')?\\s*'+number+'\\s*(?:(?:de|of)\\s+)?('+unit+')?','i');
 const m=q.match(pattern);if(!m)return {kind:'unsupported'};
 if(/^\s*(?:pret(?:ul)?|price)\s+(?:de\s+)?(?:£|€|\$|gbp|eur|usd|ron)?\s*\d/.test(m[0]))return {kind:'unsupported'};
 const value=num(m[2]),token=(m[1]||m[3]||'').toLowerCase();
 if(m[1]&&m[3]&&m[1]!==m[3])return {kind:'unsupported'};
 const currency=cur(token);
 if(value===null||!currency)return {kind:'unsupported'};
 return {kind:'max',value,currency};
}
