# JACRC Scale Pro para Android 0.3.28

## Uso en el Pixel 7 Pro

1. Instala el APK de prueba y abre **JACRC Scale Pro**.
2. Pon cada báscula junto a su rueda. Abre **Pesaje → Bluetooth**, selecciona la rueda deseada y enciende solo la báscula que vas a identificar. Pulsa **Buscar básculas** y selecciónala por su dirección. Puedes dejar encendidas las ya asignadas. Repite con las cuatro posiciones.
3. Asignación comprobada con las cuatro básculas conectadas en el Pixel. **DI: BA:A6**, **DD: FA:56**, **TI: BE:3A** y **TD: 0D:A6**.
4. Si aparece «Báscula sin calibrar», ve a **Calibrar**, elige esa rueda y sigue el asistente con un peso conocido. En **Pesaje**, vacía las plataformas y pulsa **Tara de las cuatro**. La app solo confirma el éxito cuando responden las cuatro. Usa **Tara DI/DD/TI/TD** para poner a cero una plataforma por separado.
5. Con las cuatro encendidas, comprueba cada rueda con el mismo peso. El total aparece al recibir cuatro lecturas. El guardado real sigue pendiente de la validación con las cuatro básculas físicas.
6. La app recuerda las direcciones asignadas para reconectar al abrirla. **Desconectar** libera esa rueda para volver a asignarla.

Garaje, historial, comparación y ajuste de suspensión conservan las funciones de demostración de V2.6 y trabajan con datos simulados. Sus capturas y exportaciones de setups son simuladas. El firmware físico no proporciona nivel de batería ni una señal de estabilidad.

La V0.1.5 elimina de Garaje el acceso al menú de calibración simulada de básculas. La calibración real se abre eligiendo una rueda en la pestaña **Calibrar**.

La calibración de suspensión se abre desde **Calibrar → Calibrar suspensión** y trabaja con datos simulados.

## Fotos en Garaje

Selecciona un coche y pulsa **Añadir foto** para elegir una imagen desde el selector de Android. Puedes usar una foto de tu coche o cualquier otra imagen compatible. En un vehículo con foto se muestran **Cambiar foto** y **Quitar foto**. También puedes elegirla al crear un vehículo. La app guarda una copia reducida en el garaje, de forma local. Quitar la foto del garaje conserva el archivo original.

Para dar de baja un coche, selecciónalo en **Garaje → Mis vehículos** y pulsa **Eliminar vehículo seleccionado**. La confirmación indica si se borrarán setups asociados. Al confirmar, se eliminan la ficha, la foto guardada en la app, los ajustes y los setups de ese coche. El garaje requiere al menos un vehículo para funcionar. Si solo queda uno, añade otro antes de eliminarlo.

## Código de partida

- `RC_SCALE_PRO_V2.6.zip` · SHA-256 `c12afd5f585b3df47d20808a3e16c84ad8b2656469935d4053ad617b2209d96a`
- `PesajeRC_BLE_LED.zip` · SHA-256 `ffcc2115fa3f1d936b4bf7cdfd0219eb3078065b2a18145c98fbea201f8b4a75`. El ZIP coincide con el adjunto del chat anterior.
- `PesajeRC_BLE_LED.referencia.ino` contiene el archivo original sin modificaciones. SHA-256 `561c0de8dffd991ac52dfbfc045aa8f24489504abd2f3cc425fefde578766aad`.

## Contrato BLE verificado en el .ino

| Elemento | UUID | Uso |
| --- | --- | --- |
| Servicio anunciado | `29a0c100-b7b7-4600-99c4-5be3c25b95c1` | Descubrimiento con filtro de servicio. Nombre `RC-%06lX` |
| Peso | `29a0c101-b7b7-4600-99c4-5be3c25b95c1` | Lectura y notificación. ASCII, gramos con un decimal y signo si procede |
| Comando | `29a0c102-b7b7-4600-99c4-5be3c25b95c1` | Escritura con respuesta GATT. ASCII, hasta 20 bytes |
| Estado | `29a0c103-b7b7-4600-99c4-5be3c25b95c1` | Lectura y notificación. Confirma la ejecución en el sensor |

- El reporte llega nominalmente cada 250 ms. `WAIT`, `NO_CAL`, `BUSY` y `ERR:NO_HX711` son estados del canal de peso y vacían la lectura visible.
- `TARA` y `TARE` son equivalentes para el firmware. La app envía `TARA` y espera `OK:TARE`.
- `CAL:<gramos>` requiere tara previa. Usa punto decimal, por ejemplo `CAL:350.5`, y concluye con `OK:CAL`. El firmware guarda los parámetros en memoria no volátil.
- `BUSY:TARE` y `BUSY:CAL` son estados intermedios. La app espera la confirmación final durante 8 segundos. El firmware tiene un límite de operación de 6 segundos y devuelve errores como `ERR:TIMEOUT`, `ERR:CAL_SIGNAL` y `ERR:STORAGE`. La app no reenvía automáticamente una escritura que pudo haberse ejecutado.
- Tras una pérdida de enlace se vuelven a descubrir los servicios y a activar las notificaciones de peso y estado. Si pasan dos segundos sin notificaciones se retira la lectura.

## Continuidad técnica

