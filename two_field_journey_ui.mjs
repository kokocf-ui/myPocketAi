export const TWO_FIELD_JOURNEY_SCRIPT=String.raw`
// Maps → Deplasare spre…: two clearly separated interactive fields (De la: / Către:),
// both offering verified address suggestions from the first keystroke. An empty
// "De la" field means the journey starts from the phone's GPS location.
let twoFieldJourneySession=null;
let twoFieldJourneyIncoming=null;
const TWO_FIELD_JOURNEY_TEXT={
 ro:{planTitle:'Deplasare spre…',planLabel:'Delimitează plecarea și destinația',fromLabel:'De la:',toLabel:'Către:',
  fromPlaceholder:'Lasă gol pentru GPS sau scrie o adresă',toPlaceholder:'Ex.: Nufărului 12, Oradea',
  fromHint:'Gol = pleci de la locația telefonului (GPS). Sugestiile apar pe măsură ce scrii.',
  toHint:'Scrie o adresă, o stradă sau un obiectiv. Sugestiile apar de la prima tastă.',
  checking:'Caut locații pe hartă…',noResults:'Nu am găsit o locație verificată. Adaugă localitatea sau codul poștal.',
  retry:'Căutarea este momentan indisponibilă. Încearcă din nou.',short:'Începe să scrii o locație.',
  pick:'Selectează o locație dintre rezultate',fromConfirmed:'Plecare confirmată',toConfirmed:'Destinație confirmată',
  gpsResolving:'Obțin locația telefonului (GPS)…',gpsFailed:'Nu am putut obține locația GPS. Completează câmpul „De la”.',
  gpsOrigin:'Locația telefonului (GPS)',completeCity:'Completează localitatea',clear:'✕ Golește câmpul',
  modes:'Cum dorești să călătorești?',walk:'Pe jos',transit:'Transport mixt',drive:'Mașină',change:'Schimbă',},
 en:{planTitle:'Directions to…',planLabel:'Separate the departure and the destination',fromLabel:'From:',toLabel:'To:',
  fromPlaceholder:'Leave empty for GPS, or type an address',toPlaceholder:'e.g. 25 Oxford Street, London',
  fromHint:'Empty = start from your phone location (GPS). Suggestions appear while typing.',
  toHint:'Enter an address, street or landmark. Suggestions appear from the first keystroke.',
  checking:'Searching mapped places…',noResults:'No verified destination found. Add a town or postcode.',
  retry:'Search is unavailable. Please try again.',short:'Start entering a place.',
  pick:'Choose a location from the results',fromConfirmed:'Departure confirmed',toConfirmed:'Destination confirmed',
  gpsResolving:'Getting your phone location (GPS)…',gpsFailed:'GPS location unavailable. Fill in the “From” field.',
  gpsOrigin:'Your phone location (GPS)',completeCity:'Complete locality',clear:'✕ Clear field',
  modes:'How would you like to travel?',walk:'Walking',transit:'Mixed transport',drive:'Driving',change:'Change'},
 fr:{planTitle:'Itinéraire vers…',planLabel:'Séparez le départ et la destination',fromLabel:'De :',toLabel:'Vers :',
  fromPlaceholder:'Vide pour le GPS, ou saisissez une adresse',toPlaceholder:'Ex. : 12 Rue de Rivoli, Paris',
  fromHint:'Vide = départ depuis la position GPS du téléphone. Suggestions en direct.',
  toHint:'Adresse, rue ou lieu. Suggestions dès la première frappe.',
  checking:'Recherche cartographique…',noResults:'Destination non vérifiée. Précisez la ville.',
  retry:'Recherche indisponible.',short:'Commencez à saisir.',
  pick:'Choisissez un résultat',fromConfirmed:'Départ confirmé',toConfirmed:'Destination vérifiée',
  gpsResolving:'Obtention de la position GPS…',gpsFailed:'Position GPS indisponible. Remplissez le champ « De ».',
  gpsOrigin:'Position GPS du téléphone',completeCity:'Compléter la localité',clear:'✕ Effacer le champ',
  modes:'Moyen de transport ?',walk:'À pied',transit:'Multimodal',drive:'Voiture',change:'Changer'},
 de:{planTitle:'Route nach…',planLabel:'Start und Ziel getrennt eingeben',fromLabel:'Von:',toLabel:'Nach:',
  fromPlaceholder:'Leer für GPS oder Adresse eingeben',toPlaceholder:'z. B. Hauptstraße 10, Berlin',
  fromHint:'Leer = Start von der GPS-Position des Telefons. Vorschläge beim Tippen.',
  toHint:'Adresse, Straße oder Ort eingeben. Vorschläge ab der ersten Eingabe.',
  checking:'Suche auf der Karte…',noResults:'Kein bestätigtes Ziel. Ort ergänzen.',
  retry:'Suche nicht verfügbar.',short:'Ort eingeben.',
  pick:'Ort auswählen',fromConfirmed:'Start bestätigt',toConfirmed:'Ziel bestätigt',
  gpsResolving:'GPS-Position wird ermittelt…',gpsFailed:'GPS-Position nicht verfügbar. Feld „Von“ ausfüllen.',
  gpsOrigin:'GPS-Position des Telefons',completeCity:'Ort vervollständigen',clear:'✕ Feld leeren',
  modes:'Wie reisen Sie?',walk:'Zu Fuß',transit:'Kombinierter Verkehr',drive:'Auto',change:'Ändern'},
 it:{planTitle:'Percorso verso…',planLabel:'Separa partenza e destinazione',fromLabel:'Da:',toLabel:'A:',
  fromPlaceholder:'Vuoto per GPS oppure scrivi un indirizzo',toPlaceholder:'Es.: Via Roma 10, Milano',
  fromHint:'Vuoto = parti dalla posizione GPS del telefono. Suggerimenti durante la digitazione.',
  toHint:'Scrivi indirizzo, strada o luogo. Suggerimenti dalla prima lettera.',
  checking:'Ricerca sulla mappa…',noResults:'Destinazione non verificata. Aggiungi la città.',
  retry:'Ricerca non disponibile.',short:'Inizia a scrivere.',
  pick:'Scegli un luogo',fromConfirmed:'Partenza confermata',toConfirmed:'Destinazione verificata',
  gpsResolving:'Ottengo la posizione GPS…',gpsFailed:'Posizione GPS non disponibile. Compila il campo «Da».',
  gpsOrigin:'Posizione GPS del telefono',completeCity:'Completa località',clear:'✕ Svuota campo',
  modes:'Come vuoi viaggiare?',walk:'A piedi',transit:'Trasporto misto',drive:'Auto',change:'Cambia'},
 es:{planTitle:'Ir a…',planLabel:'Separa la salida y el destino',fromLabel:'De:',toLabel:'A:',
  fromPlaceholder:'Vacío para GPS o escribe una dirección',toPlaceholder:'Ej.: Calle Mayor 10, Madrid',
  fromHint:'Vacío = salida desde la ubicación GPS del teléfono. Sugerencias al escribir.',
  toHint:'Escribe dirección, calle o lugar. Sugerencias desde la primera tecla.',
  checking:'Buscando en el mapa…',noResults:'Destino sin verificar. Añade la localidad.',
  retry:'Búsqueda no disponible.',short:'Empieza a escribir.',
  pick:'Elige un lugar',fromConfirmed:'Salida confirmada',toConfirmed:'Destino verificado',
  gpsResolving:'Obteniendo la ubicación GPS…',gpsFailed:'Ubicación GPS no disponible. Rellena el campo «De».',
  gpsOrigin:'Ubicación GPS del teléfono',completeCity:'Completar localidad',clear:'✕ Borrar campo',
  modes:'¿Cómo quieres viajar?',walk:'A pie',transit:'Transporte mixto',drive:'Coche',change:'Cambiar'},
 pt:{planTitle:'Ir para…',planLabel:'Separe a partida e o destino',fromLabel:'De:',toLabel:'Para:',
  fromPlaceholder:'Vazio para GPS ou escreva uma morada',toPlaceholder:'Ex.: Rua Augusta 12, Lisboa',
  fromHint:'Vazio = partida da localização GPS do telefone. Sugestões ao escrever.',
  toHint:'Escreva morada, rua ou local. Sugestões desde a primeira tecla.',
  checking:'A pesquisar no mapa…',noResults:'Destino não confirmado. Acrescente a localidade.',
  retry:'Pesquisa indisponível. Tente novamente.',short:'Comece a escrever.',
  pick:'Escolha um local',fromConfirmed:'Partida confirmada',toConfirmed:'Destino confirmado',
  gpsResolving:'A obter a localização GPS…',gpsFailed:'Localização GPS indisponível. Preencha o campo «De».',
  gpsOrigin:'Localização GPS do telefone',completeCity:'Completar localidade',clear:'✕ Limpar campo',
  modes:'Como quer viajar?',walk:'A pé',transit:'Transporte misto',drive:'Carro',change:'Alterar'},
 nl:{planTitle:'Naar…',planLabel:'Scheid vertrek en bestemming',fromLabel:'Van:',toLabel:'Naar:',
  fromPlaceholder:'Leeg voor GPS of typ een adres',toPlaceholder:'Bijv.: Damrak 12, Amsterdam',
  fromHint:'Leeg = vertrek vanaf de GPS-locatie van de telefoon. Suggesties tijdens het typen.',
  toHint:'Typ een adres, straat of plaats. Suggesties vanaf de eerste toets.',
  checking:'Zoeken op de kaart…',noResults:'Geen bevestigde bestemming. Voeg een plaats toe.',
  retry:'Zoeken tijdelijk niet beschikbaar.',short:'Begin te typen.',
  pick:'Kies een locatie',fromConfirmed:'Vertrek bevestigd',toConfirmed:'Bestemming bevestigd',
  gpsResolving:'GPS-locatie wordt opgehaald…',gpsFailed:'GPS-locatie niet beschikbaar. Vul het veld «Van» in.',
  gpsOrigin:'GPS-locatie van de telefoon',completeCity:'Plaats aanvullen',clear:'✕ Veld wissen',
  modes:'Hoe wilt u reizen?',walk:'Lopen',transit:'Gemengd vervoer',drive:'Auto',change:'Wijzigen'},
 ru:{planTitle:'Маршрут до…',planLabel:'Разделите отправление и пункт назначения',fromLabel:'От:',toLabel:'До:',
  fromPlaceholder:'Пусто для GPS или введите адрес',toPlaceholder:'Например: улица Ленина 12, Москва',
  fromHint:'Пусто = отправление от GPS телефона. Подсказки при вводе.',
  toHint:'Введите адрес, улицу или место. Подсказки с первой клавиши.',
  checking:'Поиск на карте…',noResults:'Адрес не подтверждён. Уточните город.',
  retry:'Поиск временно недоступен.',short:'Начните вводить место.',
  pick:'Выберите место',fromConfirmed:'Отправление подтверждено',toConfirmed:'Пункт назначения подтверждён',
  gpsResolving:'Получаю GPS-позицию…',gpsFailed:'GPS-позиция недоступна. Заполните поле «От».',
  gpsOrigin:'GPS-позиция телефона',completeCity:'Уточнить населённый пункт',clear:'✕ Очистить поле',
  modes:'Как поедем?',walk:'Пешком',transit:'Смешанный транспорт',drive:'Автомобиль',change:'Изменить'},
 pl:{planTitle:'Trasa do…',planLabel:'Oddziel początek i cel podróży',fromLabel:'Z:',toLabel:'Do:',
  fromPlaceholder:'Puste dla GPS lub wpisz adres',toPlaceholder:'Np. Długa 12, Warszawa',
  fromHint:'Puste = wyjazd z lokalizacji GPS telefonu. Podpowiedzi podczas pisania.',
  toHint:'Wpisz adres, ulicę lub miejsce. Podpowiedzi od pierwszej litery.',
  checking:'Wyszukiwanie na mapie…',noResults:'Nie potwierdzono adresu. Dodaj miasto.',
  retry:'Wyszukiwanie niedostępne.',short:'Zacznij pisać.',
  pick:'Wybierz miejsce',fromConfirmed:'Początek potwierdzony',toConfirmed:'Cel potwierdzony',
  gpsResolving:'Pobieram lokalizację GPS…',gpsFailed:'Lokalizacja GPS niedostępna. Wypełnij pole «Z».',
  gpsOrigin:'Lokalizacja GPS telefonu',completeCity:'Uzupełnij miejscowość',clear:'✕ Wyczyść pole',
  modes:'Jak chcesz podróżować?',walk:'Pieszo',transit:'Transport mieszany',drive:'Samochód',change:'Zmień'}
};
function twoFieldJourneyCopy(){return TWO_FIELD_JOURNEY_TEXT[state.language]||TWO_FIELD_JOURNEY_TEXT.en}
// Address formats differ by country (Romania: street, number, town, county;
// UK: house number, street, town, postcode). Guide the user with the format
// they are used to, detected from the phone's locale region and time zone —
// never from an IP lookup; the search itself accepts every order everywhere.
function twoFieldDeviceCountry(){
 try{if(state.deviceCountry)return String(state.deviceCountry).toUpperCase().slice(0,2)}catch{}
 try{const region=new Intl.Locale(navigator.language||'').region;if(region)return region.toUpperCase()}catch{}
 try{
  const zone=Intl.DateTimeFormat().resolvedOptions().timeZone||'';
  const zones={'Europe/Bucharest':'RO','Europe/London':'GB','Europe/Berlin':'DE','Europe/Paris':'FR',
   'Europe/Rome':'IT','Europe/Madrid':'ES','Europe/Lisbon':'PT','Europe/Amsterdam':'NL','Europe/Warsaw':'PL'};
  if(zones[zone])return zones[zone];
 }catch{}
 return '';
}
function twoFieldAddressFormatHint(countryCode){
 const ro=state.language==='ro';
 if(countryCode==='RO')return ro
  ?'În România scrie: stradă, număr, localitate, județ — ex.: Strada Nufărului 1, Oradea, Bihor. Codul poștal este opțional.'
  :'Romania format: street, number, town, county — e.g. Strada Nufărului 1, Oradea, Bihor. Postcode is optional.';
 if(countryCode==='GB')return ro
  ?'În Marea Britanie scrie: număr, stradă, oraș, cod poștal — ex.: 25 Oxford Street, London W1D 2DW. Poți căuta și doar după codul poștal.'
  :'UK format: house number, street, town, postcode — e.g. 25 Oxford Street, London W1D 2DW. Searching by postcode alone also works.';
 return ro
  ?'Scrie adresa în formatul obișnuit din țara respectivă: stradă/număr, localitate, cod poștal (opțional).'
  :'Type the address in the usual format of that country: street/number, town, postcode (optional).';
}
// Assistant handoff routes into the two-field editor: the parsed destination fills
// "Către", the parsed origin (when present) fills "De la"; otherwise GPS is used.
function twoFieldJourneyHandoffFromAssistant(handoff){
 if(!handoff||state.busy)return false;
 // Preserve the shared conversation; do not ask the model to calculate a route.
 rememberNavigationSource();
 const source=state.navigationReturnContext;
 twoFieldJourneyIncoming=handoff;
 inputEl.value='';
 switchConversationModule('maps');
 const choice=(MODULE_QUICK_CHOICES.maps||[]).find(item=>item.mixedJourney);
 if(!choice)return false;
 openModuleLandingAction(choice);
 state.navigationReturnContext=source;
 state.moduleSearchReturnMode='root';
 setStatus(dialogText('Solicitarea de navigație a fost transferată la Deplasare spre…',
  'Navigation request transferred to Directions.'));
 return true;
}
function showTwoFieldJourney(choice){
 if(twoFieldJourneySession?.stop)twoFieldJourneySession.stop();
 const incoming=twoFieldJourneyIncoming;
 twoFieldJourneyIncoming=null;
 // A journey editor is not a results screen: header Back must not resurrect stale state.
 state.moduleSearchCategory=null;
 state.moduleSearchReturnMode='root';
 document.querySelector('.module-quick-sheet')?.classList.remove('results-mode','details-mode','mode-choice-screen');
 $('moduleLayerBody').style.cssText='';
 const text=twoFieldJourneyCopy(),host=$('moduleLayerBody');
 setModuleLayerMode(text.planTitle);
 const root=document.createElement('section');root.className='journey-two-field national-transit-one-field';
 root.style.cssText='display:flex;flex-direction:column;gap:8px;min-width:0;width:100%;padding:4px 0 14px';
 const title=document.createElement('strong');title.textContent=text.planLabel;title.style.cssText='font-weight:800;font-size:16px';
 const foldSimple=v=>String(v||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
 const isMetropolitanCompletion=v=>/\b(?:metropolitan(?:\s+area)?|zona\s+metropolitana|area\s+metropolitana|aire\s+metropolitaine|metropolregion|communaute\s+(?:urbaine|d\s+agglomeration|de\s+communes)|urban\s+area|conurbation|greater\s+\w+)\b/i.test(foldSimple(v));
 const canonStreetSimple=v=>{
  const expand={str:'strada',bd:'bulevardul',bvd:'bulevardul',sos:'soseaua',cal:'calea',
   al:'aleea',pta:'piata',st:'street',rd:'road',ave:'avenue',ln:'lane',blvd:'boulevard',dr:'drive'};
  return foldSimple(v).split(' ').filter(Boolean)
   .map(w=>expand[w]||w)
   .filter((w,i,a)=>!(i===0&&a.length>1&&['strada','ulica','calle','via','rue'].includes(w)))
   .join(' ');
 };
 // A geocoder response normally arrives within seconds; the full HTTP exchange
 // including JSON parsing is capped so no field can show "Searching" forever.
 const fetchMatches=async(query,requestController)=>{
  let deadline=null;
  const work=(async()=>{
   const response=await fetch(CLIENT_CONFIG.apiUrl,{
    method:'POST',headers:{'Content-Type':'application/json'},
    body:JSON.stringify({journey_suggest:{query}}),signal:requestController.signal});
   const data=await response.json();
   if(!response.ok)throw Error(String(data.error||'journey_search_failed'));
   const places=Array.isArray(data.candidates)?data.candidates:[];
   const qParts=String(query||'').split(',').map(p=>p.trim()).filter(Boolean);
   const qLoc=qParts.length>=2?foldSimple(qParts[qParts.length-1]):'';
   const exactCityConfirmed=Boolean(qLoc)&&places.some(p=>foldSimple(p?.city||'')===qLoc);
   const completions=exactCityConfirmed?[]:(Array.isArray(data.completions)?data.completions
    .filter(x=>typeof x.query==='string'&&x.query.length<=200&&typeof x.label==='string'&&
     !isMetropolitanCompletion(x.label+' '+x.query))
    .map(x=>({completion_only:true,completion_query:x.query,label:x.label})):[]);
   return [...places,...completions];
  })();
  try{
   return await Promise.race([work,new Promise((_,reject)=>{
    deadline=setTimeout(()=>{
     requestController.abort();
     reject(Error('journey_search_timeout'));
    },12000);
   })]);
  }finally{if(deadline!==null)clearTimeout(deadline)}
 };
 const dedupeSuggestionItems=list=>{
  const out=[],usedExact=new Set(),seenAddr=[],seenUnnumbered=[];
  for(const candidate of list){
   if(candidate?.completion_only){out.push(candidate);continue}
   const lat=Number(candidate?.latitude),lon=Number(candidate?.longitude);
   if(!Number.isFinite(lat)||!Number.isFinite(lon))continue;
   const label=String(candidate?.label||'').trim();
   if(!label)continue;
   const exactKey=label.toLocaleLowerCase()+'|'+lat.toFixed(5)+'|'+lon.toFixed(5);
   if(usedExact.has(exactKey))continue;
   const cHouse=foldSimple(candidate.house_number),cStreet=canonStreetSimple(candidate.street),cCity=foldSimple(candidate.city);
   if(cHouse&&cStreet&&cCity){
    const addrId=[String(candidate.country_code||'').toUpperCase(),cCity,cStreet,cHouse].join('|');
    if(seenAddr.some(prev=>prev.addrId===addrId&&Math.abs(prev.lat-lat)<0.022&&Math.abs(prev.lon-lon)<0.032))continue;
    seenAddr.push({addrId,lat,lon});
   }else if(!cHouse){
    const labelNorm=foldSimple(label);
    const headNorm=foldSimple(String(label.split(',')[0]||''));
    const pc=(label.match(/\b([a-z]{1,2}\d[a-z\d]?\s*\d[a-z]{2}|\d{5,6})\b/i)?.[1]||'').toLowerCase().replace(/\s+/g,'');
    const dup=seenUnnumbered.some(prev=>{
     const near=Math.abs(prev.lat-lat)<0.025&&Math.abs(prev.lon-lon)<0.035;
     const sameCity=!cCity||!prev.cCity||cCity===prev.cCity;
     if(!near||!sameCity)return false;
     if(labelNorm&&labelNorm===prev.labelNorm)return true;
     if(headNorm&&headNorm===prev.headNorm&&pc&&pc===prev.pc)return true;
     if(headNorm&&headNorm===prev.headNorm&&cStreet&&cStreet===prev.cStreet&&cCity)return true;
     return false;
    });
    if(dup)continue;
    seenUnnumbered.push({labelNorm,headNorm,pc,cStreet,cCity,lat,lon});
   }
   usedExact.add(exactKey);
   out.push(candidate);
  }
  return out;
 };
 const makeField=role=>{
  const label=document.createElement('label');
  label.textContent=role==='from'?text.fromLabel:text.toLabel;
  label.style.cssText='font-weight:800;font-size:15px;color:#dceef6';
  const input=document.createElement('input');input.type='text';
  input.className=role==='from'?'journey-two-field-from':'journey-two-field-to';
  input.autocomplete='off';input.spellcheck=false;input.maxLength=200;
  input.placeholder=role==='from'?text.fromPlaceholder:text.toPlaceholder;
  input.setAttribute('aria-label',(role==='from'?text.fromLabel:text.toLabel)+' '+(role==='from'?text.fromHint:text.toHint));
  input.style.cssText='box-sizing:border-box;width:100%;min-height:50px;font-size:16px;color:#fff;background:#102d40;border:2px solid #62b9d0;border-radius:14px;padding:10px 46px 10px 11px;outline-offset:2px;touch-action:manipulation';
  const clearBtn=document.createElement('button');clearBtn.type='button';
  clearBtn.className=role==='from'?'journey-two-field-from-clear':'journey-two-field-to-clear';
  clearBtn.textContent='✕';clearBtn.setAttribute('aria-label',text.clear||'Clear');
  clearBtn.style.cssText='box-sizing:border-box;position:absolute;right:7px;top:50%;transform:translateY(-50%);width:34px;min-height:34px;padding:0;display:inline-flex;align-items:center;justify-content:center;border-radius:50%;border:1.5px solid #62b9d0;background:#0d2434;color:#eaf9ff;font-size:15px;font-weight:750;touch-action:manipulation';
  const inputRow=document.createElement('div');
  inputRow.className='journey-two-field-'+role+'-row';
  inputRow.style.cssText='position:relative;display:flex;min-width:0';
  inputRow.append(input,clearBtn);
  const hint=document.createElement('p');
  hint.textContent=role==='from'?text.fromHint:text.toHint;
  hint.style.cssText='margin:0;color:#b7d3df;font-size:12.5px;line-height:1.45';
  const status=document.createElement('p');status.setAttribute('aria-live','polite');
  status.style.cssText='font-size:13px;min-height:19px;margin:0;color:#c8e0e9';
  const results=document.createElement('div');
  results.className=role==='from'?'journey-two-field-from-suggestions journey-live-suggestions':'journey-two-field-to-suggestions journey-live-suggestions';
  results.style.cssText='display:flex;flex-direction:column;gap:7px;min-height:0;max-height:30dvh;overflow-y:auto;overscroll-behavior:contain';
  const confirmed=document.createElement('div');
  confirmed.className=role==='from'?'journey-selected-origin':'journey-selected-destination';
  confirmed.style.cssText='display:flex;flex-direction:column;gap:8px';
  const wrap=document.createElement('div');
  wrap.className='journey-two-field-'+role;
  wrap.style.cssText='display:flex;flex-direction:column;gap:6px;min-width:0';
  // Compact stack: the input row (with the inline ✕) directly under the other
  // field; the explanatory texts live below both fields, not between them.
  wrap.append(inputRow,status,results,confirmed);
  return {role,label,input,clearBtn,hint,status,results,confirmed,wrap};
 };
 const fromField=makeField('from'),toField=makeField('to');
 const countryLine=document.createElement('p');
 countryLine.className='journey-two-field-country-hint';
 countryLine.textContent=twoFieldAddressFormatHint(twoFieldDeviceCountry());
 countryLine.style.cssText='margin:0;padding:7px 10px;border-radius:10px;border:1px dashed #4d7f97;color:#a9cadb;background:rgba(13,32,48,0.5);font-size:12.5px;line-height:1.45';
 const hintsBox=document.createElement('div');
 hintsBox.className='journey-two-field-hints';
 hintsBox.style.cssText='display:flex;flex-direction:column;gap:6px;margin-top:2px';
 hintsBox.append(fromField.hint,toField.hint,countryLine);
 const editorNodes=[title,fromField.wrap,toField.wrap,hintsBox];
 const makeButton=(caption,click)=>{
  const button=document.createElement('button');button.type='button';
  button.className='transit-choice-action journey-suggestion';
  button.style.cssText='min-height:48px;min-width:0;white-space:normal;overflow-wrap:anywhere;flex:0 0 auto;width:100%;text-align:left;padding:10px 12px;border-radius:14px;border:2px solid #5fc4dc;background:linear-gradient(145deg,#13384e,#0d2839);color:#fff;font-weight:600;touch-action:manipulation';
  button.textContent=caption;button.onclick=click;return button;
 };
 const makeCompletionButton=(caption,click)=>{
  const button=document.createElement('button');button.type='button';
  button.className='transit-choice-action journey-city-completion';
  button.style.cssText='min-height:44px;min-width:0;white-space:normal;overflow-wrap:anywhere;flex:0 0 auto;width:100%;text-align:left;padding:8px 12px;margin-top:2px;border-radius:12px;border:1.5px dashed #7aa6ba;background:rgba(16,42,58,0.55);color:#bed8e4;font-size:13.5px;font-style:italic;touch-action:manipulation';
  button.textContent=caption;button.onclick=click;return button;
 };
 const makePoint=item=>({latitude:item.latitude,longitude:item.longitude,label:item.label,
  country_code:item.country_code||'',city:String(item.city||'')});
 let origin=null,destination=null;
 // Per-field interactive suggestion engine: suggestions from the first keystroke,
 // user selection confirms the field; the two fields never share requests.
 const wireField=(field,onPick,onReset=()=>{})=>{
  let seq=0,timer=null,controller=null,observedRaw='';
  const stop=()=>{seq++;if(timer!==null)clearTimeout(timer);controller?.abort()};
  const lookup=async()=>{
   const raw=field.input.value.trim();
   if(raw.length<2){field.status.textContent=text.short;field.results.replaceChildren();return}
   const n=++seq;controller?.abort();controller=new AbortController();
   field.status.textContent=text.checking;
   try{
    const options=await fetchMatches(raw,controller);
    if(field.input.value.trim()!==raw)return;
    if(!root.isConnected||n!==seq)return;
    field.results.replaceChildren();
    const items=dedupeSuggestionItems(options);
    for(const candidate of items){
     if(candidate.completion_only){
      const completed=String(candidate.completion_query||'').trim();
      if(!completed||completed===raw)continue;
      field.results.append(makeCompletionButton(text.completeCity+': '+String(candidate.label||completed),
       ()=>{observedRaw='';field.input.value=completed;lookup()}));
      continue;
     }
     const label=String(candidate.label||'').trim();
     field.results.append(makeButton(label,()=>{stop();onPick(candidate)}));
    }
    field.status.textContent=field.results.children.length?'':text.noResults;
   }catch{
    if(root.isConnected&&n===seq){field.results.replaceChildren();field.status.textContent=text.retry}
   }
  };
  const schedule=()=>{
   const raw=field.input.value.trim();
   // Android IMEs fire redundant change/compositionend events when focus
   // leaves the field (for example while the user taps a suggestion).
   // Re-running on them destroyed the tapped button mid-click, so only a
   // real value change may clear and re-schedule the suggestions.
   if(raw===observedRaw)return;
   observedRaw=raw;
   seq++;if(timer!==null)clearTimeout(timer);controller?.abort();
   field.results.replaceChildren();
   if(raw.length<2){field.status.textContent=text.short;return}
   field.status.textContent=text.checking;
   timer=setTimeout(()=>void lookup(),300);
  };
  field.input.addEventListener('input',schedule);
  field.input.addEventListener('change',schedule);
  field.input.addEventListener('compositionend',schedule);
  field.input.addEventListener('keydown',event=>{
   if(event.key==='Enter'){event.preventDefault();if(timer!==null)clearTimeout(timer);void lookup()}
  });
  // Tapping a confirmed field returns to its suggestions on the same screen.
  field.input.addEventListener('click',()=>{
   if(!field.input.readOnly)return;
   observedRaw='';
   onReset();
  });
  return {stop,refresh:()=>{observedRaw='';schedule()},reset:()=>{observedRaw=''},
   confirm:value=>{observedRaw=String(value||'').trim()}};
 };
 const confirmPick=(field,item,chipText,engine)=>{
  field.input.value=String(item.label||'');
  engine?.confirm(String(item.label||''));
  field.input.readOnly=true;field.input.blur();
  field.results.replaceChildren();
  field.status.textContent='';
  field.confirmed.replaceChildren();
  const chip=document.createElement('p');
  chip.className='journey-two-field-confirmed-chip';
  chip.style.cssText='margin:0;padding:7px 10px;border-radius:10px;color:#e1edf4;background:#173043;font-size:13px;line-height:1.45;overflow-wrap:anywhere';
  chip.textContent=chipText+': '+String(item.label||'');
  field.confirmed.append(chip);
 };
 const fromEngine=wireField(fromField,item=>{
  origin=item;
  confirmPick(fromField,item,text.fromConfirmed,fromEngine);
  drawActions();
 },()=>{
  origin=null;drawActions();
 });
 const toEngine=wireField(toField,item=>{
  destination=item;
  confirmPick(toField,item,text.toConfirmed,toEngine);
  drawActions();
 },()=>{
  destination=null;drawActions();
 });
 fromField.clearBtn.onclick=()=>{
  fromEngine.stop();fromEngine.reset();origin=null;
  fromField.input.value='';fromField.input.readOnly=false;
  fromField.confirmed.replaceChildren();fromField.results.replaceChildren();
  fromField.status.textContent=text.fromHint;
  drawActions();fromField.input.focus();
 };
 toField.clearBtn.onclick=()=>{
  toEngine.stop();toEngine.reset();destination=null;
  toField.input.value='';toField.input.readOnly=false;
  toField.confirmed.replaceChildren();toField.results.replaceChildren();
  toField.status.textContent=text.toHint;
  drawActions();toField.input.focus();
 };
 // Mode cards reuse the illustrated mixed/drive cards of the one-field journey.
 const drawActions=()=>{
  if(!destination){if(!root.querySelector('.transport-departure-datetime'))root.replaceChildren(...editorNodes);return}
  const art=[
   "<svg viewBox='0 0 300 115' width='100%' height='102' xmlns='http://www.w3.org/2000/svg' aria-hidden='true'>",
   "<g fill='none' stroke='#79bfd0' stroke-width='2' stroke-dasharray='4 5' opacity='.75'><path d='M150 102L150 30'/><path d='M150 102L66 71'/><path d='M150 102L234 71'/></g>",
   "<circle cx='150' cy='102' r='6' fill='#e7aac3' stroke='#fff' stroke-width='2'/>",
   "<path d='M150 8L155 23L175 31L175 37L153 34L153 44L161 50L161 54L150 51L139 54L139 50L147 44L147 34L125 37L125 31L145 23Z' fill='#e4f5f9' stroke='#7bd8e4' stroke-width='2' stroke-linejoin='round'/>",
   "<rect x='41' y='42' width='53' height='40' rx='10' fill='#12384c' stroke='#85d4e0' stroke-width='2.6'/>",
   "<rect x='47' y='48' width='41' height='20' rx='5' fill='#77bed1' opacity='.85'/>",
   "<path d='M67 48V68' stroke='#183d4e' stroke-width='2'/>",
   "<rect x='48' y='73' width='8' height='5' rx='2' fill='#f5e3a7'/><rect x='79' y='73' width='8' height='5' rx='2' fill='#f5e3a7'/>",
   "<path d='M51 85L46 92M84 85L89 92' stroke='#b7d7e5' stroke-width='3' stroke-linecap='round'/>",
   "<rect x='206' y='42' width='53' height='40' rx='8' fill='#193e51' stroke='#85d4e0' stroke-width='2.6'/>",
   "<rect x='212' y='48' width='41' height='19' rx='3' fill='#77bed1' opacity='.86'/>",
   "<path d='M212 57H253' stroke='#204052' stroke-width='2'/>",
   "<path d='M218 71H247' stroke='#c4dce8' stroke-width='2.5' stroke-linecap='round'/>",
   "<circle cx='216' cy='77' r='3' fill='#f5e3a7'/><circle cx='249' cy='77' r='3' fill='#f5e3a7'/>",
   "<path d='M216 84V90M249 84V90' stroke='#b7d7e5' stroke-width='3' stroke-linecap='round'/>",
   "</svg>"
  ].join('');
  const carArt=[
   "<svg viewBox='0 0 300 115' width='100%' height='102' xmlns='http://www.w3.org/2000/svg' aria-hidden='true'>",
   "<g fill='none' stroke='#6c95a8' stroke-width='2' opacity='.55'><path d='M84 113L100 82M216 113L200 82'/></g>",
   "<path d='M111 44L122 27Q128 21 140 21H160Q172 21 178 27L189 44L204 54V86Q204 94 195 94H105Q96 94 96 86V54Z' fill='#173e52' stroke='#8dd4dd' stroke-width='2.6' stroke-linejoin='round'/>",
   "<path d='M123 34Q128 29 141 29H159Q172 29 177 34L185 49H115Z' fill='#8ac6d6' opacity='.9'/>",
   "<path d='M150 29V49' stroke='#296478' stroke-width='2'/>",
   "<path d='M104 56H196' stroke='#afd9e3' stroke-width='2' opacity='.8'/>",
   "<rect x='105' y='62' width='22' height='11' rx='5' fill='#ffe2a3'/><rect x='173' y='62' width='22' height='11' rx='5' fill='#ffe2a3'/>",
   "<rect x='131' y='72' width='38' height='9' rx='4' fill='#091f2f' stroke='#a2c5d1' stroke-width='1.5'/>",
   "<path d='M116 94V102M184 94V102' stroke='#b6dce8' stroke-width='8' stroke-linecap='round'/>",
   "</svg>"
  ].join('');
  const makeModeCard=(mode,illustration)=>{
   const label=text[mode]||mode;
   const button=document.createElement('button');
   button.type='button';button.className='journey-mode-illustrated journey-two-field-mode-'+mode;
   button.setAttribute('aria-label',label);
   button.style.cssText='box-sizing:border-box;width:100%;min-height:140px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;padding:10px 12px;border:2px solid #9b617d;border-radius:18px;background:linear-gradient(152deg,#18374a,#0b2031);color:#fff;box-shadow:inset 0 2px 0 #ffffff20,0 5px 0 #071c2d,0 10px 17px #0005;touch-action:manipulation';
   const icon=document.createElement('span');icon.className='journey-mode-illustration';
   icon.style.cssText='width:100%;max-width:300px;height:102px;display:block;pointer-events:none';
   icon.innerHTML=illustration;
   const caption=document.createElement('strong');
   caption.textContent=label;caption.style.cssText='font-size:17px;line-height:1.2;text-align:center';
   button.append(icon,caption);
   button.onclick=()=>void runMode(mode);
   return button;
  };
  // Once the destination is confirmed the transport-type selection opens as
  // its own window (with a Back button), replacing the editor view — it is
  // never appended as a continuation below the address fields.
  const actionsWrap=document.createElement('div');
  actionsWrap.className='journey-two-field-actions';
  actionsWrap.style.cssText='display:flex;flex-direction:column;gap:10px;width:100%';
  const back=document.createElement('button');back.type='button';
  back.className='journey-mode-back';
  back.textContent=dialogText('← Înapoi','← Back');
  back.style.cssText='min-height:44px;width:100%;border-radius:14px;border:1.5px solid #62b9d0;background:linear-gradient(145deg,#173a4f,#0d2434);color:#eaf9ff;font-weight:750;touch-action:manipulation';
  back.onclick=()=>{root.replaceChildren(...editorNodes)};
  const departure=document.createElement('p');
  departure.className='journey-origin-confirmation';
  departure.style.cssText='margin:0;padding:8px 10px;border-radius:10px;color:#e1edf4;background:#173043;font-size:13px;line-height:1.45;overflow-wrap:anywhere';
  departure.textContent=text.fromLabel+' '+(origin?origin.label:text.gpsOrigin)+(origin?'':' — '+text.gpsOrigin.toLowerCase());
  const destinationChip=document.createElement('p');
  destinationChip.className='journey-destination-confirmation';
  destinationChip.style.cssText='margin:0;padding:8px 10px;border-radius:10px;color:#e1edf4;background:#173043;font-size:13px;line-height:1.45;overflow-wrap:anywhere';
  destinationChip.textContent=text.toConfirmed+': '+String(destination?.label||'');
  const cards=document.createElement('div');
  cards.style.cssText='display:flex;gap:9px;flex-wrap:wrap';
  cards.append(makeModeCard('drive',carArt)); // Mixed journeys paused by user; retained below, not exposed.
  actionsWrap.append(back,departure,destinationChip,cards);
  root.replaceChildren(actionsWrap);
  try{for(let element=host;element&&element!==document.body;element=element.parentElement)element.scrollTop=0}catch{}
 };
 // An empty "De la" field is a GPS departure, resolved at submit time so the
 // permission prompt never interrupts typing.
 const resolveOriginPoint=async()=>{
  if(origin)return makePoint(origin);
  toField.status.textContent=text.gpsResolving;
  try{
   const coords=await getCurrentCoordinates(true);
   const latitude=Number(coords?.latitude),longitude=Number(coords?.longitude);
   if(!Number.isFinite(latitude)||!Number.isFinite(longitude))throw Error('gps_invalid');
   toField.status.textContent='';
   return {latitude,longitude,label:text.gpsOrigin,country_code:'',city:''};
  }catch{
   toField.status.textContent=text.gpsFailed;
   return null;
  }
 };
 const runMode=async mode=>{
  if(mode!=='drive')return; // Do not let a stale mode handler start mixed searches.
  if(state.busy||state.moduleSearchBusy||!destination)return;
  const point=makePoint(destination);
  const from=await resolveOriginPoint();
  if(!from)return;
  if(mode==='transit'){
   const stageChoice={...choice,kind:'transit',mixedJourney:true,transitDirect:true,mixedComposition:true,
    journeyOrigin:from,transitDestination:point,transitQuery:point.label,
    transitPreference:'all',transitDepartureOffset:0,
    prompt:dialogText('Caută transport mixt de la '+from.label+' către '+point.label,
     'Find mixed transport from '+from.label+' to '+point.label)};
   state.moduleSearchCategory=stageChoice;
   const step=createTransportDepartureStep({
    title:dialogText('Când dorești să pleci?','When would you like to leave?'),
    destination:point.label,
    onBack:()=>{state.moduleSearchCategory=null;root.replaceChildren(...editorNodes);drawActions()},
    onSearch:async departureAt=>{
     twoFieldJourneySession?.stop?.();
     await runModuleSearch({...stageChoice,transitDepartureAt:departureAt});
    }
   });
   root.replaceChildren(step);
   return;
  }
  const labels=TRAVEL_MODE_TEXT[state.language]||TRAVEL_MODE_TEXT.en;
  state.pendingTravelMode=mode;state.pendingRouteDestination=point;
  state.routeSearchContext={destination_query:point.label,destination:point,
   origin:from,origin_query:from?.label||'',pending:'profile',profile:null};
  if(!state.navigationReturnContext)rememberNavigationSource();
  enterModuleRouteConversation();
  inputEl.value=labels[mode==='walk'?1:3];
  await submitMessage();
 };
 const session={
  stop(){fromEngine.stop();toEngine.stop()},
  back(){
   if(!root.isConnected||twoFieldJourneySession!==session)return false;
   if(root.querySelector('.transport-departure-datetime')){
    state.moduleSearchCategory=null;
    root.replaceChildren(...editorNodes);drawActions();
    return true;
   }
   if(root.querySelector('.journey-two-field-actions')&&origin){
    origin=null;fromField.input.readOnly=false;fromField.confirmed.replaceChildren();
    fromField.input.value='';fromField.status.textContent=text.fromHint;
    root.replaceChildren(...editorNodes);drawActions();
    return true;
   }
   return false;
  }
 };
 twoFieldJourneySession=session;
 root.append(...editorNodes);
 // Replace all old content atomically, just as the working national form does.
 host.replaceChildren(root);
 const incomingDestination=incoming?.selected_destination||null;
 const incomingOrigin=incoming?.selected_origin||null;
 if(incoming?.destination_query)toField.input.value=String(incoming.destination_query).slice(0,200);
 if(incomingOrigin&&Number.isFinite(Number(incomingOrigin.latitude))&&Number.isFinite(Number(incomingOrigin.longitude))){
  origin={...incomingOrigin,latitude:Number(incomingOrigin.latitude),longitude:Number(incomingOrigin.longitude),
   label:String(incomingOrigin.label||''),country_code:String(incomingOrigin.country_code||''),city:String(incomingOrigin.city||'')};
  confirmPick(fromField,origin,text.fromConfirmed,fromEngine);
 }
 if(incomingDestination&&Number.isFinite(Number(incomingDestination.latitude))&&Number.isFinite(Number(incomingDestination.longitude))){
  destination={...incomingDestination,latitude:Number(incomingDestination.latitude),longitude:Number(incomingDestination.longitude),
   label:String(incomingDestination.label||incoming?.destination_query||toField.input.value),
   country_code:String(incomingDestination.country_code||''),city:String(incomingDestination.city||'')};
  confirmPick(toField,destination,text.toConfirmed,toEngine);
  drawActions();
 }else if(toField.input.value.trim().length>=2){
  toEngine.refresh();
 }
}

`;
