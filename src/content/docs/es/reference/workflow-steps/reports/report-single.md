---
title: Report Single
description: Genere un único informe PDF desde un paso de flujo de trabajo de PlaidCloud mediante plantillas, orígenes de datos y opciones de diseño configurables.
sidebar:
  order: 1
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/workflow-steps/reports/report-single.md
---

## Descripción



Genera un informe PDF a partir de una plantilla Typst, rellenada con datos de una o más tablas de PlaidCloud. Úselo para informes formales y con formato: facturas, estados financieros, presentaciones regulatorias, resúmenes con la imagen de marca.

La plantilla es una carpeta del repositorio Git de informes del espacio de trabajo. Define el diseño (tamaño de página, fuentes, texto fijo, ubicación de las tablas); las tablas de entrada aportan los datos variables. Compárelo con [Reports Batch](/es/reference/workflow-steps/reports/reports-batch/) cuando una plantilla deba producir muchos informes (por ejemplo, uno por cliente).

Elija una plantilla en **Plantilla de informe** en la pestaña **Salida**, o seleccione **Nueva plantilla…** para comenzar desde un modelo inicial. **Editar plantilla** abre el editor, con una vista previa, una representación de prueba y un historial de versiones. Consulte la [Guía del desarrollador de informes](/es/reference/workflow-steps/reports/typst-templates/) para escribir plantillas y [What a Template Receives](/es/reference/workflow-steps/reports/typst-templates/what-a-template-receives/) para ver los datos que entrega el paso.

Un archivo que la plantilla lee y que no existe es una advertencia, no un error: el paso genera lo que puede y finaliza con una advertencia que nombra la ruta. Una plantilla que no existe también es una advertencia, pero entonces el paso no genera nada. Una ruta de archivo que la plantilla construye durante la ejecución se sustituye del mismo modo. Solo detiene la generación una ruta que ningún disco puede contener, como un nombre demasiado largo para un archivo, y también una plantilla que lee dentro del marcador vacío de un archivo de datos como si contuviera datos.


## Nombres que lee la plantilla

La plantilla lee cada origen de la pestaña **Origen**, y cada constante de **Constantes del informe (valores fijos)**, por su nombre. Los orígenes nuevos se llaman `new_source`, `new_source_2` y así sucesivamente, y la plantilla puede leerlos tal cual; cámbieles el nombre para indicar qué contienen.

Los filtros y las expresiones de columna de un origen también pueden nombrar una constante entre llaves, con las mismas reglas que una columna del lote. Consulte [Uso de los valores de una fila en filtros y expresiones](/es/reference/workflow-steps/reports/reports-batch/#uso-de-los-valores-de-una-fila-en-filtros-y-expresiones).


## Qué se comprueba al guardar

Cada nombre de origen y de constante debe ser:

- **Indicado**: se rechaza un nombre en blanco.
- **Propio**: dos orígenes, dos constantes, o un origen y una constante no pueden compartir nombre, porque la plantilla solo vería uno de ellos: *Source name 'sales' is also a constant name; rename one of them.*
- **Legible por la plantilla**: letras, dígitos y guiones bajos, comenzando por una letra o un guion bajo: *Constant name 'fiscal year' can't be read by the template: use letters, digits and underscores, starting with a letter or underscore.*
- **No una palabra reservada por la plantilla**: `True`, `False`, `None`, `true`, `false`, `none`, `not` y `self` se interpretan como algo distinto de sus datos: *Source name 'self' is a word the template reserves, so it can't be read as a name.*


## Lo que una plantilla no puede ejecutar

Una plantilla se genera en su propia carpeta privada, por lo que no puede llegar más allá de su informe: solo lee archivos del repositorio de informes del espacio de trabajo, no puede escribir un archivo y no puede descargar un paquete. Solo se cargan los que incluye PlaidCloud, como el paquete de códigos de barras que hay detrás de `qr` y `barcode`.

Un archivo que la plantilla pide y que no está en el repositorio, o una ruta que ningún disco puede contener, es una advertencia que lo nombra, y se usa un sustituto vacío. Consulte [Template Files in Git](/es/reference/workflow-steps/reports/typst-templates/files-in-git/#importaciones-imágenes-y-archivos-de-datos).

## Cada ejecución reemplaza el último PDF

Antes de generar un informe, el paso elimina el archivo que la última ejecución dejó en la misma ruta. Un informe que falla, o que nunca se inicia, no deja un PDF antiguo que un paso posterior entregue como el de esta ejecución. Un archivo que no se puede eliminar lo sobrescribe el nuevo. [Reports Batch](/es/reference/workflow-steps/reports/reports-batch/) hace lo mismo con cada fila.

Un paso sin una plantilla que generar también elimina el archivo antiguo: no hay ninguna seleccionada, su ruta no se puede resolver con las variables de esta ejecución, no es una plantilla de Typst o no está en el repositorio. El paso no genera nada y finaliza con una advertencia. Como no hay un PDF nuevo que lo reemplace, un archivo antiguo que no se puede eliminar hace que el paso falle.

## Cuando la ejecución se detiene antes de tiempo

Cuando la ejecución del paso se detiene antes de terminar y vuelve a detenerse al reintentarla, por ejemplo porque se quedó sin memoria, el error indica el motivo, como en [Reports Batch](/es/reference/workflow-steps/reports/reports-batch/#cuando-falla-una-fila).


## Ejemplos

Aún no hay ejemplos...
