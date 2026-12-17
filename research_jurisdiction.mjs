import {isExplicitResidenceStatement} from './conversation_context.mjs';

const normalize=value=>String(value||'').replace(/[’']/g,'').normalize('NFKD')
  .replace(/[\u0300-\u036f]/g,'').toLowerCase()
  .replace(/[^a-z0-9]+/g,' ').replace(/\s+/g,' ').trim();
const explicitCountryCodes=new Set(['UK','US','USA','GB','RO','FR','DE','IT','ES','NL','PL','CA','AU']);

function hasWordAt(text,word,start){
 const before=start===0?' ':text[start-1];
 const end=start+word.length;
 const after=end>=text.length?' ':text[end];
 return before===' '&&after===' ';
}

function negativeMention(text,start,end){
 const before=text.slice(Math.max(0,start-64),start).trimEnd();
 const after=text.slice(end,end+64).trimStart();
 const deniedBefore=/(?:\bnot(?:\s+(?:in|at|from|within))?|\bnever(?:\s+(?:in|at|from))?|\bno longer(?:\s+(?:live|reside|stay|based|located))?(?:\s+(?:in|at|from))?|\b(?:dont|do not|doesnt|does not|isnt|is not|am not|wasnt|was not)\s+(?:live|reside|stay|be|based|located)(?:\s+(?:in|at|from))?|\bnu(?:\s+(?:in|la|din))?|\bnu\s+(?:mai\s+)?(?:locuiesc|stau|sunt|traiesc)(?:\s+(?:in|la|din))?)\s*$/.test(before);
 const deniedAfter=/^(?:(?:is|are|was) not|isnt|wasnt)\s+(?:my\s+(?:country|home|residence|jurisdiction)|where i\s+(?:live|reside|am based))\b/.test(after);
 return deniedBefore||deniedAfter;
}

function countryMentions(value,countryEntries){
 const text=normalize(value),entries=Array.isArray(countryEntries)?countryEntries:[];
 if(!text||!entries.length)return {mentions:[],hasMention:false,countryCode:''};
 const byName=new Map();
 for(const entry of entries){
  if(!Array.isArray(entry)||entry.length<2)continue;
  const name=normalize(entry[0]),code=String(entry[1]||'').toUpperCase();
  if(name&&/^[A-Z]{2}$/.test(code)&&!byName.has(name))byName.set(name,code);
 }
 const found=[];
 const add=(name,code,start)=>{
  const end=start+name.length;
  if(!hasWordAt(text,name,start)||found.some(x=>x.start===start&&x.code===code))return;
  found.push({name,code,start,end,negated:negativeMention(text,start,end)});
 };
 // Full country names and established aliases are case-independent. Short
 // aliases ("uk", "us", etc.) are accepted only as explicitly upper-case codes.
 for(const [name,code] of byName){
  if(name.length<4)continue;
  let from=0,index;
  while((index=text.indexOf(name,from))!==-1){add(name,code,index);from=index+name.length;}
 }
 const raw=String(value||'').replace(/[’']/g,'');
 for(const match of raw.matchAll(/\b[A-Z]{2,3}\b/g)){
  if(!explicitCountryCodes.has(match[0]))continue;
  const name=match[0].toLowerCase(),code=byName.get(name);
  if(!code)continue;
  let from=0,index;
  while((index=text.indexOf(name,from))!==-1){add(name,code,index);from=index+name.length;}
 }
 found.sort((a,b)=>a.start-b.start||b.name.length-a.name.length);
 const positive=found.find(x=>!x.negated);
 return {mentions:found,hasMention:found.length>0,countryCode:positive?.code||''};
}

export function countryCodeFromResearchText(value,countryEntries){
 return countryMentions(value,countryEntries).countryCode;
}

export function resolveResearchCountry(message,options={}){
 const entries=options.countryEntries||[];
 const current=countryMentions(message,entries);
 if(current.countryCode)return current.countryCode;
 // A direct denial in the current turn must not resurrect the rejected country
 // from an older topic or profile.
 if(current.hasMention)return '';
 if(options.contextApplied){
  const context=countryMentions(options.contextualQuery,entries);
  if(context.countryCode)return context.countryCode;
  if(context.hasMention)return '';
 }
 if(!options.legalResearch)return '';
 // Only a user's own explicit residence declaration can supply a legal-search
 // fallback. Assistant text, UI locale, GPS, and old guesses are never evidence.
  const history=(Array.isArray(options.history)?options.history:[]).slice(-20);
  for(let i=history.length-1;i>=0;i--){
   const turn=history[i];
   if(turn?.role!=='user'||typeof turn.content!=='string'||!isExplicitResidenceStatement(turn.content))continue;
   return countryMentions(turn.content,entries).countryCode;
  }
  // Persistent memory is an explicit, user-enabled fallback only. Current
  // request mentions/denials and newer conversation statements always win.
  const remembered=String(options.memoryCountryCode||'').trim().toUpperCase();
  return /^[A-Z]{2}$/.test(remembered)&&entries.some(entry=>Array.isArray(entry)&&
    String(entry[1]||'').toUpperCase()===remembered)?remembered:'';
}
