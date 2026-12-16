---
title: Microsoft SQL Server
description: Configurez une connexion Microsoft SQL Server dans PlaidCloud pour interroger, importer et exporter des données avec vos bases SQL Server.
sidebar:
  order: 1
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/connectors/databases/microsoft-sql-server.md
---

**Microsoft SQL Server** est la base de données relationnelle généralement fournie avec les environnements d'entreprise Microsoft sur site. Utilisez ce connecteur pour lire et écrire des tables SQL Server. Il prend en charge l'authentification SQL Server (nom d'utilisateur et mot de passe) ainsi que l'authentification intégrée ; SSL et le tunnel SSH sont disponibles pour les déploiements sur réseau non plat.

## Documentation officielle
[Documentation de Microsoft SQL Server](https://learn.microsoft.com/en-us/sql/sql-server/).

## Configuration

Ces champs apparaissent lorsque vous créez ou modifiez cette connexion. Le caractère obligatoire ou facultatif d'un champ dépend des options d'authentification que vous activez.

### Identification

| Champ | Type | Description |
|---|---|---|
| Nom | Texte | Nom d'affichage de cette connexion. |
| Alias | Texte (multiligne) | Alias ou notes facultatifs sur la connexion. |
| Actif | Interrupteur | Indique si la connexion est activée. Désactivez-la pour la mettre en pause sans la supprimer. |
| Base en lecture seule | Interrupteur | Limiter la connexion aux opérations en lecture seule. |
| Type d'accès | Liste de sélection | Niveau d'accès de cette connexion : lecture seule, écriture seule ou lecture-écriture. |

### Connexion

| Champ | Type | Description |
|---|---|---|
| Hôte de la base | Texte | Nom d'hôte ou adresse IP du serveur de base de données. |
| Port de la base | Nombre | Numéro de port de la connexion à la base de données. |
| Catalogue de la base | Texte | Base de données, catalogue ou schéma auquel se connecter. |

### Authentification

| Champ | Type | Description |
|---|---|---|
| Utiliser l'authentification basique | Interrupteur | Activer **Utilisateur** et **Mot de passe** pour se connecter avec une connexion SQL Server. Si la case est décochée, la connexion est enregistrée sans utilisateur. Activé par défaut. |
| Utilisateur | Texte | La connexion SQL Server. |
| Mot de passe | Mot de passe | Le mot de passe de la connexion. |

### Comptes de domaine Windows

Une connexion qui indique un utilisateur se connecte à SQL Server avec **Utilisateur** et **Mot de passe** comme connexion SQL Server ; un compte de domaine Windows, tel que `CORP\svc_plaid`, ne peut donc pas se connecter ainsi : un compte de domaine ne se connecte que par l'authentification Windows. Une connexion qui n'indique aucun utilisateur se connecte avec l'authentification Windows, sous le compte avec lequel l'[agent PlaidLink](/fr/reference/cli/plaidlink/) s'exécute. Pour vous connecter avec un compte de domaine, exécutez l'agent sous ce compte et décochez **Utiliser l'authentification basique** : la connexion est alors enregistrée sans utilisateur. Si vous la cochez de nouveau avant d'enregistrer, **Utilisateur** et **Mot de passe** retrouvent leur contenu. Une connexion plus ancienne enregistrée avec la case décochée peut encore contenir un utilisateur jusqu'à ce que vous l'enregistriez de nouveau.

Tant que **Utiliser l'authentification basique** est cochée et que **Utilisateur** contient une barre oblique inverse, un avertissement sous **Utilisateur** nomme le compte au fil de la saisie, par exemple *'CORP\svc_plaid' semble être un compte de domaine Windows. L'authentification basique ne permet pas de se connecter avec ce compte. Décochez « Utiliser l'authentification basique » et exécutez l'agent sous ce compte.* Ce n'est qu'un avertissement : vous pouvez toujours enregistrer et tester la connexion.

### SSL / TLS

| Champ | Type | Description |
|---|---|---|
| Utiliser SSL | Interrupteur | Chiffrer la connexion avec SSL/TLS. |
| Mode SSL | Liste de sélection | Mode de vérification SSL (par ex. disable, require, verify-ca, verify-full). |
| Certificat client SSL | Texte (multiligne) | Certificat client (PEM) pour l'authentification TLS mutuelle. |
| Clé client SSL | Texte (multiligne) | Clé privée client (PEM) pour l'authentification TLS mutuelle. |
| Certificat racine SSL | Texte (multiligne) | Certificat d'AC racine (PEM) pour vérifier le certificat du serveur. |
| Révocation de certificat SSL | Texte (multiligne) | Liste de révocation de certificats, si votre environnement en utilise une. |

### Tunnel SSH

| Champ | Type | Description |
|---|---|---|
| Utiliser SSH | Interrupteur | Faire transiter la connexion par un bastion SSH. |
| Hôte SSH | Texte | Nom d'hôte du bastion SSH. |
| Port SSH | Nombre | Port du bastion SSH (22 par défaut). |
| Utilisateur SSH | Texte | Nom d'utilisateur du bastion SSH. |
| Mot de passe SSH | Mot de passe | Mot de passe du bastion SSH (si l'authentification par mot de passe est utilisée). |
| Utiliser un certificat SSH | Interrupteur | S'authentifier auprès du bastion SSH avec une clé privée plutôt qu'un mot de passe. |
| Clé privée SSH | Texte (multiligne) | Clé privée SSH (PEM) pour l'authentification auprès du bastion. |
| Clé d'hôte SSH | Texte (multiligne) | Clé d'hôte SSH attendue pour vérifier l'empreinte du bastion. |

### Autres

| Champ | Type | Description |
|---|---|---|
| Approuver les certificats | Interrupteur | — |
| Type de pilote | Liste de sélection | — |
