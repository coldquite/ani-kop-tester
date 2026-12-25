/* Mount before Angular bootstraps. The empty mode never creates a quiz controller. */
(function () {
    "use strict";
    var study = window.kopStudy, r = study.route;
    var section = document.querySelector("[data-study-picker]");
    var currentPage = location.pathname, modeLinks = section.querySelectorAll("[data-mode]");
    var otherPath = section.dataset.otherPage, otherLink = section.querySelector("[data-other-view]");
    var groups = section.querySelector("#group-picker"), sets = section.querySelector("#set-picker");
    var provenance = section.querySelector("#study-provenance"), scopeLink = section.querySelector("#scope-link");
    var memoryPrefix = "ani-kop:v1:";
    // Optional, per-tab navigation memory; unavailability does not affect quiz data or links.
    function read(key) { try { return sessionStorage.getItem(memoryPrefix + key); } catch (_) { return null; } }
    function write(key, value) { try { sessionStorage.setItem(memoryPrefix + key, value); } catch (_) {} }
    function lastKey(mode) { return mode === "zkouska" ? "last-zkouska-v2" : "last-" + mode; }
    function lastRegular(mode) {
        var route = study.resolve(mode, read(lastKey(mode)));
        return route.outsideScope ? study.resolve(mode, null) : route;
    }
    function navigate(id, focus) {
        write("focus", focus);
        window.onbeforeunload = null;
        location.assign(study.url(currentPage, r.mode, id));
    }
    if (r.group && !r.outsideScope) write(lastKey(r.mode), r.id);
    Array.prototype.forEach.call(modeLinks, function (link) {
        var mode = link.dataset.mode;
        var target = mode === r.mode && !r.outsideScope ? r : lastRegular(mode);
        link.href = study.url(currentPage, mode, target.id);
        if (mode === r.mode && !r.outsideScope) link.setAttribute("aria-current", "page");
    });
    var studyLinks = section.querySelectorAll("[data-learn-mode]");
    Array.prototype.forEach.call(studyLinks, function (link) {
        var learnMode = link.dataset.learnMode;
        link.href = study.url(currentPage, r.mode, r.id, learnMode);
        if (learnMode === study.studyMode) link.setAttribute("aria-current", "page");
    });
    otherLink.href = study.url(otherPath, r.mode, r.id);
    if (!r.mode) otherLink.hidden = true;
    var footerLink = document.querySelector("#testerLinkFooter");
    if (footerLink) { footerLink.href = otherLink.href; footerLink.hidden = !r.mode; }
    section.addEventListener("click", function (event) {
        if (event.ctrlKey || event.shiftKey || event.metaKey || event.altKey || event.button !== 0) return;
        var link = event.target.closest("a");
        if (!link) return;
        if (link.dataset.mode === r.mode && !r.outsideScope) { event.preventDefault(); return; }
        if (link.dataset.learnMode) {
            if (link.dataset.learnMode === study.studyMode) { event.preventDefault(); return; }
            study.rememberStudyMode(link.dataset.learnMode);
            write("focus", link.id);
        }
        window.onbeforeunload = null;
        if (link.dataset.mode) write("focus", "mode-" + link.dataset.mode);
        if (link === scopeLink) write("focus", "scope-link");
    });
    function addOption(parent, value, title, disabled) {
        var option = document.createElement("option");
        option.value = value; option.textContent = title; option.disabled = !!disabled;
        parent.appendChild(option);
    }
    if (r.group) {
        var bank = study.banks[r.mode];
        var fields = section.querySelector(".study-fields");
        if (r.outsideScope) {
            fields.classList.add("study-fields--single");
            groups.parentElement.remove();
            section.querySelector('[for="set-picker"]').firstChild.textContent = "Mimo rozsah zápočtu";
            scopeLink.textContent = "Zpět k zápočtu";
            scopeLink.href = study.url(currentPage, "zapocet", lastRegular("zapocet").id);
        } else if (r.groups.length === 1) {
            // With a single exam bank, only the topic is a meaningful choice.
            fields.classList.add("study-fields--single");
            groups.parentElement.remove();
            section.querySelector('[for="set-picker"]').firstChild.textContent = "Téma zkoušky";
            scopeLink.remove();
        } else {
            r.groups.forEach(function (g) {
                addOption(groups, g.id, g.label + " (" + study.sourceCount(bank, g) + ")");
            });
            groups.addEventListener("change", function () {
                var group = r.groups.find(function (g) { return g.id === groups.value; });
                var lecture = r.mode === "zkouska" && r.id.match(/lecture-(\d+)$/);
                var same = lecture && group.sets.find(function (s) {
                    return s.id.endsWith("lecture-" + lecture[1]) && bank.read(s.id).length;
                });
                var first = same || group.sets.find(function (s) { return bank.read(s.id).length; });
                navigate((first || group.sets[0]).id, "group-picker");
            });
            if (r.mode === "zapocet") {
                scopeLink.textContent = "Archiv a další témata";
                scopeLink.href = study.url(currentPage, "zapocet", "archive");
            } else {
                scopeLink.remove();
                section.querySelector('[for="set-picker"]').firstChild.textContent = "Téma zkoušky";
            }
        }
        provenance.textContent = r.group.description;
        provenance.parentElement.hidden = false;
        var lectureGroup;
        r.group.sets.forEach(function (s) {
            var n = bank.read(s.id).length;
            var parent = sets;
            if (/^(?:(?:ai|exam(?:-combined|-ai)?|wiki)-)?lecture-/.test(s.id)) {
                if (!lectureGroup) {
                    lectureGroup = document.createElement("optgroup");
                    lectureGroup.label = "Jednotlivé přednášky";
                    sets.appendChild(lectureGroup);
                }
                parent = lectureGroup;
            }
            addOption(parent, s.id, s.label + " (" + n + ")", !n);
        });
        function sync() {
            if (!r.outsideScope && r.groups.length > 1) groups.value = r.group.id;
            sets.value = r.id;
        }
        sync();
        window.addEventListener("pageshow", sync); // Back/forward cache may retain a changed select.
        sets.addEventListener("change", function () { navigate(sets.value, "set-picker"); });
    } else {
        section.querySelector(".study-fields").remove();
        provenance.parentElement.remove();
    }
    var empty = section.querySelector(".study-empty");
    if (!r.questions.length) {
        document.querySelectorAll("[data-question-content]").forEach(function (el) { el.remove(); });
        empty.textContent = !r.mode ? "Neznámý režim. Vyberte Zápočet nebo Zkoušku." : r.group ? "V této sadě zatím nejsou žádné otázky." : "Otázky ke zkoušce zatím nejsou k dispozici.";
        empty.hidden = false;
        // A mode toggle cannot make a source/topic with no questions nonempty.
        var learnControls = section.querySelector(".study-session-modes");
        if (learnControls) learnControls.hidden = true;
    }
    var focus = read("focus");
    if (focus) {
        write("focus", "");
        var control = document.getElementById(focus);
        if (control) control.focus({preventScroll: true});
    }
})();
