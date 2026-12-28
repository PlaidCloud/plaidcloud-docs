---
title: PlaidCloud Git
description: Hébergez, versionnez et collaborez sur des dépôts Git dans PlaidCloud, avec tickets, pull requests, tableaux de projet, versions et wikis, et l'authentification unique intégrée.
sidebar:
  label: Vue d'ensemble
  order: 0
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/guides/git/index.md
---

PlaidCloud Git est un service Git privé intégré à votre espace de travail. Chaque espace de travail dispose de son propre serveur Git pour stocker du code, de la configuration, des notebooks et tout autre fichier versionné, ainsi que les tickets, les pull requests et les tableaux de projet que votre équipe utilise pour collaborer dessus.

Vous vous connectez avec votre compte PlaidCloud : il n'y a donc ni nom d'utilisateur ni mot de passe distinct à configurer. Les nouveaux dépôts sont privés par défaut, visibles uniquement des membres auxquels vous accordez l'accès.

## Ouvrir Git

Sélectionnez **Git** dans la liste des applications de votre espace de travail. L'onglet **Git** s'ouvre avec l'hôte de l'espace de travail, votre rôle et une liste **Repositories**. Utilisez **View all in Git** pour accéder à l'interface web de Git, **Manage who can push** (si vous pouvez gérer les groupes) pour ouvrir la gestion des groupes, et le bouton d'actualisation pour recharger. Utilisez **← Back to** your workspace in Git pour revenir à PlaidCloud.

