---
title: The Workspace Theme
description: Définissez le logo, le nom de l'entreprise, les couleurs, les polices, le format de papier, les marges et le pied de page que partagent tous les modèles de rapport Typst thématisés de votre espace de travail, et la façon dont un modèle les lit.
sidebar:
  order: 6
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/workflow-steps/reports/typst-templates/workspace-theme.md
---

Le thème de l'espace de travail est un seul fichier, `_theme/theme.json`, dans le dépôt des rapports. Tout modèle qui commence par `#show: themed` en tire son en-tête, son pied de page, ses polices, son papier et ses marges : une modification atteint donc chacun de ces rapports à son prochain rendu. Chaque modèle de départ procède ainsi, sauf **Libellé** et **À partir des données de cette étape**, qui définissent leur propre page.

Ouvrez-le depuis l'éditeur de modèles avec **Thème de l'espace de travail**. La fenêtre **Thème de rapport de l'espace de travail** affiche les champs à gauche et une **Page d'exemple** à droite. *Used by 4 templates. They pick up changes on their next render.* compte les dossiers de modèle qui contiennent un `main.typ`, `themed` ou non. Sous **Afficher avec**, choisissez **Exemple intégré** ou l'un des dossiers, sous la forme *statement (with no data)*, pour voir le thème sur l'un de vos modèles.

## Les champs

| Groupe | Champ | Clé `theme.json` | Valeur par défaut |
|---|---|---|---|
| **Marque** | **Logo** | `logo` | Aucune. Le nom de fichier d'une image du dossier `_theme`. |
| **Marque** | **Nom de l'entreprise** | `company` | Vide. Affiché à droite de l'en-tête. |
| **Couleurs** | **Principale** | `primary` | `#1f4e79`. Les titres et le nom de l'entreprise. |
| **Couleurs** | **Accent** | `accent` | `#c55a11`. Pour les filets et les mises en valeur qu'un modèle dessine. |
| **Couleurs** | **Couleurs du graphique** | Aucun | Pas un champ : une rangée de huit échantillons, un aperçu des couleurs qu'utilisent les graphiques de la bibliothèque, une pour chaque série. Les séries 1 et 2 suivent **Principale** et **Accent** quand vous les modifiez ; les séries 3 à 8 sont fixes. |
| **Couleurs** | **Texte** | `text` | `#222222`. Le corps du texte. |
| **Police et page** | **Titres** | `heading_font` | DejaVu Sans |
| **Police et page** | **Corps** | `body_font` | DejaVu Sans |
| **Police et page** | **Papier** | `paper` | `a4`. L'éditeur propose `a4`, `us-letter`, `us-legal`, `a3` et `a5`. |
| **Police et page** | **Marges** | `margins` | `20mm` |
| **Pied de page** | **Texte du pied de page** | `footer_text` | Vide. Affiché à gauche du pied de page. |
| **Pied de page** | **Numéros de page** | `page_numbers` | Activé : *Page 2 of 3* à droite du pied de page. |

- Un graphique d'un modèle dessine sa première série avec **Principale** et sa deuxième avec **Accent**, puis six couleurs fixes : une modification du thème recolore donc aussi les graphiques. Un graphique qui transmet ses propres `colors` les conserve ; voir [Graphiques](/fr/reference/workflow-steps/reports/typst-templates/library-reference/#graphiques).
- **Téléverser un logo** ajoute l'image à `_theme` sous forme de version immédiate et renseigne **Logo** avec son nom. *Save the theme to use it.*
- **Modifier theme.json directement** bascule vers le texte du fichier, pour les clés qui n'ont pas de champ, et inversement. `page_label` et `page_of` n'en ont pas : ce sont les mots `Page` et `of` de *Page 2 of 3*, pour un espace de travail qui les écrit dans une autre langue. Le fichier s'ouvre en texte lorsqu'il n'est pas du JSON valide, n'est pas un objet ou contient une valeur qu'un champ ne peut pas afficher.
- **Ignorer** abandonne vos modifications. **Enregistrer le thème** valide `theme.json` en une seule version.
- Les couleurs s'écrivent `#rgb` ou `#rrggbb`. **Papier** est un nom de format de papier que Typst connaît. **Marges** est une seule longueur, comme `20mm` ou `0.75in`. Une clé d'un autre type que celui de sa valeur par défaut, comme un nombre pour `company`, est refusée à l'enregistrement : *theme.json: "paper" must be a paper size Typst knows, such as a4 or us-letter.* Les clés que la bibliothèque ne connaît pas sont conservées et ignorées.
- Le texte chinois, japonais et coréen se replie sur Noto Sans CJK quelles que soient les polices, et la liste des polices figure dans [Fonts, Limits and Warnings](/fr/reference/workflow-steps/reports/typst-templates/fonts-limits-and-warnings/#polices).
- L'enregistrement du thème exige la même autorisation que l'enregistrement d'un modèle, comme le décrit [Template Files in Git](/fr/reference/workflow-steps/reports/typst-templates/files-in-git/#qui-peut-lire-et-enregistrer).

Lorsqu'aucun thème n'est enregistré, les valeurs par défaut s'appliquent. Un thème poussé vers le dépôt avec une valeur incorrecte ne fait pas échouer le rapport : le rendu écarte cette valeur et émet un avertissement, comme *_theme/theme.json: "paper" must be a paper size Typst knows, such as a4 or us-letter, so the default is used*. Un fichier qui n'est pas un objet JSON émet l'avertissement *_theme/theme.json is not a JSON object, so the default theme is used*.

## Comment un modèle utilise le thème

`#show: themed` met en page chaque page à partir du thème :

- L'en-tête contient le logo à gauche, d'une hauteur de 10 mm, et le nom de l'entreprise à droite dans la couleur principale.
- Le pied de page contient le texte du pied de page à gauche et, lorsque **Numéros de page** est activé, le numéro de page à droite, en 8 pt.
- Le corps du texte utilise la police du corps, et les titres la police des titres dans la couleur principale, avec dans les deux cas le repli sur Noto Sans CJK. Le corps du texte est en 10 pt dans la couleur du texte.
- Un nom d'entreprise ou un texte de pied de page plus large que son emplacement est coupé à l'intérieur de celui-ci. Une marge s'agrandit pour contenir l'en-tête ou le pied de page ; lorsque l'un d'eux occuperait plus du tiers de la hauteur de la page, il est réduit à une ligne, avec des points de suspension. Un paramètre **Marges** est limité au tiers du plus petit côté de la page.

`theme` est aussi disponible pour un modèle, sous forme de dictionnaire contenant les valeurs enregistrées par-dessus les valeurs par défaut ; un modèle peut ainsi dessiner avec les mêmes couleurs :

```typ
#import "/plaid/v1/lib.typ": *
#show: themed

#text(size: 22pt, weight: "bold", fill: rgb(theme.primary))[Statement]
#line(length: 100%, stroke: 1.5pt + rgb(theme.accent))
```

Un modèle qui n'appelle pas `themed` configure ses propres pages et lit tout de même `theme`. Pour remplacer une partie, placez votre propre `#set page(...)` après `#show: themed`, comme le fait le modèle de départ **Rapport tabulaire** avec `#set page(flipped: true)`.
