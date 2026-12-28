---
title: Fonts, Limits and Warnings
description: Die Schriftarten, die eine Typst-Berichtsvorlage verwenden kann, einschließlich des Ersatzes für Chinesisch, Japanisch und Koreanisch, die Zeit- und Speichergrenzen einer Vorschau und einer Ausführung und die Bedeutung jeder Warnung.
sidebar:
  order: 8
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/workflow-steps/reports/typst-templates/fonts-limits-and-warnings.md
---

## Schriftarten

Der Renderer hat diese Schriftfamilien, in der Vorschau des Editors und in der Ausführung eines Schritts:

| Familie | Hinweise |
|---|---|
| Liberation Sans, Liberation Serif, Liberation Mono | Dieselben Metriken wie Arial, Times New Roman und Courier New. |
| DejaVu Sans, DejaVu Serif, DejaVu Sans Mono | Der Standard des Designs ist DejaVu Sans. |
| Noto Sans CJK SC, JP, KR und TC | Chinesisch (vereinfacht und traditionell), Japanisch und Koreanisch. |
| Amiri | Arabisch. |
| Libertinus Serif, New Computer Modern | Die Standardschriften von Typst für Text und Mathematik. |

Der gesamte Satz der Microsoft-Kernschriften, darunter Arial, Times New Roman und Courier New, ist nur für die Ausführung eines Schritts installiert. In der Vorschau fallen sie auf eine andere Schriftart zurück, sodass eine Seite dort anders umbrochen werden kann; verwenden Sie die Liberation-Familie für dasselbe Layout in beiden.

Eine Familie, die der Renderer nicht hat, fällt auf eine andere Schriftart zurück, und der Editor meldet das: *The font "…" is not installed on the server, so a fallback font is used.* mit der obigen Liste.

### Chinesisch, Japanisch und Koreanisch

`themed` legt die Schriftarten für Text und Überschriften aus dem Design fest, jeweils gefolgt von Noto Sans CJK SC, sodass ein Zeichen, das der Schriftart des Designs fehlt, daraus gezeichnet wird. Eine Vorlage, die `themed` nicht verwendet, führt ihren eigenen Ersatz auf:

```typ
#set text(font: ("Liberation Sans", "Noto Sans CJK SC"))
```

Typst greift zeichenweise auf den Ersatz zurück. Verwenden Sie `"Noto Sans CJK JP"`, `"KR"` oder `"TC"` anstelle von `"SC"` für Text, der die japanischen, koreanischen oder traditionell chinesischen Formen der gemeinsamen Zeichen haben soll. Der Schritt [Export to PDF](/de/reference/workflow-steps/export/export-to-pdf/) und die zusammengesetzten Berichtsschritte legen denselben Ersatz fest.

## Grenzen

| | Eine Vorschau, **Testrendering** oder **Test an mich senden** | Eine Ausführung des Schritts |
|---|---|---|
| Zeit | 20 Sekunden zum Rendern; die Anfrage gibt nach 45 auf | 10 Minuten für jeden Bericht |
| Arbeitsspeicher | Etwa 1 GiB | Das Speicherlimit des Berichts-Pods minus 1 GiB, nie unter 1 GiB, standardmäßig etwa 6 GiB |
| Gelesene Zeilen | Die ersten 100 jeder Tabelle | Jede Zeile |
| Seiten | Die Vorschau zeichnet die ersten 5; das Test-PDF enthält alle | Alle |

