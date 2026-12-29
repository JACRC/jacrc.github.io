# JACRC Setup — punto de continuación (15/12/2026)

## Versión oficial vigente (29/12/2026)
V0.12, aprobada por Javier para publicación como versión definitiva por ahora, a la espera de comentarios externos. URL: https://jacrc.github.io/setup-v012/ . Conserva la instalación previamente confirmada en su Pixel; iPhone/iPad y la instalación como app en ordenador siguen pendientes de prueba física.

## Versión estable histórica
V0.9, validada por Javier en Pixel. Editor anterior publicado en setup/index.html, hoy redirigido a V0.12. Commit de V0.9: 1860e5b2c3e463c222a309fadded5ee035da2a2e.

## Objetivo
Aplicación web multimarca, independiente, sin instalación obligatoria ni registro. Máxima sencillez. Conservar dibujos originales de fabricante. Garaje común futuro con otras aplicaciones JACRC, identificador único por coche y apodo opcional. Datos personales locales; sincronización entre dispositivos no implementada.

## Funciones validadas por usuario
Garaje, selección de coche, nuevo setup desde fábrica, recuperar setup, edición de campos de texto (piloto, circuito, prueba, etc.) y selecciones gráficas, original naranja y modificaciones cian, guardar sin destruir original. Comentarios libres opcionales al final de hoja, guardados con setup. Protección táctil contra zoom y desplazamiento accidental, con botones +/- conservados. Usuario confirma funcionamiento general de V0.9; compatibilidad en otros teléfonos no verificada.

## Biblioteca inicial
XB4 2025 Carpet y Dirt: una plantilla editable compartida y dos conjuntos de valores integrados en index.html. PDF editable original: xb4_2025_set_up_sheet_editable.pdf; originales de fábrica: xb4_25_basic_carpet.pdf y xb4_25_basic_dirt.pdf (no editables). Los tres fueron enviados a ChatGPT y están en su biblioteca. No publicar los PDF originales hasta decidir distribución. Los valores extraídos aún requieren cotejo exhaustivo visual con originales; no afirmar validación completa de todos los valores.
Actualmente el usuario importa una vez la plantilla si falla descarga XRAY; CacheStorage permite reutilizarla automáticamente para Carpet/Dirt. El objetivo pendiente es eliminar incluso esa primera importación alojando plantilla en setup/templates/ cuando se pueda transferir el binario. No bloquear otras mejoras por esto.
Almacenamiento: localStorage jacrc:garage:v1 y jacrc:setups:<id>; CacheStorage jacrc-pdfs-v1. No borrar datos al actualizar.

## Decisiones y pendientes
- No rediseñar editor ni investigar de nuevo la base de datos XRAY ahora. Automatización de incorporación de modelos se estudiará después.
- Ampliar XRAY XB2/XB4 2024–2027 Carpet/Dirt; otros fabricantes posteriormente, con procedimientos de incorporación independientes.
- Icono JACRC aprobado (fondo azul oscuro, buggy/hoja cian y detalles naranja), aún no incorporado.
- Botón Salir actualmente muestra Volver a entrar; usuario decide dejarlo así por ahora. Limitación del navegador para cerrar pestañas.
- No hay cambios adicionales solicitados. Continuar desde V0.9 cuando Javier lo indique.
- Probar compatibilidad táctil en Android/iOS y otros navegadores cuando sea posible.


## Actualización 28/12/2026 — ampliación de V0.11 PRUEBAS

La V0.11 de pruebas se mantiene en `setup/pruebas.html`, con garaje y reglajes de pruebas conservados. Se amplía únicamente el catálogo central: de 7 a 9 entradas de modelo/año y de 19 a 21 reglajes de fábrica. Las siete entradas anteriores no se modifican. Las variantes se distinguen en el selector de modelo para no alterar la clave existente marca:modelo:año.

| Modelo | Año | Campos editables | Reglaje básico |
|---|---:|---:|---:|
| XB8E PIVOT BALL | 2024 | 417 | 107 valores (35 texto, 72 marcas) |
| XB8E C-HUB | 2024 | 400 | 101 valores (34 texto, 67 marcas) |

