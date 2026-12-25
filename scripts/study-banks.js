/* One catalogue is shared by the tester and overview. IDs are part of public URLs. */
(function (global) {
    "use strict";
    var legacy = global.kopQuestionSets;
    function set(id, label) { return {id: id, label: label}; }
    function group(id, label, sets) { return {id: id, label: label, sets: sets}; }
    function lectures(prefix, names) {
        return names.map(function (name, i) { return set(prefix + (i + 1), "P" + (i + 1) + " · " + name); });
    }
    var reports = global.reportedQuestionSetLabels;
    var banks = {
        zapocet: {
            groups: [
                group("semester", "Historické · části semestru", [
                    set("midterm", "Průběžný test · P1–P6"), set("second", "Druhá část · P7–P12"),
                    set("current", "Celý semestr · P1–P12"), set("archive", "Archiv starších témat"),
                    set("all", "Celá historická banka včetně archivu")
                ]),
                group("lectures", "Historické · přednášky", lectures("lecture-", legacy.lectureNames)),
                group("reports", "Studentské rekonstrukce", Object.keys(reports).map(function (id) {
                    return set(id, reports[id].replace(/ · rekonstrukce$/, ""));
                })),
                group("ai", "Trénink vygenerovaný AI", [set("ai-all", "Všechny přednášky · P1–P6")]
                    .concat(lectures("ai-lecture-", legacy.lectureNames.slice(0, 6)))),
                group("pdf", "Starší příprava NI-KOP (PDF)", [set("pdf-all", "Všechny doplňkové otázky")]
                    .concat(global.kopPdfPrepSections.map(function (s) {
                        return set(s.id, s.label.replace(/^Z přípravy NI-KOP · /, ""));
                    })))
            ],
            read: legacy.getQuestions
        },
        // Future exam sets must live here; never use the old "exam" file or the credit bank as fallback.
        zkouska: {groups: [], read: function () { return []; }}
    };
    function resolve(mode, request) {
        if (mode && mode !== "zkouska" && mode !== "zapocet") {
            return {mode: null, groups: [], group: null, id: null, questions: []};
        }
        mode = mode || "zapocet";
        var bank = banks[mode], groups = bank.groups;
        var id = mode === "zapocet" ? legacy.canonicalId(request) : request;
        var currentGroup = groups.find(function (g) { return g.sets.some(function (s) { return s.id === id; }); });
        if (!currentGroup && groups.length) {
            currentGroup = groups[0];
            id = currentGroup.sets[0].id;
        }
        return {mode: mode, groups: groups, group: currentGroup || null, id: currentGroup ? id : null,
            questions: currentGroup ? bank.read(id) : []};
    }
    function url(path, mode, id) {
        var query = new URLSearchParams();
        if (mode) query.set("mode", mode);
        if (id) query.set("set", id);
        return path + "?" + query.toString();
    }
    var p = new URLSearchParams(global.location.search);
    var route = resolve(p.get("mode"), p.get("set"));
    global.kopStudy = {banks: banks, resolve: resolve, url: url, route: route};
})(window);
