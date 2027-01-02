---
title: Optimizar un flujo de trabajo
description: Revise los cambios sugeridos para un flujo de trabajo avanzado en su lienzo, obtenga una vista previa del resultado y de su cronología de ejecución, aplique los que desee después de comprobarlos con sus datos y deshágalos más adelante.
sidebar:
  order: 19.6
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/guides/workflows/optimize-a-workflow.md
---

**Optimizar** revisa un flujo de trabajo avanzado y sugiere cambios que lo hacen ejecutarse más rápido. Usted revisa cada cambio en el lienzo del flujo de trabajo antes de que ocurra nada, elige los que desea y puede deshacer el resultado más adelante.

Optimizar funciona con flujos de trabajo avanzados (DAG). Para un flujo de trabajo estándar, Optimizar ofrece convertirlo primero; consulte [Optimizar un flujo de trabajo estándar](#optimizar-un-flujo-de-trabajo-estándar). Necesita acceso de escritura al flujo de trabajo.

## Optimizar un flujo de trabajo

1. Abra el lienzo del flujo de trabajo y elija **Optimizar** en la barra de herramientas, o elija **Optimizar…** para el flujo de trabajo en la lista **Flujos de trabajo**. Cuando hay cambios marcados de forma predeterminada, el botón de la barra de herramientas muestra cuántos y el tiempo que ahorran, como **Optimizar (4, ahorra 11s)**.
2. El panel **Optimizar** se abre junto al lienzo, con la **Cronología de ejecución** debajo. El titular del panel muestra el resultado de los cambios marcados, como *12s → 7,2s por ejecución*, y la línea que hay debajo muestra el número de pasos, como *34 pasos → 30 pasos · hasta 6 a la vez (antes 3)*.
3. Revise los cambios, descritos en [Revisar las sugerencias](#revisar-las-sugerencias).
4. Elija **Aplicar N cambios**, o **Cancelar** para salir sin cambiar nada.

Si el flujo de trabajo ya no tiene nada que mejorar, el panel indica *Este flujo de trabajo ya es tan rápido como el optimizador puede lograr.* Si el flujo de trabajo está bloqueado o en ejecución, o sus dependencias contienen un ciclo, el panel lo indica y ofrece solo **Cerrar**. Un flujo de trabajo tampoco se puede optimizar cuando su espacio de trabajo no tiene puntos de restauración, porque cada optimización se guarda primero como uno.

## Revisar las sugerencias

Los cambios se agrupan por tipo. Cada uno tiene una casilla, un titular, el motivo por el que se sugiere y lo que significa para el flujo de trabajo, y el tiempo o el número de pasos que ahorra, como *−3,0s* o *−2 pasos*. Señale un cambio para resaltar sus pasos en el lienzo.

- **Actual** y **Optimizada** cambian el lienzo entre el flujo de trabajo tal como está y el flujo de trabajo con los cambios marcados. En **Optimizada**, los pasos que altera un cambio muestran **Modificado**, los que desactiva muestran **Desactivado**, y un paso que quita aparece delineado donde estaba. En ambas vistas, los pasos de la ruta crítica actual del flujo de trabajo, que determinan cuánto dura una ejecución, aparecen resaltados.
- La **Cronología de ejecución** dibuja cuándo empieza y termina cada paso con los cambios marcados, y el total frente al tiempo anterior. Los tiempos se estiman a partir del promedio de cada paso en ejecuciones recientes. Cuando no todos los pasos tienen todavía historial de ejecuciones, el panel y la cronología indican *Aún no todos los pasos tienen historial de ejecuciones, por lo que no se muestran los tiempos.*
- **Seleccionar todo** y **Borrar** marcan o desmarcan todos los cambios. Sin ninguno marcado, el titular indica *No hay nada seleccionado, así que el flujo de trabajo se queda como está.*
- Cuando un cambio necesita otro, al marcarlo también se marca el que necesita, y al desmarcar un cambio también se desmarcan los cambios que lo necesitan.

### Los tipos de cambio

| Grupo | Qué hace |
|---|---|
| **Ejecutar al mismo tiempo** | Quita las conexiones que nada requiere, de modo que los pasos que usan tablas distintas se ejecutan en paralelo. Un paso ya no espera a pasos no relacionados, incluidos los que fallan, y una ejecución parcial por rango de pasos sigue las nuevas conexiones. El servidor sigue limitando cuántos pasos se ejecutan a la vez. |
| **Corregir el orden** | Agrega una conexión cuando un paso rellena una tabla o un archivo que usa otro paso, pero nada hace esperar al lector. Marcado de forma predeterminada. |
| **Importaciones y exportaciones en paralelo** | Lo mismo para los pasos de archivos que usan archivos distintos. |
| **Combinar pasos de extracción** | Combina una cadena de pasos **Extract Data** en un solo paso. |
| **Combinar uniones** | Combina uniones apiladas en una sola. |
| **Incorporar una extracción en su lector** | Mueve el filtro y la selección de columnas de un paso de extracción a la combinación, la unión o la búsqueda que lo lee, de modo que ya no se escribe la tabla intermedia. |
| **Quitar pasos duplicados** | Quita un paso que repite exactamente a otro; los pasos que leen su tabla leen en su lugar la tabla del otro paso. |
| **Filtrar antes** | Mueve un paso de filtro que lee la salida de una combinación a una de las entradas de la combinación, de modo que se combinan menos filas; el paso de filtro desaparece. |
| **Desactivar pasos sin usar** | Desactiva un paso cuando nada del proyecto lee la tabla que escribe y otros pasos se ejecutan después de él. El paso se desactiva, no se elimina, y **Deshacer optimización** lo vuelve a activar. No se marca de forma predeterminada. |

Un cambio que ahorra trabajo pero haría que la ejecución durara más no se marca de forma predeterminada, e indica cuánto alarga la ejecución.

## Pasos que conservan su lugar

Al final de la lista, **N pasos conservan su lugar, y por qué** nombra cada paso que ningún cambio toca y el motivo, por ejemplo que el paso se ejecuta solo cuando se cumplen sus condiciones, está deshabilitado, tiene un punto de interrupción, lee una vista o pertenece a un contenedor de ejecución. **Mostrar pasos** selecciona el paso en el lienzo.

## Comprobar y aplicar

Elija **Aplicar N cambios**. Primero se guarda un punto de restauración. Los cambios que combinan, incorporan, quitan o mueven pasos se comprueban con sus datos actuales antes de aplicarse: Optimizar ejecuta los pasos originales y el paso nuevo en copias temporales de las tablas y compara los resultados fila por fila. Un cambio que no supera su comprobación no se aplica: sus resultados difieren, o no se puede comprobar con sus datos actuales, por ejemplo porque una tabla que lee no tiene filas o es demasiado grande, los pasos no escriben filas, o la comprobación falla o tarda más de 30 minutos. Mientras se aplica, ese cambio muestra **Los resultados difirieron**; al terminar, aparece en **No aplicado** con el motivo. Su flujo de trabajo y sus tablas no se tocan durante la comprobación, y las copias temporales se eliminan después. No se ofrece un cambio sobre una tabla regida por seguridad a nivel de fila.

El panel muestra el progreso de cada cambio, y una línea como *Verificando (3 de 6 ejecuciones)…*, *Comparando resultados…* o *Aplicando…*. Un cambio espera como **Pendiente de comprobación**, y después muestra **Comprobando con los datos actuales**, **Comprobado** y **Aplicado**.

Cuando termina, el panel muestra **Optimización completada**, con los cambios que se marcaron como **Aplicado** y en cuántas filas se verificó cada uno, y los cambios que quedaron como **No aplicado**. También se enumeran los cambios que se aplicaron solo porque otro los necesita. Un cambio que no se aplicó porque falló la comprobación de un cambio que necesita se cuenta aparte. Si falla la aplicación, el flujo de trabajo se restaura al estado en que estaba antes.

La próxima vez que abra la revisión después de que el flujo de trabajo se haya ejecutado, una tarjeta muestra **Primera ejecución optimizada** y cuánto más rápida fue que el promedio anterior.

## Si el flujo de trabajo cambia durante una revisión

Mientras el panel ofrece cambios, el lienzo y los formularios de pasos abiertos del flujo de trabajo son de solo lectura, de modo que lo que aplica es lo que revisó. Todo lo que editaría el flujo de trabajo o ejecutaría un paso, como editar, duplicar, eliminar, deshabilitar, pegar o ejecutar un paso, aparece atenuado o se rechaza con *Salga de la revisión de optimización para editar el flujo de trabajo.* Los controles de ejecución del flujo de trabajo también están deshabilitados. Un formulario de paso abierto desde otra lista muestra el mismo mensaje y no se puede guardar hasta que cierre la revisión. Cierre el panel con **Cancelar** o **Cerrar** para volver a editar.

Si el flujo de trabajo o uno de sus pasos cambia de otro modo mientras la revisión está abierta, por ejemplo por obra de otra persona, la aplicación se rechaza, las sugerencias se comprueban de nuevo y aparece *El flujo de trabajo cambió, por lo que se volvieron a comprobar las sugerencias.* Los cambios que ya no se sugieren se enumeran, sus marcas se conservan, y un cambio nuevo se señala como **Sugerido recientemente** y no se marca.

Si el flujo de trabajo empieza a ejecutarse, el panel espera a que termine la ejecución y después comprueba de nuevo las sugerencias.

## Deshacer una optimización

Elija **Deshacer optimización** en los resultados del panel, en la barra de herramientas del lienzo o en la lista **Flujos de trabajo** como **Deshacer optimización…**. Confirme, y los pasos, la configuración y la disposición del flujo de trabajo vuelven al estado en que estaban antes de la optimización. Se pierden los cambios que haya hecho en el flujo de trabajo desde entonces. **Deshacer optimización** en la barra de herramientas del lienzo está deshabilitado mientras hay una revisión abierta.

## Optimizar un flujo de trabajo estándar

Para un flujo de trabajo estándar, la lista **Flujos de trabajo** ofrece **Convertir a avanzado y optimizar…** en lugar de **Optimizar…**. Elija **Convertir y optimizar** para confirmar. Se conservan sus pasos y su estructura, y la revisión se abre cuando se ha convertido. **Deshacer optimización** no lo convierte de nuevo en un flujo de trabajo estándar.

## Optimizar mediante la API y los asistentes de IA

Optimizar también está disponible mediante la API REST y mediante la herramienta `workflow_optimize` para asistentes de IA, con los mismos pasos de vista previa, aplicación, estado y deshacer.

## Pasos siguientes

- [Flujos de trabajo avanzados](/es/guides/workflows/advanced-workflows/): el lienzo, las conexiones y los controles de ejecución
- [Control de la ejecución en paralelo](/es/guides/workflows/controlling-parallel-execution/): ejecute pasos al mismo tiempo
- [Ejecutar un flujo de trabajo](/es/guides/workflows/run-a-workflow/): ejecución de un flujo de trabajo de principio a fin
