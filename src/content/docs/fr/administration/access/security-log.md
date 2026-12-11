---
title: Journal de sécurité
description: Voyez qui a ajouté, modifié, supprimé ou consulté des membres, des accès et des objets dans votre espace de travail, filtrez la liste par catégorie, membre, action ou texte, remontez plus loin, ouvrez le détail d'un événement et exportez une période dans un fichier CSV.
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/administration/access/security-log.md
---

**Journal de sécurité** liste qui a ajouté, modifié, supprimé ou consulté des membres, des accès et des objets dans votre espace de travail, du plus récent au plus ancien et regroupés par jour. Ouvrez-le depuis **Journal de sécurité** sous **Sécurité** dans le rail de l'onglet **Identité**.

## Qui peut le voir

Le journal de sécurité requiert l'autorisation `identity.security_log.read`, la même que pour les [Rapports d'utilisation](/fr/administration/access/usage-reports/#qui-peut-y-accéder). Sans elle, l'élément du rail n'est pas affiché.

La même autorisation affiche **Événements de sécurité récents** dans la **Vue d'ensemble** d'Identité : les cinq événements les plus récents des 7 derniers jours.

## Choisir une période

L'en-tête de la page propose les périodes **7 jours**, **30 jours**, **90 jours**, **Cette année** et **Personnalisé…**, ainsi que le bouton **Actualiser** (flèches circulaires).

- **7 jours**, **30 jours** et **90 jours** se terminent aujourd'hui et commencent à minuit le premier jour, dans votre fuseau horaire.
- **Cette année** correspond aux 365 derniers jours, aujourd'hui compris. Elle se charge trois mois à la fois, du plus récent au plus ancien, et un avis au-dessus de la liste indique jusqu'où elle s'est chargée. Un bouton qui nomme les mois, comme **Charger de juin à août**, charge les trois mois précédents. Pour obtenir toute l'année d'un coup, [exportez-la](#exporter-vers-un-fichier-csv).
- **Personnalisé…** affiche **De** et **À**. La période va du début du jour le plus ancien à la fin du jour le plus récent.

Le journal de sécurité s'ouvre sur les 7 derniers jours, ou sur la dernière période choisie parmi **7 jours**, **30 jours**, **90 jours** et **Cette année**. **Actualiser** relit la période, et une période choisie parmi ces quatre court de nouveau jusqu'à aujourd'hui.

L'écran lit une période page par page et affiche les événements à mesure qu'ils arrivent. Tant qu'il n'a pas lu toute la période, l'en-tête de la liste compte les événements *des jours chargés jusqu'ici*. Une fois la période lue, il compte les événements de la période, et la note à côté du nombre indique *Du plus récent au plus ancien · heures dans votre fuseau horaire*. Si une page ne peut pas être chargée, l'écran conserve ce qu'il a, indique quels événements n'ont pas pu être chargés et vous laisse réessayer.

## Remonter plus loin

La barre sous la liste indique jusqu'où l'écran a chargé, puis *C'est tout, de … à …* une fois la période entière chargée.

- **Afficher les 7 jours précédents** ajoute les sept jours qui précèdent la période affichée, en conservant ce qui est déjà chargé. Il apparaît une fois toute la période chargée, et lorsqu'une période n'a aucun événement.
- **Aller à une date…** ouvre un calendrier. Le jour choisi devient le dernier des sept jours affichés, et les filtres sont effacés.

## Filtrer la liste

Une rangée de pastilles range les événements par catégorie : **Tous**, **Membres et administrateurs**, **Groupes**, **Accès et partage**, **Objets**, **Clients API** et **Tables et données**. Chaque pastille compte les événements chargés que les autres filtres laissent, de sorte que choisir une pastille ne modifie pas les compteurs.

| Pastille | Sujet de ses événements |
|---|---|
| **Membres et administrateurs** | Les membres |
| **Groupes** | Les groupes de sécurité |
| **Accès et partage** | L'accès aux projets, le partage de données et l'accès aux entrepôts |
| **Clients API** | Les clients API |
| **Tables et données** | Les tables, les espaces de noms, les clones de table, les utilisateurs Lakehouse, les requêtes, les redémarrages de calcul et les restaurations de table |
| **Objets** | Les projets, les fusions de projets, les agents, les sondes d'agent, les **Paramètres Weave**, les connexions de données, les environnements, les entrepôts, les rapports d'utilisation, les avis, les exports du journal de sécurité et tout ce que le journal enregistre d'autre |

La colonne **Quoi** indique le sujet de chaque événement.

Sous les pastilles :

- **Rechercher** trouve du texte dans le message, le nom ou l'e-mail du membre, ou le type tel que le journal l'enregistre, comme `lakehouse.table`, quelle que soit la casse.
- **Membre** vaut **N'importe qui** ou l'un des membres nommés dans les événements chargés.
- **Action** vaut **Toute action**, **Ajouté**, **Modifié**, **Supprimé** ou **Consulté**.

Les pastilles, **Rechercher**, **Membre** et **Action** filtrent les événements déjà chargés. Lorsqu'aucun ne correspond une fois toute la période chargée, **Effacer les filtres** les affiche de nouveau tous.

## Lire la liste

La liste comporte les colonnes **Heure**, **Membre**, **Action**, **Quoi** et **Détail**. Chaque jour commence par sa date, avec *Aujourd'hui* ou *Hier* le cas échéant, et son nombre d'événements. Le jour où le chargement s'est arrêté compte ses événements *jusqu'ici*. Un événement effectué par un compte de service le nomme d'après ce pour quoi il agit :

- Le compte de service d'un projet apparaît sous le nom de son projet suivi de *(project service account)*, par exemple *Budget (project service account)*. Il utilise le nom actuel du projet.
- Celui d'un agent apparaît sous le nom qu'avait l'agent à sa création suivi de *(agent service account)*.
- Le client API d'un membre apparaît sous le nom du client et le membre qui en est propriétaire, par exemple *Reporting (API client of Ada Lovelace)*.
- Tout autre compte de service apparaît sous le nom du client suivi de *(service account)*.

Le fichier CSV nomme les comptes de service de la même façon. Un membre ou un compte de service que PlaidCloud ne trouve pas, comme le compte de service d'un projet après sa suppression définitive, apparaît comme *Membre inconnu*, et dans le fichier CSV comme `User "<id>" - Not Found`.

Lorsqu'un membre effectue la même action sur de nombreux éléments d'un même type dans la même minute, ils forment une seule ligne, par exemple *Suppression de 104 tables*. **Tout afficher (104)** les liste en dessous, et **Masquer** les replie.

La liste affiche 300 lignes à la fois. **Afficher 300 lignes de plus**, ou autant qu'il en reste, affiche les suivantes.

## Ouvrir un événement

Sélectionnez une ligne pour ouvrir **Détail de l'événement**. Pour une ligne qui représente de nombreux événements, sélectionnez l'une des lignes que liste **Tout afficher**.

**Détail de l'événement** affiche :

- **Quand** : la date et l'heure dans votre fuseau horaire, avec l'heure en UTC.
- **Membre** : qui l'a fait, avec son e-mail s'il en a un. Pour un membre que PlaidCloud ne trouve pas, son identifiant s'affiche à la place.
- **Action** : l'action et ce sur quoi elle a porté.
- **Détail** : le message de l'événement. Un message structuré est présenté à raison d'une valeur par ligne.

Lorsque l'événement nomme un membre, **Voir les événements de ce membre** à côté de son nom lit uniquement les événements de ce membre pour la période affichée, filtres effacés. Un avis au-dessus de la liste l'indique, et **Afficher tout le monde** relit ceux de tout le monde.

**Copier sous forme de texte** copie l'événement dans votre presse-papiers. **Afficher les événements autour de ce moment** ouvre la période allant du jour précédant l'événement au jour suivant, filtres effacés et ligne de l'événement repérée.

## Exporter vers un fichier CSV

**Exporter** dans l'en-tête de la page ouvre **Exporter vers un fichier** à côté de la liste, ou au-dessus sur un écran étroit.

1. Sous **Période**, conservez **La période affichée à l'écran**, ou choisissez **Choisir des dates…** et renseignez **De** et **À**.
2. Sous **Événements**, choisissez **Tous les événements** ou **Uniquement ce que mes filtres affichent**. **Uniquement ce que mes filtres affichent** est disponible tant qu'une pastille autre que **Tous**, un **Membre**, une **Action** ou une **Recherche** est choisi. Il n'est pas disponible pour un membre qui n'a pas d'identifiant dans le journal. Tant que **Voir les événements de ce membre** est activé, **Tous les événements** devient tous les événements de ce membre, et **Événements de tous** est ajouté.
3. Sélectionnez **Exporter**.

Le fichier contient les événements que vous avez choisis pour toute la période, y compris ceux que l'écran n'a pas chargés. Vous pouvez continuer à travailler pendant sa construction, et il se télécharge lorsqu'il est prêt. **Annuler** arrête l'export. Lorsqu'un export est annulé ou s'arrête avant la fin, rien n'est enregistré, de sorte que vous n'obtenez jamais de fichier partiel.

Un export couvre au plus 366 jours. Une période plus longue est refusée : exportez-la en plusieurs parties.

Le fichier est au format CSV, du plus récent au plus ancien, avec les colonnes Time (en UTC), Member, Email, Action, Category, Kind et Message. Action, Category et Kind sont tels que le journal les enregistre, comme `update`, `data` et `lakehouse.table`. Une cellule qui commence comme une formule, par exemple par `=`, `+`, `-` ou `@`, commence par une apostrophe, de sorte qu'un tableur l'affiche comme du texte. Chaque export est lui-même consigné dans le journal de sécurité, avec sa période et ses éventuels filtres.

## Connexions et sessions

Le journal de sécurité ne liste pas les connexions. Les connexions de chaque membre se trouvent sur sa page dans **Membres**, et les sessions ouvertes en ce moment dans **Sessions**. **Ouvrir Membres** et **Ouvrir Sessions** sous la liste y mènent lorsque vous pouvez les ouvrir.

## Via l'API REST et MCP

Les deux points de terminaison requièrent l'autorisation `identity.security_log.read`.

| Requête | Ce qu'elle renvoie |
|---|---|
| `GET /rest/v1/identity/log/events` | Les événements depuis maintenant, ou depuis `before`, en remontant jusqu'à `since`, du plus récent au plus ancien, page par page. Chaque page lit au plus 7 jours et contient jusqu'à `limit` événements, 5 000 par défaut et au maximum ; les événements qui partagent un horodatage restent ensemble sur une même page. Renvoyez le `next` d'une page comme `before` pour obtenir la page suivante. `next` est nul une fois `since` atteint, et `through` indique jusqu'où la page a lu. |
| `GET /rest/v1/identity/log/export` | Les événements depuis `since` jusqu'à `until` exclu, sous forme de fichier CSV, du plus récent au plus ancien. Une période de plus de 366 jours est refusée. |

Les deux acceptent les filtres `member` (l'identifiant d'un membre), `action` (`add`, `update`, `delete` ou `view`), `category` (`members`, `groups`, `access`, `objects`, `api_clients` ou `data`) et `text` (jusqu'à 200 caractères, mis en correspondance comme le fait **Rechercher**).

L'outil MCP `identity_log_search` renvoie une page des événements les plus récents des derniers `days` jours (30 par défaut), ou entre `start_date` et `end_date`, 25 sauf demande contraire, jusqu'à 100, avec `next_cursor` tant qu'il reste des événements plus anciens. Renvoyez-le comme `cursor` pour la page suivante. Les événements qui partagent un horodatage peuvent réapparaître dans la réponse suivante.

## Voir aussi

- [Gestion des membres](/fr/administration/access/member-management/)
- [Rapports d'utilisation](/fr/administration/access/usage-reports/)
- [Gérer les groupes de sécurité](/fr/administration/access/managing-security-groups-and-assignments/)
