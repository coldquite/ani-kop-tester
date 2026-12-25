'use strict';
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const crypto = require('node:crypto');
const assert = require('node:assert/strict');
const root = path.join(__dirname, '..');
const ctx = vm.createContext({ URLSearchParams, location: {search: ''} });
ctx.window = ctx;
const run = file => vm.runInContext(fs.readFileSync(path.join(root, file), 'utf8'), ctx, {filename: file});
['scripts/questions.js', 'scripts/exam/exam-questions-converted.js',
 ...Array.from({length:6}, (_, i) => 'scripts/ai-generated/lecture-0' + (i + 1) + '.js'),
 'scripts/pdf-prep-questions.js', 'scripts/reported-questions-2026-11.js',
 'scripts/image-paths.js', 'scripts/question-sets.js', 'scripts/exam/wiki-exam-2026.js', 'scripts/exam/exam-2026-selection.js', 'scripts/exam/exam-editorial-2026.js', 'scripts/exam/exam-ai-2026.js', 'scripts/study-banks.js'].forEach(run);
const {resolve, banks, sourceCount, url} = ctx.kopStudy;
const primary = banks.zapocet.groups;
const outside = banks.zapocet.outside.sets.map(s => s.id);
const primaryIds = primary.flatMap(g => g.sets.map(s => s.id));
const credit = [...primaryIds, ...outside];
assert.equal(primary.length, 4);
assert.deepEqual(Array.from(primary, g => sourceCount(banks.zapocet,g)), [98,34,125,15]);
assert.deepEqual(Array.from(primary[0].sets, s => s.id), ['midterm','lecture-1','lecture-2','lecture-3','lecture-4','lecture-5','lecture-6']);
assert.deepEqual(Array.from(outside), ['second','current','archive','all','lecture-7','lecture-8','lecture-9','lecture-10','lecture-11','lecture-12']);
const primaryQuestions = primaryIds.flatMap(id => Array.from(resolve('zapocet',id).questions));
assert.equal(new Set(primaryQuestions).size,272);
for (const id of primaryIds) assert.equal(resolve('zapocet',id).outsideScope,false);
for (const id of outside) assert.equal(resolve('zapocet',id).outsideScope,true);
assert.equal(credit.length, 32);
assert.equal(new Set(credit).size, credit.length);
const canonical = ['all', 'ai-all', 'pdf-all', ...Object.keys(ctx.reportedQuestionSets)];
assert.deepEqual(canonical.map(id => resolve('zapocet', id).questions.length), [250,125,15,14,9,11]);
const all = canonical.flatMap(id => Array.from(resolve('zapocet', id).questions));
assert.equal(new Set(all).size, 424);
// Fingerprint of all records and ordered memberships on master a69816f, including image fallbacks.
const ordered = [...credit].sort().map(id => [id, ctx.kopQuestionSets.getQuestions(id)]);
const hash = crypto.createHash('sha256').update(JSON.stringify(ordered)).digest('hex');
assert.equal(hash, '2670f0ca6f354106302e03af6a51ec0417cd0f1463a07297996f7a0ec58cea0e');
for (const id of credit) {
  const r = resolve('zapocet', id);
  assert.equal(r.id, id);
  assert.deepEqual(r.questions, ctx.kopQuestionSets.getQuestions(id));
  assert.equal(resolve(null,id).id, id);
  assert.equal(resolve('zkouska', id).questions.length, 149);
  assert.equal(resolve('zkouska', id).id, 'exam-combined-all-2026');
  for (const page of ['index.html','overview.html']) {
    const p = new URL(url(page, r.mode, r.id), 'https://example.test/').searchParams;
    assert.equal(resolve(p.get('mode'),p.get('set')).id, id);
    assert.equal(p.get('v'),'anki-2026-1');
  }
}
assert.equal(resolve(null, 'assessment').id, 'midterm');
assert.equal(resolve(null, 'exam').id, 'second');
assert.equal(resolve(null, 'exam').questions.length, 110);
assert.equal(resolve(null, 'exam').outsideScope, true);
assert.equal(resolve(null, null).questions.length, 98);
assert.equal(resolve(null, 'broken').id, 'midterm'); // historical default
assert.equal(resolve('zapocet', 'lecture-11').questions.length, 0);
const examGroup = banks.zkouska.groups;
assert.equal(examGroup.length,3);
assert.deepEqual(Array.from(examGroup,g=>g.id),['exam-combined','exam-historical','exam-ai']);
assert.deepEqual(Array.from(examGroup,g=>sourceCount(banks.zkouska,g)),[149,67,82]);
const combined=resolve('zkouska',null).questions;
assert.equal(combined.length,149);
assert.equal(new Set(combined.map(q=>q.id)).size,149);
assert.deepEqual([7,8,9,10,11,12].map(i=>resolve('zkouska','exam-combined-lecture-'+i).questions.length),[20,24,23,34,21,27]);
const merged = resolve('zkouska','exam-all-2026').questions;
const ex = ctx.kopExamSets.getQuestions('exam-all-2026');
assert.equal(ex.length, 57);
assert.equal(merged.length, 67);
assert.equal(new Set(merged.map(q=>q.id)).size,67);
assert.equal(sourceCount(banks.zkouska, examGroup[1]),67);
assert.equal(new Set(ex.map(q=>q.examSource)).size,57);
assert.deepEqual([7,8,9,10,11,12].map(i=>resolve('zkouska','exam-lecture-'+i).questions.length),[5,11,13,23,0,15]);
assert.deepEqual(new Set(merged),new Set(examGroup[1].sets.slice(1).flatMap(s=>resolve('zkouska',s.id).questions)));
for (const set of examGroup[1].sets) {
  const historical=resolve('zkouska',set.id.replace(/^exam-/, 'wiki-'));
  assert.equal(historical.id,set.id);
  assert.deepEqual(historical.questions,resolve('zkouska',set.id).questions);
}
const active = new Set(primaryQuestions);
const activeSignatures = new Set(primaryQuestions.map(q=>JSON.stringify([q.question,q.answers||null])));
const {entries,sourceRecord,getQuestions:readExam}=ctx.kopExamSets;
assert.equal(entries.length, 57);
for(const q of ex) {
  const item=entries.find(x=>x.ref===q.examSource), original=sourceRecord(q.examSource);
  assert.ok(original);
  assert.equal(q.question, original.question);
  assert.deepEqual(q.answers, original.answers);
  assert.ok(!active.has(original), q.examSource+' overlaps active credit');
  assert.ok(!activeSignatures.has(JSON.stringify([q.question,q.answers||null])), q.examSource+' duplicates active credit');
  assert.ok(!q.aiNote);
  assert.equal(q.correct && JSON.stringify(q.correct), original.correct && JSON.stringify(item.correct || original.correct));
  assert.equal(q.answer,item.answer === undefined ? original.answer : item.answer);
  assert.ok(q.examLecture>=7 && q.examLecture<=12);
  assert.ok(!q.image && !q.answerImage);
  assert.ok(q.note.includes(q.examSource));
}
assert.deepEqual(Array.from(entries.filter(x=>x.answer||x.correct), x=>x.ref).sort(), ['A47','A50','A54','A56','A66','A67','E64'].sort());
for (const value of ['assessment','exam','lecture-11','unknown',null]) {
  const r = resolve('zkouska', value);
  assert.equal(r.id,'exam-combined-all-2026');
  assert.equal(r.questions.length,149);
  assert.equal(r.outsideScope,false);
  assert.equal(url('index.html', r.mode, r.id),'index.html?mode=zkouska&set=exam-combined-all-2026&v=anki-2026-1');
}
assert.equal(resolve('zapocet','exam-lecture-7').id,'midterm');
assert.equal(resolve('zkouska','exam-lecture-11').questions.length,0);
assert.equal(readExam('midterm').length,0);
const wikiSet=ctx.kopWikiExamSets.getQuestions('wiki-all-2026');
const editorial=ctx.kopExamEditorial;
const raw=ex.concat(wikiSet);
assert.equal(raw.length,109);
assert.equal(Object.keys(editorial.excluded).length,42);
assert.equal(Object.keys(editorial.corrections).length,19);
assert.deepEqual(Array.from(merged,q=>q.examSource),Array.from(raw.filter(q=>!Object.hasOwn(editorial.excluded,q.examSource)),q=>q.examSource));
assert.equal(merged.filter(q=>q.selfCheckOnly).length,13);
assert.equal(new Set(merged.map(q=>q.examSource)).size,67);
for(const q of merged) {
  const prior=raw.find(r=>r.examSource===q.examSource);
  assert.ok(prior);
  assert.deepEqual(q.correct,prior.correct);
  assert.equal(q.examLecture,prior.examLecture);
  assert.equal(q.id,prior.id);
  assert.ok(q.note.startsWith(prior.note));
  assert.ok(!q.aiNote && !activeSignatures.has(JSON.stringify([q.question,q.answers||null])));
  const correction=editorial.corrections[q.examSource];
  if(correction) {
    assert.ok(q.note.includes(correction.reason));
    if(correction.answers)for(const [k,v] of Object.entries(correction.answers))assert.equal(q.answers[k],v);
    if(correction.question)assert.equal(q.question,correction.question);
    if(correction.answer)assert.equal(q.answer,correction.answer);
  } else assert.equal(q,prior);
}
const reviewRows=fs.readFileSync(path.join(root,'docs/exam-editorial-audit-2026-12-25.md'),'utf8').split(/\n/).filter(x=>x.startsWith('| `'));
assert.equal(reviewRows.length,109);
assert.equal(reviewRows.filter(x=>x.includes('| Vyřazeno |')).length,42);
assert.equal(reviewRows.filter(x=>x.includes('| Upřesněno |')).length,19);
assert.deepEqual(reviewRows.map(x=>x.split('`')[1]).sort(),Array.from(raw,q=>q.examSource).sort());
const ai=ctx.kopExamAI.getQuestions('exam-ai-all-2026');
assert.equal(ai.length,82);
assert.equal(new Set(ai.map(q=>q.id)).size,82);
assert.deepEqual(combined,merged.concat(ai));
assert.deepEqual([7,8,9,10,11,12].map(i=>resolve('zkouska','exam-ai-lecture-'+i).questions.length),[15,13,10,11,21,12]);
const seen=new Set(raw.map(q=>JSON.stringify([q.question,q.answers||null])).concat(primaryQuestions.map(q=>JSON.stringify([q.question,q.answers||null]))));
for(const q of ai){
  const signature=JSON.stringify([q.question,q.answers||null]);
  assert.ok(!seen.has(signature),q.id);seen.add(signature);
  assert.equal(q.examOrigin,'ai');
  assert.equal(q.sourceKind,'ai');
  assert.ok(q.note.includes('AI podle přednášek 2026') && q.note.includes('nikoli historické ani oficiální zadání'));
  const entry=ctx.kopExamAI.entries.find(e=>'exam-ai-'+e.id===q.id);
  assert.equal(q.question,entry.question);
  if(entry.format==='multiple'){
    assert.deepEqual(Array.from(Object.keys(q.correct)),Array.from(Object.keys(q.answers)));
    assert.deepEqual(Object.keys(q.correct).filter(k=>q.correct[k]===1).map(Number),Array.from(entry.correct));
    assert.deepEqual(Array.from(Object.values(q.answers)),Array.from(entry.answers));
  } else {assert.equal(q.answer,entry.explanation);assert.ok(!q.answers&&!q.correct);}
}
assert.ok(ai.some(q=>q.correct&&Object.values(q.correct).every(v=>v===0)));
assert.ok(ai.some(q=>q.correct&&Object.values(q.correct).every(v=>v===1)));
assert.ok(merged.every(q=>!q.examOrigin));
const wiki=ctx.kopWikiExamSets;
assert.equal(wikiSet.length,wiki.entries.length);
assert.equal(wikiSet.length,52);
assert.equal(wikiSet.filter(q=>q.selfCheckOnly).length,33);
assert.equal(wikiSet.filter(q=>q.sourceKind==='credit').length,1);
assert.equal(new Set(wikiSet.map(q=>q.id)).size,wikiSet.length);
const sig = q => JSON.stringify([q.question,q.answers||null]);
const examSignatures=new Set(ex.map(sig));
let wikiSignatures=new Set();
const byP = [7,8,9,10,11,12].map(i=>wiki.getQuestions('wiki-lecture-'+i).length);
assert.equal(byP.reduce((a,b)=>a+b,0),wikiSet.length);
assert.deepEqual(byP,[1,2,5,9,0,35]);
for (const q of wikiSet) {
  assert.ok(!activeSignatures.has(sig(q)),'overlap with credit '+q.id);
  assert.ok(!examSignatures.has(sig(q)),'overlap with upstream exam '+q.id);
  assert.ok(!wikiSignatures.has(sig(q)),'repeated Wiki question '+q.id);
  wikiSignatures.add(sig(q));
  assert.ok(q.examLecture>=7 && q.examLecture<=12 && q.wikiSources.length);
  assert.ok(!q.aiNote && !q.image && !q.answerImage);
  assert.ok(q.note.includes('Rozsah 2026') && q.note.includes('Původ, audit a licence'));
  if(q.selfCheckOnly) {assert.ok(q.answer); assert.ok(!q.correct && !q.answers);}
  else {assert.ok(q.correct && q.answers); assert.deepEqual(Object.keys(q.correct),Object.keys(q.answers)); for(const v of Object.values(q.correct)) assert.ok(v===0||v===1);}
}
assert.ok(wikiSet.some(q=>q.selfCheckOnly));
assert.ok(wikiSet.some(q=>q.correct && Object.values(q.correct).every(v=>v===0)));
for(const group of examGroup) for(const set of group.sets){
  const resolved=resolve('zkouska',set.id); assert.equal(resolved.id,set.id);
  assert.equal(resolve('zapocet',set.id).id,'midterm');
  for(const page of ['index.html','overview.html']){const q=new URL(url(page,'zkouska',set.id),'https://example.test/').searchParams;assert.equal(resolve(q.get('mode'),q.get('set')).id,set.id);}
}
assert.equal(wiki.getQuestions('exam-all-2026').length,0);
assert.equal(wiki.getQuestions('midterm').length,0);
const sourceRows=fs.readFileSync(path.join(root,'docs/wiki-exam-source-audit-2026-12-25.csv'),'utf8').trim().split(/\r?\n/).slice(1);
assert.equal(sourceRows.length,86);
assert.equal(new Set(sourceRows.map(r=>r.split(',')[1])).size,68);
const taskRows=fs.readFileSync(path.join(root,'docs/wiki-exam-task-audit-2026-12-25.csv'),'utf8').trim().split(/\r?\n/).slice(1);
assert.equal(new Set(taskRows.map(r=>r.split(',')[0])).size,68);

