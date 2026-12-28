---
title: The Report Library
description: Référence de la bibliothèque Typst /plaid/v1 que les modèles de rapport importent — données et thème, mise en forme des nombres et des dates, éléments de page, keep-table, qr, barcode et graphiques.
sidebar:
  order: 7
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/workflow-steps/reports/typst-templates/library-reference.md
---

Chaque modèle commence par importer la bibliothèque, que PlaidCloud fournit avec le moteur de rendu. Elle n'est pas téléchargée, et elle ne peut être ni modifiée ni remplacée depuis le dépôt des rapports.

```typ
#import "/plaid/v1/lib.typ": *
```

Lorsqu'un paramètre ci-dessous a une valeur par défaut, celle-ci est indiquée. Une valeur de données qu'une fonction ne peut pas utiliser ne fait pas échouer le document : la fonction l'affiche telle quelle, ou dessine une boîte vide, et le moteur de rendu liste un avertissement. Un `ec` ou un `kind` inconnu interrompt le rendu. [Fonts, Limits and Warnings](/fr/reference/workflow-steps/reports/typst-templates/fonts-limits-and-warnings/#avertissements) liste les messages.

## Données, fichiers et thème

| Nom | Ce que c'est |
|---|---|
| `data` | Le dictionnaire que l'étape transmet. Voir [What a Template Receives](/fr/reference/workflow-steps/reports/typst-templates/what-a-template-receives/). |
| `files` | Les chemins du dépôt des rapports que le moteur de rendu a placés jusqu'ici, afin qu'un modèle puisse tester la présence d'un fichier au lieu d'échouer sur un fichier absent. |
| `theme` | Le [thème de l'espace de travail](/fr/reference/workflow-steps/reports/typst-templates/workspace-theme/) par-dessus ses valeurs par défaut. |
| `themed` | À utiliser sous la forme `#show: themed` : format de page, marges, en-tête, pied de page et polices issus du thème. |
| `img(path, missing: none, ..args)` | Un `image` qui se dégrade sans échouer. `path` part de la racine du dépôt. Lorsque le fichier est absent, il dessine `missing` et émet un avertissement ; `none` ou un chemin vide dessine `missing` sans avertissement. `args` est transmis à `image`. |

## Mise en forme

Une valeur qui n'est pas sans ambiguïté un nombre, ou une vraie date, est affichée telle quelle et le rendu émet l'avertissement *not a number or date, shown as given*. L'arithmétique est décimale : `2.675` arrondi à deux décimales donne donc `2.68` ; les moitiés sont arrondies en s'éloignant de zéro.

| Fonction | Résultat |
|---|---|
| `number(x, decimals: 0, group: ",", point: ".", negative: "minus", empty: "")` | `1,234.57` pour `1234.567` avec `decimals: 2`. `negative: "parens"` écrit `(1,234)`. Un `x` `none` ou vide donne `empty`. Lit les nombres et le texte numérique, y compris `1,234.50`, `(12.5)` et `1.5e3`. |
| `money(x, currency: "", decimals: 2, ..)` | `number` avec une devise : un symbole d'un seul caractère comme `$`, `£`, `€` ou `¥`, ou `US$` ou `R$`, se place devant (`-$12.00`) ; un code comme `EUR` se place derrière, après une espace insécable. Accepte les autres paramètres de `number`. |
| `percent(x, decimals: 1, ..)` | `0.256` sous la forme `25.6%`. |
| `date(x, format: "[day padding:none] [month repr:long] [year]", empty: "")` | `"2026-12-03"` sous la forme `3 December 2026`. `x` est un texte `YYYY-MM-DD`, éventuellement suivi d'une heure, et doit être une vraie date du calendrier. `format` est un [format de date Typst](https://typst.app/docs/reference/foundations/datetime/). |

## Éléments de page

| Fonction | Résultat |
|---|---|
| `page-x-of-y(prefix: "Page ", sep: " of ")` | *Page 2 of 3*, pour un pied de page. |
| `page-number()` | Le numéro de page. |
| `three-slot(lead: none, mid: none, trail: none)` | Une rangée de trois emplacements pour un en-tête ou un pied de page : gauche, centre et droite, où la gauche et la droite se partagent la largeur et le centre prend ce dont il a besoin. |

```typ
#set page(footer: three-slot(lead: [Acme Co], trail: page-x-of-y()))
```

## Des tables qui restent ensemble

`keep-table(columns: (), header: (), rows: (), footer: (), keep: 3, ..style)` dessine une table dont les `keep` dernières lignes du corps et dont les lignes de `footer` ne se séparent jamais à un saut de page : un total ne se retrouve donc jamais seul en haut d'une page. L'en-tête se répète sur chaque page.

- `rows` est un tableau de tableaux de lignes. `header` et `footer` sont des tableaux de cellules ; une cellule de pied peut être `table.cell(colspan: 2, ..)`.
- `keep: 0` ou `none` ne garde rien ensemble. Lorsque les lignes à garder sont plus hautes qu'une page moins l'en-tête, elles s'étendent sur plusieurs pages comme dans une table ordinaire.
- `style` accepte les arguments de [`table`](https://typst.app/docs/reference/model/table/) de Typst, comme `align`, `inset` et `stroke`.

```typ
#keep-table(
  columns: (1fr, auto),
  header: (strong[Item], strong[Amount]),
  rows: lines.map(l => (l.description, money(l.amount, currency: "$"))),
  footer: ([Total], [#money(total, currency: "$")]),
  align: (left, right),
)
```

## Fonctions d'aide pour le texte

Les modèles de départ les utilisent. `break-long-words`, `break-long-word`, `ellipsized` et `key-value-grid` mesurent le texte ; appelez-les donc là où Typst a un contexte, par exemple dans `layout(size => ..)`. Les autres fonctionnent partout.

| Fonction | Résultat |
|---|---|
| `break-long-words(s, room, look: text)` | `s` avec chaque mot plus large que `room` coupé à l'intérieur, afin qu'un identifiant ou une adresse e-mail longs ne puisse pas faire sortir une colonne de la page. `look` dessine un morceau tel qu'il est affiché, comme `strong`. Tout ce qui n'est pas du texte est renvoyé comme contenu. |
| `break-long-word(word, room, look: text)` | La même chose pour un seul mot. |
| `ellipsized(s, room, look: text)` | `s` réduit à une ligne de `room` avec des points de suspension, ou entier lorsqu'il tient. |
| `sentence-case(key)` | `unit_price` sous la forme *Unit price*, pour un libellé de colonne. |
| `table-rows(v)` | Les lignes d'une source de type table qui peuvent former une ligne de table ; un tableau vide pour tout le reste. |
| `is-numeric(v)`, `formatted(v)` | Indique si `v` est un nombre ; un nombre groupé, sans décimale pour un entier et avec deux pour un nombre à virgule (même `5.0`), tout autre élément tel quel. |
| `key-value-grid(fields, width, format: v => v)` | `fields`, un tableau de paires `(key, value)`, sous la forme d'une grille de libellés et de valeurs en gras sur `width`. |
| `bold(t)` | Texte en gras. |

## Codes QR

`qr(data, size: 20mm, ec: "M", quiet: true, fill: black)` dessine un code QR carré. `size` est la boîte entière, avec sa zone de silence de quatre modules lorsque `quiet` est activé. `ec` est la correction d'erreurs, `"L"`, `"M"`, `"Q"` ou `"H"`. Le texte est encodé en UTF-8 et un nombre sous la forme de ses chiffres. Un `ec` qui n'est pas l'une des quatre valeurs interrompt le rendu. Un code contient au plus 2 953 octets en **L**, 2 331 en **M**, 1 663 en **Q** et 1 273 en **H** ; au-delà, ou sans donnée, `qr` dessine une boîte vide et émet un avertissement.

## Codes-barres

`barcode(data, kind: "code128", width: 40mm, height: 12mm, hrt: true, hrt-size: 7pt, quiet: true, fill: black)` dessine un code-barres 1D ou 2D. `width` et `height` correspondent à la boîte entière, zone de silence et légende comprises. Pour un type 1D, les barres occupent toute la hauteur de la boîte et `hrt` ajoute le texte en dessous, dans une police à chasse fixe à `hrt-size` ; un type 2D conserve sa forme à l'intérieur de la boîte.

| `kind` | Accepte |
|---|---|
| `code128` | Jusqu'à 101 caractères ASCII imprimables, ou 40 octets lorsqu'il y en a d'autres. |
| `gs1-128` | `"(01)09501101530003(10)ABC123"` : chaque identifiant d'application entre parenthèses, avec la longueur qu'il autorise. |
| `code39` | Jusqu'à 86 caractères parmi `0-9`, `A-Z`, `a-z`, l'espace et `. $ / + % -`. |
| `ean13` | 12 ou 13 chiffres. Avec 12 chiffres, le chiffre de contrôle est ajouté ; un 13e chiffre erroné est refusé. |
| `upca` | 11 ou 12 chiffres, vérifiés de la même façon. |
| `itf14` | 13 ou 14 chiffres, vérifiés de la même façon. |
| `i25` | De 1 à 125 chiffres. |
| `datamatrix` | Jusqu'à 1 500 octets, un symbole carré. |
| `pdf417` | Jusqu'à 900 octets. |

`ean13` et `upca` acceptent aussi une espace ou `+` puis un complément de 2 ou 5 chiffres. Une valeur que le type ne peut pas encoder dessine une boîte vide et émet l'avertissement *barcode: ean13 cannot encode this value, an empty box was drawn* ; un `kind` inconnu arrête le rendu et nomme les types qui existent.

### Dimensionner pour une imprimante 300 dpi

À 300 dpi, un point mesure 0,085 mm, et une barre ne s'imprime proprement que si elle fait plusieurs points de large. Comme `width` inclut la zone de silence, une valeur plus longue rend chaque barre plus étroite dans la même boîte ; dimensionnez donc la boîte d'après la valeur. Un code-barres 1D dont la barre la plus étroite fait moins de 0,17 mm avertit *Make the barcode wider.* :

- **Code 128.** Une valeur de *n* caractères occupe environ 11 × *n* + 35 modules, plus 10 de chaque côté pour la zone de silence. Gardez chaque module à au moins 0,19 mm, soit environ deux points. *Largeur* ≥ 0,19 mm × (11 × *n* + 55) : 55 mm pour les 21 caractères de `PLAID-INV-2026-000123`, et 95 mm pour 40.
- **Plus court, c'est plus facile.** EAN-13, UPC-A et ITF-14 sont assez courts pour s'imprimer proprement entre 38 et 60 mm. Lorsque la boîte ne peut pas être plus large, raccourcissez la valeur ou utilisez `datamatrix`.
- **Codes QR.** Prévoyez environ 30 mm pour une valeur de 300 caractères. Gardez `quiet: true` ; un Data Matrix ne se lit pas sans sa zone de silence.
- **Imprimez-le tel quel.** Noir sur blanc, à l'échelle de 100 %.

## Graphiques

Les graphiques sont dessinés par la bibliothèque, dans la police du modèle à `size` (8 pt) et avec la même forme de données pour chacun. `width` est une longueur ou une part de l'espace, `100%` par défaut. Un graphique n'est jamais plus haut que l'espace où il se trouve, et un graphique plus large est coupé par la page, avec un avertissement qui donne les largeurs. Un libellé trop long pour son emplacement se termine par des points de suspension, une légende prend autant de lignes que ses noms l'exigent, et des données vides dessinent l'`empty-label`, *No data*. Une valeur qui n'est pas un nombre est écartée d'un graphique en courbes ou en nuage de points, avec un avertissement ; une valeur manquante (`none`) est écartée sans avertissement. Dans un histogramme ou un graphique en secteurs, l'une comme l'autre est dessinée comme 0, avec un avertissement.

| Fonction | Données | Remarques |
|---|---|---|
| `bar-chart(categories: (), series: (), ..)` | `series` est `((name: "Sales", values: (..)), ..)`, une valeur pour chaque catégorie. | `stacked: false`, `horizontal: false`, `height: 170pt`, `colors` (les couleurs du thème, voir `palette`), `value-labels: auto`, `format: fmt-compact` pour l'axe, `label-format: fmt-compact` pour les libellés de valeur, `prefix: ""`, `legend: auto`, `empty-label: "No data"`. Dans un graphique vertical, `overlay: (name: "Margin", values: (..))` ajoute une courbe sur un second axe à droite, dont `line-format` écrit les graduations sous forme de pourcentages. |
| `line-chart(x: (), series: (), ..)` | `x` est constitué de nombres ou de texte `YYYY-MM-DD` ; `series` comme pour `bar-chart`. | `height: 170pt`, `colors`, `format`, `prefix`, `legend: auto`, `markers: auto`. |
| `pie-chart(labels: (), values: (), ..)` | Une valeur pour chaque libellé. | `donut: false`, `height: 150pt`, `colors`, `format: fmt-full`. Une valeur négative est dessinée comme 0. |
| `scatter-chart(series: (), ..)` | `series` est `((name: "A", points: ((x, y), ..)), ..)`. | `height: 170pt`, `colors`, `format`, `legend: auto`. |
| `sparkline(values, ..)` | Un tableau de nombres, assez petit pour une cellule de table ou une ligne de texte. | `width: 60pt`, `height: 12pt`, `color`, `dot: true`, `bars: false`. |
| `fmt-compact(x, digits: 1)`, `fmt-full(x)` | Un nombre. | `48.2M`, `-2.5M`, `12.3K`, `1,200` et `48,200,000` : les formats que les graphiques utilisent. `fmt-compact` écrit K à partir de 10 000, M à partir d'un million et B à partir d'un milliard, et un nombre plus petit en entier. |
| `palette` | Un tableau de huit couleurs fixes. | Les `colors` par défaut d'un graphique sont les couleurs primaire et d'accent du thème, puis les six dernières de `palette` : la valeur par défaut suit donc le [thème de l'espace de travail](/fr/reference/workflow-steps/reports/typst-templates/workspace-theme/) ; `sparkline` se dessine avec la couleur primaire du thème. Un `colors` (`color` pour `sparkline`) que vous transmettez est utilisé tel quel : transmettez `palette`, ou votre propre tableau. |

```typ
#bar-chart(
  categories: sales.map(r => r.quarter),
  series: ((name: "Sales", values: sales.map(r => r.amount)),),
  prefix: "$",
  height: 180pt,
)
```
