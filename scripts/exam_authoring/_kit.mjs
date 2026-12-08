// Shared authoring helpers for exam banks (files starting with "_" are not banks).
// Authors write the correct choice FIRST; build_exam_banks.mjs shuffles choices per item id.
export function bankKit(prefix){
 const items=[];
 const add=(base,o)=>{
  const item={part:null,difficulty:2,time:120,points:5,...base,...o,id:prefix+base.id};
  if(!item.explanation||item.explanation.length<15)throw Error('short explanation '+item.id);
  if(item.type==='single'&&(item.choices.length!==4||new Set(item.choices).size!==4))throw Error('single needs 4 distinct choices '+item.id);
  items.push(item);
 };
 const barem=b=>b.map(([text,points])=>({text,points}));
 return {items,
  S:(id,chapter,prompt,choices,correct,explanation,o={})=>add({id,type:'single',chapter,prompt,choices,correct,explanation},o),
  M:(id,chapter,prompt,choices,correct,explanation,o={})=>add({id,type:'multi',chapter,prompt,choices,correct,explanation,time:240},o),
  N:(id,chapter,prompt,answer,explanation,o={})=>add({id,type:'numeric',chapter,prompt,answer,explanation,time:240},o),
  O:(id,chapter,prompt,b,explanation,o={})=>add({id,type:'open',chapter,prompt,barem:barem(b),explanation,time:900},o),
  MA:(id,chapter,prompt,pairs,explanation,o={})=>add({id,type:'match',chapter,prompt,pairs,explanation,time:180},o),
  OR:(id,chapter,prompt,sequence,explanation,o={})=>add({id,type:'order',chapter,prompt,sequence,explanation,time:180},o)};
}
// Adds the pathway chapters the hub needs: [id,title,description].
export const lesson=(summary,keyPoints,formulas=[],example='',advanced=null)=>advanced?{summary,keyPoints,formulas,example,advanced}:{summary,keyPoints,formulas,example};
