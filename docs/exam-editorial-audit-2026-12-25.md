# Redakční revize zkouškových otázek ANI-KOP 2026 (25. 12. 2026)

Přezkoumáno všech 109 dosud aktivních historických karet podle písemné zkoušky 2026: P7–P12, P9/P10 bez příkladů (tj. bez návrhu řešení konkrétního problému v těchto dvou přednáškách). P8 experimentální metodika a P12 praktická dekompozice zůstávají v rozsahu. P11 nemá doložené historické otázky.

Použité autoritativní materiály: KOP07, KOP08, KOP09, KOP10 a KOP12 z aktuálního archivu ANI-KOP. Čísla stran níže jsou stránky PDF, nikoli čísla uvedená v patičce. Všechny položky prošly druhým nezávislým čtením podle příslušných přednášek. Původní auditované zdrojové soubory v repozitáři jsou beze změny; vyřazení probíhá až ve společném výběru pro zkoušku. Historické otázky nejsou oficiálním seznamem roku 2026.

| Přednáška | Dříve | Aktivní | Vyřazeno |
|---|---:|---:|---:|
| P7 | 5 | 5 | 0 |
| P8 | 18 | 11 | 7 |
| P9 | 16 | 13 | 3 |
| P10 | 33 | 23 | 10 |
| P11 | 0 | 0 | 0 |
| P12 | 37 | 15 | 22 |
| Celkem | 109 | 67 | 42 |

Ponecháno 48 bez změny, 19 s upřesněním. 42 vyřazených položek zůstává dohledatelných v původních zdrojích; neúčastní se zkouškové fronty ani přehledu. Úpravy jsou upřesnění historického zadání a výkladu, nikoli nové otázky.

### Rozhodnutí pro každou kartu

