---
title: Eksplorator przepływów pracy
description: Użyj Eksploratora przepływów pracy PlaidCloud, aby wyświetlać szczegóły przepływu pracy, konfiguracje kroków, historię wykonania i informacje o zależnościach.
sidebar:
  order: 1.1
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/guides/workflows/workflow-explorer.md
---

Aby wyświetlić szczegóły przepływu pracy, znajdź go w projekcie, a następnie kliknij go dwukrotnie, aby otworzyć przepływ pracy w eksploratorze.

![Eksplorator przepływów pracy](/images/workflow_explorer.png)

Stąd możesz zarządzać krokami przepływu pracy, w tym tworzyć lub modyfikować istniejące kroki przepływu pracy, zmieniać ich kolejność, wykonywać kroki i tak dalej.

## Tworzenie kroku

Kliknij **Utwórz krok** i wybierz typ kroku. Menu porządkuje typy kroków w tych samych folderach co [paleta kroków](/pl/guides/workflows/advanced-workflows/#paleta-kroków) na kanwie zaawansowanego przepływu pracy, a karta **Kroki** projektu oferuje to samo menu w **Nowy** → **Nowy krok**. Jeśli na liście zaznaczono jeden krok, nowy krok Table Extract, Table Inner Join, Table Outer Join, Table Anti Join, Table Cross Join lub Table Lookup zaczyna od tabeli, którą ten krok zapisuje: staje się ona źródłem nowego kroku (lewa tabela, dla złączenia lub wyszukiwania), a kolumny są wypełniane tak, jak wypełniłoby je **Sprawdź źródło**. Informuje o tym uwaga na dole formularza. Zmień źródło, jeśli nowy krok ma odczytywać coś innego. Nic nie jest zapisywane, dopóki nie zapiszesz kroku.

## Zmienianie rozmiaru sekcji kroku

Na karcie **Ogólne** formularza kroku, na karcie **Filtry**, gdzie filtr źródła znajduje się nad filtrem wyniku, w **Filtry sterujące** w Allocation Split, na karcie **Dane wyjściowe** kroków Table Inner Join, Table Outer Join, Table Anti Join i Table Lookup, na karcie **Ustawienia** kroku Table Create with Data oraz na karcie **Źródło** kroków takich jak Wyodrębnij SQL, TM1: zapytanie do kostki i User Defined Transform ustawienia znajdują się nad jedną główną tabelą lub edytorem, a między nimi jest pasek. Przeciągnij pasek, aby dać więcej miejsca tabeli lub edytorowi albo ustawieniom. Kliknij pasek dwukrotnie, aby wrócić do ustawienia domyślnego.

Twój rozmiar jest zapamiętywany w tej przeglądarce. Główna tabela lub edytor zachowuje co najmniej sześć wierszy na ekranie. Gdy okno jest za niskie, ustawienia nad paskiem najpierw przewijają się w mniejszym obszarze, a karta przewija się dopiero wtedy, gdy nie zostaje wtedy miejsca na sześć wierszy. Mapa pól złączenia jest tak wysoka jak jej wiersze, od 2 do 6, a powyżej tego się przewija.
