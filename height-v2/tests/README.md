# JACRC Height V2 — pruebas de regresión de referencia 0.1.4
Ejecutar desde el repositorio completo con Node.js (no requieren instalar paquetes):
```sh
node height-v2/tests/test-core.js
node height-v2/tests/test-ui.js
node height-v2/tests/test-install.js
```
- test-core: geometría trigonométrica, límites 3–33 mm, giro inverso/cruce 4096, calidad/estabilidad de RAW y catálogo de alturas.
- test-ui: DOM y BLE simulados, objetivos y reglajes, bloqueo verdaderamente independiente de ambos ejes, liberación y guardado de calibración.
- test-install: registro del service worker y eventos del diálogo de instalación simulados. No instala en Android.
La ejecución de las tres pruebas no sustituye las comprobaciones físicas del prototipo ni del móvil. Se preserva el commit de publicación V0.1.4: a18e76ceae11b552a6d9c9e78248254607ac4960.
