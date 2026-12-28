---
title: What a Template Receives
description: Dane, które krok Report Single lub Reports Batch przekazuje szablonowi Typst — źródła, zmienne, stałe i wiersz partii — oraz sposób, w jaki pokazuje je selektor wierszy w edytorze.
sidebar:
  order: 4
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/workflow-steps/reports/typst-templates/what-a-template-receives.md
---

Szablon zaczyna od jednego słownika, `data`, który krok buduje dla każdego raportu. Zaimportuj go razem z resztą biblioteki:

```typ
#import "/plaid/v1/lib.typ": *
```

## Co zawiera `data`

`data` zawiera według nazwy:

| Co | Skąd pochodzi | Jego postać w `data` |
|---|---|---|
| Źródło tabelaryczne | Źródło ustawione na **Wiele rekordów (tabela)** | Tablica z jednym słownikiem na wiersz, wszystkie wiersze. |
| Źródło rekordu | Źródło ustawione na **Pojedynczy rekord** | Jeden słownik: pierwszy wiersz lub pusty, gdy źródło nie ma wierszy. |
| Zmienne | Zmienne przepływu pracy i projektu, tak jak rozwiązuje je uruchomienie | Po jednym wpisie, według nazwy zmiennej. |
| Stałe | **Stałe raportu (wartości stałe)** w Report Single | Po jednym wpisie, rzutowanym na wybrany **Typ danych**, taki jak **Tekst**, **Liczbowy** lub **Liczba całkowita**, albo na listę rozdzielaną przecinkami. |
| Wiersz partii | Reports Batch: renderowany wiersz, według nazw jego kolumn | Po jednym wpisie dla każdej kolumny wiersza. |

Gdy dwie z nich mają tę samą nazwę, stała lub kolumna partii wygrywa ze źródłem rekordów, źródło rekordów ze źródłem tabelarycznym, a każde źródło ze zmienną. Szablon odczytuje źródło według nazwy nadanej mu w kroku; reguły dotyczące tych nazw są w [Co jest sprawdzane przy zapisie](/pl/reference/workflow-steps/reports/report-single/#co-jest-sprawdzane-przy-zapisie).

## Odczyt pola

Dla pola, którego może brakować, napisz `data.at("name", default: "")`. Zapis `data.name` dla pola, którego nie ma, zatrzymuje renderowanie, a edytor wyjaśnia *The data has no field "name"* wraz z pisownią do sprawdzenia. Źródło rekordu bez wierszy jest odczytywane jako pusty słownik, więc jego pola dają puste wartości dzięki `default:`.

```typ
#let customer = data.at("customer", default: (:))
#customer.at("name", default: "")

#for line in table-rows(data.at("lines", default: ())) [
  #line.at("description", default: "") — #money(line.at("amount", default: none), currency: "$") \
]
```

`table-rows` zwraca wiersze źródła tabelarycznego, z których można zbudować wiersz tabeli, a dla czegokolwiek innego pustą tablicę, więc szablon może go zastosować do dowolnej wartości.

Null w źródle jest odczytywany jako `none`. Liczby i daty mogą dotrzeć do szablonu jako tekst, więc formatuj je za pomocą `number`, `money`, `percent` i `date`, które odczytują tekst liczbowy i `YYYY-MM-DD` tak, jak odczytują liczby i daty. Wartość, której nie potrafią odczytać, jest pokazywana tak, jak podano, z ostrzeżeniem.

## Jeden raport dla każdego wiersza partii

Krok Reports Batch renderuje jeden plik PDF dla każdego wiersza swojej **Tabela źródłowa partii**. W tym pliku PDF kolumny wiersza są polami najwyższego poziomu w `data`, obok zmiennych i źródeł. Te same wartości wypełniają `{column}` w **Nazwa pliku docelowego** i **Katalog docelowy**, więc nazwa taka jak `statement_{customer_id}` zapisuje jeden plik dla każdego wiersza. W Report Single w ten sam sposób wypełniają je stałe.

Krok odczytuje źródła ponownie dla każdego wiersza, a wartości wiersza są dostępne w klauzuli where każdego źródła, więc źródło może wybierać pozycje własnego klienta.

## Panel pól i selektor wierszy

Edytor buduje `data` z ustawień kroku takich, jakie są w formularzu, zapisanych lub nie.

- **Pola** wyświetla każde źródło z kolumnami jego pierwszego wiersza i przykładową wartością, oznaczone *(table)* lub *(record)*, a następnie **Zmienne** i **Stałe**. Grupa **Stałe** pokazuje kolumny wiersza partii w Reports Batch. Kliknij kolumnę, aby wstawić kod, który ją odczytuje: wewnątrz pętli zmienną wiersza pętli.
- Selektor wierszy w **Podgląd** przechodzi między wierszami partii przyciskami poprzedniego i następnego wiersza. Przycisk między nimi pokazuje *Row 3 of 120*, a obok niego widać dwie pierwsze wartości tekstowe wiersza. Wybierz go, aby otworzyć menu: **Najdłuższa tabela**, **Najdłuższy tekst** i **Pusta tabela** przechodzą do wiersza partii, który najprawdopodobniej zepsuje układ, oceniając pierwsze 100 wierszy każdej tabeli, z jego rozmiarem (**Pusta tabela** go nie pokazuje), albo pokazują *Brak w danych*; **Znajdź tekst w wierszu...** przechodzi do pierwszego wiersza, który zawiera tekst w dowolnej wartości, bez względu na wielkość liter; **Użyj tego wiersza jako danych przykładowych** zapisuje wiersz jako `sample.json` w folderze szablonu, jako jedną wersję, co wymaga uprawnienia, którego wymaga **Zapisz**. Uwaga pod selektorem, że tabela wiersza jest pusta, jest wyświetlana tylko dla pierwszego pustego wiersza, który selektor wskazuje. Report Single ma jeden wiersz.
- Podgląd, **Renderowanie testowe** i **Wyślij mi test** odczytują najwyżej 100 wierszy każdej tabeli. Uruchomienie kroku odczytuje wszystkie, więc szablon, który jest wolny na długiej tabeli, może przejść podgląd i mimo to zatrzymać się na limicie czasu uruchomienia.

Jeśli nie można znaleźć tabeli źródła, edytor wyświetla ostrzeżenie i pomija to źródło w danych.
