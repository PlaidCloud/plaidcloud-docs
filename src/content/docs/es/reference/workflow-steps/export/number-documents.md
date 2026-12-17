---
title: Numerar documentos
description: Dé a cada documento de una tabla su número de una serie sin huecos, libere los números de los documentos que fallaron o devuelva una serie al sistema del que procede.
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/workflow-steps/export/number-documents.md
---

## Descripción

**ERP: Numerar documentos** da a cada documento de una tabla el siguiente número de su serie, sin huecos y sin repetir ningún número. Un documento conserva su número: cuando el mismo documento vuelve a pasar, en esta ejecución o en una posterior, recibe el número que ya tiene. Úselo antes de contabilizar cuando los documentos necesiten números que el ERP no asigna, como números de factura que deben seguir sin huecos.

Una serie se identifica por su clave en todo el espacio de trabajo, así que asigne una clave a cada serie por empresa y entorno, como `PROD:1000`. Una serie pertenece al proyecto que primero le da semilla, o que primero emite, libera o revierte desde ella, y solo los pasos de ese proyecto la cambian:

- En otro proyecto, el paso deja la serie como está. Sus documentos reciben el estado `not_owned`, no se aplica una semilla para ella, una reversión la omite y una advertencia indica que la serie pertenece a otro proyecto.
- Cuando se elimina el proyecto al que pertenece una serie, la serie pasa a pertenecer al siguiente proyecto que la use. Una serie que se revierte pasa a pertenecer al siguiente proyecto que le dé semilla.
- Una serie creada antes de que su espacio de trabajo se actualizara a esta versión pertenece al primer proyecto que la use después de la actualización.

## Configuración

La pestaña **Configuración** tiene cuatro secciones.

- **Qué hacer**: la **Acción**: **Emitir números**, **Liberar los números de documentos fallidos** o **Revertir una serie**.
- **Documentos**: la **Tabla** de documentos, su **Columna de serie** (`series_key` si se deja en blanco) y su **Columna de documento** (`document_key` si se deja en blanco). Una clave de documento identifica el documento entre ejecuciones: las filas que comparten una reciben un solo número. Las filas sin serie o sin clave de documento se excluyen, con una advertencia que las cuenta.
- **Semilla**: la **Tabla de semillas**, con las columnas `series_key` y `last_value`.
- **Salida**: la **Tabla de resultados**, con una fila por documento: `series_key`, `document_key`, `number` y `status`.

### Emitir números

Cada documento que aún no tiene número recibe el siguiente número de su serie, por orden de clave de documento. Un documento que ya tiene un número lo conserva, con el estado `kept`; un número nuevo tiene el estado `issued`.

Una serie parte de una semilla. Mientras una serie no tenga semilla, no emite nada: sus documentos reciben el estado `not_seeded`, y una advertencia indica que se agregue la serie a una tabla de semillas. En una tabla de semillas, `last_value` es el último número entregado, de modo que el primer número emitido es el siguiente, y `0` inicia la serie en 1. Una semilla solo hace avanzar una serie:

- Una serie que ya emitió más allá de la semilla se deja donde está, con una advertencia.
- Una semilla por encima del punto en que está la serie la sube hasta la semilla, con una advertencia: otro sistema entregó los números intermedios, y aquí nunca se emiten.

Una fila de semilla sin `last_value`, o con uno que no es un número entero, se omite con una advertencia, y lo mismo ocurre con una serie que aparece más de una vez en la tabla de semillas.

### Liberar los números de documentos fallidos

Liberar recupera los números de los documentos que fallaron y no se volverán a presentar, para que los siguientes documentos emitidos los reutilicen. Solo se puede recuperar el final de una serie:

