// Paginated answer windows for long assistant replies (research reports,
// product comparisons, tables, structured guides). The recipe reader already
// pages multi-recipe replies; this module pages ANY long answer by content
// blocks so the user reads "page 2 of 4" instead of one endless scroll wall.
// A block is a group of consecutive non-empty lines (a paragraph, a markdown
// table, a list run). Blocks are never split across pages, so tables stay
// whole. Pages are only introduced above a length threshold: short answers
// keep the normal reader rendering.
//
// CRITICAL (device bug 2026-12-07): ANSWER_PAGES_UI_SCRIPT is injected into the
// generated page and must be FULLY self-contained. It may NOT be built with
// Function.prototype.toString() against module-level constants — those do not
// serialize and the injected parseAnswerPages died with "ANSWER_PAGE_TARGET is
// not defined", crashing openAnswerReader for every plain-text reply. The
// whole script (constants + parser + renderer) is one literal string.

export const ANSWER_PAGES_UI_SCRIPT=String.raw`var ANSWER_PAGE_TARGET=1500;
var ANSWER_PAGE_MAX=2400;
var ANSWER_PAGE_MIN_CHARS=1600;
var ANSWER_PAGE_MIN_LINES=30;
function parseAnswerPages(raw){
 var text=String(raw||'').replace(/\r\n?/g,'\n');
 if(text.length<ANSWER_PAGE_MIN_CHARS&&text.split('\n').length<ANSWER_PAGE_MIN_LINES)return {pages:[]};
 var lines=text.split('\n');
 var blocks=[],current=[];
 for(var li=0;li<lines.length;li++){
  var line=lines[li];
  if(line.trim()){current.push(line);continue;}
  if(current.length){blocks.push(current);current=[];}
 }
 if(current.length)blocks.push(current);
 if(blocks.length<2)return {pages:[]};
 var isHeading=function(line){return /^\s*#{1,4}\s+\S/.test(line)||/^\s*\*\*[^*]+\*\*\s*$/.test(line)||
   (String(line).trim().length<=90&&/^\s*[A-ZĂÂÎȘȚ]/.test(String(line).trim())&&!/[.!?;,]$/.test(String(line).trim())&&String(line).trim().split(/\s+/).length<=9);};
 var pages=[],buffer=[],size=0;
 var flush=function(){if(buffer.length){pages.push(buffer);buffer=[];size=0;}};
 for(var bi=0;bi<blocks.length;bi++){
  var block=blocks[bi];
  var blockChars=block.join('\n').length;
  if(size&&size+blockChars>ANSWER_PAGE_MAX){flush();}
  buffer.push(block);size+=blockChars;
  if(size>=ANSWER_PAGE_TARGET){flush();}
 }
 flush();
 if(pages.length<2)return {pages:[]};
 return {pages:pages.map(function(pageBlocks,index){
  var firstLines=pageBlocks[0];
  var title=isHeading(firstLines[0])?firstLines[0].replace(/^\s*#{1,4}\s*/,'').replace(/\*+/g,'').trim().slice(0,80):'';
  return {number:index+1,title:title||'Pagina '+(index+1),
   text:pageBlocks.map(function(block){return block.join('\n');}).join('\n\n')};
 })};
}
function renderAnswerPages(layer,body,rawText,renderPage){
 var result=parseAnswerPages(rawText);
 if(result.pages.length<2)return false;
 var pages=result.pages;
 var nav=document.createElement('div');nav.className='answer-reader-pages-nav';
 nav.style.cssText='flex:0 0 auto;display:flex;flex-direction:column;gap:6px;padding:8px 12px;background:#0d293b;border-bottom:1px solid #38788c;max-height:118px;';
 var choices=document.createElement('div');
 choices.style.cssText='display:flex;gap:7px;overflow-x:auto;overscroll-behavior-x:contain;padding-bottom:3px;';
 var buttons=[];var active=0;
 pages.forEach(function(page,i){
  var b=document.createElement('button');b.type='button';
  b.textContent=(i+1)+'. '+page.title;b.title=page.title;
  b.setAttribute('aria-label','Pagina '+(i+1)+' din '+pages.length+': '+page.title);
  b.style.cssText='flex:0 0 auto;max-width:230px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;padding:9px 12px;border:1px solid #438da2;border-radius:12px;background:#123b52;color:#e4f6fb;font-size:13px;';
  b.onclick=function(){display(i);};choices.append(b);buttons.push(b);
 });
 nav.append(choices);layer.insertBefore(nav,body);
 function display(index){
  active=Math.max(0,Math.min(pages.length-1,index));
  var page=pages[active];body.replaceChildren();
  renderPage(body,page.text);
  var footer=document.createElement('div');
  footer.className='answer-reader-pages-footer';
  footer.style.cssText='display:flex;align-items:center;justify-content:space-between;gap:8px;padding:16px 0 24px;';
  var previous=document.createElement('button');previous.type='button';
  previous.textContent='← Anterioara';previous.disabled=active===0;previous.onclick=function(){display(active-1);};
  var counter=document.createElement('span');counter.textContent='Pagina '+(active+1)+' din '+pages.length;
  counter.style.cssText='font-size:14px;color:#b1d8e2;white-space:nowrap;';
  var next=document.createElement('button');next.type='button';
  next.textContent='Următoarea →';next.disabled=active===pages.length-1;next.onclick=function(){display(active+1);};
  for(var ni=0;ni<2;ni++){var btn=ni===0?previous:next;
   btn.style.cssText='border:1px solid #4c9fb3;border-radius:12px;padding:10px 11px;background:#10435c;color:#ecfbff;font-size:14px;';
   if(btn.disabled)btn.style.opacity='.35';
  }
  footer.append(previous,counter,next);body.append(footer);
  buttons.forEach(function(b,i){
   var selected=i===active;b.setAttribute('aria-pressed',String(selected));
   b.style.background=selected?'#1d7486':'#123b52';
   b.style.borderColor=selected?'#8be9f4':'#438da2';
  });
  body.scrollTop=0;if(buttons[active]&&buttons[active].scrollIntoView)buttons[active].scrollIntoView({block:'nearest',inline:'nearest',behavior:'auto'});
 }
 display(0);return true;
}`;

// Node-side twin of the in-page parser (same rules), for tests and tooling.
// The in-page script above is the single source of truth for the UI runtime.
const ANSWER_PAGE_TARGET = 1500;
const ANSWER_PAGE_MAX = 2400;
const ANSWER_PAGE_MIN_CHARS = 1600;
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
