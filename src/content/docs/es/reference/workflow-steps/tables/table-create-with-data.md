---
title: Paso Table Create with Data
description: Escriba en un paso de flujo de trabajo de PlaidCloud una tabla pequeña que usted mismo teclea o pega desde una hoja de cálculo o texto CSV, sin archivo que importar.
sidebar:
  order: 48
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/workflow-steps/tables/table-create-with-data.md
---

## Descripción

El paso **Tabla: crear con datos** escribe una tabla a partir de filas guardadas en el propio paso. Úselo para una tabla pequeña que no tiene archivo de origen, como una lista de códigos, un conjunto de tarifas o una asignación. Cada ejecución reemplaza la tabla de destino, tanto sus columnas como sus filas, y la crea si no existe.

El paso admite hasta 500 filas y 96 KB de datos. Para una tabla más grande, use un paso [Importar CSV](/es/reference/workflow-steps/import/import-csv/) o [Importar Excel](/es/reference/workflow-steps/import/import-excel/).

Cualquier persona que pueda abrir el paso puede ver sus datos, así que no incluya contraseñas ni datos personales.

## Destino

**Tabla de destino** es la tabla que escribe el paso. Debe ser una tabla, no una vista.

## Columnas

Cada fila bajo **Columnas** es una columna de la tabla. Los botones sobre la lista son **Agregar una columna** y **Quitar las columnas seleccionadas y sus datos**. Cada columna necesita un **Nombre de la columna** propio, y los nombres que solo se diferencian en las mayúsculas y minúsculas cuentan como el mismo nombre.

**Tipo de datos** determina lo que pueden contener las celdas de la columna:

| Tipo de datos | Qué introducir |
| --- | --- |
| Texto | Cualquier texto. |
| Numérico | Un número, como `-1234.56`, con hasta 28 dígitos antes del separador decimal. Se redondea a 10 decimales. |
| Moneda | Un importe, como `-1234.56`, con hasta 14 dígitos antes del separador decimal. Se redondea a 4 decimales. |
| Entero | Un número entero de -2147483648 a 2147483647. |
| Entero grande | Un número entero de -9223372036854775808 a 9223372036854775807. |
| Booleano | `true` o `false`. |
| Fecha | Una fecha, como `2026-12-31`. |
| Marca de tiempo | Una fecha y una hora, como `2026-12-31 17:30:00`. |

Una celda vacía se escribe como nula.

## Datos

Complete las filas bajo **Datos**. Los botones sobre ellas son **Agregar una fila** y **Quitar las filas seleccionadas**, y el contador de la derecha indica cuántas de las 500 filas ha usado.

Una celda que no coincide con el tipo de datos de su columna aparece marcada, y su información sobre herramientas indica qué introducir.

## Pegar filas

1. Haga clic en **Pegar…** sobre las filas.
2. Pegue celdas copiadas de una hoja de cálculo, o texto CSV. Las opciones se ajustan al texto, y la vista previa muestra lo que se incorpora al paso.
3. Cambie una opción si la vista previa no es lo que espera.
4. Haga clic en **Aplicar**.

| Opción | Qué hace |
| --- | --- |
| Contiene encabezados en la primera fila | Lee la primera fila como nombres de columna en lugar de datos. |
| Detectar tipos de datos | Establece el tipo de datos de cada columna a partir de los datos pegados. Una columna de códigos con ceros a la izquierda, como `007`, sigue siendo **Texto**. La opción empieza marcada cuando los datos pegados definen las columnas, y no se puede usar con **Agregar a las filas**. |
| Filas existentes | **Reemplazar las filas** conserva las columnas del paso, **Agregar a las filas** conserva también sus filas, y **Reemplazar las columnas y las filas** vuelve a empezar desde los datos pegados. Se muestra cuando el paso tiene columnas. |
| Delimitador | Lo que separa las celdas. Elija **Ninguno (una columna)** cuando cada línea sea una sola celda. |
| Separador decimal | Si los números se escriben 1,234.56 o 1.234,56. |
| Formato de fecha | Si va primero el día o el mes. Se muestra cuando una fecha pegada no empieza por el año, y es necesario para poder hacer clic en **Aplicar**. |

Cuando el paso ya tiene columnas, las celdas pegadas pasan a las columnas que nombran sus encabezados. Las mayúsculas y minúsculas, los espacios y la puntuación no importan, así que un encabezado *Cost Center* llena una columna `cost_center`. Una columna pegada cuyo encabezado no coincide con ninguna se omite, y la ventana la nombra. Cuando lo pegado no tiene encabezados, o ninguno nombra una columna, las celdas se colocan por posición. Las líneas en blanco se omiten.

Se reconocen los signos de moneda, los separadores de miles y los importes negativos entre paréntesis, de modo que `(£1,234.50)` se convierte en -1234.50. Las celdas que aun así no coinciden con el tipo de datos de su columna se marcan en la vista previa y luego en el paso, para que las corrija.

## Qué se comprueba al guardar

No se puede guardar hasta que el paso tenga una tabla de destino y al menos una columna, cada columna tenga un nombre propio, ninguna celda esté marcada y los datos estén dentro de los límites. El paso vuelve a comprobar sus columnas y datos en cada ejecución, antes de modificar la tabla de destino.

## Relacionado

- [Importar CSV](/es/reference/workflow-steps/import/import-csv/)
- [Importar Excel](/es/reference/workflow-steps/import/import-excel/)
- [Paso Table Faker](/es/reference/workflow-steps/tables/table-faker/): llene una tabla con datos de prueba generados
