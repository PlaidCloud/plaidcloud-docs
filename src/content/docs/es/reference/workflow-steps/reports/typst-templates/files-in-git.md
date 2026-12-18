---
title: Template Files in Git
description: Dónde viven en el repositorio Git de informes del espacio de trabajo los archivos de una plantilla de informe Typst, cómo importa y lee otros archivos una plantilla, y cómo el Historial compara y restaura versiones.
sidebar:
  order: 5
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/workflow-steps/reports/typst-templates/files-in-git.md
---

Una plantilla es una carpeta del repositorio **reports** del espacio de trabajo en PlaidCloud Git. Un espacio de trabajo sin PlaidCloud Git, o cuyo repositorio todavía no se ha creado, recibe una advertencia en el editor y desde un paso, y no se genera nada; el repositorio se crea en la siguiente actualización de la plataforma del espacio de trabajo.

## La carpeta de la plantilla

- La carpeta contiene un `main.typ`, el archivo que genera el paso, y los archivos que este usa. La **Plantilla de informe** del paso guarda la ruta del archivo principal, como `statement/main.typ`; a una carpeta que escriba en **Escribir una ruta…** se le agrega `main.typ`.
- Un paso lee el repositorio en la versión que era la más reciente cuando comenzó, de modo que un lote genera todas sus filas a partir de la misma versión, sin importar lo que se guarde mientras se ejecuta.
- El tema del espacio de trabajo es la carpeta `_theme`. No es una carpeta de plantilla, y **Nueva plantilla…** la rechaza.
- La carpeta de nivel superior `plaid` es la biblioteca de informes. Una plantilla no puede leer ni guardar un archivo dentro de ella.
- Una ruta no puede contener un segmento `.`, `..` o `.git`, un segmento vacío ni un carácter de `?#%\`, y su carpeta de nivel superior no puede ser `.forgejo`, `.gitea` ni `.github`.

## Importaciones, imágenes y archivos de datos

Una ruta en una plantilla es relativa al archivo que la nombra. Una ruta que comienza con `/` parte de la raíz del repositorio, de modo que las plantillas pueden compartir archivos.

```typ
#import "parts/lines.typ": line-table      // statement/parts/lines.typ
#import "/shared/helpers.typ": shout       // shared/helpers.typ, for any template
#let rates = json("rates.json")            // statement/rates.json
#image("logo.png", width: 3cm)             // statement/logo.png
```

El generador obtiene un archivo cuando una plantilla lo pide. Un archivo que no está en el repositorio es una advertencia, no un error: una imagen o un archivo de datos se sustituye por un marcador vacío, y un archivo importado por uno cuyas funciones no dibujan nada, de modo que el resto del informe se sigue generando. Una ruta que la plantilla construye durante la ejecución se sustituye del mismo modo. Dos casos siguen deteniendo la generación: una ruta que ningún disco puede contener, como un nombre demasiado largo para un archivo, y una plantilla que lee dentro del marcador vacío de un archivo de datos como si contuviera datos.

Para una imagen que desea omitir, use `img` de la biblioteca. Toma una ruta desde la raíz del repositorio, dibuja `missing` (nada, de forma predeterminada) cuando el archivo no está, y emite una advertencia.

```typ
#img("statement/logo.png", width: 3cm, missing: [Logo])
```

- **Nuevo archivo** agrega un archivo de texto, con un nombre relativo a la carpeta de la plantilla, como `parts/lines.typ`. **Cargar imagen** agrega un archivo PNG, JPEG, GIF o SVG, y no puede reemplazar `main.typ`. Los archivos de texto como `.csv` y `.json` se crean con **Nuevo archivo**.
- Una plantilla no puede descargar un paquete. Solo se cargan los que incluye PlaidCloud, como el paquete de códigos de barras que hay detrás de `qr` y `barcode` de la biblioteca; cualquier otra importación de `@preview` falla.
- Los colaboradores también pueden enviar cambios al repositorio con cualquier cliente de Git, y un envío es una versión igual que un guardado.

## Quién puede leer y guardar

Cualquier persona que pueda leer documentos en el espacio de trabajo puede abrir una plantilla y usar **Representación de prueba**, **Enviarme una prueba**, **Historial** y sus comparaciones. **Guardar**, **Nueva plantilla…**, **Crear y abrir**, **Cargar imagen** y **Restaurar esta versión**, y en el tema **Guardar tema** y **Cargar logotipo**, requieren permiso para contribuir al Git del espacio de trabajo; sin él, esos botones están deshabilitados. **Campos**, la vista previa, **Representación de prueba** y **Enviarme una prueba** también requieren permiso para leer datos de consultas, porque ejecutan las propias consultas del paso.

Un guardado, una plantilla nueva y una restauración son cada uno una versión cuyo autor es la persona que la hizo. Un guardado contiene como máximo 200 archivos y 5 MB. Se rechaza un guardado de una carpeta que alguien cambió después de que usted la abriera, y, cuando el repositorio ha cambiado, **Recargar, conservando mis cambios** en la advertencia conserva los suyos. Un guardado de otra plantilla, o del tema, entre medias no es un conflicto.

## Historial, comparación y restauración

**Historial** abre *History - statement*, con la lista de versiones de la carpeta, de la más reciente a la más antigua, en **Cambiar**, **Por** y **Cuándo**. Solo se enumeran las versiones que modificaron la carpeta.

- **Mostrar cambios** compara la versión seleccionada con la actual, archivo por archivo, como *added*, *deleted* o *changed*. Un archivo que no es de texto, o que supera la longitud que se muestra, no tiene comparación de texto.
- **Vista previa de esta versión** dibuja las primeras páginas de esa versión con los datos del paso.
- **Restaurar esta versión** devuelve la carpeta a su estado anterior como una versión nueva sobre la actual, de modo que no se pierde nada y puede deshacerla de la misma manera. Se reemplazan las ediciones que no haya guardado en el editor. Se nombra un archivo que no se puede conservar: *Restored, except files that cannot be kept*.
