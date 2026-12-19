---
title: Table Create with Data
description: Écrivez dans une étape de workflow PlaidCloud une petite table saisie à la main, ou collée depuis un tableur ou du texte CSV, sans fichier à importer.
sidebar:
  order: 48
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/workflow-steps/tables/table-create-with-data.md
---

## Description

L'étape **Table : créer avec des données** écrit une table à partir de lignes conservées dans l'étape elle-même. Utilisez-la pour une petite table sans fichier source, comme une liste de codes, un jeu de taux ou une correspondance. Chaque exécution remplace la table cible, ses colonnes comme ses lignes, et la crée si elle n'existe pas.

L'étape accepte jusqu'à 500 lignes et 96 Ko de données. Pour une table plus volumineuse, utilisez une étape [Importer depuis CSV](/fr/reference/workflow-steps/import/import-csv/) ou [Importer depuis Excel](/fr/reference/workflow-steps/import/import-excel/).

Toute personne qui peut ouvrir l'étape peut en voir les données : n'y saisissez ni mots de passe ni informations personnelles.

## Cible

**Table cible** est la table que l'étape écrit. Ce doit être une table, pas une vue.

## Colonnes

Chaque ligne sous **Colonnes** est une colonne de la table. Les boutons au-dessus de la liste sont **Ajouter une colonne** et **Supprimer les colonnes sélectionnées et leurs données**. Chaque colonne doit avoir un **Nom de la colonne** qui lui est propre, et des noms qui ne diffèrent que par la casse comptent pour un seul et même nom.

**Type de données** détermine ce que les cellules de la colonne peuvent contenir :

| Type de données | Ce qu'il faut saisir |
| --- | --- |
| Texte | Un texte quelconque. |
| Numérique | Un nombre, tel que `-1234.56`, avec jusqu'à 28 chiffres avant le séparateur décimal. Il est arrondi à 10 décimales. |
| Devise | Un montant, tel que `-1234.56`, avec jusqu'à 14 chiffres avant le séparateur décimal. Il est arrondi à 4 décimales. |
| Entier | Un nombre entier de -2147483648 à 2147483647. |
| Grand entier | Un nombre entier de -9223372036854775808 à 9223372036854775807. |
| Booléen | `true` ou `false`. |
| Date | Une date, telle que `2026-12-31`. |
| Horodatage | Une date et une heure, telles que `2026-12-31 17:30:00`. |

Une cellule vide est écrite comme null.

## Données

Renseignez les lignes sous **Données**. Les boutons au-dessus sont **Ajouter une ligne** et **Supprimer les lignes sélectionnées**, et le compteur à droite indique combien des 500 lignes vous avez utilisées.

Une cellule qui ne correspond pas au type de données de sa colonne est signalée, et son infobulle indique ce qu'il faut saisir.

## Coller des lignes

1. Cliquez sur **Coller…** au-dessus des lignes.
2. Collez des cellules copiées depuis un tableur, ou du texte CSV. Les options sont réglées d'après le texte, et l'aperçu montre ce qui sera placé dans l'étape.
3. Modifiez une option si l'aperçu n'est pas celui que vous attendez.
4. Cliquez sur **Appliquer**.

| Option | Ce qu'elle fait |
| --- | --- |
| Contient des en-têtes sur la première ligne | Lit la première ligne comme les noms des colonnes plutôt que comme des données. |
| Détecter les types de données | Définit le type de données de chaque colonne d'après les données collées. Une colonne de codes avec des zéros en tête, tels que `007`, reste de type **Texte**. L'option est cochée au départ lorsque les données collées définissent les colonnes, et ne peut pas être utilisée avec **Ajouter aux lignes**. |
| Lignes existantes | **Remplacer les lignes** conserve les colonnes de l'étape, **Ajouter aux lignes** conserve aussi ses lignes, et **Remplacer les colonnes et les lignes** repart des données collées. Affichée lorsque l'étape a des colonnes. |
| Délimiteur | Ce qui sépare les cellules. Choisissez **Aucun (une seule colonne)** lorsque chaque ligne est une cellule unique. |
| Séparateur décimal | Indique si les nombres s'écrivent 1,234.56 ou 1.234,56. |
| Format de date | Indique si le jour ou le mois vient en premier. Affiché lorsqu'une date collée ne commence pas par l'année, et nécessaire avant de pouvoir cliquer sur **Appliquer**. |

Lorsque l'étape a déjà des colonnes, les cellules collées vont dans les colonnes que nomment leurs en-têtes. La casse, les espaces et la ponctuation n'ont pas d'importance : un en-tête *Cost Center* alimente donc une colonne `cost_center`. Une colonne collée dont l'en-tête ne correspond à aucune colonne est écartée, et la fenêtre la nomme. Lorsque le texte collé n'a pas d'en-têtes, ou qu'aucun ne nomme une colonne, les cellules sont placées par position. Les lignes vides sont ignorées.

Les symboles monétaires, les séparateurs de milliers et les montants négatifs entre parenthèses sont reconnus : `(£1,234.50)` devient donc -1234.50. Les cellules qui ne correspondent toujours pas au type de données de leur colonne sont signalées dans l'aperçu, puis dans l'étape, pour que vous les corrigiez.

## Ce qui est vérifié à l'enregistrement

L'enregistrement est refusé tant que les conditions suivantes ne sont pas toutes réunies : l'étape a une table cible et au moins une colonne, chaque colonne a un nom qui lui est propre, aucune cellule n'est signalée et les données respectent les limites. L'étape vérifie de nouveau ses colonnes et ses données à chaque exécution, avant de modifier la table cible.

## Voir aussi

- [Importer depuis CSV](/fr/reference/workflow-steps/import/import-csv/)
- [Importer depuis Excel](/fr/reference/workflow-steps/import/import-excel/)
- [Table Faker](/fr/reference/workflow-steps/tables/table-faker/) : remplir une table avec des données de test générées
