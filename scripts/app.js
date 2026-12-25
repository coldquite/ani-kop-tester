(function (angular) {
    "use strict";


    var paaApp = angular.module('paaApp', []);

    function shuffleArray(array) {
        for (var i = array.length - 1; i > 0; i--) {
            var j = Math.floor(Math.random() * (i + 1));
            var temp = array[i];
            array[i] = array[j];
            array[j] = temp;
        }
        return array;
    }

    // Debounced MathJax typesetting to batch multiple elements together
    var mathjaxPendingElements = [];
    var mathjaxTypesetScheduled = false;

    function scheduleMathJaxTypeset(element) {
        mathjaxPendingElements.push(element);
        if (!mathjaxTypesetScheduled) {
            mathjaxTypesetScheduled = true;
            // Use setTimeout to batch all elements updated in the same digest cycle
            setTimeout(function () {
                var elements = mathjaxPendingElements;
                mathjaxPendingElements = [];
                mathjaxTypesetScheduled = false;

                // Find common parent to typeset all at once, or typeset individually if needed
                if (elements.length > 0) {
                    MathJax.Hub.Queue(["Typeset", MathJax.Hub, elements]);
                }
            }, 0);
        }
    }

    paaApp.directive("mathjaxBind", function () {
        return {
            restrict: "A",
            scope: {
                text: "@mathjaxBind"
            },
            controller: ["$scope", "$element", "$attrs", function ($scope, $element, $attrs) {
                $scope.$watch('text', function (value) {
                    var $script = angular.element("<script type='math/tex'>")
                        .html(value == undefined ? "" : value);
                    $element.html("");
                    $element.append($script);
                    scheduleMathJaxTypeset($element[0]);
                });
            }]
        };
    });

    paaApp.directive('dynamic', function ($compile) {
        return {
            restrict: 'A',
            replace: true,
            link: function (scope, ele, attrs) {
                scope.$watch(attrs.dynamic, function (html) {
                    if (!html) {
                        ele.html('');
                        return;
                    }

                    // First render markdown using marked if available
                    if (window.marked) {
                        // Protect MathJax delimiters from markdown processing
                        var mathBlocks = [];
                        var inlineMath = [];

                        // Protect display math $$...$$
                        html = html.replace(/\$\$([^$]+)\$\$/g, function (match, content) {
                            mathBlocks.push(content);
                            return '%%MATHBLOCK' + (mathBlocks.length - 1) + '%%';
                        });

                        // Protect inline math $...$
                        html = html.replace(/\$([^$]+)\$/g, function (match, content) {
                            inlineMath.push(content);
                            return '%%INLINEMATH' + (inlineMath.length - 1) + '%%';
                        });

                        // Preserve multiple consecutive newlines (empty lines become placeholder)
                        html = html.replace(/\n\n+/g, function (match) {
                            // Each double+ newline becomes paragraph breaks
                            var count = match.length - 1; // number of line breaks to insert
                            var result = '';
                            for (var i = 0; i < count; i++) {
                                result += '%%BLANKLINE%%\n';
                            }
                            return result;
                        });

                        // Parse markdown with breaks enabled to preserve newlines
                        html = marked.parse(html, { breaks: true });

                        // Restore blank lines as <br> elements
                        html = html.replace(/%%BLANKLINE%%/g, '<br>');

                        // Restore MathJax delimiters with spans
                        html = html.replace(/%%MATHBLOCK(\d+)%%/g, function (match, idx) {
                            return '<span class="blue" mathjax-bind="' + mathBlocks[parseInt(idx)] + '"></span>';
                        });

                        html = html.replace(/%%INLINEMATH(\d+)%%/g, function (match, idx) {
                            return '<span class="red" mathjax-bind="' + inlineMath[parseInt(idx)] + '"></span>';
                        });
                    } else {
                        // Fallback to original behavior if marked is not available
                        html = html.replace(/\$\$([^$]+)\$\$/g, "<span class=\"blue\" mathjax-bind=\"$1\"></span>");
                        html = html.replace(/\$([^$]+)\$/g, "<span class=\"red\" mathjax-bind=\"$1\"></span>");
                    }

                    ele.html(html);
                    $compile(ele.contents())(scope);
                });
            }
        };
    });

    paaApp.controller('QuestionsController', ['$scope', function ($scope) {

        $scope.selection = [];
        $scope.userText = "";
        $scope.totalErrors = 0;
        $scope.totalOK = 0;
        $scope.totalReviewed = 0;
        $scope.completed = false;
        var tmpQQ;

        var QUESTIONS;
        var srs = window.kopSRS, srsStore, srsDeck, ankiCurrent = null, ankiTimer = null;
        $scope.ankiMode = window.kopStudy.studyMode === "anki" && !!srs;
        $scope.ankiGrading = false;
        $scope.ankiWarning = "";
        var gradeTitles = {again: "Znovu", hard: "Těžké", good: "Dobré", easy: "Snadné"};

        function clearForAnki() {
            $scope.questionText = "";
            $scope.note = "";
            $scope.aiNote = "";
            $scope.ss = false;
            $scope.selection = [];
            $scope.reset();
        }

        function scheduleWake(nextDue, now) {
            if (ankiTimer !== null) window.clearTimeout(ankiTimer);
            ankiTimer = nextDue === null ? null : window.setTimeout(function () {
                ankiTimer = null;
                if (window.document.visibilityState !== "hidden") {
                    $scope.$evalAsync(function () { if (!$scope.ankiGrading) updateAnki(!ankiCurrent); });
                }
            }, Math.max(100, Math.min(2147483000, nextDue - now + 50)));
        }

        function updateAnki(advance) {
            var now = Date.now(), view = srs.snapshot(srsDeck, srsStore, now);
            $scope.ankiStats = {fresh: view.fresh.length, due: view.due.length, waiting: view.waiting.length,
                invalid: view.invalid.length, reviewed: view.reviewed, total: srsDeck.length};
            $scope.ankiNextAt = view.nextDue === null ? "" : new Date(view.nextDue).toLocaleString("cs-CZ",
                {day:"numeric",month:"numeric",hour:"2-digit",minute:"2-digit"});
            if (!view.invalid.length && $scope.ankiWarning.indexOf("Některé místní záznamy") === 0) $scope.ankiWarning = "";
            if (view.invalid.length) {
                $scope.ankiWarning = "Některé místní záznamy nelze přečíst (" + view.invalid.length +
                    "). Původní pokrok zůstává nedotčen. Běžný režim je stále dostupný.";
            }
            if (advance || !ankiCurrent) {
                clearForAnki();
                ankiCurrent = view.due[0] || view.fresh[0] || null;
                $scope.completed = !ankiCurrent;
                if (ankiCurrent) {
                    QUESTIONS = []; // ordinary quiz scoring stays isolated from interval review
                    $scope.setQuestions(ankiCurrent.question);
                    $scope.ankiGrades = srs.grades.map(function (grade) {
                        return {key:grade,title:gradeTitles[grade],interval:srs.plan(ankiCurrent.record,grade,now).label};
                    });
                } else {
                    $scope.ankiGrades = [];
                }
            }
            scheduleWake(view.nextDue, now);
        }

        $scope.refreshAnki = function () {
            if (!$scope.ankiMode || $scope.ankiGrading || ankiCurrent) return;
            updateAnki(true);
        };

        $scope.rateAnki = function (grade) {
            if (!$scope.ankiMode || !$scope.ss || !ankiCurrent || $scope.ankiGrading ||
                srs.grades.indexOf(grade) < 0) return;
            $scope.ankiGrading = true;
            var current = ankiCurrent;
            srsStore.grade(current.key, current.token, grade, Date.now()).then(function (result) {
                $scope.$evalAsync(function () {
                    $scope.ankiGrading = false;
                    if (result.status === "saved" || result.status === "stale") {
                        $scope.ankiWarning = result.status === "stale" ?
                            "Tuto otázku mezitím ohodnotil jiný panel. Načten aktuální pokrok." : "";
                        ankiCurrent = null;
                        updateAnki(true);
                        window.setTimeout(function () {
                            if (!window.document.getElementById) return;
                            var target = window.document.getElementById($scope.completed ? "anki-complete-title" : "active-question");
                            if (target) target.focus();
                        }, 0);
                    } else {
                        $scope.ankiWarning = "Pokrok nelze uložit. Zkuste to znovu nebo pokračujte v běžném režimu.";
                    }
                });
            }).catch(function () {
                $scope.$evalAsync(function () {
                    $scope.ankiGrading = false;
                    $scope.ankiWarning = "Pokrok nelze uložit. Zkuste to znovu.";
                });
            });
        };

        if ($scope.ankiMode) {
            var lockApi;
            try { lockApi = window.navigator && window.navigator.locks; } catch (_) {}
            srsStore = srs.makeStore({storage: {
                getItem: function (key) { return window.localStorage.getItem(key); },
                setItem: function (key, value) { window.localStorage.setItem(key, value); }
            }, locks: lockApi});
            srsDeck = shuffleArray(srs.deck(window.kopStudy.route.mode, window.kopStudy.route.questions));
            function wakeAnki(event) {
                if (event && event.type === "storage" && event.key !== null && event.key.indexOf(srs.PREFIX) !== 0) return;
                if (window.document.visibilityState !== "hidden") {
                    $scope.$evalAsync(function () { if (!$scope.ankiGrading) updateAnki(!ankiCurrent); });
                }
            }
            window.addEventListener("storage", wakeAnki);
            window.addEventListener("focus", wakeAnki);
            window.addEventListener("pageshow", wakeAnki);
            window.document.addEventListener("visibilitychange", wakeAnki);
            if ($scope.$on) $scope.$on("$destroy", function () {
                if (ankiTimer !== null) window.clearTimeout(ankiTimer);
                window.removeEventListener("storage", wakeAnki);
                window.removeEventListener("focus", wakeAnki);
                window.removeEventListener("pageshow", wakeAnki);
                window.document.removeEventListener("visibilitychange", wakeAnki);
            });
        }

        $scope.reset = function () {
            $scope.userText = "";
        };

        $scope.setQuestions = function (questions) {

            tmpQQ = questions;

            var fin = [];
            var iter = 1;
            $scope.question = [];
            $scope.textAnswer = "";

            $scope.questionText = questions.question;
            $scope.questionInstruction = questions.instruction || "";
            $scope.questionOriginLabel = questions.examSource ? (questions.examOrigin === "ai" ? "AI podle přednášek 2026" : "Historická otázka") : "";
            $scope.selfCheckOnly = !!questions.selfCheckOnly;

            if (questions.note) {
                $scope.note = questions.note;
            } else {
                $scope.note = "";
            }

            // Handle AI-generated note
            if (questions.aiNote) {
                $scope.aiNote = questions.aiNote;
            } else {
                $scope.aiNote = "";
            }

            // Handle question image
            if (questions.image) {
                $scope.questionImage = questions.image;
                $scope.questionImageGithub = questions.imageGithub || questions.image;
            } else {
                $scope.questionImage = "";
            }

            angular.forEach(questions.answers, function (value, key) {

                fin.push({
                    text: value,
                    isCorrect: questions.correct[iter] === 1
                });

                iter++;
            });

            if (questions.answer) {
                $scope.textAnswer = questions.answer;
            }

            // Handle answer image for text questions
            if (questions.answerImage) {
                $scope.answerImage = questions.answerImage;
                $scope.answerImageGithub = questions.answerImageGithub || questions.answerImage;
            } else {
                $scope.answerImage = "";
            }

            // Shuffle answers to randomize their order
            $scope.ankiNoCorrect = fin.length > 0 && fin.every(function (answer) { return !answer.isCorrect; });
            $scope.question = shuffleArray(fin);
            $scope.total = QUESTIONS.length;
        };


        $scope.solve = function (questions) {

            if ($scope.completed || $scope.ss) return;
            // In Anki, reveal feedback only. Explicit confidence rating schedules the card.
            if ($scope.ankiMode) {
                $scope.ss = true;
                window.setTimeout(function () {
                    if (!window.document.getElementById) return;
                    var target = window.document.getElementById($scope.textAnswer ? "anki-open-answer" : "anki-reveal-status");
                    if (target) target.focus();
                }, 0);
                return;
            }
            if ($scope.textAnswer) {
                $scope.ss = true;
                return;
            }

            var f = false;

            angular.forEach($scope.question, function (oo) {

                if ($scope.isCorrect(oo) === false) {
                    f = true;
                }

            });

            if (f === true) {
                $scope.totalErrors++;

                QUESTIONS.push(tmpQQ);
                QUESTIONS = shuffleArray(QUESTIONS);
            } else {
                $scope.totalOK++;
            }

            $scope.errorDeted = f;

            $scope.ss = true;

        };

        function advance() {
            $scope.questionText = "";
            $scope.note = "";
            $scope.aiNote = "";
            $scope.ss = false;
            $scope.selection = [];
            $scope.reset();
            if (!QUESTIONS.length) {
                $scope.total = 0;
                $scope.completed = true;
                tmpQQ = null;
                window.onbeforeunload = null;
                return;
            }
            $scope.setQuestions(QUESTIONS.pop());
        }

        $scope.restart = function () {
            if ($scope.ankiMode) {
                window.onbeforeunload = null;
                updateAnki(true);
                return;
            }
            // Both pages resolve the same mode + set; do not fall back across banks.
            QUESTIONS = shuffleArray(window.kopStudy.route.questions.slice());
            $scope.totalErrors = $scope.totalOK = $scope.totalReviewed = 0;
            $scope.completed = false;
            window.onbeforeunload = function () { return "Přerušit test?"; };
            advance();
        };
        $scope.restart();

        $scope.nextOK = function () {
            if ($scope.ankiMode || $scope.completed || !$scope.ss || !$scope.textAnswer || $scope.selfCheckOnly) return;
            $scope.totalOK++;
            advance();
        };
        $scope.nextWrong = function () {
            if ($scope.ankiMode || $scope.completed || !$scope.ss || !$scope.textAnswer || $scope.selfCheckOnly) return;
            QUESTIONS.push(tmpQQ);
            QUESTIONS = shuffleArray(QUESTIONS);
            $scope.totalErrors++;
            advance();
        };
        $scope.nextSelfCheck = function () {
            if ($scope.ankiMode || $scope.completed || !$scope.ss || !$scope.selfCheckOnly) return;
            $scope.totalReviewed++;
            advance();
        };
        $scope.next = function () {
            if ($scope.ankiMode || $scope.completed || !$scope.ss || $scope.textAnswer) return;
            advance();
        };


        $scope.isCorrect = function (que) {
            var isSelected = $scope.selection.indexOf(que) > -1;
            var shouldBechecked = que.isCorrect;

            if (isSelected == shouldBechecked) {
                return true;
            } else {
                return false;
            }
        };


        // toggle selection for a given answer by name
        $scope.toggleSelection = function toggleSelection(answer) {
            var idx = $scope.selection.indexOf(answer);

            // is currently selected
            if (idx > -1) {
                $scope.selection.splice(idx, 1);
            }

            // is newly selected
            else {
                $scope.selection.push(answer);
            }
        };

    }]);


})(angular);

(function () {


})();
