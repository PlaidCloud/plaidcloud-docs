---
title: Uruchom przepływ pracy
description: Uruchamia istniejący przepływ pracy z poziomu kroku przepływu pracy PlaidCloud, aby łączyć wykonywanie przepływów pracy i budować potoki przetwarzania obejmujące wiele przepływów pracy.
sidebar:
  order: 2
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/workflow-steps/workflow-control/run-workflow.md
---

## Opis

Uruchamia inny przepływ pracy w ramach wykonywania bieżącego przepływu pracy. Użyj tego kroku do łączenia przepływów pracy w łańcuch, gdy jeden proces logicznie zależy od innego — na przykład przepływ pracy „zamknięcie miesiąca” wywołuje przepływ pracy „załaduj dane rzeczywiste”, następnie przepływ pracy „uruchom alokacje”, a potem przepływ pracy „opublikuj pulpity”.

Wywołany przepływ pracy działa niezależnie — może znajdować się w tym samym projekcie lub w innym. Domyślnie wywołujący przepływ pracy jest kontynuowany bez oczekiwania; ustaw opcję **Wait until processing completes**, jeśli kolejne kroki w przepływie wywołującym zależą od zakończenia wywołanego przepływu pracy.

Wywołany przepływ pracy może używać wartości, z którymi rozpoczęto uruchomienie wywołującego, takich jak odpowiedzi podane w App Runner, dla każdej zmiennej, której nie definiuje ani on sam, ani jego projekt. Pierwszeństwo mają jego własne zmienne przepływu pracy i projektu.



## Przepływ pracy do uruchomienia


Najpierw wybierz projekt zawierający przepływ pracy, który ma zostać uruchomiony, z menu rozwijanego **Projekt**.



Następnie wybierz konkretny przepływ pracy do uruchomienia z menu rozwijanego **Przepływ pracy**.



Dostępna jest również opcja **Wait until processing completes before continuing.** Zaznaczenie tego pola wyboru wstrzyma wykonywanie bieżącego przepływu pracy do czasu zakończenia wykonywania wywołanego przepływu pracy. Domyślnie ta opcja jest wyłączona, co oznacza, że bieżący przepływ pracy, w którym znajduje się ta transformacja, będzie kontynuował przetwarzanie równolegle z wywołanym przepływem pracy.







## Zwracane zmienne

**Zwracane zmienne** przekazują zmienne wywoływanego przepływu pracy z powrotem do wywołującego przepływu pracy, dla kroków po tym kroku. Dodaj wiersz w **Zmienne** dla każdej z nich: zmienną wywoływanego przepływu pracy w polu **Zmienna**, a zmienną wywołującego przepływu pracy w polu **Do zmiennej**. Pozostaw **Do zmiennej** puste, aby użyć tej samej nazwy.

Wartością jest ta, którą zmienna ma w chwili zakończenia wywoływanego przepływu pracy. Jest ustawiana, gdy ten przepływ pracy kończy się wynikiem done lub ostrzeżeniem; przepływ pracy, który kończy się niepowodzeniem lub zostaje zatrzymany, niczego nie zwraca. Zmienna wywołującego przepływu pracy jest ustawiana tak, jak ustawiłby ją tam krok Variable, a w wywołaniu [makra](/pl/guides/workflows/create-a-macro/) jest ustawiana tylko dla tego uruchomienia.

- **Zmienna**, której wywoływany przepływ pracy nie definiuje, jest pomijana, a krok wyświetla ostrzeżenie.
- Zapisana zmienna nie jest nadpisywana pustą wartością: gdy zmienna wywoływanego przepływu pracy jej nie ma, zmienna wywołującego przepływu pracy pozostaje taka, jaka była, a krok wyświetla ostrzeżenie.
- Zmienna, dla której uruchomienie zostało rozpoczęte z własną wartością, na przykład odpowiedzią podaną w App Runner, zachowuje tę wartość dla kroków po tym kroku, a krok wyświetla ostrzeżenie.
- Wiersz bez pola **Zmienna** zatrzymuje krok, zanim wywoływany przepływ pracy zostanie uruchomiony: *Every Returned Variables entry needs a variable.*

## Przykłady

Brak przykładów...
