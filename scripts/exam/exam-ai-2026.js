/* AI-generated exam practice, checked against current ANI-KOP 2026 slides. */
(function (global) {
    "use strict";
    var entries = [
    {
        "id": "p7-protisvedek",
        "lecture": 7,
        "topic": "Jednostranná chyba",
        "pages": "3–4, 8",
        "question": "Kontrola rozvrhu náhodně prověří jen část povinných podmínek. Jakmile najde porušení, vrátí NE; jinak po uplynutí rozpočtu vrátí ANO. Jak vyhodnotit několik nezávislých kontrol téhož rozvrhu?",
        "format": "multiple",
        "answers": [
            "Správný rozvrh nemůže obdržet NE.",
            "Jediné NE stačí k zamítnutí rozvrhu.",
            "Většina ANO může převážit jedno doložené NE a prokázat správnost rozvrhu.",
            "Jsou-li všechny odpovědi ANO, všechny podmínky byly ověřeny."
        ],
        "correct": [
            1,
            2
        ],
        "explanation": "Porušená podmínka je ověřitelný protipříklad: jedno NE je průkazné, i kdyby ostatní běhy porušení přehlédly. U správného rozvrhu žádné skutečné porušení neexistuje. ANO pouze znamená, že daná kontrola chybu nenašla; opakování samo nezaručí úplné pokrytí."
    },
    {
        "id": "p7-vetsinove-hlasovani",
        "lecture": 7,
        "topic": "Oboustranná chyba",
        "pages": "2, 8",
        "question": "Rozhodovací algoritmus může chybovat v obou směrech. Na dané instanci odpoví každý jeho běh správně s pravděpodobností 3/4. Jaká je pravděpodobnost chyby při většinovém hlasování ze tří nezávislých běhů? Uveďte i případ, kdy by opakování výsledek nezlepšilo.",
        "format": "open",
        "explanation": "Většina se mýlí, pokud chybují právě dva nebo všechny tři běhy: 3 · (1/4)² · (3/4) + (1/4)³ = 10/64 = 5/32. Je to méně než původní 1/4. Zopakujeme-li např. deterministicky reprodukovatelný běh třikrát se stejným seedem, všechny odpovědi budou stejné a většina nic neopraví."
    },
    {
        "id": "p7-tri-stupne-uplnosti",
        "lecture": 7,
        "topic": "Úplnost hledání",
        "pages": "7–8",
        "question": "U tří hledačů svědka na každé kladné instanci platí: A najde svědka nejpozději v kroku 100; u B je pravděpodobnost nalezení do kroku t rovna 1 − 2⁻ᵗ; u C je rovna (1 − 2⁻ᵗ)/2. Zařaďte každého podle nejsilnější splněné vlastnosti úplnosti a vysvětlete proč. Předpokládejte celá t ≥ 1.",
        "format": "open",
        "explanation": "A je úplný: má konečnou mez, kdy je nalezení jisté. B je asymptoticky úplný, ale ne úplný: každá konečná mez má nenulovou pravděpodobnost neúspěchu, v limitě však pravděpodobnost nalezení dosáhne 1. C je podstatně neúplný: limita je jen 1/2, nikoli 1."
    },
    {
        "id": "p7-prechodove-pravdepodobnosti",
        "lecture": 7,
        "topic": "Stochastické lokální hledání",
        "pages": "12, 14–15",
        "question": "V grafu přípustných stavů má stav s čtyři různé sousedy. Prostá náhodná procházka může udělat krok jen do jednoho z nich. Které výroky platí?",
        "format": "multiple",
        "answers": [
            "Do každého z těchto sousedů přejde ze s s pravděpodobností 1/4.",
            "Pokud mají dva sousedé různou cenu, pravděpodobnější je levnější z nich.",
            "Po přechodu do stavu s jediným sousedem určuje následující krok už samo okolí.",
            "Každý stav grafu musí být po jednom kroku ze s stejně pravděpodobný."
        ],
        "correct": [
            1,
            3
        ],
        "explanation": "Prostá náhodná procházka vybírá rovnoměrně z aktuálního okolí, nikoli z celého grafu a nikoli podle ceny. Ve čtyřprvkovém okolí má každý soused pravděpodobnost 1/4, v jednoprvkovém má jediný soused pravděpodobnost 1."
    },
    {
        "id": "p7-start-v-pripustne-mnozine",
        "lecture": 7,
        "topic": "Inicializace lokálního hledání",
        "pages": "12–13",
        "question": "Stavem má být permutace čtyř různých úloh; operátor pouze vyměňuje dvě pozice. Chceme při restartech měnit počáteční stav. Co zachovává požadovanou reprezentaci?",
        "format": "multiple",
        "answers": [
            "Na každé pozici nezávisle vylosovat jednu ze čtyř úloh s vracením; případné duplicity se opraví samotnými výměnami.",
            "Začít platnou permutací a před během pořadí náhodně promíchat.",
            "Vytvořit počáteční permutaci zvláštní náhodnou konstrukcí bez opakování úloh.",
            "Volba jediného stále stejného startu zaručí odlišnou výchozí oblast každého běhu."
        ],
        "correct": [
            2,
            3
        ],
        "explanation": "Výměna pozic zachovává multiset úloh: duplicitu neodstraní a chybějící úlohu nepřidá. Promíchání platné permutace i postupný výběr bez vracení dávají platný start. Stále tentýž start výchozí stav nemění, i když další průběh může být náhodný."
    },
    {
        "id": "p7-omezeny-nahodny-krok",
        "lecture": 7,
        "topic": "Výběr klauzule a proměnné",
        "pages": "16–19",
        "question": "V aktuálním ohodnocení jsou nesplněny právě klauzule (a ∨ b) a (a ∨ c ∨ d). Tah nejdřív rovnoměrně vybere nesplněnou klauzuli a pak rovnoměrně jednu její proměnnou k překlopení. Jaká je pravděpodobnost překlopení a a b? Je to rovnoměrný výběr ze sjednocení proměnných?",
        "format": "open",
        "explanation": "Proměnnou a lze vybrat dvěma cestami: P(a) = (1/2)(1/2) + (1/2)(1/3) = 5/12. U b je možná pouze první klauzule: P(b) = (1/2)(1/2) = 1/4. Výběr ze sjednocení by každé ze čtyř proměnných přidělil 1/4; tento dvoustupňový postup to nedělá."
    },
    {
        "id": "p7-flip-a-cil",
        "lecture": 7,
        "topic": "Lokální tah a globální kritérium",
        "pages": "16–20",
        "question": "CNF formule má právě tři klauzule: (a ∨ b), (¬a) a (¬a ∨ b). Ohodnocení a = 0, b = 0 porušuje klauzuli (a ∨ b) a splňuje klauzule (¬a) a (¬a ∨ b). Omezený náhodný krok vybral z nesplněné klauzule proměnnou a. Co se po jejím překlopení stane s vybranou klauzulí a s celkovým počtem splněných klauzulí?",
        "format": "open",
        "explanation": "Nově a = 1, b = 0. Vybraná klauzule (a ∨ b) je splněna, ale (¬a) i (¬a ∨ b) jsou nyní nepravdivé. Počet splněných klauzulí klesl ze dvou na jednu. Omezený náhodný krok opravuje vybranou klauzuli; nepožaduje, aby se současně zlepšilo globální kritérium."
    },
    {
        "id": "p7-gwsat-smes",
        "lecture": 7,
        "topic": "Diverzifikace a intenzifikace",
        "pages": "18–26",
        "question": "V kroku GWSAT se s pravděpodobností p volí proměnná z náhodné nesplněné klauzule, jinak se zvolí nejlepší jednobitový soused podle počtu splněných klauzulí. Co změní zvýšení p?",
        "format": "multiple",
        "answers": [
            "Zvýší pravděpodobnost volby větve zaměřené na diverzifikaci.",
            "Zvětší maximální počet restartů.",
            "Při p = 1 se proměnná vybírá rovnoměrně ze všech proměnných formule bez ohledu na stav.",
            "Sníží pravděpodobnost volby hladové větve."
        ],
        "correct": [
            1,
            4
        ],
        "explanation": "Pravděpodobnosti větví jsou p a 1 − p; limity pokusů a překlopení jsou jiné parametry. I při p = 1 je náhodný výběr omezen aktuálně nesplněnou klauzulí, takže nejde o rovnoměrný výběr ze všech proměnných."
    },
    {
        "id": "p7-rozlozeni-rozpoctu",
        "lecture": 7,
        "topic": "Restarty a délka běhu",
        "pages": "18, 22–26",
        "question": "Dvě konfigurace GWSAT mají nejvýše 120 překlopení: A provede nanejvýš 12 pokusů po 10 překlopeních, B dva pokusy po 60. Každý pokus začíná nezávisle náhodně vylosovaným ohodnocením (může se opakovat). V čem se průzkum liší a lze jen ze součinu limitů určit úspěšnější konfiguraci?",
        "format": "open",
        "explanation": "A může začít až z 12 nezávisle losovaných stavů (ne nutně navzájem různých), ale z jednoho startu jde jen 10 kroků. B připustí delší trajektorii z každého ze dvou startů. Stejná horní mez počtu překlopení neurčuje stejnou pravděpodobnost nalezení řešení: záleží např. na tom, zda pomáhá nový start, nebo zda úspěch vyžaduje delší souvislou trajektorii. Uvedené počty jsou maxima, při úspěchu běh končí dřív."
    },
    {
        "id": "p7-rovnocenne-tahy",
        "lecture": 7,
        "topic": "Rozhodování při shodě",
        "pages": "27–29",
        "question": "Ze čtyř tahů mají tři shodně nejlepší skóre a čtvrtý je horší. Chceme zvolit vždy jeden z nejlepších, ale nezvýhodnit žádný jen kvůli pořadí v souboru. Které postupy to splňují?",
        "format": "multiple",
        "answers": [
            "Vzít první maximum v pořadí vstupního souboru.",
            "Vylosovat se stejnou pravděpodobností jeden ze tří nejlepších tahů.",
            "Vylosovat se stejnou pravděpodobností libovolný ze všech čtyř tahů.",
            "Rovnoměrně náhodně promíchat seznam tahů a pak vzít první maximum."
        ],
        "correct": [
            2,
            4
        ],
        "explanation": "Přímé losování mezi maximy i první maximum po náhodném promíchání dávají každému ze tří maxim pravděpodobnost 1/3 a horšímu tahu 0. První maximum v původním pořadí závisí na zápisu. Losování ze všech čtyř by připustilo i horší tah."
    },
    {
        "id": "p7-razeni-vyberu",
        "lecture": 7,
        "topic": "Řetězení výběrových heuristik",
        "pages": "28–31",
        "question": "Každý kandidát je popsán dvojicí (přínos, cena): A (8, 5), B (8, 3), C (7, 1), D (8, 3). Postup nejprve maximalizuje přínos, mezi přeživšími minimalizuje cenu a při poslední shodě rovnoměrně losuje. Které kandidáty může vrátit? Co by se změnilo po záměně prvních dvou kritérií?",
        "format": "open",
        "explanation": "První filtr ponechá A, B, D. Z nich mají nejmenší cenu B a D, každý se tedy vrátí s pravděpodobností 1/2. Po záměně pořadí první filtr vybere pouze C s cenou 1; druhý už výsledek nezmění. Kritéria tvoří posloupnost filtrů, ne součet skóre."
    },
    {
        "id": "p7-grasp-rcl",
        "lecture": 7,
        "topic": "Konstrukce s omezeným seznamem kandidátů",
        "pages": "30–32",
        "question": "Při konstrukci rozmístění zbývají čtyři moduly se skóre napojení na již umístěné moduly A: 9, B: 7, C: 4, D: 1. Použijeme variantu z přednášky: seznam tvoří nejlepší polovina kandidátů, z níž losujeme rovnoměrně. Kdo může být vybrán teď a proč se pro další krok nemá ponechat původní pořadí beze změny?",
        "format": "open",
        "explanation": "Nyní jde do seznamu dvojice A, B; každý má pravděpodobnost 1/2, C a D nulovou. Po umístění modulu se změnila množina již umístěných modulů: napojení zbývajících na tuto množinu se může změnit. Skóre a omezený seznam je proto nutné aktualizovat, nikoli jen pokračovat ve starém pořadí."
    },
    {
        "id": "p7-vnejsi-randomizace",
        "lecture": 7,
        "topic": "Robustnost vůči zápisu instance",
        "pages": "37–41",
        "question": "Deterministická plánovací heuristika rozhoduje shody podle pořadí řádků. Stejné úlohy bez priorit lze ve vstupním souboru libovolně přeuspořádat. Jak prozkoumat vliv tohoto detailu?",
        "format": "multiple",
        "answers": [
            "Měnit současně pořadí řádků i termíny úloh, protože termíny k zápisu také patří.",
            "Spustit tentýž program na několika náhodných permutacích řádků téže instance a porovnat kvalitu.",
            "Pokud se nalezená řešení liší v hodnotě kritéria, měla reprezentace v tomto pokusu vliv na výsledek.",
            "Rovnoměrné promíchání vstupu zaručí, že vzniklá řešení budou rovnoměrně rozložena mezi všemi přípustnými řešeními."
        ],
        "correct": [
            2,
            3
        ],
        "explanation": "Mění se jen reprezentace téže úlohy; změna termínů by změnila instanci. Rozdílná kvalita na dvou zápisech prokazuje citlivost tohoto postupu. Rovnoměrné losování pořadí neznamená rovnoměrné losování řešení: na totéž řešení může vést různý počet pořadí."
    },
    {
        "id": "p7-ocekavana-kvalita",
        "lecture": 7,
        "topic": "Očekávaná kvalita a optimum",
        "pages": "2, 5, 9–10",
        "question": "Randomizovaná maximalizační heuristika na pevné instanci vrátí hodnotu 6 s pravděpodobností 3/4 a hodnotu 10 s pravděpodobností 1/4; optimum je 10. Určete očekávanou hodnotu jednoho běhu a pravděpodobnost dosažení optima, ponecháme-li lepší ze dvou nezávislých běhů.",
        "format": "open",
        "explanation": "Očekávaná hodnota jednoho běhu je (3/4) · 6 + (1/4) · 10 = 7; hodnoty 7 žádný jednotlivý běh ani nemusí nabýt. Lepší ze dvou výsledků je optimální, pokud se alespoň jednou objeví 10. To má pravděpodobnost 1 − (3/4)² = 7/16."
    },
    {
        "id": "p7-prochazka-optimum",
        "lecture": 7,
        "topic": "Náhodná procházka pro optimalizaci",
        "pages": "14–15",
        "question": "Náhodná procházka minimalizuje cenu. Dosud navštívené přípustné stavy měly postupně ceny 11, 6, 9 a 8; zde skončil rozpočet. Které výroky odpovídají optimalizační variantě s uložením nejlepšího nalezeného řešení?",
        "format": "multiple",
        "answers": [
            "Odevzdá se stav s cenou 8, protože byl při zastavení aktuální.",
            "Přechod z 6 do 9 byl přípustný i bez použití ceny k výběru souseda.",
            "Nalezená hodnota 6 musí být globálním optimem.",
            "Cena odevzdaného stavu bude 6, i když poslední navštívený stav má cenu 8."
        ],
        "correct": [
            2,
            4
        ],
        "explanation": "Procházka vybírá dalšího souseda náhodně, může se tedy i zhoršit. Oddělený záznam nejlepšího přípustného stavu má cenu 6; poslední stav jej nepřepíše. Konec rozpočtu nic nedokazuje o dosud nenavštívených stavech."
    },
    {
        "id": "p8-dve-urovne-prumeru",
        "lecture": 8,
        "topic": "Běhy, instance a jejich váhy",
        "pages": "20, 25–27",
        "question": "Na instanci A vyšly v opakováních náklady 4 a 8. Na instanci B vyšly čtyřikrát náklady 12. Cílem je odhadnout průměrné náklady při stejně pravděpodobném výběru jedné z těchto dvou instancí. Určete odhad a vysvětlete, proč prostý průměr šesti běhů odpovídá jiné otázce.",
        "format": "open",
        "explanation": "Pro A je výběrový průměr (4 + 8)/2 = 6, pro B je 12. Při stejné váze instancí dostaneme (6 + 12)/2 = 9. Průměr šesti běhů je 60/6 = 10: instanci B dává váhu 4/6 místo 1/2 jen proto, že na ní proběhlo více měření."
    },
    {
        "id": "p8-zdroje-rozptylu",
        "lecture": 8,
        "topic": "Variabilita mezi běhy a mezi instancemi",
        "pages": "17–20, 25–27",
        "question": "Na každé ze 40 instancí běžela stochastická heuristika právě jednou. Teď chceme zjistit, jak moc výsledek na pevné instanci kolísá kvůli náhodě v heuristice. Co je k tomu přímo užitečné?",
        "format": "multiple",
        "answers": [
            "Přidat jen další nové instance a každou vyřešit právě jednou.",
            "Na vybraných pevných instancích zopakovat běhy s různými seedy heuristiky a rozptyl posoudit uvnitř každé instance.",
            "Sečíst všechny dosavadní hodnoty a vydělit je počtem instancí; výsledek je rozptyl způsobený seedem.",
            "U každého běhu uložit odděleně identifikátor instance a seed, aby šly výsledky správně seskupit."
        ],
        "correct": [
            2,
            4
        ],
        "explanation": "K měření variability uvnitř instance potřebujeme opakování na téže instanci a rozlišení instancí a běhů. Nové instance s jediným výsledkem přidají současně další zdroj rozdílů. Aritmetický průměr je navíc mírou polohy, nikoli rozptylu."
    },
    {
        "id": "p8-ecdf-s-neuspechy",
        "lecture": 8,
        "topic": "Empirická pravděpodobnost úspěchu do limitu",
        "pages": "21–23",
        "question": "Na stejné řešitelné instanci proběhlo 20 pokusů s limitem 100 kroků. Řešení našlo 12 pokusů; z nich 9 skončilo nejpozději v kroku 40. Jaké hodnoty má empirická křivka úspěchu do 40 a do 100 kroků ze všech pokusů? Co naopak vyjadřuje 9/12?",
        "format": "open",
        "explanation": "Do 40 kroků uspělo 9 ze všech 20 pokusů, tedy 0,45; do 100 kroků 12/20 = 0,60. Hodnota 9/12 = 0,75 je podíl rychlých pouze mezi úspěšnými, ne mezi všemi spuštěními. Přepočet je 0,75 · 0,60 = 0,45. Timeout není nález v kroku 100."
    },
    {
        "id": "p8-krizeni-krivky",
        "lecture": 8,
        "topic": "Dominance a časový rozpočet",
        "pages": "21–24",
        "question": "Ze všech běhů na téže instanci uspělo do 20 kroků 60 % běhů A a 35 % běhů B; do 100 kroků uspělo 70 % A a 85 % B. Podle těchto empirických údajů:",
        "format": "multiple",
        "answers": [
            "A má při rozpočtu 20 kroků vyšší naměřenou úspěšnost.",
            "B dominuje A v celém měřeném rozsahu, protože konečná hodnota B je vyšší.",
            "Při rozpočtu 100 kroků bychom podle naměřené úspěšnosti zvolili B.",
            "Z těchto dvou bodů lze určit, který postup je lepší při rozpočtu 1 000 kroků."
        ],
        "correct": [
            1,
            3
        ],
        "explanation": "Pořadí se obrátí: 0,60 > 0,35 v kroku 20, ale 0,70 < 0,85 v kroku 100. Ani jedna empirická křivka tak nemůže být nad druhou v celém rozsahu. Údaje nic neříkají o průběhu za změřeným limitem."
    },
    {
        "id": "p8-platforma-metrika",
        "lecture": 8,
        "topic": "Metrika práce versus odezva aplikace",
        "pages": "3, 5–8",
        "question": "Stejnou plánovací heuristiku někdo přepsal do jiného jazyka a spustil na rychlejším počítači. Tvrdí, že algoritmus nyní dělá polovinu práce, protože se čas snížil na polovinu. Jak zvlášť ověříte množství práce při hledání a čas, který čeká uživatel?",
        "format": "open",
        "explanation": "Pro množství vyhledávací práce zvolím předem definovanou operaci, např. počet vyhodnocení téže účelové funkce. Srovnám jej na stejných instancích a při stejném ukončovacím pravidle; u náhodných běhů použiji opakování. Pro uživatelskou odezvu měřím skutečný čas na cílovém zařízení za popsaných podmínek. Zrychlení stroje či implementace může zkrátit čas i při nezměněném počtu vyhodnocení; tato metrika také neměří všechny náklady programu."
    },
    {
        "id": "p8-benchmark-a-meze",
        "lecture": 8,
        "topic": "Co dokládá standardní benchmark",
        "pages": "14–16",
        "question": "Dva řešiče rozvrhů porovnáváme na veřejném benchmarku. U některých instancí je známé optimum, u ostatních pouze dolní mez minimalizačního kritéria. Co z toho smíme odvodit?",
        "format": "multiple",
        "answers": [
            "Nalezená přípustná hodnota shodná s platnou dolní mezí prokazuje optimum na této instanci.",
            "Veřejně dostupný benchmark musí být reprezentativní pro každý budoucí provoz.",
            "Je-li řešení horší než dolní mez ve smyslu vyšší ceny, rozdíl od meze je automaticky přesnou ztrátou vůči optimu.",
            "Společné instance usnadní opakovatelné porovnání s výsledky jiných týmů."
        ],
        "correct": [
            1,
            4
        ],
        "explanation": "Pro přípustnou cenu C a platnou dolní mez L platí L ≤ OPT ≤ C. Pokud L = C, je řešení optimální; jinak je C − L jen horní mez ztráty C − OPT. Veřejná sada dává společný základ ke srovnání, ale její podobnost s cílovým provozem je jiná otázka."
    },
    {
        "id": "p8-zamena-white-black",
        "lecture": 8,
        "topic": "Ověřování po naladění",
        "pages": "55–57, 61",
        "question": "Verzi heuristiky jsme ve fázi white-box upravili podle průběhů na ladicí sadě. Během plánovaného black-box ověření na nové sadě jsme po prvních výsledcích ještě změnili parametr. Jak nyní naložit s výsledky?",
        "format": "multiple",
        "answers": [
            "Změnou parametru začalo další ladění; tato část měření není nezávislým finálním ověřením nové konfigurace.",
            "Za finální výsledek nové konfigurace označit nejlepší výsledek ze starých i nových běhů.",
            "Popsat zásah, konfiguraci zmrazit a pro finální ověření použít předem určený postup a dosud k ladění nepoužitá data.",
            "Změnu lze při vyhodnocení ignorovat, pokud šlo o jediný parametr."
        ],
        "correct": [
            1,
            3
        ],
        "explanation": "White-box slouží k porozumění a úpravám, black-box ověřuje požadavky u hotové a neměněné verze. I jediná změna podle ověřovacích výsledků využívá tato data k ladění. Smíchání nejlepších běhů dvou konfigurací neověří ani jednu; novou konfiguraci je nutné popsat a ověřit odděleně."
    },
    {
        "id": "p8-interakce-parametru",
        "lecture": 8,
        "topic": "Vzájemný vliv parametrů",
        "pages": "53–59",
        "question": "Při ladění maximalizujeme průměrné skóre. Pro (x, y) vyšlo: (0,0) → 5; (1,0) → 8; (0,1) → 9; (1,1) → 4. Jak dopadne postup, který ze základny (0,0) nezávisle zvolí nejlepší x při y = 0 a nejlepší y při x = 0, a obě volby pak spojí? Která změřená dvojice je nejlepší?",
        "format": "open",
        "explanation": "Při y = 0 zvolí x = 1 (8 > 5); při x = 0 zvolí y = 1 (9 > 5). Spojení dá (1,1) se skóre 4, nejméně ze všech čtyř. Nejlepší změřená dvojice je (0,1) se skóre 9. Účinek změny jednoho parametru závisí na druhém; samostatná lokální zlepšení se nesčítají."
    },
    {
        "id": "p8-hranice-mrizky",
        "lecture": 8,
        "topic": "Volba rozsahu grid search",
        "pages": "57–60",
        "question": "V ladicí fázi zkoušíme kladný celočíselný parametr k bez pevné horní meze. Pro k = 2, 4, 6, 8 vyšly postupně lepší výsledky; nejlepší změřená hodnota je na horním okraji. Co změříte jako další krok a co zatím nelze tvrdit?",
        "format": "open",
        "explanation": "Rozšířím testovaný rozsah směrem nad 8, např. přidám k = 10 a 12 při zachování ostatních podmínek a opakování. Osmička je nejlepší z dosud vyzkoušených hodnot, ne prokázané optimum parametru. Trend nemusí pokračovat a samotné zjemnění uvnitř starého rozsahu neprověří prostor za horní hranicí."
    },
    {
        "id": "p8-graf-a-podklady",
        "lecture": 8,
        "topic": "Prezentace měření",
        "pages": "19, 29–36",
        "question": "Ve zprávě je jediný spojnicový graf: na ose x jsou abecedně seřazené identifikátory nesouvisejících instancí; na ose y průměrná kvalita. Co by čtenáři pomohlo ověřit a správně interpretovat srovnání?",
        "format": "multiple",
        "answers": [
            "Vést mezi jmény instancí hladkou křivku; umožní odhadnout kvalitu instance ležící „uprostřed“.",
            "Použít pro takové kategorie samostatné body a zpřístupnit přesné hodnoty i způsob výpočtu.",
            "Popsat původ instancí, nastavení algoritmu a plán opakování.",
            "Uvést pouze graf bez tabulky či dat, protože z grafu lze vždy přesně obnovit měření."
        ],
        "correct": [
            2,
            3
        ],
        "explanation": "Mezi nesouvisejícími jmény není spojitá veličina, proto spojnice či interpolace vyvolává falešný dojem trendu. Samostatné body ukážou rozdíly; přesné hodnoty, jejich agregace a popis materiálu a postupu umožní další kontrolu či zopakování. Samotný obrázek přesná data nenahrazuje."
    },
    {
        "id": "p8-zavislosti-v-nasazeni",
        "lecture": 8,
        "topic": "Překlad praktických požadavků do SAT",
        "pages": "42–44",
        "question": "Při instalaci má být balík x přítomen. Pokud je přítomen x, musí být nainstalován alespoň jeden poskytovatel y nebo z. Balíky y a z současně být nainstalovány nesmějí. Zapište tyto tři požadavky jako CNF; co v takovém použití představuje splňující ohodnocení?",
        "format": "open",
        "explanation": "(x) ∧ (¬x ∨ y ∨ z) ∧ (¬y ∨ ¬z). Druhá klauzule kóduje implikaci x ⇒ (y ∨ z); neužívá se opačná implikace. Třetí zakazuje jejich současnou přítomnost. Pravdivé proměnné označují instalované balíky, např. x = 1, y = 0, z = 1 splňuje všechny tři klauzule."
    },
    {
        "id": "p8-predani-heuristiky",
        "lecture": 8,
        "topic": "Nasazení parametrizované heuristiky",
        "pages": "53–56, 61",
        "question": "Heuristiku má obsluhovat dispečer bez znalosti jejích vnitřních parametrů. Které možnosti odpovídají přednášce o nasazení?",
        "format": "multiple",
        "answers": [
            "Pevně nastavit parametry a prověřit, že nastavení splní požadavky na cílovém souboru instancí.",
            "Přidat automatické nastavení podle vlastností vstupu a ověřit celé výsledné řešení.",
            "Stačí doložit, že pro každou minulou instanci lze zpětně najít nějaké dobré parametry, i když je předem neumíme zvolit.",
            "Při použití adaptivního mechanismu už není zapotřebí ověřit kvalitu v cílové aplikaci."
        ],
        "correct": [
            1,
            2
        ],
        "explanation": "Pevné nastavení a automatická volba či adaptace jsou obě použitelné strategie; u obou ověřujeme výslednou službu pro zamýšlený rozsah. Zpětný výběr podle již známého výsledku nedává provozní rozhodovací pravidlo. Adaptace sama nenahrazuje ověření požadované kvality."
    },
    {
        "id": "p8-navrh-ridke-pokryti",
        "lecture": 8,
        "topic": "Kolik dalších běhů, kolik dalších instancí",
        "pages": "20, 25–27",
        "question": "Pilotní měření opakujeme na pěti instancích. Uvnitř každé instance se výsledky mezi seedy téměř nemění, ale průměry napříč instancemi se výrazně liší. Máme rozpočet na další měření a chceme odhad typické kvality v širší cílové třídě. Kam ho nasměrujete a které údaje budete sledovat dál?",
        "format": "open",
        "explanation": "Prioritu mají další reprezentativní instance dané třídy: větší počet seedů na původních pěti by lépe zpřesnil hlavně jejich už stabilní individuální průměry, nikoli pokrytí různých instancí. Na nových instancích ponechám opakování a dál odděleně sleduji kolísání v rámci instance a mezi instancemi. Pilotní zjištění nezaručuje stejný rozptyl na každé nové instanci."
    },
    {
        "id": "p9-unik-z-optima",
        "lecture": 9,
        "topic": "Únik z lokálního optima",
        "pages": "3–6",
        "question": "Které úpravy mohou heuristice pomoci opustit lokální optimum, aniž bychom změnili samotné optimalizační kritérium?",
        "format": "multiple",
        "answers": [
            "Přidat operátor, který dosáhne i mimo původní okolí.",
            "Ponechat stejné tahy a vždy přijímat jen přísná zlepšení, ale déle vybírat ze stejných sousedů.",
            "Připustit dočasné zhoršení kritéria a řídit, jak často k němu smí dojít."
        ],
        "correct": [
            1,
            3
        ],
        "explanation": "Přidáním tahů vznikne jiné okolí: stav, který byl lokálním optimem v původním okolí, v něm už optimem být nemusí. Přijetí zhoršení naopak může překonat překážku i při nezměněném okolí. Pouhé opakování výběru nepomůže, pokud žádný soused nenabízí přísné zlepšení. Ani jedna z účinných úprav sama nezaručuje nalezení globálního optima."
    },
    {
        "id": "p9-symetrie",
        "lecture": 9,
        "topic": "Dosažitelnost a symetrie",
        "pages": "7–8",
        "question": "Z každého stavu lze posloupností povolených tahů dojít do každého jiného. Znamená to, že návrhy tahů jsou symetrické? Odlište existenci cesty od pravděpodobnosti jejího průchodu.",
        "format": "open",
        "explanation": "Ne. Dosažitelnost říká, že cesta existuje v obou směrech, nikoli že je stejně snadné ji projít. I když existuje přímý tah i jeho inverze, generátor může jeden navrhovat mnohem častěji. Při posuzování symetrie tedy sledujeme také pravděpodobnosti pohybu v protilehlých směrech, ne jen přítomnost hran."
    },
    {
        "id": "p9-relaxace-poradi",
        "lecture": 9,
        "topic": "Penalizace nepřípustných konfigurací",
        "pages": "9–11",
        "question": "Při minimalizaci smíme navštěvovat i nepřípustné konfigurace. Co závisí na tom, jak vysoko je penalizace zařadí v pořadí podle ceny?",
        "format": "multiple",
        "answers": [
            "Je-li každá nepřípustná konfigurace dražší než každá přípustná, pořadí rozlišuje hledání přípustnosti a následné zlepšování přípustného řešení.",
            "Je-li nepřípustná konfigurace někdy levnější než přípustná, nejlevnější dosud navštívená konfigurace nemusí být přípustným výsledkem.",
            "Má-li nepřípustná konfigurace nejvyšší cenu, operátor ji už nemůže navrhnout.",
            "Uvedené přísné oddělení cen zaručuje, že libovolně krátký běh navštíví přípustnou konfiguraci."
        ],
        "correct": [
            1,
            2
        ],
        "explanation": "Při úplném oddělení cen dá pořadí přednost každé přípustné konfiguraci před každou nepřípustnou. Při překryvu se tak na samotnou cenu spolehnout nelze; chceme-li vrátit přípustný výsledek, musíme přípustnost hlídat. Penalizace mění hodnocení, ne množinu návrhů operátoru, a není zárukou, že v daném čase přípustný stav vůbec najdeme."
    },
    {
        "id": "p9-prah-a-metropolis",
        "lecture": 9,
        "topic": "Prahové a pravděpodobnostní přijetí",
        "pages": "19–23",
        "question": "Dvě metody dostanou stejný návrh se zhoršením δ > 0. První jej přijme právě při δ < h, druhá s pravděpodobností exp(−δ/T), kde h i T jsou kladné. Co platí při pevných parametrech?",
        "format": "multiple",
        "answers": [
            "Jestliže je δ větší než h, obě metody návrh nutně odmítnou.",
            "Prahové pravidlo rozhodne při daném δ vždy stejně.",
            "U druhé metody jsou pro konečné kladné δ a T možné oba výsledky.",
            "U obou metod je při odmítnutí návrhu nutné okamžitě snížit jeho cenu."
        ],
        "correct": [
            2,
            3
        ],
        "explanation": "Pevný práh je ostrá hranice. Metropolisovo pravidlo při konečném kladném δ a T dává pravděpodobnost ostře mezi nulou a jedničkou, a to i pro δ > h. Odmítnutí pouze ponechá dosavadní stav; cenu kandidáta nepřepisujeme."
    },
    {
        "id": "p9-jednotky-ceny",
        "lecture": 9,
        "topic": "Měřítko ceny a teploty",
        "pages": "22–23, 37",
        "question": "V žíhání nahradíme minimalizovanou cenu E výrazem aE + b, kde a > 0. Jak přenastavit teplotu, aby u téhož navrženého tahu zůstala stejná pravděpodobnost přijetí? Co se stane při samotném posunu o b?",
        "format": "open",
        "explanation": "Nastavíme T′ = aT. Rozdíl cen sousedů se změní z δ na aδ, takže podíl δ/T v exponentu zůstane stejný. Posun b se při odečtení vyruší a sám žádnou změnu teploty nevyžaduje. Protože a > 0, nezmění se ani to, které tahy jsou zlepšující."
    },
    {
        "id": "p9-prubeh-chlazeni",
        "lecture": 9,
        "topic": "Lineární a geometrické ochlazování",
        "pages": "24, 30–32",
        "question": "Srovnejte plány T ← T − d a T ← αT, kde d > 0 a 0 < α < 1. Uvažujte jen kroky, v nichž teplota zůstane kladná.",
        "format": "multiple",
        "answers": [
            "Při lineárním ochlazování je absolutní pokles teploty v každém kroku stejný.",
            "Při geometrickém ochlazování je v každém kroku stejný relativní pokles teploty.",
            "Při geometrickém ochlazování je absolutní pokles stejný na začátku i blízko konce.",
            "K tomu, aby některý z těchto dvou předem pevně zadaných plánů mohl určit další teplotu, musí znát podíl přijatých tahů."
        ],
        "correct": [
            1,
            2
        ],
        "explanation": "Lineární plán odčítá d. Geometrický plán odečte (1 − α)T: stejný podíl dosavadní teploty, ale při nízké teplotě menší absolutní krok. Oba vztahy mohou běžet bez zpětné vazby o průběhu hledání."
    },
    {
        "id": "p9-zaruka-log-chlazeni",
        "lecture": 9,
        "topic": "Asymptotická úplnost žíhání",
        "pages": "32–33",
        "question": "Někdo zdůvodňuje krátký běh s geometrickým ochlazováním větou o asymptotické úplnosti simulovaného žíhání. Jaké dvě různé věci tím zaměňuje?",
        "format": "open",
        "explanation": "Jednak režim ochlazování: výsledek z přednášky se týká vhodně pomalého logaritmického plánu T(k) = c / log(1 + k), jehož konstanta souvisí s hloubkou lokálních minim; neopravňuje nás k téže záruce pro libovolný geometrický plán. Jednak časový horizont: asymptotický výsledek nezaručuje optimální řešení po daném konečném počtu kroků. Tak pomalé ochlazování může být v praxi nepoužitelné."
    },
    {
        "id": "p9-uroven-cesty",
        "lecture": 9,
        "topic": "Energetická bariéra a okolí",
        "pages": "33–34",
        "question": "Pro pochopení, proč hluboká lokální optima vyžadují pomalejší ochlazování: při minimalizaci existuje cesta ze stavu s do nějakého levnějšího stavu. Stačí k posouzení překážky na cestě rozdíl cen počátku a cíle? Vysvětlete intuitivně, která část cesty určuje potřebnou výšku překážky.",
        "format": "open",
        "explanation": "Nestačí. Na každé povolené cestě do stavu levnějšího než s sledujeme největší cenu navštíveného stavu. Z těchto maxim hledáme nejnižší: je to nejnižší hladina, na níž lze z výchozího stavu uniknout do lepšího. Chceme-li výšku překážky nad výchozím stavem, odečteme jeho cenu. Rozhodují i mezistavy a zvolené operátory, ne pouze konce jedné cesty. Podrobné minimax vyjádření na s. 34 je v přednášce doplňující vysvětlení (FYI); hlavní princip je na s. 33."
    },
    {
        "id": "p9-kalibrace-cetnosti",
        "lecture": 9,
        "topic": "Měření přijetí zhoršení",
        "pages": "22–23, 38–40",
        "question": "Počáteční teplotu nastavujeme podle empirické četnosti přijetí zhoršujících návrhů. Měříme-li ji přímo během pokusů, kterou statistiku potřebujeme?",
        "format": "multiple",
        "answers": [
            "Počet přijatých zhoršení dělený počtem všech návrhů včetně zlepšení.",
            "Počet přijatých zhoršení dělený počtem navržených zhoršení, pokud byl takový návrh alespoň jeden.",
            "Podíl přijatých zhoršení mezi všemi přijatými tahy.",
            "Pouze počet nových nejlepších stavů od začátku běhu."
        ],
        "correct": [
            2
        ],
        "explanation": "Jde o podmíněnou četnost: z návrhů, které byly horší než aktuální stav, kolik jsme přijali? Ostatní jmenovatele míchají přijetí se zastoupením zhoršujících návrhů. Nové rekordy jsou jiný jev; ani samotný jejich počet četnost přijetí zhoršení neurčí."
    },
    {
        "id": "p9-stop-stagnace",
        "lecture": 9,
        "topic": "Zastavení a stagnace",
        "pages": "43–44",
        "question": "Při zastavování simulovaného žíhání porovnáváme pevnou koncovou teplotu s průběžným sledováním stagnace. Které výroky platí?",
        "format": "multiple",
        "answers": [
            "Pevná koncová teplota přímo měří, jak často se v posledních krocích nalezlo zlepšení.",
            "Nízká četnost zlepšení v posledním úseku může být praktickým signálem k zastavení.",
            "Při stagnaci je už matematicky vyloučeno každé další zlepšení.",
            "Sledování přijatých tahů a sledování zlepšujících tahů nejsou totéž: přijatý tah může i zhoršit cenu."
        ],
        "correct": [
            2,
            4
        ],
        "explanation": "Pevná koncová teplota je jednoduchá mez, vhodná třeba pro pilotní běh, ale neměří skutečná zlepšení. Nízké četnosti přijetí či zlepšení mohou signalizovat stagnaci. Jsou to různé statistiky a praktické důvody skončit, nikoli důkaz optimality."
    },
    {
        "id": "p10-reprezentace-operator",
        "lecture": 10,
        "topic": "Kódování a operátory",
        "pages": "2–5, 15, 30",
        "question": "Která tvrzení o vztahu křížení a reprezentace chromozomu platí?",
        "format": "multiple",
        "answers": [
            "Stejnou definici křížení lze použít nad odpovídajícím typem chromozomu u různých problémů.",
            "Operátor lze vždy beze změny přenést z bitového vektoru na jakýkoli jiný způsob kódování.",
            "Pevná délka chromozomu některé operátory zjednoduší, není podmínkou každého evolučního algoritmu.",
            "Operátor při výběru každé alely nutně zná její vliv na účelovou funkci."
        ],
        "correct": [
            1,
            3
        ],
        "explanation": "Operátor kombinuje zakódované konfigurace. Nezávislost na konkrétním problému tedy neznamená nezávislost na typu reprezentace. Pevná délka usnadní například volbu odpovídajících pozic ve dvou rodičích; samotné křížení ale nemusí rozumět významu alel ani jejich příspěvku ke kvalitě."
    },
    {
        "id": "p10-inicializace",
        "lecture": 10,
        "topic": "Rozmanitost počáteční populace",
        "pages": "18, 26–27",
        "question": "Pro inicializaci genetického algoritmu máme dobrou, ale deterministickou konstruktivní heuristiku. Co může způsobit její opakované spuštění se stejným vstupem a nastavením? Jak to při inicializaci napravit?",
        "format": "open",
        "explanation": "Vznikne více kopií téže konfigurace: kvalita jednoho jedince může být dobrá, ale výchozí populace nepokrývá různé části prostoru. Zaveďte při konstrukci různá nebo náhodná rozhodnutí, případně přimíchejte nezávisle generované jedince. Je-li dostupná míra podobnosti, lze již při přijímání jedinců příliš podobné kandidáty filtrovat. Samotné zvětšení počtu identických kopií nestačí."
    },
    {
        "id": "p10-mereni-diverzity",
        "lecture": 10,
        "topic": "Genotypová diverzita",
        "pages": "3–5, 18, 59",
        "question": "V populaci binárních chromozomů stejné délky mají všichni jedinci stejnou hodnotu účelové funkce. Co z toho lze vyvodit bez předpokladu, že každé hodnotě odpovídá jediný chromozom?",
        "format": "multiple",
        "answers": [
            "Všechny párové Hammingovy vzdálenosti musí být nulové.",
            "Rozptyl hodnot účelové funkce v populaci je nulový.",
            "Pro rozlišení různých genotypů lze porovnat jejich chromozomy přímo.",
            "Populace se nutně nachází v globálním optimu."
        ],
        "correct": [
            2,
            3
        ],
        "explanation": "Stejná cena dává nulový rozptyl cen, nikoli nutně stejné genotypy. Různé chromozomy mohou mít stejné ohodnocení a nenulovou Hammingovu vzdálenost. Z rovnosti cen nevyplývá ani optimalita."
    },
    {
        "id": "p10-cyklus-generace",
        "lecture": 10,
        "topic": "Cyklus generace a výběr rodičů",
        "pages": "20–25, 39–40",
        "question": "V základním generačním GA z přednášky právě známe ohodnocení současné populace. Popište cestu od těchto hodnot k ohodnocení potomků. Musí přitom existovat samostatný seznam kopií rodičů?",
        "format": "open",
        "explanation": "Selekce podle zdatnosti určí, kdo a jak často se bude podílet na reprodukci. Z vybraných rodičů křížením vzniknou potomci, na něž se aplikuje mutace, a poté se ohodnotí výslední jedinci. Kopie rodičů není nutné ukládat zvlášť: při nezávislé ruletové selekci lze například rodiče losovat přímo při párování; jiné selekční mechanismy musí zachovat vlastní způsob vzorkování. Selekce sama nové alely netvoří."
    },
    {
        "id": "p10-relativni-fitness",
        "lecture": 10,
        "topic": "Absolutní hodnocení a relativní zdatnost",
        "pages": "28, 43",
        "question": "Při maximalizaci jsou všechna hodnocení cᵢ kladná. V definici z přednášky je relativní zdatnost fᵢ = cᵢ / c̄, kde c̄ je průměr současné populace. Co pak platí?",
        "format": "multiple",
        "answers": [
            "Průměr těchto relativních zdatností je roven jedné.",
            "Hodnota fᵢ je přímo pravděpodobnost výběru jedince, bez další normalizace.",
            "Změna ostatních jedinců může změnit fᵢ, i když se cᵢ nezměnilo.",
            "Relativní zdatnost nemůže přesáhnout jedničku."
        ],
        "correct": [
            1,
            3
        ],
        "explanation": "Průměr cᵢ / c̄ je c̄ / c̄ = 1, ale nadprůměrný jedinec má fᵢ > 1. Nejde tedy přímo o pravděpodobnost. Při proporcionálním výběru se fᵢ ještě dělí součtem zdatností. Změní-li se populační průměr, změní se i zdatnost jedince se stejnou absolutní hodnotou cᵢ."
    },
    {
        "id": "p10-maskove-krizeni",
        "lecture": 10,
        "topic": "Uniformní a bodové křížení",
        "pages": "30–34, 37",
        "question": "Dva rodiče s binárními chromozomy stejné délky se kříží. Která tvrzení o uniformním křížení s nezávislými spravedlivými bity masky a o jednobodovém křížení platí?",
        "format": "multiple",
        "answers": [
            "Maska může u sousedních pozic několikrát vystřídat zdrojového rodiče; jediný bod řezu dovolí nanejvýš jedno vystřídání v celém chromozomu.",
            "Potomek uniformního křížení je rovnoměrně náhodný ze všech bitových řetězců dané délky bez ohledu na rodiče.",
            "Pokud oba rodiče mají na určité pozici stejnou hodnotu, uniformní křížení samo ji na této pozici u potomka nezmění."
        ],
        "correct": [
            1,
            3
        ],
        "explanation": "Maska losuje zdrojovou rodičovskou alelu pro každou pozici; jednobodové křížení skládá dva souvislé úseky. Losuje se původ alely, ne její hodnota ze všech možností. Proto shoda rodičů na dané pozici zůstane bez mutace zachována."
    },
    {
        "id": "p10-mutace-po-genech",
        "lecture": 10,
        "topic": "Pravděpodobnost mutace genu",
        "pages": "36, 38",
        "question": "Binární chromozom má L ≥ 2 pozic. Každý bit se obrátí nezávisle s pravděpodobností p, kde 0 < p < 1. Které výroky platí pro každé takové L a p?",
        "format": "multiple",
        "answers": [
            "S pravděpodobností p bude v celém chromozomu změněn právě jeden bit.",
            "Očekávaný počet změněných bitů v jednom chromozomu je Lp.",
            "Pravděpodobnost, že chromozom zůstane mutací nezměněn, je (1 − p)ᴸ.",
            "Po zásahu první pozice se mutace zbývajících pozic automaticky vypne."
        ],
        "correct": [
            2,
            3
        ],
        "explanation": "Parametr p platí pro každý bit, ne pro celý chromozom. Součet očekávaných změn je Lp. Pravděpodobnosti nezměnění všech bitů se díky nezávislosti násobí. Může se změnit více bitů; právě jedna změna má pravděpodobnost Lp(1 − p)^(L−1), nikoli obecně p."
    },
    {
        "id": "p10-sus-losovani",
        "lecture": 10,
        "topic": "Ruleta a stochastic universal sampling",
        "pages": "47–48",
        "question": "Chceme vybrat N rodičů při stejných výsečích rulety jako v běžném proporcionálním výběru. Jak se liší losování metodou SUS od N nezávislých roztočení a co se tím změní u počtu kopií jedince?",
        "format": "open",
        "explanation": "Při nezávislé ruletě se losuje nová poloha pro každé místo. SUS zvolí jediný náhodný počátek a od něj rozmístí N bodů s rozestupem jedné N-tiny obvodu. Očekávaný počet kopií jedince s podílem výseče q je v obou případech Nq, ale SUS omezuje výkyvy: do souvislé výseče padne buď ⌊Nq⌋, nebo ⌈Nq⌉ bodů (hranice výsečí řešme jednotně). Nejde o výběr bez opakování jednotlivců."
    },
    {
        "id": "p10-faze-selekce",
        "lecture": 10,
        "topic": "Proporcionální selekce během běhu",
        "pages": "40–43, 49–50",
        "question": "Proč může neškálovaná proporcionální selekce působit silně na začátku běhu a slabě později, i když jsme pravidlo losování nezměnili? Jakou roli má v těchto dvou situacích škálování?",
        "format": "open",
        "explanation": "Rozhodují poměry zdatností. Má-li zpočátku několik jedinců výrazný náskok, mohou dostat mnoho kopií a vytlačit ostatní dříve, než se jejich vlastnosti využijí. Škálování může zmenšit kontrast a diverzitu lépe chránit. Jestliže se později zdatnosti shluknou, výběr se blíží rovnoměrnému a škálování může kontrast naopak zvýšit. Jde o reakci na stav populace, ne o povinný časový rozvrh."
    },
    {
        "id": "p10-obmena-populace",
        "lecture": 10,
        "topic": "Náhrada, soutěž a steady-state",
        "pages": "56–57, 64–65",
        "question": "Máme μ rodičů a λ potomků; do další generace má postoupit μ jedinců. Co platí pro způsoby obměny populace z přednášky?",
        "format": "multiple",
        "answers": [
            "Při soutěži ze společné množiny rodičů a potomků se může rodič dostat i do další generace.",
            "Při úplné náhradě bez elitismu, λ = μ, je účastí v rodičovské populaci každému rodiči zaručeno další místo.",
            "Varianta s μ > 1 a λ = 1 může zpracovávat potomky po jednom: po každém rozhodne, zda nový jedinec v populaci zůstane.",
            "Ze samotných hodnot μ a λ vždy jednoznačně zjistíme, podle jakého pravidla budou přeživší vybráni."
        ],
        "correct": [
            1,
            3
        ],
        "explanation": "V soutěži se vybírá μ přeživších z rodičů i potomků. Při úplné náhradě bez elitismu generaci tvoří potomci; i když zkopírují rodičovský genotyp, rodič nemá vyhrazené místo. Při steady-state může být každý nově vyrobený jedinec přijat nebo odmítnut. Počty kandidátů a míst samy neříkají, jak se vybírá."
    },
    {
        "id": "p10-zastaveni-ga",
        "lecture": 10,
        "topic": "Ukončení evolučního algoritmu",
        "pages": "18, 28, 58–59",
        "question": "Pevný limit generací je užitečný pro pilotní běh. Jak byste místo něj rozpoznali stagnaci z průběhu hledání a proč takové ukončení není důkaz globální optimality?",
        "format": "open",
        "explanation": "Lze sledovat například to, zda se průměrné absolutní hodnocení populace po daný počet generací nezlepšilo, nebo zda přímo měřená diverzita klesla pod mez. První kritérium měří změnu kvality, druhé podobnost populace. Obě jsou praktickými signály, nikoli dolní či horní mezí na kvalitu všech stavů: populace může ustrnout také u lokálního optima. Normalizujeme-li zdatnost v každé generaci na průměr 1, tento normalizovaný průměr k měření vývoje kvality nepoužijeme."
    },
    {
        "id": "p11-dominance-smery",
        "lecture": 11,
        "topic": "Paretova dominance",
        "pages": "2–4",
        "question": "Čas minimalizujeme, spolehlivost maximalizujeme. Přípustné návrhy mají hodnoty A = (4; 0,95), B = (4; 0,90), C = (3; 0,90) a D = (4; 0,95). Která tvrzení platí?",
        "format": "multiple",
        "answers": [
            "A dominuje B.",
            "C dominuje A.",
            "A a D se navzájem nedominují.",
            "B dominuje C."
        ],
        "correct": [
            1,
            3
        ],
        "explanation": "A není pomalejší než B a je spolehlivější. C je proti A rychlejší, ale méně spolehlivé. A a D mají obě hodnoty shodné, takže chybí ostré zlepšení. Při stejné spolehlivosti dominuje C návrhu B, nikoli naopak."
    },
    {
        "id": "p11-fronta",
        "lecture": 11,
        "topic": "Paretova fronta",
        "pages": "3–4",
        "question": "Minimalizujeme spotřebu i zpoždění. Všechny přípustné varianty jsou A(1,8), B(2,6), C(3,7), D(5,3), E(6,5), F(7,2). Vypište Paretovu frontu a pro každou vyřazenou variantu uveďte jednoho dominátora.",
        "format": "open",
        "explanation": "Frontu tvoří A, B, D a F: při poklesu zpoždění mezi nimi roste spotřeba. Dominátor bodu C je B (2 < 3 a 6 < 7); dominátor bodu E je D (5 < 6 a 3 < 5)."
    },
    {
        "id": "p11-vyber-metody",
        "lecture": 11,
        "topic": "Preference rozhodovatele",
        "pages": "6–10",
        "question": "Město před výpočtem neumí říct, kolik korun stojí minuta zpoždění. Chce vidět několik kvalitních, různých kompromisů a teprve pak vybrat jeden. Co odpovídá tomuto požadavku?",
        "format": "multiple",
        "answers": [
            "Nechat algoritmus vybrat jediný bod nejbližší ideálu bez účasti města.",
            "Použít metodu a posteriori.",
            "Před hledáním pevně stanovit směnný poměr mezi cenou a zpožděním.",
            "Hodnotit výstup pouze podle jediného nejlevnějšího řešení, bez ohledu na zbývající kompromisy."
        ],
        "correct": [
            2
        ],
        "explanation": "U metody a posteriori dostane město různé kompromisy a volí až po optimalizaci. Jediný bod nejbližší ideálu je postup bez preferencí; předem určený směnný poměr představuje preferenci a priori. Samotná cena nejlevnějšího bodu nehodnotí rozmanitost ani kvalitu ostatních kompromisů."
    },
    {
        "id": "p11-ideal-bod",
        "lecture": 11,
        "topic": "Ideální vektor",
        "pages": "6–7",
        "question": "Obě kritéria minimalizujeme. Jediná přípustná řešení mají vektory A(1,7), B(4,3), C(6,2). Určete ideální vektor a řešení nejbližší tomuto ideálu v součtu absolutních odchylek. Jsou to nutně totéž?",
        "format": "open",
        "explanation": "Ideál je (1,2): minimum první složky dosahuje A, druhé C. Odchylky mají součty A: 0+5=5, B: 3+1=4, C: 5+0=5. Nejbližší je B. Žádné přípustné řešení zde ideální vektor nemá."
    },
    {
        "id": "p11-uzitek",
        "lecture": 11,
        "topic": "Skalarizace a priori",
        "pages": "6–8",
        "question": "U dvou již srovnatelně škálovaných nákladů se před optimalizací dohodne skóre U = 2c₁ + c₂, které se minimalizuje. Pro kandidáty A(1,9), B(3,4), C(5,2) vyberte výsledek podle U. Znamená tento výběr, že vítěz dominuje ostatním?",
        "format": "open",
        "explanation": "U(A)=11, U(B)=10, U(C)=12, takže zvolíme B. B nedominuje A (horší c₁) ani C (horší c₂). Pevná skalarizace rozhodla mezi jinak nesrovnatelnými kompromisy; tím nezměnila relaci Pareto dominance."
    },
    {
        "id": "p11-kvalita-rozmanitost",
        "lecture": 11,
        "topic": "Kvalita aproximace fronty",
        "pages": "4, 10–11",
        "question": "Z heuristiky dostaneme tři navzájem se nedominující řešení soustředěná v malém okolí jednoho krajního kompromisu. Co lze z výstupu samotného usoudit?",
        "format": "multiple",
        "answers": [
            "Jde nutně o celou frontu instance.",
            "Mezi nalezenými řešeními není dominovaná dvojice.",
            "Žádné neprozkoumané řešení nemůže dominovat některému nalezenému.",
            "Výstup může zachytit rozdílné kompromisy špatně, i kdyby všechny tři body ležely na skutečné frontě."
        ],
        "correct": [
            2,
            4
        ],
        "explanation": "Nedominovanost uvnitř výstupu nezaručuje nedominovanost mezi všemi přípustnými řešeními. Navíc i několik skutečně nedominovaných bodů u jednoho extrému může vynechat zbytek fronty."
    },
    {
        "id": "p11-aktualizace-archivu",
        "lecture": 11,
        "topic": "Archiv nedominovaných řešení",
        "pages": "3–4, 11",
        "question": "Obě kritéria minimalizujeme. Neomezený archiv obsahuje A(2,8), B(5,5), C(8,2). Přichází přípustné D(4,4) a pak E(6,6). Vypište obsah po každém kroku.",
        "format": "open",
        "explanation": "Po D: {A,D,C}. A má lepší první kritérium, C lepší druhé, proto D lze přidat; D ale dominuje B, takže B zmizí. Po E se nic nezmění: D dominuje E a E se do archivu nedostane."
    },
    {
        "id": "p11-zmena-dominace",
        "lecture": 11,
        "topic": "Porovnání stavů vůči archivu",
        "pages": "12",
        "question": "Pro porovnání kandidáta T se stavem S používáme Δ = (d(S) − d(T)) / |A ∪ {S,T}|, kde d(X) je počet členů archivu A dominujících X. Archiv má 6 členů; různé stavy S a T do něj nepatří. S dominují 4 členové a T jeden. Určete Δ a vysvětlete, co říká jeho znaménko.",
        "format": "open",
        "explanation": "Velikost sjednocení je 8, tedy Δ=(4−1)/8=3/8. Kladné znaménko v této konvenci znamená pokles počtu dominátorů při přechodu na T. T je stále jedním členem archivu dominován; z počtů samotných nelze usoudit, že T dominuje S."
    },
    {
        "id": "p11-spea-sila",
        "lecture": 11,
        "topic": "SPEA2: síla a hrubé ohodnocení",
        "pages": "15–16",
        "question": "V archivu a populaci SPEA2 jsou dohromady čtyři různí jedinci: A(1,3), B(3,1), C(3,4), D(4,4). Minimalizujeme obě složky. Spočtěte sílu S(A), S(B), S(C) a hrubé ohodnocení R(D).",
        "format": "open",
        "explanation": "A dominuje C i D, B také C i D, C jen D. Proto S(A)=2, S(B)=2, S(C)=1. D dominují všichni tři, takže R(D)=2+2+1=5. Samotný počet tří dominátorů není hrubé ohodnocení."
    },
    {
        "id": "p11-spea-hustota",
        "lecture": 11,
        "topic": "SPEA2: hustota v prostoru kritérií",
        "pages": "16–18",
        "question": "Která tvrzení popisují odhad hustoty v SPEA2?",
        "format": "multiple",
        "answers": [
            "Vzdálenost se počítá mezi vektory kritérií, nemusí to být vzdálenost genotypů.",
            "Při stejném k znamená menší vzdálenost ke k-tému sousedovi hustší okolí podle tohoto odhadu.",
            "Pořadí souseda k je Paretova vrstva daného jedince.",
            "Hustota nahrazuje sílu všech dominátorů už v definici hrubého ohodnocení R."
        ],
        "correct": [
            1,
            2
        ],
        "explanation": "Pro každého jedince se seřadí vzdálenosti v prostoru kritérií. Malá k-tá vzdálenost ukazuje blízké sousedy. k není Paretovo pořadí a R se počítá ze sil dominátorů; hustota poskytuje další rozlišení."
    },
    {
        "id": "p11-spea-archiv",
        "lecture": 11,
        "topic": "SPEA2: údržba archivu",
        "pages": "15–18",
        "question": "SPEA2 sestavuje nový archiv kapacity M ze starého archivu a aktuální populace. Má dost kandidátů. Co udělá podle uvedeného postupu?",
        "format": "multiple",
        "answers": [
            "Pokud nedominovaných jedinců není dost, volná místa doplní nejlépe ohodnocenými dominovanými jedinci.",
            "Je-li nedominovaných přesně M, musí některé nahradit dominovanými kvůli diverzitě.",
            "Je-li nedominovaných více než M, při zkracování archivu zohlední hustotu sousedství.",
            "Do výsledku vícecílové optimalizace vrátí také všechny dominované výplňové jedince posledního archivu."
        ],
        "correct": [
            1,
            3
        ],
        "explanation": "Při přesném naplnění není důvod archiv doplňovat ani zkracovat. Při přebytku se ubírá z hustých míst, při nedostatku se připouští dominovaná výplň. Jako výstup se vracejí nedominovaní jedinci posledního archivu, ne automaticky celá výplň."
    },
    {
        "id": "p11-nsga-vrstvy",
        "lecture": 11,
        "topic": "NSGA-II: Paretovy vrstvy",
        "pages": "20–23",
        "question": "Obě kritéria minimalizujeme. Pro body A(1,5), B(3,2), C(2,6), D(4,4), E(5,7) určete vrstvy NSGA-II. První nedominovaná vrstva má číslo 1.",
        "format": "open",
        "explanation": "Vrstva 1: A, B. Po jejich odebrání jsou C a D nesrovnatelné, takže tvoří vrstvu 2. C i D dominují E, který zbude do vrstvy 3. Číslo vrstvy není počet všech dominátorů."
    },
    {
        "id": "p11-crowding-vypocet",
        "lecture": 11,
        "topic": "NSGA-II: crowding distance",
        "pages": "24",
        "question": "Pro vnitřní bod jedné vrstvy mají jeho sousedé v pořadí podle prvního cíle hodnoty 20 a 40 (rozsah vrstvy 0–100), podle druhého cíle 2 a 8 (rozsah 0–10). Spočtěte crowding distance jako aritmetický průměr normalizovaných mezer. Co znamená vyšší hodnota při stejném ranku?",
        "format": "open",
        "explanation": "Normalizované mezery jsou (40−20)/100=0,2 a (8−2)/10=0,6. Jejich průměr je 0,4. Vyšší hodnota označuje méně zaplněné okolí, proto se při stejném ranku dává takovému bodu přednost. Zadání používá průměr, ne součet."
    },
    {
        "id": "p11-crowding-meritko",
        "lecture": 11,
        "topic": "NSGA-II: normalizace kritérií",
        "pages": "24",
        "question": "Při výpočtu crowding distance se mezera v každém kritériu dělí jeho nenulovým rozsahem v dané vrstvě. Co se stane, když všechny hodnoty jednoho kritéria převedeme z metrů na centimetry?",
        "format": "multiple",
        "answers": [
            "Paretova dominance mezi dvojicemi bodů zůstane stejná.",
            "Pořadí bodů podle tohoto kritéria se nezmění.",
            "Normalizovaný příspěvek tohoto kritéria se nezmění.",
            "Body musíme třídit podle vzdálenosti v prostoru genotypů místo podle kritéria."
        ],
        "correct": [
            1,
            2,
            3
        ],
        "explanation": "Převod kladným násobkem zachová pořadí i rovnost, a tedy dominanci. Mezera i rozsah se vynásobí stem, takže se podíl nezmění. Vzdálenost se pořád odvozuje od hodnot kritérií."
    },
    {
        "id": "p11-nsga-slouceni",
        "lecture": 11,
        "topic": "NSGA-II: výběr další populace",
        "pages": "25–27",
        "question": "Po sloučení rodičů a potomků má NSGA-II z osmi jedinců zachovat čtyři. Vrstvy jsou 1: A, B; 2: C, D, E; 3: F, G, H. Ve druhé vrstvě mají D i E větší crowding distance než C. Koho převezme a proč?",
        "format": "open",
        "explanation": "Převezme celou první vrstvu A, B. Z druhé zbývají dvě místa: přednost dostanou D a E, protože mají větší crowding distance než C. Výsledek je {A,B,D,E}; třetí vrstva se vůbec neporovnává. Výběr nezávisí na tom, zda je jedinec rodič nebo potomek."
    },
    {
        "id": "p11-nsga-turnaj",
        "lecture": 11,
        "topic": "NSGA-II: turnaj rodičů",
        "pages": "24, 28",
        "question": "Ve standardním binárním turnaji NSGA-II jsou oba soupeři přípustní. Které výroky platí?",
        "format": "multiple",
        "answers": [
            "Jedinec ranku 2 porazí jedince ranku 1, pokud má větší crowding distance.",
            "Při shodném ranku má přednost menší crowding distance.",
            "Před turnajem je nutné převést rank a crowding distance na jeden vážený součet.",
            "Při shodě obou údajů toto pravidlo samo určí jediného vítěze."
        ],
        "correct": [],
        "explanation": "Žádný výrok neplatí. Nejdřív se porovnává rank vzestupně, až při shodě crowding distance sestupně. Vážený součet není nutný. Úplná shoda je remíza podle tohoto srovnání; k volbě vítěze je pak třeba zvláštní pravidlo."
    },
    {
        "id": "p11-nsga-omezeni",
        "lecture": 11,
        "topic": "NSGA-II: turnaj s omezeními",
        "pages": "28–29",
        "question": "V turnajích NSGA-II s omezeními soutěží A (přípustný), B (nepřípustný, porušení 0,2) a C (nepřípustný, porušení 0,6). Kdo vyhraje dvojice A–B a B–C? Změnil by první výsledek výborný vektor kritérií B?",
        "format": "open",
        "explanation": "A–B vyhraje A: přípustnost má při střetu s nepřípustným návrhem přednost před cílovými hodnotami. B–C vyhraje B kvůli menšímu porušení. Ani lepší hodnoty kritérií B výsledek A–B nezmění."
    },
    {
        "id": "p11-spea-nsga",
        "lecture": 11,
        "topic": "Archiv v SPEA2 a NSGA-II",
        "pages": "14–18, 20, 25–27",
        "question": "Které výroky správně rozlišují SPEA2 a NSGA-II v podobě z přednášky?",
        "format": "multiple",
        "answers": [
            "SPEA2 nese vedle populace také samostatný archiv.",
            "NSGA-II udržuje elitu při výběru nové populace ze sjednocených rodičů a potomků.",
            "SPEA2 i NSGA-II porovnávají řešení jen podle předem daného váženého součtu kritérií.",
            "NSGA-II zahodí všechny rodiče, jakmile vznikne první potomek."
        ],
        "correct": [
            1,
            2
        ],
        "explanation": "SPEA2 spravuje zvlášť populaci a archiv. V NSGA-II roli archivu plní samotná populace a o přežití společně soutěží rodiče i potomci. Ani jeden z uvedených postupů nevyžaduje vážený součet kritérií."
    },
    {
        "id": "p11-tlak-kriteria",
        "lecture": 11,
        "topic": "Selekční tlak a počet kritérií",
        "pages": "28, 31–34",
        "question": "V populaci s mnoha kritérii leží téměř všichni jedinci v první Paretově vrstvě. Jaké důsledky to má pro standardní NSGA-II?",
        "format": "multiple",
        "answers": [
            "Rank sám rozliší méně dvojic jedinců.",
            "Při stejném ranku se v turnaji stále uplatní crowding distance.",
            "Všichni tito jedinci musejí mít shodné vektory kritérií.",
            "Každý jedinec ranku 1 má zaručené místo v další generaci bez ohledu na její kapacitu."
        ],
        "correct": [
            1,
            2
        ],
        "explanation": "Nedominovanost neznamená stejné hodnoty. Je-li velká část populace ve stejné vrstvě, rank mezi jejími členy nerozhodne; pomáhá crowding distance. Když se celá vrstva nevejde, někteří i z nejlepší vrstvy vypadnou."
    },
    {
        "id": "p11-rizeny-elitismus",
        "lecture": 11,
        "topic": "Řízený elitismus",
        "pages": "26–27, 31–34",
        "question": "Po sloučení populací jsou v první vrstvě nejméně čtyři jedinci, ve druhé také nejméně čtyři. Další generace má čtyři místa. Standardní NSGA-II srovnejte s variantou, která má pevné kvóty tři místa pro první a jedno pro druhou vrstvu. Jak se liší zastoupení vrstev a proč by někdo kvóty zavedl?",
        "format": "open",
        "explanation": "Standardní postup vezme čtyři jedince první vrstvy. S těmito kvótami dostaneme tři z první a jednoho z druhé. Omezení podílu nejlepší vrstvy oslabí elitismus při přežívání a dá příležitost i jedincům horších vrstev; nezaručuje však lepší konečný výsledek."
    },
    {
        "id": "p11-pravdepodobnost-turnaje",
        "lecture": 11,
        "topic": "Pravděpodobnostní turnaj",
        "pages": "28, 31–33",
        "question": "V NSGA-II mají dva přípustní soupeři stejný rank, ale různou crowding distance. Lepší je ten s větší vzdáleností. V binárním turnaji místo jistého vítězství lepšího jedince použijeme pravidlo: lepší vyhraje s pravděpodobností p, slabší s 1−p, kde 1/2 ≤ p ≤ 1. Které výroky platí pro tuto dvojici bez remízy?",
        "format": "multiple",
        "answers": [
            "Při p=1 je výsledek stejný jako v deterministickém turnaji.",
            "Při p=1/2 nemá lepší jedinec v této dvojici výhodu.",
            "Změna p z 0,9 na 0,6 posílí zvýhodnění lepšího jedince.",
            "Úpravou p se změní hodnoty účelových funkcí obou jedinců."
        ],
        "correct": [
            1,
            2
        ],
        "explanation": "Při p=1 vyhrává lepší vždy; při p=1/2 rozhoduje spravedlivá náhoda. Snížení p směrem k polovině zmenšuje tlak tohoto turnaje ve prospěch lepšího, nikoli hodnoty kritérií ani jejich uspořádání."
    },
    {
        "id": "p12-dp-smer",
        "lecture": 12,
        "topic": "Rekurzivní a dopředná formulace DP",
        "pages": "38–41",
        "question": "Výsledek Z závisí na podinstancích A a B. Obě závisejí jen na stejné triviální T. Tabulka dopředné formulace navíc obsahuje stav C ve stejné etapě jako A, B; C také závisí na T, ale Z jej nepoužívá. Které různé stavy vyřeší (i) rekurze od Z s prázdnou pamětí a memoizací, (ii) postup, který v každé etapě spočítá všechny její stavy?",
        "format": "open",
        "explanation": "(i) T, A, B, Z; závislosti lze projít také v pořadí T, B, A, Z. Výsledek T se vypočte jednou a při druhém požadavku se načte. (ii) T; poté A, B i C; nakonec Z. Dopředná tabulace v tomto případě spočítá tři mezistavy, ačkoli Z potřebuje jen dva."
    },
    {
        "id": "p12-batoh-rekurence",
        "lecture": 12,
        "topic": "Batoh 0/1: kompozice",
        "pages": "6–7, 36, 40–41",
        "question": "V(i,b) je maximální cena podmnožiny prvních i předmětů při celočíselné kapacitě b ≥ 0. Každý předmět lze vzít nejvýše jednou, má kladnou celočíselnou hmotnost wᵢ a cenu cᵢ. Napište počáteční podmínku a předpis pro další řádek, včetně případu wᵢ > b.",
        "format": "open",
        "explanation": "V(0,b)=0. Je-li wᵢ>b, platí V(i,b)=V(i−1,b). Jinak V(i,b)=max{V(i−1,b), cᵢ+V(i−1,b−wᵢ)}. Obě větve čtou předchozí řádek: nově posuzovaný předmět se nesmí vzít znovu."
    },
    {
        "id": "p12-batoh-pamet",
        "lecture": 12,
        "topic": "Etapy DP a paměť",
        "pages": "38–42",
        "question": "Dopředná tabulace batohu 0/1 počítá pouze optimální hodnotu, nikoli výpis předmětů. Vstup má n≥1 předmětů a kapacitu M≥1. Vyplní všech n řádků po M+1 buňkách, jedna buňka má konstantní cenu včetně přístupu. Co platí?",
        "format": "multiple",
        "answers": [
            "Čas je Θ(n(M+1)).",
            "Pro hodnoty tabulky stačí dvě pole po M+1 položkách.",
            "Dvě pole samotná vždy obsahují celou tabulku všech minulých etap pro zpětný výpis předmětů.",
            "Protože je čas lineární v M, je tím zaručen polynomiální čas i v bitové délce binárně zadaného M."
        ],
        "correct": [
            1,
            2
        ],
        "explanation": "Na každou z n(M+1) buněk připadá konstantní práce. Stačí předchozí a právě vytvářený řádek; starší řádky se ztratí. Výpočet samotné hodnoty tak neuchovává úplný podklad pro obvyklé zpětné čtení celé tabulky. Binární zápis M má jen Θ(log(M+1)) bitů."
    },
    {
        "id": "p12-cena-pristupu",
        "lecture": 12,
        "topic": "Složitost DP: přístup a kompozice",
        "pages": "38, 42–43",
        "question": "DP skutečně vypočte přesně n² různých stavů, každý právě jednou (n≥2). Vyhodnocení každého stavu má právě dva dotazy na uložený výsledek po Θ(log n) operacích, zápis stojí Θ(log n) a samotná kompozice Θ(1). Inicializace a ostatní práce jsou dohromady O(n²). Určete těsný řád času. Jak se změní při nahrazení všech přístupů konstantním přímým indexováním?",
        "format": "open",
        "explanation": "Se stromovým či jiným přístupem uvedené ceny stojí jeden stav Θ(log n), celkem Θ(n² log n). S přímým indexováním je to Θ(1) na stav, tedy Θ(n²). Počet stavů je stejný; mění se cena přístupu, ne počet řešených podinstancí."
    },
    {
        "id": "p12-set-cover-nutny",
        "lecture": 12,
        "topic": "Pokrytí množiny: nutný sloupec",
        "pages": "20–25",
        "question": "Pokryjte {1,2,3,4,5} co nejmenším počtem nabízených množin A={1,2}, B={2,3}, C={3,4}, D={4,5}. Jde o nevážené pokrytí. Najděte všechna minimální pokrytí a zdůvodněte, že žádné menší neexistuje.",
        "format": "open",
        "explanation": "Prvek 1 vynutí A a prvek 5 vynutí D. Po výběru A a D zbude 3, který pokryje B nebo C. Právě dvě optimální řešení jsou {A,B,D} a {A,C,D}. Každé musí obsahovat A i D a tato dvojice sama nestačí, takže méně než tři množiny nestačí."
    },
    {
        "id": "p12-nezavisla-jadra",
        "lecture": 12,
        "topic": "Pokrytí množiny: nezávislé podinstance",
        "pages": "20, 26–27",
        "question": "Nevážená instance pokrytí se rozpadne na dva neprázdné bloky prvků. Každá nabízená množina zasahuje jen jeden blok. Minimum prvního bloku jsou 2 množiny a druhého 3. Určete společné minimum. Jak složíte všechna optimální řešení, máte-li všechna optima obou bloků?",
        "format": "open",
        "explanation": "Minimum je 5. Každé pokrytí musí v blocích použít nejméně 2 a 3 množiny, neboť se bloky navzájem nepokrývají. Sjednocením jednoho lokálního optima z každého bloku této meze dosáhneme. Vezmeme všechny kombinace dvojic lokálních optim: v globálním optimu nemůže být v žádném bloku řešení horší než lokální optimum."
    },
    {
        "id": "p12-unit-propagace",
        "lecture": 12,
        "topic": "DPLL: jednotková propagace",
        "pages": "29–31, 34–35",
        "question": "DPLL zpracovává (¬a) ∧ (a ∨ b) ∧ (¬b ∨ c) ∧ (¬c ∨ a). Proveďte pouze vynucená přiřazení a rozhodněte splnitelnost. Je třeba větvit?",
        "format": "open",
        "explanation": "Z (¬a) je a=0. Druhá klauzule pak vynutí b=1, třetí c=1. Poslední klauzule (¬c ∨ a) je při a=0 a c=1 nepravdivá. Ekvivalentně může z poslední klauzule dřív vyplynout c=0 a spor vznikne jinde. Formule je nesplnitelná bez větvení."
    },
    {
        "id": "p12-cisty-literal",
        "lecture": 12,
        "topic": "DPLL: čistý literál",
        "pages": "29, 33–34",
        "question": "Ve formuli (x ∨ y) ∧ (¬y ∨ z) se x vyskytuje pouze kladně. Zjednodušte ji volbou x=1. Zachová krok splnitelnost? Zachová při rozšíření pouze s x=1 také všechny modely původní formule? Uveďte svědka.",
        "format": "open",
        "explanation": "Zbude (¬y ∨ z). Splnitelnost se zachová: model zbytku rozšíříme x=1; model původní formule musí splnit zbylou klauzuli. Všechny původní modely tak ale nezískáme: například (x,y,z)=(0,1,1) je také model původní formule. Čistý literál se tím liší od nuceného přiřazení z jednotkové klauzule."
    },
    {
        "id": "p12-dpll-vetve",
        "lecture": 12,
        "topic": "DPLL: rozklad na dvě větve",
        "pages": "28–32, 36",
        "question": "Rozdělte formuli (u ∨ v) ∧ (¬u ∨ w) ∧ (¬v ∨ ¬w) podle hodnoty u. Zapište obě zjednodušené podformule před další propagací a pravidlo, jímž se složí jejich rozhodovací výsledky.",
        "format": "open",
        "explanation": "Pro u=1 první klauzule zmizí a z druhé zbude w: dostaneme (w) ∧ (¬v ∨ ¬w). Pro u=0 druhá zmizí a z první zbude v: (v) ∧ (¬v ∨ ¬w). Původní formule je splnitelná právě tehdy, když je splnitelná alespoň jedna větev (logické NEBO). Zde to platí pro obě větve: například (u,v,w)=(1,0,1) a (0,1,0)."
    },
    {
        "id": "p12-kompozice-selhani",
        "lecture": 12,
        "topic": "Selhání kompozice",
        "pages": "8–10, 16–19",
        "question": "Umísťujeme moduly do dvou vyhrazených oblastí. Heuristika zvolí jediné pevné rozdělení modulů do oblastí a řeší části odděleně. Složit je umí jen tehdy, když obě části mají přípustné umístění. Nevíme, zda toto rozdělení zachovává všechna řešení původní úlohy. Jedna část je prokazatelně neřešitelná. Co z toho plyne?",
        "format": "multiple",
        "answers": [
            "Při tomto rozdělení se kompozice nezdaří.",
            "Neexistuje žádné řešení původní instance.",
            "Jiné rozdělení modulů do oblastí může připustit řešení.",
            "Stačí dodat řešení druhé části a i bez první vznikne úplné umístění."
        ],
        "correct": [
            1,
            3
        ],
        "explanation": "Zvolené rozdělení nedovoluje dokončit jednu část a kompozice přitom vyžaduje obě. To vylučuje dané rozdělení, ne všechna možná umístění. Nejde o větvení typu NEBO, kde by stačila jedna úspěšná větev."
    },
    {
        "id": "p12-rozklad-strom",
        "lecture": 12,
        "topic": "Strom rekurze a opakování práce",
        "pages": "11–15, 38",
        "question": "Plná rekurze bez memoizace vyřeší pro velikost n>1 dvě volání velikosti n−1. I shodná volání provede pokaždé znovu. Velikost 1 je list. Kolik volání celkem se provede pro n=5 a jaký je těsný řád času pro obecné n, je-li vlastní práce každého uzlu včetně listů Θ(1)?",
        "format": "open",
        "explanation": "Pro n=5 mají úrovně 1+2+4+8+16=31 volání. Obecně je 2ⁿ⁻¹ listů a 2ⁿ−1 všech volání, takže čas je Θ(2ⁿ). Opakování shodných volání se v tomto zadání neodstraňuje; závěr neplatí automaticky pro případnou memoizovanou verzi."
    },
    {
        "id": "p12-hranice-rekurze",
        "lecture": 12,
        "topic": "DPLL: triviální případy",
        "pages": "28–31",
        "question": "Po zjednodušování formule v CNF mohou nastat dvě různé situace. Které výroky platí pro rozhodovací DPLL?",
        "format": "multiple",
        "answers": [
            "Pokud nezůstala žádná klauzule, větev je splnitelná.",
            "Pokud zůstala prázdná klauzule, větev je nesplnitelná.",
            "Prázdná množina klauzulí může vzniknout tím, že přiřazení splnilo všechny zbývající klauzule.",
            "Objev prázdné klauzule v jedné větvi sám ještě nevylučuje model v alternativní větvi."
        ],
        "correct": [
            1,
            2,
            3,
            4
        ],
        "explanation": "Konjunkce bez klauzulí neklade žádnou další podmínku; může zbýt po odstranění již splněných klauzulí. Prázdná klauzule je naproti tomu disjunkce bez pravdivého literálu. Jediná taková klauzule činí tuto větev nesplnitelnou, ale na druhou větev se tento závěr nepřenáší."
    }
];
    var ids = new Set();
    var cards = entries.map(function (entry) {
        if (ids.has(entry.id) || !global.kopExamSets.titles[entry.lecture]) throw new Error("Neplatná AI otázka " + entry.id);
        ids.add(entry.id);
        var file = "KOP" + String(entry.lecture).padStart(2, "0") + ".pdf";
        var provenance = "**AI podle přednášek 2026 · P" + entry.lecture + ":** " +
            entry.topic + ". [" + file + "](https://courses.fit.cvut.cz/ANI-KOP/lectures/files/" + file + "), PDF s. " + entry.pages +
            ". Nově vytvořená studijní otázka, nikoli historické ani oficiální zadání.";
        var q = {id: "exam-ai-" + entry.id, question: entry.question, examLecture: entry.lecture,
            examSource: "ai-" + entry.id, examOrigin: "ai", sourceKind: "ai"};
        if (entry.format === "multiple") {
            q.answers = {};
            q.correct = {};
            entry.answers.forEach(function (value, n) {
                q.answers[n+1] = value;
                q.correct[n+1] = entry.correct.indexOf(n+1) >= 0 ? 1 : 0;
            });
            q.instruction = "Označte všechny platné výroky; správný může být i žádný.";
            q.note = entry.explanation + "\n\n" + provenance;
        } else {
            q.answer = entry.explanation;
            q.note = provenance;
        }
        return q;
    });
    global.kopExamAI = {
        entries: entries,
        getQuestions: function (id) {
            if (id === "exam-ai-all-2026") return cards.slice();
            if (/^exam-ai-lecture-(7|8|9|10|11|12)$/.test(id || "")) {
                return cards.filter(function (q) { return q.examLecture === Number(id.slice(16)); });
            }
            return [];
        }
    };
})(window);
