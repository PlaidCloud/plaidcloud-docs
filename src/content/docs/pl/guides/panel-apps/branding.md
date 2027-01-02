---
title: Branding projektu i projekty aplikacji
description: Ustaw kolory marki i logo raz dla projektu, aby wszystkie aplikacje Panel w nim były spójne, oraz przypisuj aplikacje Panel do projektu podczas publikowania lub później.
sidebar:
  order: 7
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/guides/panel-apps/branding.md
---

Aplikacja Panel należy do projektu. Projekt pełni dla aplikacji dwie funkcje: z niego aplikacja domyślnie odczytuje swoje tabele oraz przechowuje on kolory i logo, które aplikacja nosi. Ustaw branding raz, a każda aplikacja w projekcie go przejmie.

## Nadawanie projektowi brandingu

1. Otwórz projekt i przejdź do jego karty **Strona główna**.
2. W grupie **Panel App Branding** kliknij **Edit Branding**.
3. Ustaw dowolne kolory. Kliknij próbkę, aby wybrać kolor, lub wpisz wartość szesnastkową, na przykład `#0078d4`.
4. Opcjonalnie wybierz logo.
5. Sprawdź **Podgląd**, a następnie kliknij **Zapisz**.

Tylko Menedżerowie i Architekci mogą zapisać branding. Pozostali członkowie projektu widzą formularz tylko do odczytu.

**Reset to default** czyści wszystkie kolory i logo. Zapis zastępuje całą markę, więc kolor pozostawiony pusty wraca do domyślnego koloru PlaidCloud.

### Kolory

| Ustawienie | Co koloruje |
|---|---|
| **Brand** | Przyciski, aktywną kartę, uchwyty suwaków i inne podstawowe kontrolki. |
| **Brand accent** | Akcenty drugorzędne. |
| **Brand hover** | Podstawową kontrolkę, gdy wskaźnik znajduje się nad nią. |
| **Brand pressed** | Podstawową kontrolkę, gdy jest wciśnięta. |
| **Header background** | Pasek nagłówka aplikacji. |
| **Header text** | Tytuł i nazwę użytkownika w nagłówku. |
| **Link** | Łącza. |
| **Text on brand** | Tekst znajdujący się na kontrolce w kolorze marki. |

To jedyne osiem ustawień. Kolory muszą być 3- lub 6-cyfrowymi wartościami szesnastkowymi. Powierzchnie, tekst podstawowy i obramowania zachowują wygląd PlaidCloud w trybie jasnym i ciemnym, więc marka nie może sprawić, że aplikacja stanie się nieczytelna.

### Logo

Logo to obraz z [konta dokumentów](/pl/guides/documents/) w obszarze roboczym projektu.

1. Prześlij obraz do folderu o nazwie `branding` na najwyższym poziomie konta dokumentów.
2. W **Edit Branding** wybierz **Konto dokumentów**, a następnie obraz w polu **Image in the branding/ folder**.

Logo może być plikiem PNG, JPEG, GIF, WebP lub SVG o rozmiarze do 512 KB. Pojawia się po prawej stronie nagłówka aplikacji. Obraz musi znajdować się bezpośrednio w `branding/` lub w folderze w nim, a każdy, kto zapisuje branding, musi mieć możliwość odczytu konta.

### Tryb ciemny

Aplikacja otwierana w ciemnym motywie (`?theme=dark` lub `theme="dark"` w aplikacji) może mieć własną markę. Ustaw `dark_tokens` i `logo_dark` za pomocą `PUT /dashboard/panel/brand` przez REST API. W trybie ciemnym ciemne kolory zastępują odpowiadające im jasne, a ciemne logo zastępuje jasne. Aplikacja bez ciemnej marki używa jasnych kolorów i jasnego logo.

**Edytuj markę** zmienia tylko jasną markę. Zapisanie jej zachowuje ciemne kolory i logo bez zmian.

### Kiedy zmiany są widoczne

Aplikacja odczytuje swój branding, gdy rozpoczyna się sesja przeglądającego. Zapisane zmiany są widoczne przy następnym otwarciu lub ponownym wczytaniu aplikacji.

