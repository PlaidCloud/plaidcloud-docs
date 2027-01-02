---
title: Ajouter Weave à une application Panel ou Dash
description: Permettez aux personnes qui ouvrent une application Panel serveur ou une application Dash d'interroger Weave sur ses données — l'auteur ajoute un composant, ou le shell Mission Control de l'application intègre déjà Weave sous forme de panneau latéral, et les éditeurs du projet de l'application choisissent ce que Weave peut lire et dans quelle mesure il peut être utilisé.
sidebar:
  order: 5
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/guides/panel-apps/weave-in-apps.md
---

Une application Panel serveur ou une application Dash peut avoir une zone de chat Weave. Ses lecteurs posent des questions sur les données de l'application en langage naturel, et Weave répond à partir de ce que le propriétaire de l'application autorise. Deux personnes la font fonctionner :

| Qui | Que fait-elle | Où |
|---|---|---|
| L'auteur de l'application | Ajoute la zone de chat à l'application, sauf si l'application est construite sur le shell Mission Control, qui l'intègre déjà | Le code de l'application |
| Une personne ayant un accès en modification au projet de l'application et le rôle permettant de modifier les applications | Active Weave pour l'application et choisit ce qu'il peut lire et dans quelle mesure il peut être utilisé | La section **Weave** de la fenêtre de modification de l'application |

Une application construite sur le shell Mission Control de PlaidCloud n'exige rien de son auteur : son chat est un panneau déjà présent. Voir [Demander à Weave dans une application construite sur le shell Mission Control](#demander-à-weave-dans-une-application-construite-sur-le-shell-mission-control).

Weave ne répond pas tant que le chat n'est pas dans l'application (ajouté par son auteur, ou intégré au shell) et que la section **Weave** de l'application n'est pas activée : avec la nouvelle image de base (Panel 0.11.8 ou ultérieur, Dash 0.3.10 ou ultérieur), la zone de chat reste masquée dans une application dont la section **Weave** est désactivée. Weave dans une application s'adresse aux applications Panel serveur et aux applications Dash. Une application uniquement navigateur (WASM) n'a pas de section **Weave**, et un aperçu Studio non plus, qui n'affiche aucun chat : le serveur refuse les paramètres Weave pour un aperçu avec *A preview is managed by Studio and cannot use Weave.*

## Demander à Weave dans une application construite sur le shell Mission Control

Le shell Mission Control est `plaidcloud_panel.shell`, qu'une application démarre avec `serve()` dans son `app.py`. Il donne à une application **Mission Control**, **Configuration** et ses propres pages, et a Demander à Weave sur chaque page, sous forme de panneau à droite. L'auteur de l'application n'ajoute rien et ne doit pas ajouter un second chat. Une application qui construit sa propre mise en page avec `pcp.App` n'est pas construite sur le shell et ajoute toujours `WeaveChat`. Une nouvelle application Studio part de `pcp.App` : elle ajoute donc aussi `WeaveChat`. Le panneau, la conversation restaurée et **Nouvelle conversation** nécessitent l'image de base Panel 0.12.4 ou ultérieure, et le logo Weave sur le bouton nécessite la 0.12.5.

