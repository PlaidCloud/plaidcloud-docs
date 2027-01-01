---
title: Reports Batch
description: Erzeugt aus einem PlaidCloud-Workflow-Schritt PDF-Berichte im Stapel, um mehrere Berichte aus Vorlagen mit unterschiedlichen Dateneingaben zu erstellen.
sidebar:
  order: 2
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/workflow-steps/reports/reports-batch.md
---

## Beschreibung



Rendert viele PDF-Berichte aus einer einzigen Typst-Vorlage, gesteuert durch eine Steuertabelle. Pro Zeile der Steuertabelle wird ein Bericht erzeugt, wobei die Spaltenwerte der jeweiligen Zeile als Parameter für das Rendering dieses Berichts dienen.

Typische Verwendung: Kundenkontoauszüge (ein PDF pro Kunde), Finanzberichte pro Einheit (ein PDF pro Geschäftseinheit), Rechnungen (ein PDF pro Auftrag). Vergleichen Sie mit [Report Single](/de/reference/workflow-steps/reports/report-single/) für die einmalige Berichtserstellung.

Die Vorlage ist ein Ordner im Reports-Git-Repository des Workspace. Wählen Sie auf der Registerkarte **Ausgabe** unter **Berichtsvorlage** eine aus, oder wählen Sie **Neue Vorlage…**, um mit einer Starter-Vorlage zu beginnen. **Vorlage bearbeiten** öffnet den Editor, in dem das Zeilenmenü jede Stapelzeile in der Vorschau zeigt. Wie Sie Vorlagen schreiben, steht im [Report Developer Guide](/de/reference/workflow-steps/reports/typst-templates/), und wie eine Stapelzeile die Vorlage erreicht, in [What a Template Receives](/de/reference/workflow-steps/reports/typst-templates/what-a-template-receives/#ein-bericht-pro-stapelzeile).

Eine Datei, die die Vorlage liest und die nicht vorhanden ist, löst eine Warnung aus, keinen Fehler: Jede Zeile rendert, was sie kann, und der Schritt endet mit einer Warnung, die den Pfad nennt. Auch eine Vorlage, die nicht vorhanden ist, löst eine Warnung aus, doch dann rendert der Schritt nichts. Ein Dateipfad, den die Vorlage erst während des Renderns bildet, wird auf dieselbe Weise ersetzt. Nur ein Pfad, den kein Datenträger aufnehmen kann, etwa ein zu langer Dateiname, bricht das Rendern ab, ebenso eine Vorlage, die im leeren Platzhalter einer Datendatei liest, als enthielte er Daten.


## Namen, die die Vorlage liest

Die Vorlage liest jede Quelle auf der Registerkarte **Spalten** und jede Zielspalte der Zuordnung **Datenquelle der Stapeldatensatzwerte** auf der Registerkarte **Quelle** über ihren Namen. Es gibt keinen Abschnitt für Konstanten: Jede Stapelzeile liefert die Werte der Vorlage für ihren Bericht. Neue Quellen heißen `new_source`, `new_source_2` usw.; die Vorlage kann sie unverändert lesen.


## Die Werte einer Zeile in Filtern und Ausdrücken verwenden

Die Filter und Spaltenausdrücke einer Quelle können eine Batch-Spalte in geschweiften Klammern nennen, damit jeder Bericht seine eigenen Zeilen liest, wie in `table.customer == "{customer}"`. Was ein Wert sein darf, hängt davon ab, wo sein Platzhalter steht:

- **Innerhalb von Anführungszeichen** kann er beliebiger Text sein, auch mit Anführungszeichen und Backslashes darin. Ein fehlender Wert (NULL) wird als das Wort `None` eingesetzt.
- **Außerhalb von Anführungszeichen** muss er eine einzelne Zahl in Python-Schreibweise sein (`5`, nicht `05` oder `5,000`), `True`, `False`, `None` oder eine Liste aus Texten und Zahlen. Ein fehlender Wert (NULL) wird als `None` eingesetzt, und ein leerer Text wird abgelehnt. Setzen Sie ein Datum und jeden anderen Text in Anführungszeichen.
- **Um eine Spalte über ihren Namen zu wählen**, schreiben Sie `get_column(table, "{measure}")`, nicht `table.{measure}`.

Eine Zeile mit einem Wert, der an seiner Stelle nicht stehen kann, schlägt mit einer Meldung fehl, die die Quelle, die Spalte und den Wert nennt. Die anderen Zeilen werden trotzdem gerendert.


## Was beim Speichern geprüft wird

Jeder Quell- und Stapelspaltenname muss angegeben, eindeutig und von der Vorlage lesbar sein – dieselben Regeln wie bei [Report Single](/de/reference/workflow-steps/reports/report-single/), mit Stapelspalten anstelle von Konstanten: *Batch column name 'unit id' can't be read by the template: use letters, digits and underscores, starting with a letter or underscore.*

Wird gespeichert, obwohl eine Stapelquelltabelle gewählt, die Stapelzuordnung aber leer ist, füllt der Schritt die Zuordnung aus dieser Tabelle, so wie es Populate täte.


## Was eine Vorlage nicht ausführen kann

Eine Vorlage liest nur Dateien im Reports-Repository des Workspace, kann keine Datei schreiben und kein Paket herunterladen, wie bei [Report Single](/de/reference/workflow-steps/reports/report-single/#was-eine-vorlage-nicht-ausführen-kann).


## Leere Stapeltabelle

Hat die Stapelquelltabelle keine Zeilen, wird der Schritt erfolgreich mit einer Warnung beendet, die die Stapeltabelle nennt, und es werden keine Berichte erzeugt.


## Wenn eine Zeile fehlschlägt

Schlägt der Bericht einer Zeile fehl, hindert das die übrigen Zeilen nicht daran, ihre PDFs zu rendern. Der Schritt endet dann mit einem Fehler, der jede fehlgeschlagene Zeile mit ihrer Zeilennummer, ihrem Dateinamen, sofern sich einer bilden lässt, und dem Grund nennt, etwa so: *1 report rows not rendered: row 3 (…): …; 2 report rows not rendered: row 14 (…): …; row 39 (…): …*. Der Schritt rendert den Stapel in Teilen, und jede Anzahl im Fehler bezieht sich auf einen Teil, nicht auf den ganzen Stapel. Die Zeilen sind ab 0 nummeriert, in der Reihenfolge, in der der Schritt die Stapeltabelle liest. Ein langer Fehler kann gekürzt werden und nennt dann möglicherweise nicht jede fehlgeschlagene Zeile.

Bevor der Bericht einer Zeile gerendert wird, entfernt der Schritt die Datei, die die letzte Ausführung dieser Zeile am selben Pfad hinterlassen hat, sodass eine Zeile, die fehlschlägt, kein altes PDF zurücklässt, das ein späterer Schritt als das dieser Ausführung ausliefern könnte. Gibt es keine Vorlage zum Rendern, wird die alte Datei jeder Zeile entfernt und nichts gerendert. Siehe [Jede Ausführung ersetzt das letzte PDF](/de/reference/workflow-steps/reports/report-single/#jede-ausführung-ersetzt-das-letzte-pdf).

Endet ein Teil der Ausführung, bevor er abgeschlossen ist, und endet auch beim erneuten Versuch vorzeitig, etwa weil der Arbeitsspeicher nicht ausreichte oder er nicht starten konnte, nennt der Fehler diesen Grund, bei zu wenig Arbeitsspeicher mit dem Speicherlimit. Er sagt außerdem, wie viele Zeilen dieser Teil der Ausführung gerade renderte, und nennt die Nummern der ersten bis zu drei davon. Für einige dieser Zeilen kann das PDF bereits vorliegen.


## Beispiele

Noch keine Beispiele ...
