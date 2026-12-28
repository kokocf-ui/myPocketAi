export const ASSISTANT_FOLLOW_UP_MARKER='[[POCKET_AI_FOLLOW_UPS]]';

const normalizeSuggestion=value=>String(value||'').normalize('NFD')
  .replace(/[\u0300-\u036f]/g,'').toLowerCase()
  .replace(/[^\p{L}\p{N}]+/gu,' ').replace(/\s+/g,' ').trim();

/** Validate short, distinct user prompts before they reach the chat UI. */
export function sanitizeAssistantFollowUpSuggestions(values,maxItems=3){
  const result=[],seen=new Set();
  for(const raw of Array.isArray(values)?values:[]){
    const value=String(raw||'').replace(/^\s*(?:(?:[-*•])|(?:\d+[.)]))\s*/u,'')
      .replace(/^["'“”]+|["'“”]+$/gu,'').replace(/\s+/g,' ').trim();
    const key=normalizeSuggestion(value);
    if(value.length<10||value.length>120||!key||seen.has(key)
      ||/https?:\/\/|www\.|\[\[POCKET_AI_FOLLOW_UPS\]\]/iu.test(value)
      ||/[<>]/u.test(value))continue;
    seen.add(key);result.push(value);
    if(result.length>=Math.max(1,Math.min(3,Number(maxItems)||3)))break;
  }
  return result.length>=2?result:[];
}

/** Remove the private model delimiter and return only safe, tappable prompts. */
export function extractAssistantFollowUpSuggestions(value){
  const source=String(value||'');
  const markerAt=source.lastIndexOf(ASSISTANT_FOLLOW_UP_MARKER);
  if(markerAt<0)return {reply:source,suggestions:[]};
  const reply=source.slice(0,markerAt).trimEnd();
  const tail=source.slice(markerAt+ASSISTANT_FOLLOW_UP_MARKER.length);
  const rawValues=[];
  for(const line of tail.split(/\r?\n/u)){
    const candidate=line.trim();
    if(!candidate)continue;
    const item=candidate.match(/^(?:[-*•]|\d+[.)])\s+(.+)$/u);
    if(item)rawValues.push(item[1]);
  }
  return {reply,suggestions:sanitizeAssistantFollowUpSuggestions(rawValues)};
}
