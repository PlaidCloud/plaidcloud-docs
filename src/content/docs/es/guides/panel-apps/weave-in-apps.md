---
title: Agregar Weave a una aplicación de Panel o de Dash
description: "Permita que quienes abren una aplicación de Panel de servidor o una aplicación de Dash le pregunten a Weave sobre sus datos: el autor agrega un componente, o el shell de Mission Control de la aplicación ya trae Weave integrado como panel lateral, y los editores del proyecto de la aplicación eligen qué puede leer Weave y cuánto se puede usar."
sidebar:
  order: 5
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/guides/panel-apps/weave-in-apps.md
---

Una aplicación de Panel de servidor o una aplicación de Dash puede tener un cuadro de chat de Weave. Quienes la visualizan hacen preguntas sobre los datos de la aplicación en lenguaje natural, y Weave responde con lo que permite el propietario de la aplicación. Lo hacen posible dos personas:

| Quién | Qué hace | Dónde |
|---|---|---|
| El autor de la aplicación | Agrega el cuadro de chat a la aplicación, salvo que la aplicación esté creada con el shell de Mission Control, que lo trae integrado | El código de la aplicación |
| Alguien con acceso de edición al proyecto de la aplicación y con el rol para editar aplicaciones | Activa Weave para la aplicación y elige qué puede leer y cuánto se puede usar | La sección **Weave** de la ventana de edición de la aplicación |

