---
title: Administrar variables de flujo de trabajo
description: Administre variables de flujo de trabajo en PlaidCloud para almacenar y pasar valores dinámicos entre pasos y lograr una lógica de procesamiento de datos flexible.
sidebar:
  order: 14
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/guides/workflows/manage-workflow-variables.md
---

PlaidCloud permite variables tanto en el ámbito del proyecto como en el del flujo de trabajo. Esto permite definir variables para todo el proyecto o pasar información fácilmente entre flujos de trabajo. Las variables de un flujo de trabajo y sus valores están en la pestaña **Variables** de su ventana: seleccione el flujo de trabajo en la pestaña **Flujos de trabajo** del proyecto y elija **Acciones** → **Abrir flujo de trabajo**. Las de un proyecto están en la página **Variables** del [inicio del proyecto](/es/guides/projects/project-home/#variables).



Desde la tabla de variables puede ver las variables y sus valores actuales, y editar los valores. También puede agregar variables nuevas o eliminar las existentes.

## Variables que reemplazan una variable de proyecto

Una variable de flujo de trabajo con el mismo nombre que una variable de proyecto la reemplaza: las ejecuciones del flujo de trabajo usan el valor de la variable de flujo de trabajo. En la pestaña **Variables** del flujo de trabajo, un icono de signo de exclamación marca cada una de estas variables, y su información sobre herramientas, como la del encabezado de columna del icono, dice *Reemplaza la variable de proyecto del mismo nombre*. Si no puede leer las variables del proyecto, la pestaña muestra las variables del flujo de trabajo sin los iconos.

## Variables en el lienzo del flujo de trabajo

En el lienzo del flujo de trabajo, el botón **Variables** de la barra de herramientas, que muestra el número de variables como **Variables** seguido del recuento una vez que se ha abierto el panel (en una barra de herramientas estrecha, el botón es solo un icono), abre un panel **Variables** a lo largo de la parte inferior del lienzo. Enumera juntas las variables del proyecto y del flujo de trabajo, por nombre, con las columnas **Estado**, **Ámbito** (**Proyecto** o **Flujo de trabajo**) y **Valor**. Una variable de proyecto que el flujo de trabajo reemplaza muestra **Reemplazada** en **Estado**. Escriba en **Filtrar variables** para acotar la lista por nombre o valor, y use los botones de actualizar y cerrar del panel para volver a cargarlo o descartarlo.

- **Agregar variable** abre una fila donde elige el ámbito **Flujo de trabajo** o **Proyecto**, escribe un nombre (solo letras, números y guiones bajos) y un valor, y elige **Guardar**. Se rechaza un nombre que ya existe en ese ámbito.
- El lápiz de una fila edita su valor; el nombre y el ámbito no cambian. El icono de resta elimina la variable tras una confirmación. El primero de los tres iconos de la fila, **Copiar nombre**, copia el nombre de la variable.
- Agregar, editar y eliminar una variable de proyecto requiere acceso de escritura al proyecto, y una variable de flujo de trabajo requiere acceso de escritura al flujo de trabajo. No están disponibles mientras el flujo de trabajo está bloqueado para edición; un proyecto bloqueado solo se rechaza al guardar.
- Sin permiso para leer las variables del proyecto, el panel enumera solo las del flujo de trabajo y lo indica.

El panel muestra solo las definiciones guardadas. No se enumeran los valores establecidos mientras se realiza una ejecución, las variables integradas como `{date}` y `{project}`, ni las variables `trigger_`.

## Variables integradas

La configuración y las expresiones de los pasos pueden usar estas variables integradas sin definirlas:

| Variable | Valor |
|---|---|
| `{project}`, `{model}` | Los ID del proyecto y del flujo de trabajo en el que se ejecuta el paso. |
| `{cloud}` | El nombre del espacio de trabajo. |
| `{date}` | La hora UTC actual de la ejecución en formato largo, como `Wednesday, 11 November 2026 10:30PM UTC +0`. |
| `{date_iso}` | El mismo instante en ISO 8601, como `2026-11-12T22:49:56+00:00`. |

Use `{date_iso}` cuando una expresión necesite leer una parte de la fecha. Si toma sus primeros 7 caracteres obtiene el mes (`2026-11`), y con los primeros 10 obtiene el día (`2026-11-12`). `{date_iso}` funciona en todos los lugares donde funciona `{date}`, incluidas las plantillas de correo electrónico de notificación y los pasos Forecast, Parity y Solver.

## Variables en la configuración

Escriba el nombre de una variable entre llaves, como `{region}`, en la configuración de texto de la mayoría de los pasos, como nombres, rutas y SQL, y el paso usa el valor de la variable cuando se ejecuta. El [paso Solicitud REST](/es/guides/workflows/rest-request-step/#sustitución-de-variables) es distinto: usa su propia sintaxis `{{name}}`.

- Una variable puede usar un formato ordinario, como `{entity:0>4}` para rellenar un número hasta cuatro dígitos.
- Se rechaza una conversión, una búsqueda de atributo o de índice, un campo anidado, o un ancho o una precisión superiores a 999.
- `{{` y `}}` escriben una llave literal, de modo que `{{region}}` escribe `{region}` como texto.
- Un `{}` solo se omite.

Las mismas reglas rellenan el nombre que recibe cada tabla cuando divide una tabla mediante la API.

Cuando un paso que usa una conexión lee una variable en su configuración, quien eligió el valor de la variable también debe poder usar esa conexión. Consulte [Con qué identidad usa un paso una conexión](/es/guides/connections/create-connection/#con-qué-identidad-usa-un-paso-una-conexión).
