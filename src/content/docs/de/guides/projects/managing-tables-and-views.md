---
title: Tabellen und Ansichten verwalten
description: Verwalten Sie Tabellen und Ansichten in PlaidCloud-Projekten, einschließlich Erstellung, Konfiguration, Berechtigungen und Organisation von Datenobjekten.
sidebar:
  order: 3
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/guides/projects/managing-tables-and-views.md
---

PlaidCloud ermöglicht es, Tabellen einschließlich ihrer Beschriftungen zu organisieren und zu verwalten. Tabellen stehen allen Workflows innerhalb eines Projekts zur Verfügung und bieten viele Werkzeuge und Optionen.


Zusätzlich zu Tabellen bietet PlaidCloud auch Ansichten auf Basis von Tabellendaten. Ansichten werden sofort aktualisiert, wenn sich die zugrunde liegenden Tabellen ändern, und sparen Speicherplatz.



Zu den Optionen gehören:


* Dieselbe Tabelle kann auf mehreren Pfaden in der Hierarchie existieren (alternative Hierarchien)
* Tabellen können mit Tags versehen werden, um die Suche und die Einbindung in PlaidCloud-Prozesse zu erleichtern
* Tabellen können versioniert werden
* Tabellen können veröffentlicht werden, damit sie für Dashboard-Visualisierungen verfügbar sind

PlaidCloud organisiert Tabellen über ein pfadbasiertes System, ähnlich wie Sie durch eine Reihe von Ordnern navigieren. Das ermöglicht eine flexiblere und logischere Organisation von Tabellen. In diesem System können Tabellen innerhalb einer Hierarchie verschoben werden, oder es können mehrere Verweise auf eine Tabelle von verschiedenen Stellen der Hierarchie aus angelegt werden (alternative Hierarchien). Mit dieser Art der Verwaltung kann die Struktur den betrieblichen Anforderungen, dem Reporting und der Steuerung entsprechen.



## Tabellen finden


