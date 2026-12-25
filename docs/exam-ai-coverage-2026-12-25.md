# Pokrytí AI otázek pro zkoušku ANI-KOP 2026

82 nových studijních karet doplňuje 67 historických otázek po [redakční revizi](exam-editorial-audit-2026-12-25.md). Přesná aktuální pravidla: KOP07–KOP12, KOP09/KOP10 bez příkladů, 50 minut písemného testu, 40 bodů, minimum 20, výběr nula až všech odpovědí a konstruktivní otázky. Vycházíme z originálního PDF Hodnocení (25. 12. 2026, PDF s. 1 a 3) a aktuálního archivu přednášek `ani-kop-master.zip` (SHA-256 0dc1b3fde55cf226a34551eb98b9601789f09ed472fdec0e0e78b54a062a10d2). AI otázky nevydáváme za historické nebo oficiální. Všechny tři dávky prošly nezávislým řešením a kontrolou citovaných PDF; upravené nejednoznačné formulace byly znovu zkontrolovány.

| Přednáška | Historické | AI | Celkem |
|---|---:|---:|---:|
| P7 | 5 | 15 | 20 |
| P8 | 11 | 13 | 24 |
| P9 | 13 | 10 | 23 |
| P10 | 23 | 11 | 34 |
| P11 | 0 | 21 | 21 |
| P12 | 15 | 12 | 27 |
| Celkem | 67 | 82 | 149 |

## Matice pokrytí

# P7 a P8: mezery a nové tréninkové úlohy

Podklad: pravidla **Hodnocení**, revize 13. 12. 2026, PDF s. 1: písemný test 50 minut, více možností i konstruktivní otázky; KOP07 a KOP08 bez výluky příkladů (výluka platí pro KOP09/10). Zdroje: aktuální **KOP07.pdf** a **KOP08.pdf** ze znovu dodaného archivu. Odkazy u úloh jsou **strany PDF**, ne proměnlivá čísla v patičkách. Vše níže je nová AI tvorba, nikoli zpráva o již položené otázce či odhad její četnosti.

| Oblast | Co již pokrývá historie | Nové úlohy (ID bez prefixu přednášky) a důvod |
|---|---|---|
| P7: náhodná správnost a čas | A84, A85 a historické širší srovnání vysvětlují základ MC/LV. A50 a A56 se týkají náhodných ohodnocení. | protisvedek, vetsinove-hlasovani, tri-stupne-uplnosti: rozlišení směru průkazného verdiktu, výpočet většinové chyby a rozpoznání tří druhů úplnosti. ocekavana-kvalita: hodnota v očekávání není hodnota v konkrétním běhu. |
| P7: SLS | Žádná z pěti ponechaných karet P7 přímo netestuje přechod nebo inicializaci. | prechodove-pravdepodobnosti, start-v-pripustne-mnozine, prochazka-optimum: mechanismus jednoduché procházky, reprezentace a oddělení aktuálního od odevzdávaného stavu. |
| P7: GWSAT | Historické SAT úlohy předpokládají náhodné celé ohodnocení, ne jednotlivý omezený překlop. | omezeny-nahodny-krok, flip-a-cil, gwsat-smes, rozlozeni-rozpoctu: nerovnoměrná volba proměnné, lokální oprava versus celková kvalita, směs pravidel, restart versus délka trajektorie. |
| P7: konstrukce a robustnost | Bez přímého historického nácviku. | rovnocenne-tahy, razeni-vyberu, grasp-rcl, vnejsi-randomizace: férové řešení shod, pořadí postupných filtrů, adaptivní seznam aktuálních kandidátů, sémanticky ekvivalentní vstupy. |
| P8: co a na čem měřit | A47/A54 učí relativní kvalitu/chybu. E44, E59–E63 pokrývají výběr instancí, závislosti a statistiky. | platforma-metrika a benchmark-a-meze rozlišují program od vyhledávací práce a ověřené optimum od pouhé meze. Základní definice relativní chyby ani obecná otázka na výběr dat se neopakuje. |
| P8: dvě úrovně variability | E52/E62 a historická karta o selekčním tlaku doporučují opakování; E58 společný rozpočet. | dve-urovne-prumeru (konkrétní důsledek různých vah), zdroje-rozptylu (oddělení seedu od instance), navrh-ridke-pokryti (alokace omezeného rozpočtu podle pilotních variancí). |
| P8: nedokončené běhy a dominance | E63 se zabývá rozdělením, nikoli empirickou křivkou se zahrnutím neúspěchů. | ecdf-s-neuspechy a krizeni-krivky: výpočet z celého souboru běhů; rozhodnutí pod různými časovými limity bez extrapolace. |
| P8: ladění, publikace a nasazení | Původní širší otázky hodnotí experiment či běh heuristiky, nikoli oddělené ladění a závěrečné ověření. | zamena-white-black, interakce-parametru, hranice-mrizky, graf-a-podklady, predani-heuristiky: zmrazení verze, podmíněný účinek dvou parametrů, hranice grid search, interpretovatelná data a ověřené provozní nastavení. |
| P8: model použitý ve službě | Bez přímo odpovídající historické karty P8. | zavislosti-v-nasazeni: malá samostatná konstrukce podle příkladu z kurzu; tři požadavky převést do CNF a interpretovat výstup. |

