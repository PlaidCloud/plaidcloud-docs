---
title: Numéroter les documents
description: Donnez à chaque document d'une table son numéro à partir d'une série sans trou, libérez les numéros des documents en échec, ou rendez une série au système dont elle vient.
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/workflow-steps/export/number-documents.md
---

## Description

**ERP : numéroter les documents** donne à chaque document d'une table le numéro suivant de sa série, sans trou et sans numéro attribué deux fois. Un document garde son numéro : lorsque le même document repasse, dans cette exécution ou dans une exécution ultérieure, il reçoit le numéro qu'il a déjà. Utilisez cette étape avant la comptabilisation lorsque les documents ont besoin de numéros que l'ERP n'attribue pas, comme des numéros de facture qui doivent se suivre sans trou.

Une série est identifiée par sa clé dans tout l'espace de travail ; donnez donc à chaque série une clé par société et par environnement, par exemple `PROD:1000`. Une série appartient au projet qui l'initialise le premier, ou qui en attribue, en libère ou en annule des numéros le premier, et seules les étapes de ce projet la modifient :

- Dans un autre projet, l'étape laisse la série telle quelle. Ses documents reçoivent le statut `not_owned`, une graine pour cette série n'est pas appliquée, un retour en arrière l'ignore, et un avertissement indique que la série appartient à un autre projet.
- Lorsque le projet propriétaire d'une série est supprimé, la série appartient au projet suivant qui l'utilise. Une série dont on a annulé les numéros appartient au projet suivant qui l'initialise.
- Une série créée avant la mise à niveau de votre espace de travail vers cette version appartient au premier projet qui l'utilise après la mise à niveau.

## Configuration

L'onglet **Paramètres** comporte quatre sections.

- **Que faire** : l'**Action** : **Attribuer des numéros**, **Libérer les numéros des documents en échec** ou **Revenir en arrière sur une série**.
- **Documents** : la **Table** des documents, sa **Colonne de série** (`series_key` si vous la laissez vide) et sa **Colonne de document** (`document_key` si vous la laissez vide). Une clé de document identifie le document d'une exécution à l'autre : les lignes qui en partagent une reçoivent un seul numéro. Les lignes sans série ou sans clé de document sont écartées, avec un avertissement qui les compte.
- **Graine** : la **Table des valeurs initiales**, avec les colonnes `series_key` et `last_value`.
- **Sortie** : la **Table de résultats**, avec une ligne par document : `series_key`, `document_key`, `number` et `status`.

### Attribuer des numéros

Chaque document qui n'a pas encore de numéro reçoit le numéro suivant de sa série, dans l'ordre des clés de document. Un document qui détient déjà un numéro le garde, avec le statut `kept` ; un nouveau numéro a le statut `issued`.

Une série démarre à partir d'une graine. Tant qu'une série n'a pas de graine, elle n'attribue rien : ses documents reçoivent le statut `not_seeded`, et un avertissement indique d'ajouter la série à une table de valeurs initiales. Dans une table de valeurs initiales, `last_value` est le dernier numéro attribué, de sorte que le premier numéro attribué est le suivant, et `0` démarre la série à 1. Une graine ne fait avancer une série que vers l'avant :

- Une série qui a déjà attribué au-delà de la graine reste où elle est, avec un avertissement.
- Une graine supérieure à la position de la série la fait monter jusqu'à la graine, avec un avertissement : un autre système a attribué les numéros intermédiaires, et ils ne sont jamais attribués ici.

Une ligne de graine sans `last_value`, ou dont la valeur n'est pas un nombre entier, est ignorée avec un avertissement, tout comme une série qui apparaît plus d'une fois dans la table de valeurs initiales.

### Libérer les numéros des documents en échec

La libération reprend les numéros des documents qui ont échoué et ne seront pas présentés de nouveau, afin que les documents suivants les réutilisent. Seule la fin d'une série peut être reprise :

