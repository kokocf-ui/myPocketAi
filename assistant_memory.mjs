import {isExplicitResidenceStatement,explicitMemoryRequestBody} from './conversation_context.mjs';
import {countryCodeFromResearchText} from './research_jurisdiction.mjs';

export const ASSISTANT_MEMORY_VERSION=1;
const PREFERENCE_KEYS=Object.freeze([
 'stay_on_topic',
 'preserve_context',
 'avoid_language_jurisdiction'
]);
const EMPTY_MEMORY=Object.freeze({
 version:ASSISTANT_MEMORY_VERSION,
 enabled:false,
 residence_country:'',
 preferences:Object.freeze({})
});

const clean=value=>String(value||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'')
 .replace(/[’']/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').replace(/\s+/g,' ').trim();
const memoryCommandBody=explicitMemoryRequestBody;

function validCountryCode(value,countryEntries=[]){
 const code=String(value||'').trim().toUpperCase();
 if(!/^[A-Z]{2}$/.test(code))return '';
 if(Array.isArray(countryEntries)&&countryEntries.length){
  return countryEntries.some(entry=>Array.isArray(entry)&&String(entry[1]||'').toUpperCase()===code)?code:'';
 }
 return code;
}

export function normalizeAssistantMemory(input,countryEntries=[]){
 if(!input||typeof input!=='object'||Array.isArray(input)||input.enabled!==true){
  return {version:ASSISTANT_MEMORY_VERSION,enabled:false,residence_country:'',preferences:{}};
 }
 const residence_country=validCountryCode(input.residence_country,countryEntries);
 const supplied=input.preferences&&typeof input.preferences==='object'&&!Array.isArray(input.preferences)
  ?input.preferences:{};
 const preferences={};
 for(const key of PREFERENCE_KEYS)if(supplied[key]===true)preferences[key]=true;
 return {version:ASSISTANT_MEMORY_VERSION,enabled:true,residence_country,preferences};
}

function stableResidenceStatement(value){
 let text=(memoryCommandBody(value)||clean(value)).replace(/^(?:acum|now|currently|in prezent)\s+/,'');
 if(!isExplicitResidenceStatement(text))return false;
 // Persist durable residence declarations, not temporary presence ("I am in
 // the UK this week") or origin/nationality ("I am from Romania").
 return /^(?:i live\b|i reside\b|i am based\b|im based\b|i am a resident\b|im a resident\b|my (?:home|residence|address) is\b|i (?:have )?moved to\b|locuiesc\b|stau\b|sunt rezident\w*\b|am (?:domiciliul|resedinta)\b|domiciliez\b|m am mutat\b)/.test(text);
}

function residenceCandidates(value){
 const raw=String(value||'').trim();
 if(!raw||raw.length>1000)return [];
 const candidates=[raw,...raw.split(/[.!?;\n]+/),...raw.split(/,\s*/)]
  .map(value=>value.trim()).filter(Boolean);
 return [...new Set(candidates)].slice(0,20);
}

function explicitResidenceCountry(message,countryEntries){
 const candidates=residenceCandidates(message);
 for(const candidate of candidates){
  if(!stableResidenceStatement(candidate))continue;
  const country=countryCodeFromResearchText(candidate,countryEntries);
  if(country)return country;
 }
 return '';
}

function explicitResidenceRetraction(message){
 return residenceCandidates(message).some(candidate=>{
  const text=memoryCommandBody(candidate)||clean(candidate);
  return /^(?:i (?:no longer|dont|do not) (?:live|reside|stay|remain)\b|i (?:have )?moved away from\b|nu mai (?:locuiesc|stau|am resedinta|am domiciliul)\b|nu (?:locuiesc|stau) (?:in|la)\b|m am mutat din\b)/.test(text);
 });
}

export function classifyAssistantMemoryCorrection(value){
 const text=clean(value),command=memoryCommandBody(value);
 if(!text||text.length>500)return {};
 const preferences={},matches=pattern=>pattern.test(text)||Boolean(command&&pattern.test(command));
 if(matches(/\b(?:nu (?:are|e) legatura (?:cu )?(?:intrebarea|ce am intrebat|ce am cerut|subiectul)|raspuns(?:ul)? (?:tau )?(?:e|este )?pe langa(?: subiect)?|ai schimbat subiectul|off topic|unrelated to (?:my question|the question)|not related to (?:my question|what i asked)|nothing to do with what i asked|you changed the subject|your answer is irrelevant)\b/)
  ||Boolean(command&&/^(?:stay on topic|keep(?: me)? on topic|remain on topic|stay focused|raspunde(?: mi)?(?: mai intai)? la subiect|ramai la subiect|pastreaza raspunsul la subiect)$/.test(command))){
  preferences.stay_on_topic=true;
 }
 if(matches(/\b(?:ai pierdut contextul|ai uitat (?:contextul|ce am spus|discutia)|nu ai tinut cont (?:de )?(?:context|ce am spus|discutie|conversatie)|nu ai pastrat contextul|ai ignorat (?:ce am spus|contextul|conversatia)|you (?:lost|forgot) (?:the )?(?:context|what i said|our conversation)|you ignored what i said|you did not keep the context)\b/)
  ||Boolean(command&&/^(?:keep(?: the)?(?: relevant)? context|preserve(?: the)?(?: relevant)? context|do not lose(?: the)? context|pastre(?:aza|zi) contextul(?: relevant)?|nu pierde contextul(?: relevant)?)$/.test(command))){

  preferences.preserve_context=true;
 }
 if(matches(/\b(?:nu (?:mai )?(?:presupune|deduce|asocia|alege)\b.{0,80}\b(?:tara|jurisdict|romania|limba|roman)|(?:limba|faptul)\s+(?:romana|ca vorbesc romana)\s+nu\s+(?:inseamna|stabileste)\b|(?:do not|dont)\s+(?:infer|assume)\b.{0,70}\b(?:country|jurisdiction)\b.{0,50}\b(?:language|romanian)\b|romanian (?:language|does not mean)\b.{0,70}\b(?:country|romania|jurisdiction)\b)/)
  ||Boolean(command&&/^(?:(?:do not|dont|not to) (?:infer|assume|deduce) (?:my )?(?:country|jurisdiction) (?:from|based on) (?:my )?(?:language|romanian)|nu (?:deduce|deduci|presupune|presupui) (?:tara|jurisdictia) (?:din|doar din) (?:limba|romana))$/.test(command))){
  preferences.avoid_language_jurisdiction=true;
 }
 return preferences;
}

export function updateAssistantMemory(input,message,{countryEntries=[]}={}){
 const memory=normalizeAssistantMemory(input,countryEntries);
 if(!memory.enabled)return memory;
 const next={...memory,preferences:{...memory.preferences}};
 const country=explicitResidenceCountry(message,countryEntries);
 if(country)next.residence_country=country;
 else if(explicitResidenceRetraction(message))next.residence_country='';
 Object.assign(next.preferences,classifyAssistantMemoryCorrection(message));
 return normalizeAssistantMemory(next,countryEntries);
}

export function assistantMemoryProposal(before,after,countryEntries=[]){
 const previous=normalizeAssistantMemory(before,countryEntries);
 const candidate=normalizeAssistantMemory(after,countryEntries);
 if(!previous.enabled||!candidate.enabled)return null;
 const changes=[];
 if(previous.residence_country!==candidate.residence_country){
  changes.push(candidate.residence_country
   ?{key:'residence_country',action:'set',value:candidate.residence_country,previous:previous.residence_country}
   :{key:'residence_country',action:'delete',previous:previous.residence_country});
 }
 for(const key of PREFERENCE_KEYS){
  if(Boolean(previous.preferences[key])===Boolean(candidate.preferences[key]))continue;
  changes.push(candidate.preferences[key]
   ?{key,action:'set',value:true,previous:Boolean(previous.preferences[key])}
   :{key,action:'delete',previous:Boolean(previous.preferences[key])});
 }
 return changes.length?{version:ASSISTANT_MEMORY_VERSION,changes}:null;
}

export function assistantMemoryHasContent(input,countryEntries=[]){
 const memory=normalizeAssistantMemory(input,countryEntries);
 return Boolean(memory.residence_country||Object.keys(memory.preferences).length);
}

function countryDisplayName(code,language='en'){
 const country=String(code||'').toUpperCase();
 if(!country)return '';
 try{
  if(typeof Intl!=='undefined'&&typeof Intl.DisplayNames==='function'){
   const name=new Intl.DisplayNames([String(language||'en').split(/[-_]/)[0]],{type:'region'}).of(country);
   if(name&&name!==country)return name;
  }
 }catch{}
 return country;
}

export function assistantMemoryInstruction(input,language='ro',countryEntries=[]){
 const memory=normalizeAssistantMemory(input,countryEntries);
 if(!memory.enabled)return '';
 const statements=[];
 if(memory.residence_country){
  const name=countryDisplayName(memory.residence_country,language);
  statements.push(language==='ro'
   ?`Utilizatorul a declarat explicit că locuiește în ${name} (${memory.residence_country}). Aceasta este doar reședința declarată; NU stabilește cetățenia, naționalitatea, statutul de imigrare, viza sau eligibilitatea. Folosește jurisdicția numai când este relevantă pentru cererea curentă; țara numită explicit în mesajul actual are prioritate.`
   :`The user explicitly stated that they reside in ${name} (${memory.residence_country}). This records residence only; it does NOT establish citizenship, nationality, immigration status, visa route, or eligibility. Use it only when relevant to the current request; a country explicitly named in the current message takes precedence.`);
 }
 if(memory.preferences.stay_on_topic)statements.push(language==='ro'
  ?'Utilizatorul a corectat explicit răspunsuri care deviau de la subiect. Răspunde mai întâi la cererea actuală și folosește subiecte mai vechi doar pentru follow-up-uri clare.'
  :'The user explicitly corrected off-topic answers. Address the current request first and use older subjects only for clear follow-ups.');
 if(memory.preferences.preserve_context)statements.push(language==='ro'
  ?'Utilizatorul a corectat explicit pierderea contextului. Păstrează faptele și corecțiile relevante furnizate de utilizator între ture; dacă referința nu este clară, cere o singură precizare în loc să ghicești.'
  :'The user explicitly corrected lost context. Preserve relevant user-provided facts and corrections across turns; if a reference is unclear, ask one focused question rather than guessing.');
 if(memory.preferences.avoid_language_jurisdiction)statements.push(language==='ro'
  ?'Nu deduce țara sau jurisdicția din limba utilizată; folosește țara declarată explicit ori întreabă când contează și nu este clară.'
  :'Do not infer country or jurisdiction from the language used; use an explicitly stated country or ask when it materially matters and is unclear.');
 if(!statements.length)return '';
 return (language==='ro'
  ?'\n\nMEMORIE PERSONALĂ ACTIVATĂ DE UTILIZATOR (context structurat, fără istoricul mesajelor): '
  :'\n\nUSER-ENABLED PERSONAL MEMORY (structured context, not chat history): ')
  +statements.join(' ');
}
