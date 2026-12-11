// Preserve genuine mode/corridor alternatives before repeated departures of
// the same service. No generated routes, times or modes; earliest arrival wins
// within each group. Also used after walking-feasibility filtering.
export function selectRomanianUrbanAlternatives(journeys, limit=4){
 const count=Math.max(1,Math.min(6,Math.floor(Number(limit))||4));
 const walk=l=>/^(walk|walking|foot|pedestrian)$/i.test(String(l.mode||''));
 const vehicles=j=>(j.legs||[]).filter(l=>!walk(l));
 const mode=j=>[...new Set(vehicles(j).map(l=>String(l.mode||'').toLowerCase()))].sort().join('+');
 const corridor=j=>vehicles(j).map(l=>[l.mode,...(l.lineNames||[]),l.fromStopId||l.from,l.toStopId||l.to].join('|')).join('>');
 const time=j=>Date.parse(j.arrivalDateTime)||Infinity;
 const sorted=[...(journeys||[])].sort((a,b)=>time(a)-time(b)||vehicles(a).length-vehicles(b).length);
 const selected=[],seen=new Set();
 const take=j=>{if(selected.length<count&&!seen.has(j)){seen.add(j);selected.push(j);}};
 // Each available combination of verified modes gets a chance first.
 const modes=new Set();for(const j of sorted){const k=mode(j);if(k&&!modes.has(k)){modes.add(k);take(j);}}
 const corridors=new Set(selected.map(corridor));
 for(const j of sorted){const k=corridor(j);if(!corridors.has(k)){corridors.add(k);take(j);}}
 for(const j of sorted)take(j);
 return selected.sort((a,b)=>time(a)-time(b));
}
