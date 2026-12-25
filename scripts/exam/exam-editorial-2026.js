/* Editorial review of historic exam projection; original 57 + 52 source records remain intact. */
(function (global) {
    "use strict";
    var excluded = {
    "A81": "R=1 na jedné instanci versus univerzální záruka; duplicitní a méně přesná než A54 (PDF s. 4).",
    "E31": "Příliš obecné zadání o uspokojivém fungování; jedna velikost s různou obtížností může být legitimní dílčí experiment. Četnost selekce vysvětluje p8-ga-selection-pressure-eval (PDF s. 9, 20, 25–27; KOP10 s. 43).",
    "E45": "Neurčitá kritéria spokojivého nastavení počáteční teploty; odmítnuté volby mohou být součástí plánovaného experimentu. E44 a metoda počáteční teploty v P9 pokrývají princip přesněji (PDF s. 9, 12–13, 56).",
    "E56": "Reprezentativní praktické instance a opakování se opakují v E62; ponechána obecnější přesná úloha (PDF s. 15, 20, 25–27).",
    "E57": "Téměř totéž co E58, avšak nevymezuje společný časový rozpočet: nejlepší ze tří běhů nelze srovnávat bez této podmínky (PDF s. 3, 18–27).",
    "E64": "Experimentální statistika nemůže dokázat univerzální nezávislost při všech charakteristikách instance. Historický klíč požaduje právě to (PDF s. 9, 13, 20, 25–27).",
    "wiki-p8-chaotic-one-run": "Volba D (p-value jako určení počtu opakování) nemá jednoznačný klíč; efekt opakování a rozptylu již testují E61 a E63 (PDF s. 18–27).",
    "E47": "Otázka se ptá na výběr souseda; správné je náhodné vzorkování, v možnostech není. Nabízená možnost popisuje přijetí, které pokrývá Wiki diverzifikace (PDF s. 22–23).",
    "E53": "Opakování E49/E54 a Wiki metody počáteční teploty; absolutní „vždy“ a neupřesněná ekvivalence rychlosti (PDF s. 27, 35, 37–38).",
    "E55": "Koncový práh není determinanta části stavového prostoru; vágní tvrzení o množství prohledaných stavů, nejednoznačný klíč (PDF s. 43–44).",
    "E13": "Obecná zmínka o hloubce krajiny bez specifikovaného cíle či jednoznačných nastavení; stejné řízení tlaku přesněji v E26, E90 (PDF s. 40–46, 49).",
    "E25": "Stejný tlak nezaručí nevýznamný vliv změny selekčního mechanismu (např. variabilita SUS vs ruleta); ponechána Wiki speed-up varianta (PDF s. 45–48).",
    "E29": "Samotná velikost turnaje plně pokryta komplexnější historickou otázkou online-tournament-fine-pressure (PDF s. 54–55).",
    "E71": "Zrcadlová varianta E73; princip explorace a malého tlaku již testuje E23 (PDF s. 40, 46).",
    "E73": "Zrcadlová varianta E71, zvýšení tlaku a intenzifikaci přesněji testuje E68 (PDF s. 40–46).",
    "E81": "Obecná záruka zvětšení diverzity vyšší mutací není pravdivá pro každou náhodnou realizaci; účinek mutace pokrývá E69 (PDF s. 36, 46).",
    "E83": "Zmenšení turnaje a tlaku plně pokryto online-tournament-fine-pressure a E23 (PDF s. 54–55).",
    "E87": "Podobné výsledky různých mechanismů při stejném tlaku nejsou obecně zaručeny; E32 testuje pouze dosažitelný tlak (PDF s. 45–48).",
    "wiki-p10-roulette-rank-scaling": "Stejné přímé parametry rankingu a škálování i distraktor jako E15 (SUS pracuje s ruletou); E28 rozlišuje odvozenou šířku výsečí (PDF s. 48–50, 53).",
    "wiki-p10-scaling-ratio": "Podíl nejlepší/nejhorší zdatnosti sám neurčuje selekční tlak. Vyžaduje pevnou populaci, kladné afinní škálování a ruletu; přesněji pokryto scaling-pressure-direction (PDF s. 43, 47, 49–50).",
    "A66": "Ano/ne s neurčenou mírou a kvantifikátorem je méně přesné než A67 (PDF s. 42).",
    "wiki-p12-arbitrary-edge-deletion": "Podinstance „nějakými m−1 hranami“ neříká, že se musí rozvinout všechny možnosti vynechání hran. Klíč předpokládá úplnou množinu podmnožin (PDF s. 38–42).",
    "wiki-p12-minus-one": "Plná prostá rekurze je exponenciální, ale samotný popis neurčuje opakování podinstancí ani zda je možné DP; druhá volba tedy není rozhodnutelná jako nepravda (PDF s. 15, 38–39).",
    "wiki-p12-sometimes-pseudopolynomial": "Spojení již testovaných vlastností A67 a p12-exact-dp bez dalšího učiva (PDF s. 38, 42).",
    "wiki-online-dp-ln-keys": "Počet klíčů Θ(N^ln 2) neurčuje čas bez nákladů přístupu a kompozice; lépe zadaná varianta binary-log zůstává (PDF s. 42).",
    "wiki-online-dp-unbounded-p-constant": "Rozsah p nemá zadaný způsob reprezentace ani návštěvy. „Polynomiální“ a „polynomiální ve velikosti instance“ jsou navíc duplicitní volby (PDF s. 38–42).",
    "wiki-online-dp-unbounded-p-range": "Rozsah hodnot p neurčuje jeho bitovou reprezentaci, počet vyřešených klíčů ani práci; druhá varianta stejného neurčitého problému (PDF s. 38–42).",
    "wiki-online-dp-vertices-prefix-omega": "Ω(n) je pouze dolní mez práce, počet povinných prefixů chybí; nelze určit nabízený těsný řád (PDF s. 42).",
    "wiki-online-regex-global-decomposition": "Autentická historická praktická úloha, ale archiv nemá ověřené řešení a původní karta pouze opakuje kritéria zadání; neověřenou úlohu neponecháváme v testeru (PDF s. 4, 17–19).",
    "wiki-p12-all-subsets-square": "Ω(n²2ⁿ) za standardního modelu, ale horní O(n²2ⁿ) není zaručena bez ceny kompozice/přístupu. Lepší lineární/lower varianty zůstávají (PDF s. 13, 42).",
    "wiki-p12-all-subsets-upper": "Exponenciální počet položek neomezuje shora čas dekompozice ani paměťového přístupu; nabízená horní mez není zaručena (PDF s. 13, 42).",
    "wiki-p12-edge-power-set": "2^m návštěv neudává horní mez v počtu vrcholů n, ani není určena hustota grafů s takovou potřebou; již pokryto jasnou all-subsets-lower (PDF s. 42).",
    "wiki-p12-fixed-edge-prefix": "Volba lineární není jednoznačná bez míry velikosti a kódování vah; jedna metoda může být lineární v délce binárního zápisu, jiná ne (PDF s. 42).",
    "wiki-p12-permutation-no-all": "Neurčuje povinnou návštěvu všech možných podmnožin ani práci; historické O(n) není Θ(n). Ponechána přesněji formulovaná all-subsets-linear (PDF s. 42).",
    "wiki-p12-subgraph-half": "Pouhá charakteristika možného podgrafu neudává nutný počet vyřešených podinstancí; není ani určeno, zda jsou podgrafy indukované (PDF s. 42).",
    "wiki-p12-subgraph-log": "Možné podgrafy s log n vrcholy nejsou totéž co log n binárních proměnných; neurčeny typ podgrafu, návštěvy a cena (PDF s. 42).",
    "wiki-p12-tree-global-2018": "Tentýž problém a tentýž rozbor jako úplnější autentická varianta 2021, která navíc žádá konfigurační proměnné (PDF s. 4, 9–19).",
    "wiki-p12-two-zero-n-indices": "Kvadratický počet položek sám neurčuje čas jedné položky; nedostatek podmínek pro jediný klíč (PDF s. 42).",
    "wiki-p12-undefined-k-m": "V zadání není definováno M, které přímo vstupuje do ceny kompozice a dekompozice; nelze nezávisle ověřit horní mez (PDF s. 42).",
    "wiki-p12-vertex-edge-constant": "Počet dvojic vrchol–hrana a kubická paměť v nejhorším případě předpokládají jednoduchý hustý graf, plnou tabulku a přímý přístup; podmínky v otázce nejsou (PDF s. 38–42).",
    "wiki-p12-vertex-edge-n-work": "Starý klíč zaměňuje horní O(n) práce na položku za dolní Ω(n), a hustý graf za každý graf; dolní Ω(n⁴) z něj neplyne (PDF s. 42).",
    "wiki-p12-vertex-edge-no-cost": "n·m možných klíčů neudává počet návštěv ani náklady na položku; starý kubický klíč nezaručen (PDF s. 42)."
};
    var corrections = {
    "A84": {
        "reason": "Úplný Las Vegas a randomizovaný Quicksort, ne libovolný Quicksort (KOP07 PDF s. 2, 4, 7–8).",
        "answer": "Doba běhu je náhodná proměnná; u úplného Las Vegas algoritmu je výsledek správný. Příkladem je randomizovaný Quicksort nebo hledání v náhodné permutaci. Přednáška u rozhodovacích problémů rozlišuje i asymptoticky úplné a podstatně neúplné řešiče."
    },
    "A85": {
        "reason": "Známá časová mez/rozpočet neimplikuje nutně identický čas s předčasným ukončením (KOP07 PDF s. 2–3, 8).",
        "answer": "Monte Carlo algoritmus má známý časový rozpočet či mez doby běhu; výsledek nebo kvalita řešení je náhodná proměnná. U rozhodování může být odpověď chybná, jednostranně či oboustranně. Opakování může zvýšit pravděpodobnost úspěchu nebo kvalitu výsledku."
    },
    "E44": {
        "reason": "Výslovně odlišit velikost od parametrů hypotézy, aby šlo je nezávisle měnit (KOP08 PDF s. 9, 12–13).",
        "question": "Máte experimentálně vyhodnotit, zda chování algoritmu, který automaticky nastavuje počáteční teplotu simulovaného ochlazování, odpovídá teorii, kterou jste vymysleli, a která zahrnuje několik parametrů instance. Zajímá vás také, zda tyto parametry stačí k charakterizaci instance z hlediska práce algoritmu. Velikost instance zde není jedním z parametrů vaší teorie."
    },
    "E59": {
        "reason": "Experiment testuje empirický trend, ne matematicky dokazuje univerzální nejhorší mez (KOP08 PDF s. 3–6, 12–13, 20).",
        "question": "Máte experimentálně vyhodnotit, zda doba běhu Las Vegas randomizovaného algoritmu roste nejvýše s kvadrátem velikosti instance. Chcete o tom napsat teoretický článek. Posuzujete empirický růst střední doby běhu na generované třídě instancí, nikoli formální důkaz asymptotické meze pro všechny instance."
    },
    "E60": {
        "reason": "Pro teoretický trend a kontrolované velikosti volíme generovanou třídu, nikoli libovolné provozní vzorky (KOP08 PDF s. 3–4, 12–15, 20, 25–27).",
        "question": "Máte experimentálně vyhodnotit, zda relativní kvalita Monte Carlo randomizovaného algoritmu neklesá s rostoucí velikostí instance. Cílem je teoreticky porovnat chování na kontrolované generované třídě instancí, ne hodnocení praktického nasazení."
    },
    "E61": {
        "reason": "Opraven jazykový omyl „charakteristickou instanci“ na charakteristiku instance (KOP08 PDF s. 9, 12–13).",
        "question": "Máte experimentálně vyhodnotit, zda randomizovaný algoritmus, který vyvíjíte, je citlivý na určitou charakteristiku instance."
    },
    "E63": {
        "reason": "Průměr u symetrického rozdělení uvádět spolu s charakteristikou rozptylu (KOP08 PDF s. 13).",
        "answers": {
            "2": "Zjistíte statistické rozložení počtu kroků a pokud je symetrické, použijete průměr spolu s charakteristikou rozptylu."
        }
    },
    "E43": {
        "reason": "Dosažitelnost roste podmíněně při povolení nepřípustných mezistavů (KOP09 PDF s. 9–11).",
        "answers": {
            "6": "může zlepšit dosažitelnost ve stavovém prostoru, pokud připustíme průchody přes nepřípustné konfigurace"
        }
    },
    "E46": {
        "reason": "Opraven překlep; nízká teplota se vztahuje k měřítku zhoršení kritéria (KOP09 PDF s. 23, 37).",
        "question": "Pokud je počáteční teplota u SA (simulované ochlazování) nízká vzhledem k typickým zhoršením kritéria, má algoritmus tendenci uváznout v lokálním minimu."
    },
    "E49": {
        "reason": "Ekvivalence platí pro průměrnou geometrickou rychlost ochlazování (KOP09 PDF s. 27, 32, 35).",
        "question": "Při geometrickém ochlazování T ← αT, 0 < α < 1, čemu odpovídá zvýšení počtu iterací při konstantní teplotě u SA (equilibrium) z hlediska průměrné rychlosti ochlazování na krok?"
    },
    "E54": {
        "reason": "Zpřesnění vlastnosti instance, ne obecné obtížnosti (KOP09 PDF s. 33–38).",
        "answers": {
            "2": "závisí na hloubce lokálních minim konkrétní instance"
        }
    },
    "E33": {
        "reason": "Obtížné instance s hlubokými lokálními optimy mohou vyžadovat pomalejší konvergenci; ne univerzální pravidlo (KOP10 PDF s. 41–46).",
        "answers": {
            "2": "závisí na obtížnosti instance; hluboká lokální optima mohou vyžadovat delší exploraci a pomalejší konvergenci"
        }
    },
    "E80": {
        "reason": "Větší dobře inicializovaná populace umožňuje více diverzity, ale nezaručuje ji (KOP10 PDF s. 18, 57).",
        "question": "Umožňuje větší vhodně inicializovaná populace zachovat větší diverzitu (nikoli ji zaručit)?"
    },
    "E88": {
        "reason": "Doplněn model: jeden náhodně generovaný soused, který je přijat jen při zlepšení, shoda ponechá rodiče. V něm metoda odpovídá first improvement dle kurzu (KOP09 PDF s. 18; KOP10 PDF s. 64).",
        "question": "Genetický algoritmus tvoří novou generaci stylem µ + λ, tj. ke generaci o µ jedincích se přidá λ nových a z celku se vybere opět µ nejlepších jedinců. Pro µ = λ = 1 nechť každý potomek vzniká náhodným výběrem jednoho souseda rodiče; při shodě zůstává rodič. Tento algoritmus je pak vlastně:"
    },
    "wiki-p10-scaling-pressure-direction": {
        "reason": "Směr změny tlaku závisí na transformaci při selekci úměrné škálované zdatnosti; monotónní transformace sama standardní turnaj nezmění (KOP10 PDF s. 43, 47, 49–50).",
        "question": "Zavedení lineárního škálování u GA při ruletovém výběru s pravděpodobností úměrnou škálované zdatnosti:",
        "answers": {
            "3": "Může zvýšit či snížit selekční tlak nebo jej ponechat beze změny podle koeficientů a rozložení zdatností."
        }
    },
    "wiki-p12-binary-log": {
        "reason": "Základ logaritmu 2, běžné celočíselné zaokrouhlení a konstantní přímý přístup jsou nezbytné pro Θ(N) (KOP12 PDF s. 38–42).",
        "question": "Dynamické programování používá jako klíč k výběru z paměti řešení podinstancí k-tici binárních proměnných, kde k = log₂ N a N je velikost instance. Postup výpočtu je od triviálních podinstancí k finálnímu řešení, každou hodnotu je třeba vypočíst. Složitost kompozice a dekompozice je konstantní. Předpokládejte běžné celočíselné zaokrouhlení k a konstantní přímý přístup do paměti. Algoritmus je:",
        "answers": {
            "2": "pouze pseudopolynomiální (ne polynomiální v jemné míře)"
        }
    },
    "wiki-p12-n-log-p": {
        "reason": "Konstantní přístup do paměti a rozlišení těsného kubického řádu od volné horní meze (KOP12 PDF s. 38–42).",
        "question": "Dynamické programování řeší problém, kde každá instance i podinstance je charakterizována počtem prvků n a celočíselným parametrem P. Postup výpočtu je od triviálních podinstancí k finálnímu řešení. Dá se dokázat, že je třeba vyřešit podinstance pro všechna n, ale pro každé n pouze Θ(log(P)) instancí. Kompozice a dekompozice mají konstantní složitost. Algoritmus je:\n\nNápověda: připomeňte si jemnou míru velikosti instance. Předpokládejte konstantní přímý přístup do paměti; „kubický“ znamená těsný kubický řád růstu.",
        "answers": {
            "2": "pouze pseudopolynomiální (ne polynomiální v jemné míře)"
        }
    },
    "wiki-p12-memory-global": {
        "reason": "Čistá/přesná dekompozice je vlastnost možné rekonstrukce optima, nikoli počtu výsledků vrácených implementací (KOP12 PDF s. 17–19, 44).",
        "answer": "**Jedna možná exaktní dekompozice (nikoli oficiální vzor):** V běžném diskrétním modelu mají velikosti a adresy celočíselné jednotky paměti. Sestrojíme graf konfliktů: vrcholy jsou Vᵢ, hrana znamená překryv dob života, pro hranu se paměťové intervaly [aᵢ,aᵢ+sᵢ) a [aⱼ,aⱼ+sⱼ) nesmějí protínat. Pro pevnou velikost paměti B zvolíme jednu nepřiřazenou proměnnou a vytvoříme podinstance pro každou přípustnou adresu 0…B−sᵢ. Podinstance nese zbývající vrcholy i dříve přidělené intervaly; adresy porušující konflikty vyřadíme. Triviální případ: všechny proměnné jsou přiděleny, nebo žádná přípustná adresa neexistuje. Kompozice spojí zvolenou adresu s korektním výsledkem podinstance. Dekompozice je exaktní, protože pokrývá všechny přípustné adresy a každým krokem ubývá jedna nepřidělená proměnná. Projdeme nebo binárně hledáme nejmenší proveditelné B mezi maxᵢ sᵢ a Σᵢ sᵢ; proveditelnost je monotónní v B. Skutečné konfigurační proměnné jsou adresy aᵢ (obor nezáporných celých čísel, pro dané B od 0 do B−sᵢ), časy a velikosti jsou parametry instance. Rozklad je čistý (zachovává alespoň jedno optimum) a je i přesný, pokud při možnosti zachovat všechny stejně dobré větve dovolí rekonstruovat všechna optima. Druh dekompozice je vlastnost možnosti rekonstrukce, nikoli toho, kolik výsledků konkrétní implementace nakonec uloží nebo vrátí. Výsledný algoritmus nemusí mít polynomiální složitost.\n\nKritéria samokontroly, ne oficiální řešení: Rozlište vstupní životnosti a velikosti od hledaných adres. Uveďte základní případ a důvod, proč jsou následné podinstance menší. Při kompozici ověřte, že žádné paměťové úseky současně živých proměnných nekolidují, adresy se za života nemění a lze vyhodnotit celkovou obsazenou paměť. Jasně oddělte proveditelnost od optimality a zdůvodněte, zda rozklad zachovává jedno, všechna, nebo žádné zaručené optimum."
    },
    "wiki-p12-tree-global-2021": {
        "reason": "Čistá/přesná dekompozice je vlastnost možné rekonstrukce optima, nikoli počtu výsledků vrácených implementací (KOP12 PDF s. 17–19, 44).",
        "answer": "**Jedna možná exaktní dekompozice (nikoli oficiální vzor):** Zvolte celočíselný limit k výměn. Podinstancí F(U,k) je otázka/optimalizace přeměny aktuálního binárního stromu U na cílový T′ nejvýše k povolenými sousedskými výměnami. Triviální případ: U izomorfní s T′ při zachování označení listů → prázdná posloupnost; k=0 a U neizomorfní → neexistuje řešení. Jinak pro každou povolenou výměnu o vytvořte podinstanci F(o(U),k−1). Kompozice předřadí o k výsledné posloupnosti a vybere nejkratší z proveditelných variant. To je exaktní rekurzivní rozklad podle prvního kroku: zahrne každou možnou první výměnu, zmenšuje k, a některé podinstance se mohou opakovat (memoizace podle kanonického stromu se zachováním označení listů a k). Zvyšujte k od nuly; první proveditelná posloupnost je optimální. Pro konečný prostor stromů s danými listy lze při nedosažitelnosti skončit nejpozději u |S|−1, kde S je množina všech stavů/stromů příslušného typu. Konfigurační proměnné mohou být posloupnost výměn: každá určuje konkrétní hranu a výběr dvojice incidentních podstromů, v daném mezistromu musí jít o platnou výměnu; délka posloupnosti je proměnná s konečným zkoumaným limitem. Rozklad je čistý (zachovává alespoň jedno optimum) a je i přesný, pokud při možnosti zachovat všechny stejně dobré větve dovolí rekonstruovat všechna optima. Druh dekompozice je vlastnost možnosti rekonstrukce, nikoli toho, kolik výsledků konkrétní implementace nakonec uloží nebo vrátí. Exaktnost neznamená efektivní polynomiální čas.\n\nKritéria samokontroly, ne oficiální vzorové řešení: Nejdříve oddělte to, co je úlohou dáno, od konfiguračních proměnných a uveďte jejich přípustné hodnoty. Poté pojmenujte podinstance, ukončení a význam řešení každé podinstance. Zkontrolujte, že složený výsledek používá jen povolené výměny, zachovává požadované označení listů a končí v cílovém stromu. Proč by kompozice zachovala optimum, pokud to tvrdíte?",
        "appendNote": "Stejné prostředí a podobná historická úloha bez dodatečného požadavku na konfigurační proměnné: S014 p2 verze D Q6 (5. 2. 2018), stejný soubor S086."
    }
};
    var source = global.kopExamSets.getQuestions("exam-all-2026")
        .concat(global.kopWikiExamSets.getQuestions("wiki-all-2026"));
    var sourceIds = new Set(source.map(function (q) { return q.examSource; }));
    function own(obj, key) { return Object.prototype.hasOwnProperty.call(obj, key); }
    Object.keys(excluded).concat(Object.keys(corrections)).forEach(function (id) {
        if (!sourceIds.has(id) || (own(excluded, id) && own(corrections, id))) {
            throw new Error("Neplatná redakční revize: " + id);
        }
    });
    var active = source.filter(function (q) { return !own(excluded, q.examSource); }).map(function (q) {
        if (!own(corrections, q.examSource)) return q;
        var change = corrections[q.examSource], copy = Object.assign({}, q);
        if (own(change, "question")) copy.question = change.question;
        if (own(change, "answer")) copy.answer = change.answer;
        if (own(change, "answers")) copy.answers = Object.assign({}, q.answers, change.answers);
        copy.note = q.note + "\n\n**Redakční upřesnění podle přednášek 2026:** " + change.reason
            + (change.appendNote ? "\n\n" + change.appendNote : "");
        return copy;
    });
    global.kopExamEditorial = {
        excluded: excluded,
        corrections: corrections,
        getQuestions: function (id) {
            if (id === "exam-all-2026") return active.slice();
            if (/^exam-lecture-(7|8|9|10|11|12)$/.test(id || "")) {
                return active.filter(function (q) { return q.examLecture === Number(id.slice(13)); });
            }
            return [];
        }
    };
})(window);
