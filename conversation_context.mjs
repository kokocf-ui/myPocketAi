// Enrich research for elliptical follow-ups using recent USER turns only.
// Never treat a previous assistant answer as a verified source.
const normal=s=>String(s||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/\s+/g," ").trim();
const clean=s=>normal(s).replace(/[’']/g,"").replace(/[^a-z0-9 ]+/g," ").replace(/\s+/g," ").trim();
const polite=/^(?:salut|buna|hello|hi|hey|multumesc|mersi|thanks|thank you|ok|okay|da|nu|yes|no)[!?. ]*$/;
const start=/^(?:(?:si|iar|dar|and|but|also|what about|how about)\s+(?:(?:in|din|la|pentru|despre|at|for|about|cat|cum|cand|when|de ce|how|much|where)\b)|(?:este|e|sunt|era|erau|is it|are they|was it|does it|cat ar fi|how much would)\b)/;
const back=/\b(?:acesta|aceasta|acestea|acel|acele|asta|aceea|mentionat|precedent|anterior|acolo|it|that|those|there|earlier|previously|brut|net|gross)\b/;
const requirementsFollowup=s=>/^(?:(?:(?:si|iar|dar|deci|ok|okay|bine|but|and|so|well) )*)(?:(?:care sunt|care e|care este|ce sunt|what are|what are the|what is|what is the) )?(?:conditi\w*|cerint\w*|requirement\w*|condition\w*)(?: (?:pentru (?:asta|aceasta|acest lucru)|for (?:this|that)))?$/.test(clean(s));
const requirementsTopic=s=>/\b(?:visa|viza|eta|immigra\w*|imigra\w*|residen\w*|sedere|legal stay|settle\w*|settled|pre settled|settlement|leave to remain|indefinite leave|ilr|euss|citizenship|naturaliz\w*|naturalise\w*|asylum|permit|permis|eligib\w*|application|apply|obtin\w*|right to work|right to reside|student|family|work route|benefit|loan|mortgage|grant|scholarship|licen\w*)\b/.test(clean(s));
const selfContainedDomainRequest=s=>{
 const t=clean(s);
 return requirementsTopic(t)&&!requirementsFollowup(t)&&t.split(/\s+/).length>=8
  &&/^(?:cum pot|cum se|cum obtin|how can|how do|can i|i want to|i would like to|vreau sa|as vrea sa|tell me how|explain how)\b/.test(t);
};
const EXPLICIT_MEMORY_COMMAND_PREFIX=/^(?:(?:(?:te rog|please|kindly)\s+(?:sa\s+)?|(?:can you|could you|i want you to)\s+(?:please\s+)?))?(?:tine minte|tii minte|memoreaza|pastreaza in memorie|salveaza in memorie|remember|keep in mind|make a note|note)(?:\s+(?:ca|that|to|sa))?\s+/;
export function explicitMemoryRequestBody(value){
 const text=clean(value),match=text.match(EXPLICIT_MEMORY_COMMAND_PREFIX);
 return match?text.slice(match[0].length).trim():'';
}
export function isExplicitResidenceStatement(value){
 const original=String(value||"").trim(),commandBody=explicitMemoryRequestBody(original);
 const raw=commandBody||original;
 if(!raw||raw.length>240||(!commandBody&&/[?？]/.test(raw)))return false;
 const t=clean(raw);
 if(/\b(?:can you|could you|please|tell me|find|search|look up|what|how|where|why|need|want|help|cauta|caut|spune|arata|vreau|as vrea|poti|care|ce|cum)\b/.test(t))return false;
 const residenceRetraction=/^(?:i (?:no longer|dont|do not) (?:live|reside|stay|remain)\b|i (?:have )?moved away from\b|nu mai (?:locuiesc|stau|am resedinta|am domiciliul)\b|nu (?:locuiesc|stau) (?:in|la)\b|m am mutat din\b)/.test(t);
 return residenceRetraction||/^(?:i (?:live|reside|am based|am resident|am in|am from)|im (?:based|resident|in|from)|my (?:home|residence|address) is|i moved to|i have moved to|locuiesc|stau|sunt (?:in|stabilit\w*|rezident\w*)|am domiciliul|am resedinta|m am mutat|domiciliez)\b/.test(t);
}
function dependent(s){
 const t=normal(s).replace(/[!?.,;:]+$/,"");
 if(!t||t.split(/\s+/).length>19||polite.test(t)||/^(?:nu[,! ]+|no[,! ]+)?(?:ma refeream|i meant|nu asta|not that)\b/.test(t))return false;
 if(/^(?:dar\s+|but\s+)?(?:cine a |who (?:invented|founded|created)|ce este |what is |poti sa |can you ).{15,}/.test(t))return false;
 if(/^(?:este|e|sunt|is|are)\s+[A-ZĂÂÎȘȚ][\p{L}\p{M}]{2,}/iu.test(String(s).trim())&&!back.test(t))return false;
 if(requirementsFollowup(t)||start.test(t)||back.test(t)||/^(?:de ce|why|cum asa|how so)$/.test(t))return true;
 // "Ok, dar vreau detalii din dosar", "mai multe detalii", "tell me more": a request to deepen the
 // current subject. Without a new proper-name subject it continues the previous topic.
 const core=t.replace(/^(?:(?:ok(?:ay)?|bine|da|deci|well|so|alright)[,! ]+)?(?:(?:dar|si|iar|but|and)\s+)?/,"");
 const deepen=/\b(?:detali\w*|amanunt\w*|mai mult\w*|mai departe|continua\w*|dezvolta\w*|aprofund\w*|elaboreaz\w*|more details?|in detail|tell me more|more about|go on|continue|elaborate|expand)\b/.test(core);
 const newSubject=/\s[A-ZĂÂÎȘȚ][\p{L}\p{M}'-]{2,}/u.test(" "+String(s).trim().replace(/^\S+\s*/,""));
 return deepen&&core.split(/\s+/).length<=10&&!newSubject;
}
export function contextualResearchQuery(message,history){
 const current=String(message||"").trim(),unchanged={query:current,context_applied:false,reason:"standalone"};

 // T4 explicit reverification is a dependent request. Preserve the last
 // explicit subject; a previous assistant answer is NOT a source of evidence.
 // Never reuse a stale capital question after a different substantive topic.
 const recheck=normal(current).replace(/[!?.,;:]+/g," ").replace(/\s+/g," ").trim();
 const capitalRecheck=/^(?:(?:nu ai inteles|nu asta am cerut|you misunderstood)(?: intrebarea)? )?(?:verifica|reverifica|check|verify)(?: din nou| inca o data| again)? (?:capitala|raspunsul despre capitala|the capital|the capital answer)(?: tarii)?$/;
 if(capitalRecheck.test(recheck)){
  const prior=(Array.isArray(history)?history:[])
   .filter(x=>x?.role==="user"&&typeof x.content==="string")
   .map(x=>x.content.trim()).filter(Boolean);
  while(prior.length&&prior.at(-1)===current)prior.pop();
  const last=prior.slice(-6).reverse().find(q=>{
   const t=normal(q);
   return !polite.test(t)&&!/^(?:nu ai inteles|nu asta am cerut|verifica din nou|you misunderstood)/.test(t);
  });
  if(last&&/^(?:care (?:e|este) capitala|what(?:'s| is) the capital of)/.test(normal(last)))
   return {query:(last.replace(/[!?.,;:]+$/,"")+"; "+current+
     "; verifică afirmația în surse actuale independente și indică explicit dacă verificarea nu a fost posibilă").slice(0,500),
     context_applied:true,reason:"explicit_capital_recheck"};
  return {...unchanged,reason:"capital_recheck_subject_missing"};
 }

 // Do not append an older subject to a complete immigration/eligibility
 // request merely because that request contains "there" or "that".
 if(!dependent(current)||selfContainedDomainRequest(current))return unchanged;
 const prior=(Array.isArray(history)?history:[]).filter(x=>x?.role==="user"&&typeof x.content==="string").map(x=>x.content.trim()).filter(Boolean);
 while(prior.length&&prior.at(-1)===current)prior.pop();
 let topic="";
 for(const t of prior.slice(-5).reverse()){
  const residenceStatement=isExplicitResidenceStatement(t);
  // A conversational turn is a topic boundary: a later "why?" must not
  // resurrect an old research subject from before the small talk. A residence
  // correction is different: skip it as a topic without breaking the thread.
  if(polite.test(normal(t))||(!residenceStatement&&isConversationOnlyTurn(t))||/^(?:salut|buna|hello|hi|hey)[,! ]+(?:ce (?:mai )?faci|how are you)\b|^(?:ce (?:mai )?faci|cum (?:mai )?esti|cum te simti|dar tu|si tu|how are you|how about you|and you)\b/.test(normal(t)))break;
  // A residence correction supplies location context; it is not a new research topic.
  if(residenceStatement)continue;
  // A full domain-specific request remains a valid topic even when it also
  // contains a local pronoun such as "there" or "that".
  if((!dependent(t)||requirementsTopic(t))&&normal(t).split(/\s+/).length>=4&&t.length<340){topic=t;break;}
 }
 if(!topic)return {...unchanged,reason:"no_recent_topic"};
 if(requirementsFollowup(current)&&!requirementsTopic(topic))return {...unchanged,reason:"requirements_topic_missing"};
 if(/\b(?:brut|net|gross)\b/.test(normal(current))&&!/\b(?:salari\w*|salary|wage\w*|income|venit\w*|pay|tax\w*|impozit\w*|pension|pret\w*|cost\w*)\b/.test(normal(topic)))return {...unchanged,reason:"unrelated_topic"};
 const placeChange=/^(?:si|iar|dar|and|but|also|what about)\s+(?:in|din|la|pentru|despre|at|for|about)\s+/.test(normal(current));
 if(placeChange)topic=topic.replace(/\s+(?:în|in|din|la|at|for)\s+[A-ZĂÂÎȘȚ][\p{L}\p{M}'-]*(?:\s+[A-ZĂÂÎȘȚ][\p{L}\p{M}'-]*){0,2}\s*[?!.,]*$/u,"").trim();
 if(normal(topic).split(/\s+/).length<3)return {...unchanged,reason:"insufficient_topic"};
 return {query:(topic.replace(/[!?.,;:]+$/,"")+"; "+current).slice(0,500),context_applied:true,reason:requirementsFollowup(current)?"requirements_followup":placeChange?"place_change":"ellipsis"};
}

// User feedback and light social conversation should not trigger unrelated web research.
export function isConversationOnlyTurn(message){
 const text=normal(message);
 if(!text||text.length>240)return false;
 if(isExplicitResidenceStatement(message))return true;
 if(/\d/.test(text)||/\b(?:verifica\w*|cauta\w*|search|lookup|look up|sources?|surs\w*|stiri\w*|news|actualitat\w*|meteo|vrem\w*|weather|salari\w*|salary|tax\w*|impozit\w*|eveniment\w*|concert\w*|istor\w*|geograf\w*|politic\w*|medical|medicin\w*|pret\w*|price|cost\w*|lege\w*|law)\b/.test(text))return false;
 if(/^(?:nu ai inteles\b|nu asta (?:am (?:cerut|intrebat|vrut)|voiam)\b|m-ai inteles\b|ai inteles (?:ce|la ce)\b|ai gresit\b|ai dat-o in bara\b|vorbesti prea mult\b|raspunde mai (?:pe scurt|concis)\b|te rog sa (?:fii mai concis|nu mai repeti|raspunzi mai scurt)\b|glumeam\b|glumesc\b|era o gluma\b|ma enervezi\b|sunt suparat\b|esti (?:tare |foarte |cam )?(?:amuzant\w*|dragut\w*|timid\w*|haioas\w*|prea serioas\w*)\b|imi place (?:de tine|personalitatea ta)\b|ce parere ai despre tine\b|you misunderstood\b|that's not what i asked\b|you got it wrong\b|you are (?:funny|cute|too serious)\b|you talk too much\b|please be (?:brief|concise)\b|i was joking\b|just kidding\b|i'm upset with you\b)/.test(text))return true;
 // Content-free acknowledgments and "nothing" replies: never inherit a stale
 // research topic from history; answer conversationally in the app language.
 return /^(?:(?:with|cu)\s+)?(?:nothing|nimic(?:ul)?|none|nada|anything|orice)\b/.test(text)
  ||/^(?:ok(?:ay)?|k|fine|good|great|nice|cool|super|bine|foarte bine|gata|done|got it|inaeles|aha|meh|eh|wow|thanks|thank you|multumesc(?: frumos| mult|.)?|mersi|perfect|sigur|sure|poate|maybe|whatever|da|nu|yes|no)[!?. ]*$/.test(text);
}
