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

## Die Größe der Abschnitte eines Schritts ändern

Auf der Registerkarte **Allgemein** eines Schrittformulars, auf der Registerkarte **Filter**, wenn ein Quellfilter über dem Ergebnisfilter steht, bei **Treiberfilter** in Allocation Split, auf der Registerkarte **Ausgabe** von Table Inner Join, Table Outer Join, Table Anti Join und Table Lookup, auf der Registerkarte **Einstellungen** von Table Create with Data sowie auf der Registerkarte **Quelle** von Schritten wie SQL extrahieren, TM1: Cube abfragen und User Defined Transform stehen Einstellungen über einer Haupttabelle oder einem Editor, mit einer Leiste dazwischen. Ziehen Sie die Leiste, um der Tabelle oder dem Editor mehr Platz zu geben oder den Einstellungen. Doppelklicken Sie auf die Leiste, um zur Standardgröße zurückzukehren.

Ihre Größe wird in diesem Browser gespeichert. Die Haupttabelle oder der Editor behält mindestens sechs Zeilen auf dem Bildschirm. Ist das Fenster zu niedrig, scrollen zuerst die Einstellungen über der Leiste in einem kleineren Bereich, und nur wenn dann kein Platz für die sechs Zeilen bleibt, scrollt die Registerkarte. Die Feldzuordnung eines Joins ist so hoch wie ihre Zeilen, von 2 bis 6, und scrollt darüber hinaus.
