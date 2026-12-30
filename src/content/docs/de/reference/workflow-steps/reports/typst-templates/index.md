---
title: Berichts-Entwicklerhandbuch
description: Schreiben Sie eine Typst-Vorlage für einen Report-Single- oder Reports-Batch-Schritt, halten Sie sie im Berichts-Git-Repository Ihres Workspace und zeichnen Sie sie mit der Berichtsbibliothek und dem Design von PlaidCloud.
sidebar:
  order: 3
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/workflow-steps/reports/typst-templates/index.md
---

Ein Schritt [Report Single](/de/reference/workflow-steps/reports/report-single/) oder [Reports Batch](/de/reference/workflow-steps/reports/reports-batch/) rendert jedes PDF aus einer Vorlage, die in [Typst](https://typst.app/) geschrieben ist, einer Auszeichnungssprache für Dokumente. Die Vorlage ist ein Ordner im **reports**-Git-Repository Ihres Workspace, sodass jedes Speichern eine Version ist, die Sie vergleichen und wiederherstellen können.

Dieses Handbuch behandelt nur, was PlaidCloud hinzufügt: den Editor, die Daten, die eine Vorlage erhält, die Dateien in Git, das Design des Workspace und die Bibliothek `/plaid/v1`. PlaidCloud rendert mit Typst 0.15.1. Für die Sprache selbst verwenden Sie die eigene Dokumentation von Typst: das [Tutorial](https://typst.app/docs/tutorial/), die [Referenz](https://typst.app/docs/reference/) und die Seiten zu [Scripting](https://typst.app/docs/reference/scripting/) und [Tabellen](https://typst.app/docs/reference/model/table/). Die Website von Typst zeigt die neueste Version; wenn eine Seite dort nicht mit dem übereinstimmt, was Sie sehen, lesen Sie das [Änderungsprotokoll](https://typst.app/docs/changelog/0.15.1/).

- [What a Template Receives](/de/reference/workflow-steps/reports/typst-templates/what-a-template-receives/) — `data`, Variablen, Konstanten und die Zeilenauswahl.
- [Template Files in Git](/de/reference/workflow-steps/reports/typst-templates/files-in-git/) — der Ordner, Importe, Bilder, Verlauf und wer speichern darf.
- [The Workspace Theme](/de/reference/workflow-steps/reports/typst-templates/workspace-theme/) — Logo, Farben, Schriftarten, Papier und Fußzeile.
- [The Report Library](/de/reference/workflow-steps/reports/typst-templates/library-reference/) — Formatierung, Seitenelemente, `keep-table`, `qr`, `barcode` und Diagramme.
- [Fonts, Limits and Warnings](/de/reference/workflow-steps/reports/typst-templates/fonts-limits-and-warnings/) — was der Renderer hat, wo er aufhört und was jede Warnung bedeutet.
- [Report Cookbook](/de/reference/workflow-steps/reports/typst-templates/cookbook/) — ein Rezept für jeden Starter.

Eine Datei, die die Vorlage liest und die nicht vorhanden ist, ist eine Warnung, kein Fehler: Der Schritt rendert, was möglich ist, und endet mit einer Warnung, die den Pfad nennt. Auch eine Vorlage, die nicht vorhanden ist, ist eine Warnung, doch dann rendert der Schritt nichts. Ein Dateipfad, den die Vorlage erst während des Renderns bildet, etwa aus einem Feld, wird auf dieselbe Weise ersetzt. Nur ein Pfad, den kein Datenträger aufnehmen kann, etwa ein zu langer Dateiname, bricht das Rendern ab, ebenso eine Vorlage, die im leeren Platzhalter einer fehlenden Datendatei liest, als enthielte er Daten. Ein Fehler in der Vorlage selbst, etwa ein falsch geschriebenes Feld, ist ein Fehler und wird im Editor mit seiner Zeile angezeigt.

## Erste Schritte

1. Öffnen Sie in einem Report-Single- oder Reports-Batch-Schritt die Registerkarte **Ausgabe**. Die Gruppe **Berichtsvorlage** enthält die Liste **Berichtsvorlage** mit **Vorlage bearbeiten** und **Neue Vorlage…** daneben.
2. Wählen Sie **Neue Vorlage…**. Die Schaltfläche ist deaktiviert, mit dem Tooltip *Changing report templates needs permission to contribute to the workspace's Git.*, wenn Sie diese Berechtigung nicht haben.
3. Wählen Sie unter **Neue Berichtsvorlage** unter **Starten mit** einen Starter, geben Sie in **Ordner im Berichts-Repository des Arbeitsbereichs** den zu erstellenden Ordner ein und wählen Sie **Erstellen und öffnen**. Der Dialog zeigt die Datei, die er erstellen wird, als *Will create statement/main.typ*. Ein Ordner, der bereits eine beliebige Datei enthält, fragt zuerst *statement already holds a template. Replace it?*, und **Ersetzen** löscht seine anderen Dateien.
4. Bearbeiten Sie `main.typ`. Die Vorschau wird einen Moment nach Ihrem letzten Tastendruck neu gezeichnet; **Vorschau aktualisieren** zeichnet sofort neu.
5. Wählen Sie **Speichern**, um die geänderten Dateien in einer Version unter Ihrem Namen zu committen.
6. Wählen Sie **Testrendering**, um ein echtes PDF herunterzuladen, oder **Test an mich senden**, um es an sich selbst zu mailen.
7. Wählen Sie zurück im Schritt den Ordner unter **Berichtsvorlage**.

### Starter

Jeder Starter außer **Aus den Daten dieses Schritts** verwendet das Design des Workspace, sodass Logo, Farben und Fußzeile bereits stimmen; **Bezeichnung** übernimmt nur die Schriftarten und Farben des Designs, weil ein Etikett eine eigene kleine Seite ist. Die Karte jedes Starters im Dialog, außer **Aus den Daten dieses Schritts**, die ihr Symbol behält, zeigt seine erste Seite, gezeichnet mit Beispieldaten im Design Ihres Workspace, und eine Änderung des Designs zeichnet sie neu. [The Report Cookbook](/de/reference/workflow-steps/reports/typst-templates/cookbook/) zeigt die Idee hinter jedem.

| Starter | Was er Ihnen gibt |
|---|---|
| **Kontoauszug** | Ein Kunde pro PDF: Positionen, Saldo, Konditionen. |
| **Rechnung** | Rechnungsempfänger, Positionen, Steuer und fälliger Gesamtbetrag. |
| **Brief** | Briefkopf, Adressblock, zusammengeführte Absätze. |
| **Tabellenbericht** | Eine Tabelle mit Titel, die ihre Kopfzeile auf jeder Seite wiederholt. |
| **Deckblatt** | Eine Titelseite, die jedem Paket vorangestellt werden kann. |
| **Managementbericht** | Ein Deckblatt, dann eine Übersichtstabelle für jeden Abschnitt der Daten, mit einem Balkendiagramm unter jeder Tabelle, die eine Zahlenspalte und eine Textspalte hat. |
| **Bezeichnung** | Ein Etikett von 100 × 60 mm für jede Zeile, mit Text und einem Barcode. |
| **Leer** | Das Design, eine Überschrift und eine Zeile, die zeigt, wie Sie ein Feld lesen. |
| **Aus den Daten dieses Schritts** | Legt jedes Feld der Daten des Schritts als ersten Entwurf aus, auf einer eigenen A4-Seite mit 2 cm Rändern. |

**Aus den Daten dieses Schritts** erscheint nur, wenn Sie den Dialog aus einem Schritt öffnen, weil er die Quellen, Variablen und Konstanten dieses Schritts liest.

### Eine Vorlage öffnen oder eintippen

**Vorlage bearbeiten** öffnet die Vorlage, die die Liste zeigt. Der erste Eintrag der Liste **Berichtsvorlage** ist leer und lautet *Vorlage auswählen*; die Einträge danach sind die Ordner im Berichts-Repository, die eine `main.typ` enthalten. **Pfad eingeben…** öffnet **Vorlagenpfad**, wo Sie den Ordner der Vorlage oder ihre Hauptdatei eingeben, etwa `statement/main.typ`, und **Diesen Pfad verwenden** wählen. Ein Pfad kann `{name}`-Variablen enthalten, die beim Ausführen des Schritts gefüllt werden, zum Beispiel `{year}/statement`. Ein solcher Pfad ist keine einzelne Vorlage, daher bittet **Vorlage bearbeiten** Sie, den Ordner zu bearbeiten, zu dem er aufgelöst wird.

## Der Editor

Das Fenster **Berichtsvorlage** enthält Ihre Dateien, die Felder des Schritts, eine Vorschau und die gefundenen Probleme.

| Teil | Was er tut |
|---|---|
| **Speichern**, **Verlauf** | **Speichern** committet die geänderten Dateien. [**Verlauf**](/de/reference/workflow-steps/reports/typst-templates/files-in-git/#verlauf-vergleichen-und-wiederherstellen) listet Versionen auf. |
| **Testrendering**, **Test an mich senden** | Rendern die Daten des Schritts in ein PDF, das Sie herunterladen oder nur an Sie mailen. |
| **Design des Arbeitsbereichs** | Öffnet den [Design-Editor](/de/reference/workflow-steps/reports/typst-templates/workspace-theme/). |
| **Einfügen** | Fügt am Cursor ein Snippet ein, auch mit Alt+I zu öffnen: **QR-Code**, **Barcode**, **Diagramm** (**Balkendiagramm**, **Liniendiagramm**, **Kreisdiagramm**, **Ringdiagramm** oder **Sparkline**), **Summentabelle** oder **Kopf- und Fußzeile**. Ein Snippet liest die Felder des Schritts, wenn dieser welche hat; ein Code übernimmt das erste Feld, das wie ein Link oder eine ID aussieht, und sonst das erste Feld. |
| **Dateien** | Der Ordner der Vorlage, mit **Neue Datei**, **Bild hochladen** und **Herunterladen**. Die Dateien des Designs des Workspace werden ebenfalls aufgelistet, als *_theme/theme.json (workspace theme)*. **Herunterladen** bietet **Vorlage und Beispieldaten (.zip)** an: den gespeicherten Ordner mit der Bibliothek `plaid/v1` und `sample.json`, sodass er sich mit dem Standard-Typst-Kommandozeilenwerkzeug kompilieren lässt. |
| **Felder** | Die Quellen, **Variablen** und **Konstanten** des Schritts, mit **Felder durchsuchen**. Klicken Sie auf ein Feld, um es an der Cursorposition einzufügen. |
| **Vorschau** | Die ersten Seiten des Renderings, mit der Zeilenauswahl. *Mit dem aktuellen Compiler geprüft* erscheint neben dem Titel, wenn das Rendering keinen Fehler hatte, und beim Daraufzeigen erscheint die Typst-Version. |
| **Probleme und Warnungen** | Eine Zeile pro Problem, mit seiner **Art** (**Fehler** oder **Warnung**), seinem **Speicherort** und seiner **Nachricht**. Öffnen Sie eine Zeile, um zu ihrer Stelle in der Datei zu springen. **Mit Weave beheben** wirkt auf den ausgewählten Fehler. |

### Mit Weave beheben

Wählen Sie unter **Probleme und Warnungen** einen Fehler aus und dann **Mit Weave beheben**. Weave erhält die Datei auf dem Bildschirm und den Fehler, und seine korrigierte Datei ersetzt den Text des Editors als ein Rückgängig-Schritt, mit einem Hinweis, der die Änderung erklärt. Es wird nichts gespeichert: Prüfen Sie die Änderung und wählen Sie dann **Speichern**. Die Schaltfläche funktioniert nur für einen Fehler in der geöffneten Datei, nicht für eine Warnung, und erfordert die Berechtigung, die **Speichern** erfordert. Bearbeiten Sie die Datei, während Weave arbeitet, wird seine Korrektur nicht angewendet. *Weave ist in diesem Arbeitsbereich nicht verfügbar.* erscheint, wenn der Workspace kein Weave hat; jeder andere Fehler, etwa ausgeschaltete KI-Funktionen, ein Ausgabenlimit oder ein Anbieterfehler, zeigt *Weave konnte diese Datei nicht beheben.*

### Vorschau, Testrendering und Test an mich senden

Alle drei führen Ihre ungespeicherten Änderungen aus und lesen die eigenen Einstellungen des Schritts so, wie sie im Formular stehen, gespeichert oder nicht.

- Die Vorschau zeichnet bis zu fünf Seiten, mit *Showing the first 3 of 12 pages.*, wenn es mehr gibt.
- **Testrendering** rendert ein echtes PDF und lädt es herunter. Es wird nichts in ein Dokumentenkonto geschrieben.
- **Test an mich senden** rendert die Zeile so, wie der Schritt es tun wird, und mailt das PDF nur an Sie, an die Adresse Ihres PlaidCloud-Kontos. Der Betreff lautet *Test: statement, row 1*, und die Warnungen sind in der E-Mail aufgelistet. Ohne E-Mail-Adresse in Ihrem Konto wird es abgelehnt.

Die Vorschau, **Testrendering** und **Test an mich senden** lesen die ersten 100 Zeilen jeder Tabelle und enden am interaktiven Zeitlimit unter [Fonts, Limits and Warnings](/de/reference/workflow-steps/reports/typst-templates/fonts-limits-and-warnings/#grenzen). Eine Ausführung des Schritts liest jede Zeile.

### Speichern

**Speichern** committet jede geänderte Datei als eine Version. Es wird mit *The template changed since you opened it.* abgelehnt, wenn jemand den Ordner nach dem Öffnen gespeichert hat. Die Warnung bietet dann **Neu laden, meine Änderungen behalten** an, was deren Version liest und behält Ihre Änderungen im Editor. Ein Speichern umfasst höchstens 200 Dateien und 5 MB.
