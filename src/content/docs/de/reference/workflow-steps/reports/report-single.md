---
title: Report Single
description: Erzeugt aus einem PlaidCloud-Workflow-Schritt einen einzelnen PDF-Bericht mithilfe von Vorlagen, Datenquellen und konfigurierbaren Layoutoptionen.
sidebar:
  order: 1
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/workflow-steps/reports/report-single.md
---

## Beschreibung



Rendert einen PDF-Bericht aus einer Typst-Vorlage, gefüllt mit Daten aus einer oder mehreren PlaidCloud-Tabellen. Verwenden Sie ihn für formelle, formatierte Berichte – Rechnungen, Finanzberichte, behördliche Meldungen, Zusammenfassungen im Corporate Design.

Die Vorlage ist ein Ordner im Reports-Git-Repository des Workspace. Sie definiert das Layout (Seitengröße, Schriftarten, fester Text, Platzierung von Tabellen); die Eingabetabellen liefern die variablen Daten. Vergleichen Sie mit [Reports Batch](/de/reference/workflow-steps/reports/reports-batch/), wenn eine Vorlage viele Berichte erzeugen soll (zum Beispiel einen pro Kunde).

Wählen Sie auf der Registerkarte **Ausgabe** unter **Berichtsvorlage** eine Vorlage aus, oder wählen Sie **Neue Vorlage…**, um mit einer Starter-Vorlage zu beginnen. **Vorlage bearbeiten** öffnet den Editor mit Vorschau, Testrendering und Versionsverlauf. Wie Sie Vorlagen schreiben, steht im [Report Developer Guide](/de/reference/workflow-steps/reports/typst-templates/), und welche Daten der Schritt übergibt, in [What a Template Receives](/de/reference/workflow-steps/reports/typst-templates/what-a-template-receives/).

Eine Datei, die die Vorlage liest und die nicht vorhanden ist, löst eine Warnung aus, keinen Fehler: Der Schritt rendert, was er kann, und endet mit einer Warnung, die den Pfad nennt. Auch eine Vorlage, die nicht vorhanden ist, löst eine Warnung aus, doch dann rendert der Schritt nichts. Ein Dateipfad, den die Vorlage erst während des Renderns bildet, wird auf dieselbe Weise ersetzt. Nur ein Pfad, den kein Datenträger aufnehmen kann, etwa ein zu langer Dateiname, bricht das Rendern ab, ebenso eine Vorlage, die im leeren Platzhalter einer Datendatei liest, als enthielte er Daten.


## Namen, die die Vorlage liest

Die Vorlage liest jede Quelle auf der Registerkarte **Quelle** und jede Konstante unter **Berichtskonstanten (feste Werte)** über ihren Namen. Neue Quellen heißen `new_source`, `new_source_2` usw.; die Vorlage kann sie unverändert lesen. Benennen Sie sie um, damit der Name ihren Inhalt beschreibt.

Die Filter und Spaltenausdrücke einer Quelle können auch eine Konstante in geschweiften Klammern nennen, nach denselben Regeln wie eine Batch-Spalte. Siehe [Die Werte einer Zeile in Filtern und Ausdrücken verwenden](/de/reference/workflow-steps/reports/reports-batch/#die-werte-einer-zeile-in-filtern-und-ausdrücken-verwenden).


## Was beim Speichern geprüft wird

Jeder Quell- und Konstantenname muss:

- **Angegeben sein** – ein leerer Name wird abgelehnt.
- **Eindeutig sein** – zwei Quellen, zwei Konstanten oder eine Quelle und eine Konstante dürfen keinen gemeinsamen Namen haben, weil die Vorlage nur eine davon sehen würde: *Source name 'sales' is also a constant name; rename one of them.*
- **Von der Vorlage lesbar sein** – Buchstaben, Ziffern und Unterstriche, beginnend mit einem Buchstaben oder Unterstrich: *Constant name 'fiscal year' can't be read by the template: use letters, digits and underscores, starting with a letter or underscore.*
- **Kein von der Vorlage reserviertes Wort sein** – `True`, `False`, `None`, `true`, `false`, `none`, `not` und `self` werden als etwas anderes als Ihre Daten gelesen: *Source name 'self' is a word the template reserves, so it can't be read as a name.*


## Was eine Vorlage nicht ausführen kann

Eine Vorlage wird in einem eigenen privaten Ordner gezeichnet und kann daher nicht über ihren Bericht hinausgreifen: Sie liest nur Dateien im Reports-Repository des Workspace, kann keine Datei schreiben und kein Paket herunterladen. Geladen wird nur, was PlaidCloud mitliefert, etwa das Barcode-Paket hinter `qr` und `barcode`.

Eine Datei, die die Vorlage anfordert und die nicht im Repository liegt, oder ein Pfad, den kein Datenträger aufnehmen kann, löst eine Warnung aus, die ihn nennt, und es wird ein leerer Platzhalter verwendet. Siehe [Template Files in Git](/de/reference/workflow-steps/reports/typst-templates/files-in-git/#importe-bilder-und-datendateien).

## Jede Ausführung ersetzt das letzte PDF

Bevor ein Bericht gerendert wird, entfernt der Schritt die Datei, die die letzte Ausführung am selben Pfad hinterlassen hat. Ein Bericht, der fehlschlägt oder gar nicht erst startet, hinterlässt kein altes PDF, das ein späterer Schritt als das dieser Ausführung zustellen könnte. Eine Datei, die sich nicht entfernen lässt, wird von der neuen überschrieben. [Reports Batch](/de/reference/workflow-steps/reports/reports-batch/) verfährt für jede Zeile ebenso.

Auch ein Schritt, der keine Vorlage rendern kann, entfernt die alte Datei: weil keine ausgewählt ist, weil ihr Pfad mit den Variablen dieser Ausführung nicht aufgelöst werden kann, weil sie keine Typst-Vorlage ist oder weil sie nicht im Repository liegt. Der Schritt rendert nichts und endet mit einer Warnung. Da kein neues PDF sie überschreibt, schlägt der Schritt fehl, wenn sich eine alte Datei nicht entfernen lässt.

## Wenn die Ausführung vorzeitig endet

Endet die Ausführung des Schritts, bevor sie abgeschlossen ist, und endet auch beim erneuten Versuch vorzeitig, etwa weil der Arbeitsspeicher nicht ausreichte, nennt der Fehler den Grund, wie bei [Reports Batch](/de/reference/workflow-steps/reports/reports-batch/#wenn-eine-zeile-fehlschlägt).


## Beispiele

Noch keine Beispiele ...
