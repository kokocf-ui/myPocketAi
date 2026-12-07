// Paginated answer windows for long assistant replies (research reports,
// product comparisons, tables, structured guides). The recipe reader already
// pages multi-recipe replies; this module pages ANY long answer by content
// blocks so the user reads "page 2 of 4" instead of one endless scroll wall.
// A block is a group of consecutive non-empty lines (a paragraph, a markdown
// table, a list run). Blocks are never split across pages, so tables stay
// whole. Pages are only introduced above a length threshold: short answers
// keep the normal reader rendering.

const ANSWER_PAGE_TARGET = 1500; // soft target characters per page
const ANSWER_PAGE_MAX = 2400; // one oversized block (e.g. a big table) owns its page
const ANSWER_PAGE_MIN_CHARS = 1600; // below this, no pagination
const ANSWER_PAGE_MIN_LINES = 30;

export function parseAnswerPages(raw){
 const text=String(raw||'').replace(/\r\n?/g,'\n');
 if(text.length<ANSWER_PAGE_MIN_CHARS&&text.split('\n').length<ANSWER_PAGE_MIN_LINES)return {pages:[]};
 const lines=text.split('\n');
 const blocks=[];let current=[];
 for(const line of lines){
  if(line.trim()){current.push(line);continue;}
  if(current.length){blocks.push(current);current=[];}
 }
 if(current.length)blocks.push(current);
 if(blocks.length<2)return {pages:[]};
 const isHeading=line=>/^\s*#{1,4}\s+\S/.test(line)||/^\s*\*\*[^*]+\*\*\s*$/.test(line)||
   (String(line).trim().length<=90&&/^\s*[A-ZĂÂÎȘȚ]/.test(String(line).trim())&&!/[.!?;,]$/.test(String(line).trim())&&String(line).trim().split(/\s+/).length<=9);
 const pages=[];let buffer=[];let size=0;
 const flush=()=>{if(buffer.length){pages.push(buffer);buffer=[];size=0;}};
 for(const block of blocks){
  const blockChars=block.join('\n').length;
  if(size&&size+blockChars>ANSWER_PAGE_MAX){flush();}
  buffer.push(block);size+=blockChars;
  // Close after a heading block so "heading + its section opener" forms a page start.
  if(size>=ANSWER_PAGE_TARGET){flush();}
 }
 flush();
 if(pages.length<2)return {pages:[]};
 return {pages:pages.map((pageBlocks,index)=>{
  const firstLines=pageBlocks[0];
  const title=isHeading(firstLines[0])?firstLines[0].replace(/^\s*#{1,4}\s*/,'').replace(/\*+/g,'').trim().slice(0,80):'';
  return {number:index+1,title:title||'Pagina '+(index+1),
   text:pageBlocks.map(block=>block.join('\n')).join('\n\n')};
 })};
}
export const ANSWER_PAGES_UI_SCRIPT=parseAnswerPages.toString()+'\n'+String.raw`function renderAnswerPages(layer,body,rawText,renderPage){
 const result=parseAnswerPages(rawText);
 if(result.pages.length<2)return false;
 const pages=result.pages;
 const nav=document.createElement('div');nav.className='answer-reader-pages-nav';
 nav.style.cssText='flex:0 0 auto;display:flex;flex-direction:column;gap:6px;padding:8px 12px;background:#0d293b;border-bottom:1px solid #38788c;max-height:118px;';
 const choices=document.createElement('div');
 choices.style.cssText='display:flex;gap:7px;overflow-x:auto;overscroll-behavior-x:contain;padding-bottom:3px;';
 const buttons=[];let active=0;
 pages.forEach((page,i)=>{
  const b=document.createElement('button');b.type='button';
  b.textContent=(i+1)+'. '+page.title;b.title=page.title;
  b.setAttribute('aria-label','Pagina '+(i+1)+' din '+pages.length+': '+page.title);
  b.style.cssText='flex:0 0 auto;max-width:230px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;padding:9px 12px;border:1px solid #438da2;border-radius:12px;background:#123b52;color:#e4f6fb;font-size:13px;';
  b.onclick=()=>display(i);choices.append(b);buttons.push(b);
 });
 nav.append(choices);layer.insertBefore(nav,body);
 function display(index){
  active=Math.max(0,Math.min(pages.length-1,index));
  const page=pages[active];body.replaceChildren();
  renderPage(body,page.text);
  const footer=document.createElement('div');
  footer.className='answer-reader-pages-footer';
  footer.style.cssText='display:flex;align-items:center;justify-content:space-between;gap:8px;padding:16px 0 24px;';
  const previous=document.createElement('button');previous.type='button';
  previous.textContent='← Anterioara';previous.disabled=active===0;previous.onclick=()=>display(active-1);
  const counter=document.createElement('span');counter.textContent='Pagina '+(active+1)+' din '+pages.length;
  counter.style.cssText='font-size:14px;color:#b1d8e2;white-space:nowrap;';
  const next=document.createElement('button');next.type='button';
  next.textContent='Următoarea →';next.disabled=active===pages.length-1;next.onclick=()=>display(active+1);
  for(const btn of [previous,next]){
   btn.style.cssText='border:1px solid #4c9fb3;border-radius:12px;padding:10px 11px;background:#10435c;color:#ecfbff;font-size:14px;';
   if(btn.disabled)btn.style.opacity='.35';
  }
  footer.append(previous,counter,next);body.append(footer);
  buttons.forEach((btn,i)=>{
   const selected=i===active;btn.setAttribute('aria-pressed',String(selected));
   btn.style.background=selected?'#1d7486':'#123b52';
   btn.style.borderColor=selected?'#8be9f4':'#438da2';
  });
  body.scrollTop=0;buttons[active]?.scrollIntoView({block:'nearest',inline:'nearest',behavior:'auto'});
 }
 display(0);return true;
}`;
