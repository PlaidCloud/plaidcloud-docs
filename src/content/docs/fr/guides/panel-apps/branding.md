---
title: Image de marque du projet et projets des applications
description: Définissez une fois les couleurs de marque et un logo pour un projet afin que toutes les applications Panel qu'il contient soient cohérentes, et affectez des applications Panel à un projet lors de leur publication ou ultérieurement.
sidebar:
  order: 7
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/guides/panel-apps/branding.md
---

Une application Panel appartient à un projet. Le projet joue deux rôles pour l'application : c'est là qu'elle lit ses tables par défaut, et il contient les couleurs et le logo qu'elle arbore. Définissez l'image de marque une seule fois et toutes les applications du projet la reprennent.

## Appliquer une image de marque à un projet

1. Ouvrez le projet et accédez à son onglet **Accueil**.
2. Dans le groupe **Panel App Branding**, cliquez sur **Edit Branding**.
3. Définissez les couleurs de votre choix. Cliquez sur une pastille pour choisir une couleur, ou saisissez une valeur hexadécimale telle que `#0078d4`.
4. Choisissez éventuellement un logo.
5. Vérifiez l'**Aperçu**, puis cliquez sur **Enregistrer**.

Seuls les Gestionnaires et les Architectes peuvent enregistrer l'image de marque. Les autres membres du projet voient le formulaire en lecture seule.

**Reset to default** efface toutes les couleurs et le logo. L'enregistrement remplace l'image de marque entière : une couleur laissée vide revient donc à la valeur PlaidCloud par défaut.

### Couleurs

| Paramètre | Ce qu'il colore |
|---|---|
| **Brand** | Les boutons, l'onglet actif, les poignées de curseur et les autres contrôles principaux. |
| **Brand accent** | Les accents secondaires. |
| **Brand hover** | Un contrôle principal lorsque le pointeur le survole. |
| **Brand pressed** | Un contrôle principal lorsqu'il est enfoncé. |
| **Header background** | La barre d'en-tête de l'application. |
| **Header text** | Le titre et le nom d'utilisateur dans l'en-tête. |
| **Link** | Les liens. |
| **Text on brand** | Le texte placé sur un contrôle aux couleurs de la marque. |

Ces huit paramètres sont les seuls disponibles. Les couleurs doivent être des valeurs hexadécimales à 3 ou 6 chiffres. Les surfaces, le texte courant et les bordures conservent l'apparence PlaidCloud en mode clair comme en mode sombre : une image de marque ne peut donc pas rendre une application illisible.

### Logo

Le logo est une image provenant d'un [compte de documents](/fr/guides/documents/) de l'espace de travail du projet.

1. Téléversez l'image dans un dossier nommé `branding` à la racine du compte de documents.
2. Dans **Edit Branding**, choisissez le **Compte de documents**, puis l'image sous **Image in the branding/ folder**.

Le logo peut être un fichier PNG, JPEG, GIF, WebP ou SVG d'au plus 512 Ko. Il apparaît sur le côté droit de l'en-tête de l'application. L'image doit se trouver directement dans `branding/` ou dans un dossier qu'il contient, et toute personne qui enregistre l'image de marque doit pouvoir lire le compte.

### Mode sombre

Une application qui s'ouvre dans le thème sombre (`?theme=dark`, ou `theme="dark"` dans l'application) peut avoir sa propre image de marque. Définissez `dark_tokens` et `logo_dark` avec `PUT /dashboard/panel/brand` via l'API REST. En mode sombre, les couleurs sombres remplacent les couleurs claires correspondantes, et le logo sombre remplace le logo clair. Une application sans image de marque sombre utilise les couleurs et le logo clairs.

**Modifier l’image de marque** ne change que l'image de marque claire. L'enregistrer conserve telles quelles les couleurs et le logo sombres.

### Quand les modifications apparaissent

Une application lit son image de marque au démarrage de la session d'un lecteur. Les modifications enregistrées apparaissent la prochaine fois que quelqu'un ouvre l'application ou la recharge.

## Affecter une application à un projet

### Lors de la publication

La boîte de dialogue **Publier une application Panel serveur** comporte un sélecteur **Projet** sous **Paramètres du répertoire**. Choisissez le projet auquel appartient l'application. Vous devez avoir accès au projet pour y publier. Le projet est figé une fois l'application publiée ; pour déplacer une application, utilisez **Affecter** comme décrit ci-dessous.

Une application publiée avec un projet lit par défaut les tables de ce projet : `table("sales")` n'a donc besoin d'aucun argument de projet.

### Pour les applications existantes

1. Ouvrez **Applications**.
2. Cliquez sur l'icône en forme de crayon et de règle (Affecter à un projet…) sur la ligne de l'application à déplacer, ou choisissez **Affecter à un projet…** dans Panel Studio.
3. Dans **Affecter à un projet**, **Projet actuel** indique le projet de l'application, ou **Aucun projet**. Pour une application d'un projet, **Projet** démarre sur ce projet. Choisissez le projet vers lequel déplacer l'application.
4. Après une courte pause, la boîte de dialogue indique combien de personnes perdent l'accès et combien le gagnent, par exemple *2 personnes perdent l'accès · 5 personnes obtiennent l'accès*. Lorsque vous pouvez voir les membres de l'espace de travail, elle les nomme aussi, jusqu'à 25 de chaque, puis *et N autres* ; sinon, elle ne donne que les nombres. Lorsque personne n'est concerné, elle indique *Personne ne perd ni ne gagne l'accès.*
5. Cliquez sur **Affecter**.

Choisir le projet propre à l'application affiche *Aucun changement : … est déjà dans ….* et laisse **Affecter** désactivé. Si PlaidCloud ne peut pas vérifier qui a accès pendant l'aperçu, la boîte de dialogue l'indique et propose **Réessayer**, et **Affecter** reste désactivé. Si la vérification échoue lorsque vous cliquez sur **Affecter**, la boîte de dialogue l'indique et vous pouvez cliquer de nouveau sur **Affecter**. Choisir un projet ne modifie rien tant que vous n'avez pas cliqué sur **Affecter**. La colonne **Projet** de **Applications** indique le projet de chaque application.

Une application Panel ou Dash ne peut pas être déplacée vers le projet d'une application installée avec des rôles d'application, ni hors de ce projet. Dès que vous choisissez un tel projet dans **Affecter à un projet**, la boîte de dialogue affiche *Une application ne peut pas être déplacée vers ou hors du projet d’une application installée. Mettez plutôt à niveau ou réinstallez l’application.* L'action `assign_project` de `panel_deployment_manage` avec MCP refuse le déplacement de la même manière.

### Accès

Une application d'un projet ne s'ouvre que pour les membres de ce projet. Une application d'un projet installé depuis le **Catalogue d’applications** avec des rôles d'application s'ouvre à la place pour les personnes qui détiennent l'un des rôles d'application de cette installation ; les rôles de projet n'y accordent rien. Voir [Rôles de l’application](/fr/guides/projects/app-catalog/#rôles-de-lapplication). Une application sans projet s'ouvre pour tous les membres de l'espace de travail. Les nombres de **Affecter à un projet** proviennent de la même règle que celle que PlaidCloud applique lorsque quelqu'un ouvre l'application : ils montrent qui peut ouvrir l'application aujourd'hui et qui le pourra après le déplacement.

## Étapes suivantes

- [Le kit d'applications Panel](/fr/guides/panel-apps/app-kit/) : les composants qui utilisent votre image de marque.
- [Créer une application Panel](/fr/guides/panel-apps/creating/) : publiez une application dans un projet.
