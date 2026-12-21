---
title: Entregar documentos
description: Envíe por correo electrónico los documentos que nombra una tabla, o cópielos en una cuenta de documentos, cada uno una sola vez, con un registro de cada entrega y de cada error.
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/workflow-steps/export/deliver-documents.md
---

## Descripción

**Exportar: Entregar documentos** envía los documentos que nombra una tabla: por correo electrónico como archivo adjunto, o como una copia en una carpeta de una cuenta de documentos. Cada documento va a cada destino una sola vez. Ejecute el paso las veces que quiera: un documento ya entregado a un destino no se envía de nuevo allí, y uno que falló se reintenta en la siguiente ejecución.

## Configuración

La pestaña **Configuración** tiene cuatro secciones.

- **Qué hacer**: la **Acción**: **Entregar documentos** o **Resolver documentos en duda**.
- **Documentos**: la **Tabla** que nombra los documentos, una fila por entrega. **▸ Nombres de columna (solo si son distintos)** abre un campo para cada columna, para una tabla cuyas columnas tienen otros nombres.
- **Correo electrónico**: el **Asunto** (*PlaidCloud document* si se deja en blanco) y el **Mensaje** (el asunto si se deja en blanco) de cada correo. Ambos pueden usar variables.
- **Salida**: la **Tabla de resultados**, con una fila por cada fila de la tabla: `key`, `document_account`, `document_path`, `channel`, `target`, `status`, `attempts`, `last_error` y `delivered_at`.

### Columnas de la tabla

| Columna | Contiene |
|---|---|
| `document_account` | La cuenta de documentos en la que está el documento. `project-default` representa la cuenta de documentos predeterminada del proyecto, que el paso busca una sola vez. |
| `document_path` | La ruta del documento en esa cuenta. |
| `channel` | `email` o `account`. En blanco equivale a `email`. |
| `target` | Para `email`, la dirección a la que se envía. Para `account`, la cuenta de documentos en la que se copia. |
| `target_path` | Para `account`, la carpeta de la cuenta de destino. Una fila sin carpeta entrega en la carpeta superior de la cuenta, y la advertencia del paso nombra la cuenta. |
| Clave | Opcional: la clave propia de la entrega, tomada de la columna que indique en **Columna de clave** dentro de **▸ Nombres de columna (solo si son distintos)**. Al entregar, ninguna columna se lee como clave si no la indica ahí, y el campo muestra *(ninguno)* hasta que lo haga. Al resolver, muestra `key`, la columna que se lee si no indica otra. |

Para entregar a una cuenta de documentos, necesita acceso de escritura a ella.

## Cada documento una sola vez

Cada entrega tiene una clave. Salvo que indique una **Columna de clave**, o en una fila sin valor en ella, la clave se forma a partir del proyecto, el documento, su contenido, el canal y el destino, de modo que un documento modificado es una entrega nueva y uno sin cambios nunca se envía de nuevo al mismo destino. Cuando indica una **Columna de clave** y una fila tiene un valor en ella, la clave es ese valor junto con el proyecto, el canal y el destino, por lo que el contenido no importa: una fila cuya clave y destino ya se entregaron no se envía de nuevo, ni siquiera para otro documento, y una advertencia nombra el documento que se entregó.

Cada fila recibe un `status` en la tabla de resultados:

- `delivered`: enviado en esta ejecución.
- `kept`: ya entregado por una ejecución anterior, por lo que no se envía de nuevo.
- `failed`: el envío falló. `last_error` indica el motivo, y la siguiente ejecución lo reintenta. Cuando falla alguna entrega, el paso termina con un error que las cuenta, de modo que la política de reintentos del paso lo ejecuta de nuevo; ejecutarlo de nuevo nunca envía por segunda vez un documento entregado.
- `not_found`: no hay ningún archivo en la ruta del documento, con una advertencia que la nombra.
- `sending`: en duda (consulte más abajo).

### Filas que el paso no puede usar

Una fila sin cuenta de documentos, ruta o destino, con un canal distinto de `email` o `account`, con una clave demasiado larga, con una cuenta de documentos `project-default` cuando el proyecto no tiene ninguna que usted pueda usar o, para `account`, con una columna de carpeta que usted nombró y que la tabla no tiene, se marca como `failed`, y el paso nombra las primeras filas de este tipo y cuenta el resto: en su advertencia, o en su error cuando además falló una entrega. Ejecutar el paso de nuevo no las cambia; corrija la tabla.

## Entregas en duda

Una entrega se registra como `sending` antes de enviarse. Una ejecución que se detiene entre el envío de un documento y el registro del resultado lo deja en `sending`, porque PlaidCloud no puede saber si llegó. Una entrega en duda nunca se envía de nuevo por sí sola: el paso advierte en cada ejecución hasta que usted la resuelva, nombrando las primeras claves retenidas y contando el resto.

Para resolverla, compruebe si el documento llegó y, a continuación, ejecute el paso con **Resolver documentos en duda** sobre una tabla con dos columnas, con los nombres que se indican a continuación, salvo que indique otros en **Columna de clave** y **Columna de estado** bajo **▸ Nombres de columna (solo si son distintos)**:

- `key`: la clave de la entrega, de la tabla de resultados o de la advertencia.
- `status`: `delivered` si llegó, o `failed` para enviarla de nuevo en la siguiente ejecución de entrega.

Solo se cambia una entrega que sigue en `sending`, en este proyecto. Una clave que no se encuentra, o una entrega en otro estado, se deja como está con una advertencia, y una fila sin clave, o con un estado distinto de `delivered` o `failed`, se marca como `failed` con una advertencia.

## Modo de contabilización

El paso sigue el [modo de contabilización](/es/guides/workflows/run-a-workflow/#elegir-un-modo-de-contabilización) de la ejecución:

- **En vivo** entrega o resuelve.
- **Simular** no envía nada y no registra nada. Una entrega que se haría aparece como `would_deliver`, y el paso termina con la advertencia *Simulate: nothing was sent.* (o *Simulate: nothing was settled.*).
- **Desactivado** omite el paso.

## Tablas ausentes

Una **Tabla** que no existe, o que no tiene columnas ni filas, no es un error: el paso termina con una advertencia y no entrega nada. Una tabla a la que le falta una columna que necesita la acción hace que el paso termine con un error que nombra la columna. Una columna de clave o de canal que usted nombró y que la tabla no tiene hace que el paso termine con una advertencia, y no se entrega nada.

## Relacionado

- [Numerar documentos](/es/reference/workflow-steps/export/number-documents/): dé a cada documento su número de una serie sin huecos.
- [Notify via Email](/es/reference/workflow-steps/notifications/notify-via-email/): envíe un correo electrónico desde un flujo de trabajo, con archivos adjuntos.
- [Elegir un modo de contabilización](/es/guides/workflows/run-a-workflow/#elegir-un-modo-de-contabilización)
- [Pasos de exportación](/es/reference/workflow-steps/export/)
