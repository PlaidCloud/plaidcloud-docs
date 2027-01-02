---
title: Workflow ausführen
description: Führt einen vorhandenen Workflow über einen PlaidCloud-Workflow-Schritt aus, um Workflow-Ausführungen zu verketten und Verarbeitungs-Pipelines über mehrere Workflows aufzubauen.
sidebar:
  order: 2
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/workflow-steps/workflow-control/run-workflow.md
---

## Beschreibung

Startet im Rahmen der Ausführung des aktuellen Workflows einen anderen Workflow. Verwenden Sie dies, um Workflows zu verketten, wenn ein Prozess logisch von einem anderen abhängt – zum Beispiel ein Workflow „Monatsabschluss“, der einen Workflow „Istwerte laden“, dann einen Workflow „Umlagen ausführen“ und schließlich einen Workflow „Dashboards veröffentlichen“ aufruft.

Der aufgerufene Workflow kann im selben oder in einem anderen Projekt liegen. Der Schritt wartet, bis der aufgerufene Workflow endet, sodass die darauf folgenden Schritte erst danach laufen.

Der aufgerufene Workflow kann die Werte verwenden, mit denen die Ausführung des Aufrufers gestartet wurde, etwa die im App Runner gegebenen Antworten, und zwar für jede Variable, die weder er noch sein Projekt definiert. Seine eigenen Workflow- und Projektvariablen haben Vorrang.



## Auszuführender Workflow


Wählen Sie zunächst im Dropdown-Menü **Projekt** das Projekt aus, das den auszuführenden Workflow enthält.



Wählen Sie anschließend im Dropdown-Menü **Modell** den Workflow aus, der ausgeführt werden soll.



## Zurückgegebene Variablen

**Zurückgegebene Variablen** gibt Variablen des aufgerufenen Workflows für die Schritte nach diesem Schritt an den aufrufenden Workflow zurück. Fügen Sie unter **Variablen** für jede eine Zeile hinzu: die Variable des aufgerufenen Workflows unter **Variable** und die Variable des aufrufenden Workflows unter **In Variable**. Lassen Sie **In Variable** leer, um denselben Namen zu verwenden.

Der Wert ist der, den die Variable hat, wenn der aufgerufene Workflow endet. Er wird gesetzt, sobald dieser Workflow mit dem Ergebnis „erledigt“ oder „Warnung“ abgeschlossen ist; ein Workflow, der fehlschlägt oder beendet wird, gibt nichts zurück. Die Variable des aufrufenden Workflows wird so gesetzt, wie es dort ein Schritt [Set Workflow Variable](/de/reference/workflow-steps/workflow-control/set-workflow-variable/) täte, und innerhalb eines [Makro](/de/guides/workflows/create-a-macro/)-Aufrufs gilt sie nur für diese Ausführung.

- Eine **Variable**, die der aufgerufene Workflow nicht definiert, wird übersprungen, und der Schritt warnt.
- Eine gespeicherte Variable wird nicht mit einem leeren Wert überschrieben: Hat die Variable des aufgerufenen Workflows keinen, bleibt die Variable des aufrufenden Workflows unverändert, und der Schritt warnt.
- Eine Variable, für die die Ausführung mit einem eigenen Wert gestartet wurde, etwa eine Antwort im App Runner, behält diesen Wert für die Schritte nach diesem Schritt, und der Schritt warnt.
- Eine Zeile ohne **Variable** hält den Schritt an, bevor der aufgerufene Workflow läuft: *Every Returned Variables entry needs a variable.*

## Beispiele

Noch keine Beispiele ...