assert.equal(ex.filter(q=>!!q.answer).length,8);
const onlineRows=fs.readFileSync(path.join(root,'docs/wiki-online-source-audit-2026-12-25.csv'),'utf8').trim().split(/\r?\n/).slice(1);
assert.equal(onlineRows.length,120);
const auditLines=fs.readFileSync(path.join(root,'docs/exam-scope-audit-2026-12-25.csv'),'utf8').trimEnd().split('\n').slice(1);
assert.equal(auditLines.length,196);
const selectedInAudit=auditLines.filter(line=>/^"[^"]+","vybráno(?:-opraveno)?",/.test(line)).map(line=>line.match(/^"([^"]+)"/)[1]);
assert.deepEqual(selectedInAudit.sort(),Array.from(entries,x=>x.ref).sort());
assert.equal(resolve('unknown', 'exam').questions.length, 0);
assert.ok(url('overview.html','zkouska','exam-ai-lecture-11','anki').includes('study=anki'));
assert.ok(url('index.html','zapocet','midterm','normal').includes('study=normal'));
for (const file of ['index.html','overview.html']) {
  const html = fs.readFileSync(path.join(root, file), 'utf8');
  assert.ok(html.includes('scripts/study-banks.js') && html.includes('scripts/study-picker.js'));
  assert.ok(!html.includes('<optgroup'));
}
console.log(`PASS: 424 unchanged records, 32 original sets, both routes, legacy aliases, four primary credit sources, separate archive, 109 archived source cards preserved; 67 active after 42 exclusions and 19 clarifications, 82 distinct AI cards, 149 combined; old Wiki links enter historical topic, no active-bank overlap.`);
