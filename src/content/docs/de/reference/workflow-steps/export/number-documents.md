---
title: Belege nummerieren
description: Geben Sie jedem Beleg einer Tabelle seine Nummer aus einer lückenlosen Serie, geben Sie die Nummern fehlgeschlagener Belege frei oder geben Sie eine Serie an das System zurück, aus dem sie stammt.
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/workflow-steps/export/number-documents.md
---

## Beschreibung

**ERP: Belege nummerieren** gibt jedem Beleg einer Tabelle die nächste Nummer seiner Serie, ohne Lücken und ohne doppelt vergebene Nummer. Ein Beleg behält seine Nummer: Läuft derselbe Beleg erneut durch, in dieser oder einer späteren Ausführung, erhält er die Nummer, die er bereits hat. Verwenden Sie den Schritt vor dem Buchen, wenn die Belege Nummern brauchen, die das ERP nicht vergibt, etwa Rechnungsnummern, die lückenlos laufen müssen.

Eine Serie wird durch ihren Schlüssel im gesamten Workspace identifiziert, vergeben Sie die Schlüssel der Serien daher je Gesellschaft und Umgebung, etwa `PROD:1000`. Eine Serie gehört dem Projekt, das sie als Erstes mit einem Seed versieht oder aus ihr vergibt, freigibt oder zurücksetzt, und nur die Schritte dieses Projekts ändern sie:

- In einem anderen Projekt lässt der Schritt die Serie unverändert. Ihre Belege erhalten den Status `not_owned`, ein Seed dafür wird nicht angewendet, ein Zurücksetzen überspringt sie, und eine Warnung sagt, dass die Serie einem anderen Projekt gehört.
- Wird das Projekt gelöscht, dem eine Serie gehört, gehört sie dem nächsten Projekt, das sie verwendet. Eine Serie, die zurückgesetzt wird, gehört dem nächsten Projekt, das sie mit einem Seed versieht.
- Eine Serie, die vor dem Upgrade Ihres Workspaces auf diese Version angelegt wurde, gehört dem ersten Projekt, das sie nach dem Upgrade verwendet.

## Konfiguration

Die Registerkarte **Einstellungen** hat vier Abschnitte.

- **Was zu tun ist** — die **Aktion**: **Nummern vergeben**, **Nummern fehlgeschlagener Belege freigeben** oder **Serie zurücksetzen**.
- **Dokumente** — die **Tabelle** der Belege, ihre **Serienspalte** (`series_key`, wenn leer gelassen) und ihre **Dokumentspalte** (`document_key`, wenn leer gelassen). Ein Dokumentschlüssel identifiziert den Beleg über Ausführungen hinweg: Zeilen, die einen teilen, erhalten eine Nummer. Zeilen ohne Serie oder ohne Dokumentschlüssel werden weggelassen, mit einer Warnung, die sie zählt.
- **Seed** — die **Startwerttabelle** mit den Spalten `series_key` und `last_value`.
- **Ausgabe** — die **Ergebnistabelle** mit einer Zeile pro Beleg: `series_key`, `document_key`, `number` und `status`.

### Nummern vergeben

Jeder Beleg, der noch keine Nummer hat, erhält die nächste Nummer seiner Serie, in der Reihenfolge der Dokumentschlüssel. Ein Beleg, der bereits eine Nummer trägt, behält sie, mit dem Status `kept`; eine neue Nummer hat den Status `issued`.

Eine Serie beginnt mit einem Seed. Solange eine Serie keinen Seed hat, vergibt sie nichts: Ihre Belege erhalten den Status `not_seeded`, und eine Warnung sagt, dass die Serie einer Startwerttabelle hinzugefügt werden soll. In einer Startwerttabelle ist `last_value` die zuletzt vergebene Nummer, die erste vergebene Nummer ist also die darauf folgende, und `0` lässt die Serie bei 1 beginnen. Ein Seed bewegt eine Serie nur vorwärts:

- Eine Serie, die bereits über den Seed hinaus vergeben hat, bleibt, wo sie ist, mit einer Warnung.
- Ein Seed oberhalb des Stands der Serie hebt sie auf den Seed an, mit einer Warnung: Ein anderes System hat die Nummern dazwischen vergeben, und sie werden hier nie vergeben.

Eine Seed-Zeile ohne `last_value` oder mit einem Wert, der keine ganze Zahl ist, wird mit einer Warnung übersprungen, ebenso eine Serie, die mehr als einmal in der Startwerttabelle vorkommt.

### Nummern fehlgeschlagener Belege freigeben

Das Freigeben nimmt die Nummern von Belegen zurück, die fehlgeschlagen sind und nicht erneut vorgelegt werden, sodass die nächsten vergebenen Belege sie wiederverwenden. Nur das Ende einer Serie kann zurückgenommen werden:

