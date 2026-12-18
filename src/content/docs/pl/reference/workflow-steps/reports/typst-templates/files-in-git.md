---
title: Template Files in Git
description: Gdzie znajdują się pliki szablonu raportu Typst w repozytorium Git raportów obszaru roboczego, jak szablon importuje i odczytuje inne pliki oraz jak Historia porównuje i przywraca wersje.
sidebar:
  order: 5
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/workflow-steps/reports/typst-templates/files-in-git.md
---

Szablon jest folderem w repozytorium **reports** obszaru roboczego w PlaidCloud Git. Obszar roboczy bez PlaidCloud Git lub taki, którego repozytorium nie zostało jeszcze utworzone, otrzymuje ostrzeżenie w edytorze i od kroku, a nic nie jest renderowane; repozytorium jest tworzone przy następnej aktualizacji platformy obszaru roboczego.

## Folder szablonu

- Folder zawiera plik `main.typ`, który krok renderuje, oraz wszystkie pliki, których używa. Pole **Szablon raportu** kroku przechowuje ścieżkę pliku głównego, na przykład `statement/main.typ`; do folderu wpisanego w **Wpisz ścieżkę…** dodawany jest `main.typ`.
- Krok odczytuje repozytorium w wersji, która była najnowsza w chwili jego rozpoczęcia, więc jedna partia renderuje każdy wiersz z tej samej wersji, bez względu na to, co zostanie zapisane w trakcie.
- Motyw obszaru roboczego to folder `_theme`. Nie jest to folder szablonu, a **Nowy szablon…** go odrzuca.
- Folder najwyższego poziomu `plaid` to biblioteka raportów. Szablon nie może odczytać ani zapisać pliku w nim.
- Ścieżka nie może zawierać segmentu `.`, `..` ani `.git`, pustego segmentu ani znaku z `?#%\`, a jej folder najwyższego poziomu nie może być `.forgejo`, `.gitea` ani `.github`.

## Importy, obrazy i pliki danych

Ścieżka w szablonie jest względna wobec pliku, który ją podaje. Ścieżka zaczynająca się od `/` jest liczona od katalogu głównego repozytorium, więc szablony mogą współdzielić pliki.

```typ
#import "parts/lines.typ": line-table      // statement/parts/lines.typ
#import "/shared/helpers.typ": shout       // shared/helpers.typ, for any template
#let rates = json("rates.json")            // statement/rates.json
#image("logo.png", width: 3cm)             // statement/logo.png
```

Renderer pobiera plik, gdy prosi o niego szablon. Plik, którego nie ma w repozytorium, jest ostrzeżeniem, a nie błędem: obraz lub plik danych jest zastępowany pustym zastępnikiem, a zaimportowany plik takim, którego funkcje niczego nie rysują, więc reszta raportu nadal się renderuje. Ścieżka budowana przez szablon w trakcie działania jest zastępowana w ten sam sposób. Renderowanie nadal przerywają dwa przypadki: ścieżka, której żaden dysk nie może przechowywać, na przykład zbyt długa nazwa pliku, oraz szablon, który czyta zawartość pustego zastępnika pliku danych tak, jakby zawierał dane.

Dla obrazu, który chcesz pominąć, użyj `img` z biblioteki. Przyjmuje ścieżkę od katalogu głównego repozytorium, rysuje `missing` (domyślnie nic), gdy pliku nie ma, i ostrzega.

```typ
#img("statement/logo.png", width: 3cm, missing: [Logo])
```

- **Nowy plik** dodaje plik tekstowy, nazwany względem folderu szablonu, na przykład `parts/lines.typ`. **Prześlij obraz** dodaje plik PNG, JPEG, GIF lub SVG i nie może zastąpić `main.typ`. Pliki tekstowe, takie jak `.csv` i `.json`, tworzy się za pomocą **Nowy plik**.
- Szablon nie może pobrać pakietu. Ładuje się tylko to, co dostarcza PlaidCloud, na przykład pakiet kodów kreskowych stojący za `qr` i `barcode` z biblioteki; każdy inny import `@preview` kończy się niepowodzeniem.
- Współautorzy mogą też wypychać zmiany do repozytorium dowolnym klientem Git, a wypchnięcie jest wersją tak jak zapis.

## Kto może odczytywać i zapisywać

Każdy, kto może odczytywać dokumenty w obszarze roboczym, może otworzyć szablon i używać **Renderowanie testowe**, **Wyślij mi test**, **Historia** oraz jej porównań. **Zapisz**, **Nowy szablon…**, **Utwórz i otwórz**, **Prześlij obraz** i **Przywróć tę wersję**, a w motywie **Zapisz motyw** i **Prześlij logo**, wymagają uprawnienia do współtworzenia Git obszaru roboczego; bez niego te przyciski są wyłączone. **Pola**, podgląd, **Renderowanie testowe** i **Wyślij mi test** wymagają też uprawnienia do odczytu danych zapytań, ponieważ uruchamiają własne zapytania kroku.

Zapis, nowy szablon i przywrócenie to każdorazowo jedna wersja, której autorem jest osoba, która to zrobiła. Zapis obejmuje najwyżej 200 plików i 5 MB. Zapis folderu, który ktoś zmienił po jego otwarciu u Ciebie, jest odrzucany, a gdy repozytorium się zmieniło, **Przeładuj, zachowując moje zmiany** w ostrzeżeniu zachowuje Twoje. Zapis innego szablonu lub motywu w międzyczasie nie jest konfliktem.

## Historia, porównywanie i przywracanie

**Historia** otwiera *History - statement* z wersjami folderu, od najnowszej, w kolumnach **Zmień**, **Przez** i **Kiedy**. Wyświetlane są tylko wersje, które dotknęły folderu.

- **Pokaż zmiany** porównuje wybraną wersję z bieżącą, plik po pliku, jako *added*, *deleted* lub *changed*. Plik, który nie jest tekstem lub przekracza pokazywaną długość, nie ma porównania tekstowego.
- **Podgląd tej wersji** rysuje pierwsze strony tej wersji z danymi kroku.
- **Przywróć tę wersję** przywraca folder jako jedną nową wersję na wierzchu bieżącej, więc nic nie ginie i możesz to cofnąć w ten sam sposób. Edycje, których nie zapisano w edytorze, są zastępowane. Plik, którego nie można zachować, jest wymieniony: *Restored, except files that cannot be kept*.