Verwenden Sie **Filter** am unteren Rand der Liste neben der Zeilenanzahl, um Tabellennamen und Beschriftungen zu durchsuchen. Drücken Sie **/** oder Strg/Cmd+F, um direkt dorthin zu springen. Derselbe Filter gilt für die Baumstruktur und für die flache Liste. Der Schalter **Alle | Veröffentlicht** neben dem Filter beschränkt die Liste auf veröffentlichte Tabellen; er steht standardmäßig auf **Alle** und gilt sowohl in der Baumstruktur als auch in der flachen Liste.


### Nach Workflow

Der Ordner **Nach Workflow** am Ende der Registerkarte **Tabellen** gruppiert Tabellen unter jedem Workflow, der sie liest oder schreibt. Öffnen Sie einen Workflow, um seine Tabellen zu sehen. Der Ordner ist eine Ansicht derselben Tabellen, daher können Sie daraus nichts verschieben oder kopieren.


### Nach Spalte

Wählen Sie in der Symbolleiste der Registerkarte **Tabellen** die Option **Spalte suchen**, um die Tabellen zu finden, die eine Spalte mit einem bestimmten Namen haben. Die Suche liest Spaltennamen, nicht die Daten, und ist daher schnell. Sie findet nur Tabellen, die bereits erstellt wurden. Das Fenster öffnet sich mit der letzten Suche, die Sie in diesem Projekt durchgeführt haben, seit Sie das Projekt geöffnet haben, falls Sie eine durchgeführt haben.

Geben Sie mindestens zwei Zeichen ein, dann werden die Ergebnisse während der Eingabe aktualisiert, oder drücken Sie die Eingabetaste, um sofort zu suchen. Sobald die Ergebnisse für das Eingegebene angezeigt werden, wählt die Eingabetaste im Suchfeld die markierte Tabelle aus, wie in einer Zeile. Legen Sie fest, wie der Name abgeglichen wird:

* **Exakt** – der vollständige Spaltenname, ohne Beachtung der Groß- und Kleinschreibung
* **Enthält** – ein Teil des Spaltennamens, ohne Beachtung der Groß- und Kleinschreibung. Dies ist die Standardeinstellung.
* **Unscharf** – ähnliche Namen, ohne Beachtung der Groß- und Kleinschreibung, von Leerzeichen, Unterstrichen und anderen Trennzeichen, und tolerant gegenüber kleinen Tippfehlern. Die ähnlichsten Treffer stehen zuerst.

Das Fenster merkt sich die zuletzt gewählte Abgleichsart in diesem Browser. Solange das Suchfeld leer ist, listet es Ihre letzten fünf Suchen im Projekt in diesem Browser auf; wählen Sie eine aus, um sie erneut auszuführen. Eine Suche gilt als ausgeführt und wird in die Liste aufgenommen, wenn Sie die Eingabetaste drücken, sie aus der Liste auswählen oder mit ihren Ergebnissen arbeiten.

Jede passende Tabelle ist eine Zeile mit ihrem Namen, ihrem Pfad und den ersten drei passenden Spalten. Die Zeile über den Ergebnissen zählt die bisher gefundenen Tabellen, während die Suche läuft. Wenn mit **Exakt** oder **Enthält** nichts gefunden wird, wählen Sie **Unscharf versuchen?**, um erneut mit **Unscharf** zu suchen. Wenn die Suche fehlschlägt oder vorzeitig endet, wählen Sie **Wiederholen**. Konnten die Spalten einiger Tabellen nicht gelesen werden, weisen die Ergebnisse darauf hin, dass sie unvollständig sein könnten.

Enthalten die Ergebnisse mehr als einen Spaltennamen, nennen Chips über der Liste bis zu 12 davon, die häufigsten zuerst, jeweils mit der Anzahl der Tabellen, die ihn haben. Wählen Sie einen Chip, um nur die Tabellen mit dieser Spalte aufzulisten, und wählen Sie ihn erneut, um wieder alle aufzulisten.

Erweitern Sie eine Zeile, um Folgendes zu sehen:

* **Passende Spalten** – jede passende Spalte, mit ihrem Typ, wenn dieser Text, Ganzzahl, Zahl, Datum, Zeitstempel oder Boolean ist. Eine Spalte in der Warnfarbe hat in anderen Tabellen der Ergebnisse einen anderen Typ; zeigen Sie mit der Maus darauf, um die Typen zu sehen.
* **Gespeist von** – die Tabellen, die von den Schritten gelesen werden, die diese Tabelle schreiben, jeweils mit dem Namen des Schritts
* **Speist** – die Tabellen, die von den Schritten geschrieben werden, die diese Tabelle lesen, jeweils mit dem Namen des Schritts

Es werden nur Schritte im selben Projekt aufgeführt.

So arbeiten Sie mit den Ergebnissen:

* Doppelklicken Sie auf eine Zeile oder drücken Sie die Eingabetaste, um das Fenster zu schließen und die Tabelle auf der Registerkarte **Tabellen** auszuwählen. Wird die Tabelle durch eine im Baum angezeigte Spaltensuche oder durch den Schalter **Alle | Veröffentlicht** ausgeblendet, wird diese aufgehoben, und eine Meldung weist darauf hin. Drücken Sie Strg+Eingabe, auf dem Mac Cmd+Eingabe, um die Tabelle stattdessen im Tabellen-Explorer zu öffnen. Mit den Pfeiltasten Nach oben und Nach unten im Suchfeld wechseln Sie zwischen den Zeilen.
* Wählen Sie **In Baum anzeigen**, um den Baum und die abgeflachte Liste auf die Tabellen der Ergebnisse oder des gewählten Chips einzugrenzen und die Ordner im Baum zu öffnen, die sie enthalten. Ein Chip über der Liste nennt die Suche und zählt ihre Tabellen. Wählen Sie den Chip, um die Suche erneut zu öffnen, oder das × darauf, um wieder alle Tabellen anzuzeigen. Beim Aktualisieren der Registerkarte **Tabellen** wird die Suche erneut ausgeführt.
* Wählen Sie **Kopieren**, um die aufgelisteten Tabellen zu kopieren, eine pro Zeile, mit Name, Pfad, passenden Spalten und deren Typen der jeweiligen Tabelle, durch Tabulatoren getrennt.

**In Baum anzeigen** und **Kopieren** sind verfügbar, sobald die Suche mit mindestens einer Tabelle abgeschlossen ist.

Ein über MCP verbundener KI-Assistent findet dieselben Tabellen mit `table_find(column=...)`. Er gleicht den gesamten Namen, einen Teil davon, den Anfang oder das Ende ab, oder mit `column_match='fuzzy'` ähnliche Namen, und gibt die Typen der passenden Spalten zurück und bei einem unscharfen Abgleich, wie ähnlich die beste Spalte ist.


### Werte suchen

Um herauszufinden, welche Tabellen einen Wert enthalten, wählen Sie im Menü **Aktionen** auf der Registerkarte **Tabellen** die Option **Werte in Daten suchen… (langsam)** oder klicken Sie mit der rechten Maustaste auf eine Tabelle und wählen Sie sie dort, um nur in dieser Tabelle zu suchen. Geben Sie den Wert ein, wählen Sie **Enthält**, um einen Teil eines Werts abzugleichen, und wählen Sie **Suchen**. Jede Tabelle, die den Wert enthält, wird mit den Spalten, in denen er vorkommt, und einigen der passenden Werte aufgelistet. Doppelklicken Sie auf eine Tabelle oder drücken Sie die Eingabetaste, um sie im Tabellen-Explorer zu öffnen. Eine Spalte öffnet die Tabelle gefiltert nach den passenden Zeilen.

Beachten Sie vor der Suche Folgendes:

* Die Suche liest jede Zeile jeder durchsuchten Tabelle, kann daher sehr langsam sein und viele Warehouse-Ressourcen beanspruchen. Das Fenster warnt Sie, und die Suchschaltflächen bleiben deaktiviert, bis eine Suche abgeschlossen ist.
* Sie sehen nur Zeilen, die Sie ohnehin öffnen könnten. Die Sicherheit auf Zeilenebene gilt für jede Suche.
* Der Abfrageverlauf Ihres Warehouse zeichnet die Werte auf, nach denen Sie suchen.
* Die Suche umfasst die Textspalten von Tabellen. Tabellen, die noch nicht erstellt wurden, werden übersprungen und in einer Warnung genannt.
* Die Ergebnisse kommen seitenweise. Wenn die Statuszeile meldet, dass die Suche vorzeitig beendet wurde, wählen Sie **Weiter suchen**, um mit den noch nicht durchsuchten Tabellen fortzufahren.

Ein über MCP verbundener KI-Assistent verwendet `table_value_search`. Es gibt die Tabellen und Spalten zurück, die den Wert enthalten, nie die Werte selbst. Wenn Sie den KI-Assistenten in einem Projekt bitten, einen Wert zu finden, sendet Weave die Namen der passenden Tabellen und Spalten an den Anbieter des Sprachmodells.



## CSV-Datei importieren

**So wandeln Sie eine CSV-Datei in eine neue Tabelle in diesem Projekt um:**

1. Ziehen Sie die Datei von Ihrem Computer auf die Liste **Tabellen** des Projekts oder wählen Sie in der Symbolleiste **Neu** > **Tabelle aus CSV-Datei**, legen Sie die Datei auf dem Feld ab oder klicken Sie auf **CSV-Datei auswählen**.
2. PlaidCloud lädt die Datei in Ihr **Personal Temp Drive** hoch – oder in das **Temp Drive** des Workspace, falls Sie keines haben – und importiert sie in eine neue Tabelle auf oberster Ebene der Liste, benannt nach der Datei: `Sales Data.csv` wird zu `sales_data`. Hat das Projekt bereits eine Tabelle mit diesem Namen, erhält die neue eine Nummer, etwa `sales_data_2`.
3. Die Liste wird mit der neuen ausgewählten Tabelle aktualisiert, und **Ihre Daten auf einen Blick** öffnet sich dafür. Was das Fenster zeigt, lesen Sie unter [Mit Ihrer eigenen CSV beginnen](/de/get-started/quickstart/#mit-der-eigenen-csv-datei-beginnen).

Es werden nur Dateien mit der Endung `.csv` akzeptiert. Sie benötigen die Berechtigung zum Erstellen von Tabellen und zum Schreiben in den Dokumentenspeicher, und ein gesperrtes Projekt nimmt keine CSV an, bis es entsperrt ist. Schlägt der Import fehl, nennt das Fenster den Grund, und Ihr Projekt bleibt unverändert. PlaidCloud löscht die hochgeladene Datei aus dem Temp-Laufwerk, sobald der Import abgeschlossen ist, unabhängig davon, ob er erfolgreich war; andernfalls löscht das Temp-Laufwerk sie nach einem Tag. Ein Import, der keine Antwort erhält, weil die Verbindung abgebrochen wurde oder eine Zeitüberschreitung hatte oder ein Gateway-Fehler ohne die eigene Meldung von PlaidCloud zurückkam, behält die hochgeladene Datei, da der Import möglicherweise noch abgeschlossen wird; das Temp-Laufwerk löscht sie nach einem Tag.

## Verschieben


**So verschieben Sie eine Tabelle:**


1. Ziehen Sie sie in den Ordner, in dem sie liegen soll

Um eine Tabelle auf die oberste Ebene des Projekts zu verschieben, ziehen Sie sie auf die freie Fläche unter der letzten Zeile. In Ordnerauswahlen ist `/` die oberste Ebene des Projekts.

## Umbenennen


**So benennen Sie eine Tabelle um:**


1. Klicken Sie mit der rechten Maustaste auf die Tabelle
2. Wählen Sie die Option zum Umbenennen
3. Geben Sie den neuen Namen ein und speichern Sie ihn
4. Die Tabelle ist nun umbenannt, behält aber ihren ursprünglichen eindeutigen Bezeichner.

## Leeren


**So leeren Sie eine Tabelle:**


1. Klicken Sie mit der rechten Maustaste auf die Tabelle
2. Wählen Sie **Tabelle leeren**



## Löschen


**So löschen Sie eine Tabelle:**


1. Wählen Sie die Tabellen in der Hierarchie aus
2. Öffnen Sie **Aktionen** und wählen Sie **Ausgewählte Tabelle(n) löschen**
3. Beim Löschen wird geprüft, ob die Tabelle von Workflow-Schritten oder Ansichten verwendet wird. Ist das der Fall, werden Sie aufgefordert, diese Zuordnungen zu entfernen, bevor das Löschen erfolgen kann.
4. Tabellen, die nicht verwendet werden, sind unter **Löschen der Tabelle bestätigen** aufgelistet, jeweils mit ihrem Namen und den Ordnern, in denen sie abgelegt sind, etwa *Sales (in /Finance, /Archive)*. Eine Tabelle, die in mehreren Ordnern abgelegt ist, wird einmal aufgelistet und einmal gelöscht. Klicken Sie auf **Tabellen löschen**, um sie zu löschen.

*Hinweis: Sie können die Tabellen auch erzwungen löschen. Beim erzwungenen Löschen bleiben Verweise defekt zurück, daher sollten Sie diese Option sparsam einsetzen.*


### Zuletzt gelesen

Das Löschfenster, das für eine verwendete Tabelle geöffnet wird, zeigt, wann die Tabelle zuletzt gelesen wurde, zum Beispiel **Last read 3 days ago by** eine Person oder ein Schritt, sodass Sie eine Tabelle, die niemand verwendet, von einer unterscheiden können, die noch in Gebrauch ist. PlaidCloud entnimmt dies dem eigenen Abfrageverlauf Ihres Warehouse und lässt Lesezugriffe seiner eigenen Wartungsvorgänge außen vor.

| Warehouse | Was erforderlich ist |
| --- | --- |
| Snowflake | Lesezugriffe stammen aus dem Access History, das Snowflake mit einer Verzögerung von bis zu etwa 3 Stunden aufzeichnet. Die Rolle der Verbindung benötigt die Datenbankrolle `SNOWFLAKE.GOVERNANCE_VIEWER` (`IMPORTED PRIVILEGES` auf der Datenbank `SNOWFLAKE` funktioniert ebenfalls). Die Snowflake-Edition Standard hat keinen Access History. |
| Databricks | Lesezugriffe stammen aus der Lineage-Tabelle, die Databricks ebenfalls mit Verzögerung aufzeichnet, sodass ein kürzlicher Lesezugriff möglicherweise noch nicht angezeigt wird. Die Identität der Verbindung benötigt `USE CATALOG` auf `system`, `USE SCHEMA` auf `system.access` und `SELECT` auf `system.access.table_lineage`. |
| PlaidCloud Lakehouse | Lesezugriffe stammen aus dem eigenen Abfrageverlauf des Lakehouse, der 90 Tage aufbewahrt wird, und es muss nichts gewährt werden. Die Erfassung beginnt, sobald der jeweilige Workspace ein Upgrade erhält, sodass ein Lesezugriff aus der Zeit davor nicht gezählt wird. Eine Ansicht erfasst nur ihren eigenen Namen, sodass ein Lesezugriff über eine Ansicht nicht als Lesezugriff auf die zugrunde liegenden Tabellen zählt. |

Wenn Sie Ihr Warehouse verbinden, empfiehlt [die Verbindungsprüfung](/de/guides/connections/external-lakehouse/#3-prüfen-und-dann-verwenden) jede dieser Berechtigungen, die fehlt, jeweils mit der auszuführenden Anweisung. Sie sind empfohlen, nicht erforderlich: Ohne sie verbindet sich das Warehouse, und das Fenster zeigt **Read history incomplete**.

Kann PlaidCloud den gesamten Verlauf nicht lesen, lautet die Zeile **Read history incomplete** und meldet nie stattdessen „no reads“. Jeder mit direktem SQL-Zugriff auf Ihr Warehouse kann ein Sitzungs-Tag setzen, das ändert, wie seine eigenen Lesezugriffe gekennzeichnet werden.

Ein über MCP verbundener KI-Assistent erhält dieselbe Antwort von `table_describe(include=['last_read'])`.



## Spalten einer Tabelle anzeigen


Wenn Sie eine Tabelle auswählen, öffnet sich ihr Detailbereich. Der Abschnitt **Spalten** listet jede Spalte mit ihrem **Typ** und ihrer **Beschreibung** auf, wobei die Beschreibung aus den **Spalteneigenschaften** stammt. Zeigen Sie auf eine Zeile, um eine lange Beschreibung vollständig zu lesen.

Eine Tabelle, die gerade nicht im Warehouse vorhanden ist, weil ihre Daten abgelaufen sind oder kein Schritt sie erstellt hat, hat keine Spalten, die aufgelistet werden könnten. Der Abschnitt weist darauf hin und zeigt, wie viele Spalten die Tabelle hat. Führen Sie einen Schritt aus, der die Tabelle schreibt, um sie aufzulisten.


## Anzeigen, wo eine Tabelle verwendet wird


Wenn Sie eine Tabelle auswählen, öffnet sich ihr Detailbereich, der die Workflow-Schritte auflistet, die sie berühren:


* **Tabelle erstellt von** – Schritte, die in die Tabelle schreiben
* **Tabelle liefert Daten an** – Schritte, die aus ihr lesen
* **Kann auf diese Tabelle verweisen** – Schritte, die eine Tabelle über eine Variable erreichen, die sich nicht auflösen lässt. Dieser Abschnitt erscheint nur, wenn es solche Schritte gibt.


Die Auswahl einer anderen Tabelle leert diese Listen sofort. Ein Schritt in einem anderen Projekt, das die Daten dieses Projekts gemeinsam nutzt, etwa ein Schritt **Import: Externe Projekttabelle**, der diese Tabelle liest, wird ebenfalls aufgelistet, jedoch ohne seinen Namen oder Workflow, da Sie möglicherweise keinen Zugriff auf dieses Projekt haben. Diese Schritte können einen Moment später als die übrigen erscheinen.


Ein Schritt kann eine Tabelle direkt benennen oder sie über einen Pfad mit einer Variablen erreichen, etwa `/Periods/{period}/Sales`. Hat diese Variable einen aktuellen Wert, erscheint der Schritt in den ersten beiden Listen mit einem Informationssymbol daneben. Zeigen Sie auf die Zeile, um den Pfad so zu sehen, wie ihn der Schritt speichert.


Betrachten Sie diese Zeilen als die schwächere Antwort, die sie sind. Sie beschreiben, was eine jetzt gestartete Ausführung berühren würde – nicht alles, was die Tabelle je berührt hat. Ändern Sie die Variable, und eine andere Tabelle wird gelesen.


Manche Variablen lassen sich nicht auflösen. Entweder hat nichts die Variable gesetzt, oder der Wert, den eine Ausführung verwendet, stammt nicht aus dem Gespeicherten – ein Workflow Loop bezieht seine Variablen bei der Iteration aus Daten, ein Schritt Set Variable weist sie während der Ausführung zu, ein Makro erhält seine Variablen von dem Schritt, der es aufruft, und eine von einem Sensor gestartete Ausführung trägt die eigenen Details dieses Sensors. In jedem dieser Fälle ist das, was zwischen den Ausführungen gespeichert bleibt, ein Rest der letzten Ausführung und kein vertrauenswürdiger Wert. Statt diese zu einer möglicherweise falschen Tabelle aufzulösen, listet PlaidCloud die Schritte namentlich unter **Kann auf diese Tabelle verweisen** auf, zusammen mit der Variablen, die es nicht auflösen konnte, damit Sie sie öffnen und prüfen können.


Ein Schritt, den Ihre Rolle nicht sehen kann, wird dennoch aufgelistet, damit Sie wissen, dass die Tabelle verwendet wird, jedoch ohne seinen Namen oder Workflow, und Sie können ihn nicht öffnen. Er zählt trotzdem mit, wenn Sie die Tabelle löschen. Ein Schritt, den Sie sehen können, wird ohne einen Workflow aufgelistet, den Ihre Rolle ausblendet. Einem Architect wird nichts verborgen.


*Hinweis: Wenn Sie Tabellen aus der Liste **Tabellen** löschen, zählt ein Schritt, der eine Tabelle über einen Pfad erreicht – mit oder ohne Variable –, als Verwendung, auch wenn sich seine Variable nicht auflösen lässt. Das Löschfenster listet den Schritt auf, und das Löschen wird nur fortgesetzt, wenn Sie es erzwingen.*



## Neue Verzeichnisstruktur erstellen


**So fügen Sie einen neuen Ordner hinzu:**


1. Klicken Sie in der Symbolleiste auf die Schaltfläche „Neuer Ordner“

**So fügen Sie einem vorhandenen Ordner einen Ordner hinzu:**


1. Klicken Sie mit der rechten Maustaste auf den Ordner
2. Wählen Sie „Neuer Ordner“

Wenn die Auswahl in einem Ordner liegt, enthält die Eingabeaufforderung für den Namen des neuen Ordners außerdem **Auf oberster Ebene erstellen**. Aktivieren Sie das Kontrollkästchen, um den neuen Ordner stattdessen auf der obersten Ebene des Projekts anzulegen.


## Daten anzeigen (Tabellen-Explorer)


Tabellendaten werden mit dem Data Explorer angezeigt. Der Data Explorer bietet eine Rasteransicht der Daten sowie eine spaltenweise Zusammenfassung von Werten und Statistiken. Filtern per Mausklick und der Export in gängige Dateiformate sind beide möglich. Die Filterauswahl kann außerdem als Schritt Extract gespeichert werden, der in einem Workflow verwendbar ist.



## Tabelle für Berichte veröffentlichen


Dashboard-Visualisierungen sind bewusst auf Tabellen beschränkt, die veröffentlicht wurden. Beim Veröffentlichen einer Tabelle können Sie einen eindeutigen Namen vergeben, der die Daten besser kennzeichnet. Das kann nützlich sein, wenn die Tabelle im Workflow, der sie erzeugt hat, einen unscheinbareren Namen trägt, aber für diejenigen, die Dashboards erstellen, einen klareren Namen benötigt.


Veröffentlichte Tabellen haben keine zugeordneten Pfade. Sie erscheinen als Liste von Tabellen zur Verwendung im Dashboard-Bereich.



## Tabelle für Ansichtsrollen markieren


Die Anzeige von Tabellen für verschiedene Rollen lässt sich über die Kontrollkästchen „Explorer“ oder „Manager“ steuern. Müssen mehrere Tabellen aktualisiert werden, wählen Sie die Tabellen in der Hierarchie aus und wählen Sie im Menü „Aktionen“ der oberen Symbolleiste die gewünschte Ansichtsrolle aus.



## Notizen zur Beschreibung des Tabelleninhalts


Fügen Sie einer Tabelle eine Notiz hinzu, um die Daten besser zu verstehen.



## Form, Größe und Zeitpunkt der letzten Aktualisierung einer Tabelle anzeigen


Die Anzahl der Zeilen und Spalten sowie die Datengröße jeder Tabelle werden in der Tabellenhierarchie angezeigt. Bei sehr großen Tabellen (mehrere Millionen Zeilen) kann die Zeilenanzahl geschätzt sein, und ein Hinweis auf die ungefähre Zeilenanzahl wird angezeigt.



## Weitere Tabellenattribute anzeigen


**So zeigen und bearbeiten Sie weitere Tabellenattribute:**


1. Wählen Sie eine Tabelle aus
2. Klicken Sie, um das Kontextformular der Tabelle rechts anzuzeigen.


## Einen Clustering-Schlüssel festlegen

Ein Clustering-Schlüssel nennt die Spalten, nach denen die Daten einer Tabelle organisiert werden, sodass Abfragen, die nach ihnen filtern, schneller laufen. Tabellen in Snowflake, Databricks und Databend nehmen einen Schlüssel an; bei jedem anderen Warehouse wird der Schlüssel abgelehnt, mit einer Meldung, die das Warehouse des Projekts nennt. Eine Databricks-Tabelle nimmt höchstens vier Spalten an, weil Databricks Liquid Clustering verwendet. In Snowflake aktiviert ein Clustering-Schlüssel Automatic Clustering, was Credits verbraucht.

**So legen Sie einen Clustering-Schlüssel fest:**

1. Wählen Sie die Tabelle in der Liste **Tabellen** aus und wählen Sie **Tabellendetails anzeigen/bearbeiten**.
2. Wählen Sie unter **Clustering-Schlüssel** eine Spalte aus der Liste aus und klicken Sie auf **Hinzufügen**. Wiederholen Sie dies für jede Spalte; die Reihenfolge der Spalten ist wichtig. Mit den Pfeiltasten neben einer Spalte verschieben Sie sie nach oben oder unten, und mit ihrer Entfernen-Schaltfläche nehmen Sie sie aus dem Schlüssel.
3. Klicken Sie auf **Aktualisieren**. Wenn Sie alle Spalten entfernen und auf **Aktualisieren** klicken, wird der Schlüssel entfernt.

**Clustering-Schlüssel** erscheint nur bei einer bereits vorhandenen Tabelle, die im Warehouse Daten hat, nicht bei einer Tabelle, die Sie gerade erstellen, und nicht bei einer Ansicht, in einem Projekt in Snowflake, Databricks oder Databend. Ohne die Rolle `analyze.table.write` ist er schreibgeschützt. Wird die Tabelle gespeichert, der Schlüssel aber nicht, bleibt das Fenster mit *Die Tabelle wurde gespeichert, ihr Clustering-Schlüssel jedoch nicht:* und dem Grund geöffnet; klicken Sie auf **Aktualisieren**, um es erneut zu versuchen.

Der Schlüssel wird sofort auf der Tabelle im Warehouse gesetzt. Eine Tabelle, die im Warehouse noch keine Daten hat, zeigt keine Gruppe **Clustering-Schlüssel**; geben Sie ihr über REST oder durch einen KI-Agenten einen Schlüssel, und sie erfasst den Schlüssel und wendet ihn an, wenn die Tabelle erstellt wird. PlaidCloud behält den Schlüssel, wenn es die Tabelle neu erstellt oder kopiert, auch wenn Sie ein Projekt in ein anderes im selben Warehouse kopieren. In Snowflake behält es den Schlüssel außerdem, wenn Sie die Tabelle auf eine frühere Version wiederherstellen oder ihren Branch wechseln. Eine Schlüsselspalte, die die neue Tabelle nicht mehr hat, wird ausgelassen.

Über REST nimmt `PUT /rest/v1/analyze/table/cluster-by` die Werte `project_id`, `table_id` und `keys` entgegen, und eine leere Liste `keys` entfernt den Schlüssel; dafür ist `analyze.table.write` erforderlich. Beim Erstellen einer Tabelle über REST wird `cluster_by` übergeben. Ein KI-Agent setzt den Schlüssel mit `cluster_by` bei `table_upsert`, das die Tabelle mit dem Schlüssel erstellt oder ihn bei einer vorhandenen Tabelle ändert. Eine Ansicht wird abgelehnt.

## Tabelle optimieren

In einem StarRocks-Lakehouse schreibt PlaidCloud jede Tabelle als Parquet mit zstd-Komprimierung, das weniger Speicher belegt als unkomprimierte Dateien. Die Komprimierung gilt für neue Schreibvorgänge. Die vorhandenen Dateien einer Tabelle ändern sich, wenn ein Workflow die Tabelle das nächste Mal überschreibt oder ersetzt oder wenn Sie sie optimieren.

Die Aktion `optimize` schreibt jede Datendatei einer Tabelle direkt in der Tabelle neu. Die Liste **Tabellen** hat dafür keinen Befehl; verwenden Sie REST oder einen KI-Agenten. Das ist nicht **Optimierung…** im Menü einer veröffentlichten Tabelle; siehe [Die Optimierungsrichtlinie einer Tabelle wählen](/de/guides/data/publish/#die-optimierungsrichtlinie-einer-tabelle-wählen).

- `POST /rest/v1/analyze/table/table-action` mit `project_id`, `table_id` und `action` auf `optimize` gesetzt. Dafür ist `analyze.table.write` erforderlich, und ein Explorer des Projekts wird abgelehnt.
- `table_optimize` mit `action` auf `optimize` gesetzt, für einen KI-Agenten.

PlaidCloud prüft, ob der Name eine Tabelle des Projekts ist; eine Ansicht oder ein nicht vorhandener Name wird mit *„…“ kann nicht optimiert werden: Es ist keine Tabelle in diesem Projekt.* abgelehnt. Andernfalls antwortet es mit `started`, sobald das Neuschreiben in die Warteschlange gestellt ist, und schreibt die Dateien im Hintergrund neu, was bei einer großen Tabelle Stunden dauert. Ein Neuschreiben, das länger als 4 Stunden läuft, wird abgebrochen und schlägt fehl. Optimieren Sie dieselbe Tabelle erneut, während ihr Neuschreiben läuft oder wartet, antwortet es mit `running` und startet nichts weiter, unabhängig davon, welcher Server die Anfrage erhalten hat. Neuschreibvorgänge verschiedener Tabellen können sich hintereinander in die Warteschlange einreihen.

Die Tabelle behält ihren Verlauf, ihre gehaltenen Snapshots, Branches und Eigenschaften.

Ändert sich die Tabelle, während sie neu geschrieben wird, wird nichts neu geschrieben, und das Ergebnis lautet `changed`. Führen Sie `optimize` erneut aus, wenn die Tabelle ruhig ist.

Für 7 Tage nach dem Ende einer Optimierung der Tabelle enthält jede `optimize`-Antwort für diese Tabelle `last_result`: ihren `status` (`success`, `changed` oder `failed`) und `finished_at`, den Zeitpunkt des Endes. Ein fehlgeschlagenes Neuschreiben wird außerdem von PlaidCloud protokolliert. Erneutes Anfragen startet ein weiteres Neuschreiben, sofern nicht bereits eines läuft.

Die früheren Dateien bleiben in den früheren Versionen der Tabelle, sodass die Tabelle beides speichert, bis diese Versionen ablaufen. Ihr Speicherbedarf steigt zunächst und sinkt erst, wenn sie ablaufen, und nicht, solange ein Halt sie aufbewahrt; siehe [Verlauf und Time Travel](/de/guides/projects/managing-storage/#verlauf-und-time-travel).

In einem Databend-Projekt verdichtet `optimize` die Tabelle, bevor es antwortet, und `find_candidates` und `recluster` stehen ebenfalls zur Verfügung. Bei StarRocks sind sie nicht verfügbar. Bei jedem anderen Warehouse wird `optimize` abgelehnt; ein KI-Agent erhält die Antwort `not_supported_for_dialect`.

## Tabelle duplizieren


**So duplizieren Sie eine Tabelle:**


1. Wählen Sie die Tabelle aus.
2. Klicken Sie in der Symbolleiste auf **Aktionen** › **Ausgewählte Tabellen duplizieren**.

Die Kopie ist vom Original unabhängig: Sie übernimmt weder dessen Schritte noch dessen veröffentlichten Namen.


## Panel-App aus einer Tabelle erstellen


Wählen Sie eine Tabelle oder Ansicht aus und wählen Sie im Menü **Neu** oder im Kontextmenü **Panel-App erstellen**. Das Dialogfeld **Neue Studio-App** öffnet sich mit dem bereits gewählten Projekt und der Tabelle. Die App übernimmt den Namen der Tabelle; ändern Sie ihn nach Wunsch und wählen Sie dann **Erstellen**, und Panel Studio öffnet sie mit Weave, bereit zum Erstellen der ersten Seite. Der Befehl ist verfügbar, wenn Sie eine einzelne Tabelle oder Ansicht auswählen, Bearbeitungszugriff auf das Projekt haben und das Projekt nicht schreibgeschützt ist. Siehe [Panel-App erstellen](/de/guides/panel-apps/creating/#mit-einer-tabelle-beginnen).


## Anzeigen, was Tabellen speichern


Die Liste **Tabellen** zeigt neben der Größe jeder Tabelle die Spalten **Aktuelle Daten**, **Verlauf**, **Time-Travel-Tage** und **Hinweis**. **Time-Travel-Tage** ist die eigene Einstellung der Tabelle; **1** bedeutet, dass sie den Standard des Projekts verwendet. Die Statusleiste unter der Liste zeigt die Summe des Projekts: wie viel es speichert und wie viel davon aktuelle Daten und wie viel Verlauf ist. Mit **Geschätzt** markierte Größen stammen aus der Form der Tabelle, bis PlaidCloud sie misst.

Wählen Sie im Menü **Aktionen** die Option **Speicher**, um das Fenster **Speicher** des Projekts zu öffnen, mit Vorschlägen zur Speicherfreigabe und den Time-Travel-Einstellungen. Siehe [Speicher verwalten](/de/guides/projects/managing-storage/#das-fenster-speicher-für-ein-projekt).


## Dateneditor aus einer Tabelle erstellen


Sie können eine Tabelle in einem Schritt in einen konfigurierten Dateneditor umwandeln – wählen Sie die Tabelle aus und wählen Sie im Menü **Neu** oder im Kontextmenü **Dateneditor aus Tabelle erstellen**. PlaidCloud untersucht die Spalten der Tabelle und erstellt die Eingabesteuerelemente des Editors vor. Einzelheiten finden Sie unter [Dateneditor aus einer Tabelle erstellen](/de/guides/projects/managing-data-editors/#dateneditor-aus-einer-tabelle-erstellen).
