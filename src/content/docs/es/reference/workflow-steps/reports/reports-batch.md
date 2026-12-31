---
title: Reports Batch
description: Genere informes PDF por lotes desde un paso de flujo de trabajo de PlaidCloud para producir varios informes a partir de plantillas con distintas entradas de datos.
sidebar:
  order: 2
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/workflow-steps/reports/reports-batch.md
---

## Descripción



Genera muchos informes PDF a partir de una única plantilla Typst, controlados por una tabla de control. Se produce un informe por cada fila de la tabla de control, y los valores de las columnas de cada fila se usan como parámetros al generar ese informe.

Uso habitual: estados de cuenta de clientes (un PDF por cliente), estados financieros por unidad (un PDF por unidad de negocio), facturas (un PDF por pedido). Compárelo con [Report Single](/es/reference/workflow-steps/reports/report-single/) para la generación de informes puntuales.

La plantilla es una carpeta del repositorio Git de informes del espacio de trabajo. Elija una en **Plantilla de informe** en la pestaña **Salida**, o seleccione **Nueva plantilla…** para comenzar desde un modelo inicial. **Editar plantilla** abre el editor, donde el menú de filas permite previsualizar cualquier fila del lote. Consulte la [Guía del desarrollador de informes](/es/reference/workflow-steps/reports/typst-templates/) para escribir plantillas y [What a Template Receives](/es/reference/workflow-steps/reports/typst-templates/what-a-template-receives/#un-informe-por-cada-fila-del-lote) para ver cómo llega una fila del lote a la plantilla.

Un archivo que la plantilla lee y que no existe es una advertencia, no un error: cada fila genera lo que puede y el paso finaliza con una advertencia que nombra la ruta. Una plantilla que no existe también es una advertencia, pero entonces el paso no genera nada. Una ruta de archivo que la plantilla construye durante la ejecución se sustituye del mismo modo. Solo detiene la generación una ruta que ningún disco puede contener, como un nombre demasiado largo para un archivo, y también una plantilla que lee dentro del marcador vacío de un archivo de datos como si contuviera datos.


## Nombres que lee la plantilla

La plantilla lee cada origen de la pestaña **Columnas**, y cada columna de destino de la asignación de **Origen de datos de valores de registro por lotes** de la pestaña **Origen**, por su nombre. No hay sección de constantes: cada fila del lote aporta a la plantilla los valores de su informe. Los orígenes nuevos se llaman `new_source`, `new_source_2` y así sucesivamente, y la plantilla puede leerlos tal cual.


## Uso de los valores de una fila en filtros y expresiones

Los filtros y las expresiones de columna de un origen pueden nombrar una columna del lote entre llaves, para que cada informe lea sus propias filas, como en `table.customer == "{customer}"`. Lo que puede ser un valor depende de dónde está su marcador:

- **Entre comillas**, puede ser cualquier texto, también con comillas y barras invertidas. Un valor ausente (NULL) se pone como la palabra `None`.
- **Fuera de las comillas**, debe ser un solo número tal como lo escribe Python (`5`, no `05` ni `5,000`), `True`, `False`, `None` o una lista de textos y números. Un valor ausente (NULL) se pone como `None`, y un texto vacío se rechaza. Ponga entre comillas una fecha o cualquier otro texto.
- **Para elegir una columna por su nombre**, escriba `get_column(table, "{measure}")`, no `table.{measure}`.

Una fila con un valor que no puede estar donde está falla con un mensaje que nombra el origen, la columna y el valor. Las demás filas se generan igualmente.


## Qué se comprueba al guardar

Cada nombre de origen y de columna del lote debe estar indicado, ser propio y ser legible por la plantilla, con las mismas reglas que [Report Single](/es/reference/workflow-steps/reports/report-single/), con columnas de lote en lugar de constantes: *Batch column name 'unit id' can't be read by the template: use letters, digits and underscores, starting with a letter or underscore.*

Si guarda con una tabla de origen del lote elegida pero con la asignación del lote vacía, la asignación se rellena a partir de esa tabla, igual que lo haría Populate.


## Lo que una plantilla no puede ejecutar

Una plantilla solo lee archivos del repositorio de informes del espacio de trabajo, no puede escribir un archivo y no puede descargar un paquete, como en [Report Single](/es/reference/workflow-steps/reports/report-single/#lo-que-una-plantilla-no-puede-ejecutar).


## Tabla de lote vacía

Cuando la tabla de origen del lote no tiene filas, el paso finaliza correctamente con una advertencia que nombra la tabla del lote, y no se produce ningún informe.

## Cuando falla una fila

Una fila cuyo informe falla no impide que las demás filas generen sus PDF. Después, el paso finaliza con un error que nombra cada fila fallida por su número de fila, su nombre de archivo cuando se puede construir, y el motivo, como en *1 report rows not rendered: row 3 (…): …; 2 report rows not rendered: row 14 (…): …; row 39 (…): …*. El paso genera el lote por partes, y cada recuento del error abarca una parte, no el lote completo. Las filas se numeran desde 0, en el orden en que el paso lee la tabla del lote. Un error largo puede cortarse, por lo que es posible que no nombre todas las filas fallidas.

Antes de generar el informe de una fila, el paso elimina el archivo que la última ejecución de esa fila dejó en la misma ruta, de modo que una fila que falla no deja un PDF antiguo para que un paso posterior lo entregue como el de esta ejecución. Si no hay una plantilla que generar, se elimina el archivo antiguo de cada fila y no se genera nada. Consulte [Cada ejecución reemplaza el último PDF](/es/reference/workflow-steps/reports/report-single/#cada-ejecución-reemplaza-el-último-pdf).

Cuando una parte de la ejecución se detiene antes de terminar y vuelve a detenerse al reintentarla, por ejemplo porque se quedó sin memoria o no pudo iniciarse, el error indica ese motivo, junto con el límite de memoria cuando se quedó sin memoria. También indica cuántas filas estaba generando esa parte de la ejecución y da hasta los tres primeros de sus números de fila. Es posible que algunas de esas filas ya tengan su PDF.


## Ejemplos

Aún no hay ejemplos...
