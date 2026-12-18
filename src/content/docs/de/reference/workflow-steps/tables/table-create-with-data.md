---
title: Table Create with Data (Schritt)
description: Schreiben Sie eine kleine Tabelle, die Sie eintippen oder aus einer Tabellenkalkulation oder CSV-Text einfügen, ohne Dateiimport in einen PlaidCloud-Workflow-Schritt.
sidebar:
  order: 48
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/workflow-steps/tables/table-create-with-data.md
---

## Beschreibung

Der Schritt **Tabelle: Mit Daten erstellen** schreibt eine Tabelle aus Zeilen, die im Schritt selbst gespeichert sind. Verwenden Sie ihn für eine kleine Tabelle ohne Quelldatei, etwa eine Liste von Codes, eine Reihe von Sätzen oder eine Zuordnung. Jede Ausführung ersetzt die Zieltabelle, sowohl ihre Spalten als auch ihre Zeilen, und erstellt sie, falls sie nicht existiert.

Der Schritt fasst bis zu 500 Zeilen und 96 KB an Daten. Für eine größere Tabelle verwenden Sie einen Schritt [CSV importieren](/de/reference/workflow-steps/import/import-csv/) oder [Excel importieren](/de/reference/workflow-steps/import/import-excel/).

Jeder, der den Schritt öffnen kann, sieht seine Daten. Tragen Sie darin daher keine Passwörter oder personenbezogenen Daten ein.

## Ziel

**Zieltabelle** ist die Tabelle, die der Schritt schreibt. Es muss eine Tabelle sein, keine Ansicht.

## Spalten

Jede Zeile unter **Spalten** ist eine Spalte der Tabelle. Die Schaltflächen über der Liste sind **Spalte hinzufügen** und **Ausgewählte Spalten und ihre Daten entfernen**. Jede Spalte braucht unter **Spaltenname** einen eigenen Namen, und Namen, die sich nur in der Groß- und Kleinschreibung unterscheiden, gelten als derselbe Name.

**Datentyp** bestimmt, was die Zellen der Spalte enthalten dürfen:

| Datentyp | Was einzugeben ist |
| --- | --- |
| Text | Beliebiger Text. |
| Numerisch | Eine Zahl, etwa `-1234.56`, mit bis zu 28 Stellen vor dem Dezimaltrennzeichen. Sie wird auf 10 Dezimalstellen gerundet. |
| Währung | Ein Betrag, etwa `-1234.56`, mit bis zu 14 Stellen vor dem Dezimaltrennzeichen. Er wird auf 4 Dezimalstellen gerundet. |
| Ganzzahl | Eine ganze Zahl von -2147483648 bis 2147483647. |
| Big Integer | Eine ganze Zahl von -9223372036854775808 bis 9223372036854775807. |
| Boolean | `true` oder `false`. |
| Datum | Ein Datum, etwa `2026-12-31`. |
| Zeitstempel | Ein Datum mit Uhrzeit, etwa `2026-12-31 17:30:00`. |

Eine leere Zelle wird als NULL geschrieben.

## Daten

Füllen Sie die Zeilen unter **Daten** aus. Die Schaltflächen darüber sind **Zeile hinzufügen** und **Ausgewählte Zeilen entfernen**, und der Zähler rechts zeigt, wie viele der 500 Zeilen Sie verwendet haben.

Eine Zelle, die nicht zum Datentyp ihrer Spalte passt, wird markiert, und ihr Tooltip nennt, was einzugeben ist.

## Zeilen einfügen

1. Klicken Sie über den Zeilen auf **Einfügen…**.
2. Fügen Sie aus einer Tabellenkalkulation kopierte Zellen oder CSV-Text ein. Die Optionen werden passend zum Text gesetzt, und die Vorschau zeigt, was in den Schritt übernommen wird.
3. Ändern Sie eine Option, wenn die Vorschau nicht Ihren Erwartungen entspricht.
4. Klicken Sie auf **Übernehmen**.

| Option | Was sie bewirkt |
| --- | --- |
| Enthält Überschriften in der ersten Zeile | Liest die erste Zeile als Spaltennamen statt als Daten. |
| Datentypen erkennen | Legt den Datentyp jeder Spalte anhand der eingefügten Daten fest. Eine Spalte mit Codes mit führenden Nullen, etwa `007`, bleibt **Text**. Die Option ist zunächst aktiviert, wenn die eingefügten Daten die Spalten festlegen, und kann nicht zusammen mit **An die Zeilen anfügen** verwendet werden. |
| Vorhandene Zeilen | **Zeilen ersetzen** behält die Spalten des Schritts, **An die Zeilen anfügen** behält auch seine Zeilen, und **Spalten und Zeilen ersetzen** beginnt von vorn mit den eingefügten Daten. Wird angezeigt, wenn der Schritt Spalten hat. |
| Trennzeichen | Was die Zellen trennt. Wählen Sie **Keines (eine Spalte)**, wenn jede Zeile eine einzelne Zelle ist. |
| Dezimaltrennzeichen | Ob Zahlen als 1,234.56 oder 1.234,56 geschrieben werden. |
| Datumsformat | Ob der Tag oder der Monat zuerst steht. Wird angezeigt, wenn ein eingefügtes Datum nicht mit dem Jahr beginnt, und muss gewählt sein, bevor Sie auf **Übernehmen** klicken können. |

Wenn der Schritt bereits Spalten hat, gehen die eingefügten Zellen in die Spalten, die ihre Überschriften nennen. Groß- und Kleinschreibung, Leerzeichen und Satzzeichen spielen keine Rolle, sodass eine Überschrift *Cost Center* eine Spalte `cost_center` füllt. Eine eingefügte Spalte, deren Überschrift zu keiner passt, wird ausgelassen, und das Fenster nennt sie. Wenn das Eingefügte keine Überschriften hat oder keine davon eine Spalte nennt, gehen die Zellen nach Position hinein. Leerzeilen werden ausgelassen.

Währungszeichen, Tausendertrennzeichen und in Klammern geschriebene negative Beträge werden erkannt, sodass `(£1,234.50)` zu -1234.50 wird. Zellen, die danach immer noch nicht zum Datentyp ihrer Spalte passen, werden in der Vorschau und dann im Schritt markiert, damit Sie sie korrigieren können.

## Was beim Speichern geprüft wird

Das Speichern wird verweigert, bis der Schritt eine Zieltabelle und mindestens eine Spalte hat, jede Spalte einen eigenen Namen hat, keine Zelle markiert ist und die Daten innerhalb der Grenzen liegen. Der Schritt prüft seine Spalten und Daten bei jeder Ausführung erneut, bevor er die Zieltabelle ändert.

## Verwandte Themen

- [CSV importieren](/de/reference/workflow-steps/import/import-csv/)
- [Excel importieren](/de/reference/workflow-steps/import/import-excel/)
- [Table Faker (Schritt)](/de/reference/workflow-steps/tables/table-faker/): eine Tabelle mit generierten Testdaten füllen
