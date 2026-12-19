---
title: Explorateur de workflow
description: Utilisez l'Explorateur de workflow PlaidCloud pour consulter les détails d'un workflow, la configuration des étapes, l'historique d'exécution et les informations de dépendance.
sidebar:
  order: 1.1
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/guides/workflows/workflow-explorer.md
---

Pour consulter les détails d'un workflow, trouvez-le dans le projet, puis double-cliquez dessus pour l'ouvrir dans l'explorateur.

![Explorateur de workflow](/images/workflow_explorer.png)

Vous pouvez ici gérer les étapes du workflow : créer ou modifier des étapes existantes, changer leur ordre, exécuter des étapes, etc.

## Créer une étape

Cliquez sur **Créer une étape** et choisissez un type d'étape. Le menu classe les types d'étape dans les mêmes dossiers que la [palette d'étapes](/fr/guides/workflows/advanced-workflows/#la-palette-détapes) du canevas de workflow avancé, et l'onglet **Étapes** d'un projet propose le même menu sous **Nouveau** → **Nouvelle étape**. Si une étape est sélectionnée dans la liste, une nouvelle étape Table Extract, Table Inner Join, Table Outer Join, Table Anti Join, Table Cross Join ou Table Lookup part de la table que cette étape écrit : celle-ci devient la source de la nouvelle étape (la table de gauche, pour une jointure ou une recherche), et les colonnes sont renseignées comme le ferait **Inspecter la source**. Une remarque au bas du formulaire l'indique. Changez la source si la nouvelle étape doit lire autre chose. Rien n'est enregistré tant que vous n'enregistrez pas l'étape.

## Redimensionner les sections d'une étape

Sur l'onglet **Général** d'un formulaire d'étape, sur l'onglet **Filtres** lorsqu'un filtre source se trouve au-dessus du filtre de résultat, sur **Filtres de pilotage** dans Allocation Split, sur l'onglet **Sortie** de Table Inner Join, Table Outer Join, Table Anti Join et Table Lookup, sur l'onglet **Paramètres** de Table Create with Data, et sur l'onglet **Source** d'étapes telles que Extraire SQL, TM1 : interroger un cube et User Defined Transform, les paramètres se trouvent au-dessus d'une table ou d'un éditeur principal, avec une barre entre les deux. Faites glisser la barre pour donner plus de place à la table ou à l'éditeur, ou aux paramètres. Double-cliquez sur la barre pour revenir à la valeur par défaut.

Votre taille est mémorisée dans ce navigateur. La table ou l'éditeur principal conserve au moins six lignes à l'écran. Lorsque la fenêtre est trop basse, les paramètres situés au-dessus de la barre défilent d'abord dans une zone plus petite, et l'onglet ne défile que si cela ne laisse pas la place pour les six lignes. Le mappage des champs d'une jointure a la hauteur de ses lignes, de 2 à 6, et défile au-delà.