- Von den Belegen der Tabelle wird der freigegeben, der die letzte Nummer der Serie trägt, mit dem Status `released`, dann der mit der Nummer darunter und so weiter abwärts, solange jeder die letzte noch verbliebene Nummer trägt.
- Eine Nummer unterhalb der Nummer eines anderen Belegs bleibt bei ihrem Beleg, mit dem Status `not_tail`, und eine Warnung zählt diese Belege. Wird dieser Beleg erneut vorgelegt, verwendet er seine Nummer wieder; wird er nie wieder vorgelegt, ist seine Nummer eine Lücke.
- Eine Nummer auf oder unter dem Seed der Serie wird nie freigegeben.
- Ein Beleg ohne Nummer hat den Status `not_issued`.
- Wenn die letzte Nummer der Serie [möglicherweise gebucht wurde](#nummern-die-möglicherweise-gebucht-wurden), wird sie nicht freigegeben: Ihr Beleg behält sie, mit dem Status `posted`, und eine Warnung zählt sie. Die Belege darunter behalten ihre Nummern, mit dem Status `not_tail`.

Geben Sie bei jeder Ausführung des Schritts dieselben Belege frei: Eine Nummer, die blieb, weil andere nach ihr Nummern trugen, wird freigegeben, sobald diese freigegeben sind. Geben Sie nie einen Beleg frei, der möglicherweise noch gebucht wurde, oder einen, der einmal fehlschlug und später gebucht wurde. Das Freigeben liest die Startwerttabelle nicht.

### Serie zurücksetzen

Das Zurücksetzen gibt eine Serie an das System zurück, aus dem sie stammt. Es liest nur die **Startwerttabelle**, in der `last_value` die höchste Nummer ist, die gebucht wurde. Jede Nummer darüber wird für ungültig erklärt, mit dem Status `voided`, sofern sie nicht [möglicherweise gebucht wurde](#nummern-die-möglicherweise-gebucht-wurden), und die Serie wird entfernt, sodass sie nichts vergibt, bis sie erneut einen Seed erhält. Die Nummern bis `last_value` bleiben erfasst.

Eine Nummer oberhalb von `last_value`, die [möglicherweise gebucht wurde](#nummern-die-möglicherweise-gebucht-wurden), wird nicht für ungültig erklärt: Sie bleibt mit dem Status `posted` erfasst, und jede andere Nummer darunter bleibt mit dem Status `kept`. Eine Warnung nennt die höchste behaltene Nummer, und das System, an das Sie die Serie zurückgeben, sollte danach weitermachen.

- Ein leeres `last_value` setzt die Serie auf ihren Seed zurück.
- Ein `last_value` unterhalb des Seeds der Serie wird mit einer Warnung übersprungen, weil der Seed nach der zuletzt gebuchten Nummer gesetzt oder angehoben wurde.
- Eine Serie, die dieser Workspace nicht hat, wird übersprungen.

Beenden Sie jede Ausführung, die die Serie verwendet, bevor Sie sie zurücksetzen.

### Nummern, die möglicherweise gebucht wurden

Das Freigeben und das Zurücksetzen behalten jede Nummer, die möglicherweise gebucht wurde, sodass keine Nummer je zweimal vergeben wird; eine Nummer, die behalten, aber nie gebucht wird, ist eine Lücke. Eine Nummer wurde möglicherweise gebucht, wenn eine Live-Buchung im [Buchungsregister](/de/guides/connections/posting-register/) sie trägt oder wenn nach der Vergabe der Nummer irgendwo im Workspace eine Live-Buchung ohne Nummer, die nicht abgelehnt wurde, geschrieben oder aktualisiert wurde.

Damit beim Freigeben und Zurücksetzen erkannt werden kann, welche Nummern gebucht wurden, behalten Sie die Spalten `series_key`, `number` und `document_key` der **Ergebnistabelle** dieses Schritts in der Tabelle, die der Schritt [Belege buchen](/de/reference/workflow-steps/export/post-documents/) liest. Jede seiner Buchungen trägt dann die Nummer ihres Belegs, und eine Live-Buchung wird abgelehnt, wenn diese Nummer dem Beleg nicht vergeben wurde (siehe [Nummerierte Belege](/de/guides/connections/post-documents/#nummerierte-belege)).

## Buchungsmodus

Der Schritt folgt dem [Buchungsmodus](/de/guides/workflows/run-a-workflow/#einen-buchungsmodus-wählen) der Ausführung:

- **Live** vergibt, gibt frei oder setzt tatsächlich zurück.
- **Simulieren** ermittelt dasselbe Ergebnis und behält nichts davon. Eine vergebene Nummer erscheint als `would_issue`, mit der Nummer, die eine Live-Ausführung vergeben würde, und eine Nummer, die eine Freigabe zurücknehmen würde, bleibt `kept`. Ein Zurücksetzen listet die Nummern, die es für ungültig erklären würde, als `voided` auf, und seine Warnung sagt, dass sie für ungültig erklärt würden. Warnungen darüber, was eine Live-Ausführung ändern würde, beginnen mit `Simulate:`.
- **Aus** überspringt den Schritt.

## Fehlende Tabellen

Eine **Tabelle** oder **Startwerttabelle**, die nicht vorhanden ist oder der eine der Spalten fehlt, die der Schritt liest, ist kein Fehler: Der Schritt überspringt sie mit einer Warnung, die sie nennt, und vergibt dafür nichts. Auch eine Tabelle ohne Belege endet mit einer Warnung.

## Verwandte Themen

- [Dokumente zustellen](/de/reference/workflow-steps/export/deliver-documents/) — nummerierte Belege per E-Mail senden oder in ein Dokumentenkonto kopieren, jeweils einmal.
- [Belege buchen](/de/reference/workflow-steps/export/post-documents/) — eine Tabelle mit Belegen in die ERP-Systeme buchen, die Sie eingerichtet haben.
- [Buchungsmodus wählen](/de/guides/workflows/run-a-workflow/#einen-buchungsmodus-wählen)
- [Export-Schritte](/de/reference/workflow-steps/export/)