Výběr je záměrný: žádné kopie historických karet, závěry o dosud nepozorované výkonnosti nebo nedoložené zobecnění stručné poznámky o derandomizaci. Nepřidáváme otázku jen kvůli každému obrázku, memorování názvů benchmarků či označení os grafu.

**28 karet**: P7 15 (7 výběrových, 8 otevřených); P8 13 (6 výběrových, 7 otevřených). K otevřeným úlohám je konkrétní vzorová odpověď, bez odkazu na chybějící obrázek.

# P9 a P10: cílené doplnění zkouškové přípravy (2026)

Hodnocení předmětu, část Zkouška, PDF s. 1: KOP09 a KOP10 **bez příkladů**. Níže jsou nové autorské tréninkové otázky, nikoli zprávy z termínu ani oficiální seznam. Procvičují obecné vztahy a rozhodnutí; neobsahují návrh řešiče konkrétní úlohy ani počítání na zadané instanci. Čísla stran k jednotlivým kartám jsou fyzické stránky aktuálních PDF (nikoli číslování patiček s překryvy). Srovnáno s rozhodnutími pro všech 16 původních otázek P9 a 33 P10.

| Přednáška a cíl | Co již pokrývá historie | Co bylo přidáno a proč |
|---|---|---|
| P9 – vztah lokálního optima, tahů a navštěvovaných stavů | A71: diagnostika z opakovaných běhů; A87: velikost pravidelného okolí; E14: existence cest | `p9-unik-z-optima` odděluje změnu okolí od změny přijímacího pravidla; `p9-symetrie` rozlišuje dosažitelnost a pravděpodobnost pohybu v obou směrech. |
| P9 – relaxace | E43: přípustnost mezistavů a průchodnost; wiki-online-invalid-offspring: zahodit/opravit/relaxovat | `p9-relaxace-poradi`: jak pořadí přípustných a nepřípustných konfigurací mění interpretaci výsledku. |
| P9 – přijetí a měřítko | E46, E54 a wiki-online-sa-diversification řeší teplotu a pravděpodobnost zhoršení obecně | `p9-prah-a-metropolis` porovnává ostrý práh a pravděpodobnost; `p9-jednotky-ceny` zkouší zachování rozhodnutí po změně jednotek, včetně aditivního posunu. |
| P9 – ochlazování a krajina | E49: počet opakování a koeficient; E51: příliš rychlé ochlazení; wiki-online-sa-dynamic-cooling: zpětná vazba | `p9-prubeh-chlazeni`: absolutní/relativní krok; `p9-zaruka-log-chlazeni`: podmínky a dosah asymptotického tvrzení; `p9-uroven-cesty`: odlišit výšku bariéry od rozdílu koncových cen. |
| P9 – co měřit a kdy zastavit | wiki-online-sa-initial-temperature-methods: seznam metod inicializace; wiki-online-sa-best-so-far: uchovat nejlepší stav | `p9-kalibrace-cetnosti`: určit jmenovatel při měření přijetí zhoršení; `p9-stop-stagnace`: odlišit zlepšení, přijetí a pevný teplotní limit. |
| P10 – reprezentace, populace a průběh generace | E20/E21/E91 a wiki-online-evolution-types-compare: rodiny algoritmů a jejich reprezentace; E80: efekt velikosti populace | `p10-reprezentace-operator`, `p10-inicializace`, `p10-mereni-diverzity`, `p10-cyklus-generace`: význam kódování pro operátor, rozmanitá inicializace, genotypová vs. hodnotová podobnost, vlastní cyklus od selekce po nové hodnocení. |
| P10 – vyhodnocení a selekce | E12/E15/E23/E24/E26/E28/E32/E33/E68/E90, wiki-p10-scaling-pressure-direction a turnajové otázky: nastavení a účinky tlaku | `p10-relativni-fitness`: relativní zdatnost není pravděpodobnost; `p10-sus-losovani`: jeden náhodný posun SUS vs. nezávislé losování; `p10-faze-selekce`: příčina a směr zásahu podle rozdělení zdatnosti, nikoli další varianty ladění turnaje. |
| P10 – variační operátory | wiki-p10-inversion: náprava vlivu pořadí; E69 a wiki-p10-speed-up-mutation-divergence: nadměrná mutace | `p10-maskove-krizeni`: pravidlo dědičnosti u různých křížení; `p10-mutace-po-genech`: nezávislé pravděpodobnosti na gen vs. změna celého jedince. |
| P10 – přežití generací a konec běhu | E88: speciální případ (1+1); wiki-online-ga-elitism-best-so-far: elitismus vs. paměť; E90 a wiki-online-ga-tournament-convergence-measurement: zjišťování konvergence | `p10-obmena-populace`: soutěž, plná obměna a průběžná obměna jednotlivců; `p10-zastaveni-ga`: jak oddělit zastavovací signál od záruky, včetně pozoru na normalizovaný průměr zdatnosti. |