Una aplicación creada con el shell de Mission Control de PlaidCloud no requiere trabajo de su autor: su chat es un panel que ya está ahí. Consulte [Ask Weave en una aplicación creada con el shell de Mission Control](#ask-weave-en-una-aplicación-creada-con-el-shell-de-mission-control).

Weave no responde hasta que el chat está en la aplicación (lo agrega su autor o viene integrado en el shell) y la sección **Weave** de la aplicación está activada. Con la nueva imagen base (Panel 0.11.8 o posterior, Dash 0.3.10 o posterior), el cuadro de chat permanece oculto en una aplicación cuya sección **Weave** está desactivada. Weave en una aplicación es para las aplicaciones de Panel de servidor y las aplicaciones de Dash. Una aplicación que se ejecuta solo en el navegador (WASM) no tiene sección **Weave**, y tampoco la tiene una vista previa de Studio, que no muestra ningún chat: el servidor rechaza la configuración de Weave de una vista previa con *A preview is managed by Studio and cannot use Weave.*

## Ask Weave en una aplicación creada con el shell de Mission Control

El shell de Mission Control es `plaidcloud_panel.shell`, que una aplicación inicia con `serve()` en su `app.py`. Le da a una aplicación **Mission Control**, **Setup** y sus propias páginas, y tiene Ask Weave en cada página como un panel a la derecha. El autor de la aplicación no agrega nada y no debería agregar un segundo chat. Una aplicación que crea su propio diseño con `pcp.App` no está creada con el shell y sigue agregando `WeaveChat`. Una aplicación nueva de Studio parte de `pcp.App`, por lo que también agrega `WeaveChat`. El panel, la conversación restaurada y **New conversation** necesitan la imagen base de Panel 0.12.4 o posterior, y el logotipo de Weave en el botón necesita la 0.12.5.

- **Abrirlo.** Haga clic en el logotipo de Weave del encabezado de la aplicación, o pulse **Ctrl+J** (**Cmd+J** en un Mac), para abrir el panel **Ask Weave**. El cursor pasa al cuadro donde escribe. Pulse las mismas teclas, o haga clic en el logotipo, para cerrarlo. **Mission Control** no tiene tarjeta **Ask Weave**.
- **Donde Weave está desactivado.** El botón y el panel no aparecen, y Ctrl+J o Cmd+J hace lo que hace su navegador. Active Weave como se describe en [Activar Weave para la aplicación](#activar-weave-para-la-aplicación).
- **Su tamaño.** El panel mide 400 píxeles de ancho. En una ventana de más de 1100 píxeles de ancho desplaza la página a un lado. Con 1100 píxeles de ancho o menos cubre la página, **Esc** o un clic fuera de él lo cierra, y no puede usar la página ni el menú de la izquierda que quedan detrás mientras está abierto. Con 768 píxeles o menos es una hoja del ancho completo de la ventana, que se cierra de las mismas formas.
- **Dónde se abre.** El panel empieza cerrado. En una pantalla de más de 768 píxeles de ancho se vuelve a abrir como usted lo dejó, lo que PlaidCloud guarda para cada persona en esa aplicación. En un teléfono siempre empieza cerrado.
- **Su última conversación.** Cuando vuelve a abrir la aplicación, el panel muestra su última conversación en esa aplicación, hasta sus últimos 20 mensajes, y una respuesta que aún se estaba escribiendo continúa. Es solo su propia conversación en esa aplicación, y solo después de que haya aceptado el aviso sobre cómo usa Weave sus datos. Se recuerda durante 90 días después de su última pregunta en la aplicación. Si la aplicación se ha movido desde entonces a otro proyecto, o usted eliminó la conversación desde el chat de Weave en el propio PlaidCloud, no vuelve. Sus respuestas vuelven como texto, sin sus fuentes ni consultas.
- **Empezar de nuevo.** El botón de icono **New conversation** del encabezado del panel borra la conversación, y su siguiente pregunta inicia una nueva. Una conversación que borró no vuelve cuando abre la aplicación otra vez. El botón no hace nada mientras Weave aún responde a su última pregunta, y lo indica; tampoco hace nada mientras el aviso sobre cómo usa Weave sus datos espera a ser aceptado, ni cuando el chat no se puede usar.
- **Cambiar de página.** La conversación pertenece al panel, no a una página, por lo que permanece cuando va a otra página, cuando pulsa **Refresh** y cuando termina una ejecución. Cada pregunta indica a Weave en qué página está usted.
- **Impresión.** El botón y el panel no se imprimen.

Los botones y mensajes propios del panel están en alemán o en francés cuando lo pide el idioma del navegador del espectador, como en [Qué ven los espectadores](#qué-ven-los-espectadores). Una aplicación de Dash no cambia por nada de esto.

## Agregar el chat a una aplicación de Panel

El cuadro de chat es `WeaveChat`, del módulo `plaidcloud_panel.weave` de la imagen base de Panel (versión 0.11.6 o posterior; el selector de modelo necesita la 0.11.7 o posterior, que el cuadro se oculte por sí mismo donde Weave está desactivado necesita la 0.11.8, el icono de copia de la respuesta necesita la 0.11.9, y que la flecha de envío permanezca deshabilitada después de una respuesta mientras el cuadro está vacío, el mensaje para un espectador sin acceso a los datos y el nombre del icono de copia en alemán y en francés necesitan la 0.11.11). Una aplicación que no importa el módulo no cambia, y tampoco una creada con el [shell de Mission Control](#ask-weave-en-una-aplicación-creada-con-el-shell-de-mission-control), donde el chat ya está en el panel.

```python
import panel as pn
import plaidcloud_panel.weave as weave

pn.extension()

region = pn.widgets.Select(name="Region", options=["East", "West"])
chat = weave.WeaveChat(app_view=lambda: {"filters": {"region": region.value}})

pn.Row(region, chat).servable()
```

- `app_view` es opcional: un diccionario, o una función que devuelve uno, que indica lo que está viendo el espectador. Consulte [Indicar a Weave lo que ve el espectador](#indicar-a-weave-lo-que-ve-el-espectador).
- `title`, si lo establece, es un encabezado sobre la conversación. No hay ninguno de forma predeterminada.
- `inline=True` hace que el cuadro ocupe todo su contenedor. Sin él, el cuadro mide 420 píxeles de ancho y 600 de alto.
- `widgets` reemplaza la fila de entrada del cuadro. Una aplicación que pasa sus propios `widgets` no tiene selector de modelo, sea cual sea lo que permita la configuración de la aplicación. Consulte [Modelos premium](#modelos-premium).

Cree el chat una sola vez por página, en el script de la aplicación. Un segundo `WeaveChat` en la misma página es un segundo cuadro de chat en una misma aplicación.

Con la imagen base 0.12.4 o posterior, un `WeaveChat` que usted mismo coloca también muestra la última conversación del espectador en la aplicación cuando se abre la página, con las mismas condiciones que en el [panel](#ask-weave-en-una-aplicación-creada-con-el-shell-de-mission-control). No tiene botón **New conversation** propio; puede llamar a `new_conversation()` del chat desde un botón suyo.

## Agregar el chat a una aplicación de Dash

El cuadro de chat es `weave_chat`, del módulo `plaidcloud_dash_weave` de la imagen base de Dash (versión 0.3.8 o posterior; el selector de modelo y el botón de copia necesitan la 0.3.9 o posterior, que incluye Dash 3.4 o posterior; que el cuadro se oculte por sí mismo donde Weave está desactivado necesita la 0.3.10, que el botón de envío permanezca abajo a la derecha necesita la 0.3.11, y el mensaje para un espectador sin acceso a los datos necesita la 0.3.12). Desde la 0.3.9, el chat necesita Dash 3.4 o posterior, por lo que una aplicación que fija Dash por debajo de la 3.4 en sus propios requisitos debe quitar esa fijación. Llámelo una sola vez, cuando se importe el módulo de la aplicación: registra callbacks de Dash, por lo que una segunda llamada con el mismo id los duplicaría.

```python
from dash import Dash, dcc, html
import plaidcloud_dash_weave as weave

app = Dash(__name__)
server = app.server

app.layout = html.Div([
    dcc.Store(id="view"),
    # your components, which write what the viewer is looking at to the "view" Store
    weave.weave_chat("weave", app_view_store="view"),
])
```

- El primer argumento es el id del cuadro de chat.
- `app_view_store` es opcional: el id de un `dcc.Store` que contiene lo que está viendo el espectador. Consulte [Indicar a Weave lo que ve el espectador](#indicar-a-weave-lo-que-ve-el-espectador). Una fecha en el Store ya debe ser texto.
- La página conserva solo los últimos 20 mensajes de la conversación.

## Incorporar la nueva imagen base

Una aplicación obtiene `WeaveChat`, `weave_chat` y el panel Ask Weave del shell de Mission Control de su imagen base, por lo que una aplicación compilada sobre una imagen anterior necesita una compilación sobre la nueva. Haga push a la rama de la aplicación o haga clic en el icono **Recompilar** de su fila. Una aplicación toma la imagen base actual de la plataforma la próxima vez que se compila o se publica; una aplicación en ejecución no se recompila por ello. Consulte [Uso de una aplicación de Panel](/es/guides/panel-apps/using/#recompilar-una-aplicación-de-servidor) y [Uso de una aplicación de Dash](/es/guides/dash-apps/using/#recompilar-una-aplicación-de-dash).

## Indicar a Weave lo que ve el espectador

La vista es solo una pista, para que “esta región” o “las filas seleccionadas” signifique algo. Tiene tres partes opcionales:

- `tab`: el nombre de la pestaña o la página en la que está el espectador.
- `filters`: el nombre de cada filtro y su valor, o su lista de valores.
- `selection`: una lista de los valores que ha seleccionado el espectador.

Un valor es texto, un número, un booleano o nada. En una aplicación de Panel también sirven una fecha o una hora, y también los valores de NumPy y pandas y los decimales. En una aplicación de Dash, una fecha ya debe ser texto. Cualquier otra cosa se omite, con una advertencia en el registro de la aplicación.

Limite la vista a lo que necesita una pregunta. Weave conserva solo una cantidad limitada de ella: el texto largo se corta, y también una lista larga de filtros y una lista larga de valores. Una vista demasiado grande se rechaza, y el chat indica al espectador que avise al autor de la aplicación.

Si la función que devuelve la vista genera un error, la pregunta se envía sin la vista.

## Activar Weave para la aplicación

Weave está desactivado para una aplicación hasta que alguien con acceso de edición a su proyecto y con el rol para editar aplicaciones lo activa. La configuración pertenece a una aplicación que ya existe, por lo que primero publique la aplicación y asígnela a un proyecto. Una aplicación que no pertenece a ningún proyecto no puede usar Weave.

Una aplicación instalada desde el [Catálogo de aplicaciones](/es/guides/projects/app-catalog/#qué-hace-la-instalación) llega con Weave activado cuando su paquete incluye la configuración de Weave del publicador, salvo los límites. Una versión publicada antes de que los paquetes la incluyeran se instala con Weave desactivado. Weave también sigue desactivado cuando no queda nada de esa configuración una vez hecha coincidir con la del propio proyecto nuevo, o cuando la instalación avisa de que no pudo activar Weave. Los pasos siguientes la cambian.

1. Abra **Aplicaciones** y haga clic en el icono de **lápiz** de la fila de la aplicación.
2. En la sección **Weave**, marque **Permitir que los espectadores pregunten a Weave sobre esta aplicación**.
3. Elija qué puede leer Weave y establezca los límites, como se describe a continuación.
4. Haga clic en **Guardar configuración de Weave**. La sección indica *Configuración de Weave guardada.*

La sección se guarda por separado. **Actualizar** no la guarda ni recompila la aplicación por ella, y **Actualizar** se rechaza con *La configuración de Weave tiene cambios sin guardar. Guárdelos primero.* hasta que guarde o deshaga sus ediciones.

Para desactivar Weave, desmarque la casilla y guarde. Esto también borra la configuración de Weave de la aplicación.

Mover la aplicación a otro proyecto, con el icono de lápiz y regla (Asignar a proyecto…) de su fila en **Aplicaciones**, también desactiva Weave y borra su configuración. Vuelva a activarlo para el nuevo proyecto.

### Quién puede cambiar la configuración

Solo alguien con acceso de edición al proyecto de la aplicación y con el rol para editar aplicaciones puede ver y cambiar la configuración, y solo mientras el proyecto no esté bloqueado ni en la papelera. La configuración de Weave de la aplicación se envía únicamente a esa persona. Para todos los demás, la sección **Weave** está oculta.

El bloqueo propio de la aplicación no afecta a la sección. Una aplicación de servidor o de Dash bloqueada se abre en modo de solo lectura desde su icono de **lápiz**, y quien puede cambiar su configuración de Weave aún puede guardarla. Solo esa persona ve *Los ajustes de Weave se guardan por separado y el bloqueo no los afecta.* Consulte [Bloquear una aplicación](/es/guides/panel-apps/using/#bloquear-una-aplicación).

### Qué puede leer Weave

| Campo | Qué establece |
|---|---|
| **Finalidad** | Para qué sirve la aplicación, en un máximo de 500 caracteres. Weave rechaza una pregunta que no tenga nada que ver con ella, ni con las tablas, métricas y rutas de análisis que contiene la aplicación. |
| **Rutas de análisis** | Las rutas de análisis del proyecto que Weave puede usar. La tabla de cada ruta también está dentro del alcance. |
| **Tablas** | Más tablas del proyecto que Weave puede leer. |
| **Métricas** | Las métricas del proyecto que Weave puede usar. Déjela vacía para permitir todas las métricas que leen solo las tablas dentro del alcance. Una métrica basada en otras métricas cuenta solo cuando estas también están dentro del alcance. |

Cada lista contiene como máximo 100 elementos. Las listas muestran el proyecto propio de la aplicación: no se puede agregar una tabla, métrica o ruta de otro proyecto. Cada lista se abre con un campo de filtro: escriba para reducirla a los elementos cuyo nombre contiene su texto y luego haga clic en un elemento para agregarlo o quitarlo. Al hacer clic solo cambia ese elemento, y los elementos que oculta el filtro conservan su selección.

El alcance solo restringe. Cada espectador sigue viendo únicamente lo que permiten su propio acceso al proyecto y la seguridad a nivel de fila, y nada de lo que se establece aquí lo amplía. Weave en una aplicación puede leer y consultar datos, y no cambia nada. Weave no puede ejecutar su propia consulta sobre una tabla fuera del alcance, ni describirla. Una métrica que usted elija puede leer sus propias tablas.

Un elemento guardado que se eliminó más tarde, o que se movió fuera del proyecto, ya no se ofrece a Weave. Un elemento que usted no puede ver (uno que su acceso oculta, o que se eliminó o se movió después) permanece guardado, y la sección indica cuántos hay (por ejemplo, *Se conserva 1 elemento guardado que no puede ver.*). Una lista que su rol no puede leer aparece deshabilitada y vacía, con la información sobre herramientas *Su rol no puede listarlos. Los elementos guardados se conservan.* Todo lo guardado en ella permanece guardado.

### Mensajes iniciales

**Preguntas iniciales (hasta 6)** son las preguntas que ofrece el chat como botones: hasta seis, de 120 caracteres como máximo cada una. **Sugerir a partir de los datos** rellena los campos vacíos con las preguntas iniciales del resumen de Data Foundation del proyecto, y omite las que superan los 120 caracteres y las que ya están en un campo. Cuando todos los campos están rellenos, indica *Todas las preguntas iniciales están completas. Borre una para obtener una sugerencia.* Un proyecto sin resumen, o con un resumen sin preguntas iniciales, indica *Este proyecto no tiene preguntas sugeridas.*

### Límites

Ambos límites son opcionales, y uno en blanco deja en vigor los límites propios del espacio de trabajo. Un valor solo puede mantener la aplicación por debajo de ellos.

| Campo | Límite |
|---|---|
| **Preguntas por espectador por hora** | Un número entero de 1 a 30. 30 es lo máximo que cualquier persona puede preguntar a Weave en una hora desde las aplicaciones y la aplicación móvil en conjunto, por lo que las preguntas de un espectador en todas ellas comparten ese máximo. |
| **Presupuesto mensual de esta aplicación (USD)** | Un importe positivo, como máximo el límite mensual de IA del espacio de trabajo, si lo tiene. Cuando el espacio de trabajo puede usar modelos premium, el máximo es ese límite más su presupuesto premium. Se cuenta por mes natural en UTC, y una respuesta premium cuenta por lo que se cobra al espacio de trabajo. |

Un espectador que alcanza el límite por hora propio de la aplicación ve *You've reached the hourly limit for Weave questions in this app. Try again later.* Un espectador que alcanza el límite compartido de 30 preguntas por hora ve *You've reached the hourly limit for Weave questions. Try again later.* Una aplicación que ha agotado su presupuesto mensual informa a sus espectadores: *Weave is paused for this app this month. Contact the app's owner.*

### Modelos premium

PlaidCloud todavía no ofrece modelos premium, por lo que ningún espectador ve un selector hasta que los ofrezca. Consulte [Modelos de IA](/es/guides/ai-assistant/weave-ai-models/).

**Los visualizadores pueden elegir un modelo premium** está marcada para una aplicación hasta que usted la desmarque. Mientras está marcada, un espectador que puede usar un modelo premium puede elegirlo para una pregunta, como se describe en [Qué ven los espectadores](#qué-ven-los-espectadores). Desmárquela y guarde, y los espectadores de la aplicación obtienen solo el modelo incluido de Weave, sea cual sea lo que pidan.

El uso premium en una aplicación cuenta para el presupuesto premium del espacio de trabajo, establecido en [Modelos de IA](/es/guides/ai-assistant/weave-ai-models/), y para el presupuesto mensual de esta aplicación. La nota bajo la casilla que lo indica se muestra solo mientras la casilla está marcada. Un espectador ve solo los modelos que tiene permitido usar, por lo que un espacio de trabajo sin modelos premium, o un espectador sin ninguno activado, no muestra selector en ningún caso. Tampoco lo muestra un espacio de trabajo cuya autorización de facturación premium falta o no corresponde a los términos y precios vigentes de PlaidCloud.

## Qué ven los espectadores

Cualquier persona con sesión iniciada que sea miembro del proyecto de la aplicación y tenga el permiso `analyze.connection.read` puede preguntar a Weave en ella. El chat la recibe con la finalidad de la aplicación y sus mensajes iniciales. Un miembro sin ese permiso ve en su lugar *You don't have access to the data behind Weave in this app. Ask the app owner.*; con una imagen base anterior a Panel 0.11.11 o Dash 0.3.12 ve *Something went wrong. Try again.* o *Weave didn't load. Reload the page to try again.*

Con la imagen base rediseñada (Panel 0.11.9 o posterior, Dash 0.3.11 o posterior), el chat tiene el aspecto de un panel de chat sencillo. Las preguntas del espectador aparecen en una burbuja gris a la derecha, y las respuestas de Weave ocupan todo el ancho. El cuadro donde escribe el espectador tiene la flecha de envío dentro, abajo a la derecha, y las preguntas iniciales aparecen sobre él como píldoras. En una aplicación de Panel (0.11.11 o posterior) la flecha permanece deshabilitada mientras el cuadro está vacío, también justo después de una respuesta. Una aplicación de Panel que pasa sus propios `widgets` conserva la fila de entrada propia de Panel.

Los botones y mensajes propios del chat, citados en esta página, están en inglés. La excepción es una aplicación de Panel, donde aparecen en alemán o en francés cuando lo pide el idioma del navegador del espectador, o `?lang=de` o `?lang=fr` en la URL de la página. El chat de una aplicación de Dash siempre está en inglés.

- **Antes de la primera pregunta.** A menos que ya lo hayan aceptado, por ejemplo en la aplicación móvil, el chat muestra el aviso sobre cómo usa Weave sus datos, con un botón **Accept**. Un espectador lo acepta una vez por cada versión del aviso. Consulte [Cómo usa Weave sus datos](/es/guides/ai-assistant/weave-data-use/).
- **Mientras Weave trabaja.** El cuadro muestra su progreso y un botón **Stop waiting**. Weave sigue ejecutando esa pregunta hasta unos 250 segundos, por lo que la pregunta siguiente puede encontrarse con *Weave is busy. Try again in a moment.*
- **La respuesta.** Enumera sus fuentes y cuándo se actualizaron los datos por última vez, y **Show query** muestra cada consulta que ejecutó Weave. Un icono de copia en la respuesta copia su texto: en una aplicación de Panel como Markdown, en una aplicación de Dash tal como se muestra. Con el teclado se llega a él con Tab, y se pulsa con Intro o Espacio. En una aplicación de Dash, su información sobre herramientas y su nombre para lectores de pantalla cambian a **Copied** durante unos dos segundos después. En una aplicación de Panel (0.11.11 o posterior), su información sobre herramientas y su nombre para lectores de pantalla están en alemán o en francés cuando lo está el chat.
- **Elegir un modelo.** Cuando la aplicación lo permite y el espacio de trabajo tiene modelos premium que el espectador puede usar, un selector en el cuadro donde escribe los enumera después de **Default**, que es el modelo incluido de Weave. La elección acompaña a cada pregunta. Un espectador sin ningún modelo que elegir no ve selector.
- **Cuando no se ejecutó el modelo elegido.** Weave responde con el modelo incluido y un aviso sobre la respuesta explica el motivo, por ejemplo *The workspace's premium AI budget for this month is used, so Weave used the included model. A workspace administrator can raise the budget.*
- **Desactivado.** Si un administrador del espacio de trabajo ha desactivado el chat de Weave en [Funciones de IA](/es/guides/ai-assistant/weave-ai-features/), el cuadro indica *Weave is turned off for this workspace.*
- **Fuera de tema.** Weave responde *That's outside what this app's Weave can help with.* y, si la aplicación tiene preguntas iniciales, las enumera después de *Try asking, for example:*.

## Ver cómo se usa una aplicación

Una vez activado Weave, la sección **Weave** muestra una línea como *Últimos 30 días: 12 preguntas, 2 rechazadas. Este mes: 0,84 USD gastados.* encima de **Guardar configuración de Weave**. Las preguntas son las que Weave respondió. Una pregunta rechazada es una que Weave desestimó por no estar relacionada con la aplicación, y solo se cuenta aquí, de modo que esa línea significa 12 respondidas y 2 rechazadas. El gasto corresponde al mes natural en UTC, el mes al que se ciñe el presupuesto mensual.

El informe de actividad del espacio de trabajo enumera cada pregunta respondida que hizo un miembro como **Asked Weave in an app**, con el nombre de la aplicación, y no enumera las rechazadas. Consulte el paso [Get Workspace Usage](/es/reference/workflow-steps/general/get-workspace-usage/).

## Pasos siguientes

- [Lectura de datos y el usuario con sesión iniciada](/es/guides/panel-apps/accessing-data/): cómo una aplicación de Panel lee los datos como su espectador.
- [Lectura de datos y el usuario con sesión iniciada en una aplicación de Dash](/es/guides/dash-apps/accessing-data/): lo mismo para Dash.
- [Uso de una aplicación de Panel](/es/guides/panel-apps/using/): estado de compilación, bloqueo y edición de una aplicación.
