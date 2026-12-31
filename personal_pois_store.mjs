// Personal saved places live in this device's WebView localStorage only.
// The script is embedded in the current-location reader; it never syncs POIs.
export const PERSONAL_POI_STORE_SCRIPT=String.raw`
const PERSONAL_POI_STORAGE_KEY='mypocketai.personal_pois.v1';
const PERSONAL_POI_LIMIT=100;
function personalPoiText(value,max=240){return String(value||'').replace(/[\u0000-\u001f\u007f]/g,' ').replace(/\s+/g,' ').trim().slice(0,max)}
function personalPoiNormalize(value){return String(value||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim()}
function personalPoiId(){try{if(globalThis.crypto?.randomUUID)return globalThis.crypto.randomUUID()}catch{}return 'poi-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,12)}
function normalizePersonalPoi(value,fallbackId=''){
 if(!value||typeof value!=='object')return null;
 const latitude=Number(value.latitude),longitude=Number(value.longitude);
 const name=personalPoiText(value.name,100);
 if(!name||!Number.isFinite(latitude)||!Number.isFinite(longitude)||Math.abs(latitude)>90||Math.abs(longitude)>180)return null;
 const accuracy=Number(value.accuracy);
 const createdAt=Number(value.createdAt);
 return {
  id:personalPoiText(value.id||fallbackId||personalPoiId(),100),name,latitude,longitude,
  address:personalPoiText(value.address,320),postcode:personalPoiText(value.postcode,24),
  accuracy:Number.isFinite(accuracy)&&accuracy>0?accuracy:null,
  source:['gps','geocoder','user'].includes(value.source)?value.source:'user',
  createdAt:Number.isFinite(createdAt)&&createdAt>0?createdAt:Date.now()
 };
}
function loadPersonalPois(){
 try{
  const value=JSON.parse(localStorage.getItem(PERSONAL_POI_STORAGE_KEY)||'[]');
  if(!Array.isArray(value))return [];
  return value.slice(0,PERSONAL_POI_LIMIT).map((item,index)=>normalizePersonalPoi(item,'saved-'+index)).filter(Boolean);
 }catch{return []}
}
function writePersonalPois(items){
 try{localStorage.setItem(PERSONAL_POI_STORAGE_KEY,JSON.stringify(items.slice(0,PERSONAL_POI_LIMIT)));return true}catch{return false}
}
function savePersonalPoi(value){
 const poi=normalizePersonalPoi({...value,id:value?.id||personalPoiId()});
 if(!poi)return {ok:false,error:'invalid'};
 const existing=loadPersonalPois().filter(item=>item.id!==poi.id);
 const next=[poi,...existing].slice(0,PERSONAL_POI_LIMIT);
 return writePersonalPois(next)?{ok:true,poi}:{ok:false,error:'storage'};
}
function deletePersonalPoi(id){
 const wanted=String(id||'');
 if(!wanted)return false;
 return writePersonalPois(loadPersonalPois().filter(item=>item.id!==wanted));
}
function searchPersonalPois(query){
 const terms=personalPoiNormalize(query).split(' ').filter(Boolean);
 const items=loadPersonalPois();
 if(!terms.length)return items;
 return items.filter(item=>{
  const haystack=personalPoiNormalize([item.name,item.address,item.postcode].join(' '));
  return terms.every(term=>haystack.includes(term));
 });
}
`;