| ID (historický zdroj) | P | Stav | Zdůvodnění / aktuální přednáška |
|---|---:|---|---|
| `A50` | 7 | Ponecháno | KOP07: Rovnoměrné přiřazení a opakované nezávislé pokusy; pravděpodobnost rozhodovacího SAT (PDF s. 2–5). |
| `A56` | 7 | Ponecháno | KOP07: Pravděpodobnost klauzule vs korelovaná CNF; rozdíl od A50 (PDF s. 5). |
| `A84` | 7 | Upřesněno | Úplný Las Vegas a randomizovaný Quicksort, ne libovolný Quicksort (KOP07 PDF s. 2, 4, 7–8). |
| `A85` | 7 | Upřesněno | Známá časová mez/rozpočet neimplikuje nutně identický čas s předčasným ukončením (KOP07 PDF s. 2–3, 8). |
| `wiki-online-midterm-randomized-comparison` | 7 | Ponecháno | KOP07: Autentická širší srovnávací otázka, definice a použití (PDF s. 2–5, 7–8). |
| `A47` | 8 | Ponecháno | KOP08: Relativní chyba, kladné hodnoty a horní mez (PDF s. 4). |
| `A54` | 8 | Ponecháno | KOP08: Relativní kvalita, optimum, vazba na chybu (PDF s. 4). |
| `A81` | 8 | Vyřazeno | KOP08: R=1 na jedné instanci versus univerzální záruka; duplicitní a méně přesná než A54 (PDF s. 4). |
| `E31` | 8 | Vyřazeno | KOP08: Příliš obecné zadání o uspokojivém fungování; jedna velikost s různou obtížností může být legitimní dílčí experiment. Četnost selekce vysvětluje p8-ga-selection-pressure-eval (PDF s. 9, 20, 25–27; KOP10 s. 43). |
| `E44` | 8 | Upřesněno | Výslovně odlišit velikost od parametrů hypotézy, aby šlo je nezávisle měnit (KOP08 PDF s. 9, 12–13). |
| `E45` | 8 | Vyřazeno | KOP08: Neurčitá kritéria spokojivého nastavení počáteční teploty; odmítnuté volby mohou být součástí plánovaného experimentu. E44 a metoda počáteční teploty v P9 pokrývají princip přesněji (PDF s. 9, 12–13, 56). |
| `E52` | 8 | Ponecháno | KOP08: Iterativní síla: různá počáteční řešení a opakování na stejné instanci (PDF s. 20, 25–27). |
| `E56` | 8 | Vyřazeno | KOP08: Reprezentativní praktické instance a opakování se opakují v E62; ponechána obecnější přesná úloha (PDF s. 15, 20, 25–27). |
| `E57` | 8 | Vyřazeno | KOP08: Téměř totéž co E58, avšak nevymezuje společný časový rozpočet: nejlepší ze tří běhů nelze srovnávat bez této podmínky (PDF s. 3, 18–27). |
| `E58` | 8 | Ponecháno | KOP08: Jasně vymezený stejný časový rozpočet pro praktické srovnání (PDF s. 15, 18–27). |
| `E59` | 8 | Upřesněno | Experiment testuje empirický trend, ne matematicky dokazuje univerzální nejhorší mez (KOP08 PDF s. 3–6, 12–13, 20). |
| `E60` | 8 | Upřesněno | Pro teoretický trend a kontrolované velikosti volíme generovanou třídu, nikoli libovolné provozní vzorky (KOP08 PDF s. 3–4, 12–15, 20, 25–27). |
| `E61` | 8 | Upřesněno | Opraven jazykový omyl „charakteristickou instanci“ na charakteristiku instance (KOP08 PDF s. 9, 12–13). |
| `E62` | 8 | Ponecháno | KOP08: Reprezentativní provozní instance při neznámých metrikách + opakování (PDF s. 14–15, 25–27). |
| `E63` | 8 | Upřesněno | Průměr u symetrického rozdělení uvádět spolu s charakteristikou rozptylu (KOP08 PDF s. 13). |
| `E64` | 8 | Vyřazeno | KOP08: Experimentální statistika nemůže dokázat univerzální nezávislost při všech charakteristikách instance. Historický klíč požaduje právě to (PDF s. 9, 13, 20, 25–27). |
| `wiki-p8-chaotic-one-run` | 8 | Vyřazeno | KOP08: Volba D (p-value jako určení počtu opakování) nemá jednoznačný klíč; efekt opakování a rozptylu již testují E61 a E63 (PDF s. 18–27). |
| `wiki-p8-ga-selection-pressure-eval` | 8 | Ponecháno | KOP08: Diagnostika konvergence, vhodný rozsah instancí, opakování; nikoli čas/generace jako tlak (PDF s. 20, 25–27, 56; KOP10 s. 43). |
| `A71` | 9 | Ponecháno | KOP09: Závislost výsledku na počátečním stavu jako diagnostika lokálního minima (PDF s. 3–6). |
| `A87` | 9 | Ponecháno | KOP09: Výslovně pravidelné k-okolí kurzu, exponenciální růst (PDF s. 5). |
| `E14` | 9 | Ponecháno | KOP09: Silná souvislost je dosažitelnost, nikoli záruka nalezení optima (PDF s. 7–8, 33). |
| `E43` | 9 | Upřesněno | Dosažitelnost roste podmíněně při povolení nepřípustných mezistavů (KOP09 PDF s. 9–11). |
| `E46` | 9 | Upřesněno | Opraven překlep; nízká teplota se vztahuje k měřítku zhoršení kritéria (KOP09 PDF s. 23, 37). |
| `E47` | 9 | Vyřazeno | KOP09: Otázka se ptá na výběr souseda; správné je náhodné vzorkování, v možnostech není. Nabízená možnost popisuje přijetí, které pokrývá Wiki diverzifikace (PDF s. 22–23). |
| `E49` | 9 | Upřesněno | Ekvivalence platí pro průměrnou geometrickou rychlost ochlazování (KOP09 PDF s. 27, 32, 35). |
| `E51` | 9 | Ponecháno | KOP09: Rychlé ochlazování zvyšuje riziko lokálního minima (PDF s. 23, 33). |
| `E53` | 9 | Vyřazeno | KOP09: Opakování E49/E54 a Wiki metody počáteční teploty; absolutní „vždy“ a neupřesněná ekvivalence rychlosti (PDF s. 27, 35, 37–38). |
| `E54` | 9 | Upřesněno | Zpřesnění vlastnosti instance, ne obecné obtížnosti (KOP09 PDF s. 33–38). |
| `E55` | 9 | Vyřazeno | KOP09: Koncový práh není determinanta části stavového prostoru; vágní tvrzení o množství prohledaných stavů, nejednoznačný klíč (PDF s. 43–44). |
| `wiki-online-invalid-offspring` | 9 | Ponecháno | KOP09: Tři odlišné přístupy k nepřípustným stavům (PDF s. 9–11). |
| `wiki-online-sa-best-so-far` | 9 | Ponecháno | KOP09: Ochrana nejlepšího řešení, nikoli poslední stav (PDF s. 28). |
| `wiki-online-sa-diversification` | 9 | Ponecháno | KOP09: Přijetí zhoršujících tahů s pravděpodobností exp(−δ/T) (PDF s. 22–23). |
| `wiki-online-sa-dynamic-cooling` | 9 | Ponecháno | KOP09: Zpětná vazba N zlepšení nebo 2N pokusů, dynamické řízení (PDF s. 27, 35). |
| `wiki-online-sa-initial-temperature-methods` | 9 | Ponecháno | KOP09: Přímé tři metody nastavení T, vztah k hloubce lokálních minim (PDF s. 37–42). |
| `E12` | 10 | Ponecháno | KOP10: Ranking mění převod pořadí na tlak, ne turnaj (PDF s. 43, 53). |
| `E13` | 10 | Vyřazeno | KOP10: Obecná zmínka o hloubce krajiny bez specifikovaného cíle či jednoznačných nastavení; stejné řízení tlaku přesněji v E26, E90 (PDF s. 40–46, 49). |
| `E15` | 10 | Ponecháno | KOP10: Přímé parametry řízení tlaku v SUS a nikoli cut-and-splice (PDF s. 48–50, 53). |
| `E20` | 10 | Ponecháno | KOP10: Typická pevná reprezentace evolučního programování (PDF s. 61–63). |
| `E21` | 10 | Ponecháno | KOP10: Typická spojitá reprezentace evolučních strategií (PDF s. 61–63). |
| `E23` | 10 | Ponecháno | KOP10: Zpomalení konvergence především tlakem, případně snížením mutace (PDF s. 40, 46). |
| `E24` | 10 | Ponecháno | KOP10: Úprava lineárního škálování, odlišnost turnaje a mechanismu (PDF s. 45, 50, 54). |
| `E25` | 10 | Vyřazeno | KOP10: Stejný tlak nezaručí nevýznamný vliv změny selekčního mechanismu (např. variabilita SUS vs ruleta); ponechána Wiki speed-up varianta (PDF s. 45–48). |
| `E26` | 10 | Ponecháno | KOP10: Proměnlivá krajina a nedostatečná adaptace tlaku jsou možné příčiny (PDF s. 41–46). |
| `E28` | 10 | Ponecháno | KOP10: Koeficienty škálování versus odvozené pravděpodobnosti rulety (PDF s. 49–50). |
| `E29` | 10 | Vyřazeno | KOP10: Samotná velikost turnaje plně pokryta komplexnější historickou otázkou online-tournament-fine-pressure (PDF s. 54–55). |
| `E32` | 10 | Ponecháno | KOP10: Rozsah tlaku různých mechanismů, ne záruka stejných výsledků (PDF s. 45, 47–54). |
| `E33` | 10 | Upřesněno | Obtížné instance s hlubokými lokálními optimy mohou vyžadovat pomalejší konvergenci; ne univerzální pravidlo (KOP10 PDF s. 41–46). |
| `E68` | 10 | Ponecháno | KOP10: Vysoký tlak, intenzifikace, degenerace (PDF s. 41–46). |
| `E69` | 10 | Ponecháno | KOP10: Nadbytečná mutace, šum a divergence (PDF s. 36, 46). |
| `E71` | 10 | Vyřazeno | KOP10: Zrcadlová varianta E73; princip explorace a malého tlaku již testuje E23 (PDF s. 40, 46). |
| `E73` | 10 | Vyřazeno | KOP10: Zrcadlová varianta E71, zvýšení tlaku a intenzifikaci přesněji testuje E68 (PDF s. 40–46). |
| `E80` | 10 | Upřesněno | Větší dobře inicializovaná populace umožňuje více diverzity, ale nezaručuje ji (KOP10 PDF s. 18, 57). |
| `E81` | 10 | Vyřazeno | KOP10: Obecná záruka zvětšení diverzity vyšší mutací není pravdivá pro každou náhodnou realizaci; účinek mutace pokrývá E69 (PDF s. 36, 46). |
| `E83` | 10 | Vyřazeno | KOP10: Zmenšení turnaje a tlaku plně pokryto online-tournament-fine-pressure a E23 (PDF s. 54–55). |
| `E87` | 10 | Vyřazeno | KOP10: Podobné výsledky různých mechanismů při stejném tlaku nejsou obecně zaručeny; E32 testuje pouze dosažitelný tlak (PDF s. 45–48). |
| `E88` | 10 | Upřesněno | Doplněn model: jeden náhodně generovaný soused, který je přijat jen při zlepšení, shoda ponechá rodiče. V něm metoda odpovídá first improvement dle kurzu (KOP09 PDF s. 18; KOP10 PDF s. 64). |
| `E90` | 10 | Ponecháno | KOP10: Možné pozorované veličiny pro řízení tlaku (PDF s. 41–46, 49, 59). |
| `E91` | 10 | Ponecháno | KOP10: Typická stromová reprezentace genetického programování (PDF s. 61–63). |
| `wiki-online-evolution-types-compare` | 10 | Ponecháno | KOP10: Širší srovnání čtyř rodin včetně operátorů, nejen jejich reprezentací (PDF s. 61–65). |
| `wiki-online-ga-elitism-best-so-far` | 10 | Ponecháno | KOP10: Elitismus vs samostatné uchování nejlepšího řešení (PDF s. 57, 64). |
| `wiki-online-ga-tournament-convergence-measurement` | 10 | Ponecháno | KOP10: Změna velikosti turnaje a empirické měření konvergence (PDF s. 41–46, 54, 59). |
| `wiki-online-tournament-fine-pressure` | 10 | Ponecháno | KOP10: Jemné nastavení turnaje, unikátní nejlepší a výběr bez vracení, pravděpodobnostní varianta (PDF s. 54–55). |
| `wiki-p10-inversion` | 10 | Ponecháno | KOP10: Odstranění zkreslení bodového křížení pořadím genu (PDF s. 37). |
| `wiki-p10-roulette-rank-scaling` | 10 | Vyřazeno | KOP10: Stejné přímé parametry rankingu a škálování i distraktor jako E15 (SUS pracuje s ruletou); E28 rozlišuje odvozenou šířku výsečí (PDF s. 48–50, 53). |
| `wiki-p10-scaling-pressure-direction` | 10 | Upřesněno | Směr změny tlaku závisí na transformaci při selekci úměrné škálované zdatnosti; monotónní transformace sama standardní turnaj nezmění (KOP10 PDF s. 43, 47, 49–50). |
| `wiki-p10-scaling-ratio` | 10 | Vyřazeno | KOP10: Podíl nejlepší/nejhorší zdatnosti sám neurčuje selekční tlak. Vyžaduje pevnou populaci, kladné afinní škálování a ruletu; přesněji pokryto scaling-pressure-direction (PDF s. 43, 47, 49–50). |
| `wiki-p10-speed-up-mutation-divergence` | 10 | Ponecháno | KOP10: Zvýšit tlak, ne mutační šum; nezaměňovat divergenci a degeneraci (PDF s. 40–46). |
| `A66` | 12 | Vyřazeno | KOP12: Ano/ne s neurčenou mírou a kvantifikátorem je méně přesné než A67 (PDF s. 42). |
| `A67` | 12 | Ponecháno | KOP12: Pseudopolynomiální složitost, jemná míra a příklad batohu (PDF s. 38–42). |
| `wiki-online-dp-ln-keys` | 12 | Vyřazeno | KOP12: Počet klíčů Θ(N^ln 2) neurčuje čas bez nákladů přístupu a kompozice; lépe zadaná varianta binary-log zůstává (PDF s. 42). |
| `wiki-online-dp-memory-key-value` | 12 | Ponecháno | KOP12: Podinstance jako klíč a uložený výsledek, přímý přístup a stupně (PDF s. 38–43). |
| `wiki-online-dp-necessary-conditions` | 12 | Ponecháno | KOP12: Paměť a čistá/přesná dekompozice povinné, stupně pouze výhodné (PDF s. 38). |
| `wiki-online-dp-unbounded-p-constant` | 12 | Vyřazeno | KOP12: Rozsah p nemá zadaný způsob reprezentace ani návštěvy. „Polynomiální“ a „polynomiální ve velikosti instance“ jsou navíc duplicitní volby (PDF s. 38–42). |
| `wiki-online-dp-unbounded-p-range` | 12 | Vyřazeno | KOP12: Rozsah hodnot p neurčuje jeho bitovou reprezentaci, počet vyřešených klíčů ani práci; druhá varianta stejného neurčitého problému (PDF s. 38–42). |
| `wiki-online-dp-vertices-prefix-omega` | 12 | Vyřazeno | KOP12: Ω(n) je pouze dolní mez práce, počet povinných prefixů chybí; nelze určit nabízený těsný řád (PDF s. 42). |
| `wiki-online-regex-global-decomposition` | 12 | Vyřazeno | KOP12: Autentická historická praktická úloha, ale archiv nemá ověřené řešení a původní karta pouze opakuje kritéria zadání; neověřenou úlohu neponecháváme v testeru (PDF s. 4, 17–19). |
| `wiki-p12-all-subsets-linear` | 12 | Ponecháno | KOP12: Všechny podmnožiny a Θ(n) v původním n; rozdíl mezi O(2^n) a polynomiálním faktorem (PDF s. 38–42). |
| `wiki-p12-all-subsets-lower` | 12 | Ponecháno | KOP12: Výslovně existují instance vyžadující všechny podmnožiny, tedy exponenciální dolní mez (PDF s. 38–42). |
| `wiki-p12-all-subsets-square` | 12 | Vyřazeno | KOP12: Ω(n²2ⁿ) za standardního modelu, ale horní O(n²2ⁿ) není zaručena bez ceny kompozice/přístupu. Lepší lineární/lower varianty zůstávají (PDF s. 13, 42). |
| `wiki-p12-all-subsets-upper` | 12 | Vyřazeno | KOP12: Exponenciální počet položek neomezuje shora čas dekompozice ani paměťového přístupu; nabízená horní mez není zaručena (PDF s. 13, 42). |
| `wiki-p12-arbitrary-edge-deletion` | 12 | Vyřazeno | KOP12: Podinstance „nějakými m−1 hranami“ neříká, že se musí rozvinout všechny možnosti vynechání hran. Klíč předpokládá úplnou množinu podmnožin (PDF s. 38–42). |
| `wiki-p12-binary-N` | 12 | Ponecháno | KOP12: Výpočet všech 2^N klíčů: žádná z možností neplatí (PDF s. 38–42). |
| `wiki-p12-binary-log` | 12 | Upřesněno | Základ logaritmu 2, běžné celočíselné zaokrouhlení a konstantní přímý přístup jsou nezbytné pro Θ(N) (KOP12 PDF s. 38–42). |
| `wiki-p12-edge-power-set` | 12 | Vyřazeno | KOP12: 2^m návštěv neudává horní mez v počtu vrcholů n, ani není určena hustota grafů s takovou potřebou; již pokryto jasnou all-subsets-lower (PDF s. 42). |
| `wiki-p12-exact-dp` | 12 | Ponecháno | KOP12: Exaktnost není totéž co polynomiální čas (PDF s. 38–42). |
| `wiki-p12-fixed-edge-prefix` | 12 | Vyřazeno | KOP12: Volba lineární není jednoznačná bez míry velikosti a kódování vah; jedna metoda může být lineární v délce binárního zápisu, jiná ne (PDF s. 42). |
| `wiki-p12-global-classes` | 12 | Ponecháno | KOP12: Tři druhy dekompozice a rekurzivní formulace (PDF s. 16–19). |
| `wiki-p12-half-linear-graph` | 12 | Ponecháno | KOP12: Půlením vzniká O(n log n), které jistě splňuje O(n²), optimum nelze usuzovat ze složitosti (PDF s. 13–14). |
| `wiki-p12-halves-bit-size` | 12 | Ponecháno | KOP12: Explicitní jemná míra a log M, O(N) uzlů stromu při půlení (PDF s. 13–14). |
| `wiki-p12-memory-global` | 12 | Upřesněno | Čistá/přesná dekompozice je vlastnost možné rekonstrukce optima, nikoli počtu výsledků vrácených implementací (KOP12 PDF s. 17–19, 44). |
| `wiki-p12-minus-one` | 12 | Vyřazeno | KOP12: Plná prostá rekurze je exponenciální, ale samotný popis neurčuje opakování podinstancí ani zda je možné DP; druhá volba tedy není rozhodnutelná jako nepravda (PDF s. 15, 38–39). |
| `wiki-p12-n-log-p` | 12 | Upřesněno | Konstantní přístup do paměti a rozlišení těsného kubického řádu od volné horní meze (KOP12 PDF s. 38–42). |
| `wiki-p12-permutation-no-all` | 12 | Vyřazeno | KOP12: Neurčuje povinnou návštěvu všech možných podmnožin ani práci; historické O(n) není Θ(n). Ponechána přesněji formulovaná all-subsets-linear (PDF s. 42). |
| `wiki-p12-pure-guarantees` | 12 | Ponecháno | KOP12: Navíc testuje důkaz neexistence řešení, ne pouze klasifikaci dekompozice (PDF s. 17–19). |
| `wiki-p12-sometimes-pseudopolynomial` | 12 | Vyřazeno | KOP12: Spojení již testovaných vlastností A67 a p12-exact-dp bez dalšího učiva (PDF s. 38, 42). |
| `wiki-p12-subgraph-half` | 12 | Vyřazeno | KOP12: Pouhá charakteristika možného podgrafu neudává nutný počet vyřešených podinstancí; není ani určeno, zda jsou podgrafy indukované (PDF s. 42). |
| `wiki-p12-subgraph-log` | 12 | Vyřazeno | KOP12: Možné podgrafy s log n vrcholy nejsou totéž co log n binárních proměnných; neurčeny typ podgrafu, návštěvy a cena (PDF s. 42). |
| `wiki-p12-tree-global-2018` | 12 | Vyřazeno | KOP12: Tentýž problém a tentýž rozbor jako úplnější autentická varianta 2021, která navíc žádá konfigurační proměnné (PDF s. 4, 9–19). |
| `wiki-p12-tree-global-2021` | 12 | Upřesněno | Čistá/přesná dekompozice je vlastnost možné rekonstrukce optima, nikoli počtu výsledků vrácených implementací (KOP12 PDF s. 17–19, 44). |
| `wiki-p12-two-zero-n-indices` | 12 | Vyřazeno | KOP12: Kvadratický počet položek sám neurčuje čas jedné položky; nedostatek podmínek pro jediný klíč (PDF s. 42). |
| `wiki-p12-undefined-k-m` | 12 | Vyřazeno | KOP12: V zadání není definováno M, které přímo vstupuje do ceny kompozice a dekompozice; nelze nezávisle ověřit horní mez (PDF s. 42). |
| `wiki-p12-vertex-edge-constant` | 12 | Vyřazeno | KOP12: Počet dvojic vrchol–hrana a kubická paměť v nejhorším případě předpokládají jednoduchý hustý graf, plnou tabulku a přímý přístup; podmínky v otázce nejsou (PDF s. 38–42). |
| `wiki-p12-vertex-edge-n-work` | 12 | Vyřazeno | KOP12: Starý klíč zaměňuje horní O(n) práce na položku za dolní Ω(n), a hustý graf za každý graf; dolní Ω(n⁴) z něj neplyne (PDF s. 42). |
| `wiki-p12-vertex-edge-no-cost` | 12 | Vyřazeno | KOP12: n·m možných klíčů neudává počet návštěv ani náklady na položku; starý kubický klíč nezaručen (PDF s. 42). |

Odkazy na podkladové inventáře: [původní tester](exam-scope-audit-2026-12-25.md), [dodaný FIT Wiki materiál](wiki-exam-audit-2026-12-25.md), [online audit](wiki-online-audit-2026-12-25.md). Kód aktivní projekce: [exam-editorial-2026.js](../scripts/exam/exam-editorial-2026.js).
