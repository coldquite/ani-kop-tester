/* Shared source catalogue and set routing. Legacy IDs remain part of public URLs. */
(function (global) {
    "use strict";
    var legacy = global.kopQuestionSets;
    function set(id, label) { return {id: id, label: label}; }
    function group(id, label, description, sets) {
        return {id: id, label: label, description: description, sets: sets};
    }
    function lectures(prefix, first, last) {
        return legacy.lectureNames.slice(first - 1, last).map(function (name, i) {
            var n = first + i;
            return set(prefix + n, "P" + n + " · " + name);
        });
    }
    function contains(group, id) {
        return group && group.sets.some(function (s) { return s.id === id; });
    }
    var reports = global.reportedQuestionSetLabels;
    var banks = {
        zapocet: {
            groups: [
                group("historical", "Starší otázky z testů",
                    "Starší testové otázky a sbírky vybrané podle P1–P6; nejde o oficiální seznam.",
                    [set("midterm", "Průběžný test · P1–P6")].concat(lectures("lecture-", 1, 6))),
                group("reports", "Rekonstrukce testů 2026",
                    "Ze studentských zpráv o skutečných testech; znění a řešení jsou rekonstruována.",
                    Object.keys(reports).map(function (id) { return set(id, reports[id].replace(/ · rekonstrukce$/, "")); })),
                group("ai", "AI podle přednášek 2026",
                    "Nové otázky vygenerované AI podle přednášek ANI-KOP; nejde o skutečná zadání.",
                    [set("ai-all", "Všechny přednášky · P1–P6")].concat(lectures("ai-lecture-", 1, 6))),
                group("pdf", "Doplněk z přípravného PDF",
                    "Otázky upravené ze starší sbírky „Příprava na zápočtový test NI-KOP“.",
                    [set("pdf-all", "Všechny doplňkové otázky")].concat(global.kopPdfPrepSections.map(function (s) {
                        return set(s.id, s.label.replace(/^Z přípravy NI-KOP · /, ""));
                    })))
            ],
            // Out-of-scope legacy sets stay accessible, but are not part of the normal credit picker.
            outside: group("outside", "Mimo rozsah zápočtu",
                "Starší nebo pozdější témata. Souhrnné sady mohou obsahovat i otázky P1–P6.",
                [
                    set("second", "Druhá část · P7–P12"),
                    set("current", "Celý semestr · P1–P12"),
                    set("archive", "Archiv starších témat"),
                    set("all", "Celá historická banka včetně archivu")
                ].concat(lectures("lecture-", 7, 12))),
            read: legacy.getQuestions
        },
        // Dedicated examination view, with disjoint original tester and supplied Wiki source selections.
        zkouska: {
            groups: [
                group("exam-historical", "Starší otázky z testeru",
                    "Starší tester A. Sršně, vybráno podle rozsahu zkoušky 2026. P9/P10 bez příkladů.",
                    [set("exam-all-2026", "Všechny vybrané otázky · P7–P12")]
                        .concat(Object.keys(global.kopExamSets.titles).map(function (lecture) {
                            return set("exam-lecture-" + lecture, "P" + lecture + " · " + global.kopExamSets.titles[lecture]);
                        }))),
                group("exam-fit-wiki", "Doplněné z FIT Wiki",
                    "Další historické otázky z FIT Wiki a sbírek. Jedna pochází ze starého zápočtu; P11 bez otázek.",
                    [set("wiki-all-2026", "Všechny vybrané otázky · P7–P12")]
                        .concat(Object.keys(global.kopExamSets.titles).map(function (lecture) {
                            return set("wiki-lecture-" + lecture, "P" + lecture + " · " + global.kopExamSets.titles[lecture]);
                        })))
            ],
            read: function (id) {
                return id && id.indexOf("wiki-") === 0 ? global.kopWikiExamSets.getQuestions(id) : global.kopExamSets.getQuestions(id);
            }
        }
    };
    function resolve(mode, request) {
        if (mode && mode !== "zkouska" && mode !== "zapocet") {
            return {mode: null, groups: [], group: null, outsideScope: false, id: null, questions: []};
        }
        mode = mode || "zapocet";
        var bank = banks[mode], groups = bank.groups;
        var id = mode === "zapocet" ? legacy.canonicalId(request) : request;
        var outsideScope = !!contains(bank.outside, id);
        var currentGroup = outsideScope ? bank.outside : groups.find(function (g) { return contains(g, id); });
        if (!currentGroup && groups.length) {
            currentGroup = groups[0];
            id = currentGroup.sets[0].id;
        }
        return {mode: mode, groups: groups, group: currentGroup || null, outsideScope: outsideScope,
            id: currentGroup ? id : null, questions: currentGroup ? bank.read(id) : []};
    }
    function sourceCount(bank, group) {
        var unique = new Set();
        group.sets.forEach(function (s) { bank.read(s.id).forEach(function (q) { unique.add(q); }); });
        return unique.size;
    }
    function url(path, mode, id) {
        var query = new URLSearchParams();
        if (mode) query.set("mode", mode);
        if (id) query.set("set", id);
        // Keep navigation on this UI revision even while GitHub Pages/CDN caches older HTML.
        query.set("v", "wiki-exam-2026-2");
        return path + "?" + query.toString();
    }
    var p = new URLSearchParams(global.location.search);
    var route = resolve(p.get("mode"), p.get("set"));
    global.kopStudy = {banks: banks, resolve: resolve, sourceCount: sourceCount, url: url, route: route};
})(window);
