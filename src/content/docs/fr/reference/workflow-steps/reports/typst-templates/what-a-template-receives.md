---
title: What a Template Receives
description: Les données qu'une étape Report Single ou Reports Batch transmet à un modèle Typst — sources, variables, constantes et ligne du lot — et la façon dont le sélecteur de ligne de l'éditeur les affiche.
sidebar:
  order: 4
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/workflow-steps/reports/typst-templates/what-a-template-receives.md
---

Un modèle commence avec un seul dictionnaire, `data`, que l'étape construit pour chaque rapport. Importez-le avec le reste de la bibliothèque :

```typ
#import "/plaid/v1/lib.typ": *
```

## Contenu de `data`

`data` contient, par nom :

| Quoi | Origine | Sa forme dans `data` |
|---|---|---|
| Une source de type table | Une source définie sur **Plusieurs enregistrements (table)** | Un tableau avec un dictionnaire par ligne, toutes les lignes. |
| Une source de type enregistrement | Une source définie sur **Enregistrement unique** | Un seul dictionnaire : la première ligne, ou un dictionnaire vide lorsque la source n'a aucune ligne. |
| Variables | Les variables du workflow et du projet, telles que l'exécution les résout | Une entrée chacune, par nom de variable. |
| Constantes | **Constantes du rapport (valeurs fixes)** dans Report Single | Une entrée chacune, convertie dans le **Type de données** que vous avez choisi, comme **Texte**, **Numérique** ou **Entier**, ou en liste séparée par des virgules. |
| Ligne du lot | Reports Batch : la ligne en cours de génération, par noms de colonnes | Une entrée pour chaque colonne de la ligne. |

Lorsque deux d'entre elles portent le même nom, une constante ou une colonne du lot l'emporte sur une source d'enregistrement, une source d'enregistrement sur une source de type table, et toute source sur une variable. Le modèle lit une source par le nom que vous lui avez donné dans l'étape ; les règles de ces noms figurent dans [What's Checked When You Save](/fr/reference/workflow-steps/reports/report-single/#contrôles-effectués-à-lenregistrement).

## Lire un champ

Écrivez `data.at("name", default: "")` pour un champ qui peut être absent. Écrire `data.name` pour un champ qui n'existe pas arrête le rendu, et l'éditeur explique *The data has no field "name"* en indiquant l'orthographe à vérifier. Une source de type enregistrement sans ligne est lue comme un dictionnaire vide : ses champs sortent donc vides avec `default:`.

```typ
#let customer = data.at("customer", default: (:))
#customer.at("name", default: "")

#for line in table-rows(data.at("lines", default: ())) [
  #line.at("description", default: "") — #money(line.at("amount", default: none), currency: "$") \
]
```

`table-rows` renvoie les lignes d'une source de type table qui peuvent former une ligne de table, et un tableau vide pour tout le reste ; un modèle peut donc l'appliquer à n'importe quelle valeur.

Une valeur nulle dans la source est lue comme `none`. Les nombres et les dates peuvent parvenir au modèle sous forme de texte ; mettez-les donc en forme avec `number`, `money`, `percent` et `date`, qui lisent le texte numérique et le texte `YYYY-MM-DD` comme des nombres et des dates. Une valeur qu'elles ne peuvent pas lire est affichée telle quelle, avec un avertissement.

## Un rapport pour chaque ligne du lot

Une étape Reports Batch génère un PDF pour chaque ligne de sa **Table source du lot**. Dans ce PDF, les colonnes de la ligne sont des champs de premier niveau de `data`, à côté des variables et des sources. Les mêmes valeurs renseignent `{column}` dans **Nom du fichier cible** et **Répertoire cible** : un nom tel que `statement_{customer_id}` écrit donc un fichier pour chaque ligne. Dans Report Single, les constantes les renseignent de la même façon.

L'étape relit les sources pour chaque ligne, les valeurs de la ligne étant disponibles pour la clause where de chaque source ; une source peut ainsi sélectionner les lignes de son propre client.

## Le panneau Champs et le sélecteur de ligne

L'éditeur construit `data` à partir des paramètres de l'étape tels qu'ils sont dans le formulaire, enregistrés ou non.

- **Champs** liste chaque source avec les colonnes de sa première ligne et une valeur d'exemple, marquée *(table)* ou *(record)*, puis **Variables** et **Constantes**. Le groupe **Constantes** affiche les colonnes de la ligne du lot dans Reports Batch. Cliquez sur une colonne pour insérer le code qui la lit : dans une boucle, la variable de ligne de la boucle.
- Le sélecteur de ligne de **Aperçu** passe d'une ligne du lot à l'autre avec les boutons de ligne précédente et de ligne suivante. Le bouton qui se trouve entre eux indique *Row 3 of 120*, et les deux premières valeurs texte de la ligne s'affichent à côté. Sélectionnez-le pour ouvrir un menu : **Table la plus longue**, **Texte le plus long** et **Table vide** accèdent à la ligne du lot qui risque le plus de casser une mise en page, évaluée sur les 100 premières lignes de chaque table, avec sa taille (**Table vide** n'en affiche aucune), ou indiquent *Aucun dans les données* ; **Rechercher du texte dans une ligne...** accède à la première ligne qui contient le texte dans une valeur quelconque, sans tenir compte de la casse ; **Utiliser cette ligne comme données d’exemple** enregistre la ligne sous le nom `sample.json` dans le dossier du modèle, en une seule version, ce qui exige l'autorisation dont **Enregistrer** a besoin. La remarque sous le sélecteur, indiquant que la table d'une ligne est vide, ne s'affiche que pour la première ligne vide que signale le sélecteur. Report Single n'a qu'une seule ligne.
- L'aperçu, **Rendu de test** et **M'envoyer un test** lisent au plus 100 lignes de chaque table. Une exécution les lit toutes : un modèle lent sur une longue table peut donc réussir l'aperçu et pourtant s'arrêter à la limite de temps de l'exécution.

Si la table d'une source est introuvable, l'éditeur affiche un avertissement et laisse cette source en dehors des données.
