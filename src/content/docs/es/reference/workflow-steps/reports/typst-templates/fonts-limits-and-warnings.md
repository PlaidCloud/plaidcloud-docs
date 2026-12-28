---
title: Fonts, Limits and Warnings
description: Las fuentes que puede usar una plantilla de informe Typst, incluida la de reserva para chino, japonés y coreano, los límites de tiempo y de memoria de una vista previa y de una ejecución, y qué significa cada advertencia.
sidebar:
  order: 8
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/workflow-steps/reports/typst-templates/fonts-limits-and-warnings.md
---

## Fuentes

El generador tiene estas familias de fuentes, tanto en la vista previa del editor como en una ejecución de un paso:

| Familia | Notas |
|---|---|
| Liberation Sans, Liberation Serif, Liberation Mono | Las mismas métricas que Arial, Times New Roman y Courier New. |
| DejaVu Sans, DejaVu Serif, DejaVu Sans Mono | La predeterminada del tema es DejaVu Sans. |
| Noto Sans CJK SC, JP, KR y TC | Chino (simplificado y tradicional), japonés y coreano. |
| Amiri | Árabe. |
| Libertinus Serif, New Computer Modern | Las fuentes predeterminadas de Typst para texto y matemáticas. |

El conjunto completo de fuentes básicas de Microsoft, incluidas Arial, Times New Roman y Courier New, está instalado solo para la ejecución de un paso. En la vista previa se sustituyen por otra fuente, por lo que una página puede ajustarse de otra manera allí; use la familia Liberation para obtener el mismo diseño en ambos casos.

Una familia que el generador no tiene se sustituye por otra fuente, y el editor lo indica: *The font "…" is not installed on the server, so a fallback font is used.* con la lista anterior.

### Chino, japonés y coreano

`themed` define las fuentes del cuerpo y de los encabezados a partir del tema, cada una seguida de Noto Sans CJK SC, de modo que un carácter que no tiene la fuente del tema se dibuja con esta. Una plantilla que no usa `themed` enumera su propia fuente de reserva:

```typ
#set text(font: ("Liberation Sans", "Noto Sans CJK SC"))
```

Typst recurre a la fuente de reserva carácter por carácter. Use `"Noto Sans CJK JP"`, `"KR"` o `"TC"` en lugar de `"SC"` para el texto que deba tener las formas japonesas, coreanas o del chino tradicional de los caracteres compartidos. El paso [Export to PDF](/es/reference/workflow-steps/export/export-to-pdf/) y los pasos de informe compuesto definen la misma fuente de reserva.

## Límites

| | Una vista previa, **Representación de prueba** o **Enviarme una prueba** | Una ejecución del paso |
|---|---|---|
| Tiempo | 20 segundos para generar; la solicitud se abandona a los 45 | 10 minutos por cada informe |
| Memoria | Aproximadamente 1 GiB | El límite de memoria del pod de informes menos 1 GiB, nunca por debajo de 1 GiB, y aproximadamente 6 GiB de forma predeterminada |
| Filas leídas | Las primeras 100 de cada tabla | Todas las filas |
| Páginas | La vista previa dibuja las primeras 5; el PDF de prueba las tiene todas | Todas |

