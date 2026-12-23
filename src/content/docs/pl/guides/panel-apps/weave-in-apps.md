---
title: Dodawanie Weave do aplikacji Panel lub Dash
description: Pozwól osobom, które otwierają serwerową aplikację Panel lub aplikację Dash, pytać Weave o jej dane — autor dodaje jeden komponent, a edytorzy projektu aplikacji wybierają, co Weave może odczytywać i w jakim stopniu może być używany.
sidebar:
  order: 5
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/guides/panel-apps/weave-in-apps.md
---

Serwerowa aplikacja Panel lub aplikacja Dash może mieć pole czatu Weave. Osoby ją przeglądające zadają pytania o dane aplikacji zwykłym językiem, a Weave odpowiada na podstawie tego, na co zezwala właściciel aplikacji. Działanie zapewniają dwie osoby:

| Kto | Co robi | Gdzie |
|---|---|---|
| Autor aplikacji | Dodaje pole czatu do aplikacji | Kod aplikacji |
| Osoba z dostępem do edycji projektu aplikacji | Włącza Weave dla aplikacji i wybiera, co może odczytywać i w jakim stopniu może być używany | Sekcja **Weave** okna edycji aplikacji |

Nic się nie pojawi, dopóki obie czynności nie zostaną wykonane: pole czatu w aplikacji, której sekcja **Weave** jest wyłączona, informuje: *Weave isn't enabled for this app.* Weave w aplikacji jest przeznaczony dla serwerowych aplikacji Panel i aplikacji Dash. Aplikacja działająca wyłącznie w przeglądarce (WASM) nie ma sekcji **Weave**.

## Dodawanie czatu do aplikacji Panel

Pole czatu to `WeaveChat` w module `plaidcloud_panel.weave` obrazu bazowego Panel (wersja 0.11.6 lub nowsza). Aplikacja, która nie importuje tego modułu, pozostaje bez zmian.

```python
import panel as pn
import plaidcloud_panel.weave as weave

pn.extension()

region = pn.widgets.Select(name="Region", options=["East", "West"])
chat = weave.WeaveChat(app_view=lambda: {"filters": {"region": region.value}})

pn.Row(region, chat).servable()
```

