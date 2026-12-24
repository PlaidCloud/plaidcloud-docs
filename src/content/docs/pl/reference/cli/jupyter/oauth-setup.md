---
title: Tokeny OAuth
description: Skonfiguruj tokeny OAuth do dostępu do API PlaidCloud, aby uwierzytelniać Notebooki Jupyter, narzędzia CLI i połączenia aplikacji niestandardowych.
sidebar:
  order: 3
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/cli/jupyter/oauth-setup.md
---

PlaidCloud udostępnia REST API, z którego może korzystać każda aplikacja zdolna do wysyłania żądań HTTP. Żądania są zabezpieczone tokenami OAuth. JSON-RPC jest przestarzały; zobacz [JSON-RPC jest przestarzały](/pl/reference/cli/jupyter/command-line/#json-rpc-jest-przestarzały).


## Uzyskiwanie tokenu OAuth

Tokeny OAuth są generowane w aplikacji PlaidCloud. Aby wyświetlić listę bieżących tokenów OAuth przypisanych do Ciebie i wygenerować nowe, przejdź do `Analyze > Tools > Registered Systems`.

Tam możesz wyświetlić istniejące tokeny lub utworzyć nowy. Użyj klienta, którego **Typ** to **Klient API**: klient **BI / zewnętrzny kanał danych** działa tylko z kanałem danych BI.

Zarejestrowany system działa jako Ty. Ma Twoje uprawnienia i nie więcej, a otwiera te konta dokumentów i korzysta z tych połączeń, z których możesz korzystać Ty.

## Pobieranie pliku konfiguracyjnego OAuth PlaidCloud
Wybierz „Register a New System".

Wypełnij formularz i zapamiętaj wpisaną nazwę, aby znaleźć ją na liście.

Po utworzeniu otwórz rekord zarejestrowanego systemu, klikając ikonę koła zębatego.  Zostanie wyświetlony tekst pliku konfiguracyjnego.  

UWAGA: Pamiętaj, aby z listy rozwijanej u góry wybrać projekt, dla którego chcesz używać tego połączenia.  Do konfiguracji zostanie dodany unikatowy identyfikator projektu.

Skopiuj ten tekst do pliku plaid.conf na swoim systemie.  Umieść go w katalogu .plaid.

## Tworzenie lokalnego pliku konfiguracyjnego
Utwórz katalog o jeden poziom wyżej niż katalog notebooka lub miejsce, w którym planujesz korzystać z wiersza poleceń.  Nadaj katalogowi nazwę `.plaid`.

W katalogu `.plaid` utwórz plik o nazwie `plaid.conf` i wklej do niego skopiowaną wcześniej zawartość.  Zapisz plik, a to umożliwi Ci połączenie za pomocą narzędzi PlaidCloud Utilities i metod rpc.



## Sprawdzanie certyfikatów

Od wersji 1.29.0 pakiet `plaidcloud-rpc` domyślnie sprawdza certyfikat TLS Twojego obszaru roboczego, niezależnie od tego, czy połączenie jest skonfigurowane przez argumenty, przez `plaid.conf`, czy przez zmienną środowiskową `__PLAID_VERIFY_SSL__`. Połączenie, które nie może go sprawdzać, na przykład połączenie przez serwer proxy sieci, którego certyfikatowi Twój komputer nie ufa, wymaga `verify_ssl: false` w `plaid.conf`, `__PLAID_VERIFY_SSL__` ustawionego na `False` tam, gdzie zmienne środowiskowe PlaidCloud konfigurują połączenie, albo `verify_ssl=False` przekazanego jako argument. Połączenie PlaidXL (`PlaidXLConnect`) sprawdza certyfikat względem zaufanych certyfikatów systemu operacyjnego, więc serwer proxy sieci, któremu Twój komputer już ufa, nadal działa.


## Wymiana klucza tajnego zarejestrowanego systemu

Jeśli klucz tajny zarejestrowanego systemu mógł zostać ujawniony, wymień go. W sekcji **Tożsamość** otwórz **Klienci API**, wybierz **Wygeneruj sekret ponownie** w wierszu klienta, a następnie **Wygeneruj ponownie**. Okno pokaże nowy klucz tajny do skopiowania. Akcja jest widoczna tylko wtedy, gdy masz uprawnienie do zmiany grup zabezpieczeń.

Aby zamiast tego wymienić go przez REST API, użyj identyfikatora klienta z jego konfiguracji:

```text
POST /rest/v1/analyze/oauth/client/rotate-secret?clientid=<client id>
```

Tylko właściciel zarejestrowanego systemu może wymienić jego klucz tajny. Odpowiedź zawiera nowy klucz tajny. Starym nie można już uzyskać tokenu, a tokeny już wydane działają do czasu wygaśnięcia, więc zaktualizuj każdy plik `plaid.conf`, który go używa.


## Zaawansowane zastosowania

Choć wygodnie jest umieścić folder `.plaid` blisko miejsca użycia, można go umieścić w dowolnym miejscu wyżej w drzewie katalogów.  Proces inicjalizacji przechodzi w górę drzewa katalogów, aż znajdzie katalog `.plaid`.

Umieszczenie katalogu `.plaid` wyżej może być przydatne, jeśli masz wiele operacji wymagających dostępu, które nie mogą współistnieć w tych samych strukturach katalogów niższego poziomu.


## Opcjonalne określenie ścieżek
Jeśli używasz lokalnej instalacji Jupyter Notebook lub pracujesz z wiersza poleceń, możesz eksportować dane, pliki Excel i inne dane, a także wczytywać dane lokalne do ramek danych za pomocą narzędzi pomocniczych.  W tym celu potrzebny jest plik paths.yaml.

Oprócz pliku `plaid.conf` utwórz plik `paths.yaml`.  Plik `paths.yaml` powinien znajdować się obok pliku `plaid.conf` w katalogu `.plaid`.  Powinien zawierać następujące informacje o ścieżkach:

```yaml
paths:
 PROJECT_ROOT: '{WORKING_USER}/Documents'
 LOCAL_STORAGE: '{PROJECT_ROOT}/local_storage'
 DEBUG: '{PROJECT_ROOT}/local_storage'
 REPORTS: '{PROJECT_ROOT}/reports'
 
 create: []
 local: {}
```
