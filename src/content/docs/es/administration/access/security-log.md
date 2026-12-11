---
title: Registro de seguridad
description: Vea quién agregó, modificó, eliminó o consultó miembros, accesos y objetos en su espacio de trabajo, reduzca la lista por categoría, miembro, acción o texto, lea más atrás, abra el detalle de un evento y exporte un período a un archivo CSV.
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/administration/access/security-log.md
---

**Registro de seguridad** enumera quién agregó, modificó, eliminó o consultó miembros, accesos y objetos en su espacio de trabajo, del más reciente al más antiguo y agrupado por día. Ábralo desde **Registro de seguridad**, en **Seguridad**, en el panel lateral de la pestaña **Identidad**.

## Quién Puede Verlo

El Registro de seguridad necesita el permiso `identity.security_log.read`, el mismo que los [Informes de uso](/es/administration/access/usage-reports/#quién-puede-verlo). Sin él, el elemento del panel lateral no se muestra.

El mismo permiso muestra **Eventos de seguridad recientes** en el **Resumen** de Identidad: los cinco eventos más recientes de los últimos 7 días.

## Elegir un Período

El encabezado de la página tiene los períodos **7 días**, **30 días**, **90 días**, **Este año** y **Personalizado…**, y el botón **Actualizar** (flechas circulares).

- **7 días**, **30 días** y **90 días** terminan hoy y empiezan a la medianoche de su primer día, en su zona horaria.
- **Este año** son los últimos 365 días, incluido hoy. Se carga de tres meses en tres meses, del más reciente al más antiguo, y un aviso sobre la lista indica hasta dónde se ha cargado. Un botón con los meses, como **Cargar de junio a agosto**, carga los tres meses anteriores. Para obtener todo el año de una vez, [expórtelo](#exportar-a-un-archivo-csv).
- **Personalizado…** muestra **Desde** y **Hasta**. El período va desde el comienzo del día anterior hasta el final del posterior.

El Registro de seguridad se abre con los últimos 7 días, o con el último de **7 días**, **30 días**, **90 días** y **Este año** que haya elegido. **Actualizar** vuelve a leer el período, y un período elegido con uno de esos cuatro vuelve a extenderse hasta hoy.

La pantalla lee un período de página en página y muestra los eventos a medida que llegan. Hasta que ha leído todo el período, el encabezado de la lista cuenta los eventos *de los días cargados hasta ahora*. Cuando lo ha leído, cuenta los eventos del período, y la nota junto al recuento dice *Más recientes primero · horas en su zona horaria*. Si no se puede cargar una página, la pantalla conserva lo que tiene, indica qué eventos no se pudieron cargar y le permite intentarlo de nuevo.

## Leer Más Atrás

La barra bajo la lista indica hasta dónde ha cargado la pantalla, y *Eso es todo, del … al …* cuando tiene todo el período.

- **Mostrar los 7 días anteriores** agrega los siete días anteriores al período en pantalla, conservando lo que ya está cargado. Se muestra cuando todo el período está cargado, y cuando un período no tiene eventos.
- **Ir a una fecha…** abre un calendario. El día que elija pasa a ser el último de los siete días mostrados, y se borran los filtros.

## Reducir la Lista

Una fila de chips ordena los eventos en categorías: **Todos**, **Miembros y administradores**, **Grupos**, **Acceso y uso compartido**, **Objetos**, **Clientes de API** y **Tablas y datos**. Cada chip cuenta los eventos cargados que dejan los demás filtros, de modo que elegir un chip no cambia los recuentos.

| Chip | De qué tratan sus eventos |
|---|---|
| **Miembros y administradores** | Miembros |
| **Grupos** | Grupos de seguridad |
| **Acceso y uso compartido** | Acceso al proyecto, uso compartido de datos y acceso a almacenes |
| **Clientes de API** | Clientes de API |
| **Tablas y datos** | Tablas, espacios de nombres, clones de tablas, usuarios de Lakehouse, consultas, reinicios de cómputo y restauraciones de tablas |
| **Objetos** | Proyectos, combinaciones de proyectos, agentes, sondeos de agentes, configuraciones de Weave, conexiones de datos, entornos, almacenes, informes de uso, avisos, exportaciones del Registro de seguridad y cualquier otra cosa que registre el registro |

La columna **Qué** indica de qué trata cada evento.

Bajo los chips:

- **Buscar** encuentra texto en el mensaje, en el nombre o el correo electrónico del miembro, o en la clase tal como la registra el registro, como `lakehouse.table`, sin distinguir mayúsculas de minúsculas.
- **Miembro** es **Cualquiera** o uno de los miembros nombrados en los eventos cargados.
- **Acción** es **Cualquier acción**, **Agregado**, **Modificado**, **Eliminado** o **Consultado**.

Los chips, **Buscar**, **Miembro** y **Acción** reducen los eventos ya cargados. Cuando ninguno coincide una vez cargado todo el período, **Borrar filtros** vuelve a mostrarlos todos.

## Leer la Lista

La lista tiene las columnas **Hora**, **Miembro**, **Acción**, **Qué** y **Detalle**. Cada día empieza con su fecha, con *Hoy* o *Ayer* donde corresponde, y su número de eventos. El día en que se detuvo la carga cuenta sus eventos *hasta ahora*. Un evento que realizó una cuenta de servicio la nombra por aquello en cuyo nombre actúa:

- La cuenta de servicio de un proyecto se muestra como el nombre de su proyecto y *(project service account)*, como *Budget (project service account)*. Usa el nombre actual del proyecto.
- La de un agente se muestra como el nombre que tenía el agente cuando se creó y *(agent service account)*.
- El cliente de API de un miembro se muestra como el nombre del cliente y el miembro que lo posee, como *Reporting (API client of Ada Lovelace)*.
- Cualquier otra cuenta de servicio se muestra como el nombre del cliente y *(service account)*.

El archivo CSV nombra las cuentas de servicio del mismo modo. Un miembro o una cuenta de servicio que PlaidCloud no encuentra, como la cuenta de servicio de un proyecto después de eliminarlo definitivamente, se muestra como *Miembro desconocido*, y en el archivo CSV como `User "<id>" - Not Found`.

Cuando un miembro hace la misma acción sobre muchos elementos de una clase dentro del mismo minuto, son una sola fila, como *Se eliminaron 104 tablas*. **Mostrar todos: 104** las enumera debajo, y **Ocultar** las pliega de nuevo.

La lista muestra 300 filas a la vez. **Mostrar 300 filas más**, o las que queden, muestra las siguientes.

## Abrir un Evento

Seleccione una fila para abrir **Detalle del evento**. Para una fila que representa muchos eventos, seleccione una de las filas que muestra **Mostrar todo**.

**Detalle del evento** muestra:

- **Cuándo**: la fecha y la hora en su zona horaria, con la hora en UTC.
- **Miembro**: quién lo hizo, con su correo electrónico si tiene uno. Para un miembro que PlaidCloud no encuentra, se muestra su id.
- **Acción**: la acción y sobre qué se hizo.
- **Detalle**: el mensaje del evento. Un mensaje estructurado se presenta con un valor por línea.

Cuando el evento nombra a un miembro, **Ver los eventos de este miembro**, junto a él, lee solo los eventos de ese miembro para el período en pantalla, con los filtros borrados. Un aviso sobre la lista lo indica, y **Mostrar a todos** vuelve a leer los de todos.

**Copiar como texto** copia el evento al portapapeles. **Mostrar eventos cercanos a esta hora** abre desde el día anterior al evento hasta el día posterior, con los filtros borrados y la fila del evento marcada.

## Exportar a un Archivo CSV

**Exportar**, en el encabezado de la página, abre **Exportar a un archivo** junto a la lista, o sobre ella en una pantalla estrecha.

1. En **Período**, deje **El período en pantalla**, o elija **Elegir fechas…** y establezca **Desde** y **Hasta**.
2. En **Eventos**, elija **Todos los eventos** o **Solo lo que muestran mis filtros**. **Solo lo que muestran mis filtros** está disponible mientras haya elegido un chip distinto de **Todos**, un **Miembro**, una **Acción** o una **Búsqueda**. No está disponible para un miembro que no tiene id en el registro. Mientras **Ver los eventos de este miembro** está activado, **Todos los eventos** pasa a ser todos los eventos de ese miembro, y se agrega **Eventos de todos**.
3. Seleccione **Exportar**.

El archivo contiene los eventos que eligió para todo el período, incluidos los que la pantalla no ha cargado. Puede seguir trabajando mientras se genera, y se descarga cuando está listo. **Cancelar** detiene la exportación. Cuando una exportación se cancela o se detiene antes del final, no se guarda nada, por lo que nunca obtiene un archivo parcial.

Una exportación abarca como máximo 366 días. Un período más largo se rechaza: expórtelo por partes.

El archivo es CSV, con el evento más reciente primero, y con las columnas Time (en UTC), Member, Email, Action, Category, Kind y Message. Action, Category y Kind son tal como los registra el registro, como `update`, `data` y `lakehouse.table`. Una celda que empieza como una fórmula, por ejemplo con `=`, `+`, `-` o `@`, empieza con un apóstrofo, de modo que una hoja de cálculo la muestra como texto. Cada exportación queda registrada a su vez en el Registro de seguridad, con su período y los filtros que tenga.

## Inicios de Sesión y Sesiones

El Registro de seguridad no enumera los inicios de sesión. Los inicios de sesión de cada miembro están en su página en **Miembros**, y las sesiones abiertas ahora están en **Sesiones**. **Abrir Miembros** y **Abrir Sesiones**, bajo la lista, llevan allí cuando puede abrirlos.

## Mediante la API REST y MCP

Ambos puntos de conexión necesitan el permiso `identity.security_log.read`.

| Solicitud | Qué devuelve |
|---|---|
| `GET /rest/v1/identity/log/events` | Los eventos desde ahora, o desde `before`, hasta `since`, del más reciente al más antiguo, de página en página. Cada página lee como máximo 7 días y contiene hasta `limit` eventos, 5000 por defecto y como máximo; los eventos que comparten una marca de tiempo permanecen juntos en una página. Pase el `next` de una página como `before` para la página siguiente. `next` es nulo cuando se alcanza `since`, y `through` indica hasta dónde leyó la página. |
| `GET /rest/v1/identity/log/export` | Los eventos desde `since` hasta `until`, sin incluirlo, como un archivo CSV, del más reciente al más antiguo. Un período de más de 366 días se rechaza. |

Ambos aceptan los filtros `member` (el id de un miembro), `action` (`add`, `update`, `delete` o `view`), `category` (`members`, `groups`, `access`, `objects`, `api_clients` o `data`) y `text` (hasta 200 caracteres, que coincide como lo hace **Buscar**).

La herramienta MCP `identity_log_search` devuelve una página de los eventos más recientes de los últimos `days` (30 de forma predeterminada), o entre `start_date` y `end_date`, 25 salvo que pida más, hasta 100, con `next_cursor` mientras queden eventos más antiguos. Páselo como `cursor` para la página siguiente. Los eventos que comparten una marca de tiempo pueden aparecer de nuevo en la respuesta siguiente.

## Relacionado

- [Administración de miembros](/es/administration/access/member-management/)
- [Informes de uso](/es/administration/access/usage-reports/)
- [Administración de grupos de seguridad](/es/administration/access/managing-security-groups-and-assignments/)
