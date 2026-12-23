---
title: Ajouter Weave à une application Panel ou Dash
description: Permettez aux personnes qui ouvrent une application Panel serveur ou une application Dash d'interroger Weave sur ses données — l'auteur ajoute un composant, et les éditeurs du projet de l'application choisissent ce que Weave peut lire et dans quelle mesure il peut être utilisé.
sidebar:
  order: 5
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/guides/panel-apps/weave-in-apps.md
---

Une application Panel serveur ou une application Dash peut avoir une zone de chat Weave. Ses lecteurs posent des questions sur les données de l'application en langage naturel, et Weave répond à partir de ce que le propriétaire de l'application autorise. Deux personnes la font fonctionner :

| Qui | Que fait-elle | Où |
|---|---|---|
| L'auteur de l'application | Ajoute la zone de chat à l'application | Le code de l'application |
| Une personne ayant un accès en modification au projet de l'application | Active Weave pour l'application et choisit ce qu'il peut lire et dans quelle mesure il peut être utilisé | La section **Weave** de la fenêtre de modification de l'application |

Rien n'apparaît tant que les deux étapes ne sont pas faites : une zone de chat dans une application dont la section **Weave** est désactivée indique *Weave isn't enabled for this app.* Weave dans une application s'adresse aux applications Panel serveur et aux applications Dash. Une application uniquement navigateur (WASM) n'a pas de section **Weave**.

## Ajouter le chat à une application Panel

La zone de chat est `WeaveChat`, dans le module `plaidcloud_panel.weave` de l'image de base Panel (version 0.11.6 ou ultérieure). Une application qui n'importe pas le module reste inchangée.

```python
import panel as pn
import plaidcloud_panel.weave as weave

pn.extension()

region = pn.widgets.Select(name="Region", options=["East", "West"])
chat = weave.WeaveChat(app_view=lambda: {"filters": {"region": region.value}})

pn.Row(region, chat).servable()
```

