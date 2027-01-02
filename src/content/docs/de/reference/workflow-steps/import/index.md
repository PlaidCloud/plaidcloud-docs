---
title: Import-Schritte
description: Workflow-Schritte, die Daten aus externen Quellen in Projekttabellen übernehmen.
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/workflow-steps/import/index.md
---

Workflow-Schritte, die Daten aus externen Quellen in Projekttabellen übernehmen.

Ein Dateiimport prüft die Abfrage, die seine Zieltabelle lädt, bevor er läuft. Eine Abfrage, die mehr als eine einfache SQL-Anweisung über typisierte Spalten enthält, wird abgelehnt, bevor die Zieltabelle erstellt, ersetzt oder geladen wird, sodass die Tabelle genau so bleibt, wie sie war.

Die meisten Importe, die die Zeilen ihrer Tabelle ersetzen, laden zuerst die neuen Zeilen, und diese treten erst an die Stelle der Zeilen der Tabelle, wenn alle geladen sind. Ein solcher Import, der fehlschlägt, sei es ein Dateiimport oder ein Abruf von Daten aus einer Datenbank oder einem anderen System, lässt die Tabelle und ihre Zeilen unverändert. Ein [Access-Import](/de/reference/workflow-steps/import/import-access/) ersetzt keine seiner Tabellen, bevor alle geladen sind. Einige Schritte leeren ihre Tabelle, bevor sie sie laden, sodass die Tabelle leer bleibt, wenn ein solcher Schritt beim Laden fehlschlägt: zum Beispiel ein Schritt [XML importieren](/de/reference/workflow-steps/import/import-xml/), der **Eine Zeile pro Element** liest, ein Schritt [Import Project Variables](/de/reference/workflow-steps/import/import-project-variables/), bei dem **An vorhandene Daten anfügen** deaktiviert ist, ein Schritt [Import Fusion Bulk Extract](/de/reference/workflow-steps/oracle-fusion/import-fusion-bulk-extract/) und ein Schritt [Import D365 F&O Entity](/de/reference/workflow-steps/dynamics-365-fo/import-d365fo-entity/) mit Massenexport. Eine Abfrage, die in [SQL importieren](/de/reference/workflow-steps/import/import-sql/) keine Zeilen zurückgibt, lässt die Tabelle leer, und der Schritt warnt *Die Abfrage hat keine Zeilen zurückgegeben.* In [Externe Datenbanktabellen importieren](/de/reference/workflow-steps/import/import-external-database-tables/) lässt eine solche Abfrage ihre Tabelle leer. Ein Abruf, der unter dem Pfad, aus dem er lädt, nichts Bereitgestelltes findet, lässt die Tabelle unverändert, und ein Schritt wie SQL importieren oder ein REST-API-Import warnt mit diesem Pfad.

Eine fehlende Quelldatei ist kein Fehler. Der Import warnt mit dem Pfad und lässt die Zieltabelle mit ihren deklarierten Spalten leer, sodass spätere Schritte null Zeilen lesen. Das gilt für Importe von CSV, Excel, JSON, fester Breite, YXDB, dBASE, ORC, Avro, Parquet, XML und Db2-Extrakten. Ein XML-Import mit Tags erstellt nur für jedes Tag, das Felder deklariert, eine leere Tabelle. Archiv- und Access-Importe warnen ebenfalls, deklarieren aber keine Spalten und erstellen daher keine Tabelle. Ein Archivimport, der seine Dateien über eine Dokumentensuche findet, gibt keine Warnung zu fehlenden Dateien aus.

Ein Dateiimport, der seine Datei liest, aber keine Datensätze lädt, endet mit einer Warnung, die den Pfad der Datei nennt.

Dasselbe gilt, bevor ein Schritt läuft. **Übernehmen** bei der Zuordnung eines Dateiimports sowie das Lesen der Spalten einer Datei über die REST-API oder einen KI-Assistenten antworten mit *Nichts zu befüllen* (über die API mit einer leeren Spaltenliste) und einer Warnung, die den Pfad nennt, wenn die Datei fehlt oder leer ist, statt mit einem Fehler. Der Import einer fehlenden Datei aus Documents in eine neue Tabelle oder einen neuen Schritt erstellt nichts, markiert die Datei als **übersprungen** und zeigt eine Warnung, die den Pfad nennt.

## Schritte

- [Access importieren](/de/reference/workflow-steps/import/import-access/)
- [Alteryx YXDB importieren](/de/reference/workflow-steps/import/import-alteryx-yxdb/)
- [Archiv importieren](/de/reference/workflow-steps/import/import-archive/)
- [Avro importieren](/de/reference/workflow-steps/import/import-avro/)
- [CSV importieren](/de/reference/workflow-steps/import/import-csv/)
- [Delta Lake importieren](/de/reference/workflow-steps/import/import-delta/)
- [DB2-Extrakt importieren](/de/reference/workflow-steps/import/import-db2-extract/)
- [Import dBASE](/de/reference/workflow-steps/import/import-dbf/)
- [Excel importieren](/de/reference/workflow-steps/import/import-excel/)
- [Import Delimited](/de/reference/workflow-steps/import/import-delimited/)
- [Externe Datenbanktabellen importieren](/de/reference/workflow-steps/import/import-external-database-tables/)
- [Feste Breite importieren](/de/reference/workflow-steps/import/import-fixed-width/)
- [Google Spreadsheet importieren](/de/reference/workflow-steps/import/import-google-spreadsheet/)
- [Import HDF](/de/reference/workflow-steps/import/import-hdf/)
- [JSON importieren](/de/reference/workflow-steps/import/import-json/)
- [Kafka importieren](/de/reference/workflow-steps/import/import-kafka/)
- [Monday importieren](/de/reference/workflow-steps/import/import-monday/)
- [MongoDB importieren](/de/reference/workflow-steps/import/import-mongodb/)
- [ORC importieren](/de/reference/workflow-steps/import/import-orc/)
- [Parquet importieren](/de/reference/workflow-steps/import/import-parquet/)
- [Import Project Table](/de/reference/workflow-steps/import/import-project-table/)
- [Import Project Variables](/de/reference/workflow-steps/import/import-project-variables/)
- [Import Quandl](/de/reference/workflow-steps/import/import-quandl/)
- [Import Singer Source](/de/reference/workflow-steps/import/import-singer/)
- [Import SPSS](/de/reference/workflow-steps/import/import-spss/)
- [SQL importieren](/de/reference/workflow-steps/import/import-sql/)
- [Import Stata](/de/reference/workflow-steps/import/import-stata/)
- [XML importieren](/de/reference/workflow-steps/import/import-xml/)
- [Tabellen wiederherstellen](/de/reference/workflow-steps/import/restore-tables/)