- De los documentos de la tabla, se libera el que tiene el último número de la serie, con el estado `released`, luego el que tiene el número anterior, y así sucesivamente hacia abajo, mientras cada uno tenga el último número que queda.
- Un número por debajo del número de otro documento se queda con su documento, con el estado `not_tail`, y una advertencia cuenta esos documentos. Si se vuelve a presentar ese documento, reutiliza su número; si nunca se vuelve a presentar, su número es un hueco.
- Un número igual o inferior a la semilla de la serie nunca se libera.
- Un documento sin número tiene el estado `not_issued`.
- Si el último número de la serie [puede haberse contabilizado](#números-que-pueden-haberse-contabilizado), no se libera: su documento lo conserva, con el estado `posted`, y una advertencia los cuenta. Los documentos por debajo conservan sus números, con el estado `not_tail`.

Libere los mismos documentos cada vez que se ejecute el paso: un número que se quedó porque otros tenían números posteriores se libera cuando estos se liberan. Nunca libere un documento que pudo haberse contabilizado, ni uno que falló una vez y se contabilizó después. Liberar no lee la tabla de semillas.

### Revertir una serie

Revertir devuelve una serie al sistema del que procede. Lee solo la **Tabla de semillas**, donde `last_value` es el número más alto que se contabilizó. Todos los números por encima se anulan, con el estado `voided`, salvo que [pueda haberse contabilizado](#números-que-pueden-haberse-contabilizado), y la serie se elimina, por lo que no emite nada hasta que vuelva a tener semilla. Los números hasta `last_value` permanecen registrados.

Un número por encima de `last_value` que [puede haberse contabilizado](#números-que-pueden-haberse-contabilizado) no se anula: permanece registrado con el estado `posted`, y todos los demás números por debajo de él conservan el estado `kept`. Una advertencia nombra el número más alto conservado, y el sistema al que devuelve la serie debe continuar después de él.

- Un `last_value` en blanco revierte la serie a su semilla.
- Un `last_value` por debajo de la semilla de la serie se omite, con una advertencia, porque la semilla se estableció o se aumentó después de contabilizarse el último número.
- Una serie que este espacio de trabajo no tiene se omite.

Detenga todas las ejecuciones que usan la serie antes de revertirla.

### Números que pueden haberse contabilizado

Liberar y revertir conservan todos los números que pueden haberse contabilizado, de modo que ningún número se da dos veces; un número que se conserva pero nunca se contabilizó es un hueco. Un número puede haberse contabilizado cuando una contabilización En vivo del [Registro de asientos](/es/guides/connections/posting-register/) lo lleva, o cuando, después de emitirse el número, se escribió o se actualizó en cualquier parte del espacio de trabajo una contabilización En vivo que no lleva número y que no fue rechazada.

Para que la liberación y la reversión puedan saber qué números se contabilizaron, mantenga las columnas `series_key`, `number` y `document_key` de la **Tabla de resultados** de este paso en la tabla que lee el paso [Contabilizar documentos](/es/reference/workflow-steps/export/post-documents/). Cada una de sus contabilizaciones lleva entonces el número de su documento, y una contabilización En vivo se rechaza a menos que ese número se haya emitido al documento (consulte [Documentos numerados](/es/guides/connections/post-documents/#documentos-numerados)).

## Modo de contabilización

El paso sigue el [modo de contabilización](/es/guides/workflows/run-a-workflow/#elegir-un-modo-de-contabilización) de la ejecución:

- **En vivo** emite, libera o revierte de verdad.
- **Simular** calcula el mismo resultado y no conserva nada. Un número emitido aparece como `would_issue`, con el número que daría una ejecución en modo En vivo, y un número que una liberación recuperaría permanece como `kept`. Una reversión enumera los números que anularía como `voided`, y su advertencia dice que se anularían. Las advertencias sobre lo que cambiaría una ejecución en modo En vivo comienzan con `Simulate:`.
- **Desactivado** omite el paso.

## Tablas ausentes

Una **Tabla** o **Tabla de semillas** que no existe, o a la que le falta una de las columnas que lee el paso, no es un error: el paso la omite con una advertencia que la nombra y no emite nada para ella. Una tabla sin documentos también termina con una advertencia.

## Relacionado

- [Entregar documentos](/es/reference/workflow-steps/export/deliver-documents/): envíe documentos numerados por correo electrónico o cópielos en una cuenta de documentos, una sola vez cada uno.
- [Contabilizar documentos](/es/reference/workflow-steps/export/post-documents/): contabilice una tabla de documentos en los sistemas ERP que haya configurado.
- [Elegir un modo de contabilización](/es/guides/workflows/run-a-workflow/#elegir-un-modo-de-contabilización)
- [Pasos de exportación](/es/reference/workflow-steps/export/)
