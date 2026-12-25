# ANI-KOP 2026 – audit staršího testeru pro písemnou zkoušku (fáze 1)

## Rozsah a závazné podklady

- [Oficiální Hodnocení](https://courses.fit.cvut.cz/ANI-KOP/classification.html), snímek 25. 12. 2026, revize stránky f5c3d7f3 (13. 12. 2026).
- Aktuální export Courses `ani-kop-master.zip` (revize `f6443c783a21f51f934eb5886ec22c88e245c495`), zejména `classification.adoc`, `index.adoc`, `lectures/07randomized.adoc` až `12global.adoc` a PDF KOP00–12. Označení stránky v tomto auditu je fyzická **strana PDF**, ne číslo vytištěné na slidu.
- [Starší tester A. Sršně – revize a2dfc126](https://github.com/AlesSrsen/kop-tester/tree/a2dfc126144d08be555cfc8838a6e21ec21399aa), poslední změna 30. 1. 2026. 102 položek Assessment (A1–A102), 94 Exam (E1–E94); označení říká pozici v původním JS souboru, nikoli datum skutečného termínu. Všechny položky už fyzicky existují ve forku, některé s českým překladem či starší opravou. Starší zdroj není oficiální banka ANI-KOP 2026.

**Písemný test:** 50 minut, nejvýše 40 bodů, minimum 20. Rozsah: KOP07, KOP08, KOP09 a KOP10 bez příkladů, KOP11, KOP12. Uzavřené otázky mohou mít nula až všechny správné možnosti; chybné odpovědi ubírají body. Elektronické pomůcky nejsou potřeba ani povoleny. Před zkouškou musí být vypracována a ohodnocena domácí úloha; odevzdání se předpokládá čtyři dny předem. Dobrovolná ústní část může korigovat body písemky a domácí úlohy. Zápočet je zvlášť (P1–P6, nejvýše 30, minimum 15). Tester procvičuje otázky, **nesimuluje oficiální bodování ani nezaručuje složení zkoušky**.

`Bez příkladů` vykládáme konzervativně jako vynechání konkrétních obrázkových úloh vyžadujících návrh algoritmu pro zadaný problém a reprodukci specifických příkladů KOP09/10 (např. konkrétní průběhy SA). Obecná pravidla, parametry a interpretace heuristik i návrh experimentu z KOP08 zůstávají relevantní, byť formulací připomínají situaci z praxe. P7/P8/P11/P12 nemají takové omezení v oficiálním rozsahu.

## Přehled výběru

| Přednáška 2026 | PDF stran | Otázek | Ověřená témata a mezery |
|---|---:|---:|---|
| KOP07 – Randomized algorithms | 41 | 4 | Typy Monte Carlo/Las Vegas a pravděpodobnost (s. 2–10), chybí podrobnější úplnost, SLS, GWSAT, robustnost/tie-breaking, derandomizace a vnější randomizace (s. 7–8, 11–41). |
| KOP08 – Algorithm evaluation and deployment | 61 | 16 | Relativní kvalita/chyba, vstupní a výstupní metriky, generované/praktické instance, opakování, variance a návrh ladění; chybí samostatné otázky k ECDF/dominanci, IMRaD a některé části white/black-box a grid search (s. 21–27, 28–40, 47–61). |
| KOP09 – Advanced local heuristics / SA | 49 | 11 | Lokální optima, k-okolí, dosažitelnost, relaxace, akceptace a řízení teploty, ukončení (s. 4–11, 22–44). Konkrétní průběhy a příklady vynechány; dílčí teoretické parametry ještě nejsou plně pokryté. |
| KOP10 – Simulated evolution | 65 | 24 | GA selekce, diverzita/mutace, řízení tlaku, mechanismy, typy evolučních algoritmů (s. 18–65). Chybí širší samostatné otázky k cyklu GA, křížení a reprezentaci; příklady vynechány. KOP10 neobsahuje podrobnosti fmGA, teorie stavebních bloků ani Bayesovské optimalizace. |
| KOP11 – Multiobjective optimization | 35 | 0 | **Nepokryto tímto zdrojem.** Pareto dominance/fronta, preference, a priori/a posteriori, archiv, SPEA2, NSGA-II, crowding distance a řízení tlaku jsou aktuální (s. 2–35). |
| KOP12 – Global methods | 44 | 2 | Pseudopolynomiální složitost DP (s. 38–42); v tomto původním testeru chybí otázky k dekompozici/kompozici, DPLL a podmínkám a formulaci DP (s. 2–44). Doplňky dříve přidané z jiných sbírek nejsou součástí tohoto výběru. |
| **Celkem** | **295** | **57** | **8 otevřených, 49 uzavřených; 11 A + 46 E.** |

Nejde o úplné pokrytí všech přednášek; nuly a mezery ukazují, co doplnit z dalších podkladů. V této fázi nebyly přidány žádné FIT Wiki otázky ani AI-generated otázky.

### Výsledek verifikace všech 196 položek

| Rozhodnutí | Počet |
|---|---:|
| Vybráno, klíč zachován (s výkladovými poznámkami) | 50 |
| Vybráno, opraven/precizován klíč | 7 |
| Aktivní zápočet / mimo rozsah zkoušky P1–P6 | 87 |
| Mimo aktuální osnovu | 26 |
| Obsahově duplicitní varianta | 11 |
| Vyloučený příklad | 6 |
| Nejasný/nespolehlivý historický klíč | 8 |
| Obsahový duplikát s aktivním zápočtem (E77/A72) | 1 |
| **Celkem** | **196** |

[Strojově čitelný audit každé otázky včetně důvodu, původní pozice a konkrétních stránek PDF](exam-scope-audit-2026-12-25.csv). U vyřazených položek jsou uvedeny důvody; žádná z původních 196 ani ostatních položek nebyla smazána.

### Korekce v samostatném zkouškovém pohledu

Historická zadání a varianty odpovědí jsou převzaté beze změny ze současného forku, nikoli vygenerované. Sedm odpovědí bylo věcně opraveno/precizováno podle přednášek (A47, A50, A54, A56, A66, A67 a E64). Hlavní opravy: relativní chyba používá absolutní rozdíl a maximum ve jmenovateli, pravděpodobnost SAT formule vyžaduje zohlednění závislosti klauzulí, pseudopolynomiální čas není obecně polynomiální v bitové délce vstupu, samotná korelace neprokazuje nezávislost. Připojeny jsou stručné poznámky k interpretaci a odkaz na konkrétní stránku. Historické AI poznámky byly v tomto režimu vynechány; nemění to původ zadání ani to, že klíč není oficiální.

## Technická integrita

- 424 původních záznamů, 32 historických sad, původní klíče, obrázky a datové soubory včetně archivu zůstaly zachovány. Zkouškový režim pouze odkazuje na 57 přesně vybraných záznamů, pro které sestavuje ověřený pohled; nekopíruje zadání do dalšího zdrojového souboru.
- Žádný z 57 původních záznamů ani identické zadání s volbami není v aktivní přípravě Zápočet (272 záznamů). V legacy archivu lze nadále otevřít původní historické sady — nejsou součástí běžného zápočtového výběru. Například starý odkaz `?set=exam` zůstává archivní P7–P12, nikoli nový režim.
- Zkouška má samostatný zdroj `Starší otázky z testeru`, společný výběr `Všechny vybrané otázky · P7–P12` a přednášky P7–P12 (prázdná P11 je označena 0). Nové adresy používají `?mode=zkouska&set=exam-all-2026` nebo `exam-lecture-7` až `exam-lecture-12`; chybná stará sada ve zkouškovém režimu nikdy neotevře zápočtový bank.
- Regresní test: `node tests/study-modes.test.cjs` ověřuje původní fingerprint všech 32 sad/424 záznamů, nový výběr a oddělení od aktivního Zápočtu, přesně převzaté zadání a volby, shodu auditovaného inventáře a adresy.
