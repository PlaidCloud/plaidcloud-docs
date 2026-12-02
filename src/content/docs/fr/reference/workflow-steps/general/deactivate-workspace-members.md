---
title: Étape Deactivate Workspace Members
description: Désactivez les membres de l'espace de travail listés dans une table de projet, identifiés par leur adresse e-mail ou leur nom d'utilisateur.
sidebar:
  order: 12
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/workflow-steps/general/deactivate-workspace-members.md
---

import { Aside } from '@astrojs/starlight/components';

## Description

Désactive les membres de l'espace de travail nommés dans une table source. Utilisez-la pour automatiser les départs à partir d'une liste de référence — un extrait RH ou une revue des accès — plutôt que de désactiver les personnes à la main.

Associez-la à [Get Workspace Members](/fr/reference/workflow-steps/general/get-workspace-members/) pour construire la liste des personnes qui ne doivent plus avoir accès.

<Aside type="caution" title="Cette action révoque l'accès">
  Chaque membre identifié perd son accès à l'exécution de l'étape. Vérifiez que la table source
  ne contient que les personnes visées avant de planifier cette étape.
</Aside>

## Pour qui l'étape s'exécute

L'étape ne désactive des membres que pour une personne qui détient l'autorisation de gérer les membres. Il s'agit de la personne qui a lancé l'exécution. Pour une exécution qu'aucune personne n'a lancée, comme une exécution planifiée, il s'agit de la personne qui a enregistré l'étape en dernier. Lorsqu'elle ne détient pas cette autorisation, l'étape s'arrête avant de désactiver quiconque, avec une erreur indiquant de qui l'autorisation fait défaut.

## Administrateurs de l'espace de travail dans la liste

[Seul un administrateur de l'espace de travail peut désactiver un administrateur de l'espace de travail](/fr/administration/access/member-management/#modifier-un-administrateur-de-lespace-de-travail). L'étape s'exécute sous le compte de service de son projet, qui n'est jamais administrateur de l'espace de travail ; lorsque sa liste contient des administrateurs, elle laisse donc ces administrateurs actifs, quelle que soit la personne qui a lancé l'exécution, désactive tous les autres, puis se termine en erreur avec un message indiquant combien de membres elle a désactivés et nommant chaque administrateur laissé actif. Les membres qu'elle a désactivés le restent. Pour désactiver un administrateur, demandez à un administrateur de l'espace de travail de le faire dans Identity.

## Configuration

### Paramètre de recherche de membre

La manière dont les lignes de la table source sont associées aux membres. Choisissez l'une des options suivantes :

- **E-mail** (par défaut)
- **Nom d'utilisateur**

## Voir aussi

- [Étapes générales](/fr/reference/workflow-steps/general/)
- [Get Workspace Members](/fr/reference/workflow-steps/general/get-workspace-members/)
- [Gestion des membres](/fr/administration/access/)
