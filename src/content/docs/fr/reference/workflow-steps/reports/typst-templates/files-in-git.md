---
title: Template Files in Git
description: Où se trouvent les fichiers d'un modèle de rapport Typst dans le dépôt Git des rapports de l'espace de travail, comment un modèle importe et lit d'autres fichiers, et comment Historique compare et restaure les versions.
sidebar:
  order: 5
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/workflow-steps/reports/typst-templates/files-in-git.md
---

Un modèle est un dossier du dépôt **reports** de l'espace de travail sur PlaidCloud Git. Un espace de travail sans PlaidCloud Git, ou dont le dépôt n'est pas encore créé, reçoit un avertissement dans l'éditeur et de la part d'une étape, et rien n'est généré ; le dépôt est créé lors de la prochaine mise à jour de la plateforme de l'espace de travail.

## Le dossier du modèle

- Le dossier contient un `main.typ`, le fichier que l'étape génère, et les fichiers qu'il utilise. Le champ **Modèle de rapport** de l'étape stocke le chemin du fichier principal, comme `statement/main.typ` ; un dossier que vous saisissez sous **Saisir un chemin…** reçoit l'ajout de `main.typ`.
- Une étape lit le dépôt dans la version la plus récente au moment de son démarrage : un lot génère donc toutes ses lignes à partir de la même version, quoi qu'il soit enregistré pendant son exécution.
- Le thème de l'espace de travail est le dossier `_theme`. Ce n'est pas un dossier de modèle, et **Nouveau modèle…** le refuse.
- Le dossier de premier niveau `plaid` est la bibliothèque de rapports. Un modèle ne peut ni lire ni enregistrer un fichier qui s'y trouve.
- Un chemin ne peut pas contenir de segment `.`, `..` ou `.git`, de segment vide, ni de caractère parmi `?#%\`, et son dossier de premier niveau ne peut pas être `.forgejo`, `.gitea` ou `.github`.

## Importations, images et fichiers de données

Un chemin dans un modèle est relatif au fichier qui le nomme. Un chemin qui commence par `/` part de la racine du dépôt : les modèles peuvent donc partager des fichiers.

```typ
#import "parts/lines.typ": line-table      // statement/parts/lines.typ
#import "/shared/helpers.typ": shout       // shared/helpers.typ, for any template
#let rates = json("rates.json")            // statement/rates.json
#image("logo.png", width: 3cm)             // statement/logo.png
```

Le moteur de rendu récupère un fichier lorsqu'un modèle le demande. Un fichier qui n'est pas dans le dépôt donne un avertissement, et non une erreur : une image ou un fichier de données est remplacé par un substitut vide, et un fichier importé par un fichier dont les fonctions ne dessinent rien, de sorte que le reste du rapport est tout de même généré. Un chemin que le modèle construit pendant son exécution est remplacé de la même façon. Deux cas interrompent tout de même le rendu : un chemin qu'aucun disque ne peut contenir, comme un nom trop long pour un fichier, et un modèle qui lit à l'intérieur du substitut vide d'un fichier de données comme s'il contenait des données.

Pour une image que vous voulez pouvoir omettre, utilisez `img` de la bibliothèque. Elle prend un chemin à partir de la racine du dépôt, dessine `missing` (rien, par défaut) lorsque le fichier est absent, et émet un avertissement.

```typ
#img("statement/logo.png", width: 3cm, missing: [Logo])
```

- **Nouveau fichier** ajoute un fichier texte, nommé relativement au dossier du modèle, comme `parts/lines.typ`. **Téléverser une image** ajoute un fichier PNG, JPEG, GIF ou SVG, et ne peut pas remplacer `main.typ`. Les fichiers texte tels que `.csv` et `.json` se créent avec **Nouveau fichier**.
- Un modèle ne peut pas télécharger de paquet. Seul ce que PlaidCloud fournit, comme le paquet de codes-barres derrière `qr` et `barcode` de la bibliothèque, est chargé ; toute autre importation `@preview` échoue.
- Les contributeurs peuvent aussi pousser vers le dépôt avec n'importe quel client Git, et un push est une version, comme un enregistrement.

## Qui peut lire et enregistrer

Toute personne qui peut lire les documents de l'espace de travail peut ouvrir un modèle et utiliser **Rendu de test**, **M'envoyer un test**, **Historique** et ses comparaisons. **Enregistrer**, **Nouveau modèle…**, **Créer et ouvrir**, **Téléverser une image** et **Restaurer cette version**, ainsi que, pour le thème, **Enregistrer le thème** et **Téléverser un logo**, exigent l'autorisation de contribuer au Git de l'espace de travail ; sans elle, ces boutons sont désactivés. **Champs**, l'aperçu, **Rendu de test** et **M'envoyer un test** exigent aussi l'autorisation de lire les données de requête, car ils exécutent les propres requêtes de l'étape.

Un enregistrement, un nouveau modèle et une restauration sont chacun une version dont l'auteur est la personne qui l'a effectuée. Un enregistrement contient au plus 200 fichiers et 5 Mo. L'enregistrement d'un dossier qu'une autre personne a modifié après que vous l'avez ouvert est refusé, et, lorsque le dépôt a changé, **Recharger en conservant mes modifications** dans l'avertissement conserve les vôtres. L'enregistrement d'un autre modèle, ou du thème, entre-temps n'est pas un conflit.

## Historique, comparaison et restauration

**Historique** ouvre *History - statement*, qui liste les versions du dossier, la plus récente en premier, sous **Modifier**, **Par** et **Quand**. Seules les versions qui ont touché le dossier sont listées.

- **Afficher les modifications** compare la version sélectionnée à la version actuelle, fichier par fichier, comme *added*, *deleted* ou *changed*. Un fichier qui n'est pas du texte, ou qui dépasse la longueur affichée, n'a pas de comparaison de texte.
- **Aperçu de cette version** dessine les premières pages de cette version avec les données de l'étape.
- **Restaurer cette version** remet le dossier en place sous la forme d'une nouvelle version au-dessus de la version actuelle : rien n'est perdu et vous pouvez l'annuler de la même façon. Les modifications que vous n'avez pas enregistrées dans l'éditeur sont remplacées. Un fichier qui ne peut pas être conservé est nommé : *Restored, except files that cannot be kept*.
