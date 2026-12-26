---
title: Delete Old Files
description: Elimine los archivos de una cuenta de documentos que sean más antiguos o más recientes que una antigüedad elegida, con una vista previa de los archivos antes de quitar nada.
sidebar:
  order: 23
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/workflow-steps/document/document-delete-old-files.md
---

## Descripción

Elimina archivos de una cuenta de documentos según su antigüedad. Úselo para evitar que una carpeta de exportación o de recepción crezca sin límite: descarte los extractos de ayer o limpie los archivos de más de un año.

## Configuración

### Archivos que eliminar

- **Archivo de origen**: la cuenta de documentos y la carpeta en las que se trabaja. **Usar búsqueda** limita el paso a los archivos cuyos nombres coinciden con su texto. Para quitar ese límite, vacíe el cuadro de texto: al desmarcar **Usar búsqueda** el cuadro se oculta, pero el paso sigue guiándose por el nombre.
- **Modificado**: **Antes de** elimina los archivos modificados por última vez antes de la fecha límite, el sentido habitual de limpieza, y **Después de** elimina los modificados desde entonces. La fecha límite es un número de **Minutos**, **Horas**, **Días**, **Meses** o **Años** atrás. Un mes cuenta como 4 semanas y un año como 52 semanas.
- **Recursivo**: desactivado de forma predeterminada. Actívelo para incluir las subcarpetas. La casilla **Incluir subcarpetas** que muestra **Usar búsqueda** no tiene efecto en este paso.
- **Vista previa**: lista los archivos que coinciden en este momento, cada uno con su hora de **Última modificación** y su **Ruta del archivo**. No elimina nada.

:::caution[Use Vista previa antes de ejecutar el paso]
Ejecutar el paso siempre elimina: no hay modo de prueba y la eliminación no es reversible. Una ruta incorrecta con **Recursivo** activado llega más lejos de lo que cabe esperar, así que revise la **Vista previa** antes de programar el paso. La **Vista previa** usa la ruta y el nombre tal como los escribió, y no sustituye las variables.
:::

## Lo que el paso deja intacto

- Las carpetas. Solo se eliminan archivos.
- La cuenta completa. Con **Recursivo** activado, el nivel superior de una cuenta de documentos se rechaza a menos que el paso filtre por nombre, de modo que una variable de ruta que resulte vacía no pueda borrarlo todo.
- Un archivo del que la cuenta no indica la hora de última modificación.
- Un archivo cuya ruta también podría referirse a otro archivo. Por ejemplo, cuando varios archivos de una carpeta de Google Drive comparten un nombre, no se elimina ninguno.
- En una cuenta SFTP, los archivos de una carpeta a la que esta solo apunta mediante un enlace.

## Relacionado

- [Pasos de documento](/es/reference/workflow-steps/document/)
- [Delete Document File](/es/reference/workflow-steps/document/delete-document-file/)
- [Directory Listing](/es/reference/workflow-steps/document/directory-listing/)
