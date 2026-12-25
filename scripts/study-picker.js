/* Mount before Angular bootstraps. The empty mode never creates a quiz controller. */
(function () {
    "use strict";
    var study = window.kopStudy, r = study.route;
    var section = document.querySelector("[data-study-picker]");
    var currentPage = location.pathname, modeLinks = section.querySelectorAll("[data-mode]");
    var otherPath = section.dataset.otherPage, otherLink = section.querySelector("[data-other-view]");
    var groups = section.querySelector("#group-picker"), sets = section.querySelector("#set-picker");
    var memoryPrefix = "ani-kop:v1:";
    // Optional, per-tab navigation memory; unavailability does not affect quiz data or links.
    function read(key) { try { return sessionStorage.getItem(memoryPrefix + key); } catch (_) { return null; } }
    function write(key, value) { try { sessionStorage.setItem(memoryPrefix + key, value); } catch (_) {} }
    function navigate(id, focus) {
        write("focus", focus);
        window.onbeforeunload = null;
        location.assign(study.url(currentPage, r.mode, id));
    }
    if (r.group) write("last-" + r.mode, r.id);
    Array.prototype.forEach.call(modeLinks, function (link) {
        var mode = link.dataset.mode;
        var target = mode === r.mode ? r : study.resolve(mode, read("last-" + mode));
        link.href = study.url(currentPage, mode, target.id);
        if (mode === r.mode) link.setAttribute("aria-current", "page");
    });
    otherLink.href = study.url(otherPath, r.mode, r.id);
    if (!r.mode) otherLink.hidden = true;
    var footerLink = document.querySelector("#testerLinkFooter");
    if (footerLink) { footerLink.href = otherLink.href; footerLink.hidden = !r.mode; }
    section.addEventListener("click", function (event) {
        if (event.ctrlKey || event.shiftKey || event.metaKey || event.altKey || event.button !== 0) return;
        var link = event.target.closest("a");
        if (!link) return;
        if (link.dataset.mode === r.mode) { event.preventDefault(); return; }
        window.onbeforeunload = null;
        if (link.dataset.mode) write("focus", "mode-" + link.dataset.mode);
    });
    function addOption(select, value, title, disabled) {
        var option = document.createElement("option");
        option.value = value; option.textContent = title; option.disabled = !!disabled;
        select.appendChild(option);
    }
    if (r.group) {
        r.groups.forEach(function (g) { addOption(groups, g.id, g.label); });
        r.group.sets.forEach(function (s) {
            var n = study.banks[r.mode].read(s.id).length;
            addOption(sets, s.id, s.label + " (" + n + ")", !n);
        });
        function sync() { groups.value = r.group.id; sets.value = r.id; }
        sync();
        window.addEventListener("pageshow", sync); // Back/forward cache may retain a changed select.
        groups.addEventListener("change", function () {
            var group = r.groups.find(function (g) { return g.id === groups.value; });
            var first = group.sets.find(function (s) { return study.banks[r.mode].read(s.id).length; });
            navigate((first || group.sets[0]).id, "group-picker");
        });
        sets.addEventListener("change", function () { navigate(sets.value, "set-picker"); });
    } else {
        section.querySelector(".study-fields").remove();
    }
    var empty = section.querySelector(".study-empty");
    if (!r.questions.length) {
        document.querySelectorAll("[data-question-content]").forEach(function (el) { el.remove(); });
        empty.textContent = !r.mode ? "Neznámý režim. Vyberte Zápočet nebo Zkoušku." : r.group ? "V této sadě zatím nejsou žádné otázky." : "Otázky ke zkoušce zatím nejsou k dispozici.";
        empty.hidden = false;
    }
    var focus = read("focus");
    if (focus) {
        write("focus", "");
        var control = document.getElementById(focus);
        if (control) control.focus({preventScroll: true});
    }
})();
