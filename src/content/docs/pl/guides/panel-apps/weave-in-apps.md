---
title: Dodawanie Weave do aplikacji Panel lub Dash
description: Pozwól osobom, które otwierają serwerową aplikację Panel lub aplikację Dash, pytać Weave o jej dane — autor dodaje jeden komponent albo powłoka Mission Control aplikacji ma już Weave wbudowany jako panel boczny, a edytorzy projektu aplikacji wybierają, co Weave może odczytywać i w jakim stopniu może być używany.
sidebar:
  order: 5
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/guides/panel-apps/weave-in-apps.md
---

Serwerowa aplikacja Panel lub aplikacja Dash może mieć pole czatu Weave. Osoby ją przeglądające zadają pytania o dane aplikacji zwykłym językiem, a Weave odpowiada na podstawie tego, na co zezwala właściciel aplikacji. Działanie zapewniają dwie osoby:

| Kto | Co robi | Gdzie |
|---|---|---|
| Autor aplikacji | Dodaje pole czatu do aplikacji, chyba że aplikacja jest zbudowana na powłoce Mission Control, która ma je wbudowane | Kod aplikacji |
| Osoba z dostępem do edycji projektu aplikacji i uprawnieniem do edytowania aplikacji | Włącza Weave dla aplikacji i wybiera, co może odczytywać i w jakim stopniu może być używany | Sekcja **Weave** okna edycji aplikacji |

