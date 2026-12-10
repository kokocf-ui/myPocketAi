// PropertyHive individual advert adapter. Facts only, no descriptions copied.
// Caller must have fetched the exact URL under its host and robots policy.
const text=s=>String(s||'').replace(/<[^>]+>/g,' ').replace(/&pound;|&#163;/gi,'£').replace(/&amp;/gi,'&').replace(/&nbsp;|&#160;/gi,' ').replace(/&#(\d+);/g,(_,n)=>String.fromCodePoint(Number(n))).replace(/\s+/g,' ').trim();
export function extractPropertyHiveOffer(html,url){
 const raw=String(html||'').slice(0,350000).replace(/<!--[\s\S]*?-->/g,'');
 const body=raw.match(/<body\b[^>]*\bclass=["']([^"']*)["']/i)?.[1]||'';
 if(!/\bsingle-property\b/.test(body)||!/(?:^|\s)on-market-yes(?:\s|$)/.test(body))return [];
 const sale=/(?:^|\s)availability-for-sale(?:\s|$)/.test(body)&&/\bdepartment-residential-sales\b/.test(body);
 const rent=/(?:^|\s)availability-(?:to-let|available-to-let)(?:\s|$)/.test(body)&&/\bdepartment-residential-lettings\b/.test(body);
 if(sale===rent||/\bavailability-(?:sold|sold-stc|let|let-agreed|under-offer|withdrawn)(?:\s|$)/.test(body))return [];
 const canonicalTag=raw.match(/<link\b(?=[^>]*\brel=["']canonical["'])[^>]*>/i)?.[0];
 const canonical=canonicalTag?.match(/\bhref=["']([^"']+)["']/i)?.[1];
 try{const u=new URL(url);if(u.protocol!=='https:'||u.username||u.password)return [];if(canonical){const c=new URL(canonical,url);if(c.origin+c.pathname.replace(/\/$/,'')!==u.origin+u.pathname.replace(/\/$/,''))return []}}catch{return []}
 const main=raw.slice(raw.search(/<body\b/i)).split(/<(?:footer)\b|id=["'](?:footer|related-properties)["']/i)[0];
 const documentTitle=text(raw.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i)?.[1]).replace(/\s+[–—|]\s+[^–—|]+$/,'');
 const title=text(main.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i)?.[1]);
 const headings=[...main.matchAll(/<h2\b[^>]*>([\s\S]*?)<\/h2>/gi)].map(m=>text(m[1]));
 const summary=headings.find(s=>/^\d{1,2}\s+Bedroom\s+/i.test(s));if(!title||!summary)return [];
 const beds=Number(summary.match(/^(\d+)/)[1]);
 const flat=/\b(?:flat|apartment|maisonette|studio)\b/i.test(summary),house=/\b(?:house|terraced|detached|bungalow)\b/i.test(summary);
 if(flat===house)return [];
 // Prices must come from a dedicated heading, never mortgage tools, menus,
 // related cards, prose price ranges or arbitrary first currency on a page.
 const priceHeadings=headings.filter(s=>/^£\s*[\d,]+(?:\.\d{2})?(?:\s+(?:Guide Price|Offers Over|Offers In Excess Of|PCM|Per Calendar Month|Per Month|PW|Per Week))*$/i.test(s));
 const prices=[...new Set(priceHeadings.map(s=>Number(s.match(/^£\s*([\d,.]+)/)[1].replace(/,/g,''))))];
 if(prices.length!==1||!Number.isFinite(prices[0])||prices[0]<=0)return [];
 let period='';if(rent){const label=priceHeadings[0];period=/\b(?:pcm|per calendar month|per month)\b/i.test(label)?'month':/\b(?:pw|per week)\b/i.test(label)?'week':'';if(!period)return []}
 return [{url,title,kind:flat?'flat':'house',mode:rent?'rent':'sale',price:prices[0],currency:'GBP',period,address:title,country:'GB',locality:documentTitle.includes(',')?documentTitle:'',bedrooms:beds,bathrooms:null,seller:new URL(url).hostname.replace(/^www\./,''),phone:'',email:'',evidenceFormat:'propertyhive-html'}];
}
