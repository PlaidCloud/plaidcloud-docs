---
title: Convert Document Encoding to ASCII
description: Konvertiert die Kodierung einer Dokumentdatei in einem PlaidCloud-Workflow-Schritt nach ASCII, um die Kompatibilität mit Systemen sicherzustellen, die ASCII-Text benötigen.
sidebar:
  order: 4
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/workflow-steps/document/convert-document-encoding-to-ascii.md
---

## Beschreibung

Schreibt eine Textdatei als reinen ASCII-Text neu. Das ist besonders nützlich, wenn die Informationsquelle gemischte Kodierungen enthält oder andere Tools bestimmte Kodierungen nicht unterstützen.

## Funktionsweise

- Die Kodierung der Quelle wird erkannt. Eine UTF-8-Datei wird als UTF-8 gelesen, und Windows-Zeichen, die in eine solche Datei eingefügt wurden – etwa typografische Anführungszeichen aus Word oder Excel –, bleiben unabhängig von ihrer Anzahl intakt. Eine Datei, die bis auf wenige Windows-Zeichen – Gedankenstriche, typografische Anführungszeichen oder Buchstaben mit Akzent, nicht mehr als zwei nebeneinander und weniger als 1 % des Texts um das erste von ihnen – reines ASCII ist, wird als Windows-1252 gelesen, an welcher Stelle der Datei sie auch stehen. Eine Datei in einer anderen Kodierung wird in der Kodierung gelesen, die anhand ihres ersten Abschnitts erkannt wird, der kein gültiges UTF-8 ist.
- Buchstaben mit Akzent behalten ihren Grundbuchstaben (`café` wird zu `cafe`), und Zeichen ohne ASCII-Form werden verworfen.
- Eine Zeile, die nur ein doppeltes Anführungszeichen enthält, wird an das Ende der vorhergehenden Zeile angehängt.
- Eine Datei, deren Kodierung nicht erkannt werden kann, lässt den Schritt fehlschlagen, unter Nennung der Datei.
- Wenn der Eingabepfad nicht existiert oder keine Dateien enthält, wird der Schritt mit einer Warnung beendet, die den Pfad nennt, und verarbeitet nichts; der Workflow wird fortgesetzt.
- Eine komprimierte Datei – etwa eine Zip-, GZip- oder BZip2-Datei – wird zuerst entpackt, und jede darin enthaltene Datei wird konvertiert.
- Bei einem Ordner wird jede Datei konvertiert und unter ihrem eigenen Namen in das Ziel geschrieben. Aktivieren Sie **Unterordner beibehalten**, um stattdessen eine Datei aus einem Unterordner in den entsprechenden Unterordner des Ziels zu schreiben; der Inhalt einer komprimierten Datei geht dann in den Unterordner, in dem die komprimierte Datei lag. Dateien, die sich bereits im Ordner für die Ergebnisse befinden, werden ausgelassen, wenn dieser Ordner innerhalb des Eingabeordners liegt.
- Würden zwei Dateien an dieselbe Stelle im Ziel geschrieben, schlägt der Schritt fehl, bevor er die zweite schreibt, statt sie die erste ersetzen zu lassen. Die Meldung nennt beide Dateien oder die komprimierte Datei, aus der beide stammen, sowie die Stelle; würde das Aktivieren von **Unterordner beibehalten** sie an getrennten Stellen ablegen, weist sie darauf hin.

## Beispiele

Wählen Sie die Eingabedatei aus und navigieren Sie an ihrem Speicherort zur Datei. Wählen Sie den gewünschten Ausgabeort und navigieren Sie zum gewünschten Speicherort der Datei. Speichern und ausführen.
