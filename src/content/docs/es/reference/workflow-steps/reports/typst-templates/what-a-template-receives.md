---
title: What a Template Receives
description: Los datos que un paso Report Single o Reports Batch entrega a una plantilla Typst (orígenes, variables, constantes y la fila del lote) y cómo los muestra el selector de filas del editor.
sidebar:
  order: 4
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/workflow-steps/reports/typst-templates/what-a-template-receives.md
---

Una plantilla comienza con un diccionario, `data`, que el paso construye para cada informe. Impórtelo junto con el resto de la biblioteca:

```typ
#import "/plaid/v1/lib.typ": *
```

## Qué contiene `data`

`data` contiene, por nombre:

| Qué | De dónde procede | Su forma en `data` |
|---|---|---|
| Un origen de tabla | Un origen definido como **Varios registros (tabla)** | Una matriz con un diccionario por fila, con todas las filas. |
| Un origen de registro | Un origen definido como **Un solo registro** | Un diccionario: la primera fila, o uno vacío cuando el origen no tiene filas. |
| Variables | Las variables del flujo de trabajo y del proyecto, tal como las resuelve la ejecución | Una entrada por cada una, por nombre de variable. |
| Constantes | **Constantes del informe (valores fijos)** en Report Single | Una entrada por cada una, convertida al **Tipo de datos** que eligió, como **Texto**, **Numérico** o **Entero**, o a una lista separada por comas. |
| Fila del lote | Reports Batch: la fila que se está generando, por los nombres de sus columnas | Una entrada por cada columna de la fila. |

Cuando dos de estos comparten un nombre, una constante o una columna del lote prevalece sobre un origen de registro, un origen de registro sobre un origen de tabla, y cualquier origen sobre una variable. La plantilla lee un origen por el nombre que le dio en el paso; las reglas para esos nombres están en [Qué se comprueba al guardar](/es/reference/workflow-steps/reports/report-single/#qué-se-comprueba-al-guardar).

## Lectura de un campo

Escriba `data.at("name", default: "")` para un campo que puede faltar. Escribir `data.name` para un campo que no existe detiene la generación, y el editor explica *The data has no field "name"* con la ortografía que debe comprobar. Un origen de registro sin filas se lee como un diccionario vacío, de modo que sus campos quedan en blanco con `default:`.

```typ
#let customer = data.at("customer", default: (:))
#customer.at("name", default: "")

#for line in table-rows(data.at("lines", default: ())) [
  #line.at("description", default: "") — #money(line.at("amount", default: none), currency: "$") \
]
```

`table-rows` devuelve las filas de un origen de tabla que pueden formar una fila de tabla, y una matriz vacía para cualquier otra cosa, de modo que una plantilla puede aplicarla a cualquier valor.

Un valor nulo en el origen se lee como `none`. Los números y las fechas pueden llegar a la plantilla como texto, así que déles formato con `number`, `money`, `percent` y `date`, que leen el texto numérico y `YYYY-MM-DD` como leen los números y las fechas. Un valor que no pueden leer se muestra tal como está, con una advertencia.

## Un informe por cada fila del lote

Un paso Reports Batch genera un PDF por cada fila de su **Tabla de origen del lote**. Dentro de ese PDF, las columnas de la fila son campos de nivel superior de `data`, junto a las variables y los orígenes. Los mismos valores rellenan `{column}` en **Nombre del archivo de destino** y **Directorio de destino**, de modo que un nombre como `statement_{customer_id}` escribe un archivo por cada fila. En Report Single, las constantes los rellenan de la misma manera.

El paso vuelve a leer los orígenes para cada fila, con los valores de la fila disponibles para la cláusula where de cada origen, de modo que un origen puede seleccionar las líneas de su propio cliente.

## El panel Campos y el selector de filas

El editor construye `data` a partir de la configuración del paso tal como está en el formulario, guardada o no.

- **Campos** enumera cada origen con las columnas de su primera fila y un valor de ejemplo, marcado *(table)* o *(record)*, y después **Variables** y **Constantes**. El grupo **Constantes** muestra las columnas de la fila del lote en Reports Batch. Haga clic en una columna para insertar el código que la lee: dentro de un bucle, la variable de fila del bucle.
- El selector de filas de **Vista previa** se desplaza entre las filas del lote con los botones de fila anterior y fila siguiente. El botón que hay entre ellos indica *Row 3 of 120*, y los dos primeros valores de texto de la fila se muestran junto a él. Selecciónelo para abrir un menú: **Tabla más larga**, **Texto más largo** y **Tabla vacía** van a la fila del lote que con más probabilidad rompe un diseño, juzgada según las primeras 100 filas de cada tabla, con su tamaño (**Tabla vacía** no muestra ninguno), o indican *Ninguno en los datos*; **Buscar texto en una fila...** va a la primera fila que contiene el texto en cualquier valor, sin distinguir mayúsculas de minúsculas; **Usar esta fila como datos de ejemplo** guarda la fila como `sample.json` en la carpeta de la plantilla, como una sola versión, lo que requiere el permiso que necesita **Guardar**. La nota debajo del selector, que indica que la tabla de una fila está vacía, solo se muestra para la primera fila vacía que marca el selector. Report Single tiene una sola fila.
- La vista previa, **Representación de prueba** y **Enviarme una prueba** leen como máximo 100 filas de cada tabla. Una ejecución las lee todas, de modo que una plantilla que es lenta con una tabla larga puede pasar la vista previa y aun así detenerse en el límite de tiempo de la ejecución.

Si no se encuentra la tabla de un origen, el editor enumera una advertencia y deja ese origen fuera de los datos.
