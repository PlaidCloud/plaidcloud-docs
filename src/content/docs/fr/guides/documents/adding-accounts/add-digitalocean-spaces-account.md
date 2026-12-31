---
title: Ajouter un compte DigitalOcean Spaces
description: Ajoutez un compte de stockage DigitalOcean Spaces à PlaidCloud pour exporter des fichiers de données à l'aide du stockage d'objets compatible S3 de DigitalOcean.
sidebar:
  order: 10
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/guides/documents/adding-accounts/add-digitalocean-spaces-account.md
---

## Configuration de DigitalOcean Spaces

Ces étapes doivent être réalisées dans le panneau de contrôle DigitalOcean.

1. Connectez-vous au [panneau de contrôle DigitalOcean](https://cloud.digitalocean.com)
2. Accédez à **Spaces Object Storage** dans la barre latérale gauche
3. Créez un Space s'il n'en existe pas encore. Notez le nom et la région du Space (par ex. `nyc3`).
4. Accédez à **API > Spaces Keys** (dans la section Tokens)
5. Sélectionnez **Generate New Key**
6. Donnez un nom à la clé
7. Copiez la **Clé** (clé d'accès) et le **Secret**. Conservez-les pour la configuration de PlaidCloud Document ci-dessous. Le secret ne s'affiche qu'une seule fois.
8. Notez l'URL du point de terminaison correspondant à la région de votre Space. Elle suit le modèle `https://{region}.digitaloceanspaces.com` (par ex. `https://nyc3.digitaloceanspaces.com`)

Vous disposez maintenant de tout le nécessaire pour ajouter votre compte DigitalOcean Spaces à PlaidCloud Document.


## Configuration de PlaidCloud Document

1. Connectez-vous à PlaidCloud
2. Sélectionnez l'espace de travail dans lequel le nouveau compte de documents sera créé
3. Accédez à `Document > Manage`
4. Sélectionnez le bouton **Nouveau compte**
5. Sélectionnez `DigitalOcean Spaces` comme Type de service
6. Saisissez un nom et une description
7. Dans le champ **Chemin de départ**, saisissez l'URL du point de terminaison suivie du nom du Space : `https://nyc3.digitaloceanspaces.com/my-space`
8. Saisissez la **Région** (par ex. `nyc3`, `sfo3`, `ams3`)
9. Sélectionnez le **Modèle de sécurité** adapté à votre cas d'usage. En cas de doute, conservez `Private`.
10. Collez la **Clé** dans le champ ID de clé d'accès, sous Identifiants d'authentification
11. Collez le **Secret** dans le champ Clé d'accès secrète, sous Identifiants d'authentification
12. Sélectionnez le bouton Enregistrer : votre nouveau compte de documents est opérationnel

## Ce qui fonctionne avec le compte

Les étapes d'export peuvent écrire des fichiers dans le compte. Ce qui suit ne fonctionne pas encore avec lui :

- importer des fichiers depuis ce compte ou les parcourir
- la plupart des exports Excel, car un export recherche d'abord un classeur existant pour en conserver les autres feuilles
- un export CSV qui ajoute à un fichier ou qui est divisé en plusieurs fichiers
- tout export qui doit échouer lorsque le fichier existe
