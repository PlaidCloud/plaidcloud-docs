---
title: Guía del desarrollador de informes
description: Escriba una plantilla Typst para un paso Report Single o Reports Batch, guárdela en el repositorio Git de informes de su espacio de trabajo y dibújela con la biblioteca y el tema de informes de PlaidCloud.
sidebar:
  order: 3
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/workflow-steps/reports/typst-templates/index.md
---

Un paso [Report Single](/es/reference/workflow-steps/reports/report-single/) o [Reports Batch](/es/reference/workflow-steps/reports/reports-batch/) genera cada PDF a partir de una plantilla escrita en [Typst](https://typst.app/), un lenguaje de marcado para documentos. La plantilla es una carpeta del repositorio Git de **reports** de su espacio de trabajo, de modo que cada guardado es una versión que puede comparar y restaurar.

Esta guía cubre solo lo que agrega PlaidCloud: el editor, los datos que recibe una plantilla, los archivos en Git, el tema del espacio de trabajo y la biblioteca `/plaid/v1`. PlaidCloud genera con Typst 0.15.1. Para el lenguaje en sí, use la documentación propia de Typst: el [tutorial](https://typst.app/docs/tutorial/), la [referencia](https://typst.app/docs/reference/) y sus páginas sobre [scripting](https://typst.app/docs/reference/scripting/) y [tablas](https://typst.app/docs/reference/model/table/). El sitio de Typst muestra su versión más reciente, así que cuando una página de allí no coincida con lo que ve, lea el [registro de cambios](https://typst.app/docs/changelog/0.15.1/).

- [What a Template Receives](/es/reference/workflow-steps/reports/typst-templates/what-a-template-receives/): `data`, variables, constantes y el selector de filas.
- [Template Files in Git](/es/reference/workflow-steps/reports/typst-templates/files-in-git/): la carpeta, las importaciones, las imágenes, el historial y quién puede guardar.
- [The Workspace Theme](/es/reference/workflow-steps/reports/typst-templates/workspace-theme/): logotipo, colores, fuentes, papel y pie de página.
- [The Report Library](/es/reference/workflow-steps/reports/typst-templates/library-reference/): formato, elementos de página, `keep-table`, `qr`, `barcode` y gráficos.
- [Fonts, Limits and Warnings](/es/reference/workflow-steps/reports/typst-templates/fonts-limits-and-warnings/): qué tiene el generador, dónde se detiene y qué significa cada advertencia.
- [Report Cookbook](/es/reference/workflow-steps/reports/typst-templates/cookbook/): una receta para cada modelo inicial.

Un archivo que la plantilla lee y que no existe es una advertencia, no un error: el paso genera lo que puede y finaliza con una advertencia que nombra la ruta. Una plantilla que no existe también es una advertencia, pero entonces el paso no genera nada. Una ruta de archivo que la plantilla construye durante la ejecución, por ejemplo a partir de un campo, se sustituye del mismo modo. Solo detiene la generación una ruta que ningún disco puede contener, como un nombre demasiado largo para un archivo, y también una plantilla que lee dentro del marcador vacío de un archivo de datos que falta como si contuviera datos. Un error en la propia plantilla, como un campo mal escrito, es un error, y se muestra con su línea en el editor.

## Primeros pasos

1. En un paso Report Single o Reports Batch, abra la pestaña **Salida**. El grupo **Plantilla de informe** contiene la lista **Plantilla de informe**, con **Editar plantilla** y **Nueva plantilla…** a su lado.
2. Seleccione **Nueva plantilla…**. El botón está deshabilitado, con la información sobre herramientas *Changing report templates needs permission to contribute to the workspace's Git.*, cuando no tiene ese permiso.
3. En **Nueva plantilla de informe**, elija un modelo inicial en **Comenzar desde**, escriba la carpeta que se creará en **Carpeta en el repositorio de informes del espacio de trabajo** y seleccione **Crear y abrir**. El cuadro de diálogo muestra el archivo que creará, como *Will create statement/main.typ*. Una carpeta que ya contiene algún archivo pregunta primero *statement already holds a template. Replace it?*, y **Reemplazar** elimina sus demás archivos.
4. Edite `main.typ`. La vista previa se redibuja un momento después de que deja de escribir; **Actualizar vista previa** la redibuja de inmediato.
5. Seleccione **Guardar** para confirmar los archivos modificados en una versión con su nombre.
6. Seleccione **Representación de prueba** para descargar un PDF real, o **Enviarme una prueba** para enviárselo por correo electrónico.
7. De vuelta en el paso, elija la carpeta en **Plantilla de informe**.

### Modelos iniciales

Todos los modelos iniciales, excepto **A partir de los datos de este paso**, usan el tema del espacio de trabajo, de modo que el logotipo, los colores y el pie de página ya son correctos; **Etiqueta** toma solo las fuentes y los colores del tema, porque una etiqueta es su propia página pequeña. La tarjeta de cada modelo inicial en el cuadro de diálogo, salvo **A partir de los datos de este paso**, que conserva su icono, muestra su primera página, dibujada con datos de ejemplo sobre el tema de su espacio de trabajo, y un cambio en el tema las vuelve a dibujar. [Report Cookbook](/es/reference/workflow-steps/reports/typst-templates/cookbook/) muestra la idea detrás de cada uno.

| Modelo inicial | Qué le ofrece |
|---|---|
| **Extracto** | Un cliente por PDF: líneas, saldo, condiciones. |
| **Factura** | Destinatario de la factura, partidas, impuestos y total a pagar. |
| **Carta** | Membrete, bloque de dirección, párrafos combinados. |
| **Informe tabular** | Una tabla con título que repite su encabezado en cada página. |
| **Portada** | Una página de título para colocar al frente de cualquier paquete. |
| **Informe de gestión** | Una portada y, después, una tabla de resumen para cada sección de los datos, con un gráfico de barras debajo de cada tabla que tiene una columna numérica y una columna de texto. |
| **Etiqueta** | Una etiqueta de 100 × 60 mm para cada fila, con texto y un código de barras. |
| **En blanco** | El tema, un encabezado y una línea que muestra cómo leer un campo. |
| **A partir de los datos de este paso** | Dispone todos los campos de los datos del paso como un primer borrador, en su propia página A4 con márgenes de 2 cm. |

**A partir de los datos de este paso** aparece solo cuando abre el cuadro de diálogo desde un paso, porque lee los orígenes, las variables y las constantes de ese paso.

### Abrir o escribir una plantilla

**Editar plantilla** abre la plantilla que muestra la lista. La primera entrada de la lista **Plantilla de informe** está vacía y muestra *Elegir una plantilla*; las entradas siguientes son las carpetas del repositorio de informes que contienen un `main.typ`. **Escribir una ruta…** abre **Ruta de la plantilla**, donde escribe la carpeta de la plantilla o su archivo principal, como `statement/main.typ`, y selecciona **Usar esta ruta**. Una ruta puede contener variables `{name}`, que se rellenan cuando se ejecuta el paso, por ejemplo `{year}/statement`. Una ruta así no es una sola plantilla, de modo que **Editar plantilla** le pide que edite la carpeta a la que se resuelve.

## El editor

La ventana **Plantilla de informe** contiene sus archivos, los campos del paso, una vista previa y los problemas encontrados.

| Parte | Qué hace |
|---|---|
| **Guardar**, **Historial** | **Guardar** confirma los archivos modificados. [**Historial**](/es/reference/workflow-steps/reports/typst-templates/files-in-git/#historial-comparación-y-restauración) enumera las versiones. |
| **Representación de prueba**, **Enviarme una prueba** | Generan los datos del paso en un PDF que usted descarga, o que se envía por correo solo a usted. |
| **Tema del espacio de trabajo** | Abre el [editor del tema](/es/reference/workflow-steps/reports/typst-templates/workspace-theme/). |
| **Insertar** | Agrega un fragmento en el cursor, que también se abre con Alt+I: **Código QR**, **Código de barras**, **Gráfico** (**Gráfico de barras**, **Gráfico de líneas**, **Gráfico circular**, **Gráfico de anillo** o **Minigráfico**), **Tabla de totales** o **Encabezado y pie de página**. Un fragmento lee los campos del paso cuando tiene alguno; un código toma el primer campo que parece un vínculo o un ID y, si no hay ninguno, el primer campo. |
| **Archivos** | La carpeta de la plantilla, con **Nuevo archivo**, **Cargar imagen** y **Descargar**. También se enumeran los archivos del tema del espacio de trabajo, como *_theme/theme.json (workspace theme)*. **Descargar** ofrece **Plantilla y datos de ejemplo (.zip)**: la carpeta guardada con la biblioteca `plaid/v1` y `sample.json`, de modo que se compila con la herramienta estándar de línea de comandos de Typst. |
| **Campos** | Los orígenes del paso, **Variables** y **Constantes**, con **Buscar campos**. Haga clic en un campo para insertarlo en el cursor. |
| **Vista previa** | Las primeras páginas de la generación, con el selector de filas. *Comprobado con el compilador actual* aparece junto al título cuando la generación no tuvo ningún error, y al pasar el cursor por encima se muestra la versión de Typst. |
| **Problemas y advertencias** | Una línea por cada problema, con su **Clase** (**Error** o **Advertencia**), **Ubicación** y **Mensaje**. Abra una línea para ir a su lugar en el archivo. **Corregir con Weave** actúa sobre el error seleccionado. |

### Corregir con Weave

Seleccione un error en **Problemas y advertencias** y, después, **Corregir con Weave**. Weave recibe el archivo que está en pantalla y el error, y su archivo corregido reemplaza el texto del editor como un solo paso de deshacer, con una nota que explica el cambio. No se guarda nada: revise el cambio y, después, seleccione **Guardar**. El botón funciona solo para un error del archivo que tiene abierto, no para una advertencia, y requiere el permiso que necesita **Guardar**. Si edita el archivo mientras Weave trabaja, su corrección no se aplica. *Weave no está disponible en este espacio de trabajo.* aparece cuando el espacio de trabajo no tiene Weave; cualquier otro fallo, como las funciones de IA desactivadas, un límite de gasto o un error del proveedor, muestra *Weave no pudo corregir este archivo.*

### Vista previa, representación de prueba y Enviarme una prueba

Las tres ejecutan sus ediciones sin guardar y leen la configuración propia del paso tal como está en el formulario, guardada o no.

- La vista previa dibuja hasta las primeras cinco páginas, con *Showing the first 3 of 12 pages.* cuando hay más.
- **Representación de prueba** genera un PDF real y lo descarga. No se escribe nada en una cuenta de documentos.
- **Enviarme una prueba** genera la fila como lo hará el paso y envía el PDF por correo electrónico solo a usted, a la dirección de su cuenta de PlaidCloud. El asunto dice *Test: statement, row 1*, y las advertencias se enumeran en el correo. Sin una dirección de correo electrónico en su cuenta, lo rechaza.

La vista previa, **Representación de prueba** y **Enviarme una prueba** leen las primeras 100 filas de cada tabla y se detienen en el límite de tiempo interactivo de [Fonts, Limits and Warnings](/es/reference/workflow-steps/reports/typst-templates/fonts-limits-and-warnings/#límites). Una ejecución del paso lee todas las filas.

### Guardar

**Guardar** confirma cada archivo modificado como una versión. Se rechaza con *The template changed since you opened it.* cuando alguien guardó la carpeta después de que usted la abriera. La advertencia ofrece entonces **Recargar, conservando mis cambios**, que lee su versión y conserva sus ediciones en el editor. Un guardado contiene como máximo 200 archivos y 5 MB.
