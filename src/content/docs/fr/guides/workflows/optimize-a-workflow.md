---
title: Optimiser un workflow
description: Passez en revue les modifications suggérées pour un workflow avancé sur son canevas, prévisualisez le résultat et sa chronologie d'exécution, appliquez celles que vous voulez une fois vérifiées sur vos données, et annulez-les plus tard.
sidebar:
  order: 19.6
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/guides/workflows/optimize-a-workflow.md
---

**Optimiser** examine un workflow avancé et suggère des modifications qui accélèrent son exécution. Vous passez en revue chaque modification sur le canevas du workflow avant que quoi que ce soit ne se produise, vous choisissez celles que vous voulez et vous pouvez annuler le résultat plus tard.

Optimiser fonctionne sur les workflows avancés (DAG). Pour un workflow standard, Optimiser propose d'abord de le convertir ; voir [Optimiser un workflow standard](#optimiser-un-workflow-standard). Vous devez avoir un accès en écriture au workflow.

## Optimiser un workflow

1. Ouvrez le canevas du workflow et choisissez **Optimiser** dans la barre d'outils, ou choisissez **Optimiser…** pour le workflow dans la liste **Workflows**. Lorsque des modifications sont cochées par défaut, le bouton de la barre d'outils indique leur nombre et le temps qu'elles font gagner, par exemple **Optimiser (4, économise 11s)**.
2. Le panneau **Optimiser** s'ouvre à côté du canevas, avec la **Chronologie d’exécution** en dessous. Le titre du panneau indique le résultat des modifications cochées, par exemple *12s → 7,2s par exécution*, et la ligne qui suit indique le nombre d'étapes, par exemple *34 étapes → 30 étapes · jusqu’à 6 simultanément (avant : 3)*.
3. Passez en revue les modifications, décrites dans [Passer en revue les suggestions](#passer-en-revue-les-suggestions).
4. Choisissez **Appliquer N modifications**, ou **Annuler** pour quitter sans rien changer.

Si le workflow n'a plus rien à améliorer, le panneau indique *Ce workflow est déjà aussi rapide que l’optimiseur peut le rendre.* Si le workflow est verrouillé ou en cours d'exécution, ou si ses dépendances contiennent un cycle, le panneau l'indique et propose seulement **Fermer**. Un workflow ne peut pas non plus être optimisé lorsque votre espace de travail n'a aucun point de restauration, car chaque optimisation est d'abord enregistrée comme tel.

## Passer en revue les suggestions

Les modifications sont regroupées par type. Chacune comporte une case à cocher, un titre, la raison pour laquelle elle est suggérée et ce qu'elle implique pour le workflow, ainsi que le temps ou le nombre d'étapes qu'elle fait gagner, par exemple *−3,0s* ou *−2 étapes*. Pointez une modification pour mettre en évidence ses étapes sur le canevas.

- **Actuel** et **Optimisé** font basculer le canevas entre le workflow tel qu'il est et le workflow avec les modifications cochées. Dans **Optimisé**, les étapes qu'une modification altère affichent **Modifié**, celles qu'elle désactive affichent **Désactivé**, et une étape qu'elle supprime est entourée à son emplacement d'origine. Dans les deux vues, les étapes du chemin critique actuel du workflow, qui déterminent la durée d'une exécution, sont mises en évidence.
- La **Chronologie d’exécution** dessine le début et la fin de chaque étape avec les modifications cochées, et le total comparé à la durée précédente. Les durées sont estimées à partir de la moyenne de chaque étape lors des exécutions récentes. Lorsque toutes les étapes n'ont pas encore d'historique d'exécution, le panneau et la chronologie indiquent *Toutes les étapes n’ont pas encore d’historique d’exécution, les durées ne sont donc pas affichées.*
- **Tout sélectionner** et **Effacer** cochent ou décochent toutes les modifications. Lorsque rien n'est coché, le titre indique *Rien n’est sélectionné, le workflow reste donc tel quel.*
- Lorsqu'une modification en nécessite une autre, la cocher coche aussi celle dont elle a besoin, et décocher une modification décoche aussi celles qui en dépendent.

### Les types de modification

| Groupe | Ce qu’elle fait |
|---|---|
| **Exécuter en même temps** | Supprime les connexions dont rien n'a besoin, de sorte que les étapes qui utilisent des tables différentes s'exécutent en parallèle. Une étape n'attend plus les étapes sans rapport avec elle, y compris celles qui échouent, et une exécution partielle par plage d'étapes suit les nouvelles connexions. Le serveur limite toujours le nombre d'étapes exécutées simultanément. |
| **Corriger l'ordre** | Ajoute une connexion lorsqu'une étape remplit une table ou un fichier qu'une autre étape utilise, sans que rien ne fasse attendre la seconde. Cochée par défaut. |
| **Imports et exports en parallèle** | La même chose pour les étapes de fichiers qui utilisent des fichiers différents. |
| **Fusionner les étapes d'extraction** | Combine une chaîne d'étapes **Extract Data** en une seule étape. |
| **Fusionner les unions** | Combine des unions empilées en une seule. |
| **Intégrer une extraction à l'étape qui la lit** | Déplace le filtre et la sélection de colonnes d'une étape d'extraction dans la jointure, l'union ou la recherche qui la lit, de sorte que la table intermédiaire n'est plus écrite. |
| **Supprimer les étapes en double** | Supprime une étape qui en répète exactement une autre ; les étapes qui lisent sa table lisent à la place la table de l'autre étape. |
| **Filtrer plus tôt** | Déplace une étape de filtre qui lit la sortie d'une jointure vers l'une des entrées de la jointure, de sorte que moins de lignes sont jointes ; l'étape de filtre disparaît. |
| **Désactiver les étapes inutilisées** | Désactive une étape lorsque rien dans le projet ne lit la table qu'elle écrit et que d'autres étapes s'exécutent après elle. L'étape est désactivée, non supprimée, et **Annuler l'optimisation** la réactive. Non cochée par défaut. |

Une modification qui économise du travail mais allongerait l'exécution n'est pas cochée par défaut, et indique de combien elle allonge l'exécution.

## Étapes qui restent en place

Au bas de la liste, **N étapes gardent leur place, et pourquoi** nomme chaque étape qu'aucune modification ne touche, avec la raison, par exemple que l'étape ne s'exécute que si ses conditions sont remplies, qu'elle est désactivée, qu'elle a un point d'arrêt, qu'elle lit une vue ou qu'elle appartient à un conteneur d'exécution. **Afficher les étapes** sélectionne l'étape sur le canevas.

## Vérifier et appliquer

Choisissez **Appliquer N modifications**. Un point de restauration est d'abord enregistré. Les modifications qui fusionnent, intègrent, suppriment ou déplacent des étapes sont vérifiées sur vos données actuelles avant d'être appliquées : Optimiser exécute les étapes d'origine et la nouvelle étape sur des copies temporaires des tables et compare les résultats ligne à ligne. Une modification qui échoue à sa vérification n'est pas appliquée : ses résultats diffèrent, ou elle ne peut pas être vérifiée sur vos données actuelles, par exemple parce qu'une table qu'elle lit n'a aucune ligne ou est trop volumineuse, que les étapes n'écrivent aucune ligne, ou que la vérification échoue ou dure plus de 30 minutes. Pendant l'application, une telle modification affiche **Les résultats diffèrent** ; à la fin, elle figure sous **Non appliqué** avec le motif. Votre workflow et ses tables ne sont pas touchés pendant la vérification, et les copies temporaires sont supprimées ensuite. Une modification portant sur une table régie par la sécurité au niveau des lignes n'est pas proposée.

Le panneau affiche la progression de chaque modification, et une ligne telle que *Vérification (3 exécutions sur 6)…*, *Comparaison des résultats…* ou *Application en cours…*. Une modification attend sous la mention **En attente de vérification**, puis affiche **Vérification sur les données actuelles**, **Vérifié** et **Appliqué**.

Une fois terminé, le panneau affiche **Optimisation terminée**, avec les modifications **Appliqué** et le nombre de lignes sur lesquelles chacune a été vérifiée, ainsi que les modifications **Non appliqué**. Les modifications appliquées uniquement parce qu'une autre en a besoin sont aussi listées. Une modification non appliquée parce qu'une modification dont elle dépend a échoué à sa vérification est comptée à part. Si l'application échoue, le workflow est restauré dans l'état où il se trouvait avant.

La prochaine fois que vous ouvrez la revue après l'exécution du workflow, une carte affiche **Première exécution optimisée** et de combien cette exécution a été plus rapide que la moyenne précédente.

## Si le workflow change pendant une revue

Tant que le panneau propose des modifications, le canevas et les formulaires d'étape ouverts du workflow sont en lecture seule, de sorte que ce que vous appliquez est ce que vous avez passé en revue. Tout ce qui modifierait le workflow ou exécuterait une étape, comme modifier, dupliquer, supprimer, désactiver, coller ou exécuter une étape, est grisé ou refusé avec *Quittez l’examen d’optimisation pour modifier le workflow.* Les contrôles d'exécution du workflow sont aussi désactivés. Un formulaire d'étape ouvert depuis une autre liste affiche le même message et ne peut pas être enregistré tant que vous n'avez pas fermé la revue. Fermez le panneau avec **Annuler** ou **Fermer** pour modifier à nouveau.

Si le workflow ou l'une de ses étapes est modifié d'une autre façon pendant que la revue est ouverte, par exemple par une autre personne, l'application est refusée, les suggestions sont vérifiées à nouveau, et vous voyez *Le workflow a changé, les suggestions ont donc été vérifiées de nouveau.* Les modifications qui ne sont plus suggérées sont listées, vos cases cochées restent, et une modification nouvelle est marquée **Nouvelle suggestion** et n'est pas cochée.

Si le workflow démarre une exécution, le panneau attend la fin de l'exécution, puis vérifie à nouveau les suggestions.

## Annuler une optimisation

Choisissez **Annuler l'optimisation** dans les résultats du panneau, dans la barre d'outils du canevas, ou dans la liste **Workflows** sous la forme **Annuler l'optimisation…**. Confirmez, et les étapes, les paramètres et la disposition du workflow reviennent à leur état d'avant l'optimisation. Les modifications que vous avez apportées au workflow depuis sont perdues. **Annuler l'optimisation** dans la barre d'outils du canevas est désactivé tant qu'une revue est ouverte.

## Optimiser un workflow standard

Pour un workflow standard, la liste **Workflows** propose **Convertir en avancé et optimiser…** à la place de **Optimiser…**. Choisissez **Convertir et optimiser** pour confirmer. Vos étapes et votre structure sont conservées, et la revue s'ouvre une fois la conversion terminée. **Annuler l'optimisation** ne le reconvertit pas en workflow standard.

## Optimiser via l'API et les assistants IA

Optimiser est également disponible via l'API REST et via l'outil `workflow_optimize` pour les assistants IA, avec les mêmes étapes d'aperçu, d'application, d'état et d'annulation.

## Étapes suivantes

- [Workflows avancés](/fr/guides/workflows/advanced-workflows/) : le canevas, les connexions et les contrôles d'exécution
- [Contrôler l'exécution en parallèle](/fr/guides/workflows/controlling-parallel-execution/) : exécuter des étapes en même temps
- [Exécuter un workflow](/fr/guides/workflows/run-a-workflow/) : exécuter un workflow de bout en bout
