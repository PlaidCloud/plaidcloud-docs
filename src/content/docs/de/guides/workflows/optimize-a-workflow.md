---
title: Einen Workflow optimieren
description: Prüfen Sie vorgeschlagene Änderungen an einem erweiterten Workflow auf seiner Arbeitsfläche, sehen Sie sich das Ergebnis und seine Zeitachse der Ausführung in der Vorschau an, übernehmen Sie die gewünschten Änderungen, nachdem sie an Ihren Daten geprüft wurden, und machen Sie sie später rückgängig.
sidebar:
  order: 19.6
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/guides/workflows/optimize-a-workflow.md
---

**Optimieren** prüft einen erweiterten Workflow und schlägt Änderungen vor, die ihn schneller ausführen. Sie prüfen jede Änderung auf der Arbeitsfläche des Workflows, bevor etwas geschieht, wählen die gewünschten aus und können das Ergebnis später rückgängig machen.

Die Optimierung funktioniert bei erweiterten (DAG-)Workflows. Bei einem Standard-Workflow bietet Optimieren an, ihn zuerst zu konvertieren; siehe [Einen Standard-Workflow optimieren](#einen-standard-workflow-optimieren). Sie benötigen Schreibzugriff auf den Workflow.

## Einen Workflow optimieren

1. Öffnen Sie die Arbeitsfläche des Workflows und wählen Sie in der Symbolleiste **Optimieren**, oder wählen Sie für den Workflow in der Liste **Workflows** **Optimieren…**. Sind Änderungen standardmäßig angehakt, zeigt die Schaltfläche in der Symbolleiste ihre Anzahl und die eingesparte Zeit, etwa **Optimieren (4, spart 11s)**.
2. Neben der Arbeitsfläche öffnet sich das Fenster **Optimieren** mit der **Zeitachse der Ausführung** darunter. Die Kopfzeile des Fensters zeigt das Ergebnis der angehakten Änderungen, etwa *12s → 7,2s pro Ausführung*, und die Zeile darunter die Anzahl der Schritte, etwa *34 Schritte → 30 Schritte · bis zu 6 gleichzeitig (vorher 3)*.
3. Prüfen Sie die Änderungen, die unter [Die Vorschläge prüfen](#die-vorschläge-prüfen) beschrieben sind.
4. Wählen Sie **N Änderungen übernehmen**, oder **Abbrechen**, um das Fenster zu verlassen, ohne etwas zu ändern.

Gibt es im Workflow nichts mehr zu verbessern, steht im Fenster *Dieser Workflow ist bereits so schnell, wie der Optimierer ihn machen kann.* Ist der Workflow gesperrt, wird er ausgeführt oder enthalten seine Abhängigkeiten einen Zyklus, sagt das Fenster dies und bietet nur **Schließen** an. Ein Workflow kann auch nicht optimiert werden, wenn Ihr Workspace keine Wiederherstellungspunkte hat, weil jede Optimierung zuerst als einer gespeichert wird.

## Die Vorschläge prüfen

Die Änderungen sind nach Art gruppiert. Jede hat ein Kontrollkästchen, eine Überschrift, den Grund für den Vorschlag und ihre Bedeutung für den Workflow sowie die Zeit oder die Anzahl der Schritte, die sie spart, etwa *−3,0s* oder *−2 Schritte*. Zeigen Sie auf eine Änderung, um ihre Schritte auf der Arbeitsfläche hervorzuheben.

- **Aktuell** und **Optimiert** schalten die Arbeitsfläche zwischen dem Workflow, wie er ist, und dem Workflow mit den angehakten Änderungen um. Unter **Optimiert** zeigen Schritte, die eine Änderung ändert, **Geändert**, Schritte, die sie ausschaltet, **Deaktiviert**, und ein Schritt, den sie entfernt, ist dort umrandet, wo er war. In beiden Ansichten sind die Schritte auf dem aktuellen kritischen Pfad des Workflows, die bestimmen, wie lange eine Ausführung dauert, hervorgehoben.
- Die **Zeitachse der Ausführung** zeichnet mit den angehakten Änderungen, wann jeder Schritt beginnt und endet, und die Gesamtzeit im Vergleich zu vorher. Die Zeiten werden aus dem Durchschnitt jedes Schritts in den letzten Ausführungen geschätzt. Hat noch nicht jeder Schritt einen Ausführungsverlauf, steht im Fenster und in der Zeitachse *Nicht für jeden Schritt gibt es schon einen Ausführungsverlauf, daher werden keine Zeiten angezeigt.*
- **Alle auswählen** und **Leeren** haken alle Änderungen an oder ab. Ist nichts angehakt, steht in der Kopfzeile *Nichts ist ausgewählt, daher bleibt der Workflow unverändert.*
- Benötigt eine Änderung eine andere, wird beim Anhaken auch die benötigte angehakt, und beim Abhaken einer Änderung werden auch die Änderungen abgehakt, die sie benötigen.

### Die Arten von Änderungen

| Gruppe | Was sie bewirkt |
|---|---|
| **Gleichzeitig ausführen** | Entfernt Verbindungen, die nichts erfordert, sodass Schritte, die unterschiedliche Tabellen verwenden, parallel ausgeführt werden. Ein Schritt wartet nicht mehr auf nicht verwandte Schritte, auch nicht auf solche, die fehlschlagen, und eine Teilausführung nach Schrittbereich folgt den neuen Verbindungen. Der Server begrenzt weiterhin, wie viele Schritte gleichzeitig laufen. |
| **Reihenfolge korrigieren** | Fügt eine Verbindung hinzu, wo ein Schritt eine Tabelle oder Datei füllt, die ein anderer Schritt verwendet, aber nichts den Leser warten lässt. Standardmäßig angehakt. |
| **Parallele Importe und Exporte** | Dasselbe für Dateischritte, die unterschiedliche Dateien verwenden. |
| **Extraktionsschritte zusammenführen** | Führt eine Kette von Schritten vom Typ **Extract Data** zu einem Schritt zusammen. |
| **Vereinigungen zusammenführen** | Führt gestapelte Vereinigungen zu einer zusammen. |
| **Extraktion in den lesenden Schritt integrieren** | Verlagert den Filter und die Spaltenauswahl eines Extraktionsschritts in den Join, die Vereinigung oder das Lookup, die ihn lesen, sodass die Tabelle dazwischen nicht mehr geschrieben wird. |
| **Doppelte Schritte entfernen** | Entfernt einen Schritt, der einen anderen exakt wiederholt; die Schritte, die seine Tabelle lesen, lesen stattdessen die Tabelle des anderen Schritts. |
| **Filter früher anwenden** | Verlagert einen Filterschritt, der die Ausgabe eines Joins liest, auf eine Eingabe des Joins, sodass weniger Zeilen verbunden werden; der Filterschritt entfällt. |
| **Ungenutzte Schritte deaktivieren** | Schaltet einen Schritt aus, wenn nichts im Projekt die Tabelle liest, die er schreibt, und weitere Schritte nach ihm ausgeführt werden. Der Schritt wird deaktiviert, nicht gelöscht, und **Optimierung rückgängig machen** schaltet ihn wieder ein. Standardmäßig nicht angehakt. |

Eine Änderung, die Arbeit spart, die Ausführung aber verlängern würde, ist standardmäßig nicht angehakt und nennt, um wie viel sie die Ausführung verlängert.

## Schritte, die ihren Platz behalten

Am Ende der Liste nennt **N Schritte behalten ihren Platz, und warum** jeden Schritt, den keine Änderung berührt, samt Grund, etwa dass der Schritt nur ausgeführt wird, wenn seine Bedingungen erfüllt sind, deaktiviert ist, einen Haltepunkt hat, eine Ansicht liest oder zu einem Ausführungscontainer gehört. **Schritte anzeigen** wählt den Schritt auf der Arbeitsfläche aus.

## Prüfen und übernehmen

Wählen Sie **N Änderungen übernehmen**. Zuerst wird ein Wiederherstellungspunkt gespeichert. Die Änderungen, die Schritte zusammenführen, integrieren, entfernen oder verschieben, werden vor der Übernahme an Ihren aktuellen Daten geprüft: Die Optimierung führt die ursprünglichen Schritte und den neuen Schritt mit Zwischenkopien der Tabellen aus und vergleicht die Ergebnisse Zeile für Zeile. Eine Änderung, die ihre Prüfung nicht besteht, wird nicht übernommen: Ihre Ergebnisse weichen ab, oder sie lässt sich an Ihren aktuellen Daten nicht prüfen, zum Beispiel weil eine gelesene Tabelle keine Zeilen hat oder zu groß ist, die Schritte keine Zeilen schreiben oder die Prüfung fehlschlägt oder länger als 30 Minuten dauert. Während die Übernahme läuft, zeigt eine solche Änderung **Ergebnisse wichen ab**; danach steht sie mit der Begründung unter **Nicht angewendet**. Ihr Workflow und seine Tabellen werden während der Prüfung nicht angetastet, und die Zwischenkopien werden danach entfernt. Eine Änderung an einer Tabelle, die der Sicherheit auf Zeilenebene unterliegt, wird nicht angeboten.

Das Fenster zeigt den Fortschritt jeder Änderung und eine Zeile wie *Überprüfung (3 von 6 Ausführungen)…*, *Ergebnisse werden verglichen…* oder *Wird angewendet…*. Eine Änderung wartet als **Wartet auf Prüfung**, zeigt dann **Prüfung anhand aktueller Daten**, **Geprüft** und **Angewendet**.

Nach Abschluss zeigt das Fenster **Optimierung abgeschlossen** mit den Änderungen, die **Angewendet** wurden, und der Zeilenanzahl, an der jede verifiziert wurde, sowie den Änderungen, die **Nicht angewendet** wurden. Änderungen, die nur angewendet wurden, weil eine andere sie benötigt, werden ebenfalls aufgelistet. Eine Änderung, die nicht angewendet wurde, weil eine von ihr benötigte Änderung ihre Prüfung nicht bestanden hat, wird gesondert gezählt. Schlägt die Anwendung fehl, wird der Workflow in den Zustand davor zurückversetzt.

Wenn Sie die Prüfung öffnen, nachdem der Workflow ausgeführt wurde, zeigt eine Karte **Erste optimierte Ausführung** und wie viel schneller er als der Durchschnitt davor war.

## Wenn sich der Workflow während einer Prüfung ändert

Solange das Fenster Änderungen anbietet, sind die Arbeitsfläche und die geöffneten Schrittformulare des Workflows schreibgeschützt, sodass Sie übernehmen, was Sie geprüft haben. Alles, was den Workflow bearbeiten oder einen Schritt ausführen würde, etwa das Bearbeiten, Duplizieren, Löschen, Deaktivieren, Einfügen oder Ausführen eines Schritts, ist ausgegraut oder wird mit *Verlassen Sie die Optimierungsprüfung, um den Workflow zu bearbeiten.* abgelehnt. Auch die Steuerelemente zum Ausführen des Workflows sind deaktiviert. Ein Schrittformular, das aus einer anderen Liste geöffnet wurde, zeigt dieselbe Meldung und lässt sich nicht speichern, bis Sie die Prüfung schließen. Schließen Sie das Fenster mit **Abbrechen** oder **Schließen**, um wieder zu bearbeiten.

Wird der Workflow oder einer seiner Schritte auf andere Weise geändert, während die Prüfung offen ist, etwa von jemand anderem, wird das Übernehmen abgelehnt, die Vorschläge werden erneut geprüft, und Sie sehen *Der Workflow wurde geändert, daher wurden die Vorschläge erneut geprüft.* Änderungen, die nicht mehr vorgeschlagen werden, werden aufgelistet, Ihre Haken bleiben, und eine neue Änderung ist mit **Neu vorgeschlagen** gekennzeichnet und nicht angehakt.

Beginnt die Ausführung des Workflows, wartet das Fenster das Ende der Ausführung ab und prüft die Vorschläge dann erneut.

## Eine Optimierung rückgängig machen

Wählen Sie **Optimierung rückgängig machen** in den Ergebnissen des Fensters, in der Symbolleiste der Arbeitsfläche oder in der Liste **Workflows** als **Optimierung rückgängig machen…**. Bestätigen Sie, und die Schritte, Einstellungen und das Layout des Workflows kehren in den Zustand vor der Optimierung zurück. Änderungen, die Sie seitdem am Workflow vorgenommen haben, gehen verloren. **Optimierung rückgängig machen** in der Symbolleiste der Arbeitsfläche ist deaktiviert, solange eine Prüfung offen ist.

## Einen Standard-Workflow optimieren

Bei einem Standard-Workflow bietet die Liste **Workflows** anstelle von **Optimieren…** die Aktion **In Erweitert konvertieren und optimieren…** an. Wählen Sie **Konvertieren und optimieren**, um zu bestätigen. Ihre Schritte und Ihre Struktur bleiben erhalten, und die Prüfung öffnet sich, sobald er konvertiert ist. **Optimierung rückgängig machen** macht daraus keinen Standard-Workflow mehr.

## Optimieren über die API und KI-Assistenten

Die Optimierung ist auch über die REST-API und über das Tool `workflow_optimize` für KI-Assistenten verfügbar, mit denselben Schritten für Vorschau, Anwenden, Status und Rückgängigmachen.

## Nächste Schritte

- [Erweiterte Workflows](/de/guides/workflows/advanced-workflows/) – die Arbeitsfläche, Verbindungen und Ausführungssteuerung
- [Parallele Ausführung steuern](/de/guides/workflows/controlling-parallel-execution/) – Schritte gleichzeitig ausführen
- [Einen Workflow ausführen](/de/guides/workflows/run-a-workflow/) – einen Workflow von Anfang bis Ende ausführen
