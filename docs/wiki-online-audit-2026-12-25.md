# Ověření online archivu FIT Wiki (25. 12. 2026)

Po přihlášení byl rozbalen kompletní index [ANI-KOP / NI-KOP / MI-PAA](https://fit-wiki.cz/škola/předměty/mi-paa). Zkontrolováno **58 datovaných stránek zkoušek FIT**, **31 datovaných zápočtových testů**, **12 odkazů na semestrální přípravu**, **12 odkazů na zkouškové sbírky FIT**, **6 položek archivu FEL** a **1 stránka zkušeností** (120 odkazových položek, nikoli 120 nezávislých testů). V tom jsou záměrně evidované shody, zrcadla a duplicitní odkazy. Dvě historická webová zrcadla nešla načíst (ERR_HTTP2_PROTOCOL_ERROR); jejich odkazované zdrojové ZIPy však dostupné byly. Pokud na některé stránce student neuvedl zadání, chybějící znění není domýšleno.

[Kompletní inventář všech online položek a rozhodnutí](wiki-online-source-audit-2026-12-25.csv) odkazuje na [audit dodaných 86 souborů](wiki-exam-source-audit-2026-12-25.csv) a jeho [401 rozhodnutí po úlohách](wiki-exam-task-audit-2026-12-25.csv), takže totéž zadání není započítáno podruhé. Zvlášť byly zkontrolovány 22 dříve nedodané snímky, dva původní čtyřstránkové zkouškové PDF a dva historické zdrojové ZIPy (43 a 59 kmenů); ZIP kód nebyl spouštěn. Staženy též tři Google Docs PDF: export 36str. kompilace 2022 je byte-identický s S029; 33str. praktická sbírka nepřidává nový ověřený P12 kmen nad primární foto; starý 1str. dokument PAA jen odkazuje na novou sbírku. Publikovaný vysvětlující dokument 2022 má 145 bloků `$hint`; jde o překrývající se výklady, nikoli nezávislé zkoušky. Markdown označený 2026 je historická kompilace, ne oficiální zkouška podle nové akreditace. Hostovaný klikací tool je evidován jako zobrazení stejné sbírky, nikoli další nezávislé svědectví.

## Rozhodnutí

Zkouška podle aktuálních pravidel ANI-KOP 2026: P7–P12, KOP09/KOP10 bez konkrétních příkladů, 50 minut, nejvýše 40 bodů, minimum 20. Kontrola všech starších zápočtů má jediný skutečně nový jednoznačný P7 kmen; nepřesouvá se žádný původní aktivní zápočtový záznam. Čtyři původní zdroje a 272 aktivních zápočtových karet i všech 424 historických/AI záznamů a jejich 32 sad zůstávají beze změny. Výběr nevytváří žádnou AI otázku.

Z online archivu doplněno **17** historických úloh: 1 uzavřená, 16 samokontrol. Z toho 1 historický zápočet, 3 původní otázky FEL, zbytek FIT. Samostatná nová otázka P11 není v prověřeném archivu doložena. Po všech etapách je v režimu Zkouška 57 + 35 + 17 = **109** historických karet, bez překryvu.

| P | Nové online karty |
|---|---:|
| P7 | 1 |
| P8 | 0 |
| P9 | 5 |
| P10 | 4 |
| P11 | 0 |
| P12 | 7 |

## Zařazené otázky a původ

| ID | P | PDF strany | Zdroj | Forma |
|---|---:|---|---|---|
| online-midterm-randomized-comparison | 7 | 2–5, 7–8 | MI-PAA, zápočet 30.11.2016, varianta F, otázka 12; druhý list paa-2016-11-30-f-2.jpg · [zdroj](https://fit-wiki.cz/škola/předměty/mi-paa/paa_test_2016-verze-f) | samokontrola |
| online-invalid-offspring | 9 | 9–11 | FEL MI-PAA 11.1.2011 A1 a souhrn FEL č. 1; FIT MI-PAA 22.1.2013 A1; 22.1.2014 A1 a obdobný dotaz B1 pro SA · [zdroj](https://fit-wiki.cz/škola/předměty/mi-paa/paa_znama_zadani_u_zkousky_fel1011), [zdroj](https://fit-wiki.cz/škola/předměty/mi-paa/paa_znama_zadani_u_zkousky_fel_reseni), [zdroj](https://fit-wiki.cz/škola/předměty/mi-paa/paa_zkouska_2013-01-22), [zdroj](https://fit-wiki.cz/škola/předměty/mi-paa/paa_zkouska_2014-01-22) | samokontrola |
| online-sa-best-so-far | 9 | 22–23, 27–28, 35, 43–44 | FEL MI-PAA 3.2.2009 B1; souhrn FEL č. 34, rekonstrukce z textového záznamu · [zdroj](https://fit-wiki.cz/škola/předměty/mi-paa/paa_znama_zadani_u_zkousky_fel0809), [zdroj](https://fit-wiki.cz/škola/předměty/mi-paa/paa_znama_zadani_u_zkousky_fel_reseni) | samokontrola |
| online-ga-elitism-best-so-far | 10 | 41–46, 56–57, 59, 64 | FEL MI-PAA 11.1.2011 B2, rekonstrukce z textového záznamu · [zdroj](https://fit-wiki.cz/škola/předměty/mi-paa/paa_znama_zadani_u_zkousky_fel1011) | samokontrola |
| online-sa-initial-temperature-methods | 9 | 37–42 | FIT MI-PAA 6.1.2014 A1 (index 2014, URL 2013); 18.1.2013 A1; 22.1.2014 D1 · [zdroj](https://fit-wiki.cz/škola/předměty/mi-paa/paa_zkouska_2013-01-06), [zdroj](https://fit-wiki.cz/škola/předměty/mi-paa/paa_zkouska_2013-01-18), [zdroj](https://fit-wiki.cz/škola/předměty/mi-paa/paa_zkouska_2014-01-22) | samokontrola |
| online-sa-dynamic-cooling | 9 | 27, 31–35 | FIT MI-PAA 6.1.2014 B1; 4.1.2013 A1; 15.1.2013 A1; 23.1.2012 B1 (tematicky obdobné) · [zdroj](https://fit-wiki.cz/škola/předměty/mi-paa/paa_zkouska_2013-01-06), [zdroj](https://fit-wiki.cz/škola/předměty/mi-paa/paa_zkouska_2013-01-04), [zdroj](https://fit-wiki.cz/škola/předměty/mi-paa/paa_zkouska_2013-01-15), [zdroj](https://fit-wiki.cz/škola/předměty/mi-paa/paa_zkouska_2012-01-23) | samokontrola |
| online-sa-diversification | 9 | 5–6, 22–23 | FIT MI-PAA 22.1.2014 varianta C, otázka 2 (img_1164.jpg) · [zdroj](https://fit-wiki.cz/škola/předměty/mi-paa/paa_zkouska_2014-01-22) | samokontrola |
| online-tournament-fine-pressure | 10 | 43, 54–55 | FIT MI-PAA 4.1.2013 B1, otevřená otázka · [zdroj](https://fit-wiki.cz/škola/předměty/mi-paa/paa_zkouska_2013-01-04) | samokontrola |
| online-ga-tournament-convergence-measurement | 10 | 8:18–27; 10:43,46,54,59 | FIT MI-PAA 18.1.2013 B1, studentský záznam · [zdroj](https://fit-wiki.cz/škola/předměty/mi-paa/paa_zkouska_2013-01-18) | samokontrola |
| online-evolution-types-compare | 10 | 61–63 | FIT MI-PAA 22.1.2014 C1, img_1164.jpg · [zdroj](https://fit-wiki.cz/škola/předměty/mi-paa/paa_zkouska_2014-01-22) | samokontrola |
| online-dp-memory-key-value | 12 | 38–43 | FIT MI-PAA 18.1.2013 A2 · [zdroj](https://fit-wiki.cz/škola/předměty/mi-paa/paa_zkouska_2013-01-18) | samokontrola |
| online-dp-necessary-conditions | 12 | 16–19, 38–39,43 | FIT MI-PAA 23.1.2012 B4, záznam s výběrem; tester z února 2017, otázka 58 · [zdroj](https://fit-wiki.cz/škola/předměty/mi-paa/paa_zkouska_2012-01-23), [zdroj](https://fit-wiki.cz/_media/škola/předměty/paa-tester-zkouska.zip) | uzavřená |
| online-dp-vertices-prefix-omega | 12 | 38–42 | FIT MI-PAA 25.1.2016 A2, originál paa.jpg; tester 2017, otázka 16; S029 s.9 varianta · [zdroj](https://fit-wiki.cz/škola/předměty/mi-paa/paa_zkouska_2016-01-25), [zdroj](https://fit-wiki.cz/_media/škola/předměty/paa-tester-zkouska.zip) | samokontrola |
| online-dp-unbounded-p-range | 12 | 2–5, 38–42 | FIT MI-PAA 14.1.2014 C2 (foto 15.30.59); tester z února 2017, otázka 19 · [zdroj](https://fit-wiki.cz/škola/předměty/mi-paa/paa_zkouska_2014-01-14), [zdroj](https://fit-wiki.cz/_media/škola/předměty/paa-tester-zkouska.zip) | samokontrola |
| online-dp-ln-keys | 12 | 17–19, 38–42 | FIT MI-PAA 14.1.2014 D2 (foto 15.31.19); tester z února 2017, otázka 20 · [zdroj](https://fit-wiki.cz/škola/předměty/mi-paa/paa_zkouska_2014-01-14), [zdroj](https://fit-wiki.cz/_media/škola/předměty/paa-tester-zkouska.zip) | samokontrola |
| online-dp-unbounded-p-constant | 12 | 38–42 | FIT NI-KOP 6.1.2022, zkkop.pdf, fyzická s. 1, otázka 3; S029 s.6 neúplný přepis · [zdroj](https://fit-wiki.cz/škola/předměty/mi-paa/paa_zkouska_2021-01-06) | samokontrola |
| online-regex-global-decomposition | 12 | 3–5, 16–19 | FIT MI-PAA 14.1.2014 D6, originál 15.31.19.jpg; praktická sbírka má obdobný problém pro jiný algoritmus · [zdroj](https://fit-wiki.cz/škola/předměty/mi-paa/paa_zkouska_2014-01-14) | samokontrola |

U starých matematických formulací odlišujeme horní/dolní asymptotické meze a zápis velikosti instance; sporné otázky jsou samokontrola s odůvodněním, nikoli historický klíč. D6 minimálního regulárního výrazu je doložené původní zadání globální metody; bez ověřeného řešení jsou uvedena pouze kritéria podle přednášky. Nejde o potvrzení starého znění jako oficiální zkoušky 2026. Atribuce historických adaptací FIT Wiki: [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.cs), s uvedením původu a redakčních změn; originální fotky, osobní údaje, výsledky a privátní odkazy Moodle se nezveřejňují.
