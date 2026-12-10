// Universal exam engine: pure, DOM-free helpers shared by every examination
// workspace (grade 8 to university). Item types: single, multi, numeric,
// match (tap-to-match), order and open (self-assessed against a barem).
// Every function is serialized into the browser script by EXAM_ENGINE_SCRIPT,
// so keep them closed: no imports, only calls to other examEngine* helpers.

export function examEngineRandom(seed){
 let a=(Number(seed)>>>0)||0x9e3779b9;
 return ()=>{a=(a+0x6d2b79f5)>>>0;let t=a;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296};
}

export function examEngineShuffle(list,seed){
 const out=[...list],rand=examEngineRandom(seed);
 for(let i=out.length-1;i>0;i--){const j=Math.floor(rand()*(i+1));[out[i],out[j]]=[out[j],out[i]]}
 return out;
}

export function examEngineNormalizeText(value){
 return String(value??'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[„”“"'`.;!?]/g,'').replace(/\s+/g,' ').trim();
}

// Accepts 12, -3,5, 3.5, −2, 3/4, -1 1/2 and a trailing unit (cm, m², %, lei…).
export function examEngineParseNumber(value){
 let s=String(value??'').trim().replace(/[−–]/g,'-').replace(/\s+/g,' ');
 // Units (also compound ones such as g/s, cm³/s, kJ/mol, m/s²) are ignored after the number.
 const unit='(?:cm|dm|mm|km|nm|µm|μm|um|fm|m|kg|g|l|ml|cl|mj|kj|j|kwh|kw|w|kv|v|ma|µa|μa|a|n|khz|mhz|hz|kpa|mpa|gpa|pa|mol|lei|grade|°c?|%|ani|ore|min|p|h|s|ev|kev|mev|mt|µt|μt|t|k|pc|kpc|mpc|ly|rad|mrad|µrad|μrad|litres?|metres?|grams?|minutes?|hours?|seconds?|degrees?|days?|years?|ω)(?:[²³23])?';
 s=s.replace(/^([£$€])\s*/,'').replace(new RegExp('(\\d)\\s*'+unit+'(?:\\s*/\\s*'+unit+')?\\s*$','i'),'$1').trim();
 const mixed=s.match(/^(-?)(\d+) (\d+)\/(\d+)$/);
 if(mixed){const v=Number(mixed[2])+Number(mixed[3])/Number(mixed[4]);return mixed[1]?-v:v}
 const frac=s.replace(/\s/g,'').match(/^(-?\d+(?:[.,]\d+)?)\/(-?\d+(?:[.,]\d+)?)$/);
 if(frac){const d=Number(frac[2].replace(',','.'));return d?Number(frac[1].replace(',','.'))/d:NaN}
 const plain=s.replace(/\s/g,'');
 if(!/^-?(?:\d+(?:[.,]\d+)?|[.,]\d+)$/.test(plain))return NaN;
 return Number(plain.replace(',','.').replace(/^(-?)\./,'$10.'));
}

export function examEngineItemPoints(item){
 if(item?.type==='open'&&Array.isArray(item.barem))return item.barem.reduce((n,b)=>n+(Number(b.points)||0),0);
 return Number(item?.points)||1;
}

// Returns {score,max,ok,answered}. Open items are scored from ticked barem rows.
export function examEngineGrade(item,answer){
 const max=examEngineItemPoints(item);
 const blank=answer===null||answer===undefined||answer===''||(Array.isArray(answer)&&!answer.length&&item.type!=='open');
 if(blank&&item.type!=='open')return {score:0,max,ok:false,answered:false};
 if(item.type==='single'){const ok=Number(answer)===item.correct;return {score:ok?max:0,max,ok,answered:true}}
 if(item.type==='multi'){
  const want=[...item.correct].sort((a,b)=>a-b).join(','),got=[...new Set((answer||[]).map(Number))].sort((a,b)=>a-b).join(',');
  const ok=want===got;return {score:ok?max:0,max,ok,answered:true};
 }
 if(item.type==='numeric'){
  const accepted=[item.answer,...(item.accept||[])];
  // English-format items: commas group thousands (1,250) and the decimal mark is a point.
  if(item.numberFormat==='en')answer=String(answer).replace(/(\d),(?=\d{3}(?!\d))/g,'$1');
  const n=examEngineParseNumber(answer),tol=Number(item.tolerance)||1e-9;
  let ok=Number.isFinite(n)&&accepted.some(a=>{const v=typeof a==='number'?a:examEngineParseNumber(a);return Number.isFinite(v)&&Math.abs(v-n)<=tol*Math.max(1,Math.abs(v))});
  if(!ok){const t=examEngineNormalizeText(answer).replace(/\s/g,'');ok=accepted.some(a=>examEngineNormalizeText(a).replace(/\s/g,'')===t)}
  return {score:ok?max:0,max,ok,answered:true};
 }
 if(item.type==='match'){
  const n=item.pairs.length,hits=Array.from({length:n},(_,i)=>Number(answer?.[i])===i?1:0).reduce((a,b)=>a+b,0);
  const score=hits===n?max:Math.floor(max*hits/n);return {score,max,ok:hits===n,answered:true,hits};
 }
 if(item.type==='order'){
  const ok=Array.isArray(answer)&&answer.length===item.sequence.length&&answer.every((v,i)=>Number(v)===i);
  return {score:ok?max:0,max,ok,answered:true};
 }
 if(item.type==='open'){
  const ticked=[...new Set((Array.isArray(answer)?answer:[]).map(Number))].filter(i=>i>=0&&i<item.barem.length);
  let score=ticked.reduce((s,i)=>s+(Number(item.barem[i].points)||0),0);
  for(const group of item.rubricGroups||[]){
   const subtotal=group.indices.filter(i=>ticked.includes(i)).reduce((s,i)=>s+(Number(item.barem[i]?.points)||0),0);
   const allowed=group.allowed.filter(n=>n<=subtotal);
   score-=subtotal-(allowed.length?Math.max(...allowed):0);
  }
  return {score,max,ok:score===max,answered:ticked.length>0,selfAssessed:true};
 }
 return {score:0,max,ok:false,answered:false};
}

// Pick count items from a pool, spreading them across chapters and preferring
// items that were not seen recently. Deterministic for a given seed.
export function examEngineSelect(pool,options={}){
 const count=Math.max(1,Number(options.count)||5),seen=new Set(options.avoid||[]);
 const fresh=examEngineShuffle(pool.filter(x=>!seen.has(x.id)),options.seed||1),stale=examEngineShuffle(pool.filter(x=>seen.has(x.id)),(options.seed||1)+7);
 const ordered=[...fresh,...stale],byChapter=new Map();
 for(const item of ordered){const k=item.chapter||'all';if(!byChapter.has(k))byChapter.set(k,[]);byChapter.get(k).push(item)}
 const lanes=[...byChapter.values()],out=[];
 while(out.length<count&&lanes.some(l=>l.length))for(const lane of lanes){if(lane.length&&out.length<count)out.push(lane.shift())}
 return out;
}

// Official-structure mock: each part draws its own items. Parts can require a
// shared reading passage (Romanian) through part.passage=true.
// `paper` (optional) is one entry of bank.simulation.papers, for exams sat as separate papers.
// A part may restrict its text to `part.passages` (keys) — e.g. one fiction, one poem, one non-fiction text.
export function examEngineBuildSimulation(bank,seed,paper){
 const sim=paper||bank?.simulation;if(!sim||!Array.isArray(sim.parts))return [];
 const used=new Set(),out=[];
 const passages=Object.keys(bank.passages||{});
 const passage=passages.length?examEngineShuffle(passages,seed)[0]:null;
 sim.parts.forEach((part,pi)=>{
  // Authored fixed papers keep every task, its points and the shared text pair.
  // Fail closed rather than silently substitute an unrelated item on bad metadata.
  if(Array.isArray(part.itemIds)){
   if(part.itemIds.length!==part.take)throw Error('Invalid fixed-paper size: '+part.id);
   for(const id of part.itemIds){
    const x=bank.items.find(q=>q.id===id&&q.part===part.id);
    if(!x||used.has(id)||(part.types&&!part.types.includes(x.type)))throw Error('Invalid fixed-paper item: '+id);
    used.add(id);out.push({...x,simPart:part.id});
   }
   return;
  }

  let pool=bank.items.filter(x=>x.part===part.id&&!used.has(x.id)&&(!part.types||part.types.includes(x.type)));
  if(part.passage){const own=Array.isArray(part.passages)&&part.passages.length?examEngineShuffle(part.passages.filter(k=>bank.passages?.[k]),seed+pi*7)[0]:passage;const linked=pool.filter(x=>x.passage===own);const rest=pool.filter(x=>!x.passage);pool=[...linked,...rest];
   // A random subset of the linked items, kept in authored order (the tasks of one text stay numbered).
   const n=Math.min(part.passageItems||linked.length,linked.length),pick=new Set(examEngineShuffle(linked,seed+pi*17).slice(0,n));
   const take=linked.filter(x=>pick.has(x));
   const extra=examEngineSelect(rest,{count:part.take-take.length,seed:seed+pi*31});
   for(const x of [...take,...extra]){used.add(x.id);out.push({...x,points:part.points??x.points,simPart:part.id})}
   return;
  }
  pool=pool.filter(x=>!x.passage);
  for(const x of examEngineSelect(pool,{count:part.take,seed:seed+pi*31})){used.add(x.id);out.push({...x,points:x.type==='open'?x.points:(part.points??x.points),simPart:part.id})}
 });
 return out;
}

export function examEngineDiagnostic(items,chapters,perChapter=2,seed=1){
 const out=[];
 for(const id of chapters){
  const pool=items.filter(x=>x.chapter===id&&x.type!=='open').sort((a,b)=>(a.difficulty||2)-(b.difficulty||2));
  const easy=examEngineShuffle(pool.filter(x=>(x.difficulty||2)<=2),seed+out.length);
  out.push(...(easy.length>=perChapter?easy:pool).slice(0,perChapter));
 }
 if(!out.length)return examEngineSelect(items.filter(x=>x.type!=='open'),{count:8,seed});
 return out;
}

export function examEngineChapterStats(rows){
 const stats={};
 for(const r of rows||[]){const k=r.chapter||'all';stats[k]=stats[k]||{score:0,max:0,items:0,seconds:0};stats[k].score+=r.score;stats[k].max+=r.max;stats[k].items++;stats[k].seconds+=Number(r.seconds)||0}
 return stats;
}

export function examEngineMerge(target,stats){
 const out={...(target||{})};
 for(const [k,v] of Object.entries(stats||{})){const t=out[k]||{score:0,max:0,items:0,seconds:0};out[k]={score:t.score+v.score,max:t.max+v.max,items:t.items+v.items,seconds:(t.seconds||0)+(v.seconds||0)}}
 return out;
}

// Weakest chapters first; chapters never tested sit between weak and strong.
export function examEnginePriorities(stats,chapters){
 return chapters.map(([id,title])=>{const s=stats?.[id];const pct=s&&s.max?Math.round(100*s.score/s.max):null;
  return {id,title,pct,level:pct===null?'unknown':pct<50?'urgent':pct<75?'medium':'strong'}})
  .sort((a,b)=>(a.pct===null?60:a.pct)-(b.pct===null?60:b.pct));
}

// Romanian-style estimate: points are scaled to 90 and 10 office points added.
export function examEngineEstimate(score,max,office=10){
 if(!max)return null;const scale=100-office;
 return Math.round((office+scale*score/max))/10;
}

// Conversion-table estimate (e.g. ANCE Moldova): scale=[[minPoints,grade],…] on the test total.
export function examEngineScaleGrade(score,max,scale,total){
 if(!max||!Array.isArray(scale)||!scale.length)return null;
 const pts=Math.round(score*(Number(total)||max)/max);let grade=null;
 for(const [min,g] of scale)if(pts>=min)grade=g;
 return grade;
}

// Leitner boxes for spaced repetition of mistakes (days until the next review).
export const EXAM_ENGINE_BOXES=[0,1,3,7,16,35];
export function examEngineSchedule(entry,ok,now=Date.now()){
 const boxes=[0,1,3,7,16,35],day=86400000;
 const prev=entry||{box:0,wrong:0,right:0};
 const box=ok?Math.min(boxes.length-1,(prev.box||0)+1):1;
 return {box,wrong:(prev.wrong||0)+(ok?0:1),right:(prev.right||0)+(ok?1:0),due:now+(ok?boxes[box]:0)*day,last:now,mastered:ok&&box>=4};
}

export function examEngineDue(store,now=Date.now()){
 return Object.entries(store||{}).filter(([,v])=>v&&!v.mastered&&Number(v.due)<=now).sort((a,b)=>a[1].due-b[1].due).map(([id])=>id);
}

export function examEngineDayKey(time){const d=new Date(time);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}

export function examEngineStreak(days,now=Date.now()){
 const set=new Set(days||[]);let streak=0,t=now;
 if(!set.has(examEngineDayKey(t)))t-=86400000;
 while(set.has(examEngineDayKey(t))){streak++;t-=86400000}
 return streak;
}

export function examEngineValidBank(x){
 const text=v=>typeof v==='string'&&v.trim().length>0;
 const typed=item=>{
  if(!item||!text(item.id)||!text(item.prompt)||!text(item.chapter))return false;
  if(item.type==='single')return Array.isArray(item.choices)&&item.choices.length>=2&&item.choices.every(text)&&Number.isInteger(item.correct)&&item.correct>=0&&item.correct<item.choices.length;
  if(item.type==='multi')return Array.isArray(item.choices)&&item.choices.every(text)&&Array.isArray(item.correct)&&item.correct.length>0&&item.correct.every(i=>Number.isInteger(i)&&i>=0&&i<item.choices.length);
  if(item.type==='numeric')return item.answer!==undefined&&(typeof item.answer==='number'||text(item.answer));
  if(item.type==='match')return Array.isArray(item.pairs)&&item.pairs.length>=3&&item.pairs.every(p=>Array.isArray(p)&&p.length===2&&p.every(text));
  if(item.type==='order')return Array.isArray(item.sequence)&&item.sequence.length>=3&&item.sequence.every(text);
  if(item.type==='open'){
   if(!Array.isArray(item.barem)||item.barem.length<2||!item.barem.every(b=>b&&text(b.text)&&Number(b.points)>0))return false;
   if(item.rubricGroups){
    if(!Array.isArray(item.rubricGroups))return false;
    const used=new Set();
    for(const g of item.rubricGroups){
     if(!g||!Array.isArray(g.indices)||!g.indices.length||!Array.isArray(g.allowed)||!g.allowed.includes(0))return false;
     for(const i of g.indices){if(!Number.isInteger(i)||i<0||i>=item.barem.length||used.has(i))return false;used.add(i)}
     const max=g.indices.reduce((s,i)=>s+Number(item.barem[i].points),0);
     if(!g.allowed.includes(max)||g.allowed.some(n=>!Number.isInteger(n)||n<0||n>max))return false;
    }
   }
   return true;
  }
  return false;
 };
 return Boolean(x&&x.schema==='mypocket-exam-bank/v1'&&text(x.country)&&text(x.exam)&&text(x.subject)&&Array.isArray(x.chapters)&&Array.isArray(x.items)&&x.items.length>0&&x.items.every(typed));
}

export const EXAM_ENGINE_FUNCTIONS=[examEngineRandom,examEngineShuffle,examEngineNormalizeText,examEngineParseNumber,examEngineItemPoints,examEngineGrade,examEngineSelect,examEngineBuildSimulation,examEngineDiagnostic,examEngineChapterStats,examEngineMerge,examEnginePriorities,examEngineEstimate,examEngineScaleGrade,examEngineSchedule,examEngineDue,examEngineDayKey,examEngineStreak,examEngineValidBank];
export const EXAM_ENGINE_SCRIPT=EXAM_ENGINE_FUNCTIONS.map(f=>'var '+f.name+'='+f.toString()+';').join('\n')+'\n';