- `app_view` est facultatif : un dictionnaire, ou une fonction qui en renvoie un, indiquant ce que le lecteur consulte. Voir [Indiquer à Weave ce que voit le lecteur](#indiquer-à-weave-ce-que-voit-le-lecteur).
- `title` donne son titre à la zone. Il vaut **Weave** si vous ne le définissez pas.
- `inline=True` fait remplir à la zone son conteneur. Sans cette option, la zone fait 420 pixels de large et 600 de haut.

Créez le chat une seule fois par page, dans le script de l'application. Un deuxième `WeaveChat` sur la même page est une deuxième zone de chat sur une même application.

## Ajouter le chat à une application Dash

La zone de chat est `weave_chat`, dans le module `plaidcloud_dash_weave` de l'image de base Dash (version 0.3.8 ou ultérieure). Appelez-la une seule fois, à l'importation du module de l'application : elle enregistre des callbacks Dash, si bien qu'un deuxième appel avec le même identifiant les dupliquerait.

```python
from dash import Dash, dcc, html
import plaidcloud_dash_weave as weave

app = Dash(__name__)
server = app.server

app.layout = html.Div([
    dcc.Store(id="view"),
    # your components, which write what the viewer is looking at to the "view" Store
    weave.weave_chat("weave", app_view_store="view"),
])
```

- Le premier argument est l'identifiant de la zone de chat.
- `app_view_store` est facultatif : l'identifiant d'un `dcc.Store` qui contient ce que le lecteur consulte. Voir [Indiquer à Weave ce que voit le lecteur](#indiquer-à-weave-ce-que-voit-le-lecteur). Une date dans le Store doit déjà être du texte.
- La page ne conserve que les 20 derniers messages de la conversation.

## Prendre en compte la nouvelle image de base

Une application obtient `WeaveChat` ou `weave_chat` de son image de base ; une application générée sur une image antérieure doit donc être régénérée sur la nouvelle. Effectuez un push sur la branche de l'application ou choisissez **Régénérer** sur sa ligne. Voir [Utiliser une application Panel](/fr/guides/panel-apps/using/#régénérer-une-application-serveur) et [Utiliser une application Dash](/fr/guides/dash-apps/using/#régénérer-une-application-dash).

## Indiquer à Weave ce que voit le lecteur

La vue n'est qu'une indication, pour que « cette région » ou « les lignes sélectionnées » ait un sens. Elle comporte trois parties facultatives :

- `tab` — le nom de l'onglet ou de la page où se trouve le lecteur.
- `filters` — le nom de chaque filtre et sa valeur, ou sa liste de valeurs.
- `selection` — une liste des valeurs que le lecteur a sélectionnées.

Une valeur est du texte, un nombre, un booléen ou rien. Dans une application Panel, une date ou une heure fonctionne aussi, de même que les valeurs NumPy et pandas et les décimaux. Dans une application Dash, une date doit déjà être du texte. Tout le reste est écarté, avec un avertissement dans le journal de l'application. Weave conserve :

| Partie | Conservé |
|---|---|
| `tab` | Les 100 premiers caractères |
| Une valeur de texte ou le nom d'un filtre | Les 200 premiers caractères |
| `filters` | Les 50 premiers filtres |
| Les valeurs d'un filtre, et `selection` | Les 100 premières de chacun |
| La vue entière | 8 Ko au maximum. Une vue plus grande est refusée, et le chat indique *This app sent Weave settings it can't read. Tell the app's author.* |

Si la fonction qui renvoie la vue lève une erreur, la question est envoyée sans la vue.

## Activer Weave pour l'application

Weave est désactivé pour une application tant qu'une personne ayant un accès en modification à son projet ne l'active pas. Les paramètres appartiennent à une application qui existe déjà ; publiez donc d'abord l'application et affectez-la à un projet. Une application qui n'appartient à aucun projet ne peut pas utiliser Weave.

1. Ouvrez **Applications** et cliquez sur l'icône en forme de **crayon** de la ligne de l'application.
2. Dans la section **Weave**, cochez **Autoriser les lecteurs à interroger Weave sur cette application**.
3. Choisissez ce que Weave peut lire et définissez les limites, comme décrit ci-dessous.
4. Cliquez sur **Enregistrer les paramètres de Weave**. La section indique *Weave settings saved.*

La section s'enregistre séparément. **Mettre à jour** ne l'enregistre pas et ne régénère pas l'application pour elle, et **Mettre à jour** refuse avec *The Weave settings have unsaved changes. Save them first.* tant que vous n'avez pas enregistré ou annulé vos modifications.

Pour désactiver Weave, décochez la case et enregistrez. Cela efface aussi les paramètres Weave de l'application.

### Qui peut modifier les paramètres

Seule une personne ayant un accès en modification au projet de l'application peut modifier les paramètres, et seulement tant que le projet n'est ni verrouillé ni dans la corbeille. Les paramètres Weave de l'application ne sont envoyés qu'à cette personne. Pour tous les autres, la section est désactivée et indique *You can't change Weave settings for this app.*

Le verrou de l'application n'affecte pas la section. Une application serveur ou Dash verrouillée s'ouvre en lecture seule depuis son icône en forme de **crayon**, avec *Weave settings are saved separately and the lock does not affect them.*, et ses paramètres Weave peuvent toujours être enregistrés. Voir [Verrouiller une application](/fr/guides/panel-apps/using/#verrouiller-une-application).

### Ce que Weave peut lire

| Champ | Ce qu'il définit |
|---|---|
| **Objectif** | À quoi sert l'application, en 500 caractères au maximum. Weave refuse une question sans rapport avec lui, ni avec les tables, les métriques et les chemins d'analyse que l'application contient. |
| **Chemins d'analyse** | Les chemins d'analyse du projet que Weave peut utiliser. La table de chaque chemin fait aussi partie du périmètre. |
| **Tables** | D'autres tables du projet que Weave peut lire. |
| **Métriques** | Les métriques du projet que Weave peut utiliser. Laissez vide pour autoriser toutes les métriques qui ne lisent que les tables du périmètre. Une métrique construite sur d'autres métriques n'est prise en compte que si celles-ci font aussi partie du périmètre. |

Chaque liste contient 100 éléments au maximum. Les listes montrent le projet de l'application elle-même : une table, une métrique ou un chemin d'un autre projet ne peut pas être ajouté.

Le périmètre ne fait que restreindre. Chaque lecteur ne voit toujours que ce que son propre accès au projet et la sécurité au niveau des lignes autorisent, et rien ici n'élargit cela. Weave dans une application peut lire et interroger des données, et il ne modifie rien. Une requête qui lit une table hors du périmètre est refusée avec *That table isn't part of this app.*

Un élément enregistré qui a été supprimé par la suite, ou déplacé hors du projet, n'est plus proposé à Weave. Un élément que vous ne pouvez pas voir à cause de votre propre accès reste dans le périmètre lorsque vous enregistrez, et la section indique combien il y en a (par exemple, *1 saved item you can't see is kept.*).

### Questions de départ

**Starter prompts (up to 6)** sont les questions que le chat propose sous forme de boutons : six au maximum, de 120 caractères au plus chacune. **Suggérer à partir des données** remplit les champs vides avec les questions de départ du résumé Data Foundation du projet. Un projet qui n'en a pas indique *This project has no suggested questions.*

### Limites

Les deux limites sont facultatives, et une limite laissée vide maintient en vigueur les limites propres à l'espace de travail. Une valeur ne peut que maintenir l'application en dessous d'elles.

| Champ | Limite |
|---|---|
| **Questions par lecteur et par heure** | Un nombre entier de 1 à 30. 30 est le maximum de questions que quiconque peut poser à Weave via REST en une heure (l'application mobile pose ses questions de la même façon), si bien que les questions d'un lecteur dans toutes ces voies la partagent. |
| **Budget mensuel de cette application (USD)** | Un montant positif, au plus égal à la limite d'IA mensuelle de l'espace de travail s'il en a une. Il est compté pour le mois calendaire en UTC. |

Un lecteur qui atteint une limite voit *You've reached the hourly limit for Weave questions in this app. Try again later.* Une application qui a épuisé son budget mensuel indique à ses lecteurs *Weave is paused for this app this month. Contact the app's owner.*

## Ce que voient les lecteurs

Toute personne qui peut ouvrir l'application peut interroger Weave dedans, c'est-à-dire un membre du projet de l'application. Le chat l'accueille avec l'objectif de l'application et ses questions de départ.

- **Première question.** Weave affiche l'avis sur la façon dont il utilise ses données, avec un bouton **Accepter**. Un lecteur l'accepte une fois pour chaque version de l'avis. Voir [Comment Weave utilise vos données](/fr/guides/ai-assistant/weave-data-use/).
- **Pendant que Weave travaille.** La zone affiche sa progression et un bouton **Stop waiting**. Weave continue d'exécuter cette question pendant environ 250 secondes au maximum, si bien que la question suivante peut rencontrer *Weave is busy. Try again in a moment.*
- **La réponse.** Elle liste ses sources et la date de la dernière actualisation des données, et **Show query** affiche chaque requête exécutée par Weave.
- **Désactivé.** Si un administrateur de l'espace de travail a désactivé le chat Weave dans [Fonctionnalités IA](/fr/guides/ai-assistant/weave-ai-features/), la zone indique *Weave is turned off for this workspace.*

## Voir comment une application est utilisée

Une fois Weave activé, la section **Weave** se termine par une ligne telle que *Last 30 days: 12 questions, 2 declined. This month: $0.84 spent.* Une question refusée est une question que Weave a écartée comme sans rapport avec l'application. La dépense correspond au mois calendaire en UTC, le mois auquel le budget mensuel est limité.

Le rapport d'activité de l'espace de travail liste chaque question sous **Asked Weave in an app**, avec le nom de l'application. Voir [Get Workspace Usage](/fr/reference/workflow-steps/general/get-workspace-usage/).

## Étapes suivantes

- [Lecture des données et utilisateur connecté](/fr/guides/panel-apps/accessing-data/) : comment une application Panel lit les données en tant que son lecteur.
- [Lecture des données et utilisateur connecté dans une application Dash](/fr/guides/dash-apps/accessing-data/) : la même chose pour Dash.
- [Utiliser une application Panel](/fr/guides/panel-apps/using/) : état de la génération, verrouillage et modification d'une application.
