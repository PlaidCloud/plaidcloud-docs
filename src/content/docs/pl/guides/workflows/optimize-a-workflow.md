---
title: Optymalizacja przepływu pracy
description: Przeglądaj sugerowane zmiany zaawansowanego przepływu pracy na jego kanwie, wyświetl podgląd wyniku i osi czasu uruchomienia, zastosuj wybrane zmiany po ich sprawdzeniu na Twoich danych i cofnij je później.
sidebar:
  order: 19.6
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/guides/workflows/optimize-a-workflow.md
---

Funkcja **Optymalizacja** analizuje zaawansowany przepływ pracy i sugeruje zmiany, które przyspieszają jego działanie. Każdą zmianę przeglądasz na kanwie przepływu pracy, zanim cokolwiek się wydarzy, wybierasz te, które chcesz zastosować, i możesz później cofnąć wynik.

Optymalizacja działa na zaawansowanych przepływach pracy (DAG). W przypadku standardowego przepływu pracy Optymalizacja najpierw proponuje jego konwersję; zobacz [Optymalizacja standardowego przepływu pracy](#optymalizacja-standardowego-przepływu-pracy). Potrzebujesz dostępu do zapisu w przepływie pracy.

## Optymalizacja przepływu pracy

1. Otwórz kanwę przepływu pracy i wybierz **Optymalizacja** na pasku narzędzi albo wybierz **Optymalizuj…** dla przepływu pracy na liście **Przepływy pracy**. Gdy zmiany są domyślnie zaznaczone, przycisk na pasku narzędzi pokazuje ich liczbę i oszczędzany czas, na przykład **Optymalizacja (4, oszczędność 11s)**.
2. Panel **Optymalizacja** otwiera się obok kanwy, a pod nim znajduje się **Oś czasu uruchomienia**. Nagłówek panelu pokazuje wynik zaznaczonych zmian, na przykład *12s → 7,2s na uruchomienie*, a wiersz pod nim pokazuje liczbę kroków, na przykład *Kroki: 34 → Kroki: 30 · do 6 jednocześnie (było 3)*.
3. Przejrzyj zmiany, opisane w sekcji [Przegląd sugestii](#przegląd-sugestii).
4. Wybierz **Zastosuj zmiany (N)** albo **Anuluj**, aby wyjść bez wprowadzania zmian.

Jeśli w przepływie pracy nie ma już nic do poprawy, panel informuje: *Ten przepływ pracy jest już tak szybki, jak potrafi go uczynić optymalizator.* Jeśli przepływ pracy jest zablokowany lub uruchomiony albo jego zależności zawierają cykl, panel informuje o tym i oferuje tylko **Zamknij**. Przepływu pracy nie można też zoptymalizować, gdy Twój obszar roboczy nie ma punktów przywracania, ponieważ każda optymalizacja jest najpierw zapisywana jako punkt przywracania.

## Przegląd sugestii

Zmiany są pogrupowane według rodzaju. Każda ma pole wyboru, nagłówek, powód sugestii i znaczenie dla przepływu pracy oraz czas lub liczbę kroków, które oszczędza, na przykład *−3,0s* lub *−2 kroki*. Wskaż zmianę, aby wyróżnić jej kroki na kanwie.

- **Bieżące** i **Zoptymalizowano** przełączają kanwę między przepływem pracy w obecnym stanie a przepływem pracy z zaznaczonymi zmianami. W widoku **Zoptymalizowano** kroki, które zmiana zmienia, są oznaczone jako **Zmieniono**, kroki, które wyłącza, jako **Wyłączono**, a krok, który usuwa, jest zarysowany w dawnym miejscu. W obu widokach wyróżnione są kroki na bieżącej ścieżce krytycznej przepływu pracy, które decydują o czasie uruchomienia.
- **Oś czasu uruchomienia** pokazuje, kiedy każdy krok się rozpoczyna i kończy po zastosowaniu zaznaczonych zmian, oraz łączny czas w porównaniu z czasem sprzed zmian. Czasy są szacowane na podstawie średniej każdego kroku z ostatnich uruchomień. Gdy nie każdy krok ma już historię uruchomień, panel i oś czasu informują: *Nie wszystkie kroki mają już historię uruchomień, więc czasy nie są wyświetlane.*
- **Zaznacz wszystko** i **Wyczyść** zaznaczają lub odznaczają wszystkie zmiany. Gdy nic nie jest zaznaczone, nagłówek informuje: *Nic nie jest zaznaczone, więc przepływ pracy pozostaje bez zmian.*
- Gdy zmiana wymaga innej, jej zaznaczenie zaznacza także tę wymaganą, a odznaczenie zmiany odznacza także zmiany, które jej wymagają.

### Rodzaje zmian

| Grupa | Co robi |
|---|---|
| **Uruchamianie jednocześnie** | Usuwa połączenia, których nic nie wymaga, dzięki czemu kroki używające różnych tabel są uruchamiane równolegle. Krok nie czeka już na niepowiązane kroki, także te, które kończą się niepowodzeniem, a częściowe uruchomienie według zakresu kroków podąża za nowymi połączeniami. Serwer nadal ogranicza, ile kroków jest uruchamianych jednocześnie. |
| **Poprawienie kolejności** | Dodaje połączenie tam, gdzie jeden krok wypełnia tabelę lub plik używany przez inny krok, ale nic nie każe czytającemu czekać. Domyślnie zaznaczone. |
| **Równoległe importy i eksporty** | To samo dla kroków plikowych, które używają różnych plików. |
| **Scalanie kroków ekstrakcji** | Łączy łańcuch kroków **Extract Data** w jeden krok. |
| **Scalanie sum** | Łączy zestawione sumy w jedną. |
| **Włączenie ekstrakcji do kroku odczytu** | Przenosi filtr i wybór kolumn kroku wyodrębniania do złączenia, sumy lub wyszukiwania, które go czyta, dzięki czemu tabela pośrednia nie jest już zapisywana. |
| **Usunięcie zduplikowanych kroków** | Usuwa krok, który dokładnie powtarza inny; kroki czytające jego tabelę czytają zamiast niej tabelę drugiego kroku. |
| **Wcześniejsze filtrowanie** | Przenosi krok filtrujący, który czyta wynik złączenia, na jedno z wejść złączenia, dzięki czemu łączonych jest mniej wierszy; krok filtrujący znika. |
| **Wyłączenie nieużywanych kroków** | Wyłącza krok, gdy nic w projekcie nie czyta tabeli, którą zapisuje, a po nim uruchamiane są inne kroki. Krok jest wyłączany, a nie usuwany, i **Cofnij optymalizację** włącza go z powrotem. Domyślnie niezaznaczone. |

Zmiana, która oszczędza pracę, ale wydłużyłaby uruchomienie, nie jest domyślnie zaznaczona i podaje, o ile wydłuża uruchomienie.

## Kroki, które zostają na miejscu

Na dole listy **N kroki pozostają na miejscu — dlaczego** wymienia każdy krok, którego nie dotyczy żadna zmiana, wraz z powodem, na przykład że krok jest uruchamiany tylko po spełnieniu jego warunków, jest wyłączony, ma punkt przerwania, czyta widok lub należy do kontenera wykonania. **Pokaż kroki** zaznacza krok na kanwie.

## Sprawdzenie i zastosowanie

Wybierz **Zastosuj zmiany (N)**. Najpierw zapisywany jest punkt przywracania. Zmiany, które scalają, włączają, usuwają lub przenoszą kroki, są sprawdzane na Twoich bieżących danych przed zastosowaniem: Optymalizacja uruchamia oryginalne kroki i nowy krok na roboczych kopiach tabel i porównuje wyniki wiersz po wierszu. Zmiana, która nie przechodzi sprawdzenia, nie jest stosowana: jej wyniki się różnią albo nie można jej sprawdzić na Twoich bieżących danych, na przykład dlatego, że czytana tabela nie ma wierszy lub jest zbyt duża, kroki nie zapisują wierszy albo sprawdzenie kończy się błędem lub trwa dłużej niż 30 minut. Podczas stosowania taka zmiana jest oznaczona jako **Wyniki były różne**; po zakończeniu jest wymieniona w sekcji **Nie zastosowano** wraz z powodem. Twój przepływ pracy i jego tabele nie są ruszane podczas sprawdzenia, a robocze kopie są potem usuwane. Zmiana dotycząca tabeli objętej zabezpieczeniami na poziomie wierszy nie jest oferowana.

Panel pokazuje postęp każdej zmiany oraz wiersz, taki jak *Weryfikowanie (uruchomienie 3 z 6)…*, *Porównywanie wyników…* lub *Stosowanie…*. Zmiana czeka jako **Oczekiwanie na sprawdzenie**, a następnie pokazuje **Sprawdzanie na bieżących danych**, **Sprawdzono** i **Zastosowano**.

Po zakończeniu panel pokazuje **Optymalizacja zakończona**, wraz ze zmianami, które zostały **Zastosowano**, i liczbą wierszy, na których każdą zweryfikowano, oraz zmianami, które **Nie zastosowano**. Zmiany zastosowane tylko dlatego, że wymaga ich inna, są również wymienione. Zmiana niezastosowana, ponieważ zmiana, której wymaga, nie przeszła sprawdzenia, jest liczona osobno. Jeśli zastosowanie się nie powiedzie, przepływ pracy jest przywracany do stanu sprzed operacji.

Przy następnym otwarciu przeglądu po uruchomieniu przepływu pracy karta pokazuje **Pierwsze zoptymalizowane uruchomienie** i o ile szybsze było ono od średniej sprzed zmian.

## Gdy przepływ pracy zmienia się podczas przeglądu

Gdy panel oferuje zmiany, kanwa i otwarte formularze kroków przepływu pracy są tylko do odczytu, więc to, co stosujesz, jest tym, co przejrzałeś. Wszystko, co edytowałoby przepływ pracy lub uruchamiało krok, takie jak edycja, duplikowanie, usuwanie, wyłączanie, wklejanie lub uruchamianie kroku, jest wyszarzone lub odrzucane z komunikatem *Opuść przegląd optymalizacji, aby edytować przepływ pracy.* Elementy sterujące uruchamianiem przepływu pracy są również wyłączone. Formularz kroku otwarty z innej listy pokazuje ten sam komunikat i nie można go zapisać, dopóki nie zamkniesz przeglądu. Zamknij panel przyciskiem **Anuluj** lub **Zamknij**, aby znów edytować.

Jeśli przepływ pracy lub jeden z jego kroków zostanie zmieniony w inny sposób, gdy przegląd jest otwarty, na przykład przez kogoś innego, zastosowanie jest odrzucane, sugestie są sprawdzane ponownie i widzisz komunikat *Przepływ pracy uległ zmianie, więc sugestie sprawdzono ponownie.* Zmiany, które nie są już sugerowane, są wymienione, Twoje zaznaczenia zostają, a nowa zmiana jest oznaczona jako **Nowa sugestia** i nie jest zaznaczona.

Jeśli przepływ pracy zostanie uruchomiony, panel czeka na zakończenie uruchomienia, a następnie ponownie sprawdza sugestie.

## Cofanie optymalizacji

Wybierz **Cofnij optymalizację** w wynikach panelu, na pasku narzędzi kanwy albo na liście **Przepływy pracy** jako **Cofnij optymalizację…**. Potwierdź, a kroki, ustawienia i układ przepływu pracy wrócą do stanu sprzed optymalizacji. Zmiany wprowadzone w przepływie pracy od tego czasu zostaną utracone. **Cofnij optymalizację** na pasku narzędzi kanwy jest wyłączone, gdy przegląd jest otwarty.

## Optymalizacja standardowego przepływu pracy

W przypadku standardowego przepływu pracy lista **Przepływy pracy** oferuje **Konwertuj na zaawansowany i optymalizuj…** zamiast **Optymalizuj…**. Wybierz **Konwertuj i optymalizuj**, aby potwierdzić. Twoje kroki i struktura są zachowane, a przegląd otwiera się po konwersji. **Cofnij optymalizację** nie zamienia go z powrotem w standardowy przepływ pracy.

## Optymalizacja przez API i asystentów AI

Optymalizacja jest dostępna także przez REST API oraz przez narzędzie `workflow_optimize` dla asystentów AI, z tymi samymi krokami podglądu, zastosowania, sprawdzenia stanu i cofnięcia.

## Następne kroki

- [Zaawansowane przepływy pracy](/pl/guides/workflows/advanced-workflows/) — kanwa, połączenia i elementy sterujące uruchamianiem
- [Kontrolowanie wykonywania równoległego](/pl/guides/workflows/controlling-parallel-execution/) — uruchamianie kroków w tym samym czasie
- [Uruchamianie przepływu pracy](/pl/guides/workflows/run-a-workflow/) — uruchamianie przepływu pracy od początku do końca
