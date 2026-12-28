---
title: What a Template Receives
description: Die Daten, die ein Report-Single- oder Reports-Batch-Schritt an eine Typst-Vorlage übergibt – Quellen, Variablen, Konstanten und die Stapelzeile – und wie die Zeilenauswahl des Editors sie zeigt.
sidebar:
  order: 4
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/workflow-steps/reports/typst-templates/what-a-template-receives.md
---

Eine Vorlage beginnt mit einem Dictionary, `data`, das der Schritt für jeden Bericht aufbaut. Importieren Sie es zusammen mit dem Rest der Bibliothek:

```typ
#import "/plaid/v1/lib.typ": *
```

## Was in `data` steht

`data` enthält unter ihrem Namen:

| Was | Woher es kommt | Seine Form in `data` |
|---|---|---|
| Eine Tabellenquelle | Eine Quelle, die auf **Mehrere Datensätze (Tabelle)** gesetzt ist | Ein Array mit einem Dictionary pro Zeile, alle Zeilen. |
| Eine Datensatzquelle | Eine Quelle, die auf **Einzelner Datensatz** gesetzt ist | Ein Dictionary: die erste Zeile oder ein leeres, wenn die Quelle keine Zeilen hat. |
| Variablen | Die Variablen des Workflows und des Projekts, wie die Ausführung sie auflöst | Je ein Eintrag, nach Variablenname. |
| Konstanten | **Berichtskonstanten (feste Werte)** in Report Single | Je ein Eintrag, umgewandelt in den gewählten **Datentyp**, etwa **Text**, **Numerisch** oder **Ganzzahl**, oder in eine kommagetrennte Liste. |
| Stapelzeile | Reports Batch: die gerade gerenderte Zeile, nach ihren Spaltennamen | Ein Eintrag für jede Spalte der Zeile. |

Haben zwei davon denselben Namen, gewinnt eine Konstante oder eine Stapelspalte gegenüber einer Datensatzquelle, eine Datensatzquelle gegenüber einer Tabellenquelle und jede Quelle gegenüber einer Variablen. Die Vorlage liest eine Quelle unter dem Namen, den Sie ihr im Schritt gegeben haben; die Regeln für diese Namen stehen unter [Was beim Speichern geprüft wird](/de/reference/workflow-steps/reports/report-single/#was-beim-speichern-geprüft-wird).

## Ein Feld lesen

Schreiben Sie `data.at("name", default: "")` für ein Feld, das fehlen kann. `data.name` für ein Feld zu schreiben, das nicht vorhanden ist, beendet das Rendering, und der Editor erklärt *The data has no field "name"* mit der zu prüfenden Schreibweise. Eine Datensatzquelle ohne Zeilen wird als leeres Dictionary gelesen, sodass ihre Felder mit `default:` leer bleiben.

```typ
#let customer = data.at("customer", default: (:))
#customer.at("name", default: "")

#for line in table-rows(data.at("lines", default: ())) [
  #line.at("description", default: "") — #money(line.at("amount", default: none), currency: "$") \
]
```

`table-rows` liefert die Zeilen einer Tabellenquelle, die eine Tabellenzeile bilden können, und ein leeres Array für alles andere, sodass eine Vorlage es von jedem Wert abfragen kann.

Ein Null-Wert in der Quelle wird als `none` gelesen. Zahlen und Datumsangaben können als Text in der Vorlage ankommen, formatieren Sie sie daher mit `number`, `money`, `percent` und `date`, die numerischen Text und Text im Format `YYYY-MM-DD` so lesen, wie sie Zahlen und Datumsangaben lesen. Ein Wert, den sie nicht lesen können, wird wie angegeben angezeigt, mit einer Warnung.

## Ein Bericht pro Stapelzeile

Ein Reports-Batch-Schritt rendert ein PDF für jede Zeile seiner **Batch-Quelltabelle**. Innerhalb dieses PDF sind die Spalten der Zeile Felder von `data` auf oberster Ebene, neben den Variablen und Quellen. Dieselben Werte füllen `{column}` in **Zieldateiname** und **Zielverzeichnis**, sodass ein Name wie `statement_{customer_id}` für jede Zeile eine Datei schreibt. In Report Single füllen die Konstanten sie auf dieselbe Weise.

Der Schritt liest die Quellen für jede Zeile erneut, wobei die Werte der Zeile für die Where-Klausel jeder Quelle verfügbar sind, sodass eine Quelle die Positionen ihres eigenen Kunden auswählen kann.

## Das Felder-Fenster und die Zeilenauswahl

Der Editor baut `data` aus den Einstellungen des Schritts auf, wie sie im Formular stehen, gespeichert oder nicht.

- **Felder** listet jede Quelle mit den Spalten ihrer ersten Zeile und einem Beispielwert auf, markiert mit *(table)* oder *(record)*, dann **Variablen** und **Konstanten**. Die Gruppe **Konstanten** zeigt in Reports Batch die Spalten der Stapelzeile. Klicken Sie auf eine Spalte, um den Code einzufügen, der sie liest: innerhalb einer Schleife die Zeilenvariable der Schleife.
- Die Zeilenauswahl in **Vorschau** wechselt mit den Schaltflächen für vorherige und nächste Zeile zwischen Stapelzeilen. Die Schaltfläche dazwischen zeigt *Row 3 of 120*, und daneben erscheinen die ersten zwei Textwerte der Zeile. Wählen Sie sie für ein Menü: **Längste Tabelle**, **Längster Text** und **Leere Tabelle** springen zu der Zeile des Stapels, die ein Layout am wahrscheinlichsten sprengt, beurteilt anhand der ersten 100 Zeilen jeder Tabelle, mit ihrer Größe (**Leere Tabelle** zeigt keine), oder zeigen *Keine in den Daten*; **Text in einer Zeile suchen...** springt zur ersten Zeile, die den Text in einem beliebigen Wert enthält, ohne Beachtung der Groß- und Kleinschreibung; **Diese Zeile als Beispieldaten verwenden** speichert die Zeile als `sample.json` im Ordner der Vorlage, als eine Version, wofür die Berechtigung nötig ist, die **Speichern** erfordert. Der Hinweis unter der Auswahl, dass die Tabelle einer Zeile leer ist, erscheint nur für die erste leere Zeile, die die Auswahl markiert. Report Single hat die eine Zeile.
- Die Vorschau, **Testrendering** und **Test an mich senden** lesen höchstens 100 Zeilen jeder Tabelle. Eine Ausführung liest alle, sodass eine Vorlage, die bei einer langen Tabelle langsam ist, die Vorschau bestehen und trotzdem am Zeitlimit der Ausführung scheitern kann.

Kann die Tabelle einer Quelle nicht gefunden werden, listet der Editor eine Warnung auf und lässt diese Quelle aus den Daten weg.