- Ein Rendering, das sein Limit überschreitet, endet mit *render stopped: time limit* oder *render stopped: memory limit*. Ein ausgelasteter Renderer meldet *render stopped: the renderer was busy for too long, try again*, und einer, der fehlgeschlagen ist, *render stopped: the renderer failed, try again*. Eine Vorschau, die die vollen 45 Sekunden braucht, meldet *The render did not finish in 45 seconds. Look for a loop over a very large table.*
- Eine Zeile eines Schritts, die auf diese Weise endet, schlägt allein fehl und wird im Fehler des Schritts genannt, wie [Wenn eine Zeile fehlschlägt](/de/reference/workflow-steps/reports/reports-batch/#wenn-eine-zeile-fehlschlägt) beschreibt.
- Eine Schleife über eine sehr große Tabelle ist das, worauf der Renderer verweist, wenn ein Rendering langsam ist. Berechnen Sie Summen und Filter in der Abfrage der Quelle statt in der Vorlage.
- Ein Speichern umfasst höchstens 200 Dateien und 5 MB. **Änderungen anzeigen** zeigt keinen Textvergleich für eine Datei über 200.000 Zeichen und auch nicht für die Dateien, nachdem die Vergleiche zusammen so viele Zeichen erreicht haben.
- **Export to PDF** setzt eine große Tabelle in Teilen, die jeweils in den Speicher des Renderers passen, und fügt sie zusammen. Jeder Teil wiederholt die Kopfzeile und beginnt auf einer neuen Seite, sodass nur die Seite an einer Teilgrenze kürzer sein kann.

## Warnungen

Eine Warnung stoppt den Bericht nie. Der Editor listet jede unter **Probleme und Warnungen** als **Warnung** auf, und ein Schritt endet mit ihnen. Die Prüfungen von Bildern und Schriftarten laufen nur im Editor, in der Vorschau, bei **Testrendering** und **Test an mich senden**, beheben Sie sie also, bevor der Schritt läuft; die anderen Warnungen in der Tabelle stammen von jedem Rendering. Ein **Fehler** stoppt ihn: Eine Vorlage, die sich nicht kompilieren lässt, etwa wegen eines falsch geschriebenen Feldes, das ohne Standardwert gelesen wird, zeigt ihre Datei, Zeile und Spalte und lässt ihre Zeile in einer Ausführung fehlschlagen.

| Warnung | Bedeutung |
|---|---|
| *missing file: statement/logo.png* | Die Vorlage hat eine Datei gelesen, die nicht im Berichts-Repository liegt. Es wurde ein leerer Platzhalter verwendet, sodass der Bericht trotzdem gerendert wurde. Fügen Sie die Datei hinzu oder zeichnen Sie sie mit `img(.., missing: ..)`. |
| *missing file (named in the template, this render may not read it): …* | Die Vorlage nennt einen Bildpfad im Text, und die Datei fehlt. Das Rendering hat sie möglicherweise nicht gelesen. |
| *file not usable: … (…)* | Ein Name, der keine Datei sein kann: zu lang oder ein Ordner. |
| *not a number or date, shown as given: abc* | `number`, `money`, `percent` oder `date` erhielt einen Wert, den sie nicht lesen können, und gab ihn unverändert aus. |
| *barcode: ean13 cannot encode this value, an empty box was drawn* | Ein Wert für `barcode` oder `qr`, den die Art ablehnt, oder einer ohne Daten. Siehe [die Barcode-Tabelle der Bibliothek](/de/reference/workflow-steps/reports/typst-templates/library-reference/#barcodes). |
| *a chart drew an empty or non-numeric value as 0* | Ein Balken- oder Kreisdiagramm erhielt einen Wert, der keine Zahl ist. |
| *a pie chart drew a negative value as 0* | Ein Kreissegment kann nicht negativ sein. |
| *The chart is cut off by the page: it is 214 mm wide and the page has 110 mm. Reduce its width.* | Das `width` eines Diagramms ist größer als der Platz, in dem es steht, sodass die Seite es abschneidet. Verwenden Sie einen Anteil wie `100%` oder eine kürzere Länge. |
| *The barcode's narrowest bar is 0.11 mm, under the 0.17 mm a 300 dpi printer can print. Make the barcode wider.* | Ein 1D-Barcode mit einer `width` fester Länge, der für seinen Wert zu schmal ist, um sauber zu drucken. Siehe [Bemessung für einen 300-dpi-Drucker](/de/reference/workflow-steps/reports/typst-templates/library-reference/#bemessung-für-einen-300-dpi-drucker). |
| *logo.png is stretched: 300 x 150 pixels at 100 x 50 mm is 76 dpi, under the 150 a printer needs. Use a larger image or make it smaller.* | Ein Bild, das die Vorlage mit einem `width` oder `height` zeichnet, bei dem weniger als 150 Pixel pro Zoll bleiben. Geprüft wird nur ein Aufruf von `img(..)` oder `image(..)` mit fester Größe in Millimetern, Zentimetern, Punkten oder Zoll. |
| *No installed font has the Thai text (for example "ก"). It will print as blanks. Ask an administrator to install a font for it.* | Text in der Vorlage oder ihren Daten in einer Schrift, die keine der Schriftarten des Renderers zeichnet. Nur Buchstaben und Zeichen oberhalb von U+024F werden geprüft, gewöhnlicher lateinischer Text, Symbole und Emoji also nicht, und die Prüfung entfällt, bis der Schriftarten-Scan des Renderers im Hintergrund abgeschlossen ist. Siehe [Schriftarten](#schriftarten). |
| *_theme/theme.json: "paper" must be a paper size Typst knows, …, so the default is used* | Ein Wert des Designs, den die Bibliothek nicht verwenden kann. Siehe [The Workspace Theme](/de/reference/workflow-steps/reports/typst-templates/workspace-theme/). |
| *unknown font family: …* | Die eigene Warnung von Typst für eine Schriftart, die der Renderer nicht hat. Siehe [Schriftarten](#schriftarten). |
| *no PDF written: template not found: statement/main.typ* | Der Vorlagenpfad des Schritts nennt eine Datei, die nicht im Repository liegt. Es wurde nichts geschrieben, und der Schritt endet mit einer Warnung. |
| *This step has no template picked yet, so nothing was rendered.* | **Berichtsvorlage** ist leer. |
| *The template … is not a Typst template (.typ), so no report was rendered.* | Der Pfad endet nicht auf `.typ`. |
| *The template path '…' could not be resolved with this run's variables, so no report was rendered.* | Ein `{name}` im Pfad hat in dieser Ausführung keinen Wert. |
| *The workspace's repository … doesn't exist yet; it is created on the workspace's next platform update.* oder *This workspace has no PlaidCloud Git.* | Es gibt kein Berichts-Repository zum Lesen. |
| *The batch table … has no rows; no reports were generated.* | Nur Reports Batch: Seine Stapelquelle ist leer. |
