/* Phase 1: original AlesSrsen/kop-tester items only (a2dfc126, 2026-01-30).
 * A/E are stable one-based positions in the two historical source files.
 * This is a separate exam projection, not a second copy of the historical bank.
 * Existing credit and legacy archive records remain byte-for-byte unchanged.
 * Page references are physical PDF pages of official 2026 KOP07–12.
 * No generated question stems or answer options.
 */
(function (global) {
    "use strict";
    var entries = [
        {
            "ref": "A50",
            "lecture": 7,
            "pages": "2–8",
            "note": "Původní klíč zaměňoval pravděpodobnost splnění jedné klauzule za pravděpodobnost celé formule.",
            "answer": "Označme n počet proměnných a m počet splňujících ohodnocení. Jeden rovnoměrný náhodný pokus má pravděpodobnost $p=m/2^n$. Po t nezávislých pokusech s opakováním je pravděpodobnost nalezení alespoň jednoho řešení $1-(1-p)^t$. Pro nesplnitelnou formuli je p=0; u splnitelné formule pravděpodobnost s rostoucím t směřuje k 1. Bez znalosti m a počtu pokusů nelze určit číselný výsledek."
        },
        {
            "ref": "A56",
            "lecture": 7,
            "pages": "5, 7–8",
            "note": "Opraveno: součin pro celou formuli platí jen při nezávislosti; přednáška uvádí očekávaný počet splněných klauzulí.",
            "answer": "Klauzule s r různými proměnnými ($r\\le k$), bez dvojice komplementárních literálů, je nesplněna právě pro jedno z $2^r$ ohodnocení. Pro rovnoměrné nezávislé volby hodnot tedy $P(\\text{splněna})=1-2^{-r}$. Pro r=k dostaneme $1-2^{-k}$; tautologická klauzule má pravděpodobnost 1. Pravděpodobnost splnění celé CNF není obecně součinem pravděpodobností jejích klauzulí, neboť mohou sdílet proměnné. Součin lze použít pouze při nezávislosti příslušných jevů. Bez struktury formule ji nelze určit. Očekávaný počet splněných klauzulí je součet jejich pravděpodobností (při n klauzulích po k různých proměnných $n(1-2^{-k})$)."
        },
        {
            "ref": "A84",
            "lecture": 7,
            "pages": "2–4, 7–8",
            "note": "Úplný Las Vegas algoritmus vrací správný výsledek s náhodnou dobou běhu; přednáška rozlišuje i asymptoticky úplné a podstatně neúplné řešiče. Randomizovaný Quicksort je příklad s vždy správným výstupem."
        },
        {
            "ref": "A85",
            "lecture": 7,
            "pages": "2–5, 8",
            "note": "Monte Carlo: výsledek nebo jeho kvalita je náhodná, doba/rozpočet běhu je známý. U rozhodování může být chyba jednostranná nebo oboustranná."
        },
        {
            "ref": "A47",
            "lecture": 8,
            "pages": "4",
            "note": "Opravený vzorec funguje pro minimalizaci i maximalizaci; původní jmenovatel a znaménko byly chybné.",
            "answer": "Pro kladné hodnoty optimalizačního kritéria je těsná relativní chyba na instanci I rovna $\\varepsilon_I=\\frac{|C(APX(I))-C(OPT(I))|}{\\max\\{C(APX(I)), C(OPT(I))\\}}$. Platí $0\\le\\varepsilon_I\\le1$; 0 znamená optimum. Při kladných konečných hodnotách je chyba menší než 1. Přednáška připouští i odhad shora, tj. $\\varepsilon_I\\ge$ uvedený poměr. Je-li maximum nulové, zlomek není definován; u obou nulových shodných hodnot lze chybu konvenčně označit za 0."
        },
        {
            "ref": "A54",
            "lecture": 8,
            "pages": "4",
            "note": "Upřesněno: rozlišujeme kvalitu na jedné instanci a univerzální záruku; dvojitý poměr předpokládá kladné hodnoty.",
            "answer": "Pro kladné hodnoty kritéria na instanci I je těsná relativní kvalita $R_I=\\max\\{C(APX(I))/C(OPT(I)), C(OPT(I))/C(APX(I))\\}$. V přednášce je $R_I$ též platná horní mez tohoto poměru. Platí $R_I\\ge1$, není obecná konečná horní mez; 1 znamená optimum. Souvislost s chybou: $\\varepsilon=1-1/R$. Při nulových hodnotách je nutné řešit definici poměru zvlášť. Pro záruku na všech instancích hledáme společnou horní mez."
        },
        {
            "ref": "A81",
            "lecture": 8,
            "pages": "4",
            "note": "Při R=1 na konkrétní instanci jsou hodnoty kritéria shodné. R=1 jako univerzální záruka znamená optimum na každé instanci."
        },
        {
            "ref": "E31",
            "lecture": 8,
            "pages": "8:18–27, 10:43–54",
            "note": "Selekční tlak je pravděpodobnost výběru nejlepšího jedince. Měříme skutečné relativní četnosti selekce, nikoli mutace, při dostatečných opakováních a relevantních instancích."
        },
        {
            "ref": "E44",
            "lecture": 8,
            "pages": "8:8–13,18–27; 9:37–42",
            "note": "Pro ověření teorie je třeba kontrolovat vstupní metriky a potlačit varianci opakováním. Tvrzení 3 předpokládá, že velikost není zahrnuta mezi parametry teorie; jinak by fixní parametry a různá velikost byly v rozporu."
        },
        {
            "ref": "E45",
            "lecture": 8,
            "pages": "8:8–13,18–27,55–57; 9:33,37–42",
            "note": "Kontrolujte relevantní metriky, zejména hloubku lokálních minim a měřítko kritéria, více velikostí a opakování na každé instanci."
        },
        {
            "ref": "E52",
            "lecture": 8,
            "pages": "8:18–27; 9:4–6,33",
            "note": "Iterativní síla se posuzuje podle kvality po různých počátečních stavech a opakovaných bězích na stejných instancích; samotná závislost času na velikosti nestačí."
        },
        {
            "ref": "E56",
            "lecture": 8,
            "pages": "8:15,25–27,55–56",
            "note": "Pro závěrečné black-box ověření praktického nasazení reprezentativní praktické instance a opakování na každé; oddělte od ladění."
        },
        {
            "ref": "E57",
            "lecture": 8,
            "pages": "8:3,15,18–27,53–56",
            "note": "Porovnání kvality při srovnatelném výpočetním rozpočtu umožňuje využít více spuštění rychlejšího algoritmu (nejlepší z trojice); nezaměňujte s tvrzením o jeho jednom běhu."
        },
        {
            "ref": "E58",
            "lecture": 8,
            "pages": "8:3,15,18–27,53–56",
            "note": "Fixní rozpočet: každá opakovaná zkouška algoritmu vyčerpá srovnatelný čas a vrátí nejlepší řešení; statistiky se nejprve vyhodnocují pro každou instanci zvlášť."
        },
        {
            "ref": "E59",
            "lecture": 8,
            "pages": "8:8–13,18–27",
            "note": "Pro experiment se škálováním použijte generované instance, několik velikostí a opakování. Experiment poskytuje evidenci, nikoli formální důkaz asymptotické horní meze."
        },
        {
            "ref": "E60",
            "lecture": 8,
            "pages": "8:4,8–13,18–27",
            "note": "Relativní kvalita je vztažena k optimu (nebo použijte výslovně zdůvodněnou alternativu). Opakujte běhy na každé instanci."
        },
        {
            "ref": "E61",
            "lecture": 8,
            "pages": "8:8–13,25–27",
            "note": "Cíleně generujte jinak podobné instance s různými hodnotami zkoumané charakteristiky; potlačte varianci náhodných běhů před srovnáváním instancí."
        },
        {
            "ref": "E62",
            "lecture": 8,
            "pages": "8:15,25–27,55–56",
            "note": "Praktická reprezentativní sada je důležitá, zejména když neumíme obtížnost plně charakterizovat. Samotné lehké instance závěr zkreslí."
        },
        {
            "ref": "E63",
            "lecture": 8,
            "pages": "8:8–13",
            "note": "Velký rozptyl je důkazem nejistoty odhadu; porovnejte rozdělení, zvažte další vstupní metriky a zvolte odůvodněnou sekundární metriku."
        },
        {
            "ref": "E64",
            "lecture": 8,
            "pages": "8:8–13,25–27,56–60",
            "note": "Opraveno: samotná (nulová) korelace není důkaz nezávislosti. Plán více opakování a kontrolovaných kombinací parametrů je vhodný; statistika může podpořit relevanci či praktickou ekvivalenci v měřeném rozsahu, nikoli dokázat univerzální nezávislost.",
            "correct": {
                "1": 0,
                "2": 1,
                "3": 0,
                "4": 1
            }
        },
        {
            "ref": "A71",
            "lecture": 9,
            "pages": "4–6",
            "note": "Silná závislost kvality výsledku na počátečním stavu je příznak uváznutí; shodné výsledky opakování samy o sobě nedokazují globální optimum."
        },
        {
            "ref": "A87",
            "lecture": 9,
            "pages": "5",
            "note": "Přednáška výslovně říká, že velikost pravidelného k-okolí roste exponenciálně s k; neplatí pro každé možné nepravidelné okolí."
        },
        {
            "ref": "E14",
            "lecture": 9,
            "pages": "7–8,22–23,33",
            "note": "Silná souvislost je dosažitelnost všech stavů; umožňuje, ale nezaručuje, nalezení optima z libovolného začátku. SA navíc potřebuje vhodnou strategii a parametry."
        },
        {
            "ref": "E43",
            "lecture": 9,
            "pages": "9–11",
            "note": "Relaxace převádí omezení na odstupňovanou penalizaci. Dosažitelnost může vzrůst, pokud jsou dovoleny průchody přes nepřípustné konfigurace; samotný numerický přepočet ji bez změny přípustných přechodů nezaručuje."
        },
        {
            "ref": "E46",
            "lecture": 9,
            "pages": "22–23,33,37–38",
            "note": "Nízká teplota potlačuje přijetí zhoršení; jde o tendenci, nikoli jistotu uváznutí."
        },
        {
            "ref": "E47",
            "lecture": 9,
            "pages": "22–23",
            "note": "Přesněji: soused se nejprve zvolí náhodně. Přijme se každé zlepšení a zhoršení s pravděpodobností řízenou jeho velikostí a teplotou; tomu z nabízených možností nejlépe odpovídá 3."
        },
        {
            "ref": "E49",
            "lecture": 9,
            "pages": "26–27,32,35",
            "note": "Při geometrickém ochlazování je průměrná změna teploty na krok řízena $\\alpha^{1/N}$. Větší N i větší $\\alpha$ (v intervalu 0–1) znamenají pomalejší ochlazování."
        },
        {
            "ref": "E51",
            "lecture": 9,
            "pages": "22–23,27,33",
            "note": "Příliš rychlé ochlazování zmenší možnost uniknout hlubokému lokálnímu extrému; jde o pravděpodobnost, ne záruku."
        },
        {
            "ref": "E53",
            "lecture": 9,
            "pages": "27,33,35,37–42",
            "note": "Teplotu je nutné interpretovat ve stejném měřítku jako změny kritéria. Hloubka lokálních optim a ekvivalentní průměrná rychlost ochlazování pomáhají s nastavením."
        },
        {
            "ref": "E54",
            "lecture": 9,
            "pages": "27,33,37–42",
            "note": "Počáteční teplota řídí exploraci v závislosti na měřítku změn kritéria a hloubce lokálních optim; chladicí rozvrh se nastavuje souvisejícím způsobem."
        },
        {
            "ref": "E55",
            "lecture": 9,
            "pages": "30–33,43–44",
            "note": "Příliš vysoký práh ukončuje běh dříve, může omezit skutečně prohledané stavy, nikoli matematickou dosažitelnost. V praxi je vhodné zastavit podle stagnace či četnosti přijímaných/zlepšujících tahů."
        },
        {
            "ref": "E12",
            "lecture": 10,
            "pages": "43,49,53–54",
            "note": "Ranking upravuje převod pořadí zdatnosti na selekční pravděpodobnost; velikost turnaje je parametr jiného mechanismu."
        },
        {
            "ref": "E13",
            "lecture": 10,
            "pages": "40–46,49–54",
            "note": "Pro hlubší lokální oblasti je důležité řídit rovnováhu explorace a exploitace. Konstantní vysoká mutace může vést k divergenci; škálování umožňuje ovlivnit selekční tlak."
        },
        {
            "ref": "E15",
            "lecture": 10,
            "pages": "45,48–53",
            "note": "SUS využívá stejnou převodní stupnici jako ruleta; vstupem pro řízení tlaku mohou být koeficienty škálování nebo rankingu. Pravděpodobnost křížení není přímým parametrem selekce."
        },
        {
            "ref": "E20",
            "lecture": 10,
            "pages": "61–63",
            "note": "Evoluční programování: pevnější struktury, např. automaty a programy s pevnou strukturou. Genetické programování pracuje s proměnnými komplexními strukturami."
        },
        {
            "ref": "E21",
            "lecture": 10,
            "pages": "61–63",
            "note": "Evoluční strategie jsou spojeny se spojitými doménami a vektory reálných čísel spolu s parametry jejich mutace."
        },
        {
            "ref": "E23",
            "lecture": 10,
            "pages": "40–46",
            "note": "Primární řízení rovnováhy zajišťuje selekce. Malý selekční tlak může dovolit, aby šum z mutace převládl; pak lze mutaci snížit."
        },
        {
            "ref": "E24",
            "lecture": 10,
            "pages": "45–50,54",
            "note": "Snížit tlak lze úpravou škálování; zvětšení turnaje tlak naopak zvýší. Pouhá změna mechanismu při srovnatelném tlaku nezaručí pomalejší konvergenci."
        },
        {
            "ref": "E25",
            "lecture": 10,
            "pages": "40–46,48",
            "note": "Tvrzení 1 je v kontextu řízení tlaku míněno jako podobný efekt na exploraci/exploitaci, ne záruka stejné konvergence. Jiné statistické vlastnosti selekce (např. SUS versus ruleta) se mohou lišit."
        },
        {
            "ref": "E26",
            "lecture": 10,
            "pages": "41–46,49–54",
            "note": "Změna krajiny a nevhodná adaptace tlaku mohou způsobit nevhodnou rovnováhu; příliš malá mutace obvykle vede spíše k nedostatečné exploraci než k divergenci."
        },
        {
            "ref": "E28",
            "lecture": 10,
            "pages": "45,47,49–52",
            "note": "Lineární škálování mění koeficienty převodu zdatnosti; výseče rulety jsou jejich odvozený výsledek, nikoli přímý parametr řízení."
        },
        {
            "ref": "E29",
            "lecture": 10,
            "pages": "43,54–55",
            "note": "U standardního deterministického turnaje řídíme selekční tlak velikostí k. Pravděpodobnostní varianta navíc nabízí parametr výběru v turnaji."
        },
        {
            "ref": "E32",
            "lecture": 10,
            "pages": "43–45,49–54",
            "note": "Přednáška zdůrazňuje, že vhodně parametrizované mechanismy mohou dosáhnout požadovaného tlaku; SUS snižuje výběrovou varianci, nikoli automaticky rozšiřuje rozsah tlaku."
        },
        {
            "ref": "E33",
            "lecture": 10,
            "pages": "41–46",
            "note": "Pomalá, ale účinná konvergence a odpovídající mutace tvoří rovnováhu. Obtížnější krajiny s lokálními optimy typicky potřebují delší exploraci; nejde o bezvýjimečný matematický zákon."
        },
        {
            "ref": "E68",
            "lecture": 10,
            "pages": "41–46,49",
            "note": "Velký tlak zrychluje exploitaci; příliš velký může zničit diverzitu a vést k degeneraci i předčasné konvergenci."
        },
        {
            "ref": "E69",
            "lecture": 10,
            "pages": "36,41–46",
            "note": "Mutace podporuje exploraci, ale příliš silný mutační šum může převládnout nad selekcí a způsobit divergenci."
        },
        {
            "ref": "E71",
            "lecture": 10,
            "pages": "40–46",
            "note": "Při jinak stejném nastavení snižování selekčního tlaku podporuje exploraci; extrémně malý tlak už může vést k divergenci."
        },
        {
            "ref": "E73",
            "lecture": 10,
            "pages": "40–46",
            "note": "Vyšší tlak zvyšuje exploitaci (intenzifikaci); extrém vede k předčasné konvergenci."
        },
        {
            "ref": "E80",
            "lecture": 10,
            "pages": "18,41,57",
            "note": "Větší a vhodně vytvořená populace typicky umožňuje zachovat více různých informací. Samotné přidávání totožných jedinců diverzitu nezvýší; jde o obvyklý efekt, ne jistotu."
        },
        {
            "ref": "E81",
            "lecture": 10,
            "pages": "36,38,46",
            "note": "Zvýšená mutace typicky podporuje exploraci a diverzitu; při příliš vysoké hodnotě může selekci přehlušit."
        },
        {
            "ref": "E83",
            "lecture": 10,
            "pages": "43,54",
            "note": "Standardní turnaj: $s=k/N$; menší k tedy snižuje selekční tlak, podporuje exploraci namísto intenzifikace."
        },
        {
            "ref": "E87",
            "lecture": 10,
            "pages": "40–45,47–55",
            "note": "Turnaj i ruleta mohou realizovat podobný selekční tlak. Při správném nastavení je proto možný podobný průběh, nikoli zaručená totožnost výsledků ani nadřazenost jednoho mechanismu."
        },
        {
            "ref": "E88",
            "lecture": 10,
            "pages": "62–65",
            "note": "Při jediném rodiči a jediném potomku jde o jednoduchou lokální heuristiku, která si ponechá lepšího z dvojice, tedy nejbližší možnosti 2. Při shodě záleží na pravidle výběru."
        },
        {
            "ref": "E90",
            "lecture": 10,
            "pages": "41–46,49,59",
            "note": "Diverzita a změny zdatnosti jsou signály konvergence vhodné pro zpětnou vazbu. Poměr nejlepších a dalších zdatností je možnou indicií, nikoli sám o sobě přesnou definicí selekčního tlaku."
        },
        {
            "ref": "E91",
            "lecture": 10,
            "pages": "61–63",
            "note": "Genetické programování: např. stromy příkazů či výrazů, ale také grafové reprezentace; ze zadaných možností je správný rozkladový strom."
        },
        {
            "ref": "A66",
            "lecture": 12,
            "pages": "38–42",
            "note": "Opravený klíč: pseudopolynomiální čas obecně není polynomiální v bitové délce vstupu, protože závisí na číselné hodnotě některého parametru.",
            "correct": {
                "1": 0,
                "2": 1
            }
        },
        {
            "ref": "A67",
            "lecture": 12,
            "pages": "38–42",
            "note": "Upřesnění definice a složitosti DP; tato otázka je relevantní k P12, příklady jsou vyloučeny pouze u P9 a P10.",
            "answer": "Pseudopolynomiální algoritmus má čas polynomiální v některých číselných hodnotách vstupu a v ostatních rozměrech, nikoli obecně v bitové délce zakódované instance. Příklad: dynamické programování pro 0/1 batoh s n položkami a celočíselnou kapacitou M potřebuje $O(nM)$ času; M lze zapsat přitom v $O(\\log M)$ bitech. Proto O(nM) obecně není polynomiální v délce binární reprezentace vstupu."
        }
    ];
    var titles = {
        7: "Randomizované algoritmy",
        8: "Experimentální hodnocení a nasazení heuristik",
        9: "Pokročilé heuristiky a simulované ochlazování",
        10: "Simulovaná evoluce",
        11: "Multikriteriální optimalizace",
        12: "Globální metody"
    };
    var sets = {};
    var uniqueRefs = new Set();
    Object.keys(titles).forEach(function (lecture) { sets["exam-lecture-" + lecture] = []; });

    function sourceRecord(ref) {
        var source = ref.charAt(0) === "A" ? global.questions : global.examQuestions;
        return source[Number(ref.slice(1)) - 1];
    }
    function pageReference(entry) {
        return entry.pages.indexOf(":") < 0
            ? "KOP" + String(entry.lecture).padStart(2, "0") + ".pdf, PDF s. " + entry.pages
            : entry.pages.replace(/\b(7|8|9|10|11|12):/g, function (_, n) {
                return "KOP" + n.padStart(2, "0") + ".pdf, PDF s. ";
            });
    }
    var all = entries.map(function (entry) {
        var original = sourceRecord(entry.ref);
        if (!original || uniqueRefs.has(entry.ref)) throw new Error("Neplatná nebo duplicitní zkoušková otázka: " + entry.ref);
        uniqueRefs.add(entry.ref);
        // Keep exactly the historical stem/options, with scoped educational corrections where needed.
        // Old AI explanations are not verified answers to the 2026 exam; do not carry them forward.
        var q = Object.assign({}, original, {
            id: "exam-upstream-" + entry.ref,
            examSource: entry.ref,
            examLecture: entry.lecture
        });
        delete q.aiNote;
        if (entry.answer !== undefined) q.answer = entry.answer;
        if (entry.correct !== undefined) q.correct = Object.assign({}, entry.correct);
        q.note = (original.note ? original.note + "\n\n" : "") +
            entry.note + "\n\n" +
            "**Historická otázka " + entry.ref + "** · [tester A. Sršně](https://github.com/AlesSrsen/kop-tester). **Ověřený rozsah:** " + pageReference(entry) +
            ". Nejde o oficiální klíč zkoušky 2026.";
        var corroborating = global.kopWikiExamSets && global.kopWikiExamSets.evidence[entry.ref];
        if (corroborating && corroborating.length) {
            q.note += "\n\n**Podobné historické varianty z dodaných zdrojů:** " + corroborating.slice(0, 3).join("; ") +
                (corroborating.length > 3 ? "; další v auditu" : "") + ". [Úplný přehled zdrojů](https://github.com/coldquite/ani-kop-tester/blob/master/docs/wiki-exam-audit-2026-12-25.md).";
        }
        sets["exam-lecture-" + entry.lecture].push(q);
        return q;
    });
    sets["exam-all-2026"] = all;
    global.kopExamSets = {
        entries: entries,
        titles: titles,
        sourceRecord: sourceRecord,
        getQuestions: function (id) {
            return Object.prototype.hasOwnProperty.call(sets, id) ? sets[id].slice() : [];
        }
    };
})(window);
