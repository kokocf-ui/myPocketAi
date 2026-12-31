// Current-location map, private personal POIs and map-provider geocoding.
import {PERSONAL_POI_STORE_SCRIPT} from './personal_pois_store.mjs';

const CURRENT_LOCATION_MAP_SCRIPT=String.raw`
${PERSONAL_POI_STORE_SCRIPT}
function currentLocationMapAddress(reply){
 return String(reply||'').split(/\r?\n/).find(line=>line.trim())?.trim()||'';
}
function appendCurrentLocationMap(body,record){
 const point=record&&record.coordinates;
 const latitude=Number(point&&point.latitude),longitude=Number(point&&point.longitude);
 if(!point||!Number.isFinite(latitude)||!Number.isFinite(longitude)||Math.abs(latitude)>90||Math.abs(longitude)>180)return ()=>{};
 const word=(romanian,english)=>typeof learningLabel==='function'?learningLabel(romanian,english):(state.language==='ro'?romanian:english);
 const panel=document.createElement('section');
 panel.className='current-location-map-panel';
 panel.style.cssText='flex:1 1 0;min-height:0;display:flex;flex-direction:column;width:100%;margin:0;padding:0;gap:7px';
 const toolbar=document.createElement('div');
 toolbar.className='current-location-tools';
 toolbar.style.cssText='display:flex;flex-direction:column;gap:6px;flex:0 0 auto;min-width:0';
 const searchForm=document.createElement('form');
 searchForm.style.cssText='display:flex;gap:6px;min-width:0;margin:0';
 const searchInput=document.createElement('input');
 searchInput.type='search';searchInput.maxLength=180;searchInput.autocomplete='off';
 searchInput.placeholder=word('Obiectiv, stradă sau cod poștal','Landmark, street or postcode');
 searchInput.setAttribute('aria-label',searchInput.placeholder);
 searchInput.style.cssText='flex:1 1 0;min-width:0;height:42px;box-sizing:border-box;border:1px solid #5597ac;border-radius:10px;background:#09283a;color:#edf6fb;padding:7px 10px;font:inherit;font-size:14px';
 const searchButton=document.createElement('button');searchButton.type='submit';
 searchButton.textContent=word('Caută','Search');
 searchButton.style.cssText='flex:0 0 auto;min-height:42px;border:1px solid #5cb2c5;border-radius:10px;background:#10445b;color:#effdff;padding:7px 12px;font:inherit;font-weight:700';
 searchForm.append(searchInput,searchButton);
 const actionRow=document.createElement('div');
 actionRow.style.cssText='display:flex;gap:7px;align-items:center;min-width:0;flex-wrap:wrap';
 const saveCurrentButton=document.createElement('button');saveCurrentButton.type='button';
 saveCurrentButton.textContent=word('Salvează poziția ca reper','Save position as a place');
 saveCurrentButton.style.cssText='min-height:38px;border:1px solid #b67b97;border-radius:10px;background:#48283a;color:#fff3f7;padding:6px 10px;font:inherit;font-size:13px;font-weight:700';
 const createPoiButton=document.createElement('button');createPoiButton.type='button';
 createPoiButton.textContent=word('Adaugă POI','Add custom POI');
 createPoiButton.style.cssText='min-height:38px;border:1px solid #b67b97;border-radius:10px;background:#3a3041;color:#fff3f7;padding:6px 10px;font:inherit;font-size:13px;font-weight:700';
 const savedDetails=document.createElement('details');savedDetails.className='current-location-saved-details';
 savedDetails.style.cssText='flex:1 1 0;min-width:0;color:#e7f1f6';
 const savedSummary=document.createElement('summary');savedSummary.style.cssText='min-height:36px;display:flex;align-items:center;cursor:pointer;font-size:13px;font-weight:700;color:#afe8f1;overflow-wrap:anywhere';
 const savedList=document.createElement('div');savedList.style.cssText='display:flex;flex-direction:column;gap:6px;max-height:145px;overflow:auto;padding:6px 2px';
 savedDetails.append(savedSummary,savedList);actionRow.append(saveCurrentButton,createPoiButton,savedDetails);
 const mapHint=document.createElement('small');
 mapHint.textContent=word('Atinge harta pentru a alege punctul unui POI; „Adaugă POI” folosește centrul hărții.','Tap the map to place a POI; “Add custom POI” uses the map centre.');
 mapHint.style.cssText='color:#c4d9e3;font-size:11px;line-height:1.35';
 const privateNote=document.createElement('small');
 privateNote.textContent=word('Reperele personale se salvează numai pe acest dispozitiv.','Personal places are saved only on this device.');
 privateNote.style.cssText='color:#adc4d0;font-size:11px;line-height:1.35';
 const saveForm=document.createElement('form');saveForm.hidden=true;
 saveForm.style.cssText='display:flex;gap:6px;min-width:0;margin:0';
 const saveName=document.createElement('input');saveName.type='text';saveName.maxLength=100;saveName.required=true;saveName.autocomplete='off';
 saveName.placeholder=word('Numele reperului','Place name');saveName.setAttribute('aria-label',saveName.placeholder);
 saveName.style.cssText='flex:1 1 0;min-width:0;height:40px;box-sizing:border-box;border:1px solid #8b6680;border-radius:10px;background:#09283a;color:#edf6fb;padding:7px 10px;font:inherit;font-size:14px';
 const saveSubmit=document.createElement('button');saveSubmit.type='submit';saveSubmit.textContent=word('Salvează','Save');
 saveSubmit.style.cssText='flex:0 0 auto;min-height:40px;border:1px solid #b67b97;border-radius:10px;background:#48283a;color:#fff3f7;padding:6px 12px;font:inherit;font-weight:700';
 const cancelSave=document.createElement('button');cancelSave.type='button';cancelSave.textContent=word('Anulează','Cancel');
 cancelSave.style.cssText='flex:0 0 auto;min-height:40px;border:1px solid #718797;border-radius:10px;background:#203746;color:#edf6fb;padding:6px 9px;font:inherit;font-size:12px';
 saveForm.append(saveName,saveSubmit,cancelSave);
 const searchStatus=document.createElement('p');searchStatus.setAttribute('role','status');searchStatus.setAttribute('aria-live','polite');
 searchStatus.style.cssText='display:none;margin:0;color:#d8e7ed;font-size:12px;line-height:1.4';
 const searchResults=document.createElement('div');searchResults.style.cssText='display:none;flex-direction:column;gap:6px;max-height:132px;overflow:auto;padding:2px 1px';
 const mapHost=document.createElement('div');
 mapHost.className='current-location-map-canvas';
 mapHost.style.cssText='flex:1 1 0;min-height:130px;width:100%;border-radius:12px;overflow:hidden;background:#e8ecee;white-space:normal;touch-action:pan-x pan-y';
 mapHost.setAttribute('role','region');
 mapHost.setAttribute('aria-label',word('Harta poziției și reperelor salvate','Map of your position and saved places'));
 toolbar.append(searchForm,actionRow,mapHint,privateNote,saveForm,searchStatus,searchResults);
 panel.append(toolbar,mapHost);body.append(panel);
 let disposed=false,L=null,map=null,markers=null,savedMarkers=null,selectedMarker=null,controller=null,places=[],lastPoiCenter=null,saveDraft=null,searchGeneration=0;
 function categorySymbol(category){
  const value=String(category||'').toLowerCase();
  if(/fuel|gas_station|petrol/.test(value))return '⛽';
  if(/supermarket|convenience|shop|commercial|retail|mall/.test(value))return '🛒';
  if(/pharmacy|hospital|doctor|healthcare|clinic/.test(value))return '✚';
  if(/bus|tram|train|railway|public_transport|station/.test(value))return '🚉';
  if(/cafe|coffee|catering|restaurant|fast_food|food/.test(value))return '☕';
  if(/hotel|accommodation/.test(value))return '🏨';
  if(/school|education|university/.test(value))return '🏫';
  if(/tourism|museum|historic|heritage/.test(value))return '🏛';
  return '●';
 }
 function button(text,css){
  const value=document.createElement('button');value.type='button';value.textContent=text;
  value.style.cssText=css||'min-height:36px;border:1px solid #5597ac;border-radius:9px;background:#10354a;color:#edfaff;padding:6px 9px;font:inherit;font-size:12px';
  return value;
 }
 function validPoint(value){
  const lat=Number(value?.latitude),lon=Number(value?.longitude);
  if(value?.latitude==null||value?.longitude==null||!Number.isFinite(lat)||!Number.isFinite(lon)||Math.abs(lat)>90||Math.abs(lon)>180)return null;
  return {latitude:lat,longitude:lon};
 }
 function routeTo(value){
  const coordinates=validPoint(value);if(!coordinates)return;
  const label=String(value.name||value.label||'').trim();
  const address=String(value.address||value.label||'').trim();
  if(typeof closeAnswerReader==='function')closeAnswerReader(false);
  if(typeof offerPlaceTravelModes!=='function'){
   showStatus(word('Planificarea traseului nu este disponibilă aici.','Route planning is not available here.'),true);return;
  }
  if(state.currentView!=='module'||!['maps','travel'].includes(state.currentModule))switchConversationModule('maps');
  updateQuickLayerGeometry();
  const layer=$('moduleQuickLayer');layer.classList.add('open');layer.setAttribute('aria-hidden','false');
  offerPlaceTravelModes({...value,...coordinates,name:label||address,address});
 }
 function setSelectedPoint(value){
  const coordinates=validPoint(value);if(!coordinates)return false;
  selectedMarker=coordinates;
  if(map){
   map.setView([coordinates.latitude,coordinates.longitude],17);
   if(markers){
    const mark=L.circleMarker([coordinates.latitude,coordinates.longitude],{radius:8,weight:3,color:'#fff',fillColor:'#2c8290',fillOpacity:1}).addTo(markers);
    const label=String(value.name||value.label||word('Loc selectat','Selected place')).slice(0,240);
    mark.bindPopup(document.createTextNode(label));
   }
  }
  return true;
 }
 function popupForSaved(poi){
  const popup=document.createElement('div');popup.style.cssText='min-width:150px;line-height:1.4';
  const nameEl=document.createElement('strong');nameEl.textContent=poi.name;popup.append(nameEl);
  if(poi.address){const meta=document.createElement('div');meta.textContent=poi.address;popup.append(meta)}
  const routeButton=button(word('Traseu','Route'));
  routeButton.addEventListener('click',()=>routeTo(poi));popup.append(routeButton);return popup;
 }
 function redrawSavedMarkers(){
  if(!savedMarkers||!map||!L)return;savedMarkers.clearLayers();
  for(const poi of loadPersonalPois()){
   const icon=L.divIcon({className:'current-location-saved-poi-icon',html:'<span style="display:flex;align-items:center;justify-content:center;width:27px;height:27px;border:2px solid #fff;border-radius:50%;background:#7e3154;color:#fff;font-size:14px;font-weight:900;box-shadow:0 1px 5px #0008">★</span>',iconSize:[27,27],iconAnchor:[13,13],popupAnchor:[0,-14]});
   L.marker([poi.latitude,poi.longitude],{icon,title:poi.name}).bindPopup(popupForSaved(poi),{maxWidth:250}).addTo(savedMarkers);
  }
 }
 function renderSavedPlaces(){
  const query=searchInput.value.trim(),saved=searchPersonalPois(query);
  savedSummary.textContent=word('Repere salvate','Saved places')+' · '+saved.length;
  savedList.replaceChildren();
  if(!saved.length){
   const empty=document.createElement('small');empty.textContent=query?word('Nu există repere salvate care să corespundă.','No saved places match this search.'):word('Nu ai salvat încă repere personale.','No personal places saved yet.');
   empty.style.cssText='color:#c3d2dc;line-height:1.4';savedList.append(empty);return;
  }
  if(query)savedDetails.open=true;
  for(const poi of saved){
   const row=document.createElement('div');row.style.cssText='display:flex;align-items:center;gap:5px;min-width:0;padding:6px;border:1px solid #426378;border-radius:9px;background:#0b2636';
   const copy=document.createElement('div');copy.style.cssText='flex:1 1 0;min-width:0';
   const name=document.createElement('strong');name.textContent=poi.name;name.style.cssText='display:block;overflow-wrap:anywhere;font-size:12px';copy.append(name);
   if(poi.address){const address=document.createElement('small');address.textContent=poi.address;address.style.cssText='display:block;overflow-wrap:anywhere;color:#b9cad4;font-size:10px;margin-top:2px';copy.append(address)}
   const show=button(word('Hartă','Map'));show.addEventListener('click',()=>setSelectedPoint({...poi,name:poi.name}));
   const route=button(word('Traseu','Route'));route.addEventListener('click',()=>routeTo(poi));
   const remove=button(word('Șterge','Delete'),'min-height:36px;border:1px solid #85516b;border-radius:9px;background:#3a2430;color:#ffeaf1;padding:5px 7px;font:inherit;font-size:11px');
   remove.addEventListener('click',()=>{
    if(typeof pocketConfirm!=='function'){
     showStatus(word('Confirmarea ștergerii nu este disponibilă.','Delete confirmation is unavailable.'),true);return;
    }
    pocketConfirm(word('Ștergi reperul salvat „'+poi.name+'”?','Delete saved place “'+poi.name+'”?'),()=>{
     deletePersonalPoi(poi.id);renderSavedPlaces();redrawSavedMarkers();searchStatus.textContent=word('Reper șters de pe acest dispozitiv.','Place deleted from this device.');searchStatus.style.display='block';
    });
   });
   row.append(copy,show,route,remove);savedList.append(row);
  }
 }
 function showStatus(text,error=false){searchStatus.textContent=text;searchStatus.style.display='block';searchStatus.style.color=error?'#ffc4b8':'#d8e7ed'}
 function extractPostcode(value){
  const text=String(value||'');
  return text.match(/\b(?:[A-Z]{1,2}\d[A-Z\d]?\s*\d[A-Z]{2}|\d{5,6})\b/i)?.[0]||'';
 }
 function showSaveForm(value,name,address,source){
  const coordinates=validPoint(value);if(!coordinates)return;
  saveDraft={...coordinates,accuracy:Number.isFinite(Number(value.accuracy))?Number(value.accuracy):null,
   address:String(address||value.address||value.label||'').trim().slice(0,320),
   postcode:String(value.postcode||extractPostcode(address||value.label)||'').trim().slice(0,24),
   source:['gps','geocoder','user'].includes(source)?source:'user'};
  saveName.value=String(name||value.name||value.label||'').trim().slice(0,100);
  saveForm.hidden=false;saveName.focus();
 }
 function saveCurrentPosition(){
  const address=[record.street,record.area].filter(Boolean).join(', ');
  const name=String(record.street||record.area||word('Locația mea','My location'));
  showSaveForm(point,name,address,'gps');
 }
 saveCurrentButton.addEventListener('click',()=>{
  if(!saveForm.hidden&&saveDraft?.source==='gps'){saveForm.hidden=true;saveDraft=null;return}
  saveCurrentPosition();
 });
 createPoiButton.addEventListener('click',()=>{
  const center=map?.getCenter();
  const coordinates=center?{latitude:center.lat,longitude:center.lng}:{latitude,longitude};
  selectedMarker=coordinates;redraw();
  showSaveForm({...coordinates,accuracy:null},'','', 'user');
  showStatus(word('Introdu un nume pentru punctul ales.','Enter a name for the selected point.'));
 });
 cancelSave.addEventListener('click',()=>{saveForm.hidden=true;saveDraft=null});
 saveForm.addEventListener('submit',event=>{
  event.preventDefault();if(!saveDraft)return;
  const result=savePersonalPoi({...saveDraft,name:saveName.value.trim()});
  if(!result.ok){showStatus(result.error==='invalid'?word('Introdu un nume și o poziție validă.','Enter a name and a valid position.'):word('Nu am putut salva reperul în stocarea locală a telefonului.','Could not save this place on this device.'),true);return}
  saveForm.hidden=true;saveDraft=null;searchInput.value='';searchResults.style.display='none';renderSavedPlaces();redrawSavedMarkers();
  showStatus(word('Reper salvat numai pe acest dispozitiv. Îl poți căuta după nume sau folosi pentru un traseu.','Saved only on this device. Search it by name or use it for a route.'));
 });
 function renderSearchResults(candidates,completions=[]){
  searchResults.replaceChildren();searchResults.style.display='flex';
  const rows=Array.isArray(candidates)?candidates.slice(0,8):[];
  for(const candidate of rows){
   const coordinates=validPoint(candidate);if(!coordinates)continue;
   const label=String(candidate.label||candidate.name||'').trim().slice(0,240);if(!label)continue;
   const row=document.createElement('div');row.style.cssText='display:flex;align-items:center;gap:5px;min-width:0;padding:6px;border:1px solid #3d7186;border-radius:9px;background:#0a2637';
   const copy=document.createElement('button');copy.type='button';copy.textContent=label;copy.setAttribute('aria-label',word('Arată pe hartă: ','Show on map: ')+label);
   copy.style.cssText='flex:1 1 0;min-width:0;border:0;background:transparent;color:#e7f7ff;text-align:left;overflow-wrap:anywhere;padding:5px;font:inherit;font-size:12px';
   copy.addEventListener('click',()=>setSelectedPoint({...candidate,...coordinates,name:String(candidate.name||candidate.label||'').split(',')[0],address:label}));
   const save=button(word('Salvează','Save'),'min-height:36px;border:1px solid #b67b97;border-radius:9px;background:#48283a;color:#fff3f7;padding:5px 7px;font:inherit;font-size:11px');
   save.addEventListener('click',()=>showSaveForm({...candidate,...coordinates,source:'geocoder'},String(candidate.label||'').split(',')[0],label,'geocoder'));
   const route=button(word('Traseu','Route'));route.addEventListener('click',()=>routeTo({...candidate,...coordinates,name:String(candidate.label||'').split(',')[0],address:label}));
   row.append(copy,save,route);searchResults.append(row);
  }
  for(const completion of (Array.isArray(completions)?completions.slice(0,4):[])){
   const query=String(completion?.query||completion?.label||'').trim();if(!query)continue;
   const complete=button(word('Caută: ','Search: ')+query);
   complete.style.cssText+=';width:100%;text-align:left;overflow-wrap:anywhere';
   complete.addEventListener('click',()=>{searchInput.value=query;searchLocation(query)});searchResults.append(complete);
  }
  if(!searchResults.children.length){
   const empty=document.createElement('small');empty.textContent=word('Nu am găsit un rezultat cartografic verificat pentru această căutare. Încearcă numele împreună cu localitatea sau codul poștal.','No verified map result for this search. Try the name with its town or postcode.');
   empty.style.cssText='color:#d7e4eb;padding:4px';searchResults.append(empty);
  }
 }
 async function searchLocation(rawQuery){
  const query=String(rawQuery||'').trim();if(query.length<2){showStatus(word('Introdu cel puțin două caractere.','Enter at least two characters.'),true);searchResults.style.display='none';return}
  const generation=++searchGeneration;searchButton.disabled=true;searchButton.textContent=word('Caut…','Searching…');
  showStatus(word('Caut obiectivul, strada sau codul poștal în datele hărții…','Searching map data for the landmark, street or postcode…'));
  searchResults.replaceChildren();searchResults.style.display='none';
  try{
   const response=await fetch(CLIENT_CONFIG.apiUrl,{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},
    body:JSON.stringify({journey_suggest:{query,location:{latitude,longitude,accuracy:point.accuracy||null},language:state.language},language:state.language,module:'maps'})});
   const data=await response.json();if(generation!==searchGeneration||disposed)return;
   if(!response.ok||data.error){
    const message=data.error==='journey_search_unconfigured'
     ?word('Căutarea de adrese nu este configurată pe server.','Address search is not configured on the server.')
     :word('Serviciul de căutare a hărții nu este disponibil acum.','Map search is unavailable right now.');
    showStatus(message,true);return;
   }
   const candidates=Array.isArray(data.candidates)?data.candidates:[];
   const completions=Array.isArray(data.completions)?data.completions:[];
   renderSearchResults(candidates,completions);
   showStatus(candidates.length
    ?word('Alege un rezultat pentru hartă, salvează-l ca reper personal sau planifică un traseu.','Choose a result to map, save it as a personal place or plan a route.')
    :word('Nu am găsit rezultate exacte; poți încerca o localitate, un cod poștal sau un nume mai complet.','No exact results found; try a town, postcode or fuller name.'),!candidates.length);
  }catch(error){
   if(generation===searchGeneration&&!disposed)showStatus(word('Căutarea nu a reușit. Verifică conexiunea și încearcă din nou.','Search failed. Check the connection and try again.'),true);
  }finally{
   if(generation===searchGeneration){searchButton.disabled=false;searchButton.textContent=word('Caută','Search')}
  }
 }
 searchForm.addEventListener('submit',event=>{event.preventDefault();searchLocation(searchInput.value)});
 searchInput.addEventListener('input',renderSavedPlaces);
 function redraw(){
  if(!markers||!map||!L)return;
  markers.clearLayers();
  for(const poi of places){
   const lat=Number(poi?.latitude),lon=Number(poi?.longitude),name=String(poi?.name||'').trim();
   if(!name||!Number.isFinite(lat)||!Number.isFinite(lon))continue;
   const symbol=categorySymbol(poi.category);
   const markerIcon=L.divIcon({className:'current-location-poi-icon',html:'<span style="display:flex;align-items:center;justify-content:center;width:25px;height:25px;border:1px solid #65374d;border-radius:8px;background:#fffdf4;color:#60283e;box-shadow:0 1px 4px #3335;font-size:15px;font-weight:800">'+symbol+'</span>',iconSize:[25,25],iconAnchor:[12,12],popupAnchor:[0,-13]});
   const popup=document.createElement('div');popup.style.cssText='min-width:100px;line-height:1.4';
   const nameEl=document.createElement('strong');nameEl.textContent=name;popup.append(nameEl);
   if(poi.address){const meta=document.createElement('div');meta.textContent=String(poi.address);popup.append(meta)}
   L.marker([lat,lon],{icon:markerIcon,title:name}).bindPopup(popup,{maxWidth:220}).addTo(markers);
  }
  redrawSavedMarkers();
  if(selectedMarker){
   const mark=L.circleMarker([selectedMarker.latitude,selectedMarker.longitude],{radius:8,weight:3,color:'#fff',fillColor:'#2c8290',fillOpacity:1}).addTo(markers);
   mark.bindPopup(word('Loc selectat din căutare','Place selected from search'));
  }
 }
 async function updatePois(){
  if(disposed||!map)return;
  const center=map.getCenter();
  if(lastPoiCenter&&map.distance(lastPoiCenter,center)<180)return;
  lastPoiCenter=center;
  controller?.abort();controller=new AbortController();
  const signal=controller.signal;
  try{
   const response=await fetch('/api/location-pois',{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},signal,
    body:JSON.stringify({location:{latitude:center.lat,longitude:center.lng},radius:1500})});
   if(!response.ok)throw Error('POI HTTP '+response.status);
   const data=await response.json();if(disposed||signal.aborted)return;
   if(data.status!=='success')throw Error('POI unavailable');
   places=Array.isArray(data.pois)?data.pois.slice(0,150):[];redraw();
  }catch(e){if(!disposed&&!signal.aborted&&markers){places=[];redraw()}}
 }
 async function createMap(){
  try{
   L=await loadRouteMapLibrary();if(disposed||!mapHost.isConnected)return;
   map=L.map(mapHost,{scrollWheelZoom:false,preferCanvas:true});
   L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'&copy; OpenStreetMap contributors'}).addTo(map);
   L.circleMarker([latitude,longitude],{radius:9,weight:3,color:'#fff',fillColor:'#852c52',fillOpacity:1}).addTo(map)
    .bindPopup(word('Poziția mea','My position')+(Number.isFinite(Number(point.accuracy))?' · ±'+Math.round(Number(point.accuracy))+' m':''));
   markers=L.layerGroup().addTo(map);savedMarkers=L.layerGroup().addTo(map);
   map.on('moveend',updatePois);
   map.on('click',event=>{
    const coords={latitude:Number(event?.latlng?.lat),longitude:Number(event?.latlng?.lng)};
    if(!validPoint(coords))return;
    selectedMarker=coords;redraw();
    showSaveForm({...coords,accuracy:null},'','', 'user');
    showStatus(word('Punct marcat pe hartă. Dă-i un nume pentru a-l salva ca POI personal.','Point marked. Name it to save as a personal POI.'));
   });
   map.setView([latitude,longitude],16);
   if(selectedMarker)map.setView([selectedMarker.latitude,selectedMarker.longitude],17);
   requestAnimationFrame(()=>{if(!disposed&&map){map.invalidateSize();redraw()}});
  }catch(e){if(!disposed)mapHost.textContent=word('Harta nu poate fi încărcată.','Map unavailable.')}
 }
 renderSavedPlaces();
 showStatus(word('Poziția GPS este salvată numai cât timp aplicația o folosește; folosește butonul pentru a crea un reper personal permanent pe acest dispozitiv.','The GPS fix is temporary; save it as a personal place to keep it on this device.'));
 createMap();
 return ()=>{disposed=true;searchGeneration++;controller?.abort();if(map){map.remove();map=null}};
}
`;
export const ASSISTANT_CURRENT_LOCATION_UI_SCRIPT=CURRENT_LOCATION_MAP_SCRIPT;
