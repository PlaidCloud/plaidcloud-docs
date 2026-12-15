---
title: Gérer les variables de workflow
description: Gérez les variables de workflow dans PlaidCloud pour stocker et transmettre des valeurs dynamiques entre les étapes et obtenir une logique de traitement des données flexible.
sidebar:
  order: 14
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/guides/workflows/manage-workflow-variables.md
---

PlaidCloud permet de définir des variables à la fois à la portée du projet et à celle du workflow. Cela permet de définir des variables à l'échelle du projet ou de transmettre facilement des informations d'un workflow à l'autre. Les variables d'un workflow et leurs valeurs se trouvent dans l'onglet **Variables** de sa fenêtre : sélectionnez le workflow dans l'onglet **Workflows** du projet et choisissez **Actions** → **Ouvrir le workflow**. Celles d'un projet se trouvent sur la page **Variables** de la [page d'accueil du projet](/fr/guides/projects/project-home/#variables).



Depuis la table des variables, vous pouvez consulter les variables et leurs valeurs actuelles, et modifier ces valeurs. Vous pouvez aussi ajouter de nouvelles variables ou supprimer des variables existantes.

## Variables qui remplacent une variable de projet

Une variable de workflow portant le même nom qu'une variable de projet la remplace : les exécutions du workflow utilisent la valeur de la variable de workflow. Dans l'onglet **Variables** du workflow, une icône en forme de point d'exclamation signale chacune de ces variables, et son info-bulle, comme celle de l'en-tête de colonne de l'icône, indique *Remplace la variable de projet du même nom*. Si vous ne pouvez pas lire les variables du projet, l'onglet liste les variables du workflow sans les icônes.

## Variables intégrées

Les paramètres et expressions des étapes peuvent utiliser ces variables intégrées sans les définir :

| Variable | Valeur |
|---|---|
| `{project}`, `{model}` | Les ID du projet et du workflow dans lesquels l'étape s'exécute. |
| `{cloud}` | Le nom de l'espace de travail. |
| `{date}` | L'heure UTC actuelle de l'exécution, en format long, par exemple `Wednesday, 11 November 2026 10:30PM UTC +0`. |
| `{date_iso}` | Le même instant au format ISO 8601, par exemple `2026-11-12T22:49:56+00:00`. |

Utilisez `{date_iso}` lorsqu'une expression doit lire une partie de la date. Ses 7 premiers caractères donnent le mois (`2026-11`) et ses 10 premiers le jour (`2026-11-12`). `{date_iso}` fonctionne partout où `{date}` fonctionne, y compris dans les modèles d'e-mail de notification et dans les étapes Prévision, Parity et Solveur.

## Variables dans les paramètres

Écrivez le nom d'une variable entre accolades, par exemple `{region}`, dans les paramètres textuels de la plupart des étapes, comme les noms, les chemins et le SQL, et l'étape utilise la valeur de la variable lorsqu'elle s'exécute. L'[étape Requête REST](/fr/guides/workflows/rest-request-step/#substitution-de-variables) est différente : elle utilise sa propre syntaxe `{{name}}`.

- Une variable peut utiliser un format ordinaire, par exemple `{entity:0>4}` pour compléter un nombre à quatre chiffres.
- Une conversion, une recherche d'attribut ou d'index, un champ imbriqué, ou une largeur ou une précision supérieure à 999 est refusée.
- `{{` et `}}` écrivent une accolade littérale ; `{{region}}` écrit donc `{region}` en tant que texte.
- Un `{}` seul est omis.

Les mêmes règles renseignent le nom que reçoit chaque table lorsque vous scindez une table via l'API.

Lorsqu'une étape qui utilise une connexion lit une variable dans ses paramètres, la personne qui a choisi la valeur de la variable doit elle aussi avoir le droit d'utiliser cette connexion. Voir [Au nom de qui une étape utilise une connexion](/fr/guides/connections/create-connection/#au-nom-de-qui-une-étape-utilise-une-connexion).
