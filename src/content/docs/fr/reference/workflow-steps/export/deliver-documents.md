---
title: Livrer des documents
description: Envoyez par e-mail les documents que nomme une table, ou copiez-les dans un compte de documents, une seule fois chacun, avec la trace de chaque livraison et de chaque échec.
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/workflow-steps/export/deliver-documents.md
---

## Description

**Exportation : Livrer des documents** envoie les documents nommés dans une table : par e-mail en pièce jointe, ou sous forme de copie dans un dossier d'un compte de documents. Chaque document va une seule fois vers chaque cible. Exécutez l'étape aussi souvent que vous le souhaitez : un document déjà livré à une cible n'y est pas renvoyé, et un document en échec est retenté à l'exécution suivante.

## Configuration

L'onglet **Paramètres** comporte quatre sections.

- **Que faire** : l'**Action** : **Livrer des documents** ou **Régler les documents en suspens**.
- **Documents** : la **Table** qui nomme les documents, une ligne par livraison. **▸ Noms de colonnes (seulement s'ils diffèrent)** ouvre un champ pour chaque colonne, pour une table dont les colonnes portent d'autres noms.
- **E-mail** : l'**Objet** (*PlaidCloud document* si vous le laissez vide) et le **Message** (l'objet si vous le laissez vide) de chaque e-mail. Tous deux peuvent utiliser des variables.
- **Sortie** : la **Table de résultats**, avec une ligne par ligne de la table : `key`, `document_account`, `document_path`, `channel`, `target`, `status`, `attempts`, `last_error` et `delivered_at`.

### Les colonnes de la table

| Colonne | Contient |
|---|---|
| `document_account` | Le compte de documents où se trouve le document. `project-default` désigne le compte de documents par défaut du projet, que l'étape recherche une seule fois. |
| `document_path` | Le chemin du document dans ce compte. |
| `channel` | `email` ou `account`. Vide équivaut à `email`. |
| `target` | Pour `email`, l'adresse à laquelle envoyer. Pour `account`, le compte de documents dans lequel copier. |
| `target_path` | Pour `account`, le dossier du compte cible. Une ligne sans dossier livre dans le dossier racine du compte, et l'avertissement de l'étape nomme le compte. |
| Clé | Facultatif : la clé propre à la livraison, tirée de la colonne que vous indiquez dans **Colonne de clé** sous **▸ Noms de colonnes (seulement s'ils diffèrent)**. À la livraison, aucune colonne n'est lue comme clé tant que vous ne l'indiquez pas là, et le champ affiche *(aucun)* jusqu'à ce que vous le fassiez. Lors du réglage, il affiche `key`, la colonne lue tant que vous n'en indiquez pas une autre. |

Pour livrer vers un compte de documents, vous devez y avoir un accès en écriture.

## Chaque document une seule fois

Chaque livraison a une clé. Sauf si vous indiquez une **Colonne de clé**, ou pour une ligne sans valeur dans celle-ci, la clé est calculée à partir du projet, du document, de son contenu, du canal et de la cible : un document modifié est donc une nouvelle livraison, et un document inchangé n'est jamais renvoyé à la même cible. Quand vous indiquez une **Colonne de clé** et qu'une ligne y a une valeur, la clé est cette valeur avec le projet, le canal et la cible, si bien que le contenu n'a pas d'importance : une ligne dont la clé et la cible ont déjà été livrées n'est pas renvoyée, même pour un autre document, et un avertissement nomme le document qui a été livré.

Chaque ligne reçoit un `status` dans la table de résultats :

- `delivered` : envoyé lors de cette exécution.
- `kept` : déjà livré par une exécution antérieure, donc non renvoyé.
- `failed` : l'envoi a échoué. `last_error` en donne la raison, et l'exécution suivante le retente. Lorsqu'une livraison échoue, l'étape se termine par une erreur qui les compte, de sorte que la politique de nouvelle tentative de l'étape la relance ; la relancer n'envoie jamais un document livré une deuxième fois.
- `not_found` : il n'y a aucun fichier au chemin du document, avec un avertissement qui le nomme.
- `sending` : en suspens (voir ci-dessous).

### Lignes que l'étape ne peut pas utiliser

Une ligne sans compte de documents, sans chemin ou sans cible, avec un canal autre que `email` ou `account`, avec une clé trop longue, avec un compte de documents `project-default` lorsque le projet n'en a aucun que vous puissiez utiliser ou, pour `account`, avec une colonne de dossier que vous avez nommée mais que la table n'a pas, est marquée `failed`, et l'étape nomme les premières de ces lignes et compte les autres : dans son avertissement, ou dans son erreur lorsqu'une livraison a aussi échoué. Relancer l'étape ne les change pas ; corrigez la table.

## Livraisons en suspens

Une livraison est enregistrée comme `sending` avant d'être envoyée. Une exécution qui s'arrête entre l'envoi d'un document et l'enregistrement du résultat la laisse à `sending`, car PlaidCloud ne peut pas savoir si le document est parti. Une livraison en suspens n'est jamais renvoyée d'elle-même : l'étape émet un avertissement à chaque exécution jusqu'à ce que vous la régliez, en nommant les premières clés retenues et en comptant les autres.

Pour la régler, vérifiez si le document est arrivé, puis exécutez l'étape avec **Régler les documents en suspens** sur une table de deux colonnes, nommées comme ci-dessous sauf si vous en indiquez d'autres dans **Colonne de clé** et **Colonne de statut** sous **▸ Noms de colonnes (seulement s'ils diffèrent)** :

- `key` : la clé de la livraison, tirée de la table de résultats ou de l'avertissement.
- `status` : `delivered` s'il est arrivé, ou `failed` pour le renvoyer à la prochaine exécution de livraison.

Seule une livraison encore à `sending`, dans ce projet, est modifiée. Une clé introuvable, ou une livraison dans un autre état, est laissée telle quelle avec un avertissement, et une ligne sans clé, ou avec un statut autre que `delivered` ou `failed`, est marquée `failed` avec un avertissement.

## Mode de comptabilisation

L'étape suit le [mode de comptabilisation](/fr/guides/workflows/run-a-workflow/#choisir-un-mode-décriture) de l'exécution :

- **Réel** livre ou règle.
- **Simuler** n'envoie rien et n'enregistre rien. Une livraison qui serait effectuée apparaît comme `would_deliver`, et l'étape se termine par l'avertissement *Simulate: nothing was sent.* (ou *Simulate: nothing was settled.*).
- **Désactivé** ignore l'étape.

## Tables manquantes

Une **Table** qui n'existe pas, ou qui n'a ni colonnes ni lignes, n'est pas une erreur : l'étape se termine avec un avertissement et ne livre rien. Une table à laquelle manque une colonne dont l'action a besoin termine l'étape par une erreur qui nomme la colonne. Une colonne de clé ou de canal que vous avez nommée mais que la table n'a pas termine l'étape avec un avertissement, et rien n'est livré.

## Voir aussi

- [Numéroter les documents](/fr/reference/workflow-steps/export/number-documents/) : donnez à chaque document son numéro à partir d'une série sans trou.
- [Notify Via Email](/fr/reference/workflow-steps/notifications/notify-via-email/) : envoyez un e-mail depuis un workflow, avec des pièces jointes.
- [Choisir un mode d'écriture](/fr/guides/workflows/run-a-workflow/#choisir-un-mode-décriture)
- [Étapes d'exportation](/fr/reference/workflow-steps/export/)
