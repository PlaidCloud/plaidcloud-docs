---
title: Reports Batch
description: Génère des rapports PDF par lot à partir d'une étape de workflow PlaidCloud, afin de produire plusieurs rapports à partir de modèles et de données d'entrée variables.
sidebar:
  order: 2
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/workflow-steps/reports/reports-batch.md
---

## Description



Génère de nombreux rapports PDF à partir d'un seul modèle Typst, pilotés par une table de contrôle. Un rapport est produit pour chaque ligne de la table de contrôle, et les valeurs des colonnes de la ligne servent de paramètres à la génération de ce rapport.

Cas d'usage courants : relevés clients (un PDF par client), états financiers par unité (un PDF par unité opérationnelle), factures (un PDF par commande). Comparez avec [Report Single](/fr/reference/workflow-steps/reports/report-single/) (étape) pour la génération ponctuelle d'un rapport.

Le modèle est un dossier du dépôt Git des rapports de l'espace de travail. Choisissez-en un sous **Modèle de rapport** dans l'onglet **Sortie**, ou sélectionnez **Nouveau modèle…** pour partir d'un modèle de départ. **Modifier le modèle** ouvre l'éditeur, où le menu de ligne permet de prévisualiser n'importe quelle ligne du lot. Consultez le [Guide du développeur de rapports](/fr/reference/workflow-steps/reports/typst-templates/) pour rédiger des modèles et [What a Template Receives](/fr/reference/workflow-steps/reports/typst-templates/what-a-template-receives/#un-rapport-pour-chaque-ligne-du-lot) pour savoir comment une ligne du lot parvient au modèle.

Un fichier que le modèle lit et qui est introuvable donne un avertissement, et non une erreur : chaque ligne produit ce qu'elle peut, et l'étape se termine avec un avertissement qui nomme le chemin. Un modèle introuvable donne aussi un avertissement, mais l'étape ne produit alors rien. Un chemin de fichier que le modèle construit pendant son exécution est remplacé de la même façon. Seul un chemin qu'aucun disque ne peut contenir, comme un nom trop long pour un fichier, interrompt le rendu, tout comme un modèle qui lit à l'intérieur du substitut vide d'un fichier de données comme s'il contenait des données.


## Noms lus par le modèle

Le modèle lit chaque source de l'onglet **Colonnes**, et chaque colonne cible du mappage **Source de données des valeurs d'enregistrement du lot** de l'onglet **Source**, par son nom. Il n'y a pas de section de constantes : chaque ligne du lot fournit au modèle les valeurs de son rapport. Les nouvelles sources se nomment `new_source`, `new_source_2`, etc., et le modèle peut les lire telles quelles.


## Utiliser les valeurs d'une ligne dans les filtres et les expressions

Les filtres et les expressions de colonne d'une source peuvent nommer une colonne du lot entre accolades, afin que chaque rapport lise ses propres lignes, comme dans `table.customer == "{customer}"`. Ce que peut être une valeur dépend de l'endroit où se trouve son espace réservé :

- **Entre guillemets**, elle peut être n'importe quel texte, y compris avec des guillemets et des barres obliques inverses. Une valeur manquante (NULL) est placée sous la forme du mot `None`.
- **Hors des guillemets**, elle doit être un seul nombre tel que Python l'écrit (`5`, et non `05` ou `5,000`), `True`, `False`, `None` ou une liste de textes et de nombres. Une valeur manquante (NULL) est placée sous la forme `None`, et un texte vide est refusé. Mettez une date ou tout autre texte entre guillemets.
- **Pour choisir une colonne par son nom**, écrivez `get_column(table, "{measure}")`, et non `table.{measure}`.

Une ligne dont une valeur ne peut pas se trouver à cet endroit échoue avec un message qui nomme la source, la colonne et la valeur. Les autres lignes sont tout de même générées.


## Contrôles effectués à l'enregistrement

Le nom de chaque source et de chaque colonne du lot doit être renseigné, unique et lisible par le modèle, selon les mêmes règles que pour [Report Single](/fr/reference/workflow-steps/reports/report-single/) (étape), les colonnes du lot remplaçant les constantes : *Batch column name 'unit id' can't be read by the template: use letters, digits and underscores, starting with a letter or underscore.*

Si vous enregistrez avec une table source de lot choisie mais un mappage de lot vide, le mappage est rempli à partir de cette table, comme le ferait Populate.

## Ce qu'un modèle ne peut pas exécuter

Un modèle lit uniquement des fichiers du dépôt des rapports de l'espace de travail, ne peut pas écrire de fichier et ne peut pas télécharger de paquet, comme pour [Report Single](/fr/reference/workflow-steps/reports/report-single/#ce-quun-modèle-ne-peut-pas-exécuter) (étape).


## Table de lot vide

Lorsque la table source du lot ne contient aucune ligne, l'étape se termine avec succès et affiche un avertissement qui nomme la table du lot ; aucun rapport n'est produit.

## Quand une ligne échoue

Une ligne dont le rapport échoue n'empêche pas les autres lignes de produire leur PDF. L'étape se termine ensuite par une erreur qui nomme chaque ligne en échec par son numéro de ligne, son nom de fichier lorsqu'il peut être construit, et la raison, comme dans *1 report rows not rendered: row 3 (…): …; 2 report rows not rendered: row 14 (…): …; row 39 (…): …*. L'étape produit le lot en plusieurs parties, et chaque nombre de l'erreur couvre une partie, non l'ensemble du lot. Les lignes sont numérotées à partir de 0, dans l'ordre où l'étape lit la table du lot. Une erreur longue peut être tronquée : elle ne nomme alors pas forcément toutes les lignes en échec.

Avant le rendu du rapport d'une ligne, l'étape supprime le fichier que la dernière exécution de cette ligne a laissé au même chemin, de sorte qu'une ligne qui échoue ne laisse aucun ancien PDF qu'une étape ultérieure livrerait comme celui de cette exécution. Sans modèle à rendre, l'ancien fichier de chaque ligne est supprimé et rien n'est produit. Voir [Chaque exécution remplace le dernier PDF](/fr/reference/workflow-steps/reports/report-single/#chaque-exécution-remplace-le-dernier-pdf).

Lorsqu'une partie de l'exécution s'arrête avant la fin et s'arrête de nouveau lors d'une nouvelle tentative, par exemple parce qu'elle a manqué de mémoire ou n'a pas pu démarrer, l'erreur en donne la raison, avec la limite de mémoire en cas de manque de mémoire. Elle indique aussi combien de lignes cette partie de l'exécution produisait et donne jusqu'aux trois premiers de leurs numéros de ligne. Certaines de ces lignes peuvent déjà avoir leur PDF.


## Exemples

Aucun exemple pour le moment...
