---
title: OAuth-Token
description: Richten Sie OAuth-Token für den PlaidCloud-API-Zugriff ein, um Jupyter-Notebooks, CLI-Tools und benutzerdefinierte Anwendungsverbindungen zu authentifizieren.
sidebar:
  order: 3
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/cli/jupyter/oauth-setup.md
---

PlaidCloud bietet eine REST-API, die jede Anwendung verwenden kann, die HTTP-Anfragen senden kann. Anfragen werden mit OAuth-Token gesichert. JSON-RPC ist veraltet; siehe [JSON-RPC ist veraltet](/de/reference/cli/jupyter/command-line/#json-rpc-ist-veraltet).


## OAuth-Token abrufen

OAuth-Token werden in der PlaidCloud-App generiert. Um die Liste der Ihnen zugewiesenen OAuth-Token anzuzeigen und neue zu generieren, navigieren Sie zu `Analyze > Tools > Registered Systems`.

Dort können Sie vorhandene Token anzeigen oder ein neues erstellen. Verwenden Sie einen Client, dessen **Typ** **API-Client** ist: Ein Client vom Typ **BI / externer Datenfeed** funktioniert nur mit dem BI-Feed.

Ein registriertes System handelt in Ihrem Namen. Es besitzt Ihre Berechtigungen und keine weiteren, und es öffnet die Dokumentenkonten und verwendet die Verbindungen, die Sie öffnen und verwenden können.

## OAuth-Konfigurationsdatei von PlaidCloud herunterladen
Wählen Sie „Register a New System“.

Füllen Sie das Formular aus und notieren Sie sich den eingegebenen Namen, damit Sie den Eintrag in der Liste wiederfinden.

Öffnen Sie nach der Erstellung den Datensatz des registrierten Systems, indem Sie auf das Zahnradsymbol klicken.  Daraufhin wird der Text der Konfigurationsdatei angezeigt.  

HINWEIS: Wählen Sie oben in der Dropdown-Liste unbedingt das Projekt aus, für das Sie diese Verbindung verwenden möchten.  Dadurch wird die eindeutige Projektkennung zur Konfiguration hinzugefügt.

Kopieren Sie diesen Text in eine Datei plaid.conf auf Ihrem System.  Legen Sie sie im Verzeichnis .plaid ab.

## Konfigurationsdatei lokal erstellen
Erstellen Sie ein Verzeichnis eine Ebene oberhalb Ihres Notebook-Verzeichnisses oder des Verzeichnisses, in dem Sie die Befehlszeile verwenden möchten.  Nennen Sie das Verzeichnis `.plaid`.

Erstellen Sie im Verzeichnis `.plaid` eine Datei namens `plaid.conf` und fügen Sie den oben kopierten Inhalt ein.  Speichern Sie die Datei. Danach können Sie sich mit den PlaidCloud Utilities und den RPC-Methoden verbinden.


## Zertifikatsprüfungen

Ab Version 1.29.0 prüft `plaidcloud-rpc` standardmäßig das TLS-Zertifikat Ihres Workspace, unabhängig davon, ob die Verbindung über Argumente, über `plaid.conf` oder über die Umgebungsvariable `__PLAID_VERIFY_SSL__` konfiguriert wird. Eine Verbindung, die es nicht prüfen darf, etwa eine über einen Netzwerk-Proxy, dessen Zertifikat Ihr Rechner nicht als vertrauenswürdig einstuft, benötigt `verify_ssl: false` in `plaid.conf`, `__PLAID_VERIFY_SSL__` mit dem Wert `False`, wo die Umgebungsvariablen von PlaidCloud die Verbindung konfigurieren, oder `verify_ssl=False` als übergebenes Argument. Eine PlaidXL-Verbindung (`PlaidXLConnect`) prüft das Zertifikat anhand der vertrauenswürdigen Zertifikate Ihres Betriebssystems, sodass ein Netzwerk-Proxy, dem Ihr Computer bereits vertraut, weiterhin funktioniert.

## Das Secret eines registrierten Systems ersetzen

Wenn das Secret eines registrierten Systems offengelegt worden sein könnte, ersetzen Sie es. Öffnen Sie in **Identität** den Eintrag **API-Clients**, wählen Sie in der Zeile des Clients **Geheimnis neu generieren** und dann **Neu generieren**. Ein Fenster zeigt das neue Secret zum Kopieren an. Die Aktion wird nur angezeigt, wenn Sie die Berechtigung haben, Sicherheitsgruppen zu ändern.

Um es stattdessen über die REST-API zu ersetzen, verwenden Sie die Client-ID aus seiner Konfiguration:

```text
POST /rest/v1/analyze/oauth/client/rotate-secret?clientid=<client id>
```

Nur der Inhaber des registrierten Systems kann sein Secret ersetzen. Die Antwort enthält das neue Secret. Mit dem alten lässt sich kein Token mehr abrufen, und bereits ausgestellte Token funktionieren, bis sie ablaufen. Aktualisieren Sie daher jede `plaid.conf`-Datei, die es verwendet.


## Erweiterte Einsatzmöglichkeiten

Es ist zwar praktisch, den Ordner `.plaid` in der Nähe der Verwendungsstelle abzulegen, er kann aber an jeder beliebigen Stelle im übergeordneten Verzeichnisbaum liegen.  Beim Initialisieren wird der Verzeichnisbaum nach oben durchlaufen, bis das Verzeichnis `.plaid` gefunden wird.

Das Ablegen des Verzeichnisses `.plaid` weiter oben kann sinnvoll sein, wenn mehrere Vorgänge Zugriff benötigen, aber nicht in denselben tiefer liegenden Verzeichnisstrukturen nebeneinander bestehen können.


## Optionale Pfadangaben
Wenn Sie eine lokale Jupyter-Notebook-Installation verwenden oder über die Befehlszeile arbeiten, können Sie mit den Hilfstools Daten, Excel-Dateien und andere Daten exportieren sowie lokale Daten in DataFrames einlesen. Dafür ist eine Datei paths.yaml erforderlich.

Erstellen Sie zusätzlich zur Datei `plaid.conf` eine Datei `paths.yaml`.  Die Datei `paths.yaml` muss sich im Verzeichnis `.plaid` auf derselben Ebene wie die Datei `plaid.conf` befinden.  Sie sollte die folgenden Pfadangaben enthalten:

```yaml
paths:
 PROJECT_ROOT: '{WORKING_USER}/Documents'
 LOCAL_STORAGE: '{PROJECT_ROOT}/local_storage'
 DEBUG: '{PROJECT_ROOT}/local_storage'
 REPORTS: '{PROJECT_ROOT}/reports'
 
 create: []
 local: {}
```
