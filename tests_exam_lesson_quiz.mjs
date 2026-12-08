// Offline DOM smoke: per-lesson interactive quiz and advanced lesson content.
// No browser, no network: a minimal element mock executes the real WebView script.
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {EXAM_UI_SCRIPT} from './exam_ui.mjs';

function el(tag){
 const node={tagName:tag,children:[],style:{cssText:''},dataset:{},attributes:{},disabled:false,textContent:'',className:'',type:'',onclick:null,removed:false,parent:null,
  setAttribute(k,v){node.attributes[k]=v},append(...xs){for(const x of xs){if(x&&typeof x==='object')x.parent=node;node.children.push(x)}},remove(){node.removed=true;if(node.parent){const i=node.parent.children.indexOf(node);if(i>=0)node.parent.children.splice(i,1)}},
  classList:{add(){},remove(){},toggle(){},contains(){return false}}};
 return node;
}
const document={createElement:el,querySelectorAll:()=>[],body:el('body')};
const sandbox={document,learningLabel:(ro,en)=>ro,console};
vm.createContext(sandbox);
vm.runInContext(EXAM_UI_SCRIPT,sandbox);
vm.runInContext('examJourney.topic="s1";examJourney.country="RO";examJourney.exam="university";examJourney.subject="math";',sandbox);

const find=(root,pred,out=[])=>{if(pred(root))out.push(root);for(const c of root.children||[])find(c,pred,out);return out};
const item=(id,correct)=>({id,type:'single',chapter:'s1',points:1,prompt:'Enunț întrebare '+id,choices:['A','B','C','D'],correct,explanation:'Explicație pentru '+id});
const bank={chapters:[{id:'s1',title:'Șiruri',lesson:{summary:'Rezumat suficient de lung pentru contractul lecției mini din hubul de examene.',keyPoints:['unu','doi','trei'],formulas:[],example:'Exemplul de bază.',
  advanced:{points:['Metodă avansată pentru acest capitol.','Verificare prin reconstrucție.'],example:'Exemplu avansat rezolvat pas cu pas.'}}}],
 items:[item('q1',1),item('q2',2),item('q3',0),item('q4',3),item('q5',1)]};
const ctx={sections:[['s1','Șiruri']],subject:{id:'math',area:'math'},bank};

const panel=el('section');
assert.equal(sandbox.examHubLesson(panel,ctx),true);

// Advanced lesson content renders with its points and worked example.
const advanced=find(panel,n=>n.className==='exam-advanced');
assert.equal(advanced.length,1,'advanced section renders');
assert.ok(find(advanced[0],n=>String(n.textContent).includes('Metodă avansată')).length,'advanced points render');

// The quiz renders at most four single-choice items from this chapter.
const quiz=find(panel,n=>n.className==='exam-lesson-quiz');
assert.equal(quiz.length,1,'lesson quiz renders');
const rows=find(quiz[0],n=>n.className==='exam-lesson-quiz-item');
assert.equal(rows.length,4,'quiz uses up to four questions');
for(const row of rows){
 const buttons=find(row,n=>n.className==='exam-quiz-choice');
 assert.equal(buttons.length,4,'four choices per quiz question');
}
// Wrong answer: feedback names the correct choice and explains; buttons lock.
const row1=rows[0];
const buttons1=find(row1,n=>n.className==='exam-quiz-choice');
const feedback1=find(row1,n=>n.className==='exam-lesson-quiz-feedback')[0];
buttons1[0].onclick();
assert.ok(feedback1.textContent.startsWith('Greșit. Răspunsul corect: B. '),'wrong answer names the correct choice');
assert.ok(feedback1.textContent.includes('Explicație pentru q1'),'feedback carries the explanation');
assert.ok(buttons1.every(b=>b.disabled),'choices lock after answering');
assert.ok(buttons1[1].style.cssText.includes('123d22'),'correct choice is highlighted');

// Correct answer: positive feedback with explanation.
const row2=rows[1];
const buttons2=find(row2,n=>n.className==='exam-quiz-choice');
const feedback2=find(row2,n=>n.className==='exam-lesson-quiz-feedback')[0];
buttons2[2].onclick();
assert.ok(feedback2.textContent.startsWith('Corect. Explicație pentru q2'),'correct answer confirms with explanation');

// Retake discards the finished quiz and builds a fresh one.
const retake=find(quiz[0],n=>n.className==='exam-quiz-retake')[0];
retake.onclick();
assert.equal(quiz[0].removed,true,'old quiz is discarded');
const fresh=find(panel,n=>n.className==='exam-lesson-quiz');
assert.equal(fresh.length,1,'a fresh quiz replaces it');
const freshRows=find(fresh[0],n=>n.className==='exam-lesson-quiz-item');
assert.equal(freshRows.length,4,'fresh quiz keeps four questions');
assert.ok(find(freshRows[0],n=>n.className==='exam-quiz-choice').every(b=>!b.disabled),'fresh quiz choices are enabled');

console.log('PASS exam lesson quiz: advanced lesson content renders; interactive per-lesson quiz draws chapter items, locks after answering, names the correct choice with explanation, and retakes cleanly');