Aplikacja zbudowana na powłoce Mission Control PlaidCloud nie wymaga pracy od autora: jej czat to panel, który już istnieje. Zobacz [Ask Weave w aplikacji zbudowanej na powłoce Mission Control](#ask-weave-w-aplikacji-zbudowanej-na-powłoce-mission-control).

Weave nie odpowiada, dopóki czat nie znajdzie się w aplikacji (dodany przez jej autora lub wbudowany w powłokę), a sekcja **Weave** aplikacji nie zostanie włączona. Na nowym obrazie bazowym (Panel 0.11.8 lub nowszy, Dash 0.3.10 lub nowszy) pole czatu pozostaje ukryte w aplikacji, której sekcja **Weave** jest wyłączona. Weave w aplikacji jest przeznaczony dla serwerowych aplikacji Panel i aplikacji Dash. Aplikacja działająca wyłącznie w przeglądarce (WASM) nie ma sekcji **Weave**, podobnie jak podgląd Studio, który nie pokazuje czatu: serwer odrzuca ustawienia Weave dla podglądu komunikatem *A preview is managed by Studio and cannot use Weave.*

## Ask Weave w aplikacji zbudowanej na powłoce Mission Control

Powłoka Mission Control to `plaidcloud_panel.shell`, którą aplikacja uruchamia za pomocą `serve()` w swoim `app.py`. Zapewnia aplikacji **Mission Control**, **Setup** i jej własne strony oraz ma Ask Weave na każdej stronie jako panel po prawej stronie. Autor aplikacji niczego nie dodaje i nie powinien dodawać drugiego czatu. Aplikacja, która buduje własny układ za pomocą `pcp.App`, nie jest zbudowana na powłoce i nadal dodaje `WeaveChat`. Nowa aplikacja Studio zaczyna od `pcp.App`, więc także dodaje `WeaveChat`. Panel, przywrócona rozmowa i **New conversation** wymagają obrazu bazowego Panel 0.12.4 lub nowszego, a logo Weave na przycisku wymaga wersji 0.12.5.

- **Otwieranie.** Kliknij logo Weave w nagłówku aplikacji albo naciśnij **Ctrl+J** (**Cmd+J** na komputerze Mac), aby otworzyć panel **Ask Weave**. Kursor trafia do pola, w którym piszesz. Naciśnij te same klawisze lub kliknij logo, aby zamknąć panel. **Mission Control** nie ma karty **Ask Weave**.
- **Gdzie Weave jest wyłączony.** Przycisku i panelu nie ma, a Ctrl+J lub Cmd+J robi to, co robi Twoja przeglądarka. Włącz Weave zgodnie z opisem w sekcji [Włączanie Weave dla aplikacji](#włączanie-weave-dla-aplikacji).
- **Rozmiar.** Panel ma 400 pikseli szerokości. W oknie szerszym niż 1100 pikseli odsuwa stronę na bok. Przy szerokości 1100 pikseli lub mniejszej zasłania stronę, zamyka go **Esc** lub kliknięcie poza nim, a gdy jest otwarty, nie można używać strony ani lewego menu za nim. Przy szerokości 768 pikseli lub mniejszej jest arkuszem na całą szerokość okna, zamykanym w ten sam sposób.
- **Gdzie się otwiera.** Panel startuje zamknięty. Na ekranie szerszym niż 768 pikseli otwiera się ponownie tak, jak go zostawiono, co PlaidCloud zapisuje dla każdej osoby w danej aplikacji. Na telefonie zawsze startuje zamknięty.
- **Ostatnia rozmowa.** Gdy otworzysz aplikację ponownie, panel pokazuje Twoją ostatnią rozmowę w tej aplikacji, do jej 20 ostatnich wiadomości, a odpowiedź, która wciąż była pisana, jest kontynuowana. To tylko Twoja własna rozmowa w tej aplikacji, i to dopiero po zaakceptowaniu informacji o tym, jak Weave wykorzystuje Twoje dane. Jest pamiętana przez 90 dni od Twojego ostatniego pytania w aplikacji. Jeśli aplikacja została w międzyczasie przeniesiona do innego projektu lub usunięto rozmowę z czatu Weave w samym PlaidCloud, rozmowa nie wraca. Jej odpowiedzi wracają jako tekst, bez źródeł i zapytań.
- **Zacznij od nowa.** Przycisk z ikoną **New conversation** w nagłówku panelu czyści rozmowę, a Twoje następne pytanie rozpoczyna nową. Wyczyszczona rozmowa nie wraca po ponownym otwarciu aplikacji. Przycisk nic nie robi, gdy Weave wciąż odpowiada na ostatnie pytanie, i informuje o tym; nic nie robi także wtedy, gdy informacja o tym, jak Weave wykorzystuje Twoje dane, czeka na zaakceptowanie, lub gdy czatu nie można używać.
- **Zmiana strony.** Rozmowa należy do panelu, a nie do strony, więc zostaje po przejściu na inną stronę, po naciśnięciu **Refresh** i po zakończeniu uruchomienia. Każde pytanie informuje Weave, na której stronie jesteś.
- **Drukowanie.** Przycisk i panel nie są drukowane.

Własne przyciski i komunikaty panelu są po niemiecku lub francusku, gdy o to poprosi język przeglądarki osoby przeglądającej, tak jak w sekcji [Co widzą osoby przeglądające](#co-widzą-osoby-przeglądające). Aplikacja Dash nie zmienia się w żaden sposób.

## Dodawanie czatu do aplikacji Panel

Pole czatu to `WeaveChat` w module `plaidcloud_panel.weave` obrazu bazowego Panel (wersja 0.11.6 lub nowsza; selektor modelu wymaga wersji 0.11.7 lub nowszej, samoczynne ukrywanie pola tam, gdzie Weave jest wyłączony, wymaga wersji 0.11.8, ikona kopiowania odpowiedzi wymaga wersji 0.11.9, a pozostawanie strzałki wysyłania wyłączonej po odpowiedzi, gdy pole jest puste, komunikat dla osoby przeglądającej bez dostępu do danych oraz nazwa ikony kopiowania po niemiecku i francusku wymagają wersji 0.11.11). Aplikacja, która nie importuje tego modułu, pozostaje bez zmian, podobnie jak aplikacja zbudowana na [powłoce Mission Control](#ask-weave-w-aplikacji-zbudowanej-na-powłoce-mission-control), w której czat jest już w panelu.

```python
import panel as pn
import plaidcloud_panel.weave as weave

pn.extension()

region = pn.widgets.Select(name="Region", options=["East", "West"])
chat = weave.WeaveChat(app_view=lambda: {"filters": {"region": region.value}})

pn.Row(region, chat).servable()
```

- `app_view` jest opcjonalny: to słownik lub funkcja zwracająca słownik, który określa, na co patrzy osoba przeglądająca. Zobacz [Informowanie Weave, co widzi osoba przeglądająca](#informowanie-weave-co-widzi-osoba-przeglądająca).
- `title`, jeśli go ustawisz, jest nagłówkiem nad rozmową. Domyślnie go nie ma.
- `inline=True` sprawia, że pole wypełnia swój kontener. Bez tego pole ma 420 pikseli szerokości i 600 wysokości.
- `widgets` zastępuje wiersz wprowadzania w polu. Aplikacja, która przekazuje własne `widgets`, nie ma selektora modelu, niezależnie od tego, na co pozwalają ustawienia aplikacji. Zobacz [Modele premium](#modele-premium).

Twórz czat raz na stronę, w skrypcie aplikacji. Drugi `WeaveChat` na tej samej stronie to drugie pole czatu w jednej aplikacji.

Na obrazie bazowym 0.12.4 lub nowszym `WeaveChat`, który umieścisz samodzielnie, także pokazuje przy otwarciu strony ostatnią rozmowę osoby przeglądającej w aplikacji, na tych samych warunkach co w [panelu](#ask-weave-w-aplikacji-zbudowanej-na-powłoce-mission-control). Nie ma własnego przycisku **New conversation**; możesz wywołać `new_conversation()` czatu z własnego przycisku.

## Dodawanie czatu do aplikacji Dash

Pole czatu to `weave_chat` w module `plaidcloud_dash_weave` obrazu bazowego Dash (wersja 0.3.8 lub nowsza; selektor modelu i przycisk kopiowania wymagają wersji 0.3.9 lub nowszej, która zawiera Dash 3.4 lub nowszy; samoczynne ukrywanie pola tam, gdzie Weave jest wyłączony, wymaga wersji 0.3.10, pozostawanie przycisku wysyłania w prawym dolnym rogu wymaga wersji 0.3.11, a komunikat dla osoby przeglądającej bez dostępu do danych wymaga wersji 0.3.12). Od wersji 0.3.9 czat wymaga Dash 3.4 lub nowszego, więc aplikacja, która we własnych wymaganiach przypina Dash poniżej 3.4, musi usunąć to przypięcie. Wywołaj je raz, podczas importowania modułu aplikacji: rejestruje wywołania zwrotne Dash, więc drugie wywołanie z tym samym identyfikatorem zdublowałoby je.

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

Aplikacja otrzymuje `WeaveChat`, `weave_chat` i panel Ask Weave powłoki Mission Control ze swojego obrazu bazowego, więc aplikacja zbudowana na wcześniejszym obrazie wymaga ponownego zbudowania na nowym. Wypchnij zmianę do gałęzi aplikacji lub kliknij ikonę **Zbuduj ponownie** w jej wierszu. Aplikacja przejmuje bieżący obraz bazowy platformy przy następnym zbudowaniu lub opublikowaniu; uruchomiona aplikacja nie jest dla niego budowana ponownie. Zobacz [Korzystanie z aplikacji Panel](/pl/guides/panel-apps/using/#ponowne-budowanie-aplikacji-serwerowej) i [Korzystanie z aplikacji Dash](/pl/guides/dash-apps/using/#ponowne-budowanie-aplikacji-dash).

## Informowanie Weave, co widzi osoba przeglądająca

Widok jest tylko wskazówką, dzięki której „ten region” lub „zaznaczone wiersze” coś znaczą. Ma trzy opcjonalne części:

- `tab` — nazwa karty lub strony, na której jest osoba przeglądająca.
- `filters` — nazwa każdego filtra i jego wartość lub lista wartości.
- `selection` — lista wartości wybranych przez osobę przeglądającą.

Wartość to tekst, liczba, wartość logiczna lub brak wartości. W aplikacji Panel działa także data lub godzina, a także wartości NumPy i pandas oraz liczby dziesiętne. W aplikacji Dash data musi już być tekstem. Wszystko inne jest pomijane, z jednym ostrzeżeniem w dzienniku aplikacji.

Ogranicz widok do tego, czego potrzebuje pytanie. Weave zachowuje tylko jego ograniczoną część: długi tekst jest obcinany, podobnie jak długa lista filtrów i długa lista wartości. Widok znacznie za duży jest odrzucany, a czat każe osobie przeglądającej powiadomić autora aplikacji.

Jeśli funkcja zwracająca widok zgłosi błąd, pytanie jest wysyłane bez widoku.

## Włączanie Weave dla aplikacji

Weave jest dla aplikacji wyłączony, dopóki osoba z dostępem do edycji jej projektu i uprawnieniem do edytowania aplikacji go nie włączy. Ustawienia należą do istniejącej już aplikacji, więc najpierw opublikuj aplikację i przypisz ją do projektu. Aplikacja, która nie należy do żadnego projektu, nie może korzystać z Weave.

Aplikacja zainstalowana z [Katalogu aplikacji](/pl/guides/projects/app-catalog/#co-robi-instalacja) trafia do Ciebie z włączonym Weave, jeśli jej pakiet zawiera ustawienia Weave wydawcy, z wyjątkiem limitów. Wersja opublikowana, zanim pakiety je zawierały, jest instalowana z wyłączonym Weave. Weave pozostaje też wyłączony, gdy po dopasowaniu tych ustawień do elementów nowego projektu nic z nich nie zostaje, lub gdy instalacja ostrzega, że nie mogła włączyć Weave. Poniższe kroki je zmieniają.

1. Otwórz **Aplikacje** i kliknij ikonę **ołówka** w wierszu aplikacji.
2. W sekcji **Weave** zaznacz **Zezwalaj widzom na zadawanie pytań Weave o tę aplikację**.
3. Wybierz, co Weave może odczytywać, i ustaw limity, zgodnie z opisem poniżej.
4. Kliknij **Zapisz ustawienia Weave**. Sekcja informuje: *Ustawienia Weave zapisane.*

Sekcja zapisuje się osobno. **Aktualizuj** jej nie zapisuje i nie buduje z jej powodu aplikacji ponownie, a **Aktualizuj** odmawia działania z komunikatem *Ustawienia Weave mają niezapisane zmiany. Najpierw je zapisz.*, dopóki nie zapiszesz lub nie cofniesz swoich zmian.

Aby wyłączyć Weave, wyczyść pole wyboru i zapisz. Czyści to także ustawienia Weave aplikacji.

Przeniesienie aplikacji do innego projektu za pomocą ikony linijki i ołówka (Przypisz do projektu…) w jej wierszu w **Aplikacje** również wyłącza Weave i czyści jego ustawienia. Włącz go ponownie dla nowego projektu.

### Kto może zmieniać ustawienia

Ustawienia może widzieć i zmieniać tylko osoba z dostępem do edycji projektu aplikacji i uprawnieniem do edytowania aplikacji, i tylko wtedy, gdy projekt nie jest zablokowany ani w koszu. Ustawienia Weave aplikacji są wysyłane tylko do takiej osoby. Dla pozostałych sekcja **Weave** jest ukryta.

Własna blokada aplikacji nie wpływa na sekcję. Zablokowana aplikacja serwerowa lub aplikacja Dash otwiera się tylko do odczytu po kliknięciu ikony **ołówka**, a osoba, która może zmieniać jej ustawienia Weave, nadal może je zapisać. Tylko ta osoba widzi *Ustawienia Weave są zapisywane osobno i blokada ich nie dotyczy.* Zobacz [Blokowanie aplikacji](/pl/guides/panel-apps/using/#blokowanie-aplikacji).

### Co Weave może odczytywać

| Pole | Co ustawia |
|---|---|
| **Cel** | Do czego służy aplikacja, w najwyżej 500 znakach. Weave odrzuca pytanie, które nie ma nic wspólnego z tym celem ani z tabelami, metrykami i ścieżkami analizy aplikacji. |
| **Ścieżki analizy** | Ścieżki analizy projektu, z których Weave może korzystać. Tabela każdej ścieżki również należy do zakresu. |
| **Tabele** | Dodatkowe tabele projektu, które Weave może odczytywać. |
| **Metryki** | Metryki projektu, z których Weave może korzystać. Pozostaw puste, aby zezwolić na każdą metrykę, która odczytuje wyłącznie tabele należące do zakresu. Metryka zbudowana na innych metrykach liczy się tylko wtedy, gdy one również należą do zakresu. |

Każda lista zawiera najwyżej 100 elementów. Listy pokazują własny projekt aplikacji: nie można dodać tabeli, metryki ani ścieżki z innego projektu. Każda lista otwiera się z polem filtra: wpisz tekst, aby zawęzić ją do elementów, których nazwa go zawiera, a następnie kliknij element, aby go dodać lub usunąć. Kliknięcie zmienia tylko ten element, a elementy ukryte przez filtr zachowują swój wybór.

Zakres tylko zawęża. Każda osoba przeglądająca nadal widzi wyłącznie to, na co pozwalają jej własny dostęp do projektu i zabezpieczenia na poziomie wierszy, a nic tutaj tego nie rozszerza. Weave w aplikacji może odczytywać dane i wykonywać na nich zapytania, a niczego nie zmienia. Weave nie może samodzielnie wykonać zapytania na tabeli spoza zakresu ani jej opisać. Wybrana metryka może odczytywać własne tabele.

Zapisany element, który później usunięto lub przeniesiono poza projekt, nie jest już udostępniany Weave. Element, którego nie widzisz — ukryty przez Twój dostęp albo od tego czasu usunięty lub przeniesiony — pozostaje zapisany, a sekcja podaje ich liczbę (na przykład *Zachowano 1 zapisany element, którego nie widzisz.*). Lista, której Twoja rola nie może odczytać, jest wyłączona i pusta, z podpowiedzią *Twoja rola nie może ich wyświetlić. Zapisane elementy zostają zachowane.* Wszystko, co w niej zapisano, pozostaje zapisane.

### Podpowiedzi początkowe

**Pytania startowe (do 6)** to pytania, które czat oferuje jako przyciski: do sześciu, każde mające najwyżej 120 znaków. **Zasugeruj na podstawie danych** wypełnia puste pola pytaniami początkowymi z podsumowania Data Foundation projektu, pomijając te dłuższe niż 120 znaków i te, które już są w którymś polu. Gdy wszystkie pola są wypełnione, pojawia się komunikat *Wszystkie pytania startowe są wypełnione. Wyczyść jedno, aby uzyskać sugestię.* Projekt bez podsumowania lub z podsumowaniem bez pytań startowych informuje: *Ten projekt nie ma sugerowanych pytań.*

### Limity

Oba limity są opcjonalne, a puste pole pozostawia w mocy własne limity obszaru roboczego. Wartość może jedynie utrzymać aplikację poniżej nich.

| Pole | Limit |
|---|---|
| **Pytania na widza na godzinę** | Liczba całkowita od 1 do 30. 30 to najwięcej, ile ktokolwiek może zadać Weave w ciągu godziny łącznie w aplikacjach i w aplikacji mobilnej, więc pytania osoby przeglądającej we wszystkich tych miejscach dzielą ten limit. |
| **Miesięczny budżet tej aplikacji (USD)** | Kwota dodatnia, najwyżej równa miesięcznemu limitowi AI obszaru roboczego, jeśli go ma. Gdy obszar roboczy może korzystać z modeli premium, najwyższa wartość to ten limit plus budżet premium obszaru roboczego. Jest liczony dla miesiąca kalendarzowego w UTC, a odpowiedź premium wlicza się w kwocie, którą obciążany jest obszar roboczy. |

Osoba przeglądająca, która osiągnie własny godzinowy limit aplikacji, widzi komunikat *You've reached the hourly limit for Weave questions in this app. Try again later.* Osoba przeglądająca, która osiągnie wspólny limit 30 pytań na godzinę, widzi komunikat *You've reached the hourly limit for Weave questions. Try again later.* Aplikacja, która wykorzystała miesięczny budżet, informuje swoich odbiorców: *Weave is paused for this app this month. Contact the app's owner.*

### Modele premium

PlaidCloud nie oferuje jeszcze modeli premium, więc żadna osoba przeglądająca nie zobaczy selektora, dopóki ich nie udostępni. Zobacz [Modele AI](/pl/guides/ai-assistant/weave-ai-models/).

Pole **Przeglądający mogą wybierać model premium** jest zaznaczone dla aplikacji, dopóki go nie wyczyścisz. Gdy jest zaznaczone, osoba przeglądająca, która może korzystać z modelu premium, może go wybrać dla pytania, zgodnie z opisem w sekcji [Co widzą osoby przeglądające](#co-widzą-osoby-przeglądające). Wyczyść je i zapisz, a osoby przeglądające aplikację dostaną wyłącznie model dołączony do Weave, o cokolwiek poproszą.

Użycie modeli premium w aplikacji wlicza się do budżetu premium obszaru roboczego, ustawionego w [Modele AI](/pl/guides/ai-assistant/weave-ai-models/), oraz do miesięcznego budżetu tej aplikacji. Informacja pod polem wyboru, która to podaje, pojawia się tylko wtedy, gdy pole jest zaznaczone. Osoba przeglądająca widzi tylko modele, z których wolno jej korzystać, więc obszar roboczy bez modeli premium albo osoba przeglądająca, która nie ma ich włączonych, nie zobaczy selektora w żadnym z tych przypadków. Nie zobaczy go też osoba w obszarze roboczym, w którym brakuje autoryzacji rozliczeń premium albo nie dotyczy ona obecnych warunków i cen PlaidCloud.

## Co widzą osoby przeglądające

Pytać w niej Weave może każdy zalogowany członek projektu aplikacji, który ma uprawnienie `analyze.connection.read`. Czat wita osobę przeglądającą celem aplikacji i jej podpowiedziami początkowymi. Członek bez tego uprawnienia widzi zamiast tego *You don't have access to the data behind Weave in this app. Ask the app owner.*; na obrazie bazowym starszym niż Panel 0.11.11 lub Dash 0.3.12 widzi *Something went wrong. Try again.* lub *Weave didn't load. Reload the page to try again.*

Na obrazie bazowym ze zmienionym wyglądem (Panel 0.11.9 lub nowszy, Dash 0.3.11 lub nowszy) czat wygląda jak zwykły panel czatu. Pytania osoby przeglądającej są szarym dymkiem po prawej stronie, a odpowiedzi Weave zajmują całą szerokość. Pole, w którym osoba przeglądająca pisze, ma strzałkę wysyłania w środku, w prawym dolnym rogu, a podpowiedzi początkowe znajdują się nad nim jako przyciski w kształcie pigułek. W aplikacji Panel (0.11.11 lub nowszy) strzałka pozostaje wyłączona, dopóki pole jest puste, także zaraz po odpowiedzi. Aplikacja Panel, która przekazuje własne `widgets`, zachowuje własny wiersz wprowadzania Panel.

Własne przyciski i komunikaty czatu, cytowane na tej stronie, są po angielsku. Wyjątkiem jest aplikacja Panel, w której są po niemiecku lub francusku, gdy o to poprosi język przeglądarki osoby przeglądającej albo `?lang=de` lub `?lang=fr` w adresie URL strony. Czat aplikacji Dash jest zawsze po angielsku.

- **Przed pierwszym pytaniem.** Jeśli osoba przeglądająca nie zaakceptowała jej wcześniej, na przykład w aplikacji mobilnej, czat pokazuje informację o tym, jak Weave wykorzystuje dane użytkownika, z przyciskiem **Accept**. Osoba przeglądająca akceptuje ją raz dla każdej wersji informacji. Zobacz [Jak Weave wykorzystuje dane użytkownika](/pl/guides/ai-assistant/weave-data-use/).
- **Gdy Weave pracuje.** Pole pokazuje postęp i przycisk **Stop waiting**. Weave kontynuuje to pytanie nawet przez około 250 sekund, więc następne pytanie może spotkać się z komunikatem *Weave is busy. Try again in a moment.*
- **Odpowiedź.** Zawiera listę źródeł i informację, kiedy dane były ostatnio odświeżane, a **Show query** wyświetla każde zapytanie wykonane przez Weave. Ikona kopiowania przy odpowiedzi kopiuje jej tekst: w aplikacji Panel jako Markdown, w aplikacji Dash tak, jak jest wyświetlany. Dostęp do niej zapewnia klawisz Tab, a naciska się ją klawiszem Enter lub spacją. W aplikacji Dash po naciśnięciu jej podpowiedź i nazwa dla czytnika ekranu zmieniają się na **Copied** na około dwie sekundy. W aplikacji Panel (0.11.11 lub nowszy) jej podpowiedź i nazwa dla czytnika ekranu są po niemiecku lub francusku, gdy czat jest w tym języku.
- **Wybór modelu.** Gdy aplikacja na to pozwala, a obszar roboczy ma modele premium, z których osoba przeglądająca może korzystać, selektor w polu, w którym pisze, wyświetla je po pozycji **Default**, czyli modelu dołączonym do Weave. Wybór jest przekazywany z każdym pytaniem. Osoba przeglądająca, która nie ma modelu do wyboru, nie widzi selektora.
- **Gdy wybrany model nie został uruchomiony.** Weave odpowiada modelem dołączonym, a komunikat nad odpowiedzią wyjaśnia dlaczego, na przykład *The workspace's premium AI budget for this month is used, so Weave used the included model. A workspace administrator can raise the budget.*
- **Wyłączone.** Jeśli administrator obszaru roboczego wyłączył czat Weave w [Funkcjach AI](/pl/guides/ai-assistant/weave-ai-features/), pole informuje: *Weave is turned off for this workspace.*
- **Poza tematem.** Weave odpowiada *That's outside what this app's Weave can help with.* i, jeśli aplikacja ma podpowiedzi początkowe, wymienia je po *Try asking, for example:*.

## Sprawdzanie, jak aplikacja jest używana

Gdy Weave jest włączony, sekcja **Weave** pokazuje wiersz w rodzaju *Ostatnie 30 dni: 12 pytania, 2 odrzuconych. W tym miesiącu: wydano 0,84 USD.* nad przyciskiem **Zapisz ustawienia Weave**. Pytania to te, na które Weave odpowiedział. Odrzucone pytanie to takie, które Weave odrzucił jako niezwiązane z aplikacją, i jest liczone tylko tutaj, więc ten wiersz oznacza 12 odpowiedzianych i 2 odrzucone. Wydatki dotyczą miesiąca kalendarzowego w UTC, czyli miesiąca, do którego odnosi się miesięczny budżet.

Raport aktywności obszaru roboczego pokazuje każde pytanie zadane przez członka, na które odpowiedziano, jako **Asked Weave in an app**, z nazwą aplikacji, a odrzuconych nie wymienia. Zobacz [Get Workspace Usage (krok)](/pl/reference/workflow-steps/general/get-workspace-usage/).

## Następne kroki

- [Odczyt danych i zalogowanego użytkownika](/pl/guides/panel-apps/accessing-data/) — jak aplikacja Panel odczytuje dane jako osoba przeglądająca.
- [Odczyt danych i zalogowanego użytkownika w aplikacji Dash](/pl/guides/dash-apps/accessing-data/) — to samo dla Dash.
- [Korzystanie z aplikacji Panel](/pl/guides/panel-apps/using/) — stan budowania, blokowanie i edytowanie aplikacji.
