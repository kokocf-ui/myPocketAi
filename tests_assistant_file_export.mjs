import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const src=readFileSync(new URL('./index.js',import.meta.url),'utf8');

// The reply bubble gains file actions only when the user asked for a file.
assert.match(src,/function assistantFileExportRow\(text,request\)/,'the file export row builder exists');
assert.match(src,/PocketAndroidAttachmentExport\?\.postMessage/,'Android saves through the SAF document-picker bridge');
assert.match(src,/pocket-attachment-export/,'the bridge result event is awaited');
assert.match(src,/URL\.createObjectURL\(blob\)/,'browsers fall back to a plain download link');
assert.match(src,/if\(role==='assistant'&&!isError\)\{const fileRow=assistantFileExportRow\(String\(text\),options\.fileRequest\);if\(fileRow\)el\.append\(fileRow\)\}/,
 'assistant bubbles receive the download row automatically');
assert.match(src,/mypocketai-raspuns-'\+stamp/,'download names are dated and user-facing');
assert.match(src,/⬇ Descarcă \.txt/,'a .txt action is offered (keeps Romanian diacritics)');
assert.match(src,/⬇ Descarcă \.pdf/,'a .pdf action is offered');

// The on-device PDF writer produces a structurally valid document.
{
 const i=src.indexOf('function pdfSafeText');
 const j=src.indexOf('async function exportAssistantFileBlob');
 assert.ok(i>0&&j>i,'pdf builder is self-contained');
 // index.js stores the frontend inside a template literal, so backslashes
 // are doubled on disk; undo that to eval the code exactly as it is served.
 const code=src.slice(i,j).replace(/\\\\/g,String.fromCharCode(92));
 const state={messages:[]};
 const dialogText=(ro,en)=>ro;
 const setStatus=()=>{};
 class Blob{
  constructor(parts,opts){this.type=opts?.type||'';const out=[];
   for(const p of parts){if(p instanceof Uint8Array){for(const b of p)out.push(String.fromCharCode(b))}else out.push(String(p))}
   this.parts=[out.join('')];}
 }
 const buildPdfBlob=new Function('Blob','dialogText','setStatus','state',code+'\nreturn buildPdfBlob;')(Blob,dialogText,setStatus,state);
 const blob=buildPdfBlob('Primăra Capitalei\nMateriale: amorsă, lavabil 2.5 L\n(gri) 50% „test” \\backslash');
 const text=blob.parts[0];
 assert.ok(text.startsWith('%PDF-1.4\n'),'PDF header');
 assert.ok(text.endsWith('%%EOF'),'PDF trailer');
 assert.ok(text.includes('/WinAnsiEncoding'),'standard encoding declared');
 assert.ok((text.match(/\d+ 0 obj/g)||[]).length>=5,'catalog, pages, page, content and font objects exist');
 assert.match(text,/\/Type \/Page \/Parent 2 0 R[^\n]*\/F1 5 0 R[^\n]*\/Contents 3 0 R >>\nendobj/,'page dictionary closes and references the actual font object');
 assert.match(text,/5 0 obj\n<< \/Type \/Font/,'font reference points to a font, not the Pages tree');
 assert.ok(!/[\u0103\u0219\u021b]/.test(text),'ă/ș/ț are transliterated for the PDF standard font');
 const xref=Number(/startxref\n(\d+)/.exec(text)[1]);
 assert.equal(text.slice(xref,xref+4),'xref','startxref points at the table');
 const rows=text.slice(text.indexOf('xref')).split('\n').filter(r=>/\d{10} 00000 n/.test(r));
 rows.forEach((row,idx)=>{
  const off=Number(row.slice(0,10));
  assert.equal(text.slice(off,off+((idx+1)+' 0 obj').length),(idx+1)+' 0 obj','xref offset '+idx+' is exact');
 });
 // Long content paginates instead of overflowing one page.
 const many=Array.from({length:140},(_,k)=>'Linia '+k+' cu text suficient pentru paginare').join('\n');
 const pages=/\/Count (\d+) >>/.exec(buildPdfBlob(many).parts[0]);
 assert.ok(Number(pages[1])>=2,'long files paginate');
}

// The detection logic: only file requests show download actions.
{
 const i=src.indexOf('function assistantFileExportRow');
 const j=src.indexOf('function addBubble(');
 assert.ok(i>0&&j>i,'row builder is self-contained');
 // index.js stores the frontend inside a template literal, so backslashes
 // are doubled on disk; undo that to eval the code exactly as it is served.
 const code=src.slice(i,j).replace(/\\\\/g,String.fromCharCode(92));
 const state={messages:[]};
 const dialogText=(ro,en)=>ro;
 const window={};
 const document={createElement(){return {style:{},children:[],append(...n){this.children.push(...n)},addEventListener(){},setAttribute(){}}}};
 const pdfStub=t=>new class{constructor(){this.type='application/pdf';this.parts=['%PDF-1.4\nstub']}}();
 const body=new Function('document','dialogText','setStatus','state','buildPdfBlob','window',code+'\nreturn assistantFileExportRow;')(document,dialogText,()=>{},state,pdfStub,window);
 state.messages=[{role:'user',text:'Poți să-mi faci un fișier txt cu lista de materiale?'}];
 const row=body('- amorsă\n- lavabil');
 assert.equal(row?.children.length,1);assert.match(row.children[0].textContent,/txt/);
 state.messages=[{role:'user',text:'Caută BMW seria 5, fabricație 2012-2015 vîndute în UK și afișează o listă pdf'}];
 assert.equal(body('Nu am putut verifica anunțuri.\n- https://example.test/search'),null,'No file for empty search and links');
 const table='| An | Model |\n| --- | --- |\n| 2014 | BMW |';
 assert.equal(body(table)?.children.length,1);assert.match(body(table).children[0].textContent,/pdf/);
 assert.equal(body('| An | Model |\n| --- | --- |'),null,'No empty table');
 window.PocketAndroidPrint={postMessage(){}};window.PocketAndroidDocuments={postMessage(){}};
 assert.equal(body(table)?.children.length,1,'no extra My Documents action');
 state.messages=[{role:'user',text:'Fă o listă cu automobile'}];assert.equal(body(table),null,'no unsolicited format');
 state.messages=[{role:'user',text:'Listă pdf și txt'}];assert.equal(body('- Element real')?.children.length,2,'both only when requested');
 state.messages=[{role:'user',text:'pdf'}, {role:'user',text:'Cât durează?'}];assert.equal(body('- Element real'),null,'do not inherit old formats');
 assert.equal(body(table,'listă txt')?.children[0].textContent,'⬇ Descarcă .txt','history uses the associated user message');

}
console.log('PASS Assistant file export: inline .txt/.pdf actions, valid on-device PDF, request-gated');