- Una generación que supera su límite se detiene con *render stopped: time limit* o *render stopped: memory limit*. Un generador ocupado dice *render stopped: the renderer was busy for too long, try again*, y uno que falló dice *render stopped: the renderer failed, try again*. Una vista previa que tarda los 45 segundos completos dice *The render did not finish in 45 seconds. Look for a loop over a very large table.*
- La fila de un paso que se detiene de esta manera falla por sí sola y se nombra en el error del paso, como describe [Cuando falla una fila](/es/reference/workflow-steps/reports/reports-batch/#cuando-falla-una-fila).
- Un bucle sobre una tabla muy grande es a lo que apunta el generador cuando una generación es lenta. Haga los totales y el filtrado en la consulta del origen en lugar de en la plantilla.
- Un guardado contiene como máximo 200 archivos y 5 MB. **Mostrar cambios** no muestra comparación de texto para un archivo de más de 200 000 caracteres, ni para los archivos posteriores a que las comparaciones alcancen esa cantidad de caracteres en conjunto.
- **Export to PDF** distribuye una tabla grande en partes que caben cada una en la memoria del generador, y las une. Cada parte repite el encabezado y comienza en una página nueva, de modo que solo la página en el límite de una parte puede quedar corta.

## Advertencias

Una advertencia nunca detiene el informe. El editor enumera cada una en **Problemas y advertencias** como una **Advertencia**, y un paso finaliza con ellas. Las comprobaciones de imágenes y fuentes se ejecutan solo en el editor, en la vista previa, en **Representación de prueba** y en **Enviarme una prueba**, así que corríjalas antes de que se ejecute el paso; las demás advertencias de la tabla provienen de cada generación. Un **Error** sí lo detiene: una plantilla que no se compila, como un campo mal escrito que se lee sin valor predeterminado, muestra su archivo, línea y columna, y hace fallar su fila en una ejecución.

| Advertencia | Qué significa |
|---|---|
| *missing file: statement/logo.png* | La plantilla leyó un archivo que no está en el repositorio de informes. Se usó un marcador vacío, de modo que el informe se generó igualmente. Agregue el archivo, o dibújelo con `img(.., missing: ..)`. |
| *missing file (named in the template, this render may not read it): …* | La plantilla nombra una ruta de imagen en el texto, y el archivo no está. Es posible que la generación no lo haya leído. |
| *file not usable: … (…)* | Un nombre que no puede ser un archivo: demasiado largo, o una carpeta. |
| *not a number or date, shown as given: abc* | `number`, `money`, `percent` o `date` recibió un valor que no puede leer y lo imprimió sin cambios. |
| *barcode: ean13 cannot encode this value, an empty box was drawn* | Un valor de `barcode` o `qr` que el tipo rechaza, o uno sin datos. Consulte [la tabla de códigos de barras de la biblioteca](/es/reference/workflow-steps/reports/typst-templates/library-reference/#códigos-de-barras). |
| *a chart drew an empty or non-numeric value as 0* | Un gráfico de barras o circular recibió un valor que no es un número. |
| *a pie chart drew a negative value as 0* | Un sector de un gráfico circular no puede ser negativo. |
| *The chart is cut off by the page: it is 214 mm wide and the page has 110 mm. Reduce its width.* | El `width` de un gráfico es mayor que el espacio en el que está, por lo que la página lo recorta. Use una proporción como `100%`, o una longitud menor. |
| *The barcode's narrowest bar is 0.11 mm, under the 0.17 mm a 300 dpi printer can print. Make the barcode wider.* | Un código de barras 1D con un `width` de longitud fija demasiado estrecho para que su valor se imprima con nitidez. Consulte [Dimensionamiento para una impresora de 300 ppp](/es/reference/workflow-steps/reports/typst-templates/library-reference/#dimensionamiento-para-una-impresora-de-300-ppp). |
| *logo.png is stretched: 300 x 150 pixels at 100 x 50 mm is 76 dpi, under the 150 a printer needs. Use a larger image or make it smaller.* | Una imagen que la plantilla dibuja con un `width` o `height` que la deja por debajo de 150 píxeles por pulgada. Solo se comprueba una llamada `img(..)` o `image(..)` con un tamaño fijo en milímetros, centímetros, puntos o pulgadas. |
| *No installed font has the Thai text (for example "ก"). It will print as blanks. Ask an administrator to install a font for it.* | Texto de la plantilla o de sus datos en una escritura que ninguna de las fuentes del generador dibuja. Solo se comprueban las letras y marcas por encima de U+024F, por lo que el texto latino ordinario, los símbolos y los emoji no se comprueban, y la comprobación se omite hasta que termina el análisis de fuentes en segundo plano del generador. Consulte [Fuentes](#fuentes). |
| *_theme/theme.json: "paper" must be a paper size Typst knows, …, so the default is used* | Un valor del tema que la biblioteca no puede usar. Consulte [The Workspace Theme](/es/reference/workflow-steps/reports/typst-templates/workspace-theme/). |
| *unknown font family: …* | La advertencia propia de Typst para una fuente que el generador no tiene. Consulte [Fuentes](#fuentes). |
| *no PDF written: template not found: statement/main.typ* | La ruta de la plantilla del paso nombra un archivo que no está en el repositorio. No se escribió nada, y el paso finaliza con una advertencia. |
| *This step has no template picked yet, so nothing was rendered.* | **Plantilla de informe** está vacía. |
| *The template … is not a Typst template (.typ), so no report was rendered.* | La ruta no termina en `.typ`. |
| *The template path '…' could not be resolved with this run's variables, so no report was rendered.* | Un `{name}` en la ruta no tiene valor en esta ejecución. |
| *The workspace's repository … doesn't exist yet; it is created on the workspace's next platform update.* o *This workspace has no PlaidCloud Git.* | No hay un repositorio de informes que leer. |
| *The batch table … has no rows; no reports were generated.* | Solo en Reports Batch: su origen del lote está vacío. |
