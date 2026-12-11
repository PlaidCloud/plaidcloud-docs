---
title: Sicherheitsprotokoll
description: Sehen Sie, wer in Ihrem Workspace Mitglieder, Zugriffe und Objekte hinzugefügt, geändert, gelöscht oder angezeigt hat, grenzen Sie die Liste nach Kategorie, Mitglied, Aktion oder Text ein, lesen Sie weiter zurück, öffnen Sie die Details eines Ereignisses und exportieren Sie einen Zeitraum in eine CSV-Datei.
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/administration/access/security-log.md
---

**Sicherheitsprotokoll** listet auf, wer Mitglieder, Zugriffe und Objekte in Ihrem Workspace hinzugefügt, geändert, gelöscht oder angezeigt hat, die neuesten zuerst und nach Tagen gruppiert. Sie öffnen es über **Sicherheitsprotokoll** unter **Sicherheit** in der Leiste der Registerkarte **Identität**.

## Wer es sehen kann

Das Sicherheitsprotokoll benötigt die Berechtigung `identity.security_log.read`, dieselbe Berechtigung wie die [Nutzungsberichte](/de/administration/access/usage-reports/#wer-sie-sehen-kann). Ohne sie wird der Eintrag in der Leiste nicht angezeigt.

Dieselbe Berechtigung zeigt **Letzte Sicherheitsereignisse** auf der **Übersicht** von Identität an: die fünf neuesten Ereignisse der letzten 7 Tage.

## Einen Zeitraum wählen

Die Kopfzeile der Seite bietet die Zeiträume **7 Tage**, **30 Tage**, **90 Tage**, **Dieses Jahr** und **Benutzerdefiniert…** sowie die Schaltfläche **Aktualisieren** (kreisförmige Pfeile).

- **7 Tage**, **30 Tage** und **90 Tage** enden heute und beginnen um Mitternacht ihres ersten Tages in Ihrer Zeitzone.
- **Dieses Jahr** sind die letzten 365 Tage, der heutige eingeschlossen. Es lädt jeweils drei Monate, die neuesten zuerst, und ein Hinweis über der Liste sagt, wie weit geladen wurde. Eine Schaltfläche mit den Monaten, etwa **Juni bis August laden**, lädt die drei Monate davor. Um das ganze Jahr auf einmal zu erhalten, [exportieren Sie es](#in-eine-csv-datei-exportieren).
- **Benutzerdefiniert…** zeigt **Von** und **Bis**. Der Zeitraum reicht vom Beginn des früheren Tages bis zum Ende des späteren.

Das Sicherheitsprotokoll öffnet sich mit den letzten 7 Tagen oder mit dem zuletzt gewählten Zeitraum aus **7 Tage**, **30 Tage**, **90 Tage** und **Dieses Jahr**. **Aktualisieren** liest den Zeitraum erneut, und ein mit einer dieser vier Optionen gewählter Zeitraum reicht danach wieder bis heute.

Der Bildschirm liest einen Zeitraum seitenweise und zeigt die Ereignisse an, sobald sie eintreffen. Solange er nicht den ganzen Zeitraum gelesen hat, zählt die Kopfzeile der Liste die Ereignisse *der bisher geladenen Tage*. Danach zählt sie die Ereignisse des Zeitraums, und der Hinweis neben der Anzahl lautet *Neueste zuerst · Zeiten in Ihrer Zeitzone*. Kann eine Seite nicht geladen werden, behält der Bildschirm, was er hat, sagt, welche Ereignisse nicht geladen werden konnten, und lässt Sie es erneut versuchen.

## Weiter zurücklesen

Die Leiste unter der Liste sagt, wie weit der Bildschirm zurück geladen hat, und *Das ist alles von … bis …*, sobald er den ganzen Zeitraum hat.

- **Die 7 Tage davor anzeigen** fügt die sieben Tage vor dem angezeigten Zeitraum hinzu und behält, was bereits geladen ist. Es erscheint, sobald der ganze Zeitraum geladen ist, und wenn ein Zeitraum keine Ereignisse hat.
- **Zu einem Datum springen…** öffnet einen Kalender. Der gewählte Tag wird zum letzten von sieben angezeigten Tagen, und die Filter werden gelöscht.

## Die Liste eingrenzen

Eine Reihe von Chips sortiert die Ereignisse in Kategorien: **Alle**, **Mitglieder und Admins**, **Gruppen**, **Zugriff & Freigabe**, **Objekte**, **API-Clients** und **Tabellen und Daten**. Jeder Chip zählt die geladenen Ereignisse, die die anderen Filter übrig lassen, sodass die Auswahl eines Chips die Anzahlen nicht ändert.

| Chip | Worum es bei seinen Ereignissen geht |
|---|---|
| **Mitglieder und Admins** | Mitglieder |
| **Gruppen** | Sicherheitsgruppen |
| **Zugriff & Freigabe** | Projektzugriff, Datenfreigabe und Warehouse-Zugriff |
| **API-Clients** | API-Clients |
| **Tabellen und Daten** | Tabellen, Namespaces, Tabellenklone, Lakehouse-Benutzer, Abfragen, Neustarts von Compute und Tabellenwiederherstellungen |
| **Objekte** | Projekte, Projektzusammenführungen, Agents, Agent-Prüfungen, Weave-Einstellungen, Datenverbindungen, Umgebungen, Warehouses, Nutzungsberichte, Hinweise, Exporte des Sicherheitsprotokolls und alles andere, was das Protokoll aufzeichnet |

Die Spalte **Was** nennt, worum es bei jedem Ereignis geht.

Unter den Chips:

- **Suchen** findet Text in der Meldung, im Namen oder in der E-Mail-Adresse des Mitglieds oder in der Art, wie das Protokoll sie aufzeichnet, etwa `lakehouse.table`, unabhängig von der Groß-/Kleinschreibung.
- **Mitglied** ist **Beliebig** oder eines der in den geladenen Ereignissen genannten Mitglieder.
- **Aktion** ist **Beliebige Aktion**, **Hinzugefügt**, **Geändert**, **Gelöscht** oder **Angezeigt**.

Die Chips, **Suchen**, **Mitglied** und **Aktion** grenzen die bereits geladenen Ereignisse ein. Passt keines, nachdem der gesamte Zeitraum geladen ist, zeigt **Filter löschen** sie wieder alle an.

## Die Liste lesen

Die Liste hat die Spalten **Zeit**, **Mitglied**, **Aktion**, **Was** und **Details**. Jeder Tag beginnt mit seinem Datum, wo es zutrifft mit *Heute* oder *Gestern*, und der Anzahl seiner Ereignisse. Der Tag, an dem das Laden aufgehört hat, zählt seine Ereignisse *bisher*. Ein Ereignis, das ein Dienstkonto ausgeführt hat, nennt es nach dem, wofür es handelt:

- Das Dienstkonto eines Projekts erscheint als Name des Projekts und der englische Text *(project service account)*, etwa *Budget (project service account)*. Es verwendet den aktuellen Namen des Projekts.
- Das Dienstkonto eines Agents erscheint als der Name, den der Agent bei seiner Erstellung hatte, und der englische Text *(agent service account)*.
- Der API-Client eines Mitglieds erscheint als Name des Clients und das Mitglied, dem er gehört, etwa *Reporting (API client of Ada Lovelace)*.
- Jedes andere Dienstkonto erscheint als Name des Clients und der englische Text *(service account)*.

Die CSV-Datei benennt Dienstkonten genauso. Ein Mitglied oder Dienstkonto, das PlaidCloud nicht finden kann, etwa das Dienstkonto eines Projekts, nachdem das Projekt endgültig gelöscht wurde, erscheint als *Unbekanntes Mitglied* und in der CSV-Datei als `User "<id>" - Not Found`.

Führt ein Mitglied innerhalb derselben Minute dieselbe Aktion an vielen Elementen einer Art aus, bilden sie eine Zeile, etwa *104 Tabellen gelöscht*. **Alle 104 anzeigen** listet sie darunter auf, und **Ausblenden** klappt sie wieder zusammen.

Die Liste zeigt jeweils 300 Zeilen. **300 weitere Zeilen anzeigen**, oder so viele, wie noch übrig sind, zeigt die nächsten.

## Ein Ereignis öffnen

Wählen Sie eine Zeile aus, um **Ereignisdetails** zu öffnen. Wählen Sie bei einer Zeile, die für viele Ereignisse steht, eine der Zeilen aus, die **Alle anzeigen** auflistet.

**Ereignisdetails** zeigt:

- **Wann**: Datum und Uhrzeit in Ihrer Zeitzone, mit der Uhrzeit in UTC.
- **Mitglied**: wer es getan hat, mit der E-Mail-Adresse, falls es eine hat. Bei einem Mitglied, das PlaidCloud nicht finden kann, wird stattdessen seine ID angezeigt.
- **Aktion**: die Aktion und das, worauf sie angewendet wurde.
- **Details**: die Meldung des Ereignisses. Eine strukturierte Meldung wird mit einem Wert pro Zeile dargestellt.

Nennt das Ereignis ein Mitglied, liest **Ereignisse dieses Mitglieds anzeigen** neben ihm nur die Ereignisse dieses Mitglieds für den angezeigten Zeitraum, mit gelöschten Filtern. Ein Hinweis über der Liste sagt das, und **Alle anzeigen** liest wieder die Ereignisse aller.

**Als Text kopieren** kopiert das Ereignis in Ihre Zwischenablage. **Ereignisse um diese Zeit anzeigen** öffnet den Tag vor dem Ereignis bis zum Tag danach, mit gelöschten Filtern und der markierten Zeile des Ereignisses.

## In eine CSV-Datei exportieren

**Exportieren** in der Kopfzeile der Seite öffnet **In eine Datei exportieren** neben der Liste oder auf einem schmalen Bildschirm darüber.

1. Behalten Sie unter **Periode** **Der Zeitraum auf dem Bildschirm**, oder wählen Sie **Datum wählen…** und legen Sie **Von** und **Bis** fest.
2. Wählen Sie unter **Ereignisse** **Alle Ereignisse** oder **Nur, was meine Filter anzeigen**. **Nur, was meine Filter anzeigen** ist verfügbar, solange ein anderer Chip als **Alle**, ein **Mitglied**, eine **Aktion** oder eine **Suchen**-Eingabe gewählt ist. Es ist nicht verfügbar für ein Mitglied ohne ID im Protokoll. Solange **Ereignisse dieses Mitglieds anzeigen** aktiv ist, werden **Alle Ereignisse** zu allen Ereignissen dieses Mitglieds, und **Ereignisse aller Mitglieder** kommt hinzu.
3. Wählen Sie **Exportieren**.

Die Datei enthält die von Ihnen gewählten Ereignisse für den gesamten Zeitraum, auch die, die der Bildschirm nicht geladen hat. Sie können weiterarbeiten, während sie erstellt wird, und sie wird heruntergeladen, sobald sie fertig ist. **Abbrechen** beendet den Export. Wird ein Export abgebrochen oder endet er vorzeitig, wird nichts gespeichert, sodass Sie nie eine unvollständige Datei erhalten.

Ein Export umfasst höchstens 366 Tage. Ein längerer Zeitraum wird abgelehnt: Exportieren Sie ihn in Teilen.

Die Datei ist eine CSV-Datei, das neueste Ereignis zuerst, mit den Spalten Time (in UTC), Member, Email, Action, Category, Kind und Message. Action, Category und Kind stehen so, wie das Protokoll sie aufzeichnet, etwa `update`, `data` und `lakehouse.table`. Eine Zelle, die wie eine Formel beginnt, etwa mit `=`, `+`, `-` oder `@`, beginnt mit einem Apostroph, sodass eine Tabellenkalkulation sie als Text anzeigt. Jeder Export wird selbst im Sicherheitsprotokoll festgehalten, mit seinem Zeitraum und allen Filtern.

## Anmeldungen und Sitzungen

Das Sicherheitsprotokoll listet keine Anmeldungen auf. Die Anmeldungen jedes Mitglieds stehen auf seiner Seite unter **Mitglieder**, und die jetzt geöffneten Sitzungen unter **Sitzungen**. **Mitglieder öffnen** und **Sitzungen öffnen** unter der Liste führen dorthin, wenn Sie sie öffnen können.

## Über die REST-API und MCP

Beide Endpunkte benötigen die Berechtigung `identity.security_log.read`.

| Anfrage | Was sie zurückgibt |
|---|---|
| `GET /rest/v1/identity/log/events` | Die Ereignisse von jetzt oder von `before` zurück bis `since`, das neueste zuerst, seitenweise. Jede Seite liest höchstens 7 Tage und enthält bis zu `limit` Ereignisse, standardmäßig und höchstens 5.000; Ereignisse mit demselben Zeitstempel bleiben auf einer Seite zusammen. Geben Sie das `next` einer Seite als `before` zurück, um die Seite danach zu erhalten. `next` ist null, sobald `since` erreicht ist, und `through` sagt, wie weit zurück die Seite gelesen hat. |
| `GET /rest/v1/identity/log/export` | Die Ereignisse ab `since` bis ausschließlich `until` als CSV-Datei, das neueste zuerst. Ein Zeitraum von mehr als 366 Tagen wird abgelehnt. |

Beide akzeptieren die Filter `member` (die ID eines Mitglieds), `action` (`add`, `update`, `delete` oder `view`), `category` (`members`, `groups`, `access`, `objects`, `api_clients` oder `data`) und `text` (bis zu 200 Zeichen, so abgeglichen wie bei **Suchen**).

Das MCP-Tool `identity_log_search` gibt eine Seite der neuesten Ereignisse der letzten `days` (standardmäßig 30) oder zwischen `start_date` und `end_date` zurück, 25, wenn Sie nicht mehr anfordern, bis zu 100, mit `next_cursor`, solange ältere Ereignisse übrig sind. Geben Sie ihn als `cursor` für die nächste Seite zurück. Ereignisse mit demselben Zeitstempel können in der nächsten Antwort erneut erscheinen.

## Verwandte Themen

- [Mitgliederverwaltung](/de/administration/access/member-management/)
- [Nutzungsberichte](/de/administration/access/usage-reports/)
- [Sicherheitsgruppen und Zuweisungen verwalten](/de/administration/access/managing-security-groups-and-assignments/)
