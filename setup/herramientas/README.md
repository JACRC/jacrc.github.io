# JACRC Setup: incorporar nuevas plantillas

La aplicación consulta `setup/biblioteca/catalogo.json`. Cada entrada
contiene marca, modelo, año, origen, ruta del PDF, SHA-256 y reglajes
comprobados. Los PDF se descargan bajo demanda desde la misma web; el móvil
los conserva localmente cuando su almacenamiento lo permite.

## Alta (administración JACRC)
1. Obtener la hoja editable original y autorización para alojarla.
2. Si hay reglajes de fábrica, verificar sus valores contra el PDF exacto y
   preparar el JSON de presets. No asignar valores inventados.
3. Ejecutar:
   ```
   python setup/herramientas/alta_modelo.py --marca XRAY --modelo XB2 --anio 2028 --pdf hoja.pdf --origen https://fabricante.example/hoja.pdf --presets reglajes.json
   ```
   Es un ejemplo de sintaxis, no afirma que exista ese modelo.
   Sin `--presets` el modelo ofrece hoja en blanco. La herramienta verifica
   la estructura de los campos, no el significado de cada reglaje.
4. Revisar y publicar conjuntamente el PDF preparado y el catálogo.
   No hay que cambiar HTML, código de edición ni app del móvil.

La herramienta se detiene si la hoja no contiene campos editables o tiene
más de una página. Los fabricantes con formatos diferentes requerirán
un adaptador y una validación de sus hojas. No se debe cambiar un PDF
existente sin conservar su versión y sus reglajes anteriores, porque
cada setup guardado depende de la huella exacta del documento.

Los PDF XRAY incluidos provisionalmente en la biblioteca de pruebas
proceden del fabricante. Mantienen su autoría y avisos originales.
