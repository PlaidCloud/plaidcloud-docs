---
title: Workflow-Variablen verwalten
description: Verwalten Sie Workflow-Variablen in PlaidCloud, um dynamische Werte zu speichern und zwischen Schritten weiterzugeben – für flexible Datenverarbeitungslogik.
sidebar:
  order: 14
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/guides/workflows/manage-workflow-variables.md
---

PlaidCloud unterstützt Variablen sowohl im Projektbereich als auch im Workflow-Bereich. So können Sie projektweite Variablen festlegen oder Informationen einfach zwischen Workflows weitergeben. Die Variablen eines Workflows und ihre Werte finden Sie auf der Registerkarte **Variablen** seines Fensters: Markieren Sie den Workflow auf der Registerkarte **Workflows** des Projekts und wählen Sie **Aktionen** → **Workflow öffnen**. Die Variablen eines Projekts finden Sie auf der Seite **Variablen** der [Projekt-Startseite](/de/guides/projects/project-home/#variablen).



In der Variablentabelle können Sie die Variablen und ihre aktuellen Werte einsehen und die Werte bearbeiten. Außerdem können Sie neue Variablen hinzufügen oder vorhandene löschen.

## Variablen, die eine Projektvariable überschreiben

Eine Workflow-Variable mit demselben Namen wie eine Projektvariable überschreibt diese: Die Läufe des Workflows verwenden den Wert der Workflow-Variablen. Auf der Registerkarte **Variablen** des Workflows kennzeichnet ein Ausrufezeichensymbol jede solche Variable. Sein Tooltip lautet, wie der Tooltip der Spaltenüberschrift des Symbols, *Überschreibt die gleichnamige Projektvariable*. Wenn Sie die Variablen des Projekts nicht lesen können, listet die Registerkarte die Variablen des Workflows ohne die Symbole auf.

## Integrierte Variablen

Schritteinstellungen und Ausdrücke können diese integrierten Variablen verwenden, ohne dass Sie sie definieren müssen:

| Variable | Wert |
|---|---|
| `{project}`, `{model}` | Die IDs von Projekt und Workflow, in dem der Schritt läuft. |
| `{cloud}` | Der Name des Workspace. |
| `{date}` | Die aktuelle UTC-Zeit der Ausführung in Langform, zum Beispiel `Wednesday, 11 November 2026 10:30PM UTC +0`. |
| `{date_iso}` | Derselbe Zeitpunkt nach ISO 8601, zum Beispiel `2026-11-12T22:49:56+00:00`. |

Verwenden Sie `{date_iso}`, wenn ein Ausdruck einen Teil des Datums auslesen muss. Die ersten 7 Zeichen ergeben den Monat (`2026-11`), die ersten 10 den Tag (`2026-11-12`). `{date_iso}` funktioniert überall dort, wo `{date}` funktioniert, auch in E-Mail-Vorlagen für Benachrichtigungen sowie in den Schritten Prognose, Parity und Solver.

## Variablen in Einstellungen

Schreiben Sie den Namen einer Variablen in geschweiften Klammern, etwa `{region}`, in die meisten Texteinstellungen eines Schritts, etwa Namen, Pfade und SQL, und der Schritt verwendet beim Ausführen den Wert der Variablen. Der [REST-Anfrage-Schritt](/de/guides/workflows/rest-request-step/#variablenersetzung) ist anders: Er verwendet seine eigene Syntax `{{name}}`.

- Eine Variable kann ein gewöhnliches Format verwenden, etwa `{entity:0>4}`, um eine Zahl auf vier Stellen aufzufüllen.
- Eine Konvertierung, ein Attribut- oder Indexzugriff, ein verschachteltes Feld oder eine Breite oder Genauigkeit über 999 wird abgelehnt.
- `{{` und `}}` schreiben eine literale geschweifte Klammer, sodass `{{region}}` den Text `{region}` schreibt.
- Ein einzelnes `{}` wird weggelassen.

Dieselben Regeln füllen den Namen, den jede Tabelle erhält, wenn Sie eine Tabelle über die API aufteilen.

Liest ein Schritt, der eine Verbindung verwendet, eine Variable in seinen Einstellungen, muss auch die Person, die den Wert der Variablen gewählt hat, diese Verbindung verwenden dürfen. Siehe [Als wer ein Schritt eine Verbindung verwendet](/de/guides/connections/create-connection/#als-wer-ein-schritt-eine-verbindung-verwendet).
