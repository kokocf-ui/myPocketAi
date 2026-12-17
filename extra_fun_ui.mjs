export const EXTRA_FUN_UI_SCRIPT=String.raw`function extraFunText(ro,en){return learningLabel(ro,en)}function extraFunNode(tag,cls,txt){const x=document.createElement(tag);if(cls)x.className=cls;if(txt!==undefined)x.textContent=txt;return x}function extraFunScreen(ro,en){document.querySelector('.extra-fun-daily-banner')?.remove();const grid=extraToolsV2Screen(ro,en,()=>extraToolsV2OpenGroup('fun'));grid.classList.add('extra-fun-workspace');grid.parentElement?.classList.add('extra-fun-viewport');extraToolsV2ReturnGroup='fun';return grid;}function extraFunPanel(root,title){const section=extraFunNode('section','extra-fun-panel');if(title)section.append(extraFunNode('h3','',title));root.append(section);return section;}function extraFunControl(parent,label,type,value,placeholder){const holder=extraFunNode('label','extra-fun-label',label);const input=extraFunNode('input','extra-fun-input');input.type=type;input.setAttribute('aria-label',label);input.autocomplete='off';if(value!==undefined)input.value=value;if(placeholder)input.placeholder=placeholder;holder.append(input);parent.append(holder);return input;}function extraFunButton(parent,label,action){const btn=extraFunNode('button','extra-fun-action',label);btn.type='button';btn.onclick=action;parent.append(btn);return btn;}function extraFunSelect(parent,label,opts){const holder=extraFunNode('label','extra-fun-label',label);const el=extraFunNode('select','extra-fun-input');el.setAttribute('aria-label',label);for(const[v,title]of opts){const opt=document.createElement('option');opt.value=v;opt.textContent=title;el.append(opt)}holder.append(el);parent.append(holder);return el;}function extraFunSignPicker(parent,label,opts){const holder=extraFunNode('label','extra-fun-label'),caption=extraFunNode('span','',label),picker=extraFunNode('button','extra-fun-input extra-fun-sign-picker');const initial=opts[0]||['0',''];picker.type='button';picker.value=String(initial[0]);picker.setAttribute('aria-label',label+': '+initial[1]);picker.setAttribute('aria-haspopup','dialog');picker.setAttribute('aria-expanded','false');picker.setAttribute('data-sign-picker','');const value=extraFunNode('span','extra-fun-sign-value',initial[1]),caret=extraFunNode('span','extra-fun-sign-caret','⌄');caret.setAttribute('aria-hidden','true');picker.append(value,caret);holder.append(caption,picker);parent.append(holder);picker.addEventListener('click',()=>{const pop=extraFunPopup(label),options=extraFunNode('div','extra-fun-sign-options');options.setAttribute('role','group');options.setAttribute('aria-label',label);picker.setAttribute('aria-expanded','true');pop.onDismiss(()=>picker.setAttribute('aria-expanded','false'));for(const[key,title]of opts){const option=extraFunNode('button','extra-fun-sign-option'),name=extraFunNode('span','',title),check=extraFunNode('span','extra-fun-sign-check',picker.value===String(key)?'✓':'');option.type='button';option.setAttribute('aria-pressed',String(picker.value===String(key)));option.append(name,check);check.setAttribute('aria-hidden','true');option.addEventListener('click',()=>{picker.value=String(key);value.textContent=title;picker.setAttribute('aria-label',label+': '+title);pop.close()});options.append(option)}pop.content.append(options)});return picker;}function extraFunOutput(parent){const p=extraFunNode('div','extra-fun-output');p.setAttribute('role','status');p.setAttribute('aria-live','polite');parent.append(p);return p;}function extraFunLine(out,line){out.append(extraFunNode('p','',line))}function extraFunZodiacWheel(sunLongitude,ascLongitude){const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 320 320');svg.setAttribute('role','img');svg.setAttribute('aria-label',extraFunText('Roata zodiacală simplificată: Soare și ascendent','Simplified zodiac wheel: Sun and ascendant'));svg.classList.add('extra-fun-wheel');const node=(tag,attrs,txt)=>{const x=document.createElementNS(ns,tag);for(const[k,v]of Object.entries(attrs||{}))x.setAttribute(k,String(v));if(txt!==undefined)x.textContent=txt;svg.append(x);return x;};node('circle',{cx:160,cy:160,r:144,fill:'#0a2636',stroke:'#74c8d8','stroke-width':3});node('circle',{cx:160,cy:160,r:112,fill:'none',stroke:'#527d93','stroke-width':2});node('circle',{cx:160,cy:160,r:82,fill:'none',stroke:'#38566d','stroke-width':1});const symbols=['♈','♉','♊','♋','♌','♍','♎','♏','♐','♑','♒','♓'];for(let i=0;i<12;i++){const a=(i*30-90)*Math.PI/180,b=((i+.5)*30-90)*Math.PI/180;node('path',{d:'M '+(160+112*Math.cos(a))+' '+(160+112*Math.sin(a))+' L '+(160+144*Math.cos(a))+' '+(160+144*Math.sin(a)),stroke:'#638aa1','stroke-width':1.3});node('text',{x:160+128*Math.cos(b),y:160+128*Math.sin(b),'text-anchor':'middle','dominant-baseline':'middle',fill:'#d8e6ed','font-size':18},symbols[i]);}const marker=(lon,fill,label,r)=>{if(!Number.isFinite(lon))return;const a=(lon-90)*Math.PI/180,x=160+r*Math.cos(a),y=160+r*Math.sin(a);node('circle',{cx:x,cy:y,r:8,fill,stroke:'#0c1d2c','stroke-width':2});node('text',{x:x+11,y:y-9,fill,'font-size':12,'font-weight':'bold'},label);};marker(sunLongitude,'#edcc83','☀',98);marker(ascLongitude,'#8ae2ed','ASC',98);node('text',{x:160,y:156,'text-anchor':'middle',fill:'#ecf6fb','font-size':14},'Zodiac tropical');node('text',{x:160,y:175,'text-anchor':'middle',fill:'#adcbd7','font-size':11},'Soare • Ascendent');return svg;}
function extraFunPopup(title){
 const curtain=extraFunNode('div','extra-fun-modal');
 curtain.setAttribute('role','presentation');
 const windowBox=extraFunNode('section','extra-fun-dialog');
 windowBox.setAttribute('role','dialog');windowBox.setAttribute('aria-modal','true');
 const head=extraFunNode('div','extra-fun-dialog-head');
 const heading=extraFunNode('h2','',title),close=extraFunNode('button','extra-fun-close','✕');
 close.type='button';close.setAttribute('aria-label',extraFunText('Închide','Close'));
 const content=extraFunNode('div','extra-fun-dialog-content');
 const previous=document.activeElement,previousModal=[...document.querySelectorAll('.extra-fun-modal')].at(-1)||null;
 if(previousModal){previousModal.inert=true;previousModal.setAttribute('aria-hidden','true')}
 const viewport=window.visualViewport;
 let dismissed=false,dismissCallback=null;
 const resize=()=>{curtain.style.top=(viewport?.offsetTop||0)+'px';curtain.style.height=(viewport?.height||window.innerHeight)+'px';curtain.style.bottom='auto'};
 const dismiss=()=>{if(dismissed)return;dismissed=true;document.removeEventListener('keydown',onKey);viewport?.removeEventListener('resize',resize);viewport?.removeEventListener('scroll',resize);curtain.remove();if(previousModal?.isConnected){previousModal.inert=false;previousModal.removeAttribute('aria-hidden')}dismissCallback?.();if(previous?.isConnected)previous.focus({preventScroll:true})};
 curtain.pocketDismiss=dismiss;viewport?.addEventListener('resize',resize);viewport?.addEventListener('scroll',resize);resize();
 const onKey=e=>{if([...document.querySelectorAll('.extra-fun-modal')].at(-1)!==curtain)return;if(e.key==='Escape'){e.preventDefault();dismiss()}else if(e.key==='Tab'){const fields=[...windowBox.querySelectorAll('button,input,select,[tabindex="0"]')].filter(x=>!x.disabled&&!x.hidden);const first=fields[0],last=fields.at(-1);if(e.shiftKey&&document.activeElement===first){e.preventDefault();last?.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first?.focus()}}};
 close.onclick=dismiss;curtain.onclick=e=>{if(e.target===curtain)dismiss()};
 document.addEventListener('keydown',onKey);
 head.append(heading,close);windowBox.append(head,content);curtain.append(windowBox);
 document.body.append(curtain);close.focus();
 return {content,curtain,windowBox,close:dismiss,closeButton:close,onDismiss(fn){dismissCallback=fn}};
}
function extraFunPopupLine(parent,label,text){
 const panel=extraFunNode('section','extra-fun-reading-block');
 panel.append(extraFunNode('h3','',label),extraFunNode('p','',text));
 parent.append(panel);
}
function extraFunAstrology(){
 const root=extraFunScreen('Astrologie și zodii','Astrology and zodiac');
 root.classList.add('extra-fun-form-page');
 const panel=extraFunPanel(root,extraFunText('Horoscop','Horoscope'));
 panel.append(extraFunNode('p','extra-fun-note',extraFunText(
 'Alegi doar zodia și perioada. Nicio coordonată nu este necesară. Interpretări simbolice, pentru divertisment.',
 'Just select a zodiac sign and period. No coordinates needed. Symbolic entertainment readings.')));
 const sign=extraFunSignPicker(panel,extraFunText('Zodia ta','Your zodiac sign'),FUN_SIGNS.map((s,i)=>[String(i),extraFunText(s[0],s[1])]));
 const period=extraFunSelect(panel,extraFunText('Perioada','Period'),[
 ['day',extraFunText('Astăzi','Today')],['week',extraFunText('Săptămâna aceasta','This week')],['month',extraFunText('Luna aceasta','This month')]]);
 const actions=extraFunNode('div','extra-fun-buttons');panel.append(actions);
 const reading=humor=>{
  const now=new Date(),today=funLocalDateKey(now);
  const key=period.value==='month'?today.slice(0,7)+'-01':
    period.value==='week'?funLocalDateKey(new Date(now.getFullYear(),now.getMonth(),now.getDate()-((now.getDay()+6)%7))):today;
  const idx=Number(sign.value),mode=humor?extraFunText('Horoscop umoristic','Funny horoscope'):extraFunText('Horoscop','Horoscope');
  const signName=extraFunText(FUN_SIGNS[idx][0],FUN_SIGNS[idx][1]);
  const pop=extraFunPopup(mode+' · '+signName);
  const lead=period.value==='day'?'Zilnic':period.value==='week'?'Săptămânal':'Lunar';
  pop.content.append(extraFunNode('p','extra-fun-note',lead+' · '+key+' · '+extraFunText(
   'Previziune simbolică, nu informație științifică despre viitor.','A symbolic reading, not a scientific prediction.')));
  const sun=funSolarLongitude(now),aspect=funSolarAspect(idx*30+15,sun);
  const astronomyText='Longitudinea tropicală aproximativă a Soarelui astăzi: '+sun.toFixed(1)+'°. Distanța unghiulară față de mijlocul zodiei selectate: '+aspect.separation.toFixed(1)+'°. Sunt valori astronomice; interpretarea de mai jos rămâne simbolică.';
  if(period.value==='day')extraFunPopupLine(pop.content,'☀️ Context astronomic',astronomyText);
  else{
   const context=extraFunNode('details','extra-fun-astro-context');
   context.append(extraFunNode('summary','',extraFunText('☀️ Context astronomic','☀️ Astronomical context')),
    extraFunNode('p','',astronomyText));
   pop.content.append(context);
  }
  if(period.value==='day'){
   for(const line of funHoroscope(idx,key,humor,'day')){
    const split=line.indexOf(' — ');
    extraFunPopupLine(pop.content,split>0?line.slice(0,split):'✦',split>0?line.slice(split+3):line);
   }
  }else{
   const first=new Date(key+'T12:00:00'),days=period.value==='week'?7:
    new Date(first.getFullYear(),first.getMonth()+1,0).getDate();
   const locale=String(state.language||'ro');
   const weekday=new Intl.DateTimeFormat(locale,{weekday:'long',day:'numeric',month:'long'});
   pop.content.append(extraFunNode('p','extra-fun-note',
    period.value==='week'?'Horoscopul săptămânal are câte o pagină pentru fiecare dintre cele 7 zile. Alege ziua din bandă sau folosește săgețile.':
    'Horoscopul lunar are câte o pagină pentru fiecare zi a lunii. Alege ziua din bandă sau folosește săgețile.'));
   const short=new Intl.DateTimeFormat(locale,{weekday:'short',day:'numeric'});
   const strip=extraFunNode('div','extra-fun-day-strip'),pager=extraFunNode('div','extra-fun-day-pager');
   strip.setAttribute('role','group');strip.setAttribute('aria-label',extraFunText('Alege ziua','Choose a day'));
   const prev=extraFunNode('button','extra-fun-day-nav','‹ Ziua anterioară'),next=extraFunNode('button','extra-fun-day-nav','Ziua următoare ›');
   prev.type=next.type='button';
   const counter=extraFunNode('span','extra-fun-day-counter','');
   counter.setAttribute('role','status');
   pager.append(prev,counter,next);
   pop.content.append(strip,pager);
   const chips=[];
   let current=0,dayPop=null;
   const renderSelectedDay=()=>{
    const day=new Date(first.getFullYear(),first.getMonth(),first.getDate()+current,12);
    const dateKey=funLocalDateKey(day),dateLabel=weekday.format(day),title=signName+' · '+dateLabel;
    if(!dayPop?.curtain?.isConnected){
     dayPop=null;chips[current]?.focus({preventScroll:true});
     dayPop=extraFunPopup(title);
     dayPop.closeButton.setAttribute('aria-label',extraFunText('Înapoi la zile','Back to days'));
     dayPop.onDismiss(()=>{dayPop=null});
    }else dayPop.windowBox.querySelector('h2').textContent=title;
    dayPop.content.replaceChildren();
    const dayBlock=extraFunNode('section','extra-fun-forecast-day extra-fun-day-detail');
    dayBlock.setAttribute('role','region');dayBlock.setAttribute('aria-label',dateLabel);
    dayBlock.append(extraFunNode('h3','',dateLabel+(dateKey===today?' · azi':'')));
    for(const part of funDailyForecast(idx,dateKey,humor)){
     const split=part.indexOf(' — ');
     extraFunPopupLine(dayBlock,split>0?part.slice(0,split):'✦',split>0?part.slice(split+3):part);
    }
    const dayPager=extraFunNode('div','extra-fun-day-pager extra-fun-day-detail-pager');
    const dayPrev=extraFunNode('button','extra-fun-day-nav','‹ Ziua anterioară');
    const dayNext=extraFunNode('button','extra-fun-day-nav','Ziua următoare ›');
    const dayCounter=extraFunNode('span','extra-fun-day-counter','Ziua '+(current+1)+' din '+days);
    dayPrev.type=dayNext.type='button';dayPrev.disabled=current===0;dayNext.disabled=current===days-1;
    dayPrev.addEventListener('click',()=>show(current-1));dayNext.addEventListener('click',()=>show(current+1));
    dayPager.append(dayPrev,dayCounter,dayNext);
    dayPop.content.append(dayPager,dayBlock,extraFunNode('p','extra-fun-note',extraFunText(
     'Textele sunt pentru amuzament și reflecție; nu sunt sfaturi medicale sau financiare.',
     'For entertainment and reflection only; not medical or financial advice.')));
   };
   const show=i=>{
    current=Math.max(0,Math.min(days-1,i));
    chips.forEach((chip,k)=>{chip.setAttribute('aria-pressed',String(k===current));chip.classList.toggle('active',k===current)});
    prev.disabled=current===0;next.disabled=current===days-1;
    counter.textContent='Ziua '+(current+1)+' din '+days;
    chips[current]?.scrollIntoView?.({block:'nearest',inline:'center'});
    renderSelectedDay();
   };
   for(let d=0;d<days;d++){
    const day=new Date(first.getFullYear(),first.getMonth(),first.getDate()+d,12);
    const chip=extraFunNode('button','extra-fun-day-chip',short.format(day));
    chip.type='button';chip.setAttribute('aria-pressed','false');
    if(funLocalDateKey(day)===today){chip.classList.add('today');current=d}
    chip.addEventListener('click',()=>show(d));
    strip.append(chip);chips.push(chip);
   }
   prev.addEventListener('click',()=>show(current-1));
   next.addEventListener('click',()=>show(current+1));
   show(current);
  }
  pop.content.append(extraFunNode('p','extra-fun-note',extraFunText(
   'Textele sunt pentru amuzament și reflecție; nu sunt sfaturi medicale sau financiare.',
   'For entertainment and reflection only; not medical or financial advice.')));
 };
 extraFunButton(actions,extraFunText('Citește horoscopul','Read horoscope'),()=>reading(false));
 extraFunButton(actions,extraFunText('Horoscop umoristic','Humorous horoscope'),()=>reading(true));
 const partner=extraFunSignPicker(panel,extraFunText('Zodia partenerului (opțional)','Partner sign (optional)'),
 FUN_SIGNS.map((s,i)=>[String(i),extraFunText(s[0],s[1])]));
 extraFunButton(panel,extraFunText('Compatibilitate în dragoste','Love compatibility'),()=>{
  const pop=extraFunPopup('❤️ '+funSignLabel(Number(sign.value))+' + '+funSignLabel(Number(partner.value)));
  extraFunPopupLine(pop.content,'Compatibilitate',funCompatibility(Number(sign.value),Number(partner.value)));
  pop.content.append(extraFunNode('p','extra-fun-note','Doar pentru divertisment: compatibilitatea reală ține de oameni, nu de zodii.'));
 });
 const chartButton=extraFunButton(panel,
  extraFunText('Astrogramă simplificată / ascendent (opțional)','Simplified birth chart / rising sign (optional)'),
  ()=>extraFunBirthChart(chartButton));
 chartButton.classList.add('extra-fun-chart-launch');
 chartButton.setAttribute('aria-haspopup','dialog');
}
function extraFunBirthChart(trigger){
 const form=extraFunPopup(extraFunText('Date pentru astrogramă','Birth-chart details'));
 form.windowBox.classList.add('extra-fun-birth-form-dialog');
 form.content.append(extraFunNode('p','extra-fun-note',extraFunText(
  'Introdu data, ora locală și diferența UTC valabilă la naștere. Pentru ascendent, introdu și orașul; coordonatele sunt căutate automat. Dacă nu știi fusul orar, verifică-l înainte de calcul.',
  'Enter the birth date, local time and UTC offset for that date. Add the birth town for a rising sign; coordinates are looked up automatically. Verify the historical time zone before calculating.')));
 const date=extraFunControl(form.content,extraFunText('Data nașterii','Birth date'),'date','');
 date.min='1900-01-01';date.max='2100-12-31';
 const time=extraFunControl(form.content,extraFunText('Ora nașterii','Birth time'),'time','12:00');
 const city=extraFunControl(form.content,extraFunText('Orașul și țara nașterii','Birth city and country'),'text','','ex. Oradea, România');
 const offset=extraFunControl(form.content,extraFunText('UTC la naștere, inclusiv ora de vară','UTC offset at birth, including DST'),'number','');
 offset.step='0.5';offset.min='-12';offset.max='14';
 form.content.append(extraFunNode('p','extra-fun-note',extraFunText(
  'Ora oficială istorică depinde de loc și dată. Ascendentul poate fi diferit dacă ora sau UTC sunt inexacte.',
  'Historical local time depends on place and date. The rising sign can change if the time or UTC offset is inaccurate.')));
 const status=extraFunOutput(form.content);
 const compute=extraFunButton(form.content,extraFunText('Calculează astrograma simplificată','Calculate simplified birth chart'),async()=>{
  if(compute.disabled)return;
  status.textContent='';const utc=funParseBirth(date.value,time.value,offset.value);
  if(!date.value||!offset.value.trim()||!utc){status.textContent=extraFunText('Completează data, ora și UTC corect.','Enter valid date, time and UTC offset.');return}
  compute.disabled=true;
  const sun=funSolarLongitude(utc),chinese=funChineseZodiac(utc);
  let latitude=null,longitude=null,place='';
  if(city.value.trim()){
   try{
    status.textContent=extraFunText('Caut orașul…','Looking up the city…');
    const res=await fetch('https://photon.komoot.io/api/?q='+encodeURIComponent(city.value.trim())+'&limit=3',{signal:AbortSignal.timeout(8000)});
    if(!res.ok)throw Error('geocoding_http_'+res.status);
    const data=await res.json(),f=data.features?.[0],xy=f?.geometry?.coordinates;
    if(Array.isArray(xy)&&xy.length===2){
     const candidateLongitude=Number(xy[0]),candidateLatitude=Number(xy[1]);
     if(Number.isFinite(candidateLongitude)&&Number.isFinite(candidateLatitude)&&Math.abs(candidateLongitude)<=180&&Math.abs(candidateLatitude)<=90){
      longitude=candidateLongitude;latitude=candidateLatitude;
      place=[f.properties?.name,f.properties?.city,f.properties?.country].filter(Boolean).join(', ');
     }
    }
   }catch{status.textContent=extraFunText('Căutarea orașului nu este disponibilă. Zodia solară rămâne calculabilă.','City lookup unavailable; sun sign can still be calculated.')}
  }
  if(!trigger.isConnected||!form.curtain.isConnected||!compute.isConnected)return;
  const asc=latitude===null?NaN:funAscendantLongitude(utc,latitude,longitude);
  form.close();
  if(!trigger.isConnected)return;
  const pop=extraFunPopup(extraFunText('Interpretarea astrogramei','Birth-chart interpretation'));
  pop.windowBox.classList.add('extra-fun-birth-result-dialog');
  const utcLabel=Number(offset.value)>=0?'UTC+':'UTC';
  extraFunPopupLine(pop.content,'🗓 Date folosite',date.value+' · '+time.value+' · '+utcLabel+Number(offset.value));
  extraFunPopupLine(pop.content,'☀️ Zodia solară',funSignLabel(Math.floor(sun/30))+' · '+sun.toFixed(2)+'°');
  if(chinese)extraFunPopupLine(pop.content,'🐉 Zodiac chinezesc',chinese.animal+' ('+chinese.year+')');
  if(place)extraFunPopupLine(pop.content,'📍 Loc identificat',place);
  else if(city.value.trim())extraFunPopupLine(pop.content,'📍 Locul nașterii','Nu am putut confirma orașul introdus; ascendentul nu este calculat.');
  if(Number.isFinite(asc))extraFunPopupLine(pop.content,'↗ Ascendent',funSignLabel(Math.floor(asc/30))+' · '+asc.toFixed(2)+'°');
  else extraFunPopupLine(pop.content,'↗ Ascendent','Pentru acesta sunt necesare un oraș identificat corect, ora și UTC exacte; în regiuni polare formula nu se aplică.');
  for(const [heading,text]of funBirthReading(Math.floor(sun/30),Number.isFinite(asc)?Math.floor(asc/30):null))extraFunPopupLine(pop.content,heading,text);
  pop.content.append(extraFunZodiacWheel(sun,asc));
  pop.content.append(extraFunNode('p','extra-fun-note',extraFunText(
   'Astrogramă simplificată: sunt interpretate doar Soarele și ascendentul calculabil. Luna, celelalte planete, casele și aspectele nu sunt incluse; rezultatul este simbolic, nu științific.',
   'Simplified chart: only the Sun and any calculated rising sign are interpreted. The Moon, other planets, houses and aspects are not included; this is symbolic, not scientific.')));
  status.textContent='';compute.disabled=false;
 });
}

function extraFunQuoteAttribution(parent,entry){
 if(!entry?.author)return;
 const author=extraFunNode('cite','extra-fun-quote-author',entry.author);author.translate=false;parent.append(author);
}
// Quotes are curated Romanian content (not UI labels), so the label engine never
// sees them. In another app language: the public-domain original when it is in
// that language, otherwise one cached AI translation per language (batched).
function extraFunQuoteLang(){return String((typeof state!=='undefined'&&state.language)||'ro')}
function extraFunQuoteOriginal(entry,lang){
 const raw=String(entry?.source?.original||'').trim();
 if(!raw||entry.source.language!==lang)return '';
 const first=raw.charAt(0).toLocaleUpperCase(lang)+raw.slice(1);
 return /[.!?…;:]$/.test(first)?first:first+'.';
}
function extraFunQuoteSync(entry,field){
 const lang=extraFunQuoteLang(),ro=String(entry?.[field]||'');
 if(!ro||lang==='ro')return ro;
 if(field==='text'){const original=extraFunQuoteOriginal(entry,lang);if(original)return original}
 return (typeof eduGetCachedString==='function'&&eduGetCachedString(ro,lang))||'';
}
const EXTRA_FUN_QUOTE_JOBS=new Map();
function extraFunQuoteTranslate(entry){
 const lang=extraFunQuoteLang();
 if(!entry||lang==='ro'||typeof eduTranslateMaterial!=='function'||typeof FUN_QUOTES==='undefined')return Promise.resolve(null);
 const index=FUN_QUOTES.indexOf(entry);if(index<0)return Promise.resolve(null);
 const chunk=Math.floor(index/12),key=lang+'|'+chunk;
 if(!EXTRA_FUN_QUOTE_JOBS.has(key)){
  const items=FUN_QUOTES.slice(chunk*12,chunk*12+12),payload={};
  items.forEach((q,n)=>{payload['t'+n]=q.text;if(q.meaning)payload['m'+n]=q.meaning});
  const job=Promise.resolve().then(()=>eduTranslateMaterial(payload,'fun-quotes-'+chunk,'ro',{targetLanguage:lang})).then(result=>{
   if(!result||typeof result!=='object'){EXTRA_FUN_QUOTE_JOBS.delete(key);return null}
   const pairs=[];
   items.forEach((q,n)=>{
    if(typeof result['t'+n]==='string'&&result['t'+n].trim())pairs.push([q.text,result['t'+n].trim()]);
    if(q.meaning&&typeof result['m'+n]==='string'&&result['m'+n].trim())pairs.push([q.meaning,result['m'+n].trim()]);
   });
   if(pairs.length&&typeof eduSetCachedStrings==='function')eduSetCachedStrings(pairs,lang);
   return new Map(pairs);
  }).catch(()=>{EXTRA_FUN_QUOTE_JOBS.delete(key);return null});
  EXTRA_FUN_QUOTE_JOBS.set(key,job);
 }
 return EXTRA_FUN_QUOTE_JOBS.get(key);
}
function extraFunQuoteNode(tag,cls,entry,field='text'){
 const lang=extraFunQuoteLang(),ro=String(entry?.[field]||''),ready=extraFunQuoteSync(entry,field);
 const node=extraFunNode(tag,cls,ready||ro);
 node.classList.add('extra-fun-quote-text');node.dataset.quoteField=field;
 if(lang!=='ro'&&ro&&!ready){
  node.setAttribute('aria-busy','true');
  extraFunQuoteTranslate(entry).then(map=>{
   node.removeAttribute('aria-busy');
   const value=map?.get(ro);
   if(value&&node.isConnected&&extraFunQuoteLang()===lang)node.textContent=value;
  });
 }
 return node;
}
function extraFunMaximMeaning(text,dateKey){
 const entry=funQuoteEntry(text);if(!entry)return;
 const lang=extraFunQuoteLang();
 const pop=extraFunPopup(extraFunText('Maxime și aforisme','Maxims and aphorisms'));
 pop.content.append(extraFunQuoteNode('blockquote','extra-fun-quote',entry));extraFunQuoteAttribution(pop.content,entry);
 if(entry.meaning){const meaning=extraFunNode('section','extra-fun-reading-block');meaning.append(extraFunNode('h3','',extraFunText('Ce înseamnă?','What does it mean?')),extraFunQuoteNode('p','',entry,'meaning'));pop.content.append(meaning)}
 extraFunPopupLine(pop.content,extraFunText('Întrebare pentru tine','A question for you'),extraFunText('În ce situație ți se pare potrivit acest gând? Există și o împrejurare în care nu se aplică?','In what situation does this thought feel right to you? Is there also a case where it does not apply?'));
 extraFunPopupLine(pop.content,extraFunText('Colecție','Collection'),extraFunText('Maxime · aforisme · cugetări · vorbe de duh · proverbe','Maxims · aphorisms · reflections · witty sayings · proverbs'));
 const source=extraFunNode('details','extra-fun-quote-source');source.append(extraFunNode('summary','',extraFunText('Sursă și context','Source and context')));
 source.append(extraFunNode('p','',entry.source.work+' · '+entry.source.locator));
 if(lang==='ro'){if(entry.translation==='own-ro-from-public-domain')source.append(extraFunNode('p','','Traducere proprie în română după textul din sursa indicată; nu o traducere românească publicată atribuită altcuiva.'))}
 else if(extraFunQuoteOriginal(entry,lang))source.append(extraFunNode('p','',extraFunText('Textul afișat este cel din sursa indicată.','The text shown is quoted from the indicated source.')));
 else source.append(extraFunNode('p','',extraFunText('Traducere automată după versiunea românească a colecției; verifică textul-sursă.','Automatic translation of the collection’s Romanian version; check the source text.')));
 source.append(extraFunNode('p','',extraFunText('Explicația este o notă editorială, nu face parte din citat.','The explanation is an editorial note, not part of the quote.')));
 if(entry.source.url){const link=extraFunNode('a','',extraFunText('Consultă textul-sursă','View the source text'));link.href=entry.source.url;link.target='_blank';link.rel='noopener noreferrer';source.append(link)}
 pop.content.append(source);
}
function extraFunMaxims(){
 const today=funLocalDateKey(new Date()),root=extraFunScreen('Maxima zilei','Thought of the day');
 root.classList.add('extra-fun-library-layout');
 const main=extraFunPanel(root,extraFunText('Maxima de astăzi · ','Today’s thought · ')+today);
 const quote=funDailyMaxim(today),show=extraFunButton(main,'📜 ',()=>extraFunMaximMeaning(quote,today));
 show.append(extraFunQuoteNode('span','',funDailyMaximEntry(today)));
 extraFunQuoteAttribution(main,funDailyMaximEntry(today));
 show.classList.add('extra-fun-quote-button');

 const archive=extraFunPanel(root,extraFunText('Zilele anterioare','Previous days'));
 archive.classList.add('extra-fun-library');
 for(let offset=1;offset<=35;offset++){
  const d=new Date();d.setHours(12,0,0,0);d.setDate(d.getDate()-offset);
  const key=funLocalDateKey(d),q=funDailyMaxim(key);
  const b=extraFunButton(archive,key+' · ',()=>extraFunMaximMeaning(q,key));
  b.append(extraFunQuoteNode('span','',funDailyMaximEntry(key)));
  extraFunQuoteAttribution(b,funDailyMaximEntry(key));
  b.classList.add('extra-fun-library-item');
 }
}

// Jokes are Romanian editorial texts: in every other UI language they are translated in
// cached batches (like the maxims), so the joke screen works for the whole of Europe.
const EXTRA_FUN_JOKE_JOBS=new Map();
function extraFunJokeDisplay(raw){return String(raw||'').replace(/ — /g,'\n— ')}
function extraFunJokeSync(text){
 const lang=extraFunQuoteLang();if(!text||lang==='ro')return text;
 return (typeof eduGetCachedString==='function'&&eduGetCachedString(text,lang))||text;
}
function extraFunJokeTranslate(text){
 const lang=extraFunQuoteLang();
 if(!text||lang==='ro'||typeof eduTranslateMaterial!=='function'||typeof FUN_JOKES==='undefined')return Promise.resolve(null);
 const all=FUN_JOKES.map(extraFunJokeDisplay),index=all.indexOf(text);if(index<0)return Promise.resolve(null);
 const chunk=Math.floor(index/10),key=lang+'|'+chunk;
 if(!EXTRA_FUN_JOKE_JOBS.has(key)){
  const items=all.slice(chunk*10,chunk*10+10),payload={};
  items.forEach((t,n)=>payload['j'+n]=t);
  const job=Promise.resolve().then(()=>eduTranslateMaterial(payload,'fun-jokes-'+chunk,'ro',{targetLanguage:lang})).then(result=>{
   if(!result||typeof result!=='object'){EXTRA_FUN_JOKE_JOBS.delete(key);return null}
   const pairs=[];
   items.forEach((t,n)=>{const v=result['j'+n];if(typeof v==='string'&&v.trim())pairs.push([t,v.trim()])});
   if(pairs.length&&typeof eduSetCachedStrings==='function')eduSetCachedStrings(pairs,lang);
   return new Map(pairs);
  }).catch(()=>{EXTRA_FUN_JOKE_JOBS.delete(key);return null});
  EXTRA_FUN_JOKE_JOBS.set(key,job);
 }
 return EXTRA_FUN_JOKE_JOBS.get(key);
}
// Shows a joke in the UI language; render(value) receives the best text available now
// and again when the translation arrives (only if the node still shows this joke).
function extraFunJokeShow(node,text,render){
 const lang=extraFunQuoteLang(),ready=extraFunJokeSync(text);
 node.dataset.jokeSource=text;render(ready);
 if(lang==='ro'||ready!==text)return;
 node.setAttribute('aria-busy','true');
 extraFunJokeTranslate(text).then(map=>{
  if(node.dataset.jokeSource!==text)return;
  node.removeAttribute('aria-busy');
  const value=map?.get(text);
  if(value&&node.isConnected&&extraFunQuoteLang()===lang)render(value);
 });
}
function extraFunJokes(){
 const today=funLocalDateKey(new Date()),root=extraFunScreen('Bancul zilei','Joke of the day');
 root.classList.add('extra-fun-jokes-layout');
 const panel=extraFunPanel(root,extraFunText('Bancul zilei · ','Today’s joke · ')+today);
 let index=0;
 const line=extraFunNode('blockquote','extra-fun-quote','');
 const showJoke=(node,text)=>extraFunJokeShow(node,text,value=>{node.textContent=value});
 let current=funDailyJoke(today);showJoke(line,current);
 panel.append(line);
 panel.classList.add('extra-fun-joke-main');
 const actions=extraFunNode('div','extra-fun-buttons');
 panel.append(actions);
 const itemAt=(offset)=>{
  const d=new Date();d.setHours(12,0,0,0);d.setDate(d.getDate()+offset);
  return {date:funLocalDateKey(d),text:funDailyJoke(funLocalDateKey(d))};
 };
 extraFunButton(actions,extraFunText('Alt banc','Another joke'),()=>{
  const item=itemAt(++index);current=item.text;showJoke(line,current);
 });
 extraFunButton(actions,extraFunText('Colecția de bancuri','Joke collection'),()=>{
  const pop=extraFunPopup(extraFunText('Colecția de bancuri','Joke collection'));
  const selected=extraFunNode('blockquote','extra-fun-quote','');showJoke(selected,current);
  const list=extraFunNode('div','extra-fun-jokes-archive');
  pop.content.classList.add('extra-fun-joke-reader');pop.content.parentElement.classList.add('extra-fun-joke-dialog');
  pop.content.append(selected,list);
  let shown=0;
  const appendBatch=()=>{
   for(let i=shown;i<Math.min(shown+12,FUN_JOKES.length);i++){
    const item=itemAt(-i);
    const b=extraFunButton(list,'',()=>{
     current=item.text;showJoke(selected,current);showJoke(line,current);
     for(const other of list.querySelectorAll('button'))other.setAttribute('aria-pressed',String(other===b));
    });
    extraFunJokeShow(b,item.text,value=>{if(!b.querySelector('*'))b.textContent=String(i+1)+' · '+value.slice(0,70)+(value.length>70?'…':'')});
    b.classList.add('extra-fun-library-item');
   }
   shown+=12;more.hidden=shown>=FUN_JOKES.length;
  };
  const more=extraFunButton(pop.content,extraFunText('Mai multe bancuri','More jokes'),appendBatch);
  more.classList.add('extra-fun-short-button');
  appendBatch();
 });
}
function extraFunSudoku(root){root.replaceChildren();const pane=extraFunPanel(root,'Sudoku · offline');extraFunHelp(pane,extraFunText('Cum se joacă Sudoku?','How to play Sudoku?'),['Scopul: completezi toate cele 81 de căsuțe astfel încât fiecare rând, fiecare coloană și fiecare pătrat de 3×3 (delimitat de liniile groase) să conțină cifrele de la 1 la 9, fiecare exact o singură dată.','Cifrele afișate de la început, pe fond mai închis, sunt indiciile: sunt fixe și nu pot fi schimbate. Căsuțele goale le completezi tu.','Cum scrii: atinge o căsuță goală, apoi apasă cifra pe tastatura de sub careu. ⌫ șterge cifra din căsuța selectată, iar ↶ anulează ultima mutare.','Nu trebuie să ghicești și nu faci calcule: cifrele sunt doar simboluri. Fiecare joc generat are o singură soluție, la care se ajunge numai prin logică.','Tehnica 1 – o singură variantă: pentru o căsuță, elimină cifrele care apar deja pe rândul ei, pe coloana ei și în pătratul ei de 3×3. Dacă rămâne o singură cifră posibilă, aceea este răspunsul.','Tehnica 2 – un singur loc: alege o cifră (de exemplu 5) și un pătrat, un rând sau o coloană unde lipsește. Dacă 5 poate intra într-o singură căsuță liberă de acolo, acolo trebuie scris.','Fiecare cifră nouă aduce informații pentru vecini, așa că reia căutarea după fiecare completare. Începe cu rândurile, coloanele și pătratele aproape pline, unde variantele sunt puține.','Verifică arată câte cifre sunt greșite și le colorează în roșu; Șterge completările golește doar cifrele scrise de tine; Joc nou generează alt careu. Ușor are mai multe indicii, Dificil mai puține.']);const controls=extraFunNode('div','extra-fun-buttons');pane.append(controls);const level=extraFunSelect(controls,extraFunText('Dificultate','Difficulty'),[['easy',extraFunText('Ușor','Easy')],['medium',extraFunText('Mediu','Medium')],['hard',extraFunText('Dificil','Hard')]]);const grid=extraFunNode('div','extra-fun-sudoku');pane.append(grid);const result=extraFunOutput(pane);let generated,serial=0,fields=[],selectedCell=null,history=[];function create(){generated=funSudokuGenerate(level.value,funLocalDateKey(new Date())+'-'+serial++);grid.replaceChildren();fields=[];selectedCell=null;history=[];for(let i=0;i<81;i++){const el=extraFunNode('input','extra-fun-cell');el.type='text';el.inputMode='none';el.readOnly=true;el.maxLength=1;el.dataset.given=String(!!generated.puzzle[i]);el.onclick=()=>{selectedCell=i;fields.forEach((x,j)=>x.classList.toggle('extra-fun-active-cell',j===i));};el.setAttribute('aria-label',extraFunText('Rândul ','Row ')+(Math.floor(i/9)+1)+', '+extraFunText('coloana ','column ')+(i%9+1));el.classList.toggle('extra-fun-box-right',i%9===2||i%9===5);el.classList.toggle('extra-fun-box-bottom',Math.floor(i/9)%3===2);if(generated.puzzle[i]){el.value=String(generated.puzzle[i]);el.readOnly=true;el.classList.add('given')}el.addEventListener('input',()=>{el.value=el.value.replace(/[^1-9]/g,'').slice(0,1);el.classList.remove('incorrect');result.replaceChildren()});fields.push(el);grid.append(el);}result.textContent=extraFunText('Completează cifrele 1–9. '+generated.clues+' indicii.','Fill in digits 1–9. '+generated.clues+' clues.');}const buttons=extraFunNode('div','extra-fun-buttons');pane.append(buttons);extraFunButton(buttons,extraFunText('Verifică','Check'),()=>{let blanks=0,wrong=0;fields.forEach((el,i)=>{if(!el.value)blanks++;else if(Number(el.value)!==generated.solution[i]){wrong++;el.classList.add('incorrect')}});result.textContent=wrong?extraFunText('Există ','There are ')+wrong+extraFunText(' cifre greșite.',' incorrect digits.'):blanks?extraFunText('Corect până acum. Mai lipsesc ','Correct so far. Still missing ')+blanks+extraFunText(' celule.',' cells.'):extraFunText('Felicitări! Sudoku este rezolvat.','Congratulations! Sudoku solved.');});extraFunButton(buttons,extraFunText('Joc nou','New puzzle'),create);extraFunButton(buttons,extraFunText('Șterge completările','Clear entries'),()=>{for(const el of fields)if(el.dataset.given!=='true'){el.value='';el.classList.remove('incorrect')}result.replaceChildren();});const keypad=extraFunNode('div','extra-fun-keypad');pane.insertBefore(keypad,result);function enter(value){if(selectedCell===null||fields[selectedCell].dataset.given==='true'){result.textContent='Atinge întâi o căsuță liberă.';return}const cell=fields[selectedCell];history.push([selectedCell,cell.value]);cell.value=value;cell.classList.remove('incorrect');result.textContent='';}for(let n=1;n<=9;n++)extraFunButton(keypad,String(n),()=>enter(String(n)));extraFunButton(keypad,'⌫',()=>enter(''));extraFunButton(keypad,'↶',()=>{const old=history.pop();if(old){fields[old[0]].value=old[1];fields[old[0]].classList.remove('incorrect')}});level.onchange=create;create();}
function extraFunHelp(panel,title,lines){
 return extraFunButton(panel,'? '+title,()=>{const pop=extraFunPopup(title);for(const line of lines)extraFunPopupLine(pop.content,'',line)});
}

function extraFunWordGame(root,mode){
 root.replaceChildren();
 const arrow=mode==='integrame',language=funCrosswordLanguage((typeof state!=='undefined'&&state.language)||'ro');
 const ro=language==='ro',text=(romanian,english)=>ro?romanian:english;
 const title=arrow?text('Integramă · stil revistă','Magazine arrowword'):'Rebus generat';
 const panel=extraFunPanel(root,title);
 if(arrow){
  panel.dataset.crosswordLanguage=language;panel.setAttribute('translate','no');panel.setAttribute('lang',language);
  if(!funCrosswordSupported(language)){
   const unavailable={de:'Integrame sind in dieser Sprache noch nicht verfügbar. Verfügbar: Rumänisch und Englisch.',fr:'Les mots fléchés ne sont pas encore disponibles dans cette langue. Langues disponibles : roumain et anglais.',es:'Los autodefinidos aún no están disponibles en este idioma. Disponibles: rumano e inglés.',it:'Le parole crociate con definizioni nello schema non sono ancora disponibili in questa lingua. Disponibili: rumeno e inglese.',hu:'Ezen a nyelven még nem érhető el skandináv keresztrejtvény. Elérhető: román és angol.'};
   panel.append(extraFunNode('p','extra-fun-crossword-unavailable',unavailable[language]||'Arrowwords are not available in this language yet. Available puzzle languages: Romanian and English.'));
   return;
  }
 }
 const puzzle=funGeneratePuzzle(mode,funPuzzleSeed(),'dificil',arrow?language:'ro');
 panel.classList.add('extra-fun-puzzle-panel');
 const info=extraFunNode('div','extra-fun-game-head');
 info.append(extraFunNode('span','',puzzle.entries.length+text(' definiții · ',' clues · ')+puzzle.width+'×'+puzzle.height+ (arrow?' · '+language.toUpperCase()+' · offline':'')));
 const help=extraFunButton(info,text('? Reguli','? Rules'),()=>{
  const pop=extraFunPopup(text('Cum se joacă '+(arrow?'integrama':'rebusul')+'?','How to solve an arrowword'));
  if(arrow){pop.curtain.setAttribute('translate','no');pop.curtain.dataset.crosswordDialog='true'}
  const rules=arrow?
   ['Integrama este un careu în care definițiile stau chiar în căsuțele colorate. Numărul definiției apare și în prima căsuță a răspunsului. Săgeata arată doar direcția: → spre dreapta, ↓ în jos. Nu trebuie interpretate săgeți frânte sau diagonale.',
   'Fiecare șir de două sau mai multe litere alăturate, atât orizontal cât și vertical, este un cuvânt real și are definiția lui. Numai o căsuță cu definiție sau marginea careului încheie un cuvânt; nu există bare care să ascundă șiruri fără sens. O căsuță colorată poate conține două definiții, fiecare cu săgeata sa; atinge definiția dorită.',
   'Atinge o definiție: se deschide o fereastră cu textul complet, numărul de litere și modelul cu literele deja cunoscute (· = literă încă necunoscută). Scrie cuvântul întreg și apasă Aplică în careu.',
   'Se scrie fără diacritice: Ă și Â devin A, Î devine I, Ș devine S, Ț devine T. Poți tasta și cu diacritice; aplicația le transformă automat.',
   'Definițiile sunt de cultură generală și pot fi indirecte: un sinonim, o descriere, o aluzie sau un exemplu. Când definiția se termină cu „de exemplu”, răspunsul este categoria (Bran, de exemplu → CASTEL); un simbol chimic (Fe, Ag) cere numele elementului.',
   'Cuvintele se intersectează: o literă comună aparține ambelor cuvinte. Atingerea unei căsuțe de intersecție comută între cele două cuvinte care trec prin ea.',
   'Lucrează pe treceri: citește întâi toate definițiile, completează ce știi sigur, apoi folosește literele obținute pentru definițiile grele. Dacă un cuvânt nu se potrivește cu literele încrucișate, unul dintre cele două este greșit.',
   'Nu există spații moarte între cuvinte: căsuțele conțin litere sau definiții. Colțul cu → ↓ este legenda direcțiilor, nu o literă de completat. Nu alegi un nivel sau un număr fix de cuvinte; dimensiunea și încrucișările determină numărul de definiții. Verifică colorează în roșu literele greșite, Șterge golește careul, Generează alt careu aduce altă structură.']:
   ['Rebusul are definițiile sub careu, împărțite în Orizontal și Vertical. Numărul mic din careu arată unde începe cuvântul, iar numărul din paranteză de la finalul definiției arată câte litere are.',
   'Căsuțele negre separă cuvintele. Orice șir de două sau mai multe litere, pe orizontală sau pe verticală, este un cuvânt cu definiție în listă.',
   'Atinge o căsuță sau o definiție, scrie cuvântul întreg și apasă Aplică în careu. Se scrie fără diacritice (Ș → S, Ț → T, Ă/Â → A, Î → I).',
   'Cuvintele se întretaie, deci literele comune trebuie să coincidă. Începe cu definițiile sigure și folosește literele obținute pentru cele grele.',
   'Verifică colorează în roșu literele greșite; Generează alt careu aduce altă structură.'];
  if(arrow){
   rules.push(ro?'Potrivește numărul de pe definiție cu numărul din prima literă. Două numere în aceeași căsuță înseamnă că acolo încep două cuvinte. Fereastra arată și rândul și coloana primei litere.':'');
   if(!ro)rules.splice(0,rules.length,
    'Clues are inside the coloured cells, including the middle of the grid. Each clue button opens its complete text and an editor for the whole answer.',
    'Every uninterrupted horizontal or vertical run of two or more letters is a real English answer with a clue. There are no masking bars or filler letters.',
    'Match the clue number to the same number in its first answer cell. The single arrow only shows the word direction: → across, ↓ down. Two numbers in a cell mean two words start there. The editor also gives the starting row and column.',
    'Crossing words share letters. Tap a shared letter again to switch between its two words. Known letters appear in the answer pattern; dots are blank letters.',
    'Enter A–Z without spaces or punctuation, then press Apply to grid. Clues can use synonyms, descriptions, inflected words or explicitly labelled informal terms.',
    'Check marks wrong letters red. Clear removes your entries. New grid generates another English puzzle locally, without AI or network access. The single corner legend is not a blank answer cell.');
  }
  for(const line of rules.filter(Boolean))extraFunPopupLine(pop.content,'',line);
 });
 help.classList.add('extra-fun-short-button');panel.append(info);
 const grid=extraFunNode('div','extra-fun-generated-grid');
 grid.classList.add(arrow?'extra-fun-arrow-layout':'extra-fun-barred-layout');
 grid.style.gridTemplateColumns='repeat('+puzzle.width+',minmax(0,1fr))';
 grid.style.setProperty('--fun-cols',puzzle.width);
 grid.setAttribute('role','group');grid.setAttribute('aria-label',title);
 panel.append(grid);
 const inputs=new Map(),clueEntries=new Map();
 for(const e of puzzle.entries){const k=e.hintRow+','+e.hintCol;if(!clueEntries.has(k))clueEntries.set(k,[]);clueEntries.get(k).push(e);}
 let activeEntry=null;
 const entryCells=e=>Array.from({length:e.word.length},(_,i)=>inputs.get((e.row+(e.dir==='down'?i:0))+','+(e.col+(e.dir==='across'?i:0))));
 function selectEntry(entry){
  activeEntry=entry;
  for(const x of inputs.values())x.wrap.classList.remove('extra-fun-selected-word');
  const cells=entryCells(entry);for(const x of cells)x?.wrap.classList.add('extra-fun-selected-word');
  const pop=extraFunPopup((arrow?String(entry.entryId)+'. ':'')+(entry.dir==='across'?text('→ Orizontal','→ Across'):text('↓ Vertical','↓ Down'))+' · '+entry.word.length+text(' litere',' letters'));
  if(arrow){pop.curtain.setAttribute('translate','no');pop.curtain.dataset.crosswordDialog='true'}
  pop.content.classList.add('extra-fun-word-editor');
  extraFunPopupLine(pop.content,text('Definiție','Clue'),entry.clue);
  pop.content.append(extraFunNode('p','extra-fun-note',text('Prima literă: rândul ','First letter: row ')+(entry.row+1)+text(', coloana ', ', column ')+(entry.col+1)));
  const form=extraFunNode('form','extra-fun-word-form');pop.content.append(form);
  const letters=cells.map(x=>x?.el.value||'·').join('');
  form.append(extraFunNode('p','extra-fun-word-pattern',letters));
  const input=extraFunControl(form,text('Răspuns întreg','Whole answer'),'text',cells.every(x=>x?.el.value)?letters:'');
  input.classList.add('extra-fun-word-answer');input.autocapitalize='characters';input.maxLength=entry.word.length;input.spellcheck=false;
  const feedback=extraFunOutput(form);input.oninput=()=>feedback.textContent='';
  const apply=extraFunButton(form,text('Aplică în careu','Apply to grid'),()=>{});apply.type='submit';
  form.onsubmit=event=>{
   event.preventDefault();
   const value=input.value.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toUpperCase().replace(/[^A-Z]/g,'');
   if(value.length!==entry.word.length){feedback.textContent=text('Scrie exact ','Enter exactly ')+entry.word.length+text(' litere.',' letters.');return}
   cells.forEach((x,i)=>{x.el.value=value[i];x.wrap.classList.remove('incorrect')});pop.close();
  };
  input.focus();
 }
 const ordinal=new Map();
 for(const e of puzzle.entries){const key=e.row+','+e.col;if(!ordinal.has(key))ordinal.set(key,[]);ordinal.get(key).push(arrow?String(e.entryId)+(e.dir==='across'?'→':'↓'):String(e.number))}
 for(let r=0;r<puzzle.height;r++)for(let c=0;c<puzzle.width;c++){
  const cell=puzzle.grid[r*puzzle.width+c],key=r+','+c,wrap=extraFunNode('div','extra-fun-cross-cell');
  if(cell.legend){wrap.classList.add('extra-fun-crossword-legend');wrap.textContent='→ ↓';wrap.setAttribute('aria-label',text('Direcțiile definițiilor: orizontal și vertical','Clue directions: across and down'));grid.append(wrap);continue;}
  if(cell.hint){
   wrap.classList.add('extra-fun-clue-cell');
   const hints=cell.hints||[cell.hint];
   if(hints.length>1)wrap.classList.add('extra-fun-dual-clue');
   for(const hint of hints){
    const entry=clueEntries.get(key)?.find(e=>e.entryId===hint.entryId)||clueEntries.get(key)?.find(e=>e.dir===hint.dir&&e.clue===hint.clue);
    const arrowMark=String(entry?.entryId||entry?.number||'')+(hint.dir==='across'?'→':'↓');
    const label=arrowMark+' '+hint.clue;
    const b=extraFunNode('button','extra-fun-in-grid-clue');
    b.append(extraFunNode('span','extra-fun-clue-arrow',arrowMark),extraFunNode('span','extra-fun-clue-preview',hint.clue));
    b.type='button';b.setAttribute('aria-label',label);b.dataset.entryId=String(entry?.entryId||entry?.number||'');b.dataset.direction=hint.dir;
    b.title=hint.clue;
    b.onclick=()=>{if(entry)selectEntry(entry)};wrap.append(b);
   }
   grid.append(wrap);continue;
  }
  if(!cell.letter){wrap.classList.add(cell.bar?'extra-fun-bar-cell':cell.header?'extra-fun-empty-header':'extra-fun-block');grid.append(wrap);continue}
  if(ordinal.has(key))wrap.append(extraFunNode('span','extra-fun-index',ordinal.get(key).join(' ')));
  const input=extraFunNode('input','extra-fun-cell');
  input.type='text';input.readOnly=true;input.tabIndex=-1;
  input.onclick=()=>{const candidates=puzzle.entries.filter(e=>Array.from({length:e.word.length},(_,i)=>(e.row+(e.dir==='down'?i:0))+','+(e.col+(e.dir==='across'?i:0))).includes(key));if(candidates.length)selectEntry(candidates.find(e=>e!==activeEntry)||candidates[0])};
  input.maxLength=1;input.autocapitalize='characters';input.autocomplete='off';input.inputMode='text';
  input.setAttribute('aria-label',text('Rând ','Row ')+(r+1)+text(' coloana ',' column ')+(c+1));
  input.addEventListener('input',()=>{
   input.value=input.value.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toUpperCase().replace(/[^A-Z]/g,'').slice(0,1);
   wrap.classList.remove('incorrect');
  });
  wrap.append(input);grid.append(wrap);inputs.set(key,{el:input,wrap,answer:cell.letter});
 }
 if(!arrow){
  const clueBox=extraFunNode('div','extra-fun-clues');panel.append(clueBox);
  for(const dir of ['across','down']){
   clueBox.append(extraFunNode('h4','',dir==='across'?'→ Orizontal':'↓ Vertical'));
   for(const entry of puzzle.entries.filter(x=>x.dir===dir).sort((a,b)=>a.number-b.number)){
    const button=extraFunNode('button','extra-fun-clue',entry.number+'. '+entry.clue+' ('+entry.word.length+')');
    button.type='button';button.onclick=()=>inputs.get(entry.row+','+entry.col)?.el.focus();clueBox.append(button);
   }
  }
 }else{
  panel.append(extraFunNode('p','extra-fun-note',text('Același număr pe definiție și pe prima literă. → orizontal, ↓ vertical. Atinge definiția pentru textul complet și răspuns.','Match the clue number to its first answer cell. → across, ↓ down. Tap a clue to read it in full and enter an answer.')));
 }
 const status=extraFunOutput(panel),buttons=extraFunNode('div','extra-fun-buttons');panel.append(buttons);
 const check=extraFunButton(buttons,text('Verifică','Check'),()=>{
  let bad=0,empty=0;
  for(const item of inputs.values()){
   item.wrap.classList.remove('incorrect');
   if(!item.el.value)empty++;
   else if(item.el.value!==item.answer){bad++;item.wrap.classList.add('incorrect')}
  }
  status.textContent=bad?text('De corectat: ','Incorrect: ')+bad+text(' litere.',' letters.'):empty?text('Corect până acum. Mai lipsesc ','Correct so far. Missing ')+empty+text(' litere.',' letters.'):text('Felicitări, ai rezolvat careul!','Congratulations, puzzle solved!');
 });
 const clear=extraFunButton(buttons,text('Șterge','Clear'),()=>{
  for(const item of inputs.values()){item.el.value='';item.wrap.classList.remove('incorrect')}
  status.textContent='';
 });
 const fresh=extraFunButton(buttons,text('Generează alt careu','New grid'),()=>extraFunWordGame(root,mode));
 for(const b of [check,clear,fresh])b.classList.add('extra-fun-short-button');
}
window.pocketFunApplyLanguage=function(){
 for(const panel of document.querySelectorAll('[data-crossword-language]'))if(panel.dataset.crosswordLanguage!==funCrosswordLanguage(state.language)){
  for(const dialog of document.querySelectorAll('[data-crossword-dialog]'))dialog.pocketDismiss?.();
  if(panel.parentElement)extraFunWordGame(panel.parentElement,'integrame');
 }
};
function extraFunIntegrame(root){return extraFunWordGame(root,'integrame')}
function extraFunGames(){
 const root=extraFunScreen('Jocuri de cuvinte și Sudoku','Word games and Sudoku');
 root.classList.add('extra-fun-game-layout');
 const menu=extraFunPanel(root,extraFunText('Alege jocul','Choose a game'));
 menu.append(extraFunNode('p','extra-fun-note','Fiecare joc se deschide separat. Închide fereastra pentru a schimba jocul.'));
 const launch=(name,render)=>{
  const pop=extraFunPopup(name);pop.curtain.classList.add('extra-fun-game-overlay');
  $('view-module').append(pop.curtain);pop.windowBox.classList.add('extra-fun-game-dialog');
  const content=extraFunNode('div','extra-fun-game-content');pop.content.append(content);render(content);
 };
 /* 2026-12-02: the two games are cards (casete) that fill the frame down to the dock,
    like the other card screens. The button keeps the game name as its accessible name. */
 menu.classList.add('extra-fun-game-menu');
 const cards=extraFunNode('div','extra-fun-game-cards');menu.append(cards);
 const ART={sudoku:'<svg viewBox="0 0 48 48" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><rect x="6" y="6" width="36" height="36" rx="4"/><path d="M18 6v36M30 6v36M6 18h36M6 30h36"/><path d="M10.5 13.5l2-2v6M34 23h4l-4 4.5h4" stroke-width="2"/></svg>',
  integrame:'<svg viewBox="0 0 48 48" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"><path d="M6 6h12v12H6zM18 6h12v12H18zM18 18h12v12H18zM18 30h12v12H18zM30 18h12v12H30z"/><path d="M9.5 9.5l5 5M14.5 9.5l-5 5" stroke-width="2"/><path d="M22 14.5l2.4-6 2.4 6M23 12.3h2.8" stroke-width="1.8"/></svg>'};
 const card=(key,name,ro,en,render)=>{
  const btn=extraFunNode('button','extra-fun-game-card');btn.type='button';btn.setAttribute('aria-label',name);
  const art=extraFunNode('span','extra-fun-game-art');art.innerHTML=ART[key];
  btn.append(art,extraFunNode('strong','',name),extraFunNode('small','',extraFunText(ro,en)));
  btn.onclick=()=>launch(name,render);cards.append(btn);return btn;
 };
 card('sudoku','Sudoku','Cifre de la 1 la 9, fără repetări','Digits 1 to 9, no repeats',extraFunSudoku);
 card('integrame','Integrame','Cuvinte încrucișate cu definiții în careu','Arrow-word grid with clues',extraFunIntegrame);
}
function extraFunOpen(key){if(key==='fun-astro')return extraFunAstrology();if(key==='fun-maxim')return extraFunMaxims();if(key==='fun-jokes')return extraFunJokes();if(key==='fun-puzzles')return extraFunGames();return extraToolsV2OpenGroup('fun');}function extraFunRefreshDailyQuote(){const notice=document.getElementById('fun-daily-maxim'),copy=notice?.firstElementChild;if(!notice||!copy)return;copy.querySelectorAll('.extra-fun-quote-text,.extra-fun-quote-author').forEach(node=>node.remove());const entry=funDailyMaximEntry(funLocalDateKey(new Date()));copy.append(extraFunQuoteNode('span','',entry));extraFunQuoteAttribution(copy,entry)}function extraFunDailyGreeting(){let storage;try{storage=window.localStorage}catch{return}if(!storage||!document.body)return;if(document.body.classList.contains('pocket-navigation-fullscreen')||document.querySelector('.route-unified-preview,#moduleQuickLayer.open,dialog[open]'))return;const today=funLocalDateKey(new Date()),key='pocketai.fun.maxim.shown.'+today;if(storage.getItem(key)==='1'||document.getElementById('fun-daily-maxim'))return;const notice=extraFunNode('div','extra-fun-daily-banner');notice.id='fun-daily-maxim';notice.setAttribute('role','status');const copy=extraFunNode('div','',extraFunText('Maxima zilei','Thought of the day')+': ');copy.append(extraFunQuoteNode('span','',funDailyMaximEntry(today)));extraFunQuoteAttribution(copy,funDailyMaximEntry(today));const close=extraFunNode('button','',extraFunText('Închide','Close'));close.type='button';close.setAttribute('aria-label',extraFunText('Închide maxima zilei','Dismiss daily quote'));close.onclick=()=>notice.remove();notice.append(copy,close);document.body.append(notice);storage.setItem(key,'1')}window.pocketFunRefreshDailyQuote=extraFunRefreshDailyQuote;setTimeout(extraFunDailyGreeting,1250);`;
export const EXTRA_FUN_UI_STYLE=String.raw`#view-module.extra-tools-v2 .extra-fun-workspace{display:flex!important;flex-direction:column!important;gap:12px!important;width:min(100%,720px)!important;margin:auto!important;padding:8px!important;box-sizing:border-box!important}#view-module.extra-tools-v2 .extra-fun-panel{display:flex!important;flex-direction:column!important;gap:10px!important;padding:15px!important;min-width:0!important;border:1px solid #5b99ab!important;border-radius:18px!important;background:#102d40!important;color:#f2f9fd!important}.extra-fun-panel h3{font-size:18px;margin:0}.extra-fun-panel p{line-height:1.45;margin:2px 0}.extra-fun-note{font-size:12px;color:#c4d7df}.extra-fun-label{display:flex;flex-direction:column;gap:5px;font-size:13px;color:#cee2e9}.extra-fun-input{display:block;width:100%;min-width:0;box-sizing:border-box;border-radius:12px;padding:12px;font-size:16px;background:#0a2133;color:#fff;border:1px solid #71c3d1}.extra-fun-coordinates{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.extra-fun-buttons{display:flex;flex-wrap:wrap;gap:9px}.extra-fun-action{flex:1 1 145px;padding:11px;min-height:44px;background:#78304b;color:#fff;border:1px solid #d398b0;border-radius:12px;font-size:14px;font-weight:650;white-space:normal}.extra-fun-output{padding:13px;border:1px solid #568ca0;border-radius:12px;background:#0a2434;color:#f3faff;line-height:1.5}.extra-fun-output:empty{display:none}.extra-fun-quote{margin:4px 0;padding:17px;font-size:19px;font-weight:600;line-height:1.5;border-left:3px solid #75d1de;background:#092735;border-radius:10px}.extra-fun-archive{padding:9px;border-bottom:1px solid #326073}.extra-fun-joke-item{flex:1 1 100%;text-align:left;font-size:13px}.extra-fun-wheel{display:block;width:min(100%,320px);height:auto;margin:12px auto}.extra-fun-sudoku,.extra-fun-crossword{display:grid;gap:0;overflow:hidden;margin:4px auto;border:3px solid #78cad6}.extra-fun-sudoku{grid-template-columns:repeat(9,minmax(0,1fr));width:min(100%,420px);aspect-ratio:1}.extra-fun-crossword{grid-template-columns:repeat(6,minmax(0,1fr));width:min(100%,390px)}#view-module.extra-tools-v2 .extra-fun-cell{box-sizing:border-box!important;display:block!important;width:100%!important;min-width:0!important;height:100%!important;min-height:0!important;padding:0!important;margin:0!important;border:1px solid #387286!important;border-radius:0!important;background:#173447!important;color:#fff!important;text-align:center!important;font-size:clamp(13px,4vw,22px)!important}.extra-fun-crossword .extra-fun-cell{aspect-ratio:1}.extra-fun-cell.given{background:#285267!important}.extra-fun-cell.incorrect{background:#5e2230!important;color:#ff8a8a!important;font-weight:700!important}.extra-fun-cell.void{background:#081b2a!important}.extra-fun-cell.extra-fun-box-right{border-right:2px solid #a5e4e7!important}.extra-fun-cell.extra-fun-box-bottom{border-bottom:2px solid #a5e4e7!important}.extra-fun-clues{font-size:13px}.extra-fun-daily-banner{position:fixed;z-index:100004;top:calc(8px + env(safe-area-inset-top,0px));left:12px;right:12px;max-width:680px;margin:auto;background:#102d40;color:#fff;border:1px solid #79c7d7;border-radius:16px;box-shadow:0 10px 35px #0009;padding:14px;display:flex;align-items:center;justify-content:space-between;gap:12px;font:500 14px/1.45 system-ui,sans-serif}body.pocket-navigation-fullscreen .extra-fun-daily-banner,body:has(.route-unified-preview) .extra-fun-daily-banner,body:has(#moduleQuickLayer.open) .extra-fun-daily-banner{display:none!important}.extra-fun-daily-banner button{background:#163d4f;color:#fff;border:1px solid #a2d6e0;border-radius:10px;padding:9px 12px;min-height:42px}@media(max-width:400px){.extra-fun-coordinates{grid-template-columns:1fr}}#view-module.extra-tools-v2 #moduleContent{min-height:0!important;overflow:hidden!important}#view-module.extra-tools-v2 .extra-fun-viewport{flex:1 1 auto!important;min-height:0!important;max-height:100%!important;overflow:hidden!important;padding:6px 8px!important}#view-module.extra-tools-v2 .extra-fun-workspace{display:flex!important;flex-direction:column!important;align-items:stretch!important;gap:10px!important;height:100%!important;min-height:0!important;max-height:100%!important;overflow-y:auto!important;overflow-x:hidden!important;overscroll-behavior:contain!important;margin:0 auto!important;padding:5px 6px 16px!important}#view-module.extra-tools-v2 .extra-fun-library-layout{overflow:hidden!important}#view-module.extra-tools-v2 .extra-fun-library-layout>.extra-fun-panel:first-child{flex:0 0 auto!important}#view-module.extra-tools-v2 .extra-fun-library-layout>.extra-fun-library{flex:1 1 auto!important;min-height:0!important;max-height:100%!important;overflow-y:auto!important;overflow-x:hidden!important;overscroll-behavior:contain!important}#view-module.extra-tools-v2 .extra-fun-game-layout{overflow-y:auto!important}#view-module.extra-tools-v2 .extra-fun-game-content{flex:0 0 auto!important;min-width:0!important}#view-module.extra-tools-v2 .extra-fun-help{padding:9px 11px;border:1px solid #41788d;border-radius:10px;background:#0b2636;color:#cfeaf2;font-size:13px;line-height:1.5}#view-module.extra-tools-v2 .extra-fun-help summary,#view-module.extra-tools-v2 .extra-fun-advanced summary{cursor:pointer;font-weight:650;color:#a7e5ed}#view-module.extra-tools-v2 .extra-fun-advanced{padding:14px;border:1px solid #639eb0;border-radius:16px;background:#123346;display:flex;flex-direction:column;gap:10px}#view-module.extra-tools-v2 .extra-fun-advanced:not([open]){display:block}#view-module.extra-tools-v2 .extra-fun-advanced[open]>*{margin-bottom:10px}.extra-fun-modal{position:fixed;inset:0;z-index:1000200;background:#020c16d9;display:flex;align-items:center;justify-content:center;padding:12px;box-sizing:border-box}.extra-fun-dialog{display:flex;flex-direction:column;min-height:0;max-height:calc(100dvh - 24px);width:min(100%,640px);overflow:hidden;border:2px solid #65b8c9;border-radius:20px;background:linear-gradient(165deg,#13384d,#092435);color:#f5fcff;box-shadow:0 16px 45px #000b}.extra-fun-dialog-head{display:flex;align-items:center;gap:10px;justify-content:space-between;padding:14px;border-bottom:1px solid #3d788e;flex:0 0 auto}.extra-fun-dialog-head h2{font-size:clamp(17px,4.6vw,22px);line-height:1.25;margin:0}.extra-fun-close{flex:0 0 46px;min-height:46px;border:1px solid #d49db1;border-radius:13px;background:#762b49;color:#fff;font-size:22px}.extra-fun-dialog-content{flex:1 1 auto;min-height:0;overflow-y:auto;overscroll-behavior:contain;padding:14px 17px 26px;line-height:1.55}.extra-fun-reading-block{border-bottom:1px solid #335e70;padding:10px 0}.extra-fun-reading-block h3{font-size:15px;color:#9be2ec;margin:0 0 7px}.extra-fun-reading-block p{font-size:15px;color:#f4f9fa;margin:0}.extra-fun-reading-block:last-child{border-bottom:none}#view-module.extra-tools-v2 .extra-fun-crossword,#view-module.extra-tools-v2 .extra-fun-arrow-grid{display:grid!important;gap:1px!important;width:min(100%,425px)!important;height:auto!important;margin:6px auto 12px!important;border:2px solid #8fc7d1!important;background:#396879!important}.extra-fun-cross-cell{position:relative;min-width:0;aspect-ratio:1;background:#f5fafc}.extra-fun-block{background:#092130}#view-module.extra-tools-v2 .extra-fun-cross-cell .extra-fun-cell{position:absolute!important;inset:0!important;width:100%!important;height:100%!important;color:#103347!important;background:#f5fafc!important;font-weight:700!important;font-size:clamp(13px,3.5vw,19px)!important;text-align:center!important;padding:4px 0 0!important;border:0!important}.extra-fun-cross-cell.incorrect .extra-fun-cell{background:#ffa8a8!important}.extra-fun-index{position:absolute;z-index:2;top:1px;left:2px;font-size:clamp(7px,1.7vw,9px);line-height:1;color:#2a5d70;pointer-events:none}.extra-fun-axis{display:flex;align-items:center;justify-content:center;font-size:clamp(9px,2vw,12px);font-weight:700;min-height:21px;color:#d9eef3}.extra-fun-clues{display:flex;flex-direction:column;gap:5px}.extra-fun-clues h4{color:#b0e5eb;margin:8px 0 2px}.extra-fun-clue{min-height:38px;text-align:left;padding:8px 10px;border-radius:9px;border:1px solid #4b8398;background:#18384c;color:#fff;font-size:13px}.extra-fun-arrow-hint{display:flex;justify-content:center;align-items:center;min-width:0;overflow:hidden;padding:2px 3px;background:#22516b;color:#fff;font-size:clamp(8px,2vw,11px);line-height:1.1;text-align:center}#view-module.extra-tools-v2 .extra-fun-workspace .extra-fun-action,#view-module.extra-tools-v2 .extra-fun-workspace .extra-fun-clue,#view-module.extra-tools-v2 .extra-fun-workspace .extra-fun-library-item,.extra-fun-modal .extra-fun-action,.extra-fun-modal .extra-fun-close,.extra-fun-daily-banner button{box-sizing:border-box!important;display:inline-flex!important;align-items:center!important;justify-content:center!important;flex:0 0 auto!important;align-self:flex-start!important;min-height:40px!important;max-height:none!important;width:auto!important;max-width:100%!important;margin:0!important;padding:9px 14px!important;background:linear-gradient(155deg,#15715e,#0d493e)!important;border:1px solid #4bd2b6!important;border-radius:12px!important;color:#f2fff9!important;font-size:13px!important;font-weight:650!important;box-shadow:0 2px 0 #062d28!important;white-space:normal!important;line-height:1.3!important;text-align:center!important;}#view-module.extra-tools-v2 .extra-fun-workspace .extra-fun-buttons{justify-content:flex-start!important;gap:8px!important}#view-module.extra-tools-v2 .extra-fun-workspace .extra-fun-short-button{flex:0 0 auto!important;min-width:88px!important}#view-module.extra-tools-v2 .extra-fun-workspace .extra-fun-quote-button{display:block!important;width:100%!important;text-align:left!important;min-height:68px!important;font-size:16px!important;line-height:1.5!important;padding:14px 16px!important;}#view-module.extra-tools-v2 .extra-fun-workspace .extra-fun-library-item{justify-content:flex-start!important;text-align:left!important;width:100%!important;min-height:48px!important;margin-bottom:7px!important;font-size:13px!important;line-height:1.4!important;}#view-module.extra-tools-v2 .extra-fun-workspace .extra-fun-library{overflow-y:auto!important;overscroll-behavior:contain!important}#view-module.extra-tools-v2 .extra-fun-game-head{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:6px;font-size:12px;color:#b8e4de}#view-module.extra-tools-v2 .extra-fun-puzzle-panel{padding:10px 8px!important}#view-module.extra-tools-v2 .extra-fun-generated-grid{display:grid!important;gap:1px!important;width:min(100%,420px)!important;max-width:420px!important;margin:6px auto 12px!important;padding:1px!important;box-sizing:border-box!important;background:#286457!important;border:2px solid #51bba6!important;border-radius:3px!important;}#view-module.extra-tools-v2 .extra-fun-generated-grid .extra-fun-cross-cell{aspect-ratio:1!important;min-width:0!important;overflow:hidden!important}#view-module.extra-tools-v2 .extra-fun-generated-grid .extra-fun-block{background:#0a2630!important}#view-module.extra-tools-v2 .extra-fun-generated-grid .extra-fun-clue-cell{background:#165947!important}#view-module.extra-tools-v2 .extra-fun-generated-grid .extra-fun-in-grid-clue{display:block!important;position:absolute!important;inset:0!important;overflow:hidden!important;width:100%!important;height:100%!important;min-height:0!important;padding:1px!important;margin:0!important;border:0!important;border-radius:0!important;background:#1b6954!important;color:#fff!important;font:650 clamp(6px,1.5vw,9px)/1.05 sans-serif!important;word-break:break-word!important;text-align:center!important;box-sizing:border-box!important;}#view-module.extra-tools-v2 .extra-fun-generated-grid .extra-fun-cross-cell .extra-fun-cell{font-size:clamp(12px,3.5vw,20px)!important;padding:4px 0 0!important;}#view-module.extra-tools-v2 .extra-fun-generated-grid .extra-fun-index{font-size:8px!important}
#view-module.extra-tools-v2 .extra-fun-generated-grid .extra-fun-cross-cell.incorrect .extra-fun-cell{background:#ffd6d6!important;color:#d61f3a!important;font-weight:800!important}
#view-module.extra-tools-v2 .extra-fun-arrow-layout{background:#dbe9ef!important;border-color:#8fb9c8!important}
#view-module.extra-tools-v2 .extra-fun-arrow-layout .extra-fun-cross-cell{background:#f4fafc!important}
#view-module.extra-tools-v2 .extra-fun-arrow-layout .extra-fun-cell{color:#103347!important;background:#f4fafc!important}
#view-module.extra-tools-v2 .extra-fun-arrow-layout .extra-fun-block{visibility:hidden!important}
#view-module.extra-tools-v2 .extra-fun-arrow-layout .extra-fun-clue-cell{background:#1c6e57!important}
#view-module.extra-tools-v2 .extra-fun-arrow-layout .extra-fun-in-grid-clue{background:#1c6e57!important;color:#eafff5!important}
.extra-fun-forecast-day{padding:13px 0;border-top:1px solid #4a8997}.extra-fun-forecast-day[hidden]{display:none!important}.extra-fun-day-detail{padding:3px 0 8px}.extra-fun-day-detail-pager{margin:0 0 10px;padding:0 0 9px;border-bottom:1px solid #3e7182}
.extra-fun-day-strip{display:flex;gap:6px;overflow-x:auto;padding:4px 0 8px;scrollbar-width:thin;-webkit-overflow-scrolling:touch}
.extra-fun-day-chip{flex:0 0 auto;min-height:40px;padding:6px 11px;border-radius:999px;border:1px solid #4a8997;background:transparent;color:#d9f5ef;font:inherit;font-size:14px;text-transform:capitalize;cursor:pointer}
.extra-fun-day-chip.today{border-color:#9ce8d6;font-weight:700}
.extra-fun-day-chip.active{background:#9ce8d6;color:#0d2b31;border-color:#9ce8d6}
.extra-fun-day-pager{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:2px 0 4px}
.extra-fun-day-nav{min-height:40px;padding:6px 10px;border-radius:10px;border:1px solid #4a8997;background:#173f47;color:#d9f5ef;font:inherit;font-size:14px;cursor:pointer}
.extra-fun-day-nav:disabled{opacity:.4;cursor:default}
.extra-fun-day-counter{font-size:13px;color:#b9dcd5;text-align:center}.extra-fun-forecast-day h3{margin:0 0 9px!important;color:#9ce8d6!important;font-size:17px!important;text-transform:capitalize}.extra-fun-forecast-day .extra-fun-reading-block{padding:6px 0!important;border-bottom:0!important}.extra-fun-modal .extra-fun-close{flex:0 0 45px!important;padding:5px!important;font-size:19px!important}#view-module.extra-tools-v2 .extra-fun-workspace select.extra-fun-input{background:#114c3e!important;border-color:#53c5aa!important;color:#f7fff9!important}#view-module.extra-tools-v2 .extra-fun-workspace select.extra-fun-input option{background:#114c3e;color:#fff}#view-module.extra-tools-v2 .extra-fun-workspace .extra-fun-action,#view-module.extra-tools-v2 .extra-fun-workspace .extra-fun-clue,#view-module.extra-tools-v2 .extra-fun-workspace .extra-fun-library-item,.extra-fun-modal .extra-fun-action,.extra-fun-modal .extra-fun-close,.extra-fun-daily-banner button{background:linear-gradient(130deg,#155b59 0%,#103a4b 100%)!important;border:1.5px solid #66bdc3!important;color:#f6fdff!important;box-shadow:0 3px 4px #03162477!important;}#view-module.extra-tools-v2 .extra-fun-workspace .extra-fun-input,#view-module.extra-tools-v2 .extra-fun-workspace select.extra-fun-input,#view-module.extra-tools-v2 .extra-fun-workspace input.extra-fun-input{width:100%!important;box-sizing:border-box!important;background:#112f43!important;color:#eef9fc!important;border:2px solid #6bbdd1!important;border-radius:13px!important;box-shadow:inset 0 1px 3px #07182580!important;}#view-module.extra-tools-v2 .extra-fun-workspace select.extra-fun-input option{background:#112f43!important;color:#f1fcff!important}#view-module.extra-tools-v2 .extra-fun-game-head{flex-wrap:wrap;align-items:flex-end!important;gap:10px!important}#view-module.extra-tools-v2 .extra-fun-game-head .extra-fun-label{display:flex!important;max-width:240px!important;flex:1 1 145px!important}#view-module.extra-tools-v2 .extra-fun-game-head .extra-fun-input{padding:8px 10px!important;font-size:13px!important}#view-module.extra-tools-v2 .extra-fun-generated-grid{gap:1px!important;background:#6fbfc2!important;border:2px solid #5eafb9!important;max-width:430px!important;}#view-module.extra-tools-v2 .extra-fun-barred-layout{grid-auto-flow:row!important}#view-module.extra-tools-v2 .extra-fun-generated-grid .extra-fun-bar-cell{background:#0a2630!important;border:1px solid #2b7071!important;}#view-module.extra-tools-v2 .extra-fun-generated-grid .extra-fun-empty-header{background:#19445a!important;border:1px solid #285d70!important;aspect-ratio:1!important;}#view-module.extra-tools-v2 .extra-fun-generated-grid .extra-fun-bar-bottom{border-bottom:3px solid #2b7980!important;}#view-module.extra-tools-v2 .extra-fun-generated-grid .extra-fun-clue-cell{background:#175e5e!important;border:1px solid #62b4b6!important;}#view-module.extra-tools-v2 .extra-fun-generated-grid .extra-fun-in-grid-clue{background:#176567!important;color:#faffff!important;font:650 clamp(6px,1.6vw,9px)/1.1 sans-serif!important;overflow:hidden!important;overflow-wrap:anywhere!important;}#view-module.extra-tools-v2 .extra-fun-generated-grid .extra-fun-cross-cell .extra-fun-cell{background:#f3fbfe!important;color:#173e52!important;font-weight:750!important;}#view-module.extra-tools-v2 .extra-fun-jokes-layout{overflow-y:auto!important;}.extra-fun-modal .extra-fun-jokes-archive{display:flex;flex-direction:column;gap:9px;margin:14px 0!important;}.extra-fun-modal .extra-fun-jokes-archive .extra-fun-library-item{display:block!important;width:100%!important;text-align:left!important;min-height:48px!important;}.extra-fun-modal .extra-fun-dialog-content{overscroll-behavior:contain!important}#view-module.extra-tools-v2 .extra-fun-generated-grid .extra-fun-bar-right{border-right:3px solid #2b7980!important}
/* Final mobile constraints: separate scroll frames, not page hunting. */
#view-module.extra-tools-v2 .extra-fun-jokes-layout{overflow:hidden!important;display:flex!important;flex-direction:column!important;min-height:0!important}
#view-module.extra-tools-v2 .extra-fun-joke-main{display:flex!important;flex-direction:column!important;min-height:0!important;flex:1!important;overflow:hidden!important}
#view-module.extra-tools-v2 .extra-fun-joke-main .extra-fun-quote{min-height:0!important;flex:1!important;overflow:auto!important;font-size:18px!important;line-height:1.6!important;white-space:pre-line!important}
.extra-fun-modal .extra-fun-joke-reader{display:flex!important;flex-direction:column!important;overflow:hidden!important;min-height:0!important}
.extra-fun-modal .extra-fun-joke-reader>.extra-fun-quote{flex:0 1 48%!important;min-height:90px!important;overflow:auto!important;margin:0!important;font-size:18px!important;line-height:1.6!important;white-space:pre-line!important}
.extra-fun-modal .extra-fun-joke-reader>.extra-fun-jokes-archive{flex:1!important;min-height:55px!important;overflow-y:auto!important;margin:8px 0!important;overscroll-behavior:contain!important}
.extra-fun-modal .extra-fun-joke-reader>button{flex-shrink:0!important}
.extra-fun-modal .extra-fun-word-answer{font-size:20px!important;letter-spacing:2px;text-transform:uppercase}
.extra-fun-modal .extra-fun-word-pattern{font:600 22px monospace;letter-spacing:3px;overflow-wrap:anywhere}
#view-module.extra-tools-v2 .extra-fun-selected-word{outline:2px solid #f4b959!important;outline-offset:-2px}
#view-module.extra-tools-v2 .extra-fun-keypad{display:grid!important;grid-template-columns:repeat(6,minmax(0,1fr))!important;gap:4px!important;margin:8px 0!important}
#view-module.extra-tools-v2 .extra-fun-keypad button{min-width:0!important;min-height:38px!important;padding:4px!important;font-size:18px!important}
#view-module.extra-tools-v2 .extra-fun-active-cell{outline:3px solid #efa92e!important;outline-offset:-3px}
.extra-fun-modal .extra-fun-word-editor{scroll-padding-bottom:12px!important}

.extra-fun-modal .extra-fun-joke-dialog{height:min(720px,100%)!important;max-height:100%!important}
.extra-fun-modal .extra-fun-dialog{max-height:100%!important}
#view-module.extra-tools-v2 .extra-fun-game-layout{overflow:hidden!important}
#view-module.extra-tools-v2 .extra-fun-game-layout>.extra-fun-panel{flex:0 0 auto!important;padding:9px!important;gap:5px!important}
#view-module.extra-tools-v2 .extra-fun-game-content{flex:1 1 0!important;min-height:0!important;overflow:auto!important;overscroll-behavior:contain!important}
#view-module.extra-tools-v2 .extra-fun-sudoku{width:min(100%,340px,max(225px,calc(100dvh - 390px)))!important}

.extra-fun-modal button[hidden]{display:none!important}

/* Dedicated games: grid, keypad and actions share one bounded window. */
#view-module.extra-tools-v2 .extra-fun-game-dialog{height:100%!important;max-width:510px!important}
#view-module.extra-tools-v2 .extra-fun-game-dialog>.extra-fun-dialog-content{padding:6px!important;overflow:auto!important}
#view-module.extra-tools-v2 .extra-fun-game-dialog .extra-fun-game-content{overflow:visible!important}
#view-module.extra-tools-v2 .extra-fun-game-dialog .extra-fun-panel{padding:6px!important;gap:5px!important;border:0!important}
#view-module.extra-tools-v2 .extra-fun-game-dialog .extra-fun-panel>h3{display:none!important}
#view-module.extra-tools-v2 .extra-fun-game-dialog .extra-fun-sudoku{width:min(100%,340px,max(216px,calc(100dvh - 330px)))!important;margin:0 auto!important}
#view-module.extra-tools-v2 .extra-fun-game-dialog .extra-fun-buttons{gap:5px!important;flex-wrap:wrap!important}
#view-module.extra-tools-v2 .extra-fun-game-dialog .extra-fun-action{min-height:32px!important;padding:5px 7px!important;font-size:12px!important}
#view-module.extra-tools-v2 .extra-fun-game-dialog .extra-fun-keypad{margin:0!important;grid-template-columns:repeat(11,minmax(0,1fr))!important;gap:2px!important}
#view-module.extra-tools-v2 .extra-fun-game-dialog .extra-fun-keypad button{font-size:16px!important;padding:4px 1px!important;min-height:38px!important;width:100%!important}
#view-module.extra-tools-v2 .extra-fun-game-dialog .extra-fun-output{padding:4px 7px!important;font-size:12px!important}
#view-module.extra-tools-v2 .extra-fun-game-dialog .extra-fun-label{flex-direction:row!important;align-items:center!important;gap:8px!important}
#view-module.extra-tools-v2 .extra-fun-game-dialog .extra-fun-input{padding:5px!important;font-size:14px!important}
#view-module.extra-tools-v2 .extra-fun-game-dialog .extra-fun-generated-grid{width:min(100%,380px)!important;margin:0 auto!important}

#view-module.extra-tools-v2 .extra-fun-sudoku .extra-fun-cell.given{background:#315c70!important;font-weight:800!important;color:#fff!important}
#view-module.extra-tools-v2 .extra-fun-sudoku .extra-fun-cell.extra-fun-box-right{border-right:3px solid #b4edf2!important}
#view-module.extra-tools-v2 .extra-fun-sudoku .extra-fun-cell.extra-fun-box-bottom{border-bottom:3px solid #b4edf2!important}

.extra-fun-quote-author{display:block!important;font-style:normal!important;font-weight:650!important;color:#9ee5dc!important;font-size:14px!important;line-height:1.4!important;margin:6px 0 0!important;white-space:normal!important}
.extra-fun-quote-source{padding:12px;border:1px solid #497c8f;border-radius:12px;font-size:13px;margin:10px 0}
.extra-fun-quote-source a{color:#a6eaff;text-decoration:underline}
#view-module.extra-tools-v2 .extra-fun-quote-button{white-space:pre-line!important}
#view-module.extra-tools-v2 .extra-fun-library-item:has(.extra-fun-quote-author){display:block!important}

.extra-fun-modal .extra-fun-quote{white-space:pre-line!important}

/* Games menu (2026-12-02): two cards filling the frame to the dock. */
#view-module.extra-tools-v2 .extra-fun-game-layout:has(>.extra-fun-game-menu){display:flex!important;flex-direction:column!important;height:100%!important;min-height:0!important;overflow:hidden!important}
#view-module.extra-tools-v2 .extra-fun-game-layout>.extra-fun-panel.extra-fun-game-menu{flex:1 1 auto!important;display:flex!important;flex-direction:column!important;min-height:0!important;padding:12px!important;gap:8px!important}
#view-module.extra-tools-v2 .extra-fun-game-menu>.extra-fun-note{flex:0 0 auto!important;margin:0!important}
#view-module.extra-tools-v2 .extra-fun-game-cards{flex:1 1 auto!important;display:grid!important;grid-template-columns:minmax(0,1fr)!important;grid-auto-rows:minmax(0,1fr)!important;gap:10px!important;min-height:0!important}
#view-module.extra-tools-v2 .extra-fun-game-card{display:flex!important;flex-direction:column!important;align-items:center!important;justify-content:center!important;gap:6px!important;min-height:0!important;width:100%!important;margin:0!important;padding:12px 10px!important;box-sizing:border-box!important;text-align:center!important;color:#e9fbff!important;border:1.5px solid #c58aa0!important;border-radius:18px!important;background:linear-gradient(160deg,#17405a,#0d2a40)!important;box-shadow:inset 0 1px 0 #ffffff14,0 6px 14px #0006!important;cursor:pointer}
#view-module.extra-tools-v2 .extra-fun-game-card:active{transform:translateY(2px)}
#view-module.extra-tools-v2 .extra-fun-game-card .extra-fun-game-art{display:block;line-height:0;color:#9fe3f2}
#view-module.extra-tools-v2 .extra-fun-game-card .extra-fun-game-art svg{width:58px;height:58px}
#view-module.extra-tools-v2 .extra-fun-game-card strong{font-size:clamp(15px,4.2vw,18px)!important;line-height:1.2!important}
#view-module.extra-tools-v2 .extra-fun-game-card small{font-size:clamp(11.5px,3.1vw,13.5px)!important;line-height:1.25!important;color:#b8d6e2!important}

.extra-fun-crossword-legend{display:grid;place-items:center;font-weight:800;color:#d7fff7;background:#145344}
#view-module.extra-tools-v2 .extra-fun-generated-grid .extra-fun-dual-clue{display:flex!important;flex-direction:column!important}#view-module.extra-tools-v2 .extra-fun-generated-grid .extra-fun-dual-clue .extra-fun-in-grid-clue{position:relative!important;inset:auto!important;flex:1 1 0!important;height:50%!important;min-height:0!important;font-size:clamp(5px,1.3vw,8px)!important;line-height:1!important}#view-module.extra-tools-v2 .extra-fun-generated-grid .extra-fun-dual-clue .extra-fun-in-grid-clue+button{border-top:1px solid #a5e4e7!important}

/* Magazine clues: explicit arrows, complete accessible text, no hard truncation.
   Full text is read in the touch editor; the grid stays within phone width. */
#view-module.extra-tools-v2 .extra-fun-generated-grid .extra-fun-in-grid-clue{display:flex!important;flex-direction:column!important;align-items:center!important;justify-content:center!important;padding:1px!important;gap:1px!important}
.extra-fun-clue-arrow{font-size:clamp(8px,2.2vw,12px);line-height:1;font-weight:900;flex:0 0 auto}
.extra-fun-clue-preview{display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden;max-width:100%;overflow-wrap:normal;word-break:normal;line-height:1.1}
.extra-fun-dual-clue .extra-fun-clue-preview{-webkit-line-clamp:1}
#view-module.extra-tools-v2 .extra-fun-generated-grid .extra-fun-dual-clue .extra-fun-in-grid-clue{flex-direction:row!important;justify-content:flex-start!important;gap:2px!important}
#view-module.extra-tools-v2 .extra-fun-generated-grid.extra-fun-arrow-layout .extra-fun-cross-cell.extra-fun-crossword-legend{color:#d7fff7!important;background:#145344!important;font-size:14px!important}

#view-module.extra-tools-v2 .extra-fun-arrow-layout .extra-fun-index{z-index:2!important;font-size:clamp(6px,1.7vw,9px)!important;line-height:1!important;top:1px!important;left:1px!important;max-width:100%;color:#164d61!important;pointer-events:none}
.extra-fun-sign-picker{display:flex;align-items:center;justify-content:space-between;gap:12px;text-align:left;cursor:pointer}.extra-fun-sign-value{min-width:0}.extra-fun-sign-caret{font-size:18px;color:#9be2ec;line-height:1}.extra-fun-sign-options{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;padding:2px}.extra-fun-sign-option{box-sizing:border-box;display:flex;align-items:center;justify-content:space-between;gap:8px;width:100%;min-width:0;min-height:50px;padding:8px 10px;border:1px solid #4b8398;border-radius:13px;background:#12354b;color:#f5fcff;font:inherit;font-size:clamp(14px,4vw,16px);font-weight:650;text-align:left;cursor:pointer}.extra-fun-sign-option>span:first-child{min-width:0;overflow-wrap:anywhere}.extra-fun-sign-option[aria-pressed=true]{border-color:#8be9f4;background:#16445c;box-shadow:inset 0 0 0 1px #8be9f466}.extra-fun-sign-check{flex:0 0 22px;text-align:center;color:#8be9f4;font-size:20px}.extra-fun-modal .extra-fun-dialog-content.extra-fun-paged-content{display:flex!important;flex-direction:column!important;gap:4px!important;min-height:0!important;overflow:hidden!important;box-sizing:border-box!important}
.extra-fun-paged-content>*{flex:0 0 auto!important;min-width:0!important}
.extra-fun-paged-content>.extra-fun-forecast-viewport{flex:1 1 auto!important;min-height:72px!important;overflow-x:hidden!important;overflow-y:auto!important;overscroll-behavior:contain!important;border:1px solid #4a8997!important;border-radius:12px!important;padding:4px 12px!important;box-sizing:border-box!important}
.extra-fun-paged-content>.extra-fun-day-strip{padding:3px 0 5px!important}
.extra-fun-astro-context{flex:0 0 auto!important;border:1px solid #335e70!important;border-radius:10px!important;padding:7px 10px!important;color:#bfe0e8!important;font-size:12px!important}
.extra-fun-astro-context summary{cursor:pointer;font-weight:650!important;color:#9be2ec!important}
.extra-fun-astro-context p{margin:6px 0 0!important;line-height:1.4!important}
#view-module.extra-tools-v2 .extra-fun-chart-launch{width:100%!important;align-self:stretch!important;justify-content:center!important}
.extra-fun-modal .extra-fun-birth-form-dialog>.extra-fun-dialog-content{display:flex!important;flex-direction:column!important;gap:10px!important;min-height:0!important;overflow-y:auto!important;overscroll-behavior:contain!important}
.extra-fun-modal .extra-fun-birth-form-dialog .extra-fun-label{flex:0 0 auto!important}
.extra-fun-modal .extra-fun-birth-form-dialog .extra-fun-action{width:100%!important;align-self:stretch!important}
.extra-fun-modal .extra-fun-birth-result-dialog>.extra-fun-dialog-content{overflow-y:auto!important;overscroll-behavior:contain!important}
`;
