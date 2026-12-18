---
title: Guide du développeur de rapports
description: Rédigez un modèle Typst pour une étape Report Single ou Reports Batch, conservez-le dans le dépôt Git des rapports de votre espace de travail et mettez-le en forme avec la bibliothèque de rapports et le thème de PlaidCloud.
sidebar:
  order: 3
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/workflow-steps/reports/typst-templates/index.md
---

Une étape [Report Single](/fr/reference/workflow-steps/reports/report-single/) ou [Reports Batch](/fr/reference/workflow-steps/reports/reports-batch/) génère chaque PDF à partir d'un modèle écrit en [Typst](https://typst.app/), un langage de balisage pour les documents. Le modèle est un dossier du dépôt Git **reports** de votre espace de travail : chaque enregistrement est donc une version que vous pouvez comparer et restaurer.

Ce guide couvre uniquement ce que PlaidCloud ajoute : l'éditeur, les données que reçoit un modèle, les fichiers dans Git, le thème de l'espace de travail et la bibliothèque `/plaid/v1`. PlaidCloud génère les rapports avec Typst 0.15.1. Pour le langage lui-même, reportez-vous à la documentation de Typst : le [tutoriel](https://typst.app/docs/tutorial/), la [référence](https://typst.app/docs/reference/) et ses pages sur les [scripts](https://typst.app/docs/reference/scripting/) et les [tableaux](https://typst.app/docs/reference/model/table/). Le site de Typst présente sa version la plus récente ; lorsqu'une page ne correspond pas à ce que vous voyez, consultez le [journal des modifications](https://typst.app/docs/changelog/0.15.1/).

- [What a Template Receives](/fr/reference/workflow-steps/reports/typst-templates/what-a-template-receives/) : `data`, les variables, les constantes et le sélecteur de ligne.
- [Template Files in Git](/fr/reference/workflow-steps/reports/typst-templates/files-in-git/) : le dossier, les importations, les images, l'historique et qui peut enregistrer.
- [The Workspace Theme](/fr/reference/workflow-steps/reports/typst-templates/workspace-theme/) : logo, couleurs, polices, papier et pied de page.
- [The Report Library](/fr/reference/workflow-steps/reports/typst-templates/library-reference/) : mise en forme, éléments de page, `keep-table`, `qr`, `barcode` et graphiques.
- [Fonts, Limits and Warnings](/fr/reference/workflow-steps/reports/typst-templates/fonts-limits-and-warnings/) : ce dont dispose le moteur de rendu, où il s'arrête et ce que signifie chaque avertissement.
- [Report Cookbook](/fr/reference/workflow-steps/reports/typst-templates/cookbook/) : une recette pour chaque modèle de départ.

Un modèle ou un fichier qu'il lit qui est introuvable donne un avertissement, et non une erreur : l'étape produit ce qu'elle peut et se termine avec un avertissement qui nomme le chemin. Un chemin de fichier que le modèle construit pendant son exécution, par exemple à partir d'un champ, est remplacé de la même façon. Seul un chemin qu'aucun disque ne peut contenir, comme un nom trop long pour un fichier, interrompt le rendu, tout comme un modèle qui lit à l'intérieur du substitut vide d'un fichier de données manquant comme s'il contenait des données. Une erreur dans le modèle lui-même, comme un champ mal orthographié, est une erreur, affichée avec sa ligne dans l'éditeur.

## Premiers pas

1. Dans une étape Report Single ou Reports Batch, ouvrez l'onglet **Sortie**. Le groupe **Modèle de rapport** contient la liste **Modèle de rapport**, avec **Modifier le modèle** et **Nouveau modèle…** à côté.
2. Sélectionnez **Nouveau modèle…**. Le bouton est désactivé, avec l'info-bulle *Changing report templates needs permission to contribute to the workspace's Git.*, lorsque vous n'avez pas cette autorisation.
3. Dans **Nouveau modèle de rapport**, choisissez un modèle de départ sous **Partir de**, saisissez le dossier à créer dans **Dossier dans le dépôt de rapports de l'espace de travail**, puis sélectionnez **Créer et ouvrir**. La boîte de dialogue indique le fichier qu'elle va créer, sous la forme *Will create statement/main.typ*. Un dossier qui contient déjà un fichier demande d'abord *statement contient déjà un modèle. Le remplacer ?*, et **Remplacer** supprime ses autres fichiers.
4. Modifiez `main.typ`. L'aperçu se redessine un instant après que vous avez cessé de saisir ; **Actualiser l'aperçu** le redessine immédiatement.
5. Sélectionnez **Enregistrer** pour valider les fichiers modifiés en une seule version à votre nom.
6. Sélectionnez **Rendu de test** pour télécharger un vrai PDF, ou **M'envoyer un test** pour vous l'envoyer par e-mail.
7. De retour dans l'étape, choisissez le dossier dans **Modèle de rapport**.

### Modèles de départ

Chaque modèle de départ, sauf **À partir des données de cette étape**, utilise le thème de l'espace de travail : le logo, les couleurs et le pied de page sont donc déjà corrects. [Report Cookbook](/fr/reference/workflow-steps/reports/typst-templates/cookbook/) présente l'idée de chacun.

| Modèle de départ | Ce qu'il vous apporte |
|---|---|
| **Relevé** | Un client par PDF : lignes, solde, conditions. |
| **Facture** | Destinataire de la facture, lignes, taxe et total dû. |
| **Lettre** | En-tête, bloc d'adresse, paragraphes fusionnés. |
| **Rapport tabulaire** | Une table titrée dont l'en-tête se répète sur chaque page. |
| **Page de couverture** | Une page de titre à placer devant n'importe quel dossier. |
| **Vide** | Le thème, un titre et une ligne qui montre comment lire un champ. |
| **À partir des données de cette étape** | Dispose chaque champ des données de l'étape comme première ébauche, sur sa propre page A4 avec des marges de 2 cm. |

**À partir des données de cette étape** n'apparaît que lorsque vous ouvrez la boîte de dialogue depuis une étape, car elle lit les sources, les variables et les constantes de cette étape.

### Ouvrir ou saisir un modèle

**Modifier le modèle** ouvre le modèle que la liste affiche. La première entrée de la liste **Modèle de rapport** est vide et affiche *Choisir un modèle* ; les entrées suivantes sont les dossiers du dépôt des rapports qui contiennent un `main.typ`. **Saisir un chemin…** ouvre **Chemin du modèle**, où vous saisissez le dossier du modèle ou son fichier principal, comme `statement/main.typ`, puis sélectionnez **Utiliser ce chemin**. Un chemin peut contenir des variables `{name}`, renseignées lors de l'exécution de l'étape, par exemple `{year}/statement`. Un tel chemin ne désigne pas un seul modèle : **Modifier le modèle** vous demande donc de modifier le dossier vers lequel il se résout.

## L'éditeur

La fenêtre **Modèle de rapport** contient vos fichiers, les champs de l'étape, un aperçu et les problèmes détectés.

| Partie | Ce qu’elle fait |
|---|---|
| **Enregistrer**, **Historique** | **Enregistrer** valide les fichiers modifiés. [**Historique**](/fr/reference/workflow-steps/reports/typst-templates/files-in-git/#historique-comparaison-et-restauration) liste les versions. |
| **Rendu de test**, **M'envoyer un test** | Génèrent les données de l'étape dans un PDF que vous téléchargez, ou qui vous est envoyé par e-mail, à vous seul. |
| **Thème de l'espace de travail** | Ouvre l'[éditeur de thème](/fr/reference/workflow-steps/reports/typst-templates/workspace-theme/). |
| **Fichiers** | Le dossier du modèle, avec **Nouveau fichier** et **Téléverser une image**. Les fichiers du thème de l'espace de travail sont aussi listés, sous la forme *_theme/theme.json (workspace theme)*. |
| **Champs** | Les sources de l'étape, **Variables** et **Constantes**, avec **Rechercher des champs**. Cliquez sur un champ pour l'insérer à l'emplacement du curseur. |
| **Aperçu** | Les premières pages du rendu, avec le sélecteur de ligne. |
| **Problèmes et avertissements** | Une ligne par problème, avec son **Genre** (**Erreur** ou **Avertissement**), son **Emplacement** et son **Message**. Ouvrez une ligne pour accéder à son emplacement dans le fichier. |

### Aperçu, rendu de test et envoi d'un test

Les trois exécutent vos modifications non enregistrées et lisent les paramètres propres à l'étape tels qu'ils sont dans le formulaire, enregistrés ou non.

- L'aperçu dessine jusqu'aux cinq premières pages, avec *Showing the first 3 of 12 pages.* lorsqu'il y en a davantage.
- **Rendu de test** génère un vrai PDF et le télécharge. Rien n'est écrit dans un compte de documents.
- **M'envoyer un test** génère la ligne comme le fera l'étape et envoie le PDF par e-mail à vous seul, à l'adresse de votre compte PlaidCloud. L'objet est *Test: statement, row 1*, et les avertissements sont listés dans l'e-mail. Sans adresse e-mail sur votre compte, l'envoi est refusé.

L'aperçu, **Rendu de test** et **M'envoyer un test** lisent les 100 premières lignes de chaque table et s'arrêtent à la limite de temps interactive indiquée dans [Fonts, Limits and Warnings](/fr/reference/workflow-steps/reports/typst-templates/fonts-limits-and-warnings/#limites). Une exécution de l'étape lit toutes les lignes.

### Enregistrer

**Enregistrer** valide chaque fichier modifié en une seule version. L'enregistrement est refusé avec *The template changed since you opened it.* lorsqu'une autre personne a enregistré le dossier après que vous l'avez ouvert. L'avertissement propose alors **Recharger en conservant mes modifications**, qui lit sa version et conserve vos modifications dans l'éditeur. Un enregistrement contient au plus 200 fichiers et 5 Mo.
