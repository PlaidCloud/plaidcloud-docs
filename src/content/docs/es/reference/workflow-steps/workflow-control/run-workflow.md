---
title: Ejecutar flujo de trabajo
description: Ejecute un flujo de trabajo existente desde un paso de flujo de trabajo de PlaidCloud para encadenar ejecuciones y crear canalizaciones de procesamiento con varios flujos de trabajo.
sidebar:
  order: 2
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/workflow-steps/workflow-control/run-workflow.md
---

## Descripción

Activa otro flujo de trabajo como parte de la ejecución del flujo de trabajo actual. Úselo para encadenar flujos de trabajo cuando un proceso depende lógicamente de otro; por ejemplo, un flujo de trabajo de “cierre de mes” que llama a un flujo de trabajo de “cargar datos reales”, luego a uno de “ejecutar asignaciones” y después a uno de “publicar paneles de control”.

El flujo de trabajo invocado se ejecuta de forma independiente y puede estar en el mismo proyecto o en otro. De forma predeterminada, el flujo de trabajo que llama continúa sin esperar; active la opción **Wait until processing completes** si los pasos siguientes del flujo de trabajo que llama dependen de que el flujo invocado termine primero.

El flujo de trabajo invocado puede usar los valores con los que se inició la ejecución del flujo que llama, como las respuestas dadas en App Runner, para cualquier variable que ni él ni su proyecto definan. Sus propias variables de flujo de trabajo y de proyecto tienen prioridad.



## Flujo de trabajo que se va a ejecutar


Primero, seleccione el proyecto que contiene el flujo de trabajo que se ejecutará en el menú desplegable **Proyecto**.



A continuación, seleccione el flujo de trabajo concreto que se ejecutará en el menú desplegable **Flujo de trabajo**.



Además, hay una opción **Wait until processing completes before continuing.** Si marca esta casilla, la ejecución del flujo de trabajo actual se aplaza hasta que el flujo de trabajo invocado termine su ejecución. De forma predeterminada, esta opción está desactivada, lo que significa que el flujo de trabajo actual, en el que se encuentra este paso, continúa su procesamiento en paralelo con el flujo de trabajo invocado.







## Variables devueltas

**Variables devueltas** devuelve variables del flujo de trabajo llamado al flujo de trabajo que llama, para los pasos posteriores a este. Agregue una fila a **Variables** por cada una: la variable del flujo de trabajo llamado en **Variable** y la variable del flujo de trabajo que llama en **En la variable**. Deje **En la variable** vacío para usar el mismo nombre.

El valor es el que tiene la variable cuando termina el flujo de trabajo llamado. Se establece una vez que ese flujo de trabajo termina con un resultado de finalizado o de advertencia; un flujo de trabajo que falla o se detiene no devuelve nada. La variable del flujo de trabajo que llama se establece como lo haría allí un paso Variable y, dentro de una invocación de [macro](/es/guides/workflows/create-a-macro/), se establece solo para esa ejecución.

- Una **Variable** que el flujo de trabajo llamado no define se omite, y el paso emite una advertencia.
- Una variable guardada no se sobrescribe con un valor vacío: cuando la variable del flujo de trabajo llamado no tiene ninguno, la variable del flujo de trabajo que llama se deja como estaba, y el paso emite una advertencia.
- Una variable para la que la ejecución se inició con su propio valor, como una respuesta dada en App Runner, conserva ese valor para los pasos posteriores a este, y el paso emite una advertencia.
- Una fila sin **Variable** detiene el paso antes de que se ejecute el flujo de trabajo llamado: *Every Returned Variables entry needs a variable.*

## Ejemplos

Aún no hay ejemplos...
