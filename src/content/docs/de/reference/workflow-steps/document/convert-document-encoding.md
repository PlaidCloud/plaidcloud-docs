---
title: Convert Document Encoding
description: Konvertiert die Kodierung einer Dokumentdatei in einem PlaidCloud-Workflow-Schritt zwischen Zeichensätzen, um Kompatibilitätsprobleme bei der Kodierung zu beheben.
sidebar:
  order: 3
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/workflow-steps/document/convert-document-encoding.md
---

## Beschreibung



Kodiert eine Textdatei von einer Zeichenkodierung in eine andere um. Nützlich, wenn Quelldateien in Legacy-Kodierungen (Windows-1252, ISO-8859-1) eintreffen, nachgelagerte Tools aber UTF-8 benötigen, oder umgekehrt.

Bei **Automatisch erkennen** wird, wenn die Quelldatei nicht UTF-8 ist, ihre Kodierung aus dem Inhalt der Datei ermittelt. Eine Datei, die bis auf wenige Windows-Zeichen – Gedankenstriche, typografische Anführungszeichen oder Buchstaben mit Akzent, nicht mehr als zwei nebeneinander und weniger als 1 % des Texts um das erste von ihnen – reines ASCII ist, wird als Windows-1252 gelesen, an welcher Stelle der Datei sie auch stehen. Eine sehr kurze oder stark repetitive Datei liefert zu wenig Anhaltspunkte und kann falsch gelesen werden; prüfen Sie daher bei einer solchen Datei die konvertierte Ausgabe.

**Quellkodierung** ist standardmäßig **Automatisch erkennen**. Wenn Sie die Kodierung der Datei kennen, wählen Sie sie stattdessen (UTF-8, UTF-16, eine Windows-, ISO-8859- oder KOI8-R-Codepage oder eine ostasiatische Kodierung wie Shift_JIS, GBK, Big5 oder EUC-KR), und die gesamte Datei wird ohne Erkennung als diese gelesen. Eine Datei mit Bytes, die in der gewählten Kodierung nicht gültig sind, lässt den Schritt fehlschlagen und nennt die Datei, die Kodierung und die Position des Bytes.

**Zielkodierung** bietet **ASCII (ohne Akzente)**, **UTF-8**, **UTF-16** und dieselben Codepages wie **Quellkodierung**. **Byte-Reihenfolge** wird nur angezeigt, wenn das Ziel UTF-16 ist, und legt **Little-Endian** oder **Big-Endian** fest. **Zuerst eine Byte-Order-Mark schreiben** wird nur angezeigt, wenn das Ziel UTF-8 oder UTF-16 ist; aktivieren Sie es, um die Datei mit einer Byte-Order-Mark zu beginnen.

Ein Zeichen, das die Zielkodierung nicht darstellen kann, lässt den Schritt standardmäßig fehlschlagen. Wählen Sie **Zeichen, die die Zielkodierung nicht darstellen kann, durch ? ersetzen**, um stattdessen ein `?` an seine Stelle zu schreiben, wie es ein Java-Writer tut, und der Schritt wird beendet.

Eine komprimierte Datei wird zuerst entpackt, und jede darin enthaltene Datei wird konvertiert. Bei einem Ordner wird jede Datei unter ihrem eigenen Namen in das Ziel geschrieben. Aktivieren Sie **Unterordner beibehalten**, um stattdessen eine Datei aus einem Unterordner in den entsprechenden Unterordner des Ziels zu schreiben; der Inhalt einer komprimierten Datei geht dann in den Unterordner, in dem die komprimierte Datei lag. Dateien, die sich bereits im Ordner für die Ergebnisse befinden, werden ausgelassen, wenn dieser Ordner innerhalb des Eingabeordners liegt. Würden zwei Dateien an dieselbe Stelle geschrieben, schlägt der Schritt fehl, bevor er die zweite schreibt, statt sie die erste ersetzen zu lassen, und gibt an, ob das Aktivieren von **Unterordner beibehalten** sie auseinanderhalten würde.

Wählen Sie die Zielkodierung in der Schrittkonfiguration. Für bestimmte Kodierungskürzel siehe die Varianten [UTF-8](/de/reference/workflow-steps/document/convert-document-encoding-to-utf-8/), [UTF-16](/de/reference/workflow-steps/document/convert-document-encoding-to-utf-16/) und [ASCII](/de/reference/workflow-steps/document/convert-document-encoding-to-ascii/).


## Beispiele


Legen Sie eine Quelleingabe an, wählen Sie die Eingabedatei aus und navigieren Sie an ihrem Speicherort zur Datei. Wählen Sie den gewünschten Ausgabeort und navigieren Sie zum gewünschten Speicherort der Datei. Speichern und ausführen.
