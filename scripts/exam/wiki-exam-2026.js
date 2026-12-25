// Historical exam sources supplied by the student and checked on FIT Wiki; no newly generated questions.
// Wiki-derived adaptations: CC BY-NC-SA 4.0, see docs/wiki-exam-audit-2026-12-25.md.
(function (global) {
    "use strict";
    var entries = [
    {
        "id": "online-midterm-randomized-comparison",
        "lecture": 7,
        "lecturePages": "2–5, 7–8",
        "question": "Co jsou to randomizované algoritmy? Uveďte příklady. Kde se používají? Jaké jsou výhody/nevýhody oproti deterministickým algoritmům?",
        "explanation": "Randomizovaný algoritmus používá během výpočtu náhodnou volbu; na stejném vstupu tak může mít jiný průběh. Deterministický algoritmus má na stejném vstupu při stejných podmínkách stejný postup. Příklady: hledání jehly náhodnými pokusy s pevným limitem (Monte Carlo) nebo procházením náhodné permutace (úplný Las Vegas), případně náhodné přiřazení pro MAX-k-SAT. Použití: vyhledávání a hledání kvalitních řešení optimalizačních úloh. Nezávislé opakování může zvýšit pravděpodobnost úspěchu nebo při ponechání nejlepšího řešení zlepšit kvalitu. Monte Carlo může při omezeném rozpočtu chybovat nebo vrátit různě kvalitní výsledek; úplný Las Vegas vrátí správný výsledek, ale doba běhu se mění. Randomizace není automaticky rychlejší ani zárukou lepšího výsledku.",
        "sources": [
            "MI-PAA, zápočet 30.11.2016, varianta F, otázka 12; druhý list paa-2016-11-30-f-2.jpg"
        ],
        "onlineSources": [
            "https://fit-wiki.cz/škola/předměty/mi-paa/paa_test_2016-verze-f"
        ],
        "originKind": "credit",
        "status": "reviewed-candidate",
        "format": "open-self-check"
    },
    {
        "id": "p8-ga-selection-pressure-eval",
        "status": "reviewed-candidate",
        "format": "multiple",
        "lecture": 8,
        "lecturePages": "8:18–27,55–57; 10:43–46,59",
        "question": "Máte experimentálně vyhodnotit, zda Vaše aplikace genetického algoritmu správně zachází se selekčním tlakem.",
        "answers": [
            "Budete sledovat vývoj průměrné, minimální a maximální zdatnosti jednotlivých generací.",
            "Použijete lehké i těžké instance.",
            "Budete měřit závislost výpočetního času na počtu generací.",
            "Výpočet spustíte opakovaně pro každou instanci."
        ],
        "correct": [
            1,
            2,
            4
        ],
        "explanation": "Vývoj zdatnosti a divergence/konvergence poskytují diagnostiku funkčnosti řízení tlaku. Potřebujeme pokrýt odlišnou obtížnost a opakovat výpočet na každé instanci. Závislost času na počtu generací sama neměří selekční tlak. Přímou kontrolou tlaku je četnost výběru nejlepšího jedince, zde se ale ověřuje chování celé aplikace.",
        "sources": [
            "S014 p2 D5, 5. 2. 2018",
            "S039 Q5 = S040 p2 obraz 1, 10. 1. 2025, ekvivalentní Moodle varianta („Musíte měřit“ místo „Budete měřit“), 1/2/4",
            "S029 p35–36"
        ]
    },
    {
        "id": "p8-chaotic-one-run",
        "status": "reviewed-candidate",
        "format": "open-self-check",
        "lecture": 8,
        "lecturePages": "18–27,56–60",
        "question": "Zjišťujete vliv parametru randomizované lokální iterativní heuristiky na kvalitu výsledku. Provedli jste jeden běh algoritmu na více instancích pro každou hodnotu parametru. Výsledná závislost je zcela chaotická, přestože by k tomu tak být nemělo.",
        "answers": [
            "Je to důkaz, že kvalita na parametru nezávisí.",
            "Použijete vizualizaci vývoje ceny, abyste zjistili, zda jiné parametry nejsou zcela nevhodně nastaveny.",
            "Algoritmus spouštíte opakovaně na každé instanci.",
            "Pokud to není domácí úkol, použijete statistické testy významnosti, abyste zjistili potřebný počet opakování."
        ],
        "explanation": "Historický přepis uvádí jako správné B, C a D. B a C jsou přímo opřeny o KOP08: Jediný běh na instanci neposkytuje spolehlivý odhad: oddělte variabilitu náhodného generátoru od variability mezi instancemi. Vizualizace v bílé skříňce může odhalit nevhodné nastavení jiných parametrů. Opakování nejprve vyhodnoťte po jednotlivých instancích. Volba 4 odpovídá experimentálnímu plánování s požadovanou přesností nebo statistickou silou; samotný p-value z jediného pokusu potřebný počet opakování neurčuje a neprokazuje nezávislost. U D bez upřesnění experimentálního plánování není poctivé vynucovat jediný binární klíč.",
        "sources": [
            "S016 p2 C5, 5. 2. 2019, historický klíč B/C/D",
            "S029 p24 druhá úplná úloha",
            "S019 p3 A5, 25. 1. 2019, původní fotografie; p1 je jen neúplná vzpomínka"
        ]
    },
    {
        "id": "online-invalid-offspring",
        "lecture": 9,
        "lecturePages": "9–11",
        "question": "Pokud genetický algoritmus vytvoří jedince, který nesplňuje podmínky (není řešením), co se s ním dá udělat? Uveďte tři možnosti.",
        "explanation": "Kandidáta zahodit a zkusit jiného (ztráta práce), opravit jednoduchou heuristikou (opravená konfigurace je řešení), nebo relaxovat omezení: ponechat neplatnou konfiguraci a zahrnout míru porušení do cenové funkce. Relaxace není oprava; bez vhodného vyvážení ceny a penalizace může algoritmus vrátit neplatnou konfiguraci. Stejné tři přístupy platí pro SA.",
        "sources": [
            "FEL MI-PAA 11.1.2011 A1 a souhrn FEL č. 1",
            "FIT MI-PAA 22.1.2013 A1; 22.1.2014 A1 a obdobný dotaz B1 pro SA"
        ],
        "onlineSources": [
            "https://fit-wiki.cz/škola/předměty/mi-paa/paa_znama_zadani_u_zkousky_fel1011",
            "https://fit-wiki.cz/škola/předměty/mi-paa/paa_znama_zadani_u_zkousky_fel_reseni",
            "https://fit-wiki.cz/škola/předměty/mi-paa/paa_zkouska_2013-01-22",
            "https://fit-wiki.cz/škola/předměty/mi-paa/paa_zkouska_2014-01-22"
        ],
        "originKind": "exam",
        "status": "reviewed-candidate",
        "format": "open-self-check"
    },
    {
        "id": "online-sa-best-so-far",
        "lecture": 9,
        "lecturePages": "22–23, 27–28, 35, 43–44",
        "question": "Při simulovaném ochlazování s pevnými parametry dostáváme při opakovaném spuštění ze stejného počátečního stavu rozdílné výsledky, někdy horší než počáteční řešení. Jaké mohou být příčiny a možnosti nápravy?",
        "explanation": "SA náhodně vybírá sousedy a připouští i zhoršení, proto stejný počáteční stav nezaručuje stejný průběh. Poslední stav nemusí být nejlepší navštívený. Uchovávejte nejlepší dosud nalezené platné řešení, inicializujte je počátečním řešením a na konci je vraťte místo posledního stavu. Změřte průběhy a ověřte vhodnost počáteční teploty, rychlosti ochlazování a ukončení; jedinou příčinu ze samotného pozorování nelze určit.",
        "sources": [
            "FEL MI-PAA 3.2.2009 B1; souhrn FEL č. 34, rekonstrukce z textového záznamu"
        ],
        "onlineSources": [
            "https://fit-wiki.cz/škola/předměty/mi-paa/paa_znama_zadani_u_zkousky_fel0809",
            "https://fit-wiki.cz/škola/předměty/mi-paa/paa_znama_zadani_u_zkousky_fel_reseni"
        ],
        "originKind": "exam",
        "status": "reviewed-candidate",
        "format": "open-self-check"
    },
    {
        "id": "online-sa-diversification",
        "lecture": 9,
        "lecturePages": "5–6, 22–23",
        "question": "Jaký je nejčastější způsob diverzifikace v simulovaném ochlazování?",
        "explanation": "Dovolit i zhoršující tahy. Pro kladné zhoršení δ je pravděpodobnost přijetí exp(−δ/T). Při vyšší teplotě je přijetí zhoršení pravděpodobnější, takže se metoda snáze vzdálí od lokálního minima a prozkoumá další části prostoru. Při nízké teplotě převládá intenzifikace. Samotné vysoké T nezaručuje nalezení globálního optima.",
        "sources": [
            "FIT MI-PAA 22.1.2014 varianta C, otázka 2 (img_1164.jpg)"
        ],
        "onlineSources": [
            "https://fit-wiki.cz/škola/předměty/mi-paa/paa_zkouska_2014-01-22"
        ],
        "originKind": "exam",
        "status": "reviewed-candidate",
        "format": "open-self-check"
    },
    {
        "id": "online-sa-dynamic-cooling",
        "lecture": 9,
        "lecturePages": "27, 31–35",
        "question": "Popište alespoň jednu metodu, která přizpůsobí rychlost ochlazování v simulovaném ochlazování. Jakou zpětnou vazbu lze použít?",
        "explanation": "Zpětnou vazbou může být počet zlepšení a počet pokusů ve vnitřní smyčce. Přednáška navrhuje zpočátku N≈n (velikost instance), ukončit vnitřní smyčku po N zlepšeních nebo 2N pokusech a potom ochladit. Tak měníme skutečnou délku pobytu na teplotě podle průběhu hledání. Při geometrickém ochlazování T←αT je při pevném N menší α rychlejší ochlazování; při pevném α větší N pomalejší. Pro průměrnou rychlost je rozhodující α^(1/N). Volba počáteční teploty je jiný problém.",
        "sources": [
            "FIT MI-PAA 6.1.2014 B1; 4.1.2013 A1; 15.1.2013 A1; 23.1.2012 B1 (tematicky obdobné)"
        ],
        "onlineSources": [
            "https://fit-wiki.cz/škola/předměty/mi-paa/paa_zkouska_2013-01-06",
            "https://fit-wiki.cz/škola/předměty/mi-paa/paa_zkouska_2013-01-04",
            "https://fit-wiki.cz/škola/předměty/mi-paa/paa_zkouska_2013-01-15",
            "https://fit-wiki.cz/škola/předměty/mi-paa/paa_zkouska_2012-01-23"
        ],
        "originKind": "exam",
        "status": "reviewed-candidate",
        "format": "open-self-check"
    },
    {
        "id": "online-sa-initial-temperature-methods",
        "lecture": 9,
        "lecturePages": "37–42",
        "question": "Popište alespoň dvě metody, které přizpůsobí počáteční teplotu v simulovaném ochlazování konkrétní instanci.",
        "explanation": "Chceme, aby i zhoršující tahy na začátku měly dost vysokou pravděpodobnost přijetí (přednáška typicky >0,9). Známe-li hloubku δ nebo máme-li její odhad, z p=exp(−δ/T) vyjde T₀=−δ/ln p. Jinak spustíme zkušební SA a rychle zvyšujeme T, až pozorovaný podíl přijatých zhoršení dosáhne cíle; poté se vrátíme na počáteční stav. Třetí možnost: navzorkovat zhoršující tahy a numericky odhadnout T pro požadovanou pravděpodobnost přijetí.",
        "sources": [
            "FIT MI-PAA 6.1.2014 A1 (index 2014, URL 2013); 18.1.2013 A1; 22.1.2014 D1"
        ],
        "onlineSources": [
            "https://fit-wiki.cz/škola/předměty/mi-paa/paa_zkouska_2013-01-06",
            "https://fit-wiki.cz/škola/předměty/mi-paa/paa_zkouska_2013-01-18",
            "https://fit-wiki.cz/škola/předměty/mi-paa/paa_zkouska_2014-01-22"
        ],
        "originKind": "exam",
        "status": "reviewed-candidate",
        "format": "open-self-check"
    },
    {
        "id": "p10-inversion",
        "status": "reviewed-candidate",
        "format": "multiple",
        "lecture": 10,
        "lecturePages": "37",
        "question": "V genetickém algoritmu používáme operátor inverze, jestliže:",
        "answers": [
            "chceme potlačit statistickou nevyváženost uniformního křížení",
            "chceme potlačit statistickou nevyváženost jednobodového křížení",
            "současně používáme uniformní stochastický výběr"
        ],
        "correct": [
            2
        ],
        "explanation": "Jednobodové (i dvoubodové) křížení závisí na pořadí genů. Inverze mění pořadí identifikovaných genů v chromozomu bez změny významu jedince, čímž omezuje tuto závislost. Uniformní křížení je samo alternativou bez tohoto zkreslení; stochastické univerzální vzorkování je metoda selekce, nikoli náprava tohoto problému.",
        "sources": [
            "S029 p32 úloha 78",
            "S065 p5 Q4, 10. 2. 2023, klasifikovaný Moodle: 2",
            "S012 p2 A4, 24. 1. 2017, původní list"
        ]
    },
    {
        "id": "p10-roulette-rank-scaling",
        "status": "reviewed-candidate",
        "format": "multiple",
        "lecture": 10,
        "lecturePages": "45,47–53",
        "question": "Algoritmus, který má za běhu upravovat selekční tlak v genetickém algoritmu s výběrem ruletou, může přímo nastavovat:",
        "answers": [
            "konstanty převodu ranku (pořadí zdatnosti) na pravděpodobnost výběru",
            "konstanty lineárního škálování",
            "pravděpodobnost aplikace operátoru „cut and splice“"
        ],
        "correct": [
            1,
            2
        ],
        "explanation": "Výseče rulety odpovídají výběrovým pravděpodobnostem. Ty lze řídit transformací zdatnosti lineárním škálováním nebo převodem pořadí (ranking). Změna cut-and-splice je operátor tvorby potomků, ne parametr výběrové pravděpodobnosti. Nezaměnit s konkrétní variantou, která již používá pouze lineární škálování.",
        "sources": [
            "S014 p1 D4, 5. 2. 2018",
            "S027 p2 Q5, 25. 1. 2022 (volba 1 v pokusu Nevím)",
            "S029 p16 pátá úloha"
        ]
    },
    {
        "id": "p10-scaling-pressure-direction",
        "status": "reviewed-candidate",
        "format": "multiple",
        "lecture": 10,
        "lecturePages": "43,49–52",
        "question": "Zavedení lineárního škálování u GA:",
        "answers": [
            "Zvýší selekční tlak.",
            "Sníží selekční tlak.",
            "Sníží nebo zvýší selekční tlak podle aktuální hodnoty fitness v populaci.",
            "Nesouvisí se selekčním tlakem."
        ],
        "correct": [
            3
        ],
        "explanation": "Selekční tlak je pravděpodobnost výběru nejlepšího jedince. Transformace f′ = af + b mění poměr nejlepší zdatnosti k součtu zdatností. Podle nastavených koeficientů a rozložení zdatnosti může tlak růst či klesat (nebo zůstat stejný); zavedení škálování není samo o sobě zárukou jednoho směru.",
        "sources": [
            "S029 p29 úloha 45, historická kompilace bez zaručeného klíče"
        ]
    },
    {
        "id": "p10-speed-up-mutation-divergence",
        "status": "reviewed-candidate",
        "format": "multiple",
        "lecture": 10,
        "lecturePages": "43–46",
        "question": "V genetickém algoritmu je třeba urychlit konvergenci. Možností je upravit pravděpodobnost mutace nebo zvýšit selekční tlak. Platí:",
        "answers": [
            "přednostně zvýšíme selekční tlak, pracujeme s minimální potřebnou mutací",
            "přednostně zvýšíme pravděpodobnost mutace",
            "pokud zvýšíme selekční tlak, může být potřeba o něco zvýšit i pravděpodobnost mutace, abychom se vyhnuli divergenci"
        ],
        "correct": [
            1
        ],
        "explanation": "Při vyšším selekčním tlaku převažuje využití dobrých jedinců, takže konvergence se typicky urychlí. Mutace přidává šum a podporuje průzkum; její zvýšení nepoužíváme jako první krok k urychlení. Při snížení selekčního tlaku může být naopak nutné snížit mutaci, aby šum nezpůsobil divergenci. Zvýšení tlaku hrozí zejména degenerací, nikoli divergencí.",
        "sources": [
            "S004 A4, 26. 1. 2015, čitelný originál",
            "S029 p34–35 rozšířená varianta se čtvrtou možností"
        ]
    },
    {
        "id": "online-evolution-types-compare",
        "lecture": 10,
        "lecturePages": "61–63",
        "question": "Uveďte rozdíly mezi hlavními druhy evolučních algoritmů podle typické reprezentace a operátorů.",
        "explanation": "Genetické algoritmy (GA): diskrétní skalární vektory, např. binární řetěz, převážně křížení a malé mutace. Genetické programování (GP): strom, formule, program nebo graf; výměna částí/podstromů a mutace. Evoluční strategie (ES): reálné vektory a parametry rozdělení, adaptivní mutace např. normálním rozdělením. Evoluční programování (EP): automaty či programy pevné struktury, stochastická adaptivní mutace. Jde o typické rodiny a operátory uvedené v tabulce přednášky, nikoli definici jediného přípustného algoritmu.",
        "sources": [
            "FIT MI-PAA 22.1.2014 C1, img_1164.jpg"
        ],
        "onlineSources": [
            "https://fit-wiki.cz/škola/předměty/mi-paa/paa_zkouska_2014-01-22"
        ],
        "originKind": "exam",
        "status": "reviewed-candidate",
        "format": "open-self-check"
    },
    {
        "id": "online-ga-elitism-best-so-far",
        "lecture": 10,
        "lecturePages": "41–46, 56–57, 59, 64",
        "question": "Genetický algoritmus používá ruletový výběr. Při opakovaném spuštění ze stejné počáteční populace dává rozdílná řešení, často horší než počáteční řešení. Co můžeme udělat pro nápravu?",
        "explanation": "Náhodná selekce, křížení a mutace vedou k rozdílným běhům. Při úplné náhradě populace může nejlepší jedinec zmizet. Elitismus zachovává několik nejzdatnějších jedinců; alternativně uchováme nejlepší platné řešení mimo populaci a vrátíme je na konci (zahrneme počáteční populaci). Sledujeme průběh nejlepší i průměrné zdatnosti a diverzitu a podle měření ladíme tlak či mutaci. Samotná odlišnost běhů není porucha.",
        "sources": [
            "FEL MI-PAA 11.1.2011 B2, rekonstrukce z textového záznamu"
        ],
        "onlineSources": [
            "https://fit-wiki.cz/škola/předměty/mi-paa/paa_znama_zadani_u_zkousky_fel1011"
        ],
        "originKind": "exam",
        "status": "reviewed-candidate",
        "format": "open-self-check"
    },
    {
        "id": "online-ga-tournament-convergence-measurement",
        "lecture": 10,
        "lecturePages": "8:18–27; 10:43,46,54,59",
        "question": "Genetický algoritmus s turnajovým výběrem: jak zrychlíme konvergenci a co budeme měřit?",
        "explanation": "Obvykle zvýšíme velikost turnaje k a tím selekční tlak, při zachování dostatečné diverzity. Měříme nejlepší, průměrnou a případně minimální zdatnost po generacích, rozptyl/diverzitu a počet generací nebo objektivní počet vyhodnocení do předem určeného cíle. Vyhodnocení zopakujeme na stejných relevantních instancích s různými náhodnými běhy. Rychlá ztráta diverzity sama není důkaz rychlého dosažení kvalitního řešení.",
        "sources": [
            "FIT MI-PAA 18.1.2013 B1, studentský záznam"
        ],
        "onlineSources": [
            "https://fit-wiki.cz/škola/předměty/mi-paa/paa_zkouska_2013-01-18"
        ],
        "originKind": "exam",
        "status": "reviewed-candidate",
        "format": "open-self-check"
    },
    {
        "id": "online-tournament-fine-pressure",
        "lecture": 10,
        "lecturePages": "43, 54–55",
        "question": "Jak se dá nastavit selekční tlak u turnajového výběru? Co lze dělat, když je krok příliš velký a chceme jemnější nastavení?",
        "explanation": "Při jediném nejlepším jedinci v populaci, rovnoměrném výběru k různých jedinců z N bez vracení a volbě nejlepšího je podle přednášky s=k/N. Zvětšením k tlak roste. Jemnější hodnotu získáme např. pravděpodobnostním turnajem (výběr podle pořadí a parametru p) nebo náhodným střídáním turnaje velikosti k a k+1: s=(k+q)/N, jestliže větší turnaj použijeme s pravděpodobností q. Druhý vztah je odvození pro zvolený model bez opakování; při výběru s vracením se pravděpodobnost liší.",
        "sources": [
            "FIT MI-PAA 4.1.2013 B1, otevřená otázka"
        ],
        "onlineSources": [
            "https://fit-wiki.cz/škola/předměty/mi-paa/paa_zkouska_2013-01-04"
        ],
        "originKind": "exam",
        "status": "reviewed-candidate",
        "format": "open-self-check"
    },
    {
        "id": "p10-scaling-ratio",
        "status": "reviewed-candidate",
        "format": "open-self-check",
        "lecture": 10,
        "lecturePages": "43,46,49–52",
        "question": "Změna parametrů lineárního škálování, která má za následek zvětšení poměru zdatnosti nejlepšího a nejhoršího jedince v genetických algoritmech, způsobí diverzifikaci?",
        "answers": [
            "ano",
            "ne"
        ],
        "explanation": "Při jedné pevné, nevyrovnané populaci a kladném monotónním škálování f′ = af + b se zachovaným pořadím (a > 0, f′min > 0) větší poměr f′max/f′min znamená i vyšší pravděpodobnost výběru nejlepšího, f′max/(N·f′avg). Tedy intenzifikaci, nikoli diverzifikaci. Při porovnávání různých populací však samotný poměr best/worst neurčuje selekční tlak. Původní kompilace nedává všechny předpoklady; jde o samostatnou sebekontrolu, ne automatické hodnocení. Starší kompilace k volbě „ne“ dopisuje komentář „způsobí intenzifikaci, protože slabší odpadnou“; intenzifikace je správný směr za výše uvedených podmínek, samotné vymizení slabších jedinců není zaručeno.",
        "sources": [
            "S029 p30 úloha 54, historická kompilace"
        ]
    },
    {
        "id": "online-dp-necessary-conditions",
        "lecture": 12,
        "lecturePages": "16–19, 38–39,43",
        "question": "Algoritmus musí splňovat následující, aby ho bylo možné označit jako dynamické programování:",
        "explanation": "Podle KOP12 vyžaduje DP čistou nebo přesnou (proper) dekompozici a ukládání výsledků podinstancí. Prohledávání okolních stavů patří k lokálním metodám; rozdělení do etap je výhodné pro paměť, ale není povinné.",
        "sources": [
            "FIT MI-PAA 23.1.2012 B4, záznam s výběrem; tester z února 2017, otázka 58"
        ],
        "onlineSources": [
            "https://fit-wiki.cz/škola/předměty/mi-paa/paa_zkouska_2012-01-23",
            "https://fit-wiki.cz/_media/škola/předměty/paa-tester-zkouska.zip"
        ],
        "originKind": "exam",
        "status": "reviewed-candidate",
        "format": "multiple",
        "answers": [
            "prohledává okolní stavy",
            "funguje ve fázích (stages)",
            "používá paměť pro výsledky",
            "používá přesné nebo čisté dekompozice"
        ],
        "correct": [
            3,
            4
        ]
    },
    {
        "id": "p12-all-subsets-linear",
        "status": "reviewed-candidate",
        "format": "multiple",
        "question": "Dynamické programování je aplikováno na permutační problém, instance je množina velikosti n. Dekompozice má složitost Θ(n), kde n je velikost původně zadané instance. Podinstance je charakterizována libovolnou podmnožinou původní množiny. Existují instance, na kterých je nutno vypočíst všechny podinstance. Algoritmus",
        "answers": [
            "je nejvýše polynomiální",
            "je O(2^n)",
            "je pseudopolynomiální",
            "je polynomiální ve velikosti instance"
        ],
        "correct": [],
        "explanation": "Na instancích s nutností zpracovat všech 2ⁿ podmnožin stojí už dekompozice každé podinstance Θ(n) v původním n. Dolní mez Ω(n·2ⁿ) vylučuje O(2ⁿ) i polynomiální čas; žádná z nabídnutých odpovědí není správná. Žlutě označená volba v kompilaci byla sporná; polynomiální faktor nelze z přesné meze O(2ⁿ) vynechat.",
        "sources": [
            "S029 p7, permutační problém, Θ(n), explicitně všechny podinstance; neplést s S019 p3"
        ],
        "lecture": 12,
        "lecturePages": "13,38–42"
    },
    {
        "id": "p12-all-subsets-lower",
        "status": "reviewed-candidate",
        "format": "multiple",
        "question": "Dynamické programování je aplikováno na grafový problém. Podinstance je charakterizována podmnožinou uzlů (libovolnou). Existují instance, na kterých je nutno všechny podinstance vypočíst. Velikost instance se měří počtem uzlů. Algoritmus je",
        "answers": [
            "globální metoda",
            "pseudopolynomiální",
            "lineární",
            "polynomiální"
        ],
        "correct": [
            1
        ],
        "explanation": "Je to globální metoda. Množina n vrcholů má 2ⁿ podmnožin. Zadání výslovně připouští instance, kde se všechny musejí vypočítat; už jen návštěva každé z nich dává exponenciální dolní mez. Nejde o závislost na velikosti binárně zakódovaného čísla.",
        "sources": [
            "S029 p8, první úloha (libovolná podmnožina uzlů)"
        ],
        "lecture": 12,
        "lecturePages": "2–5, 38–42"
    },
    {
        "id": "p12-arbitrary-edge-deletion",
        "status": "reviewed-candidate",
        "format": "multiple",
        "question": "Dynamické programování je aplikováno na problém, kde konfigurační proměnné zobrazují graf s hranami očíslovanými 1…m, kde m je počet hran instance. Velikost instance se měří počtem uzlů n. Kompozice má složitost Θ(m), kde m je počet hran právě dekomponované podinstance. Podinstance jsou tvořené nějakými m−1 hranami, každá je vypočítána. Algoritmus",
        "answers": [
            "má složitost rostoucí nejvýše s druhou mocninou velikosti instance",
            "má složitost rostoucí nejvýše se čtvrtou mocninou velikosti instance",
            "má složitost nejméně exponenciální ve velikosti instance",
            "je pseudopolynomiální"
        ],
        "correct": [
            3
        ],
        "explanation": "Podstatné je „nějakými m−1 hranami, každá je vypočítána“, nikoli „prvními m−1“. Při rekurzivním vynechávání kterékoliv z hran se vyskytují jejich podmnožiny. Už počet různých podmnožin m hran je 2ᵐ. V nejhorším případě proto neplatí ani kvadratická, ani kvartická horní mez v počtu vrcholů. Jde o kombinatorický růst počtu možností, nikoli o pseudopolynomiální závislost na číselné váze.",
        "sources": [
            "S068 Q3 (6. 1. 2022), přímo zobrazené zadání a varianty, dvě odpovědi studenta byly „Nevím“"
        ],
        "lecture": 12,
        "lecturePages": "38–42"
    },
    {
        "id": "p12-binary-N",
        "status": "reviewed-candidate",
        "format": "multiple",
        "question": "Dynamické programování používá klíč k výběru z paměti řešení N-tici binárních čísel proměnných, kde N je velikost instance. Postup výpočtu je od triviálních podinstancí k finálnímu řešení, každou hodnotu je třeba vypočíst. Algoritmus je:",
        "answers": [
            "lineární",
            "pseudopolynomiální",
            "polynomiální",
            "lokální metoda"
        ],
        "correct": [],
        "explanation": "N bitů má 2ᴺ možných přiřazení a zadání říká, že se každá hodnota vypočte. Už počet položek proto vylučuje lineární i polynomiální čas. N je velikost instance, ne její samostatný číselný parametr. Dynamické programování patří v této přednášce ke globálním metodám; žádná nabízená možnost neplatí.",
        "sources": [
            "S029 p6, N-tice; odlišná od k=log N"
        ],
        "lecture": 12,
        "lecturePages": "2–5, 38–42"
    },
    {
        "id": "p12-binary-log",
        "status": "reviewed-candidate",
        "format": "multiple",
        "question": "Dynamické programování používá jako klíč k výběru z paměti řešení podinstancí k-tici binárních proměnných, kde k = logN a N je velikost instance. Postup výpočtu je od triviálních podinstancí k finálnímu řešení, každou hodnotu je třeba vypočíst. Složitost kompozice a dekompozice je konstantní. Algoritmus je",
        "answers": [
            "lineární",
            "pseudopolynomiální",
            "polynomiální",
            "exaktní metoda"
        ],
        "correct": [
            1,
            3,
            4
        ],
        "explanation": "Pro k = log₂ N existuje 2ᵏ = N binárních klíčů (při běžném zaokrouhlení Θ(N)). Všechny položky se vypočtou; při přímém přístupu a konstantní kompozici je čas Θ(N), tedy i polynomiální. Jde o exaktní DP podle podmínek přednášky, nikoli o závislost na číselné velikosti nějakého binárně kódovaného parametru.",
        "sources": [
            "S029 p6, k-tice log N",
            "S069 Q3 (snímek klasifikované úlohy, shodné významy voleb)"
        ],
        "lecture": 12,
        "lecturePages": "38–42"
    },
    {
        "id": "p12-exact-dp",
        "status": "reviewed-candidate",
        "format": "multiple",
        "question": "Dynamické programování:",
        "answers": [
            "je exaktní",
            "zaručuje polynomiální složitost",
            "je aproximativní",
            "využívá dekompozice problémů"
        ],
        "correct": [
            1,
            4
        ],
        "explanation": "V pojetí přednášky DP exaktně kombinuje výsledky podinstancí při čisté nebo přesné dekompozici. Neznamená to záruku polynomiálního času; podle počtu různých podinstancí může být složitost i pseudopolynomiální nebo exponenciální.",
        "sources": [
            "S029 p8, „Dynamické programování:“ s možností „využívá dekompozice problémů“"
        ],
        "lecture": 12,
        "lecturePages": "16–19,38–42"
    },
    {
        "id": "p12-global-classes",
        "status": "reviewed-candidate",
        "format": "multiple",
        "question": "Globální metody",
        "answers": [
            "vždy dávají exaktní výsledek",
            "přibližná dekompozice dává exaktní výsledek",
            "čistá dekompozice dává exaktní výsledek",
            "přesná dekompozice dává exaktní výsledek",
            "mají rekurzivní formulaci"
        ],
        "correct": [
            3,
            4,
            5
        ],
        "explanation": "Globální metoda může být i přibližná, proto není automaticky exaktní. Čistá i přesná dekompozice zachovávají optimum, pokud se podinstance vyřeší exaktně a řešení se správně složí; přesná dovoluje rekonstruovat všechna optima. Rekurzivní formulace není totéž co povinná rekurzivní implementace.",
        "sources": [
            "S029 p25, první skupina „Globální metody“ (5 možností)"
        ],
        "lecture": 12,
        "lecturePages": "2–5,16–19,38–39"
    },
    {
        "id": "p12-half-linear-graph",
        "status": "reviewed-candidate",
        "format": "multiple",
        "question": "Globální metoda je aplikována na grafový problém. Instance je graf, velikost instance n se měří počtem uzlů grafu. Dekompozice produkuje v čase O(n) dvě podinstance, které obsahují vždy poloviční počet uzlů (nevíme které uzly) a hrany mezi nimi. Kompozice a řešení triviální instance je také v konstantním čase. Algoritmus",
        "answers": [
            "dá nutně optimální řešení",
            "je O(n²)",
            "je pseudopolynomiální",
            "je polynomiální ve velikosti instance"
        ],
        "correct": [
            2,
            4
        ],
        "explanation": "Pro n uzlů má strom půlení hloubku O(log n). Součet velikostí podinstancí na každé úrovni je O(n), tedy celkový čas je nejvýše O(n log n). O(n²) je méně těsná, ale pořád správná horní mez. Ze samotné velikosti podinstancí a práce v uzlech neplyne, že kompozice zachová optimum; žádný numerický parametr nezpůsobuje pseudopolynomiální závislost.",
        "sources": [
            "S017 5. 2. 2019, B2 = S016 p1 vložené foto; odpovědi v pořadí vyfotografované varianty",
            "S025 p1 obrázek 1, Q2, stejná čtveřice možností",
            "S029 p25 první úloha má navíc tři možnosti, nezaměňovat za stejný formulář"
        ],
        "lecture": 12,
        "lecturePages": "13–15,16–19"
    },
    {
        "id": "p12-halves-bit-size",
        "status": "reviewed-candidate",
        "format": "multiple",
        "question": "Globální metoda je aplikována na grafový problém. Instance je tvořena grafem a jedním celým číslem M. velikost instance n se měří jemnou mírou (počet bitů popisu instance). Dekompozice produkuje v čase O(n log M) dvě podinstance, které obsahují vždy poloviční počet uzlů (nevíme které uzly) a hrany mezi nimi. Kompozice a řešení triviálních instancí je také v konstantním čase. Platí",
        "answers": [
            "čas jedné dekompozice je polynomiální ve velikosti instance měřené uvedeným způsobem",
            "algoritmus řeší O(N) podinstancí, kde N je počet uzlů",
            "algoritmus je pseudopolynomiální",
            "při řešení dynamickým programováním je pseudopolynomiální"
        ],
        "correct": [
            1,
            2
        ],
        "explanation": "Nechť N je počet vrcholů, zatímco n je délka celého vstupu v bitech. Proto log M ≤ O(n) a jedna dekompozice je nejvýše O(n²). Při půlení počtu vrcholů vzniká binární strom s O(N) uzly celkem. Čas tedy nezávisí pseudopolynomiálně na číselné hodnotě M; přítomnost M ve vstupu nestačí.",
        "sources": [
            "S029 p25, třetí otázka",
            "S016 p2 C2, snímek téže varianty na p3",
            "S018 C2 (shodné foto jako S016 p3); 5. 2. 2019"
        ],
        "lecture": 12,
        "lecturePages": "13–15,38–42"
    },
    {
        "id": "p12-minus-one",
        "status": "reviewed-candidate",
        "format": "multiple",
        "question": "Globální optimalizační metoda dekomponuje každou instanci velikosti n na dvě instance velikosti n−1. Pokud existují optimální řešení dekomponovaných instancí, kompozicí dostaneme optimální řešení původní instance. Pokud některá z nich neexistuje, víme, že ani původní instance nemá řešení. Kompozice a dekompozice mají konstantní složitost.",
        "answers": [
            "tento algoritmus je dynamickým programováním",
            "z tohoto algoritmu se dá vytvořit dynamické programování",
            "tento algoritmus má složitost Θ(2ⁿ)",
            "tento algoritmus má polynomiální složitost"
        ],
        "correct": [
            3
        ],
        "explanation": "Při přímé popsané rekurzi nastávají dvě volání o velikosti n−1 v každém netriviálním uzlu. Za konstantní práci v uzlu má úplný rekurzní strom Θ(2ⁿ) uzlů i času. Ze způsobu skládání optima ale nepoznáme, zda se podinstance opakují a zda mají malé, účelně ukládatelné klíče, takže přínos ani přímou použitelnost DP nelze automaticky odvodit.",
        "sources": [
            "S029 p25, druhá otázka (explicitně konstantní cena a informace o neexistenci); S011 Q2/p36 S029 pouze příbuzné, chybí cena"
        ],
        "lecture": 12,
        "lecturePages": "13–19,38",
        "normalization": "Obnoven typografický horní index, v PDF jde o 2 na n."
    },
    {
        "id": "p12-n-log-p",
        "status": "reviewed-candidate",
        "format": "multiple",
        "question": "Dynamické programování řeší problém, kde každá instance i podinstance je charakterizována počtem prvků n a celočíselným parametrem P. Postup výpočtu je od triviálních podinstancí k finálnímu řešení. Dá se dokázat, že je třeba vyřešit podinstance pro všechna n, ale pro každé n pouze Θ(log(P)) instancí. Kompozice a dekompozice mají konstantní složitost. Algoritmus je:\n\nNápověda: připomeňte si jemnou míru velikosti instance.",
        "answers": [
            "nejméně exponenciální",
            "pseudopolynomiální",
            "kubický",
            "polynomiální"
        ],
        "correct": [
            4
        ],
        "explanation": "Pro každý z n kroků je pouze Θ(log P) různých podinstancí a práce na jednu je konstantní. Tedy Θ(n·log P). Délka binárního zápisu P je řádu log P, takže čas je polynomiální v délce vstupu, nikoli pouze pseudopolynomiální. Kubický čas jako těsný řád ze zadání neplyne.",
        "sources": [
            "S029 p9, počet prvků n a číselný parametr P",
            "S012 p2 A2, 24. 1. 2017"
        ],
        "lecture": 12,
        "lecturePages": "38–42"
    },
    {
        "id": "p12-pure-guarantees",
        "status": "reviewed-candidate",
        "format": "multiple",
        "question": "Pro globální metody platí:",
        "answers": [
            "exaktní řešení najdou vždy",
            "pokud používají čistou dekompozici, najdou exaktní řešení vždy",
            "pokud používají přibližnou dekompozici, najdou exaktní řešení vždy",
            "pokud používají čistou dekompozici a řešení nenaleznou, znamená to, že řešení neexistuje",
            "mají rekurzivní formulaci"
        ],
        "correct": [
            2,
            4,
            5
        ],
        "explanation": "Při použití jen čistých dekompozic, správné kompozice a exaktně vyřešených triviálních instancí lze zrekonstruovat alespoň jedno optimální řešení nebo správně konstatovat, že řešení neexistuje. Přibližná dekompozice takovou záruku nemá. Globální metody mají rekurzivní formulaci; implementace nemusí používat zásobník rekurze.",
        "sources": [
            "S029 p26, první plná otázka „Pro globální metody platí“"
        ],
        "lecture": 12,
        "lecturePages": "2–5,16–19,38–39"
    },
    {
        "id": "p12-sometimes-pseudopolynomial",
        "status": "reviewed-candidate",
        "format": "multiple",
        "question": "Dynamické programování:",
        "answers": [
            "je lokální metoda",
            "představuje přibližnou dekompozici",
            "dává suboptimální řešení",
            "pro některé problémy je pseudopolynomiální"
        ],
        "correct": [
            4
        ],
        "explanation": "V této přednášce je DP globální exaktní postup založený na čisté/přesné dekompozici, nikoli přibližná lokální metoda. U některých problémů má pseudopolynomiální složitost: běžná tabulka pro batoh závisí na číselné kapacitě, nikoli jen na počtu bitů pro její zápis.",
        "sources": [
            "S029 p8, poslední otázka; související, nikoli doslovně totožné s upstream A66/A67"
        ],
        "lecture": 12,
        "lecturePages": "16–19,38–42"
    },
    {
        "id": "online-dp-ln-keys",
        "lecture": 12,
        "lecturePages": "17–19, 38–42",
        "question": "Dynamické programování používá jako klíč k výběru z paměti řešení podinstancí k-tici binárních proměnných, kde k=ln N a N je velikost instance. Postup výpočtu je od triviálních podinstancí k finálnímu řešení, každou hodnotu je třeba vypočíst. Algoritmus je:",
        "explanation": "Při celočíselném zaokrouhlení k≈ln N je počet klíčů Θ(2^k)=Θ(N^(ln 2)). To je polynomiální počet klíčů, ne těsná lineární složitost. Pro závěr o polynomiálním čase potřebujeme navíc nejvýše polynomiální náklady na každý klíč a paměťový přístup. Řádné DP podle P12 používá čistou/přesnou dekompozici a vrací exaktní výsledek. Nezaměnit se zadáním k=log₂ N s konstantní kompozicí.",
        "sources": [
            "FIT MI-PAA 14.1.2014 D2 (foto 15.31.19); tester z února 2017, otázka 20"
        ],
        "onlineSources": [
            "https://fit-wiki.cz/škola/předměty/mi-paa/paa_zkouska_2014-01-14",
            "https://fit-wiki.cz/_media/škola/předměty/paa-tester-zkouska.zip"
        ],
        "originKind": "exam",
        "status": "reviewed-candidate",
        "format": "open-self-check",
        "answers": [
            "lineární",
            "pseudopolynomiální",
            "polynomiální",
            "exaktní metoda"
        ]
    },
    {
        "id": "online-dp-memory-key-value",
        "lecture": 12,
        "lecturePages": "38–43",
        "question": "Jaký je význam paměti u dynamického programování, co je klíčem a co hodnotou?",
        "explanation": "Stejné podinstance řešíme opakovaně, proto ukládáme jejich výsledky a nemusíme je počítat znovu. Klíč tvoří parametry jednoznačně určující podinstanci, ideálně několik diskrétních hodnot (u batohu např. počet uvažovaných předmětů a kapacita). Hodnotou je vypočtený výsledek podinstance (např. optimální cena), případně informace pro rekonstrukci konkrétního řešení. Přímý přístup je výhodný. Rozdělení do etap může šetřit paměť, ale není podstatou DP.",
        "sources": [
            "FIT MI-PAA 18.1.2013 A2"
        ],
        "onlineSources": [
            "https://fit-wiki.cz/škola/předměty/mi-paa/paa_zkouska_2013-01-18"
        ],
        "originKind": "exam",
        "status": "reviewed-candidate",
        "format": "open-self-check"
    },
    {
        "id": "online-dp-unbounded-p-constant",
        "lecture": 12,
        "lecturePages": "38–42",
        "question": "Dynamické programování používá jako klíč k výběru z paměti řešení podinstancí dvojici diskrétních proměnných (p,q), kde rozsah hodnot p je dán v instanci, ale nesouvisí s její velikostí N, rozsah q je O(N²). Složitost kompozice a dekompozice je konstantní. Algoritmus je:",
        "explanation": "Pro R možných hodnot p je nejvýše O(RN²) klíčů. S přímým přístupem a zpracováním všech párů dostaneme tuto horní mez času, nikoliv lineární záruku. Je-li R velikost číselného parametru kódovaného binárně, jde o typickou pseudopolynomiální mez (nemusí být polynomiální v bitové délce vstupu). Pokud se počítá jen menší množina klíčů, odhad může být těsnější. Historický Moodle označil tvrzení 2 a 4 jako platná, ale „polynomiální“ a „polynomiální ve velikosti instance“ bez dalšího rozlišení nejsou jednoznačné; proto bez automatického hodnocení.",
        "sources": [
            "FIT NI-KOP 6.1.2022, zkkop.pdf, fyzická s. 1, otázka 3; S029 s.6 neúplný přepis"
        ],
        "onlineSources": [
            "https://fit-wiki.cz/škola/předměty/mi-paa/paa_zkouska_2021-01-06"
        ],
        "originKind": "exam",
        "status": "reviewed-candidate",
        "format": "open-self-check",
        "answers": [
            "lineární",
            "pseudopolynomiální",
            "polynomiální",
            "polynomiální ve velikosti instance"
        ]
    },
    {
        "id": "online-dp-unbounded-p-range",
        "lecture": 12,
        "lecturePages": "2–5, 38–42",
        "question": "Dynamické programování používá jako klíč k výběru z paměti řešení podinstancí dvojici diskrétních proměnných (p,q), kde rozsah hodnot p je dán v instanci, ale nesouvisí s její velikostí N, rozsah q je O(N²). Algoritmus je:",
        "explanation": "DP je globální metoda. Pro R přípustných p je nejvýše O(RN²) párů; celý čas ještě závisí na počtu skutečně zpracovaných párů, přístupu do paměti a kompozici. Je-li R číselný parametr v binárním zápisu, enumerují se všechny páry a práce na pár je polynomiální, může být algoritmus pseudopolynomiální. Z pouhých rozsahů neplyne zaručená lineární či polynomiální časová mez.",
        "sources": [
            "FIT MI-PAA 14.1.2014 C2 (foto 15.30.59); tester z února 2017, otázka 19"
        ],
        "onlineSources": [
            "https://fit-wiki.cz/škola/předměty/mi-paa/paa_zkouska_2014-01-14",
            "https://fit-wiki.cz/_media/škola/předměty/paa-tester-zkouska.zip"
        ],
        "originKind": "exam",
        "status": "reviewed-candidate",
        "format": "open-self-check",
        "answers": [
            "lineární",
            "pseudopolynomiální",
            "polynomiální",
            "globální metoda"
        ]
    },
    {
        "id": "online-dp-vertices-prefix-omega",
        "lecture": 12,
        "lecturePages": "38–42",
        "question": "Dynamické programování je aplikováno na problém, kde konfigurační proměnné zobrazují graf s uzly očíslovanými 1…n, kde n je velikost instance. Podinstance je tvořena prvními m uzly. Kompozice a dekompozice mají složitost Ω(n). Algoritmus:",
        "explanation": "Pro každou přípustnou délku m existuje nejvýše jeden prefix, tedy nejvýše n+1 různých klíčů. Pokud skutečně počítáme Θ(n) prefixů a každý stojí nejméně Ω(n) vzhledem k původnímu n, plyne dolní mez Ω(n²), nikoli těsná Θ(n²). Není zadán počet vypočtených prefixů ani horní mez na práci. Jednoznačný úplný klíč proto nedáváme.",
        "sources": [
            "FIT MI-PAA 25.1.2016 A2, originál paa.jpg; tester 2017, otázka 16; S029 s.9 varianta"
        ],
        "onlineSources": [
            "https://fit-wiki.cz/škola/předměty/mi-paa/paa_zkouska_2016-01-25",
            "https://fit-wiki.cz/_media/škola/předměty/paa-tester-zkouska.zip"
        ],
        "originKind": "exam",
        "status": "reviewed-candidate",
        "format": "open-self-check",
        "answers": [
            "má složitost rostoucí s druhou mocninou velikosti instance",
            "má složitost lineární ve velikosti instance",
            "má složitost exponenciální ve velikosti instance",
            "je pseudopolynomiální"
        ]
    },
    {
        "id": "online-regex-global-decomposition",
        "lecture": 12,
        "lecturePages": "3–5, 16–19",
        "question": "Problém minimálního regulárního výrazu. Instance: abeceda Σ, množiny řetězců P ⊆ Σ* a N ⊆ Σ*. Řešení: regulární výraz (s operátory konkatenace, alternace a kvantifikace), kterému vyhoví všechny řetězce z P a žádný řetězec z N. Optimalizační kritérium: počet literálů výrazu. Navrhněte jakoukoliv dekompozici a odpovídající kompozici pro globální metodu a pokuste se stanovit její druh.",
        "explanation": "V archivním záznamu není ověřené řešení tohoto konkrétního zadání. Sebekontrola podle KOP12: (1) určete menší podinstance téhož problému a triviální případy; (2) popište, jak z výsledků podinstancí složíte regulární výraz; (3) zdůvodněte, že přijímá všechny řetězce P a žádný řetězec N; (4) uveďte, zda kompozice zachovává optimum nebo pouze přípustnost. Přibližná dekompozice zaručuje řešení, nikoli optimum; čistá alespoň jedno optimum, přesná všechna optima. Toto jsou kritéria pro posouzení vlastního návrhu, nikoli ověřený historický klíč.",
        "sources": [
            "FIT MI-PAA 14.1.2014 D6, originál 15.31.19.jpg; praktická sbírka má obdobný problém pro jiný algoritmus"
        ],
        "onlineSources": [
            "https://fit-wiki.cz/škola/předměty/mi-paa/paa_zkouska_2014-01-14"
        ],
        "originKind": "exam",
        "status": "reviewed-candidate",
        "format": "open-self-check"
    },
    {
        "id": "p12-all-subsets-square",
        "status": "reviewed-candidate",
        "format": "open-self-check",
        "question": "Dynamické programování je aplikováno na permutační problém, instance je množina velikosti n. Dekompozice má složitost Θ(n²), kde n je velikost původně zadané instance. Podinstance je charakterizována libovolnou podmnožinou původní množiny. Existují instance, na kterých je nutno vypočíst všechny podinstance Algoritmus",
        "answers": [
            "má exponenciální dolní asymptotickou mez složitosti",
            "pseudopolynomiální",
            "polynomiální",
            "má horní asymptotickou mez složitosti O(n²·2ⁿ)"
        ],
        "explanation": "Množina n prvků má 2ⁿ podmnožin. V nejhorším případě jsou potřeba všechny a explicitně zadaný krok je kvadratický v původním n. Ve standardním modelu, kde uvedená cena kroku určuje náklady na zpracování jedné podinstance, je čas Θ(n²·2ⁿ). Platí tedy exponenciální dolní mez a uvedená horní mez. Bez omezení dodatečné ceny kompozice by se tato horní mez musela uvést podmíněně. Původní zadání výslovně neomezuje kompozici ani cenu přístupu do paměti. Exponenciální dolní mez je jistá, horní mez O(n²·2ⁿ) jen za uvedených doplňujících předpokladů. Proto samokontrola místo sporného klíče.",
        "sources": [
            "S029 p7, permutační problém, Θ(n²)"
        ],
        "lecture": 12,
        "lecturePages": "13,38–42",
        "gradingAssumption": "Zadaná dekompozice určuje asymptotické zpracování jedné podinstance. Pokud tuto standardní studijní konvenci nelze uvést vedle otázky, použijte otevřenou samokontrolu."
    },
    {
        "id": "p12-all-subsets-upper",
        "status": "reviewed-candidate",
        "format": "open-self-check",
        "question": "Dynamické programování je aplikováno na grafový problém. Velikost instance se měří počtem uzlů. Podinstance je charakterizována podmnožinou uzlů (libovolnou). Kompozice je v konstantním čase. Postup výpočtu je od triviálních podinstancí k finálnímu řešení, každou hodnotu je třeba vypočíst. Horní asymptotická mez složitosti algoritmu je",
        "answers": [
            "lineární",
            "kvadratická",
            "polynomiální",
            "exponenciální"
        ],
        "explanation": "V běžném dopředném DP s přímým přístupem se vypočte všech 2ⁿ podmnožin a jedna kompozice má konstantní cenu. Celkem Θ(2ⁿ) v tomto modelu. Kdyby se počítaly jen dosažené podinstance, muselo by to zadání specifikovat. Samotná konstantní kompozice ještě neurčuje cenu identifikace podinstancí/dekompozice a přístupu do paměti. Exponenciální počet položek je jistý, horní časovou mez lze hodnotit jen s omezením ceny kroku.",
        "sources": [
            "S029 p8, druhá úloha (všechny podmnožiny uzlů, konstantní kompozice)"
        ],
        "lecture": 12,
        "lecturePages": "38–42"
    },
    {
        "id": "p12-edge-power-set",
        "status": "reviewed-candidate",
        "format": "open-self-check",
        "question": "Dynamické programování je aplikováno na grafový problém. Podinstance jsou libovolné podmnožiny hran, v nejhorším případě je třeba projít všechny. Velikost instance se měří počtem uzlů. Algoritmus",
        "answers": [
            "má složitost rostoucí s třetí mocninou velikosti instance",
            "má složitost rostoucí s kvadrátem velikosti instance",
            "má složitost exponenciální ve velikosti instance",
            "je pseudopolynomiální"
        ],
        "explanation": "U grafu s m hranami je 2ᵐ podmnožin hran. Jestliže je nutné je všechny navštívit, nemůže jít o některou z uvedených polynomiálních mezí. V hustém jednoduchém grafu může být m řádu n², takže pozor: odpověď „exponenciální“ neříká, že jde právě o O(2ⁿ) pro počet n vrcholů. Bez horního omezení práce na podinstanci jde především o exponenciální dolní mez, nikoli odvozenou těsnou časovou mez.",
        "sources": [
            "S005 p1 A2, 13. 1. 2015",
            "S029 p33, přepis FIKI stejné varianty"
        ],
        "lecture": 12,
        "lecturePages": "38–42"
    },
    {
        "id": "p12-fixed-edge-prefix",
        "status": "reviewed-candidate",
        "format": "open-self-check",
        "question": "Dynamické programování je aplikováno na problém, kde konfigurační proměnné zobrazují graf s hranami očíslovanými 1…m, kde m je počet hran instance. Každá hrana je ohodnocena celým číslem 1 … M. Podinstance je tvořena prvními m-1 hranami, každá je vypočítána. Kompozice a dekompozice mají složitost Θ(log M). Algoritmus:\n\nNápověda: připomeňte si jemnou míru velikosti instance.",
        "answers": [
            "je lineární",
            "je exponenciální",
            "je polynomiální",
            "je pseudopolynomiální"
        ],
        "explanation": "V každém kroku zbývá právě jeden pevný prefix hran. Je jich O(m) a cena kroku je Θ(log M), tedy O(m·log M) celkem. Oba činitele jsou omezené polynomem v bitové délce vstupu, nikoli hodnotou M místo jejího zápisu. Jednoznačně tedy platí polynomiální horní mez; lineární čas v počtu hran bez ohledu na délku vah ze zadání neplyne. Pro zápis všech vah pevnou šířkou může být výsledek lineární v délce takového konkrétního vstupu. Jestliže zkoušíme garantovanou složitost bez určení konkrétního kódování, lineárnost nelze jednoznačně uznat ani zamítnout. Původní otázka proto zůstává jako samokontrola.",
        "sources": [
            "S029 pp9–10, poslední otázka",
            "S012 p3 B2, fotografie 24. 1. 2017, kroky Θ(log M)"
        ],
        "lecture": 12,
        "lecturePages": "38–42",
        "normalization": "Převeden zápis Theta(log(M)) do obvyklé typografie Θ(log M)."
    },
    {
        "id": "p12-memory-global",
        "status": "reviewed-candidate",
        "format": "open-self-check",
        "question": "Problém minimální dynamické alokace paměti. Instance: Množina programových proměnných V₁, V₂, …, Vₙ. Pro každou proměnnou Vᵢ je dán čas (krok algoritmu) zᵢ prvního použití a čas kᵢ posledního použití, dále velikost sᵢ. Řešení: Pro každou proměnnou její adresa aᵢ taková, že se žádné dvě současně používané proměnné nepřekrývají. (Proměnné se nepřesunují.) Optimalizační kritérium: Celková velikost paměti, minimální. Nápověda: 1. Hledáte částečné uspořádání programových proměnných. 2. Zkuste vyjádřit konflikt dvou proměnných (jejich doba života se překrývá) grafem. Úkol: Popište konfigurační proměnné problému. Navrhněte jakoukoli dekompozici pro řešení globální metodou a příslušnou kompozici. Diskutujte jejich vlastnosti a druh.",
        "sources": [
            "S018, 5. 2. 2019 C6 (zdrojově přečtena celá otevřená otázka); stejná fotografie v S016 p3 a souboru S082",
            "Neplést s B6 v S017: totéž prostředí, ale úkolem je simulované ochlazování."
        ],
        "lecture": 12,
        "lecturePages": "2–5,9–19",
        "explanation": "**Jedna možná exaktní dekompozice (nikoli oficiální vzor):** V běžném diskrétním modelu mají velikosti a adresy celočíselné jednotky paměti. Sestrojíme graf konfliktů: vrcholy jsou Vᵢ, hrana znamená překryv dob života, pro hranu se paměťové intervaly [aᵢ,aᵢ+sᵢ) a [aⱼ,aⱼ+sⱼ) nesmějí protínat. Pro pevnou velikost paměti B zvolíme jednu nepřiřazenou proměnnou a vytvoříme podinstance pro každou přípustnou adresu 0…B−sᵢ. Podinstance nese zbývající vrcholy i dříve přidělené intervaly; adresy porušující konflikty vyřadíme. Triviální případ: všechny proměnné jsou přiděleny, nebo žádná přípustná adresa neexistuje. Kompozice spojí zvolenou adresu s korektním výsledkem podinstance. Dekompozice je exaktní, protože pokrývá všechny přípustné adresy a každým krokem ubývá jedna nepřidělená proměnná. Projdeme nebo binárně hledáme nejmenší proveditelné B mezi maxᵢ sᵢ a Σᵢ sᵢ; proveditelnost je monotónní v B. Skutečné konfigurační proměnné jsou adresy aᵢ (obor nezáporných celých čísel, pro dané B od 0 do B−sᵢ), časy a velikosti jsou parametry instance. Při uchování jedné úspěšné větve v minimální kapacitě B získáme alespoň jedno optimum (čistá dekompozice); zachováním všech úspěšných větví při této kapacitě lze rekonstruovat všechna optimální řešení (přesná dekompozice). Výsledný algoritmus nemusí mít polynomiální složitost.\n\nKritéria samokontroly, ne oficiální řešení: Rozlište vstupní životnosti a velikosti od hledaných adres. Uveďte základní případ a důvod, proč jsou následné podinstance menší. Při kompozici ověřte, že žádné paměťové úseky současně živých proměnných nekolidují, adresy se za života nemění a lze vyhodnotit celkovou obsazenou paměť. Jasně oddělte proveditelnost od optimality a zdůvodněte, zda rozklad zachovává jedno, všechna, nebo žádné zaručené optimum."
    },
    {
        "id": "p12-permutation-no-all",
        "status": "reviewed-candidate",
        "format": "open-self-check",
        "lecture": 12,
        "lecturePages": "38–42",
        "question": "Dynamické programování je aplikováno na permutační problém, instance je množina velikosti n. Dekompozice má složitost O(n). Podinstance je charakterizována libovolnou podmnožinou původní množiny. Algoritmus",
        "answers": [
            "je nejvýše polynomiální",
            "je O(2ⁿ)",
            "je pseudopolynomiální",
            "je polynomiální ve velikosti instance"
        ],
        "explanation": "Možných klíčů je 2ⁿ; kmen však neobsahuje podmínku, že se všechny musejí vypočítat, ani cenu kompozice a přístupu. Horní mez O(n) na dekompozici není dolní mez Θ(n). I za předpokladu enumerace všech klíčů by O(n·2ⁿ) s lineárním zpracováním nebylo totéž co O(2ⁿ); O(n) však připouští i konstantní práci. Bez dalších předpokladů tedy nelze potvrdit polynomiální čas ani přesně uvedenou exponenciální horní mez. Historické varianty se liší v obou podstatných slovech a symbolech (O versus Θ a „všechny“).",
        "sources": [
            "S019 p3, 25.1.2019 A2, originální fotografie vizuálně ověřena; p1 je jen nepřesná vzpomínka",
            "S029 p7 má dva odlišné kmeny s Θ(n²) nebo Θ(n) a explicitním požadavkem na všechny podinstance"
        ]
    },
    {
        "id": "p12-subgraph-half",
        "status": "reviewed-candidate",
        "format": "open-self-check",
        "lecture": 12,
        "lecturePages": "38–42",
        "question": "Dynamické programování je aplikováno na grafový problém. Velikost instance je charakterizována počtem uzlů. Podinstance je charakterizována podgrafem grafu zadaného v instanci o nejvýše n/2 uzlech, kde n je velikost instance. Kompozice a dekompozice mají lineární složitost. Algoritmus je",
        "answers": [
            "exponenciální",
            "pseudopolynomiální",
            "polynomiální",
            "globální metoda"
        ],
        "explanation": "Z pohledu přednášky jde o globální metodu. Existuje až exponenciálně mnoho výběrů nejvýše n/2 vrcholů z n. Pokud se všechny takové podinstance vypočtou, nepomůže k polynomiálnímu času ani lineární cena kompozice. Kmen ovšem uvádí jen možné charakteristiky podinstance, nikoli, že se nutně navštíví všechny; dále neupřesňuje indukovaný versus libovolný podgraf. Z toho neplyne pevná exponenciální dolní mez pro každý algoritmus ani polynomiální horní mez. Nezaměnit s jiným zadáním, kde se všechny podmnožiny musí spočítat.",
        "sources": [
            "S029 p5 čtvrtá otázka",
            "S025 p2 obr.2, 12.1.2021, čitelný historický Moodle"
        ]
    },
    {
        "id": "p12-subgraph-log",
        "status": "reviewed-candidate",
        "format": "open-self-check",
        "lecture": 12,
        "lecturePages": "38–42",
        "question": "Dynamické programování je aplikováno na grafový problém. Podinstance je charakterizována podgrafem grafu zadaného v instanci o nejvýše log₂ n uzlech, kde n je velikost instance. Algoritmus je",
        "answers": [
            "exponenciální",
            "pseudopolynomiální",
            "polynomiální",
            "globální metoda"
        ],
        "explanation": "Jde o globální metodu. Uvažujeme-li podgrafy indukované výběrem vrcholů, počet možných klíčů velikosti nejvýše log₂ n je součet binomických koeficientů až po tento limit. V nejhorším případě je kvazipolynomiální, nikoli automaticky polynomiální. Výběr log n vrcholů z n se nerovná log n binárním proměnným s 2^(log n) = n možnostmi. Zadání navíc neříká, že se každá podinstance vypočte, neurčuje druh podgrafů ani cenu výpočtu. Přesná asymptotická třída času tedy není určena. Případná poznámka „ověřeno“ v kompilaci nenahrazuje tyto chybějící matematické předpoklady.",
        "sources": [
            "S014 p1 D2, 5.2.2018; S029 p35 odpovídající přepis"
        ]
    },
    {
        "id": "p12-tree-global-2018",
        "status": "reviewed-candidate",
        "format": "open-self-check",
        "question": "Problém minimální transformace stromu. Instance: Binární strom T=(V,E), jehož listy jsou ohodnoceny prvky nějaké množiny N, dále strom T′=(V′,E′), se stejně ohodnocenými listy. Řešení: Posloupnost sousedských výměn, která převede T na strom izomorfní s T′. Sousedská výměna je definovaná takto: Nechť e={u,v} je hrana v T. Sousedská výměna zamění některý ze dvou podstromů sousedících s u některým ze dvou podstromů sousedících s v. Optimalizační kritérium: Počet záměn. Úkol: Navrhněte jakoukoli dekompozici pro řešení globální metodou a příslušnou kompozici. Diskutujte jejich vlastnosti a druh.",
        "sources": [
            "S014 p2 verze D Q6 (5. 2. 2018); S086 je tentýž soubor"
        ],
        "lecture": 12,
        "lecturePages": "2–5,9–19",
        "normalization": "Odstraněny typografické chyby transkripce Wiki (např. „izormofní“, „přislušnou“), zachován význam a všechny dílčí úkoly.",
        "explanation": "**Jedna možná exaktní dekompozice (nikoli oficiální vzor):** Zvolte celočíselný limit k výměn. Podinstancí F(U,k) je otázka/optimalizace přeměny aktuálního binárního stromu U na cílový T′ nejvýše k povolenými sousedskými výměnami. Triviální případ: U izomorfní s T′ při zachování označení listů → prázdná posloupnost; k=0 a U neizomorfní → neexistuje řešení. Jinak pro každou povolenou výměnu o vytvořte podinstanci F(o(U),k−1). Kompozice předřadí o k výsledné posloupnosti a vybere nejkratší z proveditelných variant. To je exaktní rekurzivní rozklad podle prvního kroku: zahrne každou možnou první výměnu, zmenšuje k, a některé podinstance se mohou opakovat (memoizace podle kanonického stromu se zachováním označení listů a k). Zvyšujte k od nuly; první proveditelná posloupnost je optimální. Pro konečný prostor stromů s danými listy lze při nedosažitelnosti skončit nejpozději u |S|−1, kde S je množina všech stavů/stromů příslušného typu. Konfigurační proměnné mohou být posloupnost výměn: každá určuje konkrétní hranu a výběr dvojice incidentních podstromů, v daném mezistromu musí jít o platnou výměnu; délka posloupnosti je proměnná s konečným zkoumaným limitem. Při uchování jediné nejkratší posloupnosti zaručujeme alespoň jedno optimum (čistá dekompozice); při zachování všech stejně dobrých větví lze rekonstruovat všechna optimální řešení (přesná dekompozice). Exaktnost neznamená efektivní polynomiální čas.\n\nKritéria samokontroly, ne oficiální vzorové řešení: Je jasné, co představuje podinstance, co je triviální případ a proč se rozklad zastaví? Vysvětluje návrh, jak z výsledků podinstancí získat posloupnost povolených výměn, která opravdu vede k cílovému stromu? Jak se při kompozici počítá její délka? Rozlište nalezení proveditelné posloupnosti od záruky její minimální délky. Tvrzený druh dekompozice odůvodněte, nikoli pouze pojmenujte."
    },
    {
        "id": "p12-tree-global-2021",
        "status": "reviewed-candidate",
        "format": "open-self-check",
        "question": "Problém minimální transformace stromu. Instance: Binární strom T=(V,E), jehož listy jsou ohodnoceny prvky nějaké množiny N, dále strom T′=(V′,E′), se stejně ohodnocenými listy. Řešení: Posloupnost sousedských výměn, která převede T na strom izomorfní s T′. Sousedská výměna je definována takto: Nechť e=(u,v) ∈ E je hrana v T. Sousedská výměna zamění některý ze dvou podstromů sousedících s u některým ze dvou podstromů sousedících s v. Optimalizační kritérium: Počet záměn. Úkol: Vyjmenujte konfigurační proměnné problému a jejich obor. Navrhněte jakoukoli dekompozici pro řešení globální metodou. Diskutujte vlastnosti kompozice a dekompozice.",
        "sources": [
            "S025 p4, třetí vložený snímek, Úloha 7 (12. 1. 2021)"
        ],
        "lecture": 12,
        "lecturePages": "2–5,9–19",
        "variantOf": "p12-tree-global-2018",
        "normalization": "Vynechán prázdný nadpis Příklad: bez diagramu. Varianta explicitně požaduje proměnné a obory, na rozdíl od roku 2018.",
        "explanation": "**Jedna možná exaktní dekompozice (nikoli oficiální vzor):** Zvolte celočíselný limit k výměn. Podinstancí F(U,k) je otázka/optimalizace přeměny aktuálního binárního stromu U na cílový T′ nejvýše k povolenými sousedskými výměnami. Triviální případ: U izomorfní s T′ při zachování označení listů → prázdná posloupnost; k=0 a U neizomorfní → neexistuje řešení. Jinak pro každou povolenou výměnu o vytvořte podinstanci F(o(U),k−1). Kompozice předřadí o k výsledné posloupnosti a vybere nejkratší z proveditelných variant. To je exaktní rekurzivní rozklad podle prvního kroku: zahrne každou možnou první výměnu, zmenšuje k, a některé podinstance se mohou opakovat (memoizace podle kanonického stromu se zachováním označení listů a k). Zvyšujte k od nuly; první proveditelná posloupnost je optimální. Pro konečný prostor stromů s danými listy lze při nedosažitelnosti skončit nejpozději u |S|−1, kde S je množina všech stavů/stromů příslušného typu. Konfigurační proměnné mohou být posloupnost výměn: každá určuje konkrétní hranu a výběr dvojice incidentních podstromů, v daném mezistromu musí jít o platnou výměnu; délka posloupnosti je proměnná s konečným zkoumaným limitem. Při uchování jediné nejkratší posloupnosti zaručujeme alespoň jedno optimum (čistá dekompozice); při zachování všech stejně dobrých větví lze rekonstruovat všechna optimální řešení (přesná dekompozice). Exaktnost neznamená efektivní polynomiální čas.\n\nKritéria samokontroly, ne oficiální vzorové řešení: Nejdříve oddělte to, co je úlohou dáno, od konfiguračních proměnných a uveďte jejich přípustné hodnoty. Poté pojmenujte podinstance, ukončení a význam řešení každé podinstance. Zkontrolujte, že složený výsledek používá jen povolené výměny, zachovává požadované označení listů a končí v cílovém stromu. Proč by kompozice zachovala optimum, pokud to tvrdíte?"
    },
    {
        "id": "p12-two-zero-n-indices",
        "status": "reviewed-candidate",
        "format": "open-self-check",
        "lecture": 12,
        "lecturePages": "38–42",
        "question": "Dynamické programování používá jako klíč k výběru z paměti řešení podinstancí dvojici proměnných v rozsahu 0…n, kde n je velikost instance. Postup výpočtu je od triviálních podinstancí k finálnímu řešení, každou hodnotu je třeba vypočíst. Algoritmus je",
        "answers": [
            "exponenciální",
            "pseudopolynomiální",
            "lineární",
            "polynomiální"
        ],
        "explanation": "Zaškrtnuté odpovědi v historickém listu nejsou automaticky správné. Při dvou nezávislých indexech 0…n existuje přesně (n+1)² kombinací. Požadavek na výpočet každé položky dává alespoň kvadratický počet položek, nikoli bez dalšího dobu. Je-li přístup i práce na položku konstantní, čas je Θ(n²), tedy polynomiální, nikoli lineární. Bez horní meze výpočtu jedné položky však samotný počet klíčů neprokazuje polynomiální čas. Rozlišujte čas a počet uložených výsledků.",
        "sources": [
            "S002 B2, fotografie 5.2.2015 = S013 p2 obr. 1; vizuálně ověřen celý kmen i 4 volby",
            "S029 pp6–7 má rozšířenou variantu s další možností „kubický“, nekombinováno"
        ]
    },
    {
        "id": "p12-undefined-k-m",
        "status": "reviewed-candidate",
        "format": "open-self-check",
        "lecture": 12,
        "lecturePages": "38–42",
        "question": "Dynamické programování je aplikováno na problém, kde vstupní proměnné zobrazují graf s uzly očíslovanými 1 … n, kde n je velikost instance a dále kladné číslo K. Podinstance je tvořena prvními m−1 hranami, kde m je počet hran právě dekomponované instance, každá podinstance může mít jiné K, nejvýše rovné log K právě dekomponované instance. Kompozice a dekompozice mají složitost Θ(log M). Existují instance, kde je třeba vyřešit všechny podinstance. Algoritmus\n\nNápověda: připomeňte si jemnou míru velikosti instance.",
        "answers": [
            "má lineární horní asymptotickou mez složitosti",
            "má exponenciální dolní asymptotickou mez složitosti",
            "má polynomiální horní asymptotickou mez složitosti",
            "je pseudopolynomiální"
        ],
        "explanation": "S027 ukazuje úplný správně vyhodnocený klíč: pouze třetí výrok je pravdivý. Ponecháváme skutečné znění s K a M: M není v zadání definováno. V zamýšleném modelu se počítá pouze pevný prefix hran a nové hodnoty K jsou nejvýše logaritmické v předchozí hodnotě, tedy nikoli všechny hodnoty 1…K. Pro celočíselné K a je-li také log M omezeno délkou popisu vstupu, počet klíčů a práce zůstávají polynomiální v jemné míře. Lineární mez ani exponenciální dolní mez nelze odvodit. Při úplně doslovném čtení bez vztahu mezi M a vstupem však není časová horní mez rigorózní; kvůli této chybě není vhodný povinný binární klíč.",
        "sources": [
            "S027 p1 Q3, 25.1.2022, archivovaný Moodle se všemi 4 potvrzenými hodnotami",
            "S026 Q3 a S028 Q3, varianty potvrzující shodný kmen; S029 p6"
        ]
    },
    {
        "id": "p12-vertex-edge-constant",
        "status": "reviewed-candidate",
        "format": "open-self-check",
        "lecture": 12,
        "lecturePages": "38–42",
        "question": "Dynamické programování je aplikováno na grafový problém. Používá jako klíč k výběru z paměti řešení podinstancí dvojici diskrétních proměnných (p,q), kde p je index uzlu a q index hrany. Velikost instance se měří počtem uzlů. Složitost kompozice a dekompozice je konstantní. Algoritmus",
        "answers": [
            "má exponenciální dolní asymptotickou mez složitosti",
            "je pseudopolynomiální",
            "má kubickou horní asymptotickou mez složitosti",
            "pokud se nepoužijí stupně, paměť vyžaduje kubické množství řešení podinstancí"
        ],
        "explanation": "V jednoduchém grafu má množina možných klíčů n·|E| = O(n³) členů. S přímým přístupem a konstantní cenou kombinace/rozkladu dává tento rozbor kubickou horní mez, nikoli exponenciální dolní mez. Tvrzení o paměti vyžadující kubické množství řešení bez stupňů je správné pro plně vypočtenou a uchovanou tabulku hustého grafu v nejhorším případě; není obecně nutné pro každý řídký graf či algoritmus počítající jen potřebné podinstance. Odlišujte i cenu paměťového přístupu. Čtyři odpovědi „Nevím“ na snímku S066 nedokládají pravdivost ani nepravdivost možností, proto zde žádný historický oficiální klíč nepřidělujeme.",
        "sources": [
            "S029 p5 třetí otázka; čtyři volby původního přepisu",
            "S066 Q3, 6.1.2022, všechny čtyři volby na původním snímku (Nevím)"
        ]
    },
    {
        "id": "p12-vertex-edge-n-work",
        "status": "reviewed-candidate",
        "format": "open-self-check",
        "lecture": 12,
        "lecturePages": "38–42",
        "question": "Dynamické programování je aplikováno na grafový problém. Velikost instance n se měří počtem uzlů. Používá jako klíč k výběru z paměti řešení podinstancí dvojici diskrétních proměnných (p, q), kde p je index uzlu a q index hrany. Všechny podinstance je třeba řešit. Dekompozice a kompozice má složitost O(n), kde n je velikost původní instance. Algoritmus",
        "answers": [
            "má složitost rostoucí nejméně se čtvrtou mocninou velikosti instance",
            "má složitost rostoucí nejvýše se třetí mocninou velikosti instance",
            "je pseudopolynomiální",
            "pokud nepoužíváme rozdělení na stupně, paměť podinstancí roste nejméně se třetí mocninou velikosti instance"
        ],
        "explanation": "Historický Moodle uznal první a čtvrtý výrok a zamítl druhý a třetí (všechny čtyři řádky zobrazeny se zelenou kontrolou). Pozor na rozdíl mezi tímto klíčem a doslovnou matematikou: O(n) je horní mez ceny jednoho výpočtu, nikoli Θ(n). Při n·|E| klíčích dostaneme pro jednoduché grafy O(n²·|E|) ⊆ O(n⁴) času. Z horní meze nelze odvodit Ω(n⁴). Plná tabulka hustého grafu vyžaduje Θ(n³) uložených výsledků, ale konkrétní řídký graf méně. Číslo v indexu není číselným parametrem vyžadujícím pseudopolynomiální dobu. Odpovědi vykládejte s těmito předpoklady, nikoli podle starého klíče jako univerzálního důkazu.",
        "sources": [
            "S031 Q3, 11.1.2022, zkontrolován přímo Moodle snímek",
            "S025 p3 obrázek 2; S029 p5 druhý kmen jsou související varianty s odlišnými volbami"
        ]
    },
    {
        "id": "p12-vertex-edge-no-cost",
        "status": "reviewed-candidate",
        "format": "open-self-check",
        "lecture": 12,
        "lecturePages": "38–42",
        "question": "Máte dynamické programování pro řešení grafového problému. Do předchozí instance se ptáte s klíčem (p, q) kde p je index uzlu a q je index hrany. Velikost instance se měří počtem uzlů.",
        "answers": [
            "Slozitost roste třetí mocninou velikosti instance",
            "Slozitost roste druhou mocninou velikosti instance",
            "Je to pseudopolynomiální",
            "Je to globalni metoda"
        ],
        "explanation": "Počet možných dvojic je |V|·|E|. V jednoduchém grafu s n vrcholy je |E| = O(n²), takže počet možných klíčů je O(n³); u řídkého grafu může být mnohem menší. Zadání neříká, kolik klíčů se skutečně vyhodnotí ani kolik stojí zpracování jednoho. Tedy neplyne bezpodmínečný kubický ani kvadratický čas. Dynamické programování zde patří ke globálním metodám; pouhé použití indexů nepřináší pseudopolynomiální závislost. Historická kompilace tvrdí kubický čas, odpovídá ovšem zjednodušenému modelu plné tabulky hustého jednoduchého grafu a konstantní práce.",
        "sources": [
            "S029 p9 druhá úplná otázka, doslovné historické varianty",
            "S023 p1 Q2, 9.1.2020; S023 v závorce uvádí výpočet počtu hran v závorce",
            "S006 p1 Q2, 8.1.2015; příbuzná varianta, ne sloučené volby"
        ]
    }
];
    var evidence = {
    "A71": [
        "S029 p26–28 №1,12,21,29"
    ],
    "A87": [
        "S029 p26 №4 a p30 №48"
    ],
    "E12": [
        "S048 9.2.2024 Q2",
        "S029 p3 ranking"
    ],
    "E13": [
        "S063 Q4",
        "S029 p3 GA rozdílné hloubky"
    ],
    "E14": [
        "S032 Q3",
        "S047 Q3",
        "S048 Q3",
        "S029 p3 silně souvislý graf"
    ],
    "E15": [
        "S047 Q4",
        "S029 p3 univerzální stochastický výběr"
    ],
    "E20": [
        "S006 A, 8.1.2015 Q1",
        "S023 A, 9.1.2020 Q1",
        "S025 p2 obrázek 1",
        "S039 10.1.2025 Q2",
        "S029 p15 EP reprezentace",
        "S029 p31 №58",
        "S029 p35 EP reprezentace"
    ],
    "E21": [
        "S058 2.2.2023",
        "S066 6.1.2022 Q2",
        "S029 p15 evoluční strategie"
    ],
    "E23": [
        "S005 A Q4",
        "S065 p3–4 Q4",
        "S029 p15 zpomalit mutací/tlakem",
        "S029 p33 diverzifikace GA"
    ],
    "E24": [
        "S026 Q5",
        "S031 Q5",
        "S052 Q4",
        "S056 1.2.2023 první/druhá úloha",
        "S029 p15 zpomalit typem selekce"
    ],
    "E25": [
        "S012 B Q4",
        "S029 p15 urychlit konvergenci"
    ],
    "E26": [
        "S015 B Q4",
        "S028 Q5",
        "S041 Q4",
        "S045 Q4",
        "S029 p16 divergence u minima"
    ],
    "E28": [
        "S040 p4 Q4",
        "S054 Q4",
        "S067 6.1.2022 Q5",
        "S069 Q5",
        "S029 p16 lineární škálování (2 znění)",
        "S029 p31 №60,62"
    ],
    "E29": [
        "S006 A Q3",
        "S023 A Q3",
        "S050 Q4",
        "S029 p31 №60,62",
        "S029 p35 turnajová selekce tlak"
    ],
    "E31": [
        "S012 B Q5",
        "S031 Q6",
        "S051 Q5",
        "S055 Q5",
        "S029 p8 přímé vyhodnocení regulace tlaku",
        "S029 p16 přímý experiment regulace tlaku"
    ],
    "E32": [
        "S019 A Q4",
        "S029 p16 rozsah řízení tlaku"
    ],
    "E33": [
        "S017 B Q4",
        "S051 Q4",
        "S029 p17 volba tlaku"
    ],
    "E43": [
        "S016 C Q1",
        "S017 B, 5.2.2019 Q1",
        "S019 A, 25.1.2019 Q1",
        "S026 3.2.2021 Q2",
        "S034 29.1.2026 Q2",
        "S043 21.1.2025 Q2",
        "S045 10.2.2025 Q2",
        "S046 14.2.2025 Q2",
        "S047 13.2.2024 Q2",
        "S051 Varianta 1 Q2",
        "S052 19.12.2022 Q2",
        "S053 19.1.2023 Q2",
        "S055 27.1.2023 Q2",
        "S065 p5 Q2",
        "S068 6.1.2022 Q2",
        "S069 Q2",
        "S029 p19 relaxace (15 voleb)"
    ],
    "E44": [
        "S026 Q6",
        "S067 Q6",
        "S068 Q6",
        "S029 p19 ověření teorie teploty"
    ],
    "E45": [
        "S004 A Q5",
        "S005 A Q5",
        "S006 A Q5",
        "S023 A Q5",
        "S026 Q6",
        "S047 Q5",
        "S053 Q5",
        "S061 2.2.2023",
        "S063 Q5",
        "S029 p20 automatická teplota",
        "S029 p31 №61",
        "S029 p33 automatická počáteční teplota"
    ],
    "E46": [
        "S029 p20 nízká počáteční teplota",
        "S029 p27 №14"
    ],
    "E47": [
        "S029 p20 výběr souseda"
    ],
    "E49": [
        "S029 p20 zvýšení equilibrium"
    ],
    "E51": [
        "S029 p21 rychlejší ochlazování",
        "S029 p27 №14"
    ],
    "E52": [
        "S025 p2 obrázek 5",
        "S029 p21 iterativní síla"
    ],
    "E53": [
        "S025 p2 obrázek 4",
        "S048 Q4",
        "S029 p21 parametry SA"
    ],
    "E54": [
        "S016 C Q4",
        "S025 p4 obrázek 1",
        "S029 p21 počáteční teplota"
    ],
    "E55": [
        "S055 Q4",
        "S029 p21 koncová teplota"
    ],
    "E56": [
        "S045 Q5",
        "S056 1.2.2023 první/druhá úloha",
        "S029 p21 praktické nasazení"
    ],
    "E57": [
        "S002 B Q5",
        "S011 B Q5",
        "S025 p4 obrázek 2",
        "S037 29.1.2026 Q5",
        "S048 Q5",
        "S065 p3–4 Q5",
        "S029 p22 3 verze plánovacího algoritmu"
    ],
    "E58": [
        "S011 B Q5",
        "S015 B Q5",
        "S027 Q6",
        "S037 29.1.2026 Q5",
        "S029 p22 3 verze plánovacího algoritmu"
    ],
    "E59": [
        "S040 p4 Q5",
        "S041 Q5",
        "S069 Q6",
        "S029 p23 Las Vegas doba běhu"
    ],
    "E60": [
        "S046 Q5",
        "S052 Q5",
        "S029 p23 Monte Carlo relativní kvalita"
    ],
    "E61": [
        "S028 Q6",
        "S032 Q5",
        "S054 Q5",
        "S029 p23 citlivost na charakteristiku"
    ],
    "E62": [
        "S029 p23 praktické nasazení neznámé obtížnosti"
    ],
    "E63": [
        "S025 p1 obrázek 4",
        "S042 Q5",
        "S050 Q5",
        "S065 p5 Q5",
        "S029 p23–24 rozptyl deterministického algoritmu"
    ],
    "E64": [
        "S017 B Q5",
        "S029 p24 nezávislost parametru"
    ],
    "E68": [
        "S029 p26–27 №6"
    ],
    "E69": [
        "S029 p27 №7"
    ],
    "E71": [
        "S029 p27 №8,9,13,15,16 a p28–29 №25,26,32,35,37"
    ],
    "E73": [
        "S029 p27 №8,9,13,15,16 a p28–29 №25,26,32,35,37"
    ],
    "E80": [
        "S029 p28 №24"
    ],
    "E81": [
        "S029 p27 №8,9,13,15,16 a p28–29 №25,26,32,35,37"
    ],
    "E83": [
        "S029 p26 №3 a p28 №31",
        "S029 p27 №8,9,13,15,16 a p28–29 №25,26,32,35,37",
        "S029 p30 №49"
    ],
    "E87": [
        "S032 Q4"
    ],
    "E88": [
        "S002 B Q4",
        "S053 Q4",
        "S060 2.2.2023",
        "S029 p35 (1+1) GA"
    ],
    "E90": [
        "S039 Q4",
        "S068 Q5",
        "S029 p16 adaptace tlaku, zjištění",
        "S029 p32 №73"
    ],
    "E91": [
        "S029 p31 №66"
    ]
};
    var sets = {}, all = [];
    for (var n = 7; n <= 12; n++) sets["wiki-lecture-" + n] = [];
    var seen = new Set();
    entries.forEach(function (entry) {
        if (seen.has(entry.id) || !sets["wiki-lecture-" + entry.lecture]) throw new Error("Neplatná historická otázka " + entry.id);
        seen.add(entry.id);
        var lectureRef = entry.lecturePages.indexOf(":") < 0
            ? "KOP" + String(entry.lecture).padStart(2, "0") + ".pdf, PDF s. " + entry.lecturePages
            : entry.lecturePages.replace(/\b(7|8|9|10|11|12):/g, function (_, n) { return "KOP" + n.padStart(2, "0") + ".pdf, PDF s. "; });
        var label = entry.originKind === "credit" ? "Historické zadání zápočtu" : "Historické zadání ze zkoušky / sbírky";
        var links = entry.onlineSources ? " " + entry.onlineSources.map(function (href, i) { return "[Zdroj " + (i+1) + "](" + href + ")"; }).join(" · ") : "";
        var provenance = "**" + label + ":** " + entry.sources.join("; ") + links +
            ". [Původ, audit a licence](https://github.com/coldquite/ani-kop-tester/blob/master/docs/wiki-exam-audit-2026-12-25.md). " +
            "**Rozsah 2026:** " + lectureRef + ". Řešení je studijní vysvětlení, ne oficiální klíč 2026.";
        var question = {id: "exam-wiki-" + entry.id, question: entry.question, examLecture: entry.lecture,
            examSource: "wiki-" + entry.id, wikiSources: entry.sources.slice(), sourceKind: entry.originKind || "exam"};
        if (entry.format === "multiple") {
            question.answers = {}; question.correct = {};
            entry.answers.forEach(function (value, i) {
                question.answers[i+1] = value;
                question.correct[i+1] = entry.correct.indexOf(i+1) >= 0 ? 1 : 0;
            });
            question.instruction = "Označte všechny platné výroky; správný může být i žádný.";
            question.note = entry.explanation + "\n\n" + provenance;
        } else {
            if (entry.answers && entry.answers.length) question.question += "\n\n" + entry.answers.map(function (v, i) {
                return String.fromCharCode(65+i) + ") " + v;
            }).join("\n");
            question.answer = entry.explanation;
            question.note = provenance;
            question.selfCheckOnly = true;
            question.instruction = "Sebekontrola bez automatického bodování.";
        }
        all.push(question);
        sets["wiki-lecture-" + entry.lecture].push(question);
    });
    sets["wiki-all-2026"] = all;
    global.kopWikiExamSets = {entries: entries, evidence: evidence, getQuestions: function (id) {
        return Object.prototype.hasOwnProperty.call(sets, id) ? sets[id].slice() : [];
    }};
})(window);
