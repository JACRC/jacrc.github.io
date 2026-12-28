# JACRC Setup — punto de continuación (15/12/2026)

## Versión estable
V0.9, validada por Javier en Pixel. Editor publicado en setup/index.html, rama main. Commit de V0.9: 1860e5b2c3e463c222a309fadded5ee035da2a2e.
URL: https://jacrc.github.io/setup/?v=09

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
