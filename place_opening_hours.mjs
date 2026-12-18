const WEEKDAYS = Object.freeze(['Mo','Tu','We','Th','Fr','Sa','Su']);
const DAY_INDEX = new Map(WEEKDAYS.map((day,index)=>[day,index]));

function parseDaySelector(selector){
 const selected=new Set();
 for(const part of String(selector||'').split(',')){
  const match=/^(Mo|Tu|We|Th|Fr|Sa|Su)(?:-(Mo|Tu|We|Th|Fr|Sa|Su))?$/i.exec(part.trim());
  if(!match)return null;
  const start=DAY_INDEX.get(match[1][0].toUpperCase()+match[1].slice(1).toLowerCase());
  const end=match[2]?DAY_INDEX.get(match[2][0].toUpperCase()+match[2].slice(1).toLowerCase()):start;
  if(start===undefined||end===undefined)return null;
  for(let day=start,steps=0;steps<7;day=(day+1)%7,steps++){
   selected.add(day);
   if(day===end)break;
  }
 }
 return selected.size?selected:null;
}

function parseTimeRanges(value){
 const input=String(value||'').trim();
 if(!input)return null;
 const ranges=[];
 for(const part of input.split(',')){
  const match=/^((?:[01]\d|2[0-3]):[0-5]\d)-((?:[01]\d|2[0-3]):[0-5]\d|24:00)$/.exec(part.trim());
  if(!match)return null;
  // A weekly table cannot represent an interval that spills into the next day
  // without changing that next day's status, so retain such cases as raw text.
  if(match[2]!=='24:00'&&match[2]<=match[1])return null;
  ranges.push({start:match[1],end:match[2]});
 }
 return ranges.length?ranges:null;
}

/**
 * Parse only the ordinary weekly subset of OSM opening_hours syntax.
 * Calendar/public-holiday rules, comments, solar times and overrides deliberately
 * fall back to the original provider text instead of being simplified incorrectly.
 */
export function parseOsmOpeningHours(value){
 const raw=String(value||'').trim();
 if(!raw||raw.length>240)return null;
 if(/^24\/7$/i.test(raw))return {type:'always_open',raw};
 const days=Array(7).fill(null);
 let hasRule=false;
 for(const rule of raw.split(';')){
  const trimmed=rule.trim();
  const split=trimmed.match(/^(\S+)\s+(.+)$/);
  if(!split)return null;
  const selected=parseDaySelector(split[1]);
  if(!selected)return null;
  const action=split[2].trim();
  const intervals=/^(?:off|closed)$/i.test(action)?[]:parseTimeRanges(action);
  if(!intervals)return null;
  for(const day of selected){
   // Overlapping selectors need the full OSM rules engine to resolve precedence.
   if(days[day]!==null)return null;
   days[day]=intervals.map(interval=>({...interval}));
  }
  hasRule=true;
 }
 if(!hasRule)return null;
 return {
  type:'weekly',
  raw,
  days:WEEKDAYS.map((day,index)=>({day,intervals:days[index]||[]}))
 };
}
