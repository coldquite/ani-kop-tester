'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const SRS=require('../scripts/srs.js');
const root=path.join(__dirname,'..'),app=fs.readFileSync(path.join(root,'scripts/app.js'),'utf8');
const ctx=vm.createContext({URLSearchParams,location:{search:''}});ctx.window=ctx;
for(const f of ['scripts/questions.js','scripts/exam/exam-questions-converted.js',...Array.from({length:6},(_,i)=>'scripts/ai-generated/lecture-0'+(i+1)+'.js'),'scripts/pdf-prep-questions.js','scripts/reported-questions-2026-11.js','scripts/image-paths.js','scripts/question-sets.js','scripts/exam/wiki-exam-2026.js','scripts/exam/exam-2026-selection.js','scripts/exam/exam-editorial-2026.js','scripts/exam/exam-ai-2026.js','scripts/study-banks.js'])vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),ctx);
const qs=Array.from(ctx.kopStudy.resolve('zkouska',null).questions),hist=Array.from(ctx.kopStudy.resolve('zkouska','exam-all-2026').questions);
const DAY=86400000,MIN=60000,clock={now:Date.UTC(2026,11,25,20)};
class Storage{data=new Map();fail=false;getItem(k){return this.data.has(k)?this.data.get(k):null;}setItem(k,v){if(this.fail)throw Error('quota');this.data.set(k,v);}}
const listeners=()=>{let m=new Map();return {visibilityState:'visible',addEventListener(k,f){(m.get(k)||m.set(k,[]).get(k)).push(f);},removeEventListener(k,f){m.set(k,(m.get(k)||[]).filter(x=>x!==f));},emit(k,props={}){for(const f of m.get(k)||[])f({type:k,...props});}};};
function mount(questions,storage,{mode='zkouska',studyMode='anki',time=clock}={}){
 let handler;let pending=new Map(),seq=0;
 const angular={module:()=>({directive(){},controller(_,args){handler=args.at(-1);}}),forEach(obj,cb){Object.keys(obj||{}).forEach(k=>cb(obj[k],k));}};
 const window={...listeners(),document:listeners(),kopStudy:{route:{mode,questions},studyMode},kopSRS:SRS,localStorage:storage,navigator:{},setTimeout(fn,delay){pending.set(++seq,{fn,delay});return seq;},clearTimeout(k){pending.delete(k);}};
 class DateTime extends Date{static now(){return time.now;}}
 vm.runInNewContext(app,{angular,window,MathJax:{},setTimeout,Date:DateTime});const scope={$evalAsync(fn){fn();},$on(){}};handler(scope);return {scope,window,pending};
}
const flush=()=>new Promise(r=>setImmediate(r));
async function rate(s,grade){s.solve();s.rateAnki(grade);await flush();}
(async()=>{
 const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
 assert.ok(html.includes('(ankiMode ? qu.isCorrect : isCorrect(qu)) && ss'));
 assert.ok(html.includes('!ankiMode && !isCorrect(qu) && ss'));
 assert.ok(html.includes("qu.isCorrect ? 'Správná možnost' : 'Nesprávná možnost'"));
 assert.ok(html.includes("ankiNoCorrect ? 'Žádná z možností není správná.'"));
 const sample={id:'review-mc',question:'Test key',answers:{1:'wrong',2:'right',3:'right2'},correct:{1:0,2:1,3:1}};
 let mental=mount([sample],new Storage());mental.scope.solve();
 assert.equal(mental.scope.ss,true);assert.equal(mental.scope.selection.length,0);
 assert.deepEqual(Array.from(mental.scope.question.filter(x=>x.isCorrect),x=>x.text).sort(),['right','right2']);
 assert.equal(mental.scope.ankiNoCorrect,false);
 let none=mount([{...sample,correct:{1:0,2:0,3:0}}],new Storage());none.scope.solve();assert.equal(none.scope.ankiNoCorrect,true);
 const storage=new Storage(),{scope:s}=mount(qs,storage);
 assert.equal(s.ankiMode,true);assert.equal(s.ankiStats.fresh,149);assert.equal(s.ankiStats.due,0);
 const seen=new Set();
 for(let i=0;i<149;i++){assert.equal(s.completed,false);seen.add(s.questionText);await rate(s,'good');}
 assert.equal(seen.size,149);assert.equal(s.completed,true);assert.equal(s.ankiStats.reviewed,149);assert.equal(s.ankiStats.waiting,149);
 assert.equal(s.totalOK+s.totalErrors+s.totalReviewed,0,'Anki does not increment test score');
 assert.equal(storage.data.size,149);
 const reload=mount(hist,storage);assert.equal(reload.scope.completed,true);assert.equal(reload.scope.ankiStats.reviewed,67);
 clock.now+=DAY;
 reload.window.emit('focus');assert.equal(reload.scope.completed,false);assert.equal(reload.scope.ankiStats.due,67);
 let q=qs[0],one=new Storage(),t=mount([q],one);
 await rate(t.scope,'again');assert.equal(t.scope.completed,true);assert.equal(t.scope.ankiStats.waiting,1);
 clock.now+=10*MIN-1;t.window.emit('focus');assert.equal(t.scope.completed,true);
 clock.now++;t.window.emit('focus');assert.equal(t.scope.completed,false);
 await rate(t.scope,'easy');assert.equal(t.scope.completed,true);assert.equal(t.scope.ankiStats.waiting,1);
 let race=new Storage(),a=mount([q],race),b=mount([q],race);
 a.scope.solve();b.scope.solve();a.scope.rateAnki('good');await flush();b.scope.rateAnki('easy');await flush();
 let record=JSON.parse(race.getItem(SRS.keyFor('zkouska',q)));
 assert.equal(record.reviews,1);assert.equal(record.lastGrade,'good');assert.equal(b.scope.completed,true);assert.match(b.scope.ankiWarning,/jiný panel/);
 let fail=new Storage(),f=mount([q],fail);f.scope.solve();fail.fail=true;f.scope.rateAnki('good');await flush();assert.equal(f.scope.completed,false);assert.equal(f.scope.ss,true);assert.match(f.scope.ankiWarning,/nelze uložit/);assert.equal(fail.data.size,0);
 fail.fail=false;f.scope.rateAnki('good');await flush();assert.equal(f.scope.completed,true);
 let corrupt=new Storage();corrupt.data.set(SRS.keyFor('zkouska',q),'{');let invalid=mount([q],corrupt);assert.equal(invalid.scope.completed,true);assert.equal(invalid.scope.ankiStats.invalid,1);assert.equal(corrupt.getItem(SRS.keyFor('zkouska',q)),'{');
 let normalStore=new Storage(),normal=mount([q],normalStore,{studyMode:'normal'});normal.scope.solve();assert.equal(normal.scope.ankiMode,false);assert.equal(normalStore.data.size,0);
 let source=Array.from(ctx.kopStudy.resolve('zapocet','midterm').questions);let credit=mount(source.slice(0,1),storage,{mode:'zapocet'});
 await rate(credit.scope,'hard');assert.equal(credit.scope.completed,true);assert.ok(storage.getItem(SRS.keyFor('zapocet',source[0])));
 const loadRoute=(search,pref)=>{let mem=new Storage();if(pref)mem.setItem('ani-kop:study-mode:v1',pref);const c=vm.createContext({URLSearchParams,location:{search},localStorage:mem});c.window=c;
  for(const name of ['scripts/questions.js','scripts/exam/exam-questions-converted.js',...Array.from({length:6},(_,i)=>'scripts/ai-generated/lecture-0'+(i+1)+'.js'),'scripts/pdf-prep-questions.js','scripts/reported-questions-2026-11.js','scripts/image-paths.js','scripts/question-sets.js','scripts/exam/wiki-exam-2026.js','scripts/exam/exam-2026-selection.js','scripts/exam/exam-editorial-2026.js','scripts/exam/exam-ai-2026.js','scripts/study-banks.js'])vm.runInContext(fs.readFileSync(path.join(root,name),'utf8'),c);return c.kopStudy;};
 const ankiRoute=loadRoute('?mode=zkouska&study=anki','normal');
 assert.equal(ankiRoute.studyMode,'anki');assert.match(ankiRoute.url('overview.html','zkouska','exam-ai-lecture-11'),/study=anki/);
 assert.match(ankiRoute.url('index.html','zkouska','exam-all-2026','normal'),/study=normal/);
 const normalRoute=loadRoute('?mode=zkouska&study=normal','anki');
 assert.equal(normalRoute.studyMode,'normal');const next=normalRoute.url('overview.html','zkouska','exam-ai-lecture-11');
 assert.match(next,/study=normal/);assert.equal(loadRoute(next.slice(next.indexOf('?')),'anki').studyMode,'normal');
 console.log('PASS: full 149-card Anki controller session; reload/topic persistence; due wake, no score skew; stale/double write; storage failure/corruption; isolated credit; normal no SRS writes; route continuity.');
})().catch(err=>{console.error(err);process.exitCode=1;});
