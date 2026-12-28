---
title: The Workspace Theme
description: Defina el logotipo, el nombre de la empresa, los colores, las fuentes, el tamaño de papel, los márgenes y el pie de página que comparten todas las plantillas de informe Typst con tema de su espacio de trabajo, y cómo los lee una plantilla.
sidebar:
  order: 6
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/workflow-steps/reports/typst-templates/workspace-theme.md
---

El tema del espacio de trabajo es un único archivo, `_theme/theme.json`, del repositorio de informes. Toda plantilla que comienza con `#show: themed` toma de él su encabezado, su pie de página, sus fuentes, su papel y sus márgenes, de modo que un cambio llega a todos esos informes en su siguiente generación. Todos los modelos iniciales lo hacen, excepto **Etiqueta** y **A partir de los datos de este paso**, que definen su propia página.

Ábralo desde el editor de plantillas con **Tema del espacio de trabajo**. La ventana **Tema de informes del espacio de trabajo** muestra los campos a la izquierda y una **Página de ejemplo** a la derecha. *Used by 4 templates. They pick up changes on their next render.* cuenta las carpetas de plantilla que contienen un `main.typ`, con `themed` o sin él. En **Mostrar con**, elija **Ejemplo integrado** o una de las carpetas, como *statement (with no data)*, para ver el tema en una plantilla suya.

## Los campos

| Grupo | Campo | Clave de `theme.json` | Valor predeterminado |
|---|---|---|---|
| **Marca** | **Logotipo** | `logo` | Ninguno. El nombre de archivo de una imagen de la carpeta `_theme`. |
| **Marca** | **Nombre de la empresa** | `company` | Vacío. Se muestra a la derecha del encabezado. |
| **Colores** | **Principal** | `primary` | `#1f4e79`. Encabezados y nombre de la empresa. |
| **Colores** | **Acento** | `accent` | `#c55a11`. Para las líneas y los resaltados que dibuja una plantilla. |
| **Colores** | **Colores del gráfico** | Ninguna | No es un campo: una fila de ocho muestras, una vista previa de los colores que usan los gráficos de la biblioteca, uno para cada serie. Las series 1 y 2 siguen a **Principal** y **Acento** a medida que los cambia; las series 3 a 8 son fijas. |
| **Colores** | **Texto** | `text` | `#222222`. Texto del cuerpo. |
| **Tipografía y página** | **Encabezados** | `heading_font` | DejaVu Sans |
| **Tipografía y página** | **Cuerpo** | `body_font` | DejaVu Sans |
| **Tipografía y página** | **Papel** | `paper` | `a4`. El editor ofrece `a4`, `us-letter`, `us-legal`, `a3` y `a5`. |
| **Tipografía y página** | **Márgenes** | `margins` | `20mm` |
| **Pie de página** | **Texto del pie de página** | `footer_text` | Vacío. Se muestra a la izquierda del pie de página. |
| **Pie de página** | **Números de página** | `page_numbers` | Activado: *Page 2 of 3* a la derecha del pie de página. |

- Un gráfico de una plantilla dibuja su primera serie en **Principal** y la segunda en **Acento**, y después seis colores fijos, de modo que un cambio en el tema también vuelve a colorear los gráficos. Un gráfico que pasa sus propios `colors` los conserva; consulte [Gráficos](/es/reference/workflow-steps/reports/typst-templates/library-reference/#gráficos).
- **Cargar logotipo** agrega la imagen a `_theme` como una versión de inmediato y rellena **Logotipo** con su nombre. *Save the theme to use it.*
- **Editar theme.json directamente** cambia al texto del archivo, para las claves que no tienen campo, y vuelve. `page_label` y `page_of` no lo tienen: son las palabras `Page` y `of` de *Page 2 of 3*, para un espacio de trabajo que las escribe en otro idioma. El archivo se abre como texto cuando no es JSON válido, no es un objeto o tiene un valor que un campo no puede mostrar.
- **Descartar** elimina sus ediciones. **Guardar tema** confirma `theme.json` como una versión.
- Los colores se escriben `#rgb` o `#rrggbb`. **Papel** es el nombre de un tamaño de papel que Typst conoce. **Márgenes** es una sola longitud, como `20mm` o `0.75in`. Una clave de un tipo distinto del de su valor predeterminado, como un número para `company`, se rechaza al guardar: *theme.json: "paper" must be a paper size Typst knows, such as a4 or us-letter.* Las claves que la biblioteca no conoce se conservan y se ignoran.
- El texto en chino, japonés y coreano recurre a Noto Sans CJK sean cuales sean las fuentes, y la lista de fuentes está en [Fonts, Limits and Warnings](/es/reference/workflow-steps/reports/typst-templates/fonts-limits-and-warnings/#fuentes).
- Guardar el tema requiere el mismo permiso que guardar una plantilla, como describe [Template Files in Git](/es/reference/workflow-steps/reports/typst-templates/files-in-git/#quién-puede-leer-y-guardar).

Cuando no hay un tema guardado, se aplican los valores predeterminados. Un tema enviado al repositorio con un valor incorrecto no hace fallar el informe: la generación omite ese valor y emite una advertencia, como *_theme/theme.json: "paper" must be a paper size Typst knows, such as a4 or us-letter, so the default is used*. Un archivo que no es un objeto JSON emite la advertencia *_theme/theme.json is not a JSON object, so the default theme is used*.

## Cómo usa el tema una plantilla

`#show: themed` compone cada página a partir del tema:

- El encabezado contiene el logotipo a la izquierda, con 10 mm de alto, y el nombre de la empresa a la derecha en el color principal.
- El pie de página contiene el texto del pie de página a la izquierda y, cuando **Números de página** está activado, el número de página a la derecha, en 8 pt.
- El texto del cuerpo usa la fuente del cuerpo, y los encabezados la fuente de los encabezados en el color principal, ambas con la fuente de reserva Noto Sans CJK. El texto del cuerpo es de 10 pt en el color del texto.
- Un nombre de empresa o un texto de pie de página más ancho que su espacio se divide dentro de él. Un margen crece para dar cabida al encabezado o al pie de página; cuando uno ocuparía más de un tercio de la altura de la página, se recorta a una línea, con puntos suspensivos. Un valor de **Márgenes** se limita a un tercio del lado más corto de la página.

`theme` también está disponible para una plantilla, como un diccionario con los valores guardados sobre los predeterminados, de modo que una plantilla puede dibujar con los mismos colores:

```typ
#import "/plaid/v1/lib.typ": *
#show: themed

#text(size: 22pt, weight: "bold", fill: rgb(theme.primary))[Statement]
#line(length: 100%, stroke: 1.5pt + rgb(theme.accent))
```

Una plantilla que no llama a `themed` configura sus propias páginas y aun así lee `theme`. Para reemplazar una parte, ponga su propio `#set page(...)` después de `#show: themed`, como hace el modelo inicial **Informe tabular** con `#set page(flipped: true)`.