## Przypisywanie aplikacji do projektu

### Podczas publikowania

Okno **Opublikuj serwerową aplikację Panel** ma selektor **Projekt** w sekcji **Ustawienia katalogu**. Wybierz projekt, do którego należy aplikacja. Aby opublikować aplikację w projekcie, musisz mieć do niego dostęp. Po opublikowaniu aplikacji projekt jest ustalony; aby przenieść aplikację, użyj **Przypisz**, jak opisano poniżej.

Aplikacja opublikowana z projektem domyślnie odczytuje tabele tego projektu, więc `table("sales")` nie wymaga argumentu projektu.

### Dla istniejących aplikacji

1. Otwórz **Aplikacje**.
2. Kliknij ikonę linijki i ołówka (Przypisz do projektu…) w wierszu aplikacji, którą chcesz przenieść, lub wybierz **Przypisz do projektu…** w Panel Studio.
3. W oknie **Przypisz do projektu** pole **Bieżący projekt** wskazuje projekt aplikacji lub **Brak projektu**. W przypadku aplikacji należącej do projektu pole **Projekt** zaczyna od tego projektu. Wybierz projekt, do którego chcesz przenieść aplikację.
4. Po krótkiej chwili okno pokazuje, ile osób traci dostęp, a ile go zyskuje, na przykład *Traci dostęp: 2 · Zyskuje dostęp: 5*. Gdy widzisz członków obszaru roboczego, wymienia też ich z nazwy, do 25 w każdej grupie, a potem *i N więcej*; w przeciwnym razie podaje tylko liczby. Gdy nikogo to nie dotyczy, okno wyświetla *Nikt nie traci ani nie zyskuje dostępu.*
5. Kliknij **Przypisz**.

Wybranie projektu samej aplikacji pokazuje *Bez zmian: … jest już w projekcie …* i pozostawia **Przypisz** wyłączone. Jeśli PlaidCloud nie może sprawdzić, kto ma dostęp podczas podglądu, okno informuje o tym i oferuje **Spróbuj ponownie**, a **Przypisz** pozostaje wyłączone. Jeśli sprawdzenie nie powiedzie się po kliknięciu **Przypisz**, okno informuje o tym i możesz ponownie kliknąć **Przypisz**. Wybranie projektu niczego nie zmienia, dopóki nie klikniesz **Przypisz**. Kolumna **Projekt** w **Aplikacje** pokazuje projekt każdej aplikacji.

Aplikacji Panel lub Dash nie można przenieść do projektu zainstalowanej aplikacji z rolami aplikacji ani z niego. Gdy tylko wybierzesz taki projekt w oknie **Przypisz do projektu**, okno pokazuje *Aplikacji nie można przenieść do projektu zainstalowanej aplikacji ani z niego. Zamiast tego zaktualizuj lub zainstaluj ponownie aplikację.* Akcja `assign_project` narzędzia `panel_deployment_manage` przez MCP odrzuca przeniesienie w ten sam sposób.

### Dostęp

Aplikacja w projekcie otwiera się tylko dla członków tego projektu. Aplikacja w projekcie zainstalowanym z Katalogu aplikacji z rolami aplikacji otwiera się natomiast dla osób posiadających jedną z ról aplikacji tej instalacji; role projektu nie dają w niej żadnych uprawnień. Zobacz [Role aplikacji](/pl/guides/projects/app-catalog/#role-aplikacji). Aplikacja bez projektu otwiera się dla każdego członka obszaru roboczego. Liczby w oknie **Przypisz do projektu** pochodzą z tej samej reguły, której PlaidCloud używa, gdy ktoś otwiera aplikację, więc pokazują, kto może otworzyć aplikację dziś, a kto po przeniesieniu.

## Następne kroki

- [Zestaw narzędzi aplikacji Panel](/pl/guides/panel-apps/app-kit/) — komponenty, które korzystają z Twojego brandingu.
- [Tworzenie aplikacji Panel](/pl/guides/panel-apps/creating/) — opublikuj aplikację w projekcie.
