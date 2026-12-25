'use strict';
const fs=require('node:fs');const path=require('node:path');const vm=require('node:vm');const assert=require('node:assert/strict');
const src=fs.readFileSync(path.join(__dirname,'../scripts/app.js'),'utf8');
function controller(questions){
 let handler; const angular={module:()=>({directive(){},controller(_,args){handler=args.at(-1);}}),forEach(obj,cb){Object.keys(obj||{}).forEach(k=>cb(obj[k],k));}};
 const window={kopStudy:{route:{questions}}};vm.runInNewContext(src,{angular,window,MathJax:{},setTimeout});const scope={};handler(scope);return {scope,window};
}
const falseOnly={question:'Žádný výrok neplatí',answers:{1:'A',2:'B'},correct:{1:0,2:0}};
let {scope:s,window:w}=controller([falseOnly]);
assert.equal(s.completed,false);s.next();assert.equal(s.completed,false);s.solve();s.solve();assert.equal(s.totalOK,1);s.next();s.next();assert.equal(s.completed,true);assert.equal(s.total,0);assert.equal(w.onbeforeunload,null);s.restart();assert.equal(s.completed,false);assert.equal(s.totalOK,0);
({scope:s}=controller([{question:'Otevřená',answer:'Odpověď'}]));s.nextOK();assert.equal(s.totalOK,0);s.solve();s.nextOK();s.nextOK();assert.equal(s.completed,true);assert.equal(s.totalOK,1);
({scope:s}=controller([{question:'Sebekontrola',answer:'Předpoklad',selfCheckOnly:true}]));s.solve();s.nextOK();s.nextWrong();assert.equal(s.completed,false);assert.equal(s.totalOK+s.totalErrors,0);s.nextSelfCheck();s.nextSelfCheck();assert.equal(s.completed,true);assert.equal(s.totalReviewed,1);assert.equal(s.totalOK+s.totalErrors,0);s.restart();assert.equal(s.totalReviewed,0);
({scope:s}=controller([{question:'Správná volba',answers:{1:'Ano'},correct:{1:1}}]));s.solve();assert.equal(s.totalErrors,1);s.next();s.toggleSelection(s.question[0]);s.solve();s.next();assert.equal(s.completed,true);assert.equal(s.totalOK,1);
({scope:s}=controller([]));assert.equal(s.completed,true);assert.equal(s.total,0);
console.log('PASS: closed session, all-false question, manual open question, unscored self-check, retry, restart and empty selection.');
