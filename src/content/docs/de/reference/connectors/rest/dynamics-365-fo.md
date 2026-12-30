---
title: Dynamics-365-Finance-&-Operations-REST-Konnektor
description: Richten Sie in PlaidCloud eine Verbindung zu Dynamics 365 Finance & Operations ein, um OData-/DMF-Entitäten zu importieren und Journalbuchungen asynchron zu buchen.
sidebar:
  order: 1
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/connectors/rest/dynamics-365-fo.md
---

## API-Dokumentation

Die [OData-v4-Endpunkte](https://learn.microsoft.com/en-us/dynamics365/fin-ops-core/dev-itpro/data-entities/odata) und das [Data Management Framework](https://learn.microsoft.com/en-us/dynamics365/fin-ops-core/dev-itpro/data-entities/data-management-import-export) von D365 F&O dokumentieren die Endpunkte und den Massenextraktionspfad, die dieser Konnektor verwendet.

## So funktioniert die Authentifizierung

Die Verbindung authentifiziert sich als Anwendung über die **Client-Credentials** von Entra ID (Azure AD): Client-ID und Client-Secret einer App-Registrierung werden gegen ein Zugriffstoken getauscht, dessen Geltungsbereich die Ressource der Umgebung ist. Es gibt keine interaktive Anmeldung.

## Konfiguration

| Feld | Typ | Beschreibung |
|---|---|---|
| Name | Text | Anzeigename für diese Verbindung. |
| Umgebungs-URL | Text | Die URL Ihrer D365-F&O-Umgebung, z. B. `https://yourorg.operations.dynamics.com`. |
| Client-ID | Text | Die Anwendungs-ID (Client-ID) der Entra-App-Registrierung. |
| Client-Secret | Text | Das Client-Secret der App-Registrierung. Wird verschlüsselt gespeichert. |
| Mandanten-ID | Text | Ihre Azure-AD-Mandanten-ID. |
| Rechtseinheit / Unternehmen (dataAreaId) | Text | Das Unternehmen, das Journalbuchungen und Massenexporte verwenden, z. B. `USMF`. Ein OData-Abruf verwendet es nicht. |

## Zum Import verfügbare Entitäten

Der Schritt **Import D365 F&O Entity** deckt 15 Entitäten ab, von Hauptkonten und Kunden bis zu Kundenrechnungszeilen und Lagerbewegungen. Jeder Abruf ruft OData direkt auf, mit Filtern für die Felder seiner Entität, oder führt einen Massenexport über das Data Management Framework aus. Die vollständige Feldreferenz finden Sie unter [Import D365 F&O Entity](/de/reference/workflow-steps/dynamics-365-fo/import-d365fo-entity/).

## Journalbuchungen buchen

Der Schritt **D365 F&O: Post Journal Entry** bucht Hauptbuch-Journalbuchungen über die gemeinsame ERP-Schreibpipeline von PlaidCloud: Er übergibt sie an die asynchrone benutzerdefinierte Journalbuchungsaktion von D365 F&O, fragt den Status ab, bis ein Endzustand erreicht ist, und bestätigt die Buchung, bevor sie als gebucht gemeldet wird. Eine Korrektur bucht eine neue Stornobuchung mit vertauschtem Soll und Haben, anstatt die ursprüngliche Buchung zu ändern. Die Feldreferenz finden Sie unter [D365 F&O: Post Journal Entry](/de/reference/workflow-steps/dynamics-365-fo/dynamics-365-fo-post/), die vollständige Anleitung zum Buchen unter [Mit Dynamics 365 Finance & Operations verbinden](/de/guides/connections/dynamics-365-fo/).

## Bekannte Einschränkungen

| Einschränkung | Bedeutung |
|---|---|
| Ein Massenexport startet langsamer | Er wartet auf einen Auftrag in D365 F&O und dauert daher viel länger als ein OData-Abruf derselben Größe. |
| Hauptbuch-Journalköpfe lassen sich nicht nach Datum oder Finanzdimension filtern | Sie kommen ohne beides an, sodass auch ein Workflow sie danach nicht mehr filtern kann. |
## Verwandte Themen

- [Mit Dynamics 365 Finance & Operations verbinden (Anleitung)](/de/guides/connections/dynamics-365-fo/) – Schritt für Schritt: Verbindung erstellen, testen, eine Entität importieren und ein Journal buchen.
- [Import D365 F&O Entity](/de/reference/workflow-steps/dynamics-365-fo/import-d365fo-entity/)
- [D365 F&O: Post Journal Entry](/de/reference/workflow-steps/dynamics-365-fo/dynamics-365-fo-post/)
- [ERP-Buchungsverlauf prüfen](/de/guides/connections/erp-post-history/)
