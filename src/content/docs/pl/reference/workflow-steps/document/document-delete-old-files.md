---
title: Delete Old Files (krok)
description: Usuń pliki na koncie dokumentów starsze lub nowsze niż wybrany wiek, z podglądem plików przed usunięciem czegokolwiek.
sidebar:
  order: 23
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/workflow-steps/document/document-delete-old-files.md
---

## Opis

Usuwa pliki na koncie dokumentów na podstawie wieku. Użyj go, aby folder eksportu lub folder wejściowy nie rósł bez końca — usuń wczorajsze wyodrębnienia lub wyczyść archiwa starsze niż rok.

## Konfiguracja

### Pliki do usunięcia

- **Plik źródłowy** — konto dokumentów i folder, w którym krok działa. **Użyj wyszukiwania** ogranicza krok do plików, których nazwy pasują do wpisanego tekstu. Aby usunąć to ograniczenie, opróżnij pole tekstowe: wyczyszczenie **Użyj wyszukiwania** ukrywa je, ale krok nadal kieruje się nazwą.
- **Zmodyfikowano** — **Przed** usuwa pliki zmodyfikowane ostatnio przed datą graniczną (zwykły kierunek czyszczenia), a **Po** usuwa te zmodyfikowane od tej daty. Data graniczna to podana liczba jednostek wstecz: **Minuty**, **Godziny**, **Dni**, **Miesiące** lub **Lata**. Miesiąc liczy się jako 4 tygodnie, a rok jako 52 tygodnie.
- **Rekurencyjnie** — domyślnie wyłączone. Włącz, aby objąć podfoldery. Pole **Uwzględnij podfoldery**, które wyświetla **Użyj wyszukiwania**, nie ma wpływu na ten krok.
- **Podgląd** — wyświetla pliki, które pasują w tej chwili, każdy z czasem **Ostatnia modyfikacja** i **Ścieżka pliku**. Niczego nie usuwa.

:::caution[Użyj podglądu przed uruchomieniem kroku]
Uruchomienie kroku zawsze usuwa pliki: nie ma on trybu próbnego, a usunięcia nie można cofnąć. Błędna ścieżka przy włączonej opcji **Rekurencyjnie** sięga dalej, niż się spodziewasz, więc sprawdź **Podgląd**, zanim ustawisz harmonogram kroku. **Podgląd** używa ścieżki i nazwy dokładnie we wpisanej postaci i nie podstawia zmiennych.
:::

## Czego krok nie rusza

- Folderów. Usuwane są tylko pliki.
- Całego konta. Przy włączonej opcji **Rekurencyjnie** najwyższy poziom konta dokumentów jest odrzucany, chyba że krok filtruje po nazwie, więc zmienna ścieżki, która okaże się pusta, nie może wyczyścić wszystkiego.
- Pliku, dla którego konto nie podaje czasu ostatniej modyfikacji.
- Pliku, którego ścieżka może oznaczać także inny plik. Na przykład gdy pliki w folderze Google Drive mają tę samą nazwę, żaden z nich nie jest usuwany.
- Na koncie SFTP: plików w folderze, do którego ten folder jedynie prowadzi dowiązaniem.

## Powiązane

- [Kroki dokumentów](/pl/reference/workflow-steps/document/)
- [Delete Document File (krok)](/pl/reference/workflow-steps/document/delete-document-file/)
- [Lista katalogu](/pl/reference/workflow-steps/document/directory-listing/)
