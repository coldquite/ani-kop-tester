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
 'scripts/image-paths.js', 'scripts/question-sets.js', 'scripts/exam/exam-2026-selection.js', 'scripts/study-banks.js'].forEach(run);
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
  assert.equal(resolve('zkouska', id).questions.length, 57);
  assert.equal(resolve('zkouska', id).id, 'exam-all-2026');
  for (const page of ['index.html','overview.html']) {
    const p = new URL(url(page, r.mode, r.id), 'https://example.test/').searchParams;
    assert.equal(resolve(p.get('mode'),p.get('set')).id, id);
    assert.equal(p.get('v'),'exam-2026-p1');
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
assert.equal(examGroup.length, 1);
const ex = resolve('zkouska', null).questions;
assert.equal(ex.length, 57);
assert.equal(sourceCount(banks.zkouska, examGroup[0]), 57);
assert.equal(new Set(ex.map(q=>q.examSource)).size, 57);
assert.deepEqual([7,8,9,10,11,12].map(i=>resolve('zkouska','exam-lecture-'+i).questions.length),[4,16,11,24,0,2]);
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
  assert.equal(r.id,'exam-all-2026');
  assert.equal(r.questions.length,57);
  assert.equal(r.outsideScope,false);
  assert.equal(url('index.html', r.mode, r.id),'index.html?mode=zkouska&set=exam-all-2026&v=exam-2026-p1');
}
assert.equal(resolve('zapocet','exam-lecture-7').id,'midterm');
assert.equal(resolve('zkouska','exam-lecture-11').questions.length,0);
assert.equal(readExam('midterm').length,0);
assert.equal(ex.filter(q=>!!q.answer).length,8);
const auditLines=fs.readFileSync(path.join(root,'docs/exam-scope-audit-2026-12-25.csv'),'utf8').trimEnd().split('\n').slice(1);
assert.equal(auditLines.length,196);
const selectedInAudit=auditLines.filter(line=>/^"[^"]+","vybráno(?:-opraveno)?",/.test(line)).map(line=>line.match(/^"([^"]+)"/)[1]);
assert.deepEqual(selectedInAudit.sort(),Array.from(entries,x=>x.ref).sort());
assert.equal(resolve('unknown', 'exam').questions.length, 0);
for (const file of ['index.html','overview.html']) {
  const html = fs.readFileSync(path.join(root, file), 'utf8');
  assert.ok(html.includes('scripts/study-banks.js') && html.includes('scripts/study-picker.js'));
  assert.ok(!html.includes('<optgroup'));
}
console.log('PASS: 424 unchanged records, 32 original sets, both routes, legacy aliases, four primary credit sources, separate archive, 57 audited exam questions, no active-bank overlap.');
