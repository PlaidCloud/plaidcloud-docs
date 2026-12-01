---
title: Workflow Explorer
description: Verwenden Sie den PlaidCloud Workflow Explorer, um Workflow-Details, Schrittkonfigurationen, den Ausführungsverlauf und Abhängigkeitsinformationen anzuzeigen.
sidebar:
  order: 1.1
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/guides/workflows/workflow-explorer.md
---

Um die Details eines Workflows anzuzeigen, suchen Sie ihn im Projekt und doppelklicken Sie darauf, um den Workflow im Explorer zu öffnen.

![Workflow Explorer](/images/workflow_explorer.png)

Von hier aus können Sie Workflow-Schritte verwalten, einschließlich des Erstellens oder Ändern vorhandener Workflow-Schritte, des Änderns der Reihenfolge, des Ausführens von Schritten und so weiter.

## Einen Schritt erstellen

Klicken Sie auf **Schritt erstellen** und wählen Sie einen Schritttyp. Das Menü ordnet die Schritttypen in denselben Ordnern ein wie die [Schrittpalette](/de/guides/workflows/advanced-workflows/#die-schrittpalette) auf der Arbeitsfläche erweiterter Workflows, und die Registerkarte **Schritte** eines Projekts bietet dasselbe Menü unter **Neu** → **Neuer Schritt**. Ist in der Liste ein Schritt ausgewählt, beginnt ein neuer Schritt vom Typ Table Extract, Table Inner Join, Table Outer Join, Table Anti Join, Table Cross Join oder Table Lookup mit der Tabelle, die dieser Schritt schreibt: Sie wird zur Quelle des neuen Schritts (die linke Tabelle, bei einem Join oder einem Lookup), und die Spalten werden so ausgefüllt, wie es **Quelle untersuchen** tun würde. Ein Hinweis am unteren Rand des Formulars weist darauf hin. Ändern Sie die Quelle, wenn der neue Schritt etwas anderes lesen soll. Nichts wird gespeichert, bis Sie den Schritt speichern.