- Fuentes oficiales: [Pivot Ball editable](https://teamxray.com/downloads/37/xb8e_2024_set_up_sheet_pb_editable.pdf), [básico](https://teamxray.com/downloads/96/xb8e_2024_set_up_sheet_pb_basic.pdf); [C-Hub editable](https://teamxray.com/downloads/82/xb8e_2023_set_up_sheet_c_hub_editable.pdf), [básico](https://teamxray.com/downloads/47/xb8e_2024_set_up_sheet_c_hub_basic.pdf). El archivo editable C-Hub lleva 2023 en la URL, pero el encabezado del PDF dice XB8E’24 C-HUB y figura en la página oficial de 2024. Las dos plantillas se conservan sin modificación y con huella SHA-256. Los reglajes básicos no son editables; sus valores se extrajeron y se cotejaron visualmente sobre las plantillas. Se conservaron los campos que XRAY dejó en blanco.
- Validación técnica realizada: PDF.js leyó las dos plantillas, todos los identificadores y tipos coinciden; apertura simulada de los 21 reglajes; ambos XB8E admiten hoja en blanco, edición, guardado y recuperación en prueba de lógica con PDF real (renderizado de interfaz sustituido en la prueba). Pendiente la comprobación física del usuario en el Pixel y PC.
- No se asigna una superficie específica al reglaje básico porque XRAY no la indica. Se conserva el selector habitual de superficie del garaje. Las hojas se alojan provisionalmente en la biblioteca de pruebas JACRC conforme al criterio acordado anteriormente; sigue pendiente autorización del fabricante para distribución definitiva.

## Actualización 28/12/2026 — XB8E 2025 Pivot Ball

Se añade el año 2025 de XB8E PIVOT BALL al selector existente: catálogo de 10 entradas de modelo/año y 22 reglajes de fábrica. No se cambian las nueve entradas anteriores ni el editor V0.11. La página oficial de 2025 solo lista hojas Pivot Ball; no se añade una hipotética variante C-Hub para este año.

- Fuentes oficiales: [hoja en blanco](https://teamxray.com/downloads/70/xb8e_2025_set_up_sheet_pb.pdf), [básico](https://teamxray.com/downloads/20/xb8e_2025_set_up_sheet_pb_basic.pdf), [editable original](https://teamxray.com/downloads/50/xb8e_2025_set_up_sheet_pb_editable.pdf). El original editable tiene 424 campos de reglaje y un botón Reset; carece de campos sobre las dos casillas BALL-JOINTS (GRAPHITE/KIT), aunque el básico marca KIT.
- Corrección JACRC: se conserva el PDF original como prefijo íntegro, y se añade mediante actualización incremental exclusivamente un campo radio con dos widgets (Graphite 2341R, Kit 2342R) en las coordenadas de las casillas impresas. No se alteran los campos o dibujos originales, ni su numeración. Se publica la copia adaptada con nombre diferenciado: xb8e_2025_pb_editable_jacrc.pdf. SHA-256 del original: 4f97dc6cd6f5c1ad93a9d8aed35b96fd6900e46b04c92c0b1ab388c7f25d7a5b. La copia adaptada se identifica en el catálogo por su propia huella.
- Resultado: 426 campos de reglaje y 104 valores de fábrica (32 textos y 72 marcas), con KIT seleccionado. Los espacios que XRAY dejó sin rellenar se conservan. Se cotejó visualmente la hoja reconstruida con el básico de XRAY y se verificó la coincidencia del fondo sin anotaciones píxel a píxel antes y después de la corrección.
- Pruebas: PDF.js validó los 22 presets; apertura automática, edición, guardado y recuperación simulados con los PDF reales (renderizado de interfaz sustituido en la prueba). Prueba específica confirma exclusión mutua entre Kit y Graphite. Sigue pendiente prueba del usuario en el Pixel y PC. La distribución definitiva de hojas del fabricante sigue pendiente del acuerdo con XRAY.

## Actualización 28/12/2026 — XB8E 2026 Pivot Ball

Se añade el año 2026 al modelo XB8E PIVOT BALL del garaje: 11 entradas de modelo/año y 23 reglajes de fábrica. Se mantienen intactos el editor V0.11 y las 10 entradas anteriores. La página oficial de 2026 no lista una variante C-Hub.

- Fuentes oficiales: [hoja en blanco](https://teamxray.com/downloads/32/xb8e_2026_set_up_sheet.pdf), [básico](https://teamxray.com/downloads/13/xb8e_2026_set_up_sheet_pb_basic.pdf), [editable original](https://teamxray.com/downloads/57/xb8e_2026_set_up_sheet_pb_editable.pdf). El básico y el editable tienen 442 widgets (367 casillas, 74 textos y un botón Reset). Coinciden todos los nombres, tipos y estados activos por posición. En 20 widgets de RF el editable está mejor alineado con los dibujos que el básico, por lo que conservamos sus coordenadas.
- Única adaptación JACRC: se reduce el ancho del campo de longitud del cardán posterior para no solapar la unidad impresa /mm, empleando el rectángulo de la hoja básica. Se guarda como xb8e_2026_pb_editable_jacrc.pdf mediante actualización incremental; el PDF original se conserva íntegro como prefijo, sin cambiar otros widgets ni identificadores. Se verificó el fondo original píxel a píxel.
- 441 campos utilizables y 110 valores de fábrica (34 textos y 76 marcas). Extraídos directamente del formulario básico: estados visuales /AS y textos, sin alertas; cotejo visual con reconstrucción de los reglajes en la plantilla. Se mantienen en blanco los campos no rellenados por XRAY y se usa superficie General, ya que el básico no indica una superficie.
- Pruebas: PDF.js validó los identificadores y tipos de los 23 presets y las huellas SHA-256 de todas las plantillas. La lógica del editor V0.11 abrió los 23 reglajes, y comprobó hoja en blanco, edición, guardado y recuperación de los cuatro XB8E, con PDFs reales y renderizado de interfaz sustituido en la prueba. Pendiente comprobación física del usuario en el Pixel y PC. Se conserva la publicación provisional acordada, pendiente de autorización definitiva de distribución del fabricante.

## Actualización 28/12/2026 — YOKOMO SO 3.0 (2WD 1/10)

Primera marca distinta de XRAY incorporada a JACRC Setup: YOKOMO / SO 3.0 / 2024. El año es el de la presentación oficial del modelo (17/12/2024), no una edición anual diferenciada: [publicación de Yokomo](https://teamyokomo.com/topics/15254/). Se mantiene el selector de superficie habitual. Por decisión expresa de Javier, solamente se incluye la hoja oficial vacía: no se incluyen reglajes de pilotos, ni se presenta un reglaje de competición como básico de fábrica. El catálogo queda con 12 entradas de modelo/año y los mismos 23 reglajes XRAY anteriores, sin modificaciones.

- Fuente: [SO3.0 Setting Sheet Blank Editable](https://www.teamyokomo.com/cdn/shop/files/SO3.0_Setting_Sheet_Blank_Editable.pdf?v=3671134115355082675). PDF original intacto de una página, 302 campos (219 radios, 21 casillas independientes, 62 textos); todos sin rellenar. SHA-256: 352e73214f09b0c7c5bdff50e08beaec5f2c5d72f86acbd62e0852b1b2c54339. Se publica como biblioteca/yokomo/so3_0_editable.pdf.
- Único cambio en el editor V0.11: suministrar a PDF.js 4.10.38 la URL de sus CMaps comprimidos oficiales del mismo CDN y versión. Sin ellos no se visualizan las etiquetas en fuentes japonesas incrustadas en la hoja. Se comprobó el renderizado PDF.js 4.10.38 con CMaps y la disponibilidad/compatibilidad CORS del recurso; el dibujo y las etiquetas se ven correctamente. No se altera el PDF, la estructura del garaje ni los reglajes guardados.
- Validación: se comprobaron todos los identificadores y tipos de los 23 presets XRAY, y la lógica real del editor con PDF.js 4.10.38: selector de marca/modelo/año, garaje previo conservado, menú exclusivamente hoja en blanco para Yokomo, apertura de los 302 campos, exclusión entre opciones de un grupo radio, casilla independiente, edición de texto, guardado y recuperación. El renderizado del PDF se comprobó separadamente; no ha sido posible lanzar Chromium local para verificar la interfaz táctil completa. Pendiente prueba del usuario en el Pixel y PC.
- Configuración provisional de la biblioteca de pruebas; pendiente autorización definitiva de distribución del fabricante.

## Actualización 28/12/2026 — YOKOMO SO 2.0 (2WD 1/10)

Se incorpora YOKOMO / SO 2.0 / 2023, año de [presentación oficial del fabricante (15/08/2023)](https://teamyokomo.com/topics/14050/). 13 combinaciones de modelo/año y los mismos 23 reglajes XRAY anteriores. Sin cambios en las 12 entradas anteriores, los datos del garaje ni el editor V0.11.

- Fuente: [SO2.0 Setting Sheet Blank Editable](https://www.teamyokomo.com/cdn/shop/files/SO2.0_Setting_Sheet_Blank_Editable.pdf?v=11824485490915838927), PDF oficial de una página, 296 campos (212 radios, 23 casillas independientes, 61 textos), todos vacíos. Original íntegro, SHA-256 9b88c729e420841c356728b2dc984df131a2885b87717070b504acc189935314, publicado como biblioteca/yokomo/so2_0_editable.pdf.
- Se ha consultado la [biblioteca oficial de Yokomo](https://www.teamyokomo.com/en/pages/documents?q=SO2.0) y el [manual de montaje oficial completo de 36 páginas](https://www.teamyokomo.com/cdn/shop/files/SO2.0_Instruction_Manual.pdf?v=8894613460747197373). No se ha localizado hoja de reglaje básico de fábrica completa e identificada como tal. Solo se incluye la plantilla vacía conforme al criterio aprobado por Javier; no se incorporan fichas de pilotos ni valores supuestos.
- Pruebas: diagramas y etiquetas renderizados correctamente en PDF.js 4.10.38 con CMaps existentes; comprobación lógica de selector, apertura de plantilla vacía, 296 campos, radio exclusivo, casilla independiente, edición de texto, guardado y recuperación. Se verificaron los 23 presets anteriores y el funcionamiento del SO 3.0. Pendiente prueba física del usuario en el Pixel y PC.
- Publicación en biblioteca de pruebas conforme al criterio previo; pendiente autorización definitiva de distribución del fabricante.


## Actualización 28/12/2026 — TEAM ASSOCIATED (1/10)

Se añaden ASSOCIATED / RC10B84.1 / 2026 (4WD, Kit Carpet), RC10B7.1D / 2026 (2WD, Kit Dirt) y RC10B7.1 / 2026 (2WD, Kit Carpet). Se excluye RC10T6.2 por indicación expresa de Javier. Total: 16 combinaciones modelo/año y 26 reglajes de fábrica; se conservan intactas las 13 entradas anteriores.

- Plantillas originales oficiales y editables, sin modificaciones: [B84.1 (15/12/2026)](https://img2c.associatedelectrics.com/pdf/cars_and_trucks/RC10B84.1/Team_Kit/RC10B841_Editable_Setup_Sheet_WEB_12_15_2026.pdf?v=1797466391) (411 campos editables) y [B7.1/B7.1D](https://img2c.associatedelectrics.com/pdf/cars_and_trucks/RC10B7.1D/Team_Kit/RC10B71_Editable_Setup_Sheet_.pdf) (287 campos editables, misma plantilla para los dos modelos). Los botones RESET originales no se consideran campos de ajuste.
- Reglajes de serie extraídos de la página 24 de los manuales oficiales [B84.1](https://img2c.associatedelectrics.com/pdf/cars_and_trucks/RC10B84.1/Team_Kit/RC10B84.1_Manual_10_5_2026.pdf?v=1791224978) (97 valores), [B7.1 Carpet](https://img2.associatedelectrics.com/pdf/cars_and_trucks/RC10B7.1/Team_Kit/90046_RC10B71_Carpet_Manual_1_22_2026.pdf) (82 valores) y [B7.1D Dirt](https://img2.associatedelectrics.com/pdf/cars_and_trucks/RC10B7.1D/Team_Kit/90047_RC10B71D_Manual_1_22_2026.pdf) (81 valores en campos del manual + una nota explicativa de la cota del dibujo). La plantilla común B7.1/B7.1D muestra 5.0 mm impresos en el dibujo de la dirección, mientras que el manual Dirt del B7.1D indica 6.5 mm; se conserva el PDF original y se registra explícitamente esta diferencia en Notes del tren delantero del reglaje Dirt. No se incluyen fichas de pilotos. Correspondencias por ubicación visual, no por el nombre interno de las casillas, ya que algunos códigos internos discrepan de los rótulos impresos. La plantilla B84.1 más reciente ha desplazado algunas ilustraciones y renombrado el refuerzo superior trasero; se trasladaron los valores a las posiciones equivalentes y se mantuvieron en blanco los campos no especificados en el manual. 
- Ajuste del editor limitado a los grupos de insertos de Associated: las dos cuadrículas simétricas tienen el mismo nombre interno en el PDF, pero cada lado ahora admite una selección independiente y excluyente entre sus 25 posiciones. Se conserva el comportamiento de los otros modelos.
- Validación automática PDF.js: los 26 presets tienen identificadores y tipos válidos, se abren automáticamente; se comprobó la edición de texto/casillas, selección independiente de los dos insertos, guardado y recuperación en los tres Associated, además de las pruebas de regresión de XRAY y Yokomo. Pendiente prueba del usuario en el Pixel y PC; biblioteca de pruebas pendiente autorización definitiva de distribución del fabricante.


## Actualización 28/12/2026 — TEAM ASSOCIATED, generación inmediatamente anterior

Se incorporan RC10B84 / 2025 (4WD, Kit Carpet, #90050), RC10B7 / 2024 (2WD, Kit Carpet, #90041) y RC10B7D / 2024 (2WD, Kit Dirt, #90042). Únicamente estos predecesores directos; no se incorporan variantes o generaciones adicionales. Total 19 combinaciones modelo/año y 29 reglajes de fábrica. Se mantienen las 16 entradas anteriores y el editor V0.11 sin modificaciones.

- Plantillas originales oficiales: [B84](https://img2.associatedelectrics.com/pdf/cars_and_trucks/RC10B84/Team_Kit/RC10B84_Editable_Setup_Sheet_WEB_8_13_2025.pdf), 410 campos editables; [B7](https://img2.associatedelectrics.com/pdf/cars_and_trucks/RC10B7/RC10B7-Editable-Setup-Sheet.pdf) y [B7D](https://img2.associatedelectrics.com/pdf/cars_and_trucks/RC10B7D/RC10B7-Editable-Setup-Sheet.pdf), 284 campos editables: los PDFs de ambos modelos son idénticos byte a byte; se usa un solo archivo. Los botones RESET no se cuentan entre los campos editables.
- Reglajes de serie, página 24 de cada manual oficial: [B84 Carpet](https://img2.associatedelectrics.com/pdf/cars_and_trucks/RC10B84/Team_Kit/RC10B84_Carpet_Manual_3_9_2026.pdf) (97 ajustes), [B7 Carpet](https://img2.associatedelectrics.com/pdf/cars_and_trucks/RC10B7/Team/RC10B7-Carpet-Manual-V2-8-22-2024.pdf) (81 ajustes), [B7D Dirt](https://img2.associatedelectrics.com/pdf/cars_and_trucks/RC10B7D/Team/RC10B7D-Dirt-Manual-V2-8-22-2024.pdf) (78 ajustes). Sin fichas de pilotos ni valores inventados. 
- En el B84 la plantilla disponible muestra insertos A/B en cuadrículas 5×5, mientras que la hoja de serie muestra 3×3 con insertos de 1°. Se verifica la correspondencia física mediante la tabla «Possible Insert Locations» de la pág. 23 (1° = 0,7 mm desde el centro; 0,5° = 0,35 mm): ambas parejas A/B se seleccionan en el extremo exterior de la fila central. La plantilla editable muestra la corrección del caster con respecto a los 8° nominales del manual, por lo que 8° de la hoja de serie corresponde a 0° de inserto. Se conservaron los PDF originales y los campos sin valor en blanco.
- Validación: comparación visual de los tres reglajes completos, render en PDF.js 4.10.38, verificación de identificadores/tipos de 29 presets, prueba de apertura automática, edición y guardado/recuperación en los seis Associated, selección independiente de las dos cuadrículas, y regresión de los modelos anteriores. Pendiente prueba del usuario en el Pixel y PC y autorización definitiva del fabricante para distribución.


## Actualización 28/12/2026 — V0.12 (previsualización gráfica)

- Nueva página de pruebas `setup/pruebas-v012.html`: menú principal con cinco tarjetas táctiles con iconos, acceso preferente al garaje, contador de coches y franja de marcas. Las listas de selección, modificación y eliminación muestran tarjetas con el logotipo del fabricante y los datos del coche. Se mantiene la identidad oscura y cian de JACRC.
- Logotipos originales: [XRAY, pegatinas oficiales 397311](https://www.teamxray.com/download/public%20download/xray/all_xray_stickers_press.zip), [Yokomo, web del fabricante](https://www.teamyokomo.com/) y [Team Associated, recursos de logotipos](https://apps.associatedelectrics.com/downloads/thumbs/TeamAssociated-color-darkBG-300.png). Los tres se sirven localmente en `setup/visual-v012/`.
- Mantiene las mismas claves de almacenamiento local, catálogo, editor y biblioteca (19 combinaciones y 29 presets). La app instalada V0.11, su manifiesto, su icono y su URL de inicio no se modifican. V0.12 se prueba abriendo su URL en el navegador; no se sustituye la instalación hasta aprobación del usuario.
- Prueba automatizada: cinco acciones principales conservadas, tarjetas de coches, logotipos, apertura de los 29 reglajes y validación de edición/guardado/recuperación en las familias XRAY, Yokomo y Team Associated. Pendiente comprobar visualmente en navegador/Pixel y validar el diseño con Javier.


### Instalación de la vista previa V0.12 en Android

Se habilita una PWA independiente mediante `manifest-v012.webmanifest`, `install-v012.js` y `sw-v012.js`. Identidad de aplicación y ámbito específicos de V0.12, sin modificar la instalación, manifiesto, servicio ni HTML de V0.11. Botón «Instalar V0.12» en el menú principal cuando se abre en navegador; utiliza el diálogo nativo y muestra instrucciones alternativas para Chrome si no se ofrece el diálogo. Conserva el mismo dominio, las claves de garaje y setups y el editor. No borra almacenamiento ni añade caché. Prueba de sintaxis y lógica de instalación aprobada; confirmación real del diálogo e instalación en Pixel pendiente de Javier.


### 29/12/2026 — Instalación independiente con alcance exclusivo

El usuario confirma que Chrome ha creado un acceso directo con insignia del navegador, no un WebAPK. Se elimina una posible interferencia con el ámbito de la V0.11: la V0.12 pasa a ofrecerse en `/setup-v012/`, con manifiesto, identificador y servicio propios en una ruta disjunta de `/setup/`. Se preservan las rutas del catálogo, PDF y caché de PDF en `/setup/`, las claves de garaje y setups, y los tres logotipos. V0.11 y su instalación no se tocan, tampoco se elimina la vista previa anterior. Pruebas de regresión de los 29 reglajes y del garaje, y de lógica del diálogo de instalación satisfactorias. La creación efectiva del WebAPK sigue dependiendo de Chrome/Android; pendiente confirmación de icono sin insignia en el Pixel.


### 29/12/2026 — Rediseño de «Añadir coche»

Confirmado por Javier: V0.12 instalada en el Pixel y página de inicio aprobada. Se mantiene la URL de instalación y la identidad de la PWA. No se toca el manifiesto, el servicio de instalación ni la V0.11.

- Alta progresiva mediante tarjetas de fabricantes (logotipos originales), modelos con fotografías del fabricante y botones para elegir año. Se ofrecen únicamente las 19 combinaciones ya incorporadas; no se amplía el catálogo. Las fotos XRAY son representativas de la familia, edición 2026 indicada en las tarjetas; las de Yokomo y Team Associated corresponden al modelo citado. Fuentes originales registradas en `/setup-v012/models/sources.json`.
- Se elimina la lista genérica obligatoria «Versión». Sólo se ofrecen ediciones Carpet Edition/Dirt Edition, opcionales, para XRAY XB2 (2024–2027) y XB4 (2024–2026), verificadas en la documentación oficial. XB8E agrupa sus fichas en una familia; la opción de tren delantero Pivot Ball/C-Hub se deriva de las hojas disponibles para cada año. Los Associated ya distinguen variantes por nombre de modelo; los Yokomo no reciben variantes inventadas.
- «Superficie habitual» es opcional, con Moqueta (Carpet), Tierra (Dirt), Césped artificial (Astro) y Sin indicar. Mantiene el valor interno `surface` solamente para priorizar los presets de fábrica; la edición del kit se guarda separadamente como `kitEdition` cuando se indica. No se cambia ni se reinterpreta automáticamente ningún registro del garaje existente. Los nombres de los coches muestran la edición cuando está registrada; la modificación de apodo conserva dicha información. Los demás menús y editor PDF no se rediseñan.
- Prueba de alta de las 19 combinaciones: selección correcta de marca/modelo/año, ambas variantes de XB8E, alta con/sin superficie, datos de edición independientes, garaje anterior preservado; regresión de 29 presets y edición/guardado/recuperación satisfactoria. Pendiente aprobación visual y funcional de Javier en Pixel.


### 29/12/2026 — Simplificación del menú y edición de datos del coche

Decisión aprobada por Javier: eliminar el acceso independiente «Modificar coche» del menú inicial. Se conservan cuatro tarjetas en cuadrícula 2×2: Seleccionar coche, Añadir coche, Eliminar coche y Biblioteca de hojas. Seleccionar coche conserva el acceso destacado y el contador.

La ficha del coche seleccionado incorpora el logotipo, modelo/año, apodo, edición (si indicada), superficie habitual y un pequeño botón de lápiz. Su pantalla «Editar datos del coche» permite cambiar o dejar en blanco el apodo o la superficie habitual, y la edición real del kit cuando está disponible (XB2/XB4 según catálogo). Marca, modelo y año sólo se muestran como identidad del coche y no pueden editarse para evitar asociar reglajes a un modelo erróneo. Guardar modifica el registro existente en el mismo orden y con el mismo identificador; se preservan todos los setups, sus claves y las restantes propiedades. Cancelar vuelve a la ficha sin modificar el garaje. No se toca la pantalla de alta, el editor de hojas, el catálogo ni la instalación de V0.12.

Pruebas automatizadas: cuatro acciones iniciales, apertura mediante lápiz, edición/cancelación, cambio y limpieza de datos opcionales, mantenimiento del identificador y contenido exacto del setup previamente guardado, retorno a la ficha y recuperación posterior; regresión completa de 19 combinaciones y 29 presets. Pendiente aprobación visual en el Pixel.


### 29/12/2026 — Unificación de términos de superficie en castellano

Por solicitud de Javier se centralizan las etiquetas de presentación: Carpet → Moqueta, Dirt → Tierra y Astro → Césped artificial. También se localizan las ediciones del kit (Edición moqueta/Edición tierra), tarjetas/listas de coches, ficha, confirmación de eliminación, resumen del alta, edición, nombres de presets de fábrica (incluidos los compuestos y los Kit de moqueta/tierra) y cabecera al abrir sus PDF. Se mantienen los identificadores, las claves de garaje, los valores internos `surface` y `kitEdition`, el catálogo original, el contenido de los PDF oficiales y cualquier apodo, comentario o nombre de setup escrito por el usuario. No se realiza migración ni se modifica la PWA instalada.

Pruebas: las 29 etiquetas de reglajes están en castellano, las superficies y ediciones se presentan en español en las fichas y se guardan en el formato original; regresión de las 19 combinaciones, apertura/guardado/recuperación y edición de datos aprobada. Pendiente valoración visual de Javier.


### 29/12/2026 — Web pública y guía de instalación V0.12

- La página principal JACRC (`index.html`) anuncia V0.12 y enlaza directamente a `/setup-v012/`, con enlace separado a la guía de instalación. Se utiliza el icono real de la app; el resto de proyectos, descargas y manifiesto de la web principal no se modifican.
- `setup/proyecto.html`: descripción de garaje visual, lápiz de edición, biblioteca y separación kit/superficie; lista completa agrupada por XRAY, Yokomo y Team Associated (19 combinaciones y 29 reglajes de fábrica). Incluye los logotipos originales y el icono real. Se sustituyen las ilustraciones con dirección y pantalla V0.11 por esquemas responsive de la V0.12; las ilustraciones genéricas válidas de navegador se conservan. Se distingue instalación completa Android de acceso directo con insignia Chrome, se explica la actualización sin reinstalar y se protege el almacenamiento existente. V0.11 se conserva.
- Guía revisada frente a documentación oficial de [Chrome](https://support.google.com/chrome/answer/9658361?hl=es&co=GENIE.Platform%3DAndroid), [Safari iPhone](https://support.apple.com/es-es/guide/iphone/iphea86e5236/ios) y [Safari iPad](https://support.apple.com/es-es/guide/ipad/ipad8f1f7a29/ipados). Android (Pixel 7 Pro) instalado y confirmado por Javier anteriormente; iPhone/iPad y la instalación como app en ordenador no se dan por comprobados en dispositivos reales.
- Se mantiene identidad, manifest, iconos, URL de inicio, alcance del service worker, almacenamiento y editor de la PWA V0.12. Sólo se mejora `install.js` con instrucciones alternativas adaptadas al sistema (Android Chrome, iPhone/iPad Safari, ordenador), y se actualiza su referencia a v=3 para evitar caché obsoleta. Prueba simulada del diálogo nativo, cancelación, modo instalado y ayudas alternativas superada. La instalación no es necesaria para usar la aplicación desde el navegador.


### 29/12/2026 — Publicación oficial de V0.12

Javier aprueba la aplicación actual como definitiva por ahora, a la espera de comentarios externos. Se eliminan las etiquetas públicas de pruebas de Setup y se actualizan web y guía. Se retiran V0.11, V0.9 y la vista preliminar V0.12 de sus antiguas direcciones: `setup/`, `setup/pruebas.html` y `setup/pruebas-v012.html` redirigen a `/setup-v012/`. Se retiran los instaladores y manifiestos obsoletos; los dos antiguos service workers conservan sus URL únicamente para compatibilidad, sin interceptar navegación ni modificar datos. Las versiones anteriores se respaldan en la rama `archivo/setup-v011-y-previas` (commit `8fead780019faeb2af7a76c621cfe5d4d4dabda7`). Se mantienen idénticos el ID, URL, scope, iconos, referencias de instalación, service worker de V0.12, claves de almacenamiento y biblioteca oficial. Sólo cambia la descripción del manifiesto. No hay migración ni borrado de datos ni necesidad de reinstalar la V0.12. Las pruebas automatizadas de las 19 combinaciones, 29 presets, edición, guardado, recuperación y diálogo de instalación pasan. La aceptación externa y la comprobación de la nueva publicación en el Pixel siguen pendientes.

### 29/12/2026 — Ampliación biblioteca SWORKz (V0.12)

Se incorporan S35-5e (2026, 1/8 4WD), S14-4D y S14-4C (2023, 1/10 4WD tierra y moqueta), S12-2C (2022, 1/10 2WD moqueta) y S12-2D (2021, 1/10 2WD tierra). Excluido S35-GT2e por solicitud de Javier. Logotipo y fotos procedentes de SWORKz; se mantienen las superficies en castellano y no se crean versiones de kit ficticias. La biblioteca suma 24 combinaciones y 33 reglajes de fábrica.

Fuentes de fábrica: S35-5e manual pp. 33–34; S14-4D y S14-4C manual p. 28 y PDF editable de cada modelo; S12-2C manual pp. 27–28; S12-2D PDF editable oficial. Para S35-5e y S12-2C se añaden campos interactivos sobre la hoja en blanco original del manual. El PDF editable publicado bajo S14-4D tiene el encabezado del S14-4C; se corrige únicamente el encabezado con el original del manual del 4D (resto de campos oficiales). No se incluye el setup de Micha Widmaier del S12-2D como reglaje genérico de fábrica. Se elimina información privada de edición de Illustrator no necesaria para la visualización (sin alterar gráficos ni campos, comparación pixel a pixel). Se registran fuentes en el catálogo, con SHA-256 de cada plantilla publicada. Se revisan visualmente los campos y las marcas de fábrica; se preservan los datos de las otras marcas.

Pruebas automatizadas con PDF.js real y DOM simulado: 24 altas, 33 presets, cinco hojas SWORKz (264, 233, 233, 183 y 180 campos respectivamente), apertura en blanco, edición, guardado/recuperación y grupos separados de insertos de S14. La identidad/URL/manifest/service worker y las claves de garaje y setups V0.12 se mantienen. Se actualiza la web y la guía de instalación. Pendiente prueba visual y de uso por Javier en el Pixel.

### 29/12/2026 — Ampliación biblioteca Mugen Seiki (V0.12)

Modelos solicitados: MSX1 (2026, 1/10 4WD B3001), MBX8R ECO (2022, 1/8 4WD E2028) y MSB1 (2024, 1/10 2WD B2001). Cinco reglajes de fábrica; 27 combinaciones y 38 reglajes en total. Fotos y logotipo de https://www.mugenracing.com/ . Sin ediciones ficticias ni hojas de pilotos.

- MSX1: reglajes oficiales Dirt y Carpet rev. 2601 (Mugen Racing); las 197 anotaciones originales de los dos formularios coinciden. Se extraen todos los valores seleccionados y se vacían los campos/valores por defecto en la hoja editable, conservando el diseño original.
- MBX8R ECO: formulario editable y Kit Basic Setup estándar, rev. 2203E, del distribuidor oficial europeo. No se utiliza la variante US Edition. Se trasladan las posiciones gráficas rojas al correspondiente selector o número indicado en la plantilla, se eliminan tres campos duplicados solapados y se optimiza la imagen de fondo a 300 ppp conservando los gráficos. 154 campos.
- MSB1: plantilla editable rev. 2402 y dos reglajes oficiales (Dirt y Carpet Standard Setup) de la misma revisión. No se trasladan los reglajes rev. 2404 porque hay controles adicionales y distintas posiciones en dicha revisión. 155 campos.
- Fuentes y SHA-256 registrados en el catálogo, con el PDF de origen de cada preset. Se preserva todo el catálogo anterior, la URL, instalación y almacenamiento de V0.12. La web y guía presentan los tres nuevos modelos.
- Pruebas automatizadas con PDF.js real y DOM simulado: 27 altas en garaje, 38 reglajes de fábrica, hojas en blanco, edición y guardado/recuperación de los tres Mugen; prueba de radio del MBX8R ECO y regresión de las demás marcas. Pendiente comprobación visual y funcionamiento en el móvil de Javier.

### 29/12/2026 — Ampliación biblioteca Kyosho (V0.12)

Se distinguen los tres vehículos de la imagen con referencia 34119 (kit y dos combos de accesorios) como un único **Inferno MP11e**, 2026, 1/8 4WD. Se añaden también **Ultima RB7.5**, 2025, 1/10 2WD (34305), y **Lazer ZX7.5**, 2026, 1/10 4WD (34331). **Inferno MP11Te** (34121), truggy 1/8 4WD de chasis y geometría diferentes, permanece pendiente: no se ha localizado una hoja específica oficial ni editable de modelo. No se le asigna la hoja del MP11e. Total 30 combinaciones, 38 reglajes de fábrica y 6 marcas.

- RB7.5: PDF original en blanco V1.02 de Kyosho; ZX7.5: PDF original en blanco V1.01 de Kyosho, publicados en su [biblioteca oficial de hojas](https://www.kyosho.com/eng/support/setting/buggy/buggy_index.html). Se añaden los campos editables (219 y 225, respectivamente) sobre los gráficos originales, con los grupos mecánicos excluyentes diferenciados. Render sin anotaciones idéntico píxel por píxel al PDF original. Para MP11e se utiliza el PDF específico en blanco ya editable (207 campos) distribuido por [RSRC](https://rsrc.biz/attachment/450-mp11eeditablesetupsheetpdf), no presentado como descarga directa del fabricante. No se ha localizado reglaje básico de fábrica completo para estos tres modelos; no se incorporan fichas de pilotos ni se inventan configuraciones.
- Fotos y logotipo de las fichas del fabricante (rc.kyosho.com); fuente y SHA-256 de cada plantilla en catálogo. Se conserva el catálogo anterior, identidad, instalación y almacenamiento de V0.12. La web y guía presentan los modelos disponibles y el pendiente.
- Verificación automatizada mediante PDF.js y DOM simulado: 30 altas de coche, 38 presets anteriores, apertura en blanco de las tres hojas Kyosho, modificación, guardado/recuperación y exclusión de selecciones de anclaje en las dos hojas nuevas. Pendiente prueba del usuario en el Pixel.

### 29/12/2026 — Inferno MP10e y MP10e TKI2

Javier aprueba añadir por separado **Inferno MP10e** (2020, 34110) e **Inferno MP10e TKI2** (2023, 34116), buggies eléctricos 1/8 4WD. Se mantienen los tres Kyosho anteriores; MP11Te sigue pendiente de hoja específica. Total: 32 combinaciones, 39 reglajes de fábrica y 6 marcas.

- MP10e: [hoja original Kyosho V1.00](https://www.kyosho.com/jpn/support/setting/data/MP10e_blank_Ver1_00.pdf), con 169 campos agregados (121 selectores, 48 textos); render sin anotaciones idéntico al original. [Reglaje estándar oficial](https://www.kyosho.com/jpn/support/setting/data/MP10e_Ver1_00_standard_setup_2020514.pdf) de la ficha 34110: 37 casillas sólidas detectadas y verificadas frente al original, 27 valores textuales transcritos (incluyendo signo de caída), 64 ajustes en total.
- TKI2: [hoja modelo específico editable distribuida por RSRC](https://rsrc.biz/fr/index.php?controller=attachment&id_attachment=327), con 192 campos: recreación de selectores y campos del PDF editable para reducir solapamientos, diferenciar grupos y vaciar defaults; gráficos de fondo idénticos al PDF de origen. Sin reglaje de fábrica comprobado; no se incluye la ficha recomendada por RSRC como reglaje oficial. No se asigna el preset de MP10e al TKI2.
- Fotos oficiales de las fichas Kyosho 34110 y 34116. Fuentes y SHA-256 en catálogo. Identidad, instalación, URL, garaje y almacenamiento V0.12 conservados. Web y guía actualizadas. Pendiente prueba del usuario en el Pixel.

### 29/12/2026 — XRAY históricos solicitados por un compañero

Se añaden **XB2 2019**, **XB8 2023 Pivot Ball** y **XB8 2023 C-Hub** con los nueve PDF originales de XRAY aportados por Javier. El XB8 es buggy nitro 1/8 4WD, independiente del XB8E eléctrico. Se mantiene una sola familia XB8 y el selector de tren delantero elige la hoja exacta. La tarjeta XB2 muestra los años realmente disponibles (2019 y 2024–2027), sin sugerir años inexistentes. Para la foto XB8 se utiliza la galería oficial 2023 (https://teamxray.com/xb8/2023/en/gallery/), y para XB2 se conserva la foto de ejemplo 2026 debidamente identificada.

- XB2 2019: hoja editable original, 347 campos utilizables; reglaje oficial específico XB2C de moqueta (122 valores). No se inventa reglaje de tierra.
- XB8 Pivot Ball 2023: hoja editable original, 416 campos utilizables, 103 valores del básico de fábrica.
- XB8 C-Hub 2023: hoja editable original, 401 campos utilizables, 98 valores del básico de fábrica. Se descarta exclusivamente una cruz magenta aislada situada en el dibujo de caída izquierda sin casilla ni parámetro equivalente en la hoja editable, no un ajuste identificable. Comparación visual de las tres reconstrucciones con el reglaje original. Fuentes (editable, blanco y básico) y SHA-256 en catálogo. Los PDF editables originales se publican sin alterar sus campos.
- Se completa también la publicación de la ampliación Kyosho MP10e/MP10e TKI2 previamente aprobada, con grupos de opciones corregidos.

**Pruebas automatizadas:** PDF.js real y DOM simulado: 35 combinaciones y 42 reglajes de fábrica, altas de los 35 coches, apertura exacta de presets, hoja en blanco, edición y guardado/recuperación de los tres XRAY históricos y de los cinco Kyosho, exclusión de corona en MP10e/TKI2, regresión de todas las marcas. 6 fabricantes. Se conservan las claves, URL, manifiesto, service worker e instalación V0.12. Pendiente prueba del usuario y su compañero en el móvil.

### 29/12/2026 — SWORKz S35-4 EVO eléctrico y nitro

Se añaden **S35-4e EVO** (1/8 4WD eléctrico) y **S35-4 EVO** (1/8 4WD nitro), ambos de 2023, como modelos independientes, con fotos de sus fichas oficiales de SWORKz. No se asigna a ninguno una hoja del S35-5e ni otra versión anterior.

- Eléctrico: [manual oficial 240408](https://sworkz.com/pdf/S35-4e%20EVO%20manual%20240408.pdf), pág. 33 reglaje básico y 34 blanco; [PDF editable del fabricante](https://sworkz.com/pdf/S35-4e%20EVO%20Setup%20Sheet_editable.pdf). 256 campos útiles, 77 ajustes de fábrica (43 textos y 34 selecciones). Se trasladan los controles de la plantilla original al blanco del manual, corrigiendo desplazamiento vertical de 8,504 pt y eliminando seis selectores de inserto superpuestos. El valor de barra delantera 2,3 mm se conserva sin marcar una casilla de uso que aparece vacía en el manual.
- Nitro: [manual oficial 240408](https://sworkz.com/pdf/S35-4%20EVO%20manual%20240408.pdf), pág. 38 reglaje básico y 39 blanco; [PDF editable del fabricante](https://sworkz.com/pdf/S35-4%20EVO%20Setup%20Sheet_editable.pdf). 255 campos útiles, 81 ajustes de fábrica (45 textos y 36 selecciones), controles de la plantilla trasladados a la geometría del blanco de la revisión del manual, sin completar valores ausentes (p. ej. altura trasera). Cada inserto de nueve posiciones seleccionable tiene grupo propio.
- Se preservan exactamente los gráficos de las hojas en blanco de los manuales (comparación de raster sin anotaciones idéntica); reconstrucciones visuales cotejadas con los reglajes originales. Fuentes y SHA-256 asociados a cada entrada del catálogo. No se incluyen hojas de pilotos. Fotografías: https://sworkz.com/wp-content/uploads/S35-4e-EVO-1.jpg y https://sworkz.com/wp-content/uploads/DSC03952.jpg.
- Pruebas automatizadas mediante PDF.js y DOM simulado: 37 combinaciones, 44 reglajes de fábrica; alta de los modelos, edición, guardado/recuperación del blanco y grupos de insertos independientes, regresión del catálogo anterior. 6 marcas; web y guía actualizadas. Se mantienen ID, URL, manifiesto, service worker y claves de almacenamiento V0.12. Pendiente prueba del usuario en el móvil.

### 29/12/2026 — Biblioteca agrupada

A petición de Javier, la biblioteca de V0.12 se reorganiza por fabricante (orden alfabético y logotipo), familia de modelo (orden natural), año descendente y variante técnica cuando corresponda. Cada fabricante se abre mediante un desplegable, inicialmente cerrado, y el buscador de marca/modelo/año filtra en directo y abre los grupos coincidentes. Al limpiar la búsqueda se restaura el estado anterior de los desplegables. XB8 y XB8E siguen siendo familias independientes y sus hojas Pivot Ball/C-Hub mantienen su identificación. Se mantienen los indicadores de disponibilidad local y la descarga de todas las hojas para trabajar sin conexión.

No se modifica el catálogo (37 combinaciones, 44 reglajes de fábrica, seis marcas), ni los PDF, ni los datos del garaje, ni la instalación de V0.12. Pruebas automatizadas con PDF.js real y DOM simulado: presencia y unicidad de las 37 entradas, agrupación, orden, variantes, búsqueda, estado de caché, guardado de todas las hojas y regresión de apertura/edición/recuperación. Pendiente comprobar la presentación en el móvil del usuario.