Celkem: P9 10 (6 výběrových, 4 otevřené); P10 11 (6 výběrových, 5 otevřených). Vynechány příkladové slidy KOP09 (např. průběhy pro TSP) i konkrétní chromozomy/PMX z KOP10. Žádné nově sestavené otázky se nevydávají za historické nebo oficiální.

# Doplňkové otázky k písemné zkoušce 2026: P11–P12

33 nově vytvořených úloh (P11: 21, P12: 12); nejde o archivní zadání ani o odhad četnosti u zkoušky. Hodnocení z 13. 12. 2026, PDF str. 1–2: P11 a P12 jsou součástí písemné zkoušky bez výluky příkladů, u výběrové otázky je možný libovolný počet správných možností. Vstupní inventář před doplněním: P11 žádná historická otázka; P12 15 tříděných historických otázek. Níže uvedené odkazy na KOP11 a KOP12 jsou fyzické stránky PDF; číslování v zápatí slajdů se při postupném odkrývání liší. Kde lze uvést více řešení, modelový klíč zdůvodňuje úplnost nebo připouští ekvivalentní postup.

| Cíl | Co doplňuje | Nové úlohy | PDF |
|---|---|---|---|
| P11: dominance a vyčíslení fronty | Žádná historická otázka. | `p11-dominance-smery`, `p11-fronta` | 2–4; 3–4 |
| P11: role rozhodovatele, ideál, preference a diverzita | Žádná historická otázka. | `p11-vyber-metody`, `p11-ideal-bod`, `p11-uzitek`, `p11-kvalita-rozmanitost` | 6–10; 6–7; 6–8; 4, 10–11 |
| P11: historicky nezkoušené v tomto banku: archiv a měřítko změny | Žádná historická otázka. | `p11-aktualizace-archivu`, `p11-zmena-dominace` | 3–4, 11; 12 |
| P11: SPEA2 – síla, hustota a správa archivu | Žádná historická otázka. | `p11-spea-sila`, `p11-spea-hustota`, `p11-spea-archiv` | 15–16; 16–18; 15–18 |
| P11: NSGA-II – vrstvy, crowding distance, normalizace, slučování, turnaj a omezení | Žádná historická otázka. | `p11-nsga-vrstvy`, `p11-crowding-vypocet`, `p11-crowding-meritko`, `p11-nsga-slouceni`, `p11-nsga-turnaj`, `p11-nsga-omezeni` | 20–23; 24; 24; 25–27; 24, 28; 28–29 |
| P11: srovnání algoritmů, selekční tlak a řízený elitismus | Žádná historická otázka. | `p11-spea-nsga`, `p11-tlak-kriteria`, `p11-rizeny-elitismus`, `p11-pravdepodobnost-turnaje` | 14–18, 20, 25–27; 28, 31–34; 26–27, 31–34; 28, 31–33 |
| P12: formulace DP, řešení batohu, etapa a náklady | Historické A67 a wiki-online-dp-* kladou důraz na podmínky, klíče a složitost, nikoli výpočet konkrétních stavů, zápis rekurence a srovnání způsobů přístupu. | `p12-dp-smer`, `p12-batoh-rekurence`, `p12-batoh-pamet`, `p12-cena-pristupu` | 38–41; 6–7, 36, 40–41; 38–42; 38, 42–43 |
| P12: nutné množiny a nezávislá jádra u minimálního pokrytí | V historickém souboru chybí úloha s úplným seznamem optim pro příklad pokrytí. | `p12-set-cover-nutny`, `p12-nezavisla-jadra` | 20–25; 20, 26–27 |
| P12: DPLL – propagace, čistý literál a rozklad na dvě větve | Historický soubor probírá obecné druhy rozkladu; konkrétní důkaz modelem i výpočet větví chybí. | `p12-unit-propagace`, `p12-cisty-literal`, `p12-dpll-vetve` | 29–31, 34–35; 29, 33–34; 28–32, 36 |
| P12: neúspěšná kompozice, strom rekurze, prázdná formule vs. prázdná klauzule | Zachovaný soubor testuje druhy rozkladu a především cenu půlení; doplněna mez platnosti závěru o řešitelnosti, úplný konkrétní strom bez memoizace a dva terminální případy DPLL. | `p12-kompozice-selhani`, `p12-rozklad-strom`, `p12-hranice-rekurze` | 8–10, 16–19; 11–15, 38; 28–31 |

**Meze výběru.** Otázka na hustotu SPEA2 ověřuje vzdálenost v prostoru kritérií a význam blízkého souseda; nezkouší znaménko hustotní korekce: KOP11 str. 17 uvádí zápis, jehož interpretace vůči preferenci izolovaných jedinců není jednoznačná. U NSGA-II je v numerickém příkladu výslovně řečen průměr normalizovaných mezer, ne jejich součet. U pokrytí se záměrně netvrdí, že při smazání libovolného dominovaného sloupce vždy zůstanou vyjmenovatelná *všechna* minima. Žádné původní PDF, znění staré úlohy nebo neověřený archivní klíč se nepřebírá do nového banku.