- `app_view` jest opcjonalny: to słownik lub funkcja zwracająca słownik, który określa, na co patrzy osoba przeglądająca. Zobacz [Informowanie Weave, co widzi osoba przeglądająca](#informowanie-weave-co-widzi-osoba-przeglądająca).
- `title` jest nagłówkiem pola. Domyślnie jest to **Weave**, chyba że ustawisz inny.
- `inline=True` sprawia, że pole wypełnia swój kontener. Bez tego pole ma 420 pikseli szerokości i 600 wysokości.

Twórz czat raz na stronę, w skrypcie aplikacji. Drugi `WeaveChat` na tej samej stronie to drugie pole czatu w jednej aplikacji.

## Dodawanie czatu do aplikacji Dash

Pole czatu to `weave_chat` w module `plaidcloud_dash_weave` obrazu bazowego Dash (wersja 0.3.8 lub nowsza). Wywołaj je raz, podczas importowania modułu aplikacji: rejestruje wywołania zwrotne Dash, więc drugie wywołanie z tym samym identyfikatorem zdublowałoby je.

```python
from dash import Dash, dcc, html
import plaidcloud_dash_weave as weave

app = Dash(__name__)
server = app.server

app.layout = html.Div([
    dcc.Store(id="view"),
    # your components, which write what the viewer is looking at to the "view" Store
    weave.weave_chat("weave", app_view_store="view"),
])
```

- Pierwszy argument to identyfikator pola czatu.
- `app_view_store` jest opcjonalny: to identyfikator `dcc.Store` zawierającego informację, na co patrzy osoba przeglądająca. Zobacz [Informowanie Weave, co widzi osoba przeglądająca](#informowanie-weave-co-widzi-osoba-przeglądająca). Data w Store musi już być tekstem.
- Strona zachowuje tylko ostatnie 20 wiadomości rozmowy.

## Przejście na nowy obraz bazowy

Aplikacja otrzymuje `WeaveChat` lub `weave_chat` ze swojego obrazu bazowego, więc aplikacja zbudowana na wcześniejszym obrazie wymaga ponownego zbudowania na nowym. Wypchnij zmianę do gałęzi aplikacji lub wybierz **Zbuduj ponownie** w jej wierszu. Zobacz [Korzystanie z aplikacji Panel](/pl/guides/panel-apps/using/#ponowne-budowanie-aplikacji-serwerowej) i [Korzystanie z aplikacji Dash](/pl/guides/dash-apps/using/#ponowne-budowanie-aplikacji-dash).

## Informowanie Weave, co widzi osoba przeglądająca

Widok jest tylko wskazówką, dzięki której „ten region” lub „zaznaczone wiersze” coś znaczą. Ma trzy opcjonalne części:

- `tab` — nazwa karty lub strony, na której jest osoba przeglądająca.
- `filters` — nazwa każdego filtra i jego wartość lub lista wartości.
- `selection` — lista wartości wybranych przez osobę przeglądającą.

Wartość to tekst, liczba, wartość logiczna lub brak wartości. W aplikacji Panel działa także data lub godzina, a także wartości NumPy i pandas oraz liczby dziesiętne. W aplikacji Dash data musi już być tekstem. Wszystko inne jest pomijane, z jednym ostrzeżeniem w dzienniku aplikacji. Weave zachowuje:

| Część | Zachowywane |
|---|---|
| `tab` | Pierwsze 100 znaków |
| Wartość tekstowa lub nazwa filtra | Pierwsze 200 znaków |
| `filters` | Pierwsze 50 filtrów |
| Wartości jednego filtra oraz `selection` | Pierwsze 100 z każdego |
| Cały widok | Najwyżej 8 KB. Większy jest odrzucany, a czat informuje: *This app sent Weave settings it can't read. Tell the app's author.* |

Jeśli funkcja zwracająca widok zgłosi błąd, pytanie jest wysyłane bez widoku.

## Włączanie Weave dla aplikacji

Weave jest dla aplikacji wyłączony, dopóki osoba z dostępem do edycji jej projektu go nie włączy. Ustawienia należą do istniejącej już aplikacji, więc najpierw opublikuj aplikację i przypisz ją do projektu. Aplikacja, która nie należy do żadnego projektu, nie może korzystać z Weave.

1. Otwórz **Aplikacje** i kliknij ikonę **pencil** w wierszu aplikacji.
2. W sekcji **Weave** zaznacz **Zezwalaj widzom na zadawanie pytań Weave o tę aplikację**.
3. Wybierz, co Weave może odczytywać, i ustaw limity, zgodnie z opisem poniżej.
4. Kliknij **Zapisz ustawienia Weave**. Sekcja informuje: *Weave settings saved.*

Sekcja zapisuje się osobno. **Aktualizuj** jej nie zapisuje i nie buduje z jej powodu aplikacji ponownie, a **Aktualizuj** odmawia działania z komunikatem *The Weave settings have unsaved changes. Save them first.*, dopóki nie zapiszesz lub nie cofniesz swoich zmian.

Aby wyłączyć Weave, wyczyść pole wyboru i zapisz. Czyści to także ustawienia Weave aplikacji.

### Kto może zmieniać ustawienia

Ustawienia może zmieniać tylko osoba z dostępem do edycji projektu aplikacji, i tylko wtedy, gdy projekt nie jest zablokowany ani w koszu. Ustawienia Weave aplikacji są wysyłane tylko do takiej osoby. Dla pozostałych sekcja jest wyłączona i informuje: *You can't change Weave settings for this app.*

Własna blokada aplikacji nie wpływa na sekcję. Zablokowana aplikacja serwerowa lub aplikacja Dash otwiera się tylko do odczytu po kliknięciu ikony **pencil**, z komunikatem *Weave settings are saved separately and the lock does not affect them.*, a jej ustawienia Weave nadal można zapisać. Zobacz [Blokowanie aplikacji](/pl/guides/panel-apps/using/#blokowanie-aplikacji).

### Co Weave może odczytywać

| Pole | Co ustawia |
|---|---|
| **Cel** | Do czego służy aplikacja, w najwyżej 500 znakach. Weave odrzuca pytanie, które nie ma nic wspólnego z tym celem ani z tabelami, metrykami i ścieżkami analizy aplikacji. |
| **Ścieżki analizy** | Ścieżki analizy projektu, z których Weave może korzystać. Tabela każdej ścieżki również należy do zakresu. |
| **Tabele** | Dodatkowe tabele projektu, które Weave może odczytywać. |
| **Metryki** | Metryki projektu, z których Weave może korzystać. Pozostaw puste, aby zezwolić na każdą metrykę, która odczytuje wyłącznie tabele należące do zakresu. Metryka zbudowana na innych metrykach liczy się tylko wtedy, gdy one również należą do zakresu. |

Każda lista zawiera najwyżej 100 elementów. Listy pokazują własny projekt aplikacji: nie można dodać tabeli, metryki ani ścieżki z innego projektu.

Zakres tylko zawęża. Każda osoba przeglądająca nadal widzi wyłącznie to, na co pozwalają jej własny dostęp do projektu i zabezpieczenia na poziomie wierszy, a nic tutaj tego nie rozszerza. Weave w aplikacji może odczytywać dane i wykonywać na nich zapytania, a niczego nie zmienia. Zapytanie odczytujące tabelę spoza zakresu jest odrzucane z komunikatem *That table isn't part of this app.*

Zapisany element, który później usunięto lub przeniesiono poza projekt, nie jest już udostępniany Weave. Element, którego nie widzisz z powodu własnego dostępu, pozostaje w zakresie po zapisaniu, a sekcja podaje ich liczbę (na przykład *1 saved item you can't see is kept.*).

### Podpowiedzi początkowe

**Starter prompts (up to 6)** to pytania, które czat oferuje jako przyciski: do sześciu, każde mające najwyżej 120 znaków. **Zasugeruj na podstawie danych** wypełnia puste pola pytaniami początkowymi z podsumowania Data Foundation projektu. Projekt bez takiego podsumowania informuje: *This project has no suggested questions.*

### Limity

Oba limity są opcjonalne, a puste pole pozostawia w mocy własne limity obszaru roboczego. Wartość może jedynie utrzymać aplikację poniżej nich.

| Pole | Limit |
|---|---|
| **Pytania na widza na godzinę** | Liczba całkowita od 1 do 30. 30 to najwięcej, ile ktokolwiek może zadać Weave przez REST w ciągu godziny (aplikacja mobilna pyta w ten sam sposób), więc pytania osoby przeglądającej we wszystkich tych miejscach dzielą ten limit. |
| **Miesięczny budżet tej aplikacji (USD)** | Kwota dodatnia, najwyżej równa miesięcznemu limitowi AI obszaru roboczego, jeśli go ma. Jest liczony dla miesiąca kalendarzowego w UTC. |

Osoba przeglądająca, która osiągnie limit, widzi komunikat *You've reached the hourly limit for Weave questions in this app. Try again later.* Aplikacja, która wykorzystała miesięczny budżet, informuje swoich odbiorców: *Weave is paused for this app this month. Contact the app's owner.*

## Co widzą osoby przeglądające

Każdy, kto może otworzyć aplikację, może w niej pytać Weave, czyli członek projektu aplikacji. Czat wita go celem aplikacji i jej podpowiedziami początkowymi.

- **Pierwsze pytanie.** Weave pokazuje informację o tym, jak wykorzystuje dane użytkownika, z przyciskiem **Akceptuj**. Osoba przeglądająca akceptuje ją raz dla każdej wersji informacji. Zobacz [Jak Weave wykorzystuje dane użytkownika](/pl/guides/ai-assistant/weave-data-use/).
- **Gdy Weave pracuje.** Pole pokazuje postęp i przycisk **Stop waiting**. Weave kontynuuje to pytanie nawet przez około 250 sekund, więc następne pytanie może spotkać się z komunikatem *Weave is busy. Try again in a moment.*
- **Odpowiedź.** Zawiera listę źródeł i informację, kiedy dane były ostatnio odświeżane, a **Show query** wyświetla każde zapytanie wykonane przez Weave.
- **Wyłączone.** Jeśli administrator obszaru roboczego wyłączył czat Weave w [Funkcjach AI](/pl/guides/ai-assistant/weave-ai-features/), pole informuje: *Weave is turned off for this workspace.*

## Sprawdzanie, jak aplikacja jest używana

Gdy Weave jest włączony, sekcja **Weave** kończy się wierszem w rodzaju *Last 30 days: 12 questions, 2 declined. This month: $0.84 spent.* Odrzucone pytanie to takie, które Weave odrzucił jako niezwiązane z aplikacją. Wydatki dotyczą miesiąca kalendarzowego w UTC, czyli miesiąca, do którego odnosi się miesięczny budżet.

Raport aktywności obszaru roboczego pokazuje każde pytanie jako **Asked Weave in an app**, z nazwą aplikacji. Zobacz [Get Workspace Usage (krok)](/pl/reference/workflow-steps/general/get-workspace-usage/).

## Następne kroki

- [Odczyt danych i zalogowanego użytkownika](/pl/guides/panel-apps/accessing-data/) — jak aplikacja Panel odczytuje dane jako osoba przeglądająca.
- [Odczyt danych i zalogowanego użytkownika w aplikacji Dash](/pl/guides/dash-apps/accessing-data/) — to samo dla Dash.
- [Korzystanie z aplikacji Panel](/pl/guides/panel-apps/using/) — stan budowania, blokowanie i edytowanie aplikacji.