- `lib/main.dart` inicia la app Flutter e integra una vista de plataforma Android.
- `android/app/src/main/assets/ui` incluye HTML, CSS y JavaScript de V2.6 adaptados. `android.js` contiene los flujos de pesaje real, simulación mixta y calibración.
- `ScaleLink.java` implementa BLE, permisos, reinicio de conexión y confirmación de comandos. `ScaleScreen.java` sirve los archivos de interfaz de forma local y conecta la vista con Android.
- Proyecto `es.rcscale.pro`, versión `0.3.28+36`, Android 7.0 o posterior. El APK ARM64 se prepara para el Pixel 7 Pro. La configuración de compilación usa firma de depuración para la instalación piloto. Conserva la misma clave de firma si necesitas actualizar sobre esta instalación, o define una clave estable antes de distribuir una versión posterior.
- Compilación de referencia con Flutter 3.50.1, JDK 17, Android SDK API 36, Build Tools 36.0.0 y NDK 28.2.13676358.

```sh
flutter pub get
flutter analyze
flutter build apk --release --target-platform android-arm64
```

La salida habitual es `build/app/outputs/flutter-apk/app-release.apk`.

## Validación

La V0.1.1 retira el acceso duplicado al asistente desde Pesaje. El acceso está en la pestaña Calibrar.

Se verificaron el contrato contra el firmware original, el análisis estático de Flutter y los flujos de interfaz con eventos de prueba en Chrome. En el Pixel 7 Pro se probó la báscula física. El usuario confirmó la lectura en directo, la tara, la calibración guiada con un objeto de 200 g y la reconexión automática tras apagar y encender la báscula. El bloqueo de guardado de la mezcla se verificó en la prueba de interfaz. Para V0.1.2 se comprobó en Chrome la incorporación de fotos a coches existentes y nuevos, el guardado por coche, la retirada de la foto y el rechazo de archivos dañados. La tara y la calibración cambian los parámetros que guarda la propia báscula.














En V0.2.0 se comprobó en el Pixel que los dispositivos terminados en FA:56 (delantera izquierda) y 0D:A6 (delantera derecha) se mantienen conectados simultáneamente. La segunda báscula informó que aún necesita calibración. Las lecturas por rueda, la tara y la calibración independientes, la reconexión y el bloqueo del guardado mixto se verificaron con eventos de prueba en Chrome.



Para la V0.3.0 se verificaron con eventos de prueba las cuatro asignaciones, su persistencia, la suma, el reparto, la tara por rueda y la pérdida y recuperación de un enlace independiente. Se verificaron los cuatro enlaces físicos simultáneos en el Pixel. En esa prueba DI, TI y TD informaron que todavía necesitan calibración.




Se confirmó la tara conjunta de las cuatro básculas en el equipo físico. La V0.3.2 destaca el alerón en el dibujo del coche para identificar la parte trasera.




La V0.3.3 corrige el solapamiento del aviso de Ajuste con las tarjetas y el alerón.

La V0.3.4 retira el arco decorativo de Pesaje para despejar el rótulo de peso total.

La V0.3.5 muestra la rueda en la cabecera de los cuatro pasos y permite elegir otra báscula desde la confirmación.

La V0.3.6 destaca el peso de cada eje debajo del coche en Pesaje y Ajuste. El porcentaje requiere las cuatro lecturas y un total positivo.

La V0.3.7 coloca el eje delantero encima del trasero en Pesaje y Ajuste.

La V0.3.8 sitúa ejes y pesos cruzados en tarjetas alrededor del coche. Ajuste conserva el objetivo en la tarjeta DI + TD.

La V0.3.9 compacta la cabecera de Pesaje para subir el diagrama.

La V0.3.10 amplía el coche en Pesaje y Ajuste y elimina el botón Bluetooth redundante de Pesaje.

La V0.3.11 amplía el peso total en Pesaje.

La V0.3.12 separa los cuadros de ejes y cruzados del dibujo y los pesos de rueda en Pesaje y Ajuste.

La V0.3.13 amplía la separación y coloca los cruzados ligeramente por debajo del eje trasero.

La V0.3.14 alinea los cruzados con el borde inferior del eje trasero y muestra gramos debajo de la cifra.

La V0.3.15 aumenta el tamaño del rótulo Peso total real en Pesaje.

La V0.3.16 usa las mismas lecturas BLE en Pesaje y Ajuste. La guía de precarga con lecturas reales sigue pendiente.

La V0.3.17 muestra el peso de cada lado entre sus ruedas en Pesaje y Ajuste.

La V0.3.18 acerca los ejes al coche, alinea los cruzados a media altura del trasero y deja visible el campo de porcentaje de ambos lados.

La V0.3.19 muestra la unidad g junto a las cifras de los cuadros de peso.

La V0.3.20 deja visible la línea del porcentaje en el eje delantero y el trasero.

La V0.3.21 deja visible la línea del porcentaje en ambos cruzados.

La V0.3.22 deja un solo botón TARA en Pesaje para tarar las cuatro básculas.

La V0.3.23 indica por rueda la tara pendiente en ámbar y la confirmada en verde, hasta que se desconecte o se vuelva a tarar.

La V0.3.24 muestra como cero las lecturas entre −2 y +2 g en Pesaje y Ajuste. La comprobación de calibración usa la lectura original.

La V0.3.25 aplica el cero visual a cada báscula tras confirmar su tara. Antes de la confirmación se muestra la lectura original.

La V0.3.26 indica qué amortiguador cargar o descargar con lecturas reales estables. El objetivo y el margen son configurables por coche.

La V0.3.27 explica cómo ajustar la precarga fuera de las básculas, asentar el coche y verificar la repetibilidad del cruzado.


La versión 0.3.28 cambia el nombre visible de la app a JACRC Scale Pro. Puede instalarse sobre la versión 0.3.27 con la misma firma.
