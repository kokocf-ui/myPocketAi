// A price is a constraint only if explicitly expressed as a cap. Never infer
// currency from location; reject ambiguous bounds rather than ignore them.
export function listingPriceConstraint(message){
 const q=String(message||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
 const marker=/\b(?:buget(?:ul)?|budget|maximum|maxim|max|pana la|sub|under|up to|at most|cel mult|pret(?:ul)?(?: maxim| de cel mult)?|price(?: cap| limit| maximum)?)\b/;
 const priceContext=/£|€|\$|\b(?:pret|pretul|price|buget|budget|lire|euro|lei|gbp|eur|usd|ron)\b/.test(q);
 const ranges=[...q.matchAll(/\b(?:intre|between)\s*(\d[\d.,]*)\s+(?:si|and)\s*(\d[\d.,]*)/g)];
 const nonYearRange=ranges.some(m=>!(/^(?:19|20)\d{2}$/.test(m[1])&&/^(?:19|20)\d{2}$/.test(m[2])));
 const minimums=[...q.matchAll(/\b(?:minimum|minim|at least|peste|above)\s*(?:£|€|\$)?\s*(\d[\d.,]*)(?:\s+([a-z]+))?/g)];
 const priceMinimum=minimums.some(m=>!(/^(?:dormitoare?|bedrooms?|beds?|camere?|rooms?)$/.test(m[2]||'')));
 if(priceContext&&(nonYearRange||priceMinimum))return {kind:'unsupported'};
 if(!marker.test(q))return {kind:'none'};
 // A request to show the price is not itself a maximum.
 if(!/\b(?:buget(?:ul)?|budget|maximum|maxim|max|pana la|sub|under|up to|at most|cel mult|pret(?:ul)? maxim|price (?:cap|limit|maximum))\b/.test(q)&&!/\b(?:pret(?:ul)?|price)\s*(?:de|:|=)?\s*(?:£|€|\$|gbp|eur|usd|ron)?\s*\d/.test(q))return {kind:'none'};
 const unit='(?:£|€|\\$|gbp|eur|usd|ron|lei|lire|euro|dollars?|pounds?)';
 const number='(\\d{1,3}(?:[,. ]\\d{3})+(?:[.,]\\d{1,2})?|\\d+(?:[.,]\\d{1,2})?)';
 const pattern=new RegExp('(?:\\b(?:buget(?:ul)?|budget|maximum|maxim|max|pana la|sub|under|up to|at most|cel mult|pret(?:ul)?(?: maxim| de cel mult)?|price(?: cap| limit| maximum)?)\\b)\\s*(?:(?:de|is|este|maxim|maximum|pana la|:|=)\\s*)*('+unit+')?\\s*'+number+'\\s*('+unit+')?','i');
 const m=q.match(pattern);if(!m)return {kind:'unsupported'};
 if(/^\s*(?:pret(?:ul)?|price)\s+(?:de\s+)?(?:£|€|\$|gbp|eur|usd|ron)?\s*\d/.test(m[0]))return {kind:'unsupported'};
 let raw=m[2].replace(/ /g,'');if(/^[\d]{1,3}(?:[,.]\d{3})+$/.test(raw))raw=raw.replace(/[,.]/g,'');else if(raw.includes(',')&&raw.includes('.')){const decimal=Math.max(raw.lastIndexOf(','),raw.lastIndexOf('.'));raw=raw.slice(0,decimal).replace(/[,.]/g,'')+'.'+raw.slice(decimal+1)}else raw=raw.replace(',','.');
 const value=Number(raw),token=(m[1]||m[3]||'').toLowerCase();
 if(m[1]&&m[3]&&m[1]!==m[3])return {kind:'unsupported'};
 const currency=/^(?:£|gbp|lire|pounds?)$/.test(token)?'GBP':/^(?:€|eur|euro)$/.test(token)?'EUR':/^(?:\$|usd|dollars?)$/.test(token)?'USD':/^(?:ron|lei)$/.test(token)?'RON':'';
 if(!Number.isFinite(value)||value<=0||!currency)return {kind:'unsupported'};
 return {kind:'max',value,currency};
}