- Parmi les documents de la table, celui qui détient le dernier numéro de la série est libéré, avec le statut `released`, puis celui qui détient le numéro précédent, et ainsi de suite, tant que chacun détient le dernier numéro restant.
- Un numéro inférieur à celui d'un autre document reste à son document, avec le statut `not_tail`, et un avertissement compte ces documents. Présenter de nouveau ce document réutilise son numéro ; s'il n'est jamais présenté de nouveau, son numéro est un trou.
- Un numéro égal ou inférieur à la graine de la série n'est jamais libéré.
- Un document sans numéro a le statut `not_issued`.
- Si le dernier numéro de la série [a peut-être été comptabilisé](#numéros-ayant-peut-être-été-comptabilisés), il n'est pas libéré : son document le garde, avec le statut `posted`, et un avertissement les compte. Les documents situés en dessous gardent le leur, avec le statut `not_tail`.

Libérez les mêmes documents à chaque exécution de l'étape : un numéro resté parce que d'autres détenaient des numéros après lui est libéré une fois ceux-ci libérés. Ne libérez jamais un document qui a pu être comptabilisé, ni un document qui a échoué une fois puis a été comptabilisé ensuite. La libération ne lit pas la table de valeurs initiales.

### Revenir en arrière sur une série

Le retour en arrière rend une série au système dont elle vient. Il ne lit que la **Table des valeurs initiales**, où `last_value` est le numéro le plus élevé qui a été comptabilisé. Chaque numéro supérieur est annulé, avec le statut `voided`, sauf s'il [a peut-être été comptabilisé](#numéros-ayant-peut-être-été-comptabilisés), et la série est supprimée, de sorte qu'elle n'attribue rien tant qu'elle n'a pas reçu de nouvelle graine. Les numéros jusqu'à `last_value` restent enregistrés.

Un numéro supérieur à `last_value` qui [a peut-être été comptabilisé](#numéros-ayant-peut-être-été-comptabilisés) n'est pas annulé : il reste enregistré avec le statut `posted`, et tous les autres numéros situés en dessous restent avec le statut `kept`. Un avertissement nomme le numéro le plus élevé conservé, et le système auquel vous rendez la série doit continuer après lui.

- Un `last_value` vide ramène la série à sa graine.
- Un `last_value` inférieur à la graine de la série est ignoré, avec un avertissement, car la graine a été définie ou relevée après la comptabilisation du dernier numéro.
- Une série que cet espace de travail n'a pas est ignorée.

Arrêtez toutes les exécutions qui utilisent la série avant de revenir en arrière.

### Numéros ayant peut-être été comptabilisés

La libération et le retour en arrière conservent tous les numéros qui ont peut-être été comptabilisés, de sorte qu'aucun numéro n'est jamais attribué deux fois ; un numéro conservé mais jamais comptabilisé est un trou. Un numéro a peut-être été comptabilisé lorsqu'une écriture en mode Réel du [Registre des écritures](/fr/guides/connections/posting-register/) le porte, ou lorsqu'une écriture en mode Réel qui ne porte aucun numéro et n'a pas été rejetée a été écrite ou mise à jour n'importe où dans l'espace de travail après l'attribution du numéro.

Pour que la libération et le retour en arrière puissent distinguer les numéros comptabilisés, gardez les colonnes `series_key`, `number` et `document_key` de la **Table de résultats** de cette étape sur la table que lit l'étape [Comptabiliser des documents](/fr/reference/workflow-steps/export/post-documents/). Chacune de ses écritures porte alors le numéro de son document, et une écriture en mode Réel est refusée sauf si ce numéro a été attribué au document (consultez [Documents numérotés](/fr/guides/connections/post-documents/#documents-numérotés)).

## Mode de comptabilisation

L'étape suit le [mode de comptabilisation](/fr/guides/workflows/run-a-workflow/#choisir-un-mode-décriture) de l'exécution :

- **Réel** attribue, libère ou revient en arrière pour de bon.
- **Simuler** calcule le même résultat et n'en conserve rien. Un numéro attribué apparaît comme `would_issue`, avec le numéro qu'une exécution en mode Réel donnerait, et un numéro qu'une libération reprendrait reste `kept`. Un retour en arrière liste comme `voided` les numéros qu'il annulerait, et son avertissement indique qu'ils seraient annulés. Les avertissements sur ce qu'une exécution en mode Réel modifierait commencent par `Simulate:`.
- **Désactivé** ignore l'étape.

## Tables manquantes

Une **Table** ou une **Table des valeurs initiales** qui n'existe pas, ou à laquelle manque l'une des colonnes que l'étape lit, n'est pas une erreur : l'étape l'ignore avec un avertissement qui la nomme, et n'attribue rien pour elle. Une table sans document se termine elle aussi par un avertissement.

## Voir aussi

- [Livrer des documents](/fr/reference/workflow-steps/export/deliver-documents/) : envoyez des documents numérotés par e-mail ou copiez-les dans un compte de documents, une seule fois chacun.
- [Comptabiliser des documents](/fr/reference/workflow-steps/export/post-documents/) : comptabilisez une table de documents dans les systèmes ERP que vous avez configurés.
- [Choisir un mode d'écriture](/fr/guides/workflows/run-a-workflow/#choisir-un-mode-décriture)
- [Étapes d'exportation](/fr/reference/workflow-steps/export/)
