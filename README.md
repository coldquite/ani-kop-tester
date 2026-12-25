# ANI-KOP Tester

Webová aplikace pro procvičování otázek z předmětu ANI-KOP.

**Aktuální repozitář:** [coldquite/ani-kop-tester](https://github.com/coldquite/ani-kop-tester)

## Použití

V [testeru](https://coldquite.github.io/ani-kop-tester/) zvolte **Zápočet**, původ otázek a sadu či téma. Číslo v závorce je počet otázek. Běžná příprava odděluje čtyři zdroje: 98 starších testových otázek k P1–P6, 34 rekonstrukcí ze studentských zpráv 2026, 125 AI otázek podle přednášek 2026 a 15 doplňkových otázek ze staršího přípravného PDF. **Přehled otázek** otevře tutéž sadu s vyhledáváním. [Zkouška](https://coldquite.github.io/ani-kop-tester/?mode=zkouska&v=anki-2026-1) nabízí **149 otázek**: 67 historických a 82 AI otázek podle aktuálních přednášek. Výchozí volba je „Všechny otázky“, původ lze filtrovat také odděleně a vždy vybrat přednášku P7–P12. Původ je zřetelně uveden i u každé otázky. Z původních 109 historických bylo při [redakční revizi](docs/exam-editorial-audit-2026-12-25.md) vyřazeno 42 sporných nebo nadbytečných položek, 19 bylo upřesněno. Původní zdroje zůstávají v repozitáři. [Pokrytí a revize AI otázek](docs/exam-ai-coverage-2026-12-25.md). Písemná zkouška ANI-KOP 2026: P7–P12, P9/P10 bez příkladů. Nejde o potvrzená zadání roku 2026; P11 nemá doložené historické otázky; pokrývají jej pouze zřetelně označené AI otázky. [Audit testeru](docs/exam-scope-audit-2026-12-25.md) · [Audit dodaných materiálů FIT Wiki, klasifikace a atribuce](docs/wiki-exam-audit-2026-12-25.md) · [Kompletní online audit historických zápočtů, zkoušek a sbírek](docs/wiki-online-audit-2026-12-25.md).

**Režimy učení:** „Náhodně“ je dosavadní tester (chybné odpovědi se vrací do série); „Anki“ nabízí splatné a nové otázky podle intervalů 10 min / 30 min / 1, 3, 7, 14, 30, 60 dní po vlastním hodnocení Znovu/Těžké/Dobré/Snadné. Denní limit nových karet není nastaven. Jde o jednoduché intervalové opakování inspirované Anki, nikoli FSRS. Hodnocení se ukládá do localStorage odděleně pro zápočet a zkoušku a sdílí se mezi výběry stejných otázek. Náhodný režim uložený postup nemění. Pokrok je místní pro prohlížeč, nikoli synchronizovaný mezi zařízeními.


### Sady otázek

- **Průběžný test (P1–P6):** témata první poloviny předmětu (kombinatorické problémy, třídy složitosti, NP-úplnost, stavový prostor, SAT/SMT a ILP/CSP).
- **Jednotlivé přednášky:** samostatné sady P1 až P6.

Odkaz **Archiv a další témata** otevírá samostatný výběr mimo běžnou zápočtovou přípravu. Zůstávají v něm všechny původní sady:

- **Druhá část semestru (P7–P12):** randomizované algoritmy, experimenty, simulované ochlazování, simulovaná evoluce, vícekriteriální a globální metody.
- **Aktuální témata:** sjednocení obou částí bez archivních otázek.
- **Starší témata (archiv):** otázky ke starší osnově, např. aproximační schémata, obvodová složitost a bayesovská optimalizace.
- **Celá historická banka včetně archivu:** všech 250 původních otázek; nezahrnuje studentské rekonstrukce, doplňkové PDF ani AI trénink.
- **Jednotlivé přednášky:** samostatné sady P7 až P12; přednášky bez dostupných otázek jsou v nabídce označeny a nelze je vybrat.

**Audit prvního testu (9. 11. 2026):** sada P1–P6 byla zkontrolována vůči přednáškám ANI-KOP00–05. Z 109 na 98 otázek; otázky o simulovaném ochlazování a experimentálním hodnocení heuristik již do prvního testu nepatří. Problematické historické formulace zůstaly v archivu, neodstranily se ze zdrojů. [Podrobná tabulka změn](docs/midterm-scope-audit-2026-11-09.md).

Zdroje otázek pocházejí ze starších verzí předmětu. Přiřazení k přednáškám je **orientační tematická klasifikace**, nikoli potvrzený rozsah nebo zadání testu 2026. Staré odkazy bez `mode` patří do **Zápočtu**: `?set=assessment` otevírá první část, `?set=exam` druhou část P7–P12 v odděleném archivu (nikoli nový režim Zkouška).

Aplikace je statická a lze ji nasadit pomocí GitHub Pages.

## Struktura projektu

- `index.html` – procvičování otázek
- `overview.html` – přehled otázek
- `scripts/questions.js` – původní otázky ze sady Assessment
- `scripts/exam/exam-questions-converted.js` – původní otázky ze sady Exam
- `scripts/question-sets.js` – původní tematická klasifikace zápočtových sad
- `scripts/study-banks.js` – oddělené banky režimů, skupiny, společný výběr a adresy pro obě stránky
- `scripts/exam/exam-2026-selection.js` – auditovaný výběr původních otázek, odkazy na zdroje, korekce pouze pro Zkoušku; žádná kopie banky ani vygenerované otázky
- `scripts/exam/wiki-exam-2026.js` – samostatný doplněk z historických zkoušek FIT Wiki a dodané sbírky; původ a korekce podle aktuálních přednášek, u nejednoznačných úloh nehodnocená sebekontrola
- `scripts/study-picker.js` – přepínač režimů a výběr sady

## Rekonstrukce ze studentských zpráv z listopadu 2026

**Další samostatná sada ANI:** `?set=report-ani-extra` — **11 otázek (3 otevřené, 8 T/F)** z dalších čtyř screenshotů. Zahrnuje P/NP/co-NP a EXPTIME, prostor TSP, uzlové pokrytí v NPO, vyvrácení NPC, Big-M, CNF, Tseitinovu transformaci a rozpoznání nelineární účelové funkce. Souhrnná zpráva o třech T/F není započtena podruhé. Nejasné formulace mají vysvětlené předpoklady; zdroj neuvádí datum testu, proto jej nedoplňujeme. [Mapování čtyř screenshotů](docs/reported-ani-extra.md).

Dvě samostatné sady odpovídají dvěma zprávám z dodaného screenshotu:

- **12. 11. · Hülle · rekonstrukce**: `?set=report-2026-11-12-hulle` — 14 otázek (6 otevřených, 8 T/F).
- **Středa 11. 11. · rekonstrukce**: `?set=report-2026-11-11-wednesday` — 9 otázek (6 otevřených, 3 T/F).

Obě sady fungují v testeru i v přehledu. Obsahují původní zaznamenaný útržek, rekonstruované české zadání, vzorovou odpověď nebo T/F klíč a vysvětlení. Nejde o doslovné oficiální zadání ani oficiální klíč. Nejasné varianty mají výslovné upřesnění; otázky závislé na otevřených hypotézách nepředstírají známou odpověď. Datum středeční sady je odvozeno z kontextu zprávy z 12. 11. 2026.

Opakovaný dotaz na výstupní proměnné je záměrně v obou sadách. Neurčité „zbytek kombinace podmnožin, redukce či vlastností tříd“ není samostatné zadání a nebyly za něj domýšleny další položky. Nové sady se nepřimíchávají do historických ani AI-generated sad. Celkem jde o 23 položek / 22 témat, z toho 12 otevřených a 11 T/F.

Zdroj dat: `scripts/reported-questions-2026-11.js`. [Mapování zpráv a poznámky k rekonstrukci](docs/reported-questions-2026-11.md).

## Doplněné otázky ze staršího PDF

Soubor `NI-KOP uzavřené otázky.pdf` (36 stran; sbírka starých zápočtových a zkouškových otázek) byl tematicky porovnán s aktuálním bankem. Nové samostatné úlohy z **dynamického programování a globálních metod** patří do P12; otázky k **Tabu search**, které zdroj výslovně označuje jako vyřazené z předmětu, jsou ponechány **pouze v archivu**. Některé neúplné či nejasné varianty nebyly přidány; u přidaných položek je uvedeno číslo stránky a poznámka k případným odlišnostem od historického klíče.

[Podrobná kontrola PDF](docs/pdf-question-audit-2026-11-01.md).

## AI-generated otázky založené na přednáškách 2026

Vedle historických sad jsou dostupné **oddělené tréninkové sady** označené „AI-generated“. Tyto otázky **nejsou autentické otázky vyučujících**, pouze nové návrhy odvozené z oficiálních prezentací ANI-KOP 2026 a z porovnání s již existující bankou. Neovlivňují počty historických otázek ani sady Průběžný test / Druhá část semestru. Každá obsahuje správné odpovědi, zdůvodnění a odkazy na stránky přednášky.

- **AI-generated · P1**: `?set=ai-lecture-1` (16 otázek, ANI-KOP01.pdf).
- **AI-generated · P2**: `?set=ai-lecture-2` (18 otázek, ANI-KOP02.pdf).
- **AI-generated · P3**: `?set=ai-lecture-3` (18 otázek, ANI-KOP03.pdf).
- **AI-generated · P4**: `?set=ai-lecture-4` (22 otázek, ANI-KOP04.pdf; aplikace stavových prostorů, B&B a lokálních metod).
- **AI-generated · P5**: `?set=ai-lecture-5` (22 otázek, ANI-KOP05.pdf; interpretace SAT/SMT bez psaní kódu).
- **AI-generated · P6**: `?set=ai-lecture-6` (29 otázek, KOP06.pdf; čtení a interpretace ILP/CSP modelů).
- `?set=ai-all`: všechny AI-generated sady P1–P6 (samostatně oddělené od historických otázek).

[Audit pokrytí a návrh nových otázek – L1](docs/ai-generated/lecture-01.md).

[Audit pokrytí a návrh nových otázek – L2](docs/ai-generated/lecture-02.md).

[Audit pokrytí a návrh nových otázek – L3](docs/ai-generated/lecture-03.md).

[Audit pokrytí a návrh nových otázek – L5](docs/ai-generated/lecture-05.md).

[Audit pokrytí a návrh nových otázek – L6](docs/ai-generated/lecture-06.md).

[Audit pokrytí a nové otázky – L4](docs/ai-generated/lecture-04.md).

## Doplňkové otázky z dokumentu „Příprava na zápočtový test NI-KOP“

Z historické 27stránkové přípravy bylo doplněno **15 samostatných tréninkových otázek** po kontrole tematického překryvu se stávajícími sadami a AI-generated otázkami. Historický dokument není oficiální seznam testových otázek pro ANI-KOP 2026 a některé původní odpovědi jsou neúplné či chybné; přidané vzorové odpovědi jsou studijní vysvětlení, nikoli oficiální klíč.

Samostatné sady: `?set=pdf-p1` (modelování a NPO), `?set=pdf-p2` (třídy složitosti), `?set=pdf-p3` (redukce), `?set=pdf-p4` (stavový prostor) a `?set=pdf-all` (všech 15 otázek). **Nejsou automaticky přidány do původní sady průběžného testu ani do AI-generated sad.** Starší témata (simulované ochlazování, genetické algoritmy, obvodová složitost, aproximační schémata) zde nejsou nově přidávána.

Otázky obsahují číslo stránky historického dokumentu a upozornění na neověřenou autenticitu. Soubor: `scripts/pdf-prep-questions.js`.

### Obrázky v otázkách

Historické PNG soubory v `assets/exam` jsou verzované přes Git LFS a v GitHub Pages se při přímém čtení mohou načítat jako textový ukazatel místo obrázku. `scripts/image-paths.js` přepíše adresy těchto obrázků na `media.githubusercontent.com` a zachová odkazy na původní GitHub soubory jako fallback při chybě načtení. Funguje v testu i v přehledu; nemění původní otázky ani soubory PNG.
