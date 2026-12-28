---
title: Fonts, Limits and Warnings
description: Les polices qu'un modèle de rapport Typst peut utiliser, dont le repli pour le chinois, le japonais et le coréen, les limites de temps et de mémoire d'un aperçu et d'une exécution, et la signification de chaque avertissement.
sidebar:
  order: 8
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/workflow-steps/reports/typst-templates/fonts-limits-and-warnings.md
---

## Polices

Le moteur de rendu dispose de ces familles de polices, dans l'aperçu de l'éditeur et dans l'exécution d'une étape :

| Famille | Remarques |
|---|---|
| Liberation Sans, Liberation Serif, Liberation Mono | Les mêmes métriques qu'Arial, Times New Roman et Courier New. |
| DejaVu Sans, DejaVu Serif, DejaVu Sans Mono | La valeur par défaut du thème est DejaVu Sans. |
| Noto Sans CJK SC, JP, KR et TC | Chinois (simplifié et traditionnel), japonais et coréen. |
| Amiri | Arabe. |
| Libertinus Serif, New Computer Modern | Les polices de texte et de mathématiques par défaut de Typst. |

L'ensemble complet des polices de base de Microsoft, dont Arial, Times New Roman et Courier New, est installé uniquement pour l'exécution d'une étape. Dans l'aperçu, elles se replient sur une autre police, si bien qu'une page peut y passer à la ligne différemment ; utilisez la famille Liberation pour obtenir la même mise en page dans les deux cas.

Une famille dont le moteur de rendu ne dispose pas se replie sur une autre police, et l'éditeur le signale : *The font "…" is not installed on the server, so a fallback font is used.* avec la liste ci-dessus.

### Chinois, japonais et coréen

`themed` définit les polices du corps et des titres à partir du thème, chacune suivie de Noto Sans CJK SC : un caractère que la police du thème n'a pas est donc dessiné à partir de celle-ci. Un modèle qui n'utilise pas `themed` indique son propre repli :

```typ
#set text(font: ("Liberation Sans", "Noto Sans CJK SC"))
```

Typst se replie caractère par caractère. Utilisez `"Noto Sans CJK JP"`, `"KR"` ou `"TC"` à la place de `"SC"` pour un texte qui doit avoir les formes japonaises, coréennes ou chinoises traditionnelles des caractères communs. L'étape [Export to PDF](/fr/reference/workflow-steps/export/export-to-pdf/) et les étapes de rapport composé définissent le même repli.

## Limites

| | Un aperçu, **Rendu de test** ou **M'envoyer un test** | Une exécution de l'étape |
|---|---|---|
| Temps | 20 secondes pour le rendu ; la requête abandonne au bout de 45 | 10 minutes pour chaque rapport |
| Mémoire | Environ 1 Gio | La limite de mémoire du pod de rapports moins 1 Gio, jamais moins de 1 Gio, et environ 6 Gio par défaut |
| Lignes lues | Les 100 premières de chaque table | Toutes les lignes |
| Pages | L'aperçu dessine les 5 premières ; le PDF de test les contient toutes | Toutes |

