import fs from 'node:fs';
const B=String.fromCharCode(92);
const lines=fs.readFileSync('listing_price_constraint.mjs','utf8').split('\n');
let hits=0;
for(let i=0;i<lines.length;i++){
 const l=lines[i];
 if(l.includes('const realRange=ranges.find')){
  lines[i]=' const realRange=ranges.find(r=>!(/^(?:19|20)'+B+'d{2}$/.test(r.min)&&/^(?:19|20)'+B+'d{2}$/.test(r.max)));';hits++;
 }else if(l.includes('const u=q.match')&&l.includes('currency=cur(u')){
  lines[i]="  if(!currency){const u=q.match(/£|\u20ac|"+B+"$|"+B+"b(?:gbp|eur|usd|ron|lei|lire"+B+"s+sterline|sterline|sterling|lire|euro|dollars?|pounds?)"+B+"b/);currency=cur(u?u[0].toLowerCase():'')}";hits++;
 }
}
if(hits!==2)throw new Error('hits='+hits);
fs.writeFileSync('listing_price_constraint.mjs',lines.join('\n'));
console.log('literal regexes fixed');
