---
title: Exécuter le workflow
description: Exécutez un workflow existant à partir d'une étape de workflow PlaidCloud pour enchaîner des exécutions de workflows et construire des pipelines de traitement multi-workflows.
sidebar:
  order: 2
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/workflow-steps/workflow-control/run-workflow.md
---

## Description

Déclenche un autre workflow dans le cadre de l'exécution du workflow en cours. Utilisez cette étape pour enchaîner des workflows lorsqu'un processus dépend logiquement d'un autre — par exemple, un workflow de « clôture de fin de mois » qui appelle un workflow « chargement des réels », puis un workflow « exécution des allocations », puis un workflow « publication des tableaux de bord ».

Le workflow appelé s'exécute de façon indépendante — il peut se trouver dans le même projet ou dans un autre. Par défaut, le workflow appelant continue sans attendre ; activez l'option **Attendre la fin du traitement** si les étapes suivantes de l'appelant dépendent de la fin du workflow appelé.

Le workflow appelé peut utiliser les valeurs avec lesquelles l'exécution de l'appelant a été démarrée, comme les réponses données dans l'App Runner, pour toute variable que ni lui ni son projet ne définit. Ses propres variables de workflow et de projet ont priorité.



## Workflow à exécuter


Sélectionnez d'abord le projet qui contient le workflow à exécuter dans la liste déroulante **Projet**.



Sélectionnez ensuite le workflow à exécuter dans la liste déroulante **Workflow**.



Il existe en outre une option **Attendre la fin du traitement avant de continuer.** Si vous cochez cette case, l'exécution du workflow en cours est différée jusqu'à la fin de l'exécution du workflow appelé. Cette option est désactivée par défaut : le workflow en cours qui contient cette transformation continue alors son traitement en parallèle du workflow appelé.







## Variables renvoyées

**Variables renvoyées** renvoie au workflow appelant des variables du workflow appelé, pour les étapes qui suivent cette étape. Ajoutez une ligne dans **Variables** pour chacune : la variable du workflow appelé sous **Variable**, et la variable du workflow appelant sous **Dans la variable**. Laissez **Dans la variable** vide pour utiliser le même nom.

La valeur est celle que la variable a à la fin du workflow appelé. Elle est définie une fois que ce workflow se termine avec un résultat terminé ou avec avertissement ; un workflow qui échoue ou qui est arrêté ne renvoie rien. La variable du workflow appelant est définie comme le ferait une étape Variable de ce workflow et, dans une invocation de [macro](/fr/guides/workflows/create-a-macro/), elle n'est définie que pour cette exécution.

- Une **Variable** que le workflow appelé ne définit pas est ignorée, et l'étape émet un avertissement.
- Une variable enregistrée n'est pas écrasée par une valeur vide : lorsque la variable du workflow appelé n'en a aucune, la variable du workflow appelant reste telle qu'elle était, et l'étape émet un avertissement.
- Une variable pour laquelle l'exécution a été démarrée avec sa propre valeur, comme une réponse donnée dans l'App Runner, conserve cette valeur pour les étapes qui suivent cette étape, et l'étape émet un avertissement.
- Une ligne sans **Variable** arrête l'étape avant l'exécution du workflow appelé : *Every Returned Variables entry needs a variable.*

## Exemples

Pas encore d'exemples…
