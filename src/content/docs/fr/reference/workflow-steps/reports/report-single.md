---
title: Report Single
description: Génère un rapport PDF unique à partir d'une étape de workflow PlaidCloud, avec des modèles, des sources de données et des options de mise en page configurables.
sidebar:
  order: 1
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/workflow-steps/reports/report-single.md
---

## Description



Génère un rapport PDF à partir d'un modèle Typst, alimenté par les données d'une ou de plusieurs tables PlaidCloud. Utilisez-la pour les rapports formels et mis en forme : factures, états financiers, déclarations réglementaires, synthèses à l'image de la marque.

Le modèle est un dossier du dépôt Git des rapports de l'espace de travail. Il définit la mise en page (taille de page, polices, texte fixe, emplacement des tables) ; les tables d'entrée fournissent les données variables. Comparez avec [Reports Batch](/fr/reference/workflow-steps/reports/reports-batch/) (étape) lorsqu'un même modèle doit produire de nombreux rapports (par exemple un par client).

Choisissez un modèle sous **Modèle de rapport** dans l'onglet **Sortie**, ou sélectionnez **Nouveau modèle…** pour partir d'un modèle de départ. **Modifier le modèle** ouvre l'éditeur, avec un aperçu, un rendu de test et un historique des versions. Consultez le [Guide du développeur de rapports](/fr/reference/workflow-steps/reports/typst-templates/) pour rédiger des modèles, et [What a Template Receives](/fr/reference/workflow-steps/reports/typst-templates/what-a-template-receives/) pour les données que l'étape transmet.

Un fichier que le modèle lit et qui est introuvable donne un avertissement, et non une erreur : l'étape produit ce qu'elle peut et se termine avec un avertissement qui nomme le chemin. Un modèle introuvable donne aussi un avertissement, mais l'étape ne produit alors rien. Un chemin de fichier que le modèle construit pendant son exécution est remplacé de la même façon. Seul un chemin qu'aucun disque ne peut contenir, comme un nom trop long pour un fichier, interrompt le rendu, tout comme un modèle qui lit à l'intérieur du substitut vide d'un fichier de données comme s'il contenait des données.


## Noms lus par le modèle

Le modèle lit chaque source de l'onglet **Source**, et chaque constante sous **Constantes du rapport (valeurs fixes)**, par son nom. Les nouvelles sources se nomment `new_source`, `new_source_2`, etc., et le modèle peut les lire telles quelles ; renommez-les pour indiquer ce qu'elles contiennent.

Les filtres et les expressions de colonne d'une source peuvent aussi nommer une constante entre accolades, selon les mêmes règles qu'une colonne du lot. Consultez [Utiliser les valeurs d'une ligne dans les filtres et les expressions](/fr/reference/workflow-steps/reports/reports-batch/#utiliser-les-valeurs-dune-ligne-dans-les-filtres-et-les-expressions).


## Contrôles effectués à l'enregistrement

Le nom de chaque source et de chaque constante doit être :

- **Renseigné** : un nom vide est refusé.
- **Unique** : deux sources, deux constantes, ou une source et une constante ne peuvent pas porter le même nom, car le modèle n'en verrait qu'une : *Source name 'sales' is also a constant name; rename one of them.*
- **Lisible par le modèle** : lettres, chiffres et traits de soulignement, en commençant par une lettre ou un trait de soulignement : *Constant name 'fiscal year' can't be read by the template: use letters, digits and underscores, starting with a letter or underscore.*
- **Différent des mots réservés par le modèle** : `True`, `False`, `None`, `true`, `false`, `none`, `not` et `self` sont interprétés autrement que comme vos données : *Source name 'self' is a word the template reserves, so it can't be read as a name.*

## Ce qu'un modèle ne peut pas exécuter

Un modèle est généré dans son propre dossier privé et ne peut donc pas sortir du cadre de son rapport : il lit uniquement des fichiers du dépôt des rapports de l'espace de travail, il ne peut pas écrire de fichier et il ne peut pas télécharger de paquet. Seul ce que PlaidCloud fournit, comme le paquet de codes-barres derrière `qr` et `barcode`, est chargé.

Un fichier que le modèle demande et qui n'est pas dans le dépôt, ou un chemin qu'aucun disque ne peut contenir, donne un avertissement qui le nomme, et un substitut vide est utilisé. Consultez [Template Files in Git](/fr/reference/workflow-steps/reports/typst-templates/files-in-git/#importations-images-et-fichiers-de-données).

## Chaque exécution remplace le dernier PDF

Avant le rendu d'un rapport, l'étape supprime le fichier que l'exécution précédente a laissé au même chemin. Un rapport qui échoue, ou qui ne démarre jamais, ne laisse aucun ancien PDF qu'une étape ultérieure livrerait comme celui de cette exécution. Un fichier qui ne peut pas être supprimé est écrasé par le nouveau. [Reports Batch](/fr/reference/workflow-steps/reports/reports-batch/) (étape) fait de même pour chaque ligne.

Une étape sans modèle à rendre supprime aussi l'ancien fichier : aucun modèle n'est choisi, son chemin ne peut pas être résolu avec les variables de cette exécution, ce n'est pas un modèle Typst, ou il n'est pas dans le dépôt. L'étape ne produit rien et se termine par un avertissement. Comme aucun nouveau PDF ne le remplace, un ancien fichier impossible à supprimer fait échouer l'étape.

## Quand l'exécution s'arrête avant la fin

Lorsque l'exécution de l'étape s'arrête avant la fin et s'arrête de nouveau lors d'une nouvelle tentative, par exemple parce qu'elle a manqué de mémoire, l'erreur en donne la raison, comme pour [Reports Batch](/fr/reference/workflow-steps/reports/reports-batch/#quand-une-ligne-échoue) (étape).


## Exemples

Aucun exemple pour le moment...