Un indicateur de rôle affiche votre niveau : **Administrateur**, **Contributeur** ou **Lecteur**, avec une ligne précisant ce que cela vous permet de faire. Chaque ligne de dépôt affiche son nom, sa description (lorsqu'il en a une), **Mis à jour** avec la date, un champ de clonage en lecture seule avec un bouton de copie, et **Ouvrir**, qui ouvre le dépôt dans Git. La liste affiche les dépôts de l'organisation de l'espace de travail qui ne sont pas privés, puis ceux qui ne sont pas privés et appartiennent au propre compte de service Git de PlaidCloud, qui contient les dépôts des applications Panel Studio et App Runner pas encore déplacées vers le dépôt `apps` de l'espace de travail (ce compte n'est pas le groupe **Git Administration**) ; chacun n'apparaît qu'une fois. Lorsque deux lignes afficheraient le même nom, elles affichent à la place le propriétaire et le nom, par exemple `owner/name`. Les dépôts que vous créez en privé se trouvent directement dans Git, pas dans cette liste.

Si Git n'est pas configuré pour votre espace de travail, ou est inaccessible, l'onglet **Git** affiche **Git is not available** avec le motif, et **Réessayer** relance la vérification.

## Cloner un dépôt

Copiez l'adresse de clonage du dépôt depuis sa ligne. La première fois que vous copiez, une carte **Set up Git on your computer** apparaît avec les étapes ci-dessous. Sélectionnez **Ignorer** pour la masquer, et **How to clone** dans l'en-tête pour la faire réapparaître.

1. Git doit être installé sur votre ordinateur.
2. Créez un jeton dans **Settings → Applications** avec l'autorisation **write:repository**. La carte renvoie vers cette page.
3. Indiquez à Git qui vous êtes, à l'aide des deux commandes `git config --global user.name` et `user.email` affichées, qui contiennent déjà votre nom et votre adresse e-mail.
4. Clonez le dépôt avec la commande `git clone` affichée. Lorsque Git demande un mot de passe, collez ce jeton, et non votre mot de passe PlaidCloud.

Chaque commande dispose de son propre bouton de copie. Consultez [Dépôts](/fr/guides/git/repositories/) pour la procédure complète. La copie nécessite un accès en écriture et un compte Git activé : si le bouton de copie est désactivé, ouvrez n'importe quel dépôt une fois pour activer votre compte ou, en tant que **Lecteur**, demandez un accès en écriture comme décrit ci-dessous.

## Niveaux d'accès

Toute personne ayant accès à Git peut lire les dépôts partagés de l'espace de travail. Deux niveaux supplémentaires permettent d'effectuer des push.

| Rôle | Ce que vous pouvez faire | Accordé par |
|---|---|---|
| **Lecteur** | Consulter et cloner les dépôts partagés. | Par défaut pour chaque membre. |
| **Contributeur** | Tout ce que peut faire un lecteur, et effectuer des push vers les dépôts `apps`, `udfs` et `reports`. Le code des applications [Panel](/fr/guides/panel-apps/deploy-from-git/) et [Dash](/fr/guides/dash-apps/deploy-from-git/) se trouve dans `apps`. | Le groupe de sécurité **Git Contributors**. |
| **Administrateur** | Tout ce que peut faire un contributeur, effectuer des push vers tous les dépôts et créer des organisations. | Le groupe de sécurité **Git Administration**. |

Modifier le code d'une UDF dans PlaidCloud exige uniquement l'autorisation de modifier l'UDF dans son projet ; PlaidCloud l'enregistre pour vous.

Si vous êtes **Lecteur**, l'onglet **Git** indique jusqu'à trois administrateurs de l'espace de travail à qui vous pouvez demander de vous ajouter à **Git Contributors**.

## Git depuis les applications et les UDF

La fenêtre d'une application Panel ou Dash comporte une section **Dépôt** qui affiche son dépôt, sa branche et l'état de sa génération, avec **Edit in browser** et **Copy clone URL** pour les membres qui peuvent effectuer des push. Les applications Panel Studio, ainsi que les applications App Runner sur la connexion PlaidCloud Git gérée, sont des dossiers du dépôt `apps` : c'est donc ce dépôt qu'affiche leur fenêtre. Consultez [Où se trouve votre application](/fr/guides/panel-apps/studio/#où-se-trouve-votre-application). La barre d'outils d'une UDF reposant sur Git comporte **Ouvrir**, qui ouvre le dépôt sur sa branche dans Git, et **Edit in browser** pour les administrateurs.

## Accorder l'accès à Git

Les administrateurs de l'espace de travail accordent l'accès dans **Identité** en ajoutant des membres à un groupe de sécurité, ou en ajoutant l'autorisation à un groupe que vous avez créé.

1. Ajoutez le membre à **Git Contributors** pour lui permettre d'effectuer des push du code d'application, ou à **Git Administration** pour en faire un administrateur Git.
2. Pour donner à chaque nouveau membre l'accès en écriture au code d'application, ajoutez **Git Contributors** à vos groupes par défaut. **Git Administration** ne peut pas être un groupe par défaut.
3. Pour vérifier ce qu'un membre peut faire, ouvrez le membre et sélectionnez l'onglet **Git**. Il affiche le nom d'utilisateur Git du membre, son niveau et le groupe qui l'accorde.

Une modification s'applique à la prochaine connexion du membre à Git ou à l'ouverture de l'onglet **Git**. Le compte Git d'un membre suit son appartenance à PlaidCloud. La désactivation ou la suppression d'un membre bloque son compte Git, y compris ses jetons et ses clés SSH, en une heure environ, et sa réactivation le débloque. Rien n'est supprimé : ses dépôts et son historique sont conservés. La connexion à Git par authentification unique ouvre le compte propre du membre. Le personnel du support PlaidCloud dispose automatiquement d'un accès administrateur.

## Contenu de cette section

- [Dépôts](/fr/guides/git/repositories/) : créez un dépôt, puis clonez, validez et poussez votre travail
- [Tickets](/fr/guides/git/issues/) : suivez les tâches, les bogues et les idées avec des étiquettes, des jalons et des responsables
- [Pull requests](/fr/guides/git/pull-requests/) : proposez des modifications sur une branche et faites-les relire avant la fusion
- [Tableaux de projet](/fr/guides/git/projects/) : organisez les tickets et les pull requests sur un tableau Kanban
- [Versions et tags](/fr/guides/git/releases-and-tags/) : marquez et publiez des instantanés versionnés d'un dépôt
- [Wikis](/fr/guides/git/wikis/) : conservez une documentation détaillée à côté de votre code
- [Paquets](/fr/guides/git/packages/) : publiez et installez des artefacts de build depuis le registre du dépôt
- [Recherche de code](/fr/guides/git/searching-code/) : retrouvez du code, des tickets et des pull requests dans vos dépôts

## Voir aussi

- [Déployer une application Panel depuis PlaidCloud Git](/fr/guides/panel-apps/deploy-from-git/) : servez une application HoloViz Panel directement depuis un dépôt, avec une connexion gérée sans identifiants
- [Déployer une application Dash depuis PlaidCloud Git](/fr/guides/dash-apps/deploy-from-git/) : servez une application Plotly Dash de la même manière
- [Gestion des accès](/fr/administration/access/) : comment l'appartenance à l'espace de travail et les groupes de sécurité déterminent qui peut voir et modifier les dépôts
