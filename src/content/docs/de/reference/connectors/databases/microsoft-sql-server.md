---
title: Microsoft SQL Server
description: Konfigurieren Sie in PlaidCloud eine Microsoft-SQL-Server-Verbindung, um Daten Ihrer SQL-Server-Datenbanken abzufragen, zu importieren und zu exportieren.
sidebar:
  order: 1
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/connectors/databases/microsoft-sql-server.md
---

**Microsoft SQL Server** ist die relationale Datenbank, die häufig zu lokalen Microsoft-Unternehmensumgebungen gehört. Mit diesem Connector lesen und schreiben Sie SQL-Server-Tabellen. Unterstützt werden sowohl die SQL-Server-Authentifizierung (Benutzername/Passwort) als auch die integrierte Authentifizierung; für Bereitstellungen in Netzwerken ohne direkte Verbindung stehen SSL und SSH-Tunneling zur Verfügung.

## Dokumentation des Herstellers
[Microsoft-SQL-Server-Dokumentation](https://learn.microsoft.com/en-us/sql/sql-server/).

## Konfiguration

Diese Felder werden beim Erstellen oder Bearbeiten der Verbindung angezeigt. Welche Felder erforderlich oder optional sind, hängt von den aktivierten Authentifizierungsoptionen ab.

### Identifikation

| Feld | Typ | Beschreibung |
|---|---|---|
| Name | Text | Anzeigename dieser Verbindung. |
| Alias | Text (mehrzeilig) | Optionaler Alias oder Notizen zur Verbindung. |
| Is active | Schalter | Gibt an, ob die Verbindung aktiviert ist. Deaktivieren Sie sie, um sie zu pausieren, ohne sie zu löschen. |
| Db read only | Schalter | Beschränkt die Verbindung auf Lesevorgänge. |
| Access type | Auswahl | Zugriffsstufe dieser Verbindung: nur lesen, nur schreiben oder lesen und schreiben. |

### Verbindung

| Feld | Typ | Beschreibung |
|---|---|---|
| Db host | Text | Hostname oder IP-Adresse des Datenbankservers. |
| Db port | Zahl | Portnummer für die Datenbankverbindung. |
| Db catalog | Text | Datenbank, Katalog oder Schema, mit dem die Verbindung hergestellt wird. |

### Authentifizierung

| Feld | Typ | Beschreibung |
|---|---|---|
| Standardauthentifizierung verwenden | Schalter | Aktiviert **Benutzer** und **Kennwort**, um sich mit einer SQL-Server-Anmeldung anzumelden. Ist die Option deaktiviert, wird die Verbindung ohne Benutzer gespeichert. Standardmäßig aktiviert. |
| Benutzer | Text | Die SQL-Server-Anmeldung. |
| Kennwort | Passwort | Das Kennwort der Anmeldung. |

### Windows-Domänenkonten

Eine Verbindung, die einen Benutzer nennt, meldet sich bei SQL Server mit **Benutzer** und **Kennwort** als SQL-Server-Anmeldung an, sodass auf diese Weise keine Anmeldung mit einem Windows-Domänenkonto wie `CORP\svc_plaid` möglich ist: Ein Domänenkonto meldet sich nur über die Windows-Authentifizierung an. Eine Verbindung, die keinen Benutzer nennt, meldet sich mit der Windows-Authentifizierung an, und zwar mit dem Konto, unter dem der [PlaidLink-Agent](/de/reference/cli/plaidlink/) läuft. Um sich mit einem Domänenkonto zu verbinden, führen Sie den Agent unter diesem Konto aus und deaktivieren Sie **Standardauthentifizierung verwenden**: Die Verbindung wird dann ohne Benutzer gespeichert. Wenn Sie die Option vor dem Speichern wieder aktivieren, enthalten **Benutzer** und **Kennwort** wieder ihre vorherigen Werte. Eine ältere Verbindung, die mit deaktivierter Option gespeichert wurde, kann noch einen Benutzer enthalten, bis Sie sie erneut speichern.

Solange **Standardauthentifizierung verwenden** aktiviert ist und **Benutzer** einen umgekehrten Schrägstrich enthält, nennt eine Warnung unter **Benutzer** schon während der Eingabe das Konto, etwa *'CORP\svc_plaid' sieht nach einem Windows-Domänenkonto aus. Mit der Standardauthentifizierung ist damit keine Anmeldung möglich. Deaktivieren Sie „Standardauthentifizierung verwenden“ und führen Sie den Agent unter diesem Konto aus.* Es ist nur eine Warnung: Sie können die Verbindung trotzdem speichern und testen.

### SSL / TLS

| Feld | Typ | Beschreibung |
|---|---|---|
| Use ssl | Schalter | Verschlüsselt die Verbindung mit SSL/TLS. |
| Ssl mode | Auswahl | Modus der SSL-Überprüfung (z. B. disable, require, verify-ca, verify-full). |
| Ssl auth client cert | Text (mehrzeilig) | Clientzertifikat (PEM) für die gegenseitige TLS-Authentifizierung. |
| Ssl auth client key | Text (mehrzeilig) | Privater Clientschlüssel (PEM) für die gegenseitige TLS-Authentifizierung. |
| Ssl auth root cert | Text (mehrzeilig) | Root-CA-Zertifikat (PEM) zur Überprüfung des Serverzertifikats. |
| Ssl auth cert revoke | Text (mehrzeilig) | Zertifikatssperrliste, falls Ihre Umgebung eine verwendet. |

### SSH-Tunnel

| Feld | Typ | Beschreibung |
|---|---|---|
| Use ssh | Schalter | Leitet die Verbindung über einen SSH-Bastion-Host. |
| Ssh host | Text | Hostname des SSH-Bastion-Hosts. |
| Ssh port | Zahl | Port des SSH-Bastion-Hosts (Standard 22). |
| Ssh user | Text | Benutzername für den SSH-Bastion-Host. |
| Ssh password | Passwort | Passwort für den SSH-Bastion-Host (bei Passwortauthentifizierung). |
| Use ssh cert | Schalter | Authentifiziert sich am SSH-Bastion-Host mit einem privaten Schlüssel statt mit einem Passwort. |
| Ssh private key | Text (mehrzeilig) | Privater SSH-Schlüssel (PEM) für die Authentifizierung am Bastion-Host. |
| Ssh host key | Text (mehrzeilig) | Erwarteter SSH-Hostschlüssel zur Überprüfung des Fingerabdrucks des Bastion-Hosts. |

### Sonstiges

| Feld | Typ | Beschreibung |
|---|---|---|
| Trust certs | Schalter | — |
| Driver type | Auswahl | — |
