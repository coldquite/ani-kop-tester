'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const s = require('../scripts/srs.js');
const root = path.join(__dirname, '..');
const ctx = vm.createContext({URLSearchParams, location:{search:''}});
ctx.window = ctx;
for (const name of ['scripts/questions.js','scripts/exam/exam-questions-converted.js',
    ...Array.from({length:6}, (_, i) => 'scripts/ai-generated/lecture-0'+(i+1)+'.js'),
    'scripts/pdf-prep-questions.js','scripts/reported-questions-2026-11.js','scripts/image-paths.js',
    'scripts/question-sets.js','scripts/exam/wiki-exam-2026.js','scripts/exam/exam-2026-selection.js',
    'scripts/exam/exam-editorial-2026.js','scripts/exam/exam-ai-2026.js','scripts/study-banks.js','scripts/srs.js']) {
    vm.runInContext(fs.readFileSync(path.join(root,name),'utf8'),ctx,{filename:name});
}
assert.equal(typeof ctx.kopSRS.makeStore,'function');
const {resolve, banks} = ctx.kopStudy;
const credit = ['all','ai-all','pdf-all',...Object.keys(ctx.reportedQuestionSets)]
    .flatMap(id=>Array.from(resolve('zapocet',id).questions));
const exam = Array.from(resolve('zkouska',null).questions);
const c = s.deck('zapocet',credit), e = s.deck('zkouska',exam);
assert.equal(c.length,424);
assert.equal(e.length,149);
const modes = new Map([['zkouska',e],['zapocet',c]]);
let memberships = 0;
for (const [mode,whole] of modes) {
    const keys = new Map(whole.map(card => [card.key,card.question]));
    assert.equal(keys.size,whole.length);
    const groups = banks[mode].groups.concat(mode === 'zapocet' ? [banks[mode].outside] : []);
    for (const group of groups) for (const set of group.sets) {
        const qs = Array.from(resolve(mode,set.id).questions);
        const ds = s.deck(mode,qs);
        assert.equal(ds.length,qs.length,set.id);
        for (const {key,question} of ds) {
            assert.ok(keys.has(key),mode+':'+set.id);
            assert.equal(s.keyFor(mode,question),s.keyFor(mode,keys.get(key)));
            memberships++;
        }
    }
}
const q = {question:'Test?',answers:{1:'A',2:'B'},correct:{1:1,2:0},answerImage:'a.png',image:'b.png'};
const reordered = {...q,answers:{1:'B',2:'A'},note:'nová poznámka',correct:{1:0,2:1},answer:'opravený klíč'};
const legacyKey = s.keyFor('zapocet',q);
assert.equal(s.keyFor('zapocet',reordered),legacyKey);
assert.notEqual(s.keyFor('zkouska',q),legacyKey);
assert.notEqual(s.keyFor('zapocet',{...q,image:'different.png'}),legacyKey);
assert.notEqual(s.keyFor('zapocet',{...q,answers:{1:'C',2:'A'}}),legacyKey);
assert.notEqual(s.keyFor('zapocet',{...q,question:'Jiný text'}),legacyKey);
assert.equal(s.keyFor('zapocet',{...q,id:'A/b'}),s.keyFor('zapocet',{question:'Opraveno',id:'A/b'}));
assert.equal(s.deck('zapocet',[q,q,reordered]).length,1);
assert.throws(()=>s.keyFor('invalid',q));
assert.throws(()=>s.keyFor('zkouska',{}));
const DAY = 86400000, M = 60000, t = 1798243200000;
assert.deepEqual(s.grades,['again','hard','good','easy']);
for (let old=-1;old<=5;old++) for (const g of s.grades) {
    const n = [1,3,7,14,30,60];
    const expected = g==='again' ? -1 : g==='hard' ? old : Math.min(5,old+(g==='good'?1:2));
    const interval = expected<0 ? (g==='again'?10:30)*M : n[expected]*DAY;
    const p = s.plan({level:old},g,t);
    assert.equal(p.level,expected); assert.equal(p.delta,interval); assert.equal(p.dueAt,t+interval);
    assert.ok(p.label);
    if (old===-1) assert.deepEqual(s.plan(null,g,t),p);
}
assert.equal(s.plan(null,'again',t).label,'10 min');
assert.equal(s.plan(null,'good',t).label,'1 den');
assert.throws(()=>s.plan(null,'garbage',t));
assert.throws(()=>s.plan({level:-5},'again',t));
assert.throws(()=>s.plan(null,'good',-1));
assert.throws(()=>s.plan(null,'good',Number.MAX_SAFE_INTEGER));
class MemoryStorage {
    data = new Map();
    getItem(k) { return this.data.has(k) ? this.data.get(k) : null; }
    setItem(k,v) { this.data.set(k,String(v)); }
}
class FakeLocks {
    tail = new Map();
    calls = [];
    request(key, opts, act) {
        assert.equal(opts.mode,'exclusive');
        this.calls.push(key);
        const result = (this.tail.get(key)||Promise.resolve()).then(act);
        this.tail.set(key,result.catch(()=>{}));
        return result;
    }
}
async function run() {
    const storage = new MemoryStorage(), locks = new FakeLocks();
    const A = s.makeStore({storage,locks}), B = s.makeStore({storage,locks});
    const [qa,qb,qc,qd] = e, four = [qa,qb,qc,qd];
    const key = qa.key;
    assert.deepEqual(A.read(key),{ok:true,record:null,token:null});
    assert.equal(s.snapshot(e,A,t).fresh.length,149); // no artificial daily limit
    const [one,two] = await Promise.all([A.grade(key,null,'again',t), B.grade(key,null,'easy',t)]);
    assert.deepEqual([one.status,two.status].sort(),['saved','stale']);
    assert.equal(B.read(key).record.reviews,1);
    assert.equal(B.read(key).record.lapses,1);
    assert.equal(B.read(key).record.lastGrade,'again');
    const due = t+10*M;
    let card = B.read(key);
    assert.ok(typeof card.token === 'string');
    assert.equal(card.record.dueAt,due);
    const different = await Promise.all([A.grade(qb.key,null,'good',t), B.grade(qc.key,null,'hard',t)]);
    assert.ok(different.every(x=>x.status==='saved'));
    let snap = s.snapshot(four,A,due-1);
    assert.deepEqual(snap.fresh.map(x=>x.key),[qd.key]);
    assert.deepEqual(snap.waiting.map(x=>x.key),[qa.key,qc.key,qb.key]);
    assert.equal(snap.due.length,0);
    assert.equal(snap.nextDue,due);
    assert.equal(snap.reviewed,3);
    snap = s.snapshot(four,B,due);
    assert.deepEqual(snap.due.map(x=>x.key),[qa.key]);
    assert.equal(snap.due[0].token,card.token);
    assert.equal(snap.nextDue,t+30*M);
    snap = s.snapshot([qb,qd,qc,qa],B,t+2*DAY);
    assert.deepEqual(snap.due.map(x=>x.key),[qa.key,qc.key,qb.key]);
    assert.equal(snap.nextDue,null);
    assert.equal((await B.grade(key,card.token,'easy',due)).record.dueAt,due+3*DAY);
    assert.equal((await A.grade(key,card.token,'again',due)).status,'stale');
    assert.equal(B.read(key).record.reviews,2);
    assert.equal(locks.calls.length,6);
    assert.equal(A.read(s.keyFor('zapocet',qa.question)).record,null);
    const reloaded = s.makeStore({storage});
    assert.deepEqual(reloaded.read(key),B.read(key));
    assert.equal((await reloaded.grade(key,null,'hard',t)).status,'stale');

    const dirty = qd.key, keep = storage.getItem(key);
    for (const raw of ['','not json','[]','null',JSON.stringify({...A.read(key).record,version:2}),
        JSON.stringify({...A.read(key).record,dueAt:-5}),JSON.stringify({...A.read(key).record,level:99}),
        JSON.stringify({...A.read(key).record,reviews:0}),JSON.stringify({...A.read(key).record,lapses:20})]) {
        storage.setItem(dirty,raw);
        assert.equal(A.read(dirty).ok,false);
        assert.equal((await A.grade(dirty,raw,'good',t)).status,'error');
        assert.equal(storage.getItem(dirty),raw);
        snap = s.snapshot(four,A,t);
        assert.deepEqual(snap.invalid.map(i=>i.key),[dirty]);
        assert.equal(snap.fresh.length,0);
        assert.equal(snap.reviewed,3);
    }
    assert.equal(storage.getItem(key),keep);
    assert.equal(A.read('unrelated').ok,false);
    assert.equal((await A.grade('unrelated',null,'good',t)).status,'error');
    assert.equal(storage.getItem('unrelated'),null);
    const denied = s.makeStore({storage:{getItem(){throw Error('disabled')},setItem(){throw Error('disabled')}}});
    assert.equal(denied.read(key).ok,false);
    assert.equal((await denied.grade(key,null,'again',t)).status,'error');
    const quota = s.makeStore({storage:{getItem:k=>storage.getItem(k),setItem(){throw Error('quota')}}});
    assert.equal((await quota.grade(key,keep,'again',t)).status,'error');
    assert.equal(storage.getItem(key),keep);
    assert.equal((await s.makeStore({storage:{getItem:()=>null,setItem(){}}}).grade(key,null,'good',t)).status,'error');
    const noLocks = s.makeStore({storage,locks:{request(){throw Error('lock denied')}}});
    assert.equal((await noLocks.grade(key,keep,'again',t)).status,'error');
    assert.equal(storage.getItem(key),keep);
    assert.equal((await reloaded.grade(key,keep,'bad',t)).status,'error');
    assert.equal((await reloaded.grade(key,keep,'again',Number.MAX_SAFE_INTEGER)).status,'error');
    assert.equal(storage.getItem(key),keep);
    assert.equal(s.snapshot([],A,t).nextDue,null);
    console.log('SRS: 424 legacy + 149 exam unique; '+memberships+' set memberships; 28 scheduling transitions, reload, stale/parallel grading, storage failures and due queues passed.');
}
run().catch(e=>{ console.error(e);process.exitCode=1;});
