---
title: Étape Delete Old Files
description: Supprimez les fichiers d'un compte de documents plus anciens ou plus récents qu'un âge donné, avec un aperçu des fichiers avant toute suppression.
sidebar:
  order: 23
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/workflow-steps/document/document-delete-old-files.md
---

## Description

Supprime des fichiers d'un compte de documents en fonction de leur âge. Utilisez-la pour éviter qu'un dossier d'exportation ou de dépôt ne grossisse sans limite : supprimez les extractions de la veille ou videz les archives de plus d'un an.

## Configuration

### Fichiers à supprimer

- **Fichier source** — le compte de documents et le dossier dans lesquels travailler. **Utiliser la recherche** limite l'étape aux fichiers dont le nom correspond à votre texte. Pour supprimer cette limite, videz la zone de texte : décocher **Utiliser la recherche** la masque, mais l'étape continue de s'appuyer sur le nom.
- **Modifié** — **Avant** supprime les fichiers modifiés pour la dernière fois avant la date limite, le sens habituel du nettoyage, et **Après** supprime ceux modifiés depuis. La date limite correspond à un nombre de **Minutes**, d'**Heures**, de **Jours**, de **Mois** ou d'**Années** dans le passé. Un mois compte pour 4 semaines et une année pour 52 semaines.
- **Récursif** — désactivé par défaut. Activez-le pour inclure les sous-dossiers. La case **Inclure les sous-dossiers** qu'affiche **Utiliser la recherche** n'a aucun effet sur cette étape.
- **Aperçu** — liste les fichiers qui correspondent à cet instant, chacun avec son heure de **Dernière modification** et son **Chemin du fichier**. Il ne supprime rien.

:::caution[Utilisez Aperçu avant d'exécuter l'étape]
L'exécution de l'étape supprime toujours les fichiers : elle n'a pas de mode d'essai, et la suppression est irréversible. Un chemin erroné avec **Récursif** activé touche plus de fichiers que prévu ; vérifiez donc **Aperçu** avant de planifier l'étape. **Aperçu** utilise le chemin et le nom tels que vous les avez saisis, et ne remplace pas les variables par leurs valeurs.
:::

## Ce que l'étape ne touche pas

- Les dossiers. Seuls les fichiers sont supprimés.
- Le compte entier. Avec **Récursif** activé, la racine d'un compte de documents est refusée, sauf si l'étape filtre par nom, afin qu'une variable de chemin qui se révèle vide ne puisse pas tout effacer.
- Un fichier dont le compte n'indique pas l'heure de dernière modification.
- Un fichier dont le chemin pourrait aussi désigner un autre fichier. Lorsque des fichiers d'un dossier Google Drive portent le même nom, par exemple, aucun d'eux n'est supprimé.
- Sur un compte SFTP, les fichiers d'un dossier vers lequel celui-ci ne fait que pointer par un lien.

## Voir aussi

- [Étapes Document](/fr/reference/workflow-steps/document/)
- [Delete Document File](/fr/reference/workflow-steps/document/delete-document-file/)
- [Liste du répertoire](/fr/reference/workflow-steps/document/directory-listing/)