- **L'ouvrir.** Cliquez sur le logo Weave dans l'en-tête de l'application, ou appuyez sur **Ctrl+J** (**Cmd+J** sur un Mac), pour ouvrir le panneau **Demander à Weave**. Le curseur se place dans la zone de saisie. Appuyez de nouveau sur les mêmes touches, ou cliquez sur le logo, pour le fermer. **Mission Control** n'a pas de carte **Demander à Weave**.
- **Là où Weave est désactivé.** Le bouton et le panneau n'apparaissent pas, et Ctrl+J ou Cmd+J fait ce que fait votre navigateur. Activez Weave comme décrit dans [Activer Weave pour l'application](#activer-weave-pour-lapplication).
- **Sa taille.** Le panneau fait 400 pixels de large. Dans une fenêtre de plus de 1100 pixels de large, il repousse la page sur le côté. À 1100 pixels ou moins, il recouvre la page, **Esc** ou un clic à l'extérieur le ferme, et vous ne pouvez pas utiliser la page ni le menu de gauche derrière lui tant qu'il est ouvert. À 768 pixels ou moins, c'est une feuille de toute la largeur de la fenêtre, fermée de la même façon.
- **Où il s'ouvre.** Le panneau démarre fermé. Sur un écran de plus de 768 pixels de large, il se rouvre comme vous l'avez laissé, ce que PlaidCloud enregistre pour chaque personne dans cette application. Sur un téléphone, il démarre toujours fermé.
- **Votre dernière conversation.** Lorsque vous rouvrez l'application, le panneau affiche votre dernière conversation dans cette application, jusqu'à ses 20 derniers messages, et une réponse encore en cours d'écriture se poursuit. Il s'agit uniquement de votre propre conversation dans cette application, et seulement après que vous avez accepté l'avis sur la façon dont Weave utilise vos données. Elle est conservée 90 jours après votre dernière question dans l'application. Si l'application a depuis été déplacée vers un autre projet, ou si vous avez supprimé la conversation depuis le chat Weave dans PlaidCloud même, elle ne revient pas. Ses réponses reviennent sous forme de texte, sans leurs sources ni leurs requêtes.
- **Recommencer.** Le bouton à icône **Nouvelle conversation** de l'en-tête du panneau efface la conversation, et votre question suivante en commence une nouvelle. Une conversation que vous avez effacée ne revient pas lorsque vous rouvrez l'application. Le bouton ne fait rien tant que Weave répond encore à votre dernière question, et le signale ; il ne fait rien non plus tant que l'avis sur la façon dont Weave utilise vos données attend d'être accepté, ni lorsque le chat est inutilisable.
- **Changer de page.** La conversation appartient au panneau, et non à une page : elle reste lorsque vous allez sur une autre page, lorsque vous cliquez sur **Actualiser** et lorsqu'une exécution se termine. Chaque question indique à Weave sur quelle page vous êtes.
- **Impression.** Le bouton et le panneau ne sont pas imprimés.

Les boutons et les messages du panneau sont en allemand ou en français lorsque la langue du navigateur du lecteur le demande, comme dans [Ce que voient les lecteurs](#ce-que-voient-les-lecteurs). Une application Dash n'est pas modifiée par tout cela.

## Ajouter le chat à une application Panel

La zone de chat est `WeaveChat`, dans le module `plaidcloud_panel.weave` de l'image de base Panel (version 0.11.6 ou ultérieure ; le sélecteur de modèle nécessite la version 0.11.7 ou ultérieure, le masquage automatique de la zone là où Weave est désactivé la version 0.11.8, l'icône de copie de la réponse la version 0.11.9, et la flèche d'envoi qui reste désactivée après une réponse tant que la zone est vide, le message adressé à un lecteur sans accès aux données et le nom de l'icône de copie en allemand et en français la version 0.11.11). Une application qui n'importe pas le module reste inchangée, et c'est aussi le cas d'une application construite sur le [shell Mission Control](#demander-à-weave-dans-une-application-construite-sur-le-shell-mission-control), où le chat est déjà dans le panneau.

```python
import panel as pn
import plaidcloud_panel.weave as weave

pn.extension()

region = pn.widgets.Select(name="Region", options=["East", "West"])
chat = weave.WeaveChat(app_view=lambda: {"filters": {"region": region.value}})

pn.Row(region, chat).servable()
```

- `app_view` est facultatif : un dictionnaire, ou une fonction qui en renvoie un, indiquant ce que le lecteur consulte. Voir [Indiquer à Weave ce que voit le lecteur](#indiquer-à-weave-ce-que-voit-le-lecteur).
- `title`, lorsque vous le définissez, est un en-tête au-dessus de la conversation. Il n'y en a pas par défaut.
- `inline=True` fait remplir à la zone son conteneur. Sans cette option, la zone fait 420 pixels de large et 600 de haut.
- `widgets` remplace la ligne de saisie de la zone. Une application qui transmet ses propres `widgets` n'a pas de sélecteur de modèle, quoi que permettent les paramètres de l'application. Voir [Modèles premium](#modèles-premium).

Créez le chat une seule fois par page, dans le script de l'application. Un deuxième `WeaveChat` sur la même page est une deuxième zone de chat sur une même application.

Avec l'image de base 0.12.4 ou ultérieure, un `WeaveChat` que vous placez vous-même affiche aussi la dernière conversation du lecteur dans l'application à l'ouverture de la page, dans les mêmes conditions que dans le [panneau](#demander-à-weave-dans-une-application-construite-sur-le-shell-mission-control). Il n'a pas de bouton **Nouvelle conversation** propre ; vous pouvez appeler `new_conversation()` sur le chat depuis un bouton de votre cru.

## Ajouter le chat à une application Dash

La zone de chat est `weave_chat`, dans le module `plaidcloud_dash_weave` de l'image de base Dash (version 0.3.8 ou ultérieure ; le sélecteur de modèle et le bouton de copie nécessitent la version 0.3.9 ou ultérieure, qui embarque Dash 3.4 ou ultérieur ; le masquage automatique de la zone là où Weave est désactivé nécessite la version 0.3.10, le maintien du bouton d'envoi en bas à droite la version 0.3.11, et le message adressé à un lecteur sans accès aux données la version 0.3.12). À partir de la version 0.3.9, le chat nécessite Dash 3.4 ou ultérieur ; une application qui épingle Dash en dessous de la version 3.4 dans ses propres dépendances doit supprimer cette contrainte. Appelez-la une seule fois, à l'importation du module de l'application : elle enregistre des callbacks Dash, si bien qu'un deuxième appel avec le même identifiant les dupliquerait.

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

Une application obtient `WeaveChat`, `weave_chat` et le panneau Demander à Weave du shell Mission Control de son image de base ; une application générée sur une image antérieure doit donc être régénérée sur la nouvelle. Effectuez un push sur la branche de l'application ou cliquez sur l'icône **Régénérer** de sa ligne. Une application utilise l'image de base actuelle de la plateforme à sa prochaine génération ou publication ; une application en cours d'exécution n'est pas régénérée pour cela. Voir [Utiliser une application Panel](/fr/guides/panel-apps/using/#régénérer-une-application-serveur) et [Utiliser une application Dash](/fr/guides/dash-apps/using/#régénérer-une-application-dash).

## Indiquer à Weave ce que voit le lecteur

La vue n'est qu'une indication, pour que « cette région » ou « les lignes sélectionnées » ait un sens. Elle comporte trois parties facultatives :

- `tab` — le nom de l'onglet ou de la page où se trouve le lecteur.
- `filters` — le nom de chaque filtre et sa valeur, ou sa liste de valeurs.
- `selection` — une liste des valeurs que le lecteur a sélectionnées.

Une valeur est du texte, un nombre, un booléen ou rien. Dans une application Panel, une date ou une heure fonctionne aussi, de même que les valeurs NumPy et pandas et les décimaux. Dans une application Dash, une date doit déjà être du texte. Tout le reste est écarté, avec un avertissement dans le journal de l'application.

Limitez la vue à ce dont une question a besoin. Weave n'en conserve qu'une quantité limitée, car un texte long est tronqué, de même qu'une longue liste de filtres et une longue liste de valeurs. Une vue beaucoup trop grande est refusée, et le chat demande au lecteur de prévenir l'auteur de l'application.

Si la fonction qui renvoie la vue lève une erreur, la question est envoyée sans la vue.

## Activer Weave pour l'application

Weave est désactivé pour une application tant qu'une personne ayant un accès en modification à son projet, et le rôle permettant de modifier les applications, ne l'active pas. Les paramètres appartiennent à une application qui existe déjà ; publiez donc d'abord l'application et affectez-la à un projet. Une application qui n'appartient à aucun projet ne peut pas utiliser Weave.

Une application installée depuis le [Catalogue d’applications](/fr/guides/projects/app-catalog/#ce-que-fait-linstallation) arrive avec Weave activé lorsque son package contient les paramètres Weave de l’éditeur, hors les limites. Une version publiée avant que les packages ne les contiennent s’installe avec Weave désactivé. Weave reste aussi désactivé lorsqu’il ne reste rien de ces paramètres une fois mis en correspondance avec ceux du nouveau projet, ou lorsque l’installation avertit qu’elle n’a pas pu activer Weave. Les étapes ci-dessous les modifient.

1. Ouvrez **Applications** et cliquez sur l'icône en forme de **crayon** de la ligne de l'application.
2. Dans la section **Weave**, cochez **Autoriser les lecteurs à interroger Weave sur cette application**.
3. Choisissez ce que Weave peut lire et définissez les limites, comme décrit ci-dessous.
4. Cliquez sur **Enregistrer les paramètres de Weave**. La section indique *Paramètres de Weave enregistrés.*

La section s'enregistre séparément. **Mettre à jour** ne l'enregistre pas et ne régénère pas l'application pour elle, et **Mettre à jour** refuse avec *Les paramètres Weave contiennent des modifications non enregistrées. Enregistrez-les d'abord.* tant que vous n'avez pas enregistré ou annulé vos modifications.

Pour désactiver Weave, décochez la case et enregistrez. Cela efface aussi les paramètres Weave de l'application.

Déplacer l'application vers un autre projet, avec l'icône en forme de crayon et de règle (Affecter à un projet…) de sa ligne dans **Applications**, désactive aussi Weave et efface ses paramètres. Réactivez-le pour le nouveau projet.

### Qui peut modifier les paramètres

Seule une personne ayant un accès en modification au projet de l'application et le rôle permettant de modifier les applications peut voir et modifier les paramètres, et seulement tant que le projet n'est ni verrouillé ni dans la corbeille. Les paramètres Weave de l'application ne sont envoyés qu'à cette personne. Pour tous les autres, la section **Weave** est masquée.

Le verrou de l'application n'affecte pas la section. Une application serveur ou Dash verrouillée s'ouvre en lecture seule depuis son icône en forme de **crayon**, et une personne qui peut modifier ses paramètres Weave peut toujours les enregistrer. Seule cette personne voit *Les paramètres de Weave sont enregistrés séparément et le verrou ne les affecte pas.* Voir [Verrouiller une application](/fr/guides/panel-apps/using/#verrouiller-une-application).

### Ce que Weave peut lire

| Champ | Ce qu'il définit |
|---|---|
| **Objectif** | À quoi sert l'application, en 500 caractères au maximum. Weave refuse une question sans rapport avec lui, ni avec les tables, les métriques et les chemins d'analyse que l'application contient. |
| **Chemins d'analyse** | Les chemins d'analyse du projet que Weave peut utiliser. La table de chaque chemin fait aussi partie du périmètre. |
| **Tables** | D'autres tables du projet que Weave peut lire. |
| **Métriques** | Les métriques du projet que Weave peut utiliser. Laissez vide pour autoriser toutes les métriques qui ne lisent que les tables du périmètre. Une métrique construite sur d'autres métriques n'est prise en compte que si celles-ci font aussi partie du périmètre. |

Chaque liste contient 100 éléments au maximum. Les listes montrent le projet de l'application elle-même : une table, une métrique ou un chemin d'un autre projet ne peut pas être ajouté. Chaque liste s'ouvre sur un champ de filtre : saisissez du texte pour la réduire aux éléments dont le nom le contient, puis cliquez sur un élément pour l'ajouter ou le retirer. Un clic ne modifie que cet élément, et les éléments que le filtre masque conservent leur sélection.

Le périmètre ne fait que restreindre. Chaque lecteur ne voit toujours que ce que son propre accès au projet et la sécurité au niveau des lignes autorisent, et rien ici n'élargit cela. Weave dans une application peut lire et interroger des données, et il ne modifie rien. Weave ne peut pas exécuter sa propre requête sur une table hors du périmètre, ni la décrire. Une métrique que vous choisissez peut lire ses propres tables.

Un élément enregistré qui a été supprimé par la suite, ou déplacé hors du projet, n'est plus proposé à Weave. Un élément que vous ne pouvez pas voir (parce que votre accès le masque, ou parce qu'il a été supprimé ou déplacé depuis) reste enregistré, et la section indique combien il y en a (par exemple, *1 élément enregistré que vous ne pouvez pas voir est conservé.*). Une liste que votre rôle ne peut pas lire est désactivée et vide, avec l'infobulle *Votre rôle ne peut pas les lister. Les éléments enregistrés sont conservés.* Tout ce qui y était enregistré le reste.

### Questions de départ

**Questions de départ (jusqu'à 6)** sont les questions que le chat propose sous forme de boutons : six au maximum, de 120 caractères au plus chacune. **Suggérer à partir des données** remplit les champs vides avec les questions de départ du résumé Data Foundation du projet, en omettant celles de plus de 120 caractères et celles qui figurent déjà dans un champ. Lorsque tous les champs sont remplis, la section indique *Toutes les questions de départ sont renseignées. Videz-en une pour obtenir une suggestion.* Un projet sans résumé, ou dont le résumé n'a pas de questions de départ, indique *Ce projet n'a aucune question suggérée.*

### Limites

Les deux limites sont facultatives, et une limite laissée vide maintient en vigueur les limites propres à l'espace de travail. Une valeur ne peut que maintenir l'application en dessous d'elles.

| Champ | Limite |
|---|---|
| **Questions par lecteur et par heure** | Un nombre entier de 1 à 30. 30 est le maximum de questions que quiconque peut poser à Weave en une heure depuis les applications et l'application mobile réunies, si bien que les questions d'un lecteur dans toutes ces voies la partagent. |
| **Budget mensuel de cette application (USD)** | Un montant positif, au plus égal à la limite d'IA mensuelle de l'espace de travail s'il en a une. Lorsque l'espace de travail peut utiliser des modèles premium, le maximum est cette limite plus son budget premium. Il est compté pour le mois calendaire en UTC, et une réponse premium compte au prix facturé à l'espace de travail. |

Un lecteur qui atteint la limite horaire de l'application elle-même voit *Vous avez atteint la limite horaire de questions Weave dans cette application. Réessayez plus tard.* Un lecteur qui atteint la limite partagée de 30 questions par heure voit *Vous avez atteint la limite horaire de questions Weave. Réessayez plus tard.* Une application qui a épuisé son budget mensuel indique à ses lecteurs *Weave est suspendu pour cette application ce mois-ci. Contactez son propriétaire.*

### Modèles premium

PlaidCloud ne propose pas encore de modèles premium ; aucun lecteur ne voit donc de sélecteur pour l'instant. Voir [Modèles d’IA](/fr/guides/ai-assistant/weave-ai-models/).

**Les lecteurs peuvent choisir un modèle premium** est coché pour une application tant que vous ne le décochez pas. Tant que la case est cochée, un lecteur autorisé à utiliser un modèle premium peut le choisir pour une question, comme décrit dans [Ce que voient les lecteurs](#ce-que-voient-les-lecteurs). Décochez-la et enregistrez : les lecteurs de l'application n'obtiennent que le modèle inclus de Weave, quoi qu'ils demandent.

L'usage premium dans une application est compté dans le budget premium de l'espace de travail, défini dans [Modèles d’IA](/fr/guides/ai-assistant/weave-ai-models/), et dans le budget mensuel de cette application. La remarque sous la case qui l'indique ne s'affiche que lorsque la case est cochée. Un lecteur ne voit que les modèles qu'il est autorisé à utiliser : un espace de travail sans modèles premium, ou un lecteur pour qui aucun n'est activé, n'affiche donc aucun sélecteur dans les deux cas. Il n'y en a pas non plus dans un espace de travail dont l'autorisation de facturation premium est manquante ou ne porte pas sur les conditions et les tarifs actuels de PlaidCloud.

## Ce que voient les lecteurs

Toute personne connectée qui est membre du projet de l'application et détient l'autorisation `analyze.connection.read` peut interroger Weave dedans. Le chat l'accueille avec l'objectif de l'application et ses questions de départ. Un membre sans cette autorisation voit à la place *Vous n'avez pas accès aux données derrière Weave dans cette application. Contactez le propriétaire de l'application.* ; avec une image de base antérieure à Panel 0.11.11 ou Dash 0.3.12, il voit *Une erreur s'est produite. Réessayez.* ou *Weave n'a pas pu se charger. Rechargez la page et réessayez.*

Avec l'image de base au style remanié (Panel 0.11.9 ou ultérieur, Dash 0.3.11 ou ultérieur), le chat ressemble à un simple panneau de discussion. Les questions du lecteur apparaissent dans une bulle grise à droite, et les réponses de Weave occupent toute la largeur. La zone où le lecteur saisit sa question contient la flèche d'envoi en bas à droite, et les invites de départ se trouvent au-dessus sous forme de pastilles. Dans une application Panel (0.11.11 ou ultérieur), la flèche reste désactivée tant que la zone est vide, y compris juste après une réponse. Une application Panel qui transmet ses propres `widgets` conserve la ligne de saisie de Panel.

Les boutons et les messages cités ici sont ceux d'un chat Panel en français (avec `?lang=fr` dans l'URL de la page ; `?lang=de` choisit l'allemand) ; un chat Dash les affiche toujours en anglais.

- **Avant la première question.** À moins qu'il ne l'ait déjà accepté, par exemple dans l'application mobile, le chat affiche l'avis sur la façon dont Weave utilise ses données, avec un bouton **Accepter**. Un lecteur l'accepte une fois pour chaque version de l'avis. Voir [Comment Weave utilise vos données](/fr/guides/ai-assistant/weave-data-use/).
- **Pendant que Weave travaille.** La zone affiche sa progression et un bouton **Arrêter d'attendre**. Weave continue d'exécuter cette question pendant environ 250 secondes au maximum, si bien que la question suivante peut rencontrer *Weave est occupé. Réessayez dans un instant.*
- **La réponse.** Elle liste ses sources et la date de la dernière actualisation des données, et **Afficher la requête** affiche chaque requête exécutée par Weave. Une icône de copie sur la réponse en copie le texte : dans une application Panel au format Markdown, dans une application Dash tel qu'il est affiché. Un clavier y accède avec Tab, et Entrée ou Espace l'actionne. Dans une application Dash, son infobulle et son nom pour les lecteurs d'écran deviennent **Copied** pendant environ deux secondes ensuite. Dans une application Panel (0.11.11 ou ultérieur), son infobulle et son nom pour les lecteurs d'écran sont en allemand ou en français lorsque le chat l'est.
- **Choix d'un modèle.** Lorsque l'application l'autorise et que l'espace de travail a des modèles premium que le lecteur peut utiliser, un sélecteur dans la zone de saisie les liste après **Par défaut** (**Default** dans une application Dash), qui est le modèle inclus de Weave. Le choix accompagne chaque question. Un lecteur qui n'a aucun modèle à choisir ne voit aucun sélecteur.
- **Quand le modèle choisi n'a pas été exécuté.** Weave répond avec le modèle inclus et un avis au-dessus de la réponse en donne la raison, par exemple *The workspace's premium AI budget for this month is used, so Weave used the included model. A workspace administrator can raise the budget.*
- **Désactivé.** Si un administrateur de l'espace de travail a désactivé le chat Weave dans [Fonctionnalités IA](/fr/guides/ai-assistant/weave-ai-features/), la zone indique *Weave est désactivé pour cet espace de travail.*
- **Hors sujet.** Weave répond *That's outside what this app's Weave can help with.* et, si l'application a des invites de départ, les liste après *Try asking, for example:*.

## Voir comment une application est utilisée

Une fois Weave activé, la section **Weave** affiche une ligne telle que *30 derniers jours : 12 questions, 2 refusées. Ce mois-ci : 0,84 $ dépensés.* au-dessus de **Enregistrer les paramètres de Weave**. Les questions sont celles auxquelles Weave a répondu. Une question refusée est une question que Weave a écartée comme sans rapport avec l'application, et elle n'est comptée qu'ici : cette ligne signifie donc 12 réponses et 2 refus. La dépense correspond au mois calendaire en UTC, le mois auquel le budget mensuel est limité.

Le rapport d'activité de l'espace de travail liste chaque question posée par un membre et ayant reçu une réponse sous **Asked Weave in an app**, avec le nom de l'application, et ne liste pas les questions refusées. Voir [Get Workspace Usage](/fr/reference/workflow-steps/general/get-workspace-usage/).

## Étapes suivantes

- [Lecture des données et utilisateur connecté](/fr/guides/panel-apps/accessing-data/) : comment une application Panel lit les données en tant que son lecteur.
- [Lecture des données et utilisateur connecté dans une application Dash](/fr/guides/dash-apps/accessing-data/) : la même chose pour Dash.
- [Utiliser une application Panel](/fr/guides/panel-apps/using/) : état de la génération, verrouillage et modification d'une application.