- Un rendu qui dépasse sa limite s'arrête avec *render stopped: time limit* ou *render stopped: memory limit*. Un moteur de rendu occupé indique *render stopped: the renderer was busy for too long, try again*, et un moteur de rendu en échec indique *render stopped: the renderer failed, try again*. Un aperçu qui prend les 45 secondes indique *The render did not finish in 45 seconds. Look for a loop over a very large table.*
- Une ligne d'étape qui s'arrête ainsi fait échouer cette seule ligne et est nommée dans l'erreur de l'étape, comme le décrit [When a Row Fails](/fr/reference/workflow-steps/reports/reports-batch/#quand-une-ligne-échoue).
- Une boucle sur une très grande table est ce que le moteur de rendu désigne lorsqu'un rendu est lent. Faites les totaux et le filtrage dans la requête de la source plutôt que dans le modèle.
- Un enregistrement contient au plus 200 fichiers et 5 Mo. **Afficher les modifications** n'affiche aucune comparaison de texte pour un fichier de plus de 200 000 caractères, ni pour les fichiers qui suivent lorsque les comparaisons atteignent ce nombre de caractères au total.
- **Export to PDF** met une grande table en page en parties qui tiennent chacune dans la mémoire du moteur de rendu, puis les réunit. Chaque partie répète l'en-tête et commence sur une nouvelle page ; seule la page située à la jonction de deux parties peut donc être plus courte.

## Avertissements

Un avertissement n'arrête jamais le rapport. L'éditeur liste chacun sous **Problèmes et avertissements** comme **Avertissement**, et une étape se termine avec eux. Les contrôles des images et des polices ne s'exécutent que dans l'éditeur, dans l'aperçu, **Rendu de test** et **M'envoyer un test** : corrigez-les donc avant l'exécution de l'étape ; les autres avertissements du tableau proviennent de chaque rendu. Une **Erreur** l'arrête : un modèle qui ne compile pas, comme un champ mal orthographié lu sans valeur par défaut, affiche son fichier, sa ligne et sa colonne, et fait échouer sa ligne dans une exécution.

| Avertissement | Signification |
|---|---|
| *missing file: statement/logo.png* | Le modèle a lu un fichier qui n'est pas dans le dépôt des rapports. Un substitut vide a été utilisé : le rapport a donc tout de même été généré. Ajoutez le fichier, ou dessinez-le avec `img(.., missing: ..)`. |
| *missing file (named in the template, this render may not read it): …* | Le modèle nomme un chemin d'image dans du texte, et le fichier est absent. Le rendu n'a peut-être pas pu le lire. |
| *file not usable: … (…)* | Un nom qui ne peut pas être un fichier : trop long, ou un dossier. |
| *not a number or date, shown as given: abc* | `number`, `money`, `percent` ou `date` a reçu une valeur qu'elle ne peut pas lire et l'a imprimée telle quelle. |
| *barcode: ean13 cannot encode this value, an empty box was drawn* | Une valeur de `barcode` ou de `qr` que ce type refuse, ou une valeur sans donnée. Voir [le tableau des codes-barres de la bibliothèque](/fr/reference/workflow-steps/reports/typst-templates/library-reference/#codes-barres). |
| *a chart drew an empty or non-numeric value as 0* | Un histogramme ou un graphique en secteurs a reçu une valeur qui n'est pas un nombre. |
| *a pie chart drew a negative value as 0* | Un secteur ne peut pas être négatif. |
| *The chart is cut off by the page: it is 214 mm wide and the page has 110 mm. Reduce its width.* | La `width` d'un graphique dépasse la place dont il dispose : la page le coupe donc. Utilisez une part comme `100%`, ou une longueur plus courte. |
| *The barcode's narrowest bar is 0.11 mm, under the 0.17 mm a 300 dpi printer can print. Make the barcode wider.* | Un code-barres 1D dont la `width` a une longueur fixe, trop étroit pour que sa valeur s'imprime proprement. Voir [Dimensionner pour une imprimante 300 dpi](/fr/reference/workflow-steps/reports/typst-templates/library-reference/#dimensionner-pour-une-imprimante-300-dpi). |
| *logo.png is stretched: 300 x 150 pixels at 100 x 50 mm is 76 dpi, under the 150 a printer needs. Use a larger image or make it smaller.* | Une image que le modèle dessine avec une `width` ou une `height` qui la laisse sous 150 pixels par pouce. Seul un appel `img(..)` ou `image(..)` de taille fixe en millimètres, centimètres, points ou pouces est contrôlé. |
| *No installed font has the Thai text (for example "ก"). It will print as blanks. Ask an administrator to install a font for it.* | Du texte du modèle ou de ses données dans une écriture qu'aucune des polices du moteur de rendu ne dessine. Seuls les lettres et les signes au-dessus de U+024F sont contrôlés : le texte latin ordinaire, les symboles et les émojis ne le sont donc pas, et le contrôle est ignoré tant que l'analyse des polices en arrière-plan du moteur de rendu n'est pas terminée. Voir [Polices](#polices). |
| *_theme/theme.json: "paper" must be a paper size Typst knows, …, so the default is used* | Une valeur de thème que la bibliothèque ne peut pas utiliser. Voir [The Workspace Theme](/fr/reference/workflow-steps/reports/typst-templates/workspace-theme/). |
| *unknown font family: …* | L'avertissement propre à Typst pour une police dont le moteur de rendu ne dispose pas. Voir [Polices](#polices). |
| *no PDF written: template not found: statement/main.typ* | Le chemin de modèle de l'étape nomme un fichier qui n'est pas dans le dépôt. Rien n'a été écrit, et l'étape se termine avec un avertissement. |
| *This step has no template picked yet, so nothing was rendered.* | **Modèle de rapport** est vide. |
| *The template … is not a Typst template (.typ), so no report was rendered.* | Le chemin ne se termine pas par `.typ`. |
| *The template path '…' could not be resolved with this run's variables, so no report was rendered.* | Un `{name}` du chemin n'a aucune valeur dans cette exécution. |
| *The workspace's repository … doesn't exist yet; it is created on the workspace's next platform update.* ou *This workspace has no PlaidCloud Git.* | Il n'y a aucun dépôt de rapports à lire. |
| *The batch table … has no rows; no reports were generated.* | Reports Batch uniquement : sa source de lot est vide. |
