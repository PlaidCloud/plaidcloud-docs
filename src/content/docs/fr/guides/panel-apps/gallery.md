---
title: La galerie d'applications
description: Ajoutez une application Studio ou un tableau de bord à la galerie ou retirez-le, et créez une nouvelle application ou un nouveau tableau de bord à partir d'un élément listé.
sidebar:
  order: 7
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/guides/panel-apps/gallery.md
---

La galerie est l'étagère où votre espace de travail conserve des applications Panel, des applications Dash et des tableaux de bord prêts à l'emploi. Toute personne qui peut voir le projet d'une application listée peut en créer sa propre copie dans un projet qu'elle peut modifier, puis la changer : une bonne application devient ainsi un point de départ plutôt que quelque chose que chacun reconstruit.

## Créer une application depuis la galerie

1. Dans **Applications**, choisissez **Nouvelle application** > **Studio**.
2. Sous **Partir de**, choisissez **À partir de la galerie**.
3. Choisissez une application sous **Application de la galerie**. Sa description s'affiche sous le sélecteur.
4. Nommez votre application, choisissez son **Projet** et choisissez **Créer**.

Vous pouvez aussi choisir **Nouvelle application** > **Depuis la galerie…** pour parcourir la galerie seule. Elle liste chaque application avec son nom, son projet et sa description, ainsi que **Utiliser le modèle…**. La galerie ne liste que les applications des projets que vous pouvez voir.

La nouvelle application est une copie des fichiers de l'application listée. Votre copie et l'original sont distincts : modifier l'une ne modifie jamais l'autre.

## Créer un tableau de bord depuis la galerie

1. Choisissez **Nouvelle application** > **Depuis la galerie…** dans **Applications**, ou **Galerie** en haut de la page.
2. Choisissez **Tableaux de bord** au-dessus de la liste, ou recherchez dans la galerie. Sélectionnez un tableau de bord.
3. Choisissez **Utiliser le modèle…**.
4. Dans **Nouveau tableau de bord depuis la galerie**, choisissez le **Projet** dans lequel le copier, puis **Créer le tableau de bord**.

Vous avez besoin d'un accès en modification à ce projet, et vous devez pouvoir voir le projet du modèle. La copie contient les graphiques du tableau de bord, vous appartient, est partagée avec l'audience par défaut du projet et porte le [style de l'espace de travail](/fr/guides/dashboards/dashboard-styles/#le-style-de-lespace-de-travail). Elle est distincte de l'original.

Seuls les graphiques du tableau de bord sont copiés, et seulement ceux construits sur des tables du projet du modèle. Chacun est connecté à la table du même nom dans votre projet. Un graphique dont la table est absente de votre projet, ou qui lit une requête, est omis, tout comme un filtre qui s'y rapporte. **Tableau de bord créé avec des avertissements** liste ce qui a été omis, et **Ouvrir le tableau de bord** ouvre la copie.

## Lister votre application

Vous avez besoin d'un accès en modification au projet de l'application. Seules les applications créées dans [Panel Studio](/fr/guides/panel-apps/studio/) et qui appartiennent à un projet peuvent être listées ; les applications serveur et WASM ne le peuvent pas.

1. Ouvrez l'application dans Studio et choisissez **Galerie…**. Le bouton n'est disponible que pour une application qui appartient à un projet.
2. Dans la galerie, choisissez **Publier cette application…**.
3. Saisissez une **Description (affichée sur la carte de la galerie)**.
4. Choisissez **Lister dans la galerie** et confirmez.

Pour modifier la description, choisissez **Mettre à jour la fiche**. Pour retirer l'application de la galerie, ouvrez **Galerie…**, choisissez **Gérer la publication…**, puis **Retirer de la galerie**. Déplacer l'application vers un autre projet la retire également de la galerie.

## Lister votre tableau de bord

Les propriétaires d'un tableau de bord et les administrateurs de l'espace de travail peuvent le lister, s'il appartient à un projet. Un tableau de bord géré par un générateur, comme les tableaux de bord de clôture et de consolidation, ne peut pas être listé.

1. Dans **Analyses**, ouvrez **Tableaux de bord** et choisissez **Publier dans la galerie…** sur la ligne du tableau de bord.
2. Saisissez une **Description (affichée sur la carte de la galerie)**, de 500 caractères au maximum.
3. Choisissez **Lister dans la galerie** et confirmez.

La fenêtre indique ensuite **Ce tableau de bord est publié dans la galerie.** Choisissez **Mettre à jour la fiche** pour modifier la description, ou **Retirer de la galerie** pour le retirer. Dans la galerie elle-même, sélectionnez la fiche et choisissez **Gérer la publication…**.

## Qui peut voir quoi

Toute personne qui peut voir le projet d'un tableau de bord listé peut le copier, avec ses graphiques, dans ses propres projets. Toute personne qui peut voir le projet d'une application listée peut lire le code source de l'application, y compris les modifications que vous publiez ensuite. Ne mettez ni mots de passe ni notes privées dans les fichiers d'une application listée. Choisir de lister une application vous demande d'abord de le confirmer, et la publication est consignée dans le journal d'audit.

Les personnes qui créent à partir de la galerie obtiennent une copie des fichiers du dossier propre à l'application uniquement. Elles ne voient jamais les détails du dépôt de l'application, ses connexions ni ses paramètres de webhook.

## Étapes suivantes

- [Panel Studio](/fr/guides/panel-apps/studio/) : modifiez et publiez la copie que vous créez.
- [Le kit d'applications Panel](/fr/guides/panel-apps/app-kit/) : les composants dont sont faites la plupart des applications de la galerie.
