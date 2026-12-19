---
title: Explorador de flujos de trabajo
description: Use el Explorador de flujos de trabajo de PlaidCloud para ver los detalles del flujo de trabajo, las configuraciones de los pasos, el historial de ejecuciones y la información de dependencias.
sidebar:
  order: 1.1
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/guides/workflows/workflow-explorer.md
---

Para ver los detalles dentro de un flujo de trabajo, búsquelo en el proyecto y haga doble clic en él para abrirlo en el explorador.

![Explorador de flujos de trabajo](/images/workflow_explorer.png)

Desde aquí puede administrar los pasos del flujo de trabajo, lo que incluye crear o modificar pasos existentes, cambiar el orden, ejecutar pasos, etcétera.

## Crear un paso

Haga clic en **Crear paso** y elija un tipo de paso. El menú organiza los tipos de paso en las mismas carpetas que la [paleta de pasos](/es/guides/workflows/advanced-workflows/#la-paleta-de-pasos) del lienzo del flujo de trabajo avanzado, y la pestaña **Pasos** de un proyecto ofrece el mismo menú en **Nuevo** → **Nuevo paso**. Si hay un paso seleccionado en la lista, un paso nuevo Table Extract, Table Inner Join, Table Outer Join, Table Anti Join, Table Cross Join o Table Lookup parte de la tabla que escribe ese paso: pasa a ser el origen del paso nuevo (la tabla izquierda, en una combinación o en una búsqueda) y las columnas se rellenan como lo haría **Inspeccionar origen**. Una nota al pie del formulario lo indica. Cambie el origen si el paso nuevo debe leer otra cosa. No se guarda nada hasta que guarde el paso.

## Cambiar el tamaño de las secciones de un paso

En la pestaña **General** de un formulario de paso, en la pestaña **Filtros** donde un filtro de origen está sobre el filtro de resultados, en **Filtros de inductor** de Allocation Split, en la pestaña **Salida** de Table Inner Join, Table Outer Join, Table Anti Join y Table Lookup, en la pestaña **Configuración** de Table Create with Data, y en la pestaña **Origen** de pasos como Extraer SQL, TM1: consultar cubo y User Defined Transform, la configuración está sobre una tabla o un editor principal, con una barra entre ambos. Arrastre la barra para dar más espacio a la tabla o al editor, o a la configuración. Haga doble clic en la barra para volver al valor predeterminado.

Su tamaño se recuerda en este navegador. La tabla o el editor principal conserva al menos seis filas a la vista. Cuando la ventana es demasiado baja, la configuración sobre la barra se desplaza primero en un área más pequeña, y la pestaña se desplaza solo cuando eso no deja espacio para las seis filas. El mapa de campos de una combinación tiene la altura de sus filas, de 2 a 6, y se desplaza más allá de eso.
