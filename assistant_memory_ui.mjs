export const ASSISTANT_MEMORY_CLIENT_SCRIPT=`window.pocketAssistantMemory=(function(){
 'use strict';
 const KEY='mypocketai.assistant-memory.v1';
 const VERSION=1;
 const PREFERENCE_KEYS=['stay_on_topic','preserve_context','avoid_language_jurisdiction'];
 const PREFERENCE_SET=new Set(PREFERENCE_KEYS);
 const COUNTRY_CODES='AD AE AF AG AI AL AM AO AQ AR AS AT AU AW AX AZ BA BB BD BE BF BG BH BI BJ BL BM BN BO BQ BR BS BT BV BW BY BZ CA CC CD CF CG CH CI CK CL CM CN CO CR CU CV CW CX CY CZ DE DJ DK DM DO DZ EC EE EG EH ER ES ET FI FJ FK FM FO FR GA GB GD GE GF GG GH GI GL GM GN GP GQ GR GS GT GU GW GY HK HM HN HR HT HU ID IE IL IM IN IO IQ IR IS IT JE JM JO JP KE KG KH KI KM KN KP KR KW KY KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MF MG MH MK ML MM MN MO MP MQ MR MS MT MU MV MW MX MY MZ NA NC NE NF NG NI NL NO NP NR NU NZ OM PA PE PF PG PH PK PL PM PN PR PS PT PW PY QA RE RO RS RU RW SA SB SC SD SE SG SH SI SJ SK SL SM SN SO SR SS ST SV SX SY SZ TC TD TF TG TH TJ TK TL TM TN TO TR TT TV TW TZ UA UG UM US UY UZ VA VC VE VG VI VN VU WF WS YE YT ZA ZM ZW'.split(' ');
 const COUNTRY_SET=new Set(COUNTRY_CODES);
 let idCounter=0;
 const empty=()=>({version:VERSION,enabled:false,residence_country:'',preferences:{},pending_proposals:[]});
 function validProposal(item){
  if(!item||typeof item!=='object'||Array.isArray(item))return null;
  const key=String(item.key||''),action=String(item.action||'');
  if(key==='residence_country'){
   const hasPrevious=Object.prototype.hasOwnProperty.call(item,'previous');
   const previous=hasPrevious?String(item.previous||'').trim().toUpperCase():undefined;
   if(hasPrevious&&previous!==''&&!COUNTRY_SET.has(previous))return null;
   if(action==='delete')return {key,action,...(hasPrevious?{previous}: {})};
   const code=String(item.value||'').trim().toUpperCase();
   if(action==='set'&&COUNTRY_SET.has(code))return {key,action,value:code,...(hasPrevious?{previous}: {})};
   return null;
  }
  if(!PREFERENCE_SET.has(key))return null;
  const hasPrevious=Object.prototype.hasOwnProperty.call(item,'previous');
  if(hasPrevious&&typeof item.previous!=='boolean')return null;
  if(action==='delete')return {key,action,...(hasPrevious?{previous:item.previous}: {})};
  if(action==='set'&&item.value===true)return {key,action,value:true,...(hasPrevious?{previous:item.previous}: {})};
  return null;
 }
 function newId(){
  const random=window.crypto?.randomUUID?.();
  if(random)return 'memory-'+random;
  idCounter+=1;
  return 'memory-'+Date.now().toString(36)+'-'+idCounter.toString(36)+'-'+Math.random().toString(36).slice(2,9);
 }
 function normalizeProposalList(value){
  if(!Array.isArray(value))return [];
  const result=[],seen=new Set();
  for(const raw of value.slice(-50)){
   const proposal=validProposal(raw);
   if(!proposal)continue;
   let id=String(raw.id||'').slice(0,100);
   if(!/^[A-Za-z0-9_-]{1,100}$/.test(id)||seen.has(id))id=newId();
   seen.add(id);result.push({id,...proposal});
  }
  return result;
 }
 function normalize(value){
  if(!value||typeof value!=='object'||Array.isArray(value)||value.enabled!==true)return empty();
  const code=String(value.residence_country||'').trim().toUpperCase();
  const preferences={},source=value.preferences&&typeof value.preferences==='object'&&!Array.isArray(value.preferences)?value.preferences:{};
  for(const key of PREFERENCE_KEYS)if(source[key]===true)preferences[key]=true;
  return {version:VERSION,enabled:true,residence_country:COUNTRY_SET.has(code)?code:'',preferences,
   pending_proposals:normalizeProposalList(value.pending_proposals)};
 }
 function load(){
  try{return normalize(JSON.parse(localStorage.getItem(KEY)||'null'))}
  catch{return empty()}
 }
 function save(value){
  const memory=normalize(value);
  try{
   if(!memory.enabled)localStorage.removeItem(KEY);
   else localStorage.setItem(KEY,JSON.stringify(memory));
   return true;
  }catch{return false}
 }
 function setEnabled(enabled){
  const current=load();
  if(enabled===true){
   const result=save({...current,version:VERSION,enabled:true});
   return result?load():current;
  }
  try{localStorage.removeItem(KEY);return empty()}
  catch{return load()}
 }
 function clear(){
  const current=load();
  if(!current.enabled){try{localStorage.removeItem(KEY)}catch{};return empty()}
  const next={...current,residence_country:'',preferences:{},pending_proposals:[]};
  return save(next)?load():current;
 }
 function payload(){
  const current=load();
  return current.enabled?{version:VERSION,enabled:true,residence_country:current.residence_country,
   preferences:{...current.preferences}}:undefined;
 }
 function hasContent(value=load()){
  const current=normalize(value);
  return Boolean(current.residence_country||Object.keys(current.preferences).length);
 }
 function hasProposals(){return load().pending_proposals.length>0}
 function hasAnything(){const current=load();return hasContent(current)||current.pending_proposals.length>0}
 function proposals(){return load().pending_proposals.map(item=>({...item}))}
 function sameProposal(a,b){return a.key===b.key&&a.action===b.action&&a.value===b.value}
 function queueProposal(value){
  const current=load();
  if(!current.enabled||!value||Number(value.version)!==VERSION||!Array.isArray(value.changes))return 0;
  const pending=current.pending_proposals.slice();let added=0;
  for(const raw of value.changes){
   const change=validProposal(raw);
   if(!change)continue;
   if(Object.prototype.hasOwnProperty.call(change,'previous')){
    const approvedValue=change.key==='residence_country'?current.residence_country:Boolean(current.preferences[change.key]);
    if(approvedValue!==change.previous)continue;
   }
   const alreadyApproved=change.key==='residence_country'
    ?(change.action==='set'?current.residence_country===change.value:!current.residence_country)
    :(change.action==='set'?current.preferences[change.key]===true:current.preferences[change.key]!==true);
   if(alreadyApproved||pending.some(existing=>sameProposal(existing,change)))continue;
   if(pending.length>=50)break;
   pending.push({id:newId(),...change});added+=1;
  }
  if(!added)return 0;
  return save({...current,pending_proposals:pending})?added:-1;
 }
 function removeProposal(id){
  const current=load(),target=String(id||'');
  if(!current.enabled||!current.pending_proposals.some(item=>item.id===target))return false;
  return save({...current,pending_proposals:current.pending_proposals.filter(item=>item.id!==target)});
 }
 function approveProposal(id){
  const current=load(),target=current.pending_proposals.find(item=>item.id===String(id||''));
  if(!current.enabled||!target)return false;
  const next={...current,preferences:{...current.preferences}};
  if(target.key==='residence_country')next.residence_country=target.action==='set'?target.value:'';
  else if(target.action==='set')next.preferences[target.key]=true;
  else delete next.preferences[target.key];
  next.pending_proposals=current.pending_proposals.filter(item=>item.id!==target.id);
  return save(next);
 }
 function editProposal(id,change){
  const current=load(),target=current.pending_proposals.find(item=>item.id===String(id||''));
  if(!current.enabled||!target||target.action!=='set')return false;
  const edited=validProposal({...change,action:'set',...(Object.prototype.hasOwnProperty.call(target,'previous')?{previous:target.previous}:{})});
  if(!edited)return false;
  let pending=current.pending_proposals.filter(item=>item.id!==target.id);
  if(!pending.some(item=>sameProposal(item,edited)))pending.push({id:target.id,...edited});
  return save({...current,pending_proposals:pending});
 }
 function removeItem(key){
  const current=load();
  if(!current.enabled)return false;
  const next={...current,preferences:{...current.preferences}};
  if(key==='residence_country')next.residence_country='';
  else if(PREFERENCE_SET.has(key))delete next.preferences[key];
  else return false;
  return save(next);
 }
 function setResidenceCountry(value){
  const code=String(value||'').trim().toUpperCase();
  if(!COUNTRY_SET.has(code))return false;
  const current=load();if(!current.enabled)return false;
  return save({...current,residence_country:code});
 }
 function setPreference(key,enabled){
  if(!PREFERENCE_SET.has(key))return false;
  const current=load();if(!current.enabled)return false;
  const preferences={...current.preferences};
  if(enabled===true)preferences[key]=true;else delete preferences[key];
  return save({...current,preferences});
 }
 function countryName(code,language){
  const country=String(code||'').toUpperCase();
  if(!country)return '';
  try{
   const name=new Intl.DisplayNames([String(language||'en').split(/[-_]/)[0]],{type:'region'}).of(country);
   if(name&&name!==country)return name;
  }catch{}
  return country;
 }
 function countryOptions(language){
  return COUNTRY_CODES.map(code=>({code,name:countryName(code,language)}))
   .sort((a,b)=>a.name.localeCompare(b.name,String(language||'en'))||a.code.localeCompare(b.code));
 }
 return Object.freeze({load,save,setEnabled,clear,payload,hasContent,hasProposals,hasAnything,proposals,
  queueProposal,removeProposal,approveProposal,editProposal,removeItem,setResidenceCountry,setPreference,
  countryName,countryOptions});
})();`;