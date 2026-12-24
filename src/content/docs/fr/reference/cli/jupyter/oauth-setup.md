---
title: Jetons OAuth
description: Configurez des jetons OAuth pour accéder à l'API PlaidCloud et authentifier les Notebooks Jupyter, les outils CLI et les connexions d'applications personnalisées.
sidebar:
  order: 3
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/cli/jupyter/oauth-setup.md
---

PlaidCloud dispose d'une API REST utilisable par toute application capable d'envoyer des requêtes HTTP. Les requêtes sont sécurisées par des jetons OAuth. JSON-RPC est obsolète ; consultez [JSON-RPC est obsolète](/fr/reference/cli/jupyter/command-line/#json-rpc-est-obsolète).


## Obtenir un jeton OAuth

Les jetons OAuth sont générés depuis l'application PlaidCloud. Pour afficher la liste des jetons OAuth qui vous sont attribués et en générer de nouveaux, accédez à `Analyze > Tools > Registered Systems`.

Vous pouvez alors consulter les jetons existants ou en créer un nouveau. Utilisez un client dont le **Type** est **Client API** : un client **BI / flux de données externe** fonctionne uniquement avec le flux BI.

Un système enregistré agit en votre nom. Il détient vos permissions, et pas davantage, et il ouvre les comptes de documents et utilise les connexions que vous pouvez ouvrir et utiliser.

## Télécharger le fichier de configuration OAuth de PlaidCloud
Sélectionnez « Register a New System ».

Remplissez le formulaire et notez le nom saisi afin de le retrouver dans la liste.

Une fois le système créé, ouvrez son enregistrement en cliquant sur l'icône en forme d'engrenage.  Le texte du fichier de configuration s'affiche.  

REMARQUE : veillez à sélectionner, dans la liste déroulante en haut, le projet pour lequel vous souhaitez utiliser cette connexion.  L'identifiant unique du projet sera ajouté à la configuration.

Copiez ce texte dans un fichier plaid.conf situé sur votre système.  Placez-le dans le répertoire .plaid.

## Créer un fichier de configuration en local
Créez un répertoire un niveau au-dessus du répertoire de votre notebook, ou de l'endroit où vous prévoyez d'utiliser la ligne de commande.  Nommez ce répertoire `.plaid`.

Dans le répertoire `.plaid`, créez un fichier nommé `plaid.conf` et collez-y le contenu copié précédemment.  Enregistrez le fichier : vous pourrez alors vous connecter à l'aide des utilitaires PlaidCloud et des méthodes RPC.


## Contrôles du certificat

À partir de la version 1.29.0, `plaidcloud-rpc` vérifie par défaut le certificat TLS de votre espace de travail, que la connexion soit configurée par des arguments, par `plaid.conf` ou par la variable d'environnement `__PLAID_VERIFY_SSL__`. Une connexion qui ne doit pas le vérifier, comme une connexion passant par un proxy réseau dont le certificat n'est pas approuvé par votre machine, nécessite `verify_ssl: false` dans `plaid.conf`, `__PLAID_VERIFY_SSL__` défini sur `False` là où les variables d'environnement de PlaidCloud configurent la connexion, ou `verify_ssl=False` passé en argument. Une connexion PlaidXL (`PlaidXLConnect`) vérifie le certificat par rapport aux certificats approuvés par votre système d'exploitation, de sorte qu'un proxy réseau que votre ordinateur approuve déjà continue de fonctionner.

## Remplacer le secret d'un système enregistré

Si le secret d'un système enregistré a pu être exposé, remplacez-le. Dans **Identité**, ouvrez **Clients API**, choisissez **Régénérer le secret** sur la ligne du client, puis **Régénérer**. Une fenêtre affiche le nouveau secret à copier. L'action n'apparaît que si vous avez l'autorisation de modifier les groupes de sécurité.

Pour le remplacer via l'API REST, utilisez l'ID client figurant dans sa configuration :

```text
POST /rest/v1/analyze/oauth/client/rotate-secret?clientid=<client id>
```

Seul le propriétaire du système enregistré peut remplacer son secret. La réponse contient le nouveau secret. L'ancien ne permet plus d'obtenir de jeton, et les jetons déjà émis fonctionnent jusqu'à leur expiration. Mettez donc à jour chaque fichier `plaid.conf` qui l'utilise.


## Utilisations avancées

Il est pratique de placer le dossier `.plaid` près de son point d'utilisation, mais il peut en réalité se trouver n'importe où dans l'arborescence parente.  Le processus d'initialisation remonte l'arborescence jusqu'à trouver le répertoire `.plaid`.

Placer le répertoire `.plaid` plus haut peut être utile si plusieurs opérations ont besoin d'y accéder mais ne peuvent pas coexister dans les mêmes arborescences de niveau inférieur.


## Spécification facultative des chemins
Si vous utilisez une installation locale de Jupyter Notebook ou travaillez en ligne de commande, vous pouvez, grâce aux outils utilitaires, exporter des données, des fichiers Excel et d'autres éléments, ainsi que lire des données locales dans des dataframes.  Pour cela, un fichier paths.yaml est nécessaire.

En plus du fichier `plaid.conf`, créez un fichier `paths.yaml`.  Le fichier `paths.yaml` doit se trouver au même niveau que `plaid.conf`, dans le répertoire `.plaid`.  Il doit contenir les informations de chemin suivantes :

```yaml
paths:
 PROJECT_ROOT: '{WORKING_USER}/Documents'
 LOCAL_STORAGE: '{PROJECT_ROOT}/local_storage'
 DEBUG: '{PROJECT_ROOT}/local_storage'
 REPORTS: '{PROJECT_ROOT}/reports'
 
 create: []
 local: {}
```
