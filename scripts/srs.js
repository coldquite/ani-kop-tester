/* Local spaced repetition, not the Anki/FSRS algorithm. Standalone and clock-injectable. */
(function (root, build) {
    'use strict';
    const api = build();
    if (typeof module !== 'undefined' && module.exports) module.exports = api;
    else root.kopSRS = api;
})(typeof window !== 'undefined' ? window : globalThis, function () {
    'use strict';
    const PREFIX = 'ani-kop:srs:v1:';
    const MINUTE = 60000, DAY = 1440 * MINUTE;
    const days = [1, 3, 7, 14, 30, 60];
    const grades = Object.freeze(['again', 'hard', 'good', 'easy']);
    const validMode = mode => mode === 'zapocet' || mode === 'zkouska';
    const time = n => Number.isSafeInteger(n) && n >= 0;
    const levelOk = n => Number.isInteger(n) && n >= -1 && n < days.length;
    const validKey = key => typeof key === 'string' && key.startsWith(PREFIX) &&
        /^(zapocet|zkouska):(id|legacy):.+$/.test(key.slice(PREFIX.length));

    function identity(q) {
        if (!q || typeof q !== 'object') throw new TypeError('Chybí otázka.');
        if ((typeof q.id === 'string' && q.id.length) || Number.isSafeInteger(q.id)) {
            return {kind: 'id', value: String(q.id)};
        }
        if (typeof q.question !== 'string' || !q.question) throw new TypeError('Otázka nemá text ani ID.');
        // Display order, corrected keys/solutions, source labels and notes are NOT identity.
        return {kind: 'legacy', value: JSON.stringify([q.question, Object.values(q.answers || {}).sort(),
            q.imageGithub || q.image || null, q.answerImageGithub || q.answerImage || null])};
    }

    // Compact deterministic identifier for old questions with no persistent ID.
    // The full identity is compared by deck() before deduplicating within a deck.
    function fingerprint(s) {
        let a = 0x811c9dc5, b = 5381;
        for (let i = 0; i < s.length; i++) {
            const c = s.charCodeAt(i);
            a = Math.imul(a ^ c, 16777619);
            b = Math.imul(b, 33) ^ c;
        }
        return (a >>> 0).toString(36) + '.' + (b >>> 0).toString(36);
    }

    function buildKey(mode, id) {
        if (!validMode(mode)) throw new TypeError('Neznámý režim kurzu.');
        return PREFIX + mode + ':' + id.kind + ':' +
            (id.kind === 'id' ? encodeURIComponent(id.value) : fingerprint(id.value));
    }

    function keyFor(mode, q) { return buildKey(mode, identity(q)); }

    function deck(mode, questions) {
        if (!validMode(mode)) throw new TypeError('Neznámý režim kurzu.');
        const seen = new Map(), result = [];
        for (const question of questions) {
            const ident = identity(question), key = buildKey(mode, ident);
            if (seen.has(key)) {
                if (seen.get(key) !== ident.value) throw new Error('Dvě různé otázky mají stejný klíč.');
                continue;
            }
            seen.set(key, ident.value);
            result.push({key, question});
        }
        return result;
    }

    function plan(record, grade, now = Date.now()) {
        const old = record === null ? -1 : record && record.level;
        if (!levelOk(old) || !grades.includes(grade) || !time(now)) throw new TypeError('Neplatné hodnocení nebo čas.');
        const level = grade === 'again' ? -1 : grade === 'hard' ? old :
            Math.min(days.length - 1, old + (grade === 'easy' ? 2 : 1));
        const minutes = level === -1 ? (grade === 'again' ? 10 : 30) : null;
        const delta = minutes === null ? days[level] * DAY : minutes * MINUTE;
        const dueAt = now + delta;
        if (!time(dueAt)) throw new TypeError('Neplatný termín opakování.');
        const n = days[level];
        const label = minutes !== null ? minutes + ' min' : n + (n === 1 ? ' den' : n < 5 ? ' dny' : ' dní');
        return {level, delta, label, dueAt};
    }

    function validRecord(r) {
        return !!r && r.version === 1 && levelOk(r.level) && Number.isSafeInteger(r.reviews) &&
            r.reviews >= 1 && Number.isSafeInteger(r.lapses) && r.lapses >= 0 && r.lapses <= r.reviews &&
            time(r.lastAt) && time(r.dueAt) && r.dueAt > r.lastAt && grades.includes(r.lastGrade);
    }

    function makeStore({storage, locks} = {}) {
        function read(key) {
            if (!validKey(key)) return {ok:false, error:'Neplatný klíč otázky.'};
            let token;
            try { token = storage.getItem(key); }
            catch (_) { return {ok:false, error:'Místní úložiště není dostupné.'}; }
            if (token === null) return {ok:true, record:null, token:null};
            try {
                const record = JSON.parse(token);
                if (typeof token !== 'string' || !validRecord(record)) throw new Error();
                return {ok:true, record, token};
            } catch (_) { return {ok:false, error:'Uložený záznam je poškozený. Nezměnili jsme ho.'}; }
        }

        // Snapshot + token is from the moment the card was shown. Both comparison and write
        // take place in the same exclusive per-card Web Lock, or one synchronous fallback task.
        async function grade(key, expectedToken, rating, now = Date.now()) {
            if (!validKey(key) || !grades.includes(rating) || !time(now) ||
                !(expectedToken === null || typeof expectedToken === 'string')) {
                return {status:'error', error:'Neplatné hodnocení.'};
            }
            function save() {
                const current = read(key);
                if (!current.ok) return {status:'error', error:current.error};
                if (current.token !== expectedToken) return {status:'stale', record:current.record};
                const old = current.record, result = plan(old, rating, now);
                const record = {version:1, level:result.level, reviews:(old ? old.reviews : 0) + 1,
                    lapses:(old ? old.lapses : 0) + (rating === 'again' ? 1 : 0),
                    lastAt:now, dueAt:result.dueAt, lastGrade:rating};
                if (!validRecord(record)) return {status:'error', error:'Neplatný záznam.'};
                const raw = JSON.stringify(record);
                try {
                    storage.setItem(key, raw);
                    if (storage.getItem(key) !== raw) throw new Error();
                } catch (_) { return {status:'error', error:'Hodnocení se nepodařilo uložit nebo ověřit.'}; }
                return {status:'saved', record};
            }
            try {
                return locks && typeof locks.request === 'function'
                    ? await locks.request(key, {mode:'exclusive'}, save) : save();
            } catch (_) { return {status:'error', error:'Hodnocení se nepodařilo uložit.'}; }
        }
        return {read, grade};
    }

    function snapshot(cards, store, now = Date.now()) {
        if (!time(now)) throw new TypeError('Neplatný čas.');
        const due = [], fresh = [], waiting = [], invalid = [];
        for (const {key, question} of cards) {
            const r = store.read(key);
            if (!r.ok) { invalid.push({key, question, error:r.error}); continue; }
            const card = {key, question, record:r.record, token:r.token};
            if (!r.record) fresh.push(card);
            else if (r.record.dueAt <= now) due.push(card);
            else waiting.push(card);
        }
        const byDue = (a,b) => a.record.dueAt - b.record.dueAt;
        due.sort(byDue);
        waiting.sort(byDue);
        return {due, fresh, waiting, invalid, reviewed:due.length + waiting.length,
            nextDue:waiting.length ? waiting[0].record.dueAt : null};
    }

    return Object.freeze({PREFIX, grades, keyFor, deck, plan, makeStore, snapshot});
});
