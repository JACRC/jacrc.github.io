# Protocolo BLE de RC SCALE PRO

Especificación derivada de los sketches y del cliente Android recuperados. Referencia de firmware: `PesajeRC_BLE_LED`. Cliente de referencia: Android 2.0. La correspondencia se verificó por lectura del código.

## Descubrimiento y sesión

Cada báscula actúa como periférico y servidor GATT. Anuncia el servicio de pesaje y usa el nombre `RC-XXXXXX`, formado por los 24 bits bajos del identificador eFuse en seis dígitos hexadecimales. Android escanea por UUID del servicio, guarda la dirección de dispositivo por posición y prepara los enlaces de uno en uno. Cada rueda conserva su propio enlace y su estado. El firmware vuelve a anunciar tras la desconexión.

| Elemento GATT | UUID | Acceso |
| --- | --- | --- |
| Servicio | `29a0c100-b7b7-4600-99c4-5be3c25b95c1` | Descubrimiento |
| Peso | `29a0c101-b7b7-4600-99c4-5be3c25b95c1` | Lectura y notificación |
| Comando | `29a0c102-b7b7-4600-99c4-5be3c25b95c1` | Escritura GATT con respuesta |
| Estado | `29a0c103-b7b7-4600-99c4-5be3c25b95c1` | Lectura y notificación |
| Descriptor CCCD | `00002902-0000-1000-8000-00805f9b34fb` | Habilitar notificaciones de peso y estado |

Android se suscribe primero a Estado y después a Peso. Marca el enlace como listo tras la confirmación del segundo CCCD. El sketch de referencia configura permisos abiertos de lectura y escritura para las características correspondientes.

## Carga útil y lecturas

Android usa ASCII para órdenes y respuestas. Envía una orden por escritura, sin terminador ni salto de línea. El firmware acepta de 1 a 20 bytes, recorta espacios de los extremos y normaliza a mayúsculas. Una orden vacía o demasiado larga se transforma en una orden no reconocida. La cola admite cuatro peticiones; solo se ejecuta una tara o calibración a la vez.

Peso publica cada 250 ms nominales. La lectura válida es un número en gramos con punto decimal y una cifra decimal, que puede llevar signo. Los textos alternativos y su prioridad en el sketch son los siguientes.

| Valor | Significado |
| --- | --- |
| `ERR:NO_HX711` | Aún no se recibió ninguna muestra o la última tiene más de 1500 ms. |
| `BUSY` | Tara o calibración en curso con el sensor aportando muestras. |
| `NO_CAL` | Falta el cero o el factor válido de calibración. |
| `WAIT` | Valor inicial o ventana de 12 muestras aún incompleta. |

La lectura calculada es (media de 12 muestras − cero) / cuentas por gramo. Android descarta la ventana de una rueda al recibir un texto que no se pueda interpretar como número. La ventana se reinicia si transcurren más de 1200 ms entre lecturas numéricas. Android considera caducada una lectura de más de 1800 ms. Para una captura estable exige seis lecturas por rueda cuyo rango no supere 2 g.

## Órdenes y confirmaciones

| Orden | Condición | Respuesta de aplicación |
| --- | --- | --- |
| `TARA` o `TARE` | Plataforma vacía. Se promedian 12 muestras y se guarda el nuevo cero, conservando el factor existente. | `BUSY:TARE`, luego `OK:TARE` o error. |
| `CAL:<gramos>` | Debe existir un cero. Colocar una masa conocida. El argumento debe ser finito y positivo. Ejemplo de Android: `CAL:500.000`. | `BUSY:CAL`, luego `OK:CAL` o error. |

La calibración divide la diferencia entre la media de 12 muestras y el cero por la masa indicada. Rechaza diferencias de menos de 100 cuentas en valor absoluto y factores no finitos o de magnitud inferior a 0,001 cuentas/g. El éxito requiere guardar los datos en el almacenamiento persistente del ESP32-C3. Android V2 pide una confirmación de tara en la sesión antes de enviar la calibración, limita la entrada a 100 000 g por software y usa tres decimales en el comando. Ese límite pertenece a la interfaz.

Estado se inicializa como `READY`, `NO_CAL` o `ERR:STORAGE`. La confirmación de escritura GATT acredita el transporte de la orden. El resultado se indica con `OK:TARE`, `OK:CAL` o `ERR:…` en Estado. El firmware interrumpe una operación al alcanzar 6000 ms y emite `ERR:TIMEOUT`. Android V2 espera hasta superar 8000 ms para dar por vencida una orden.

| Error en Estado | Causa |
| --- | --- |
| `ERR:COMMAND` | Formato u orden no reconocidos. |
| `ERR:TARE_FIRST` | Calibración solicitada sin cero guardado. |
| `ERR:GRAMS` | Masa inválida. |
| `ERR:BUSY` | Otra operación sigue en curso. |
| `ERR:QUEUE_FULL` | Cola de órdenes llena. |
| `ERR:CAL_SIGNAL` | Variación insuficiente de las cuentas o factor inválido. |
| `ERR:STORAGE` | Almacenamiento ausente o fallo al guardar. |
| `ERR:TIMEOUT` | Operación sin completar en el tiempo permitido. |

El firmware de referencia también registra errores de arranque de BLE (`ERR:BLE_INIT`, `ERR:BLE_SERVER`, `ERR:BLE_SERVICE`, `ERR:BLE_VALUES`, `ERR:BLE_START`, `ERR:BLE_RADIO`). Según en qué momento fallen, pueden quedar visibles solo por serie. `ERR:QUEUE` se imprime por serie si falla la creación de la cola. BLE Android y BLE LED también aceptan órdenes por serie a 115200 baudios.

## Compatibilidad por revisión

- **BLE inicial.** Usa los mismos UUID y acepta `TARE`. Los dos Android recuperados envían `TARA`, que generaría `ERR:COMMAND` con ese sketch.
- **BLE Android y BLE LED.** Aceptan `TARA` y `TARE` y mantienen los mismos UUID. BLE LED añade señalización local por GPIO6 y GPIO7. Los sketch de serie y diagnóstico USB tienen funciones de banco.
- **Android 1.0 y 2.0.** Ambos se suscriben a Estado y Peso y envían `TARA`. V2 gestiona cuatro posiciones y envía `CAL:<gramos>`. La prueba de interoperabilidad y de concurrencia de las cuatro básculas sigue pendiente de registro.

Fuentes: [BLE inicial](<../04 Firmware ESP32/PesajeRC_BLE/PesajeRC_BLE.ino>), [BLE Android](<../04 Firmware ESP32/PesajeRC_BLE_Android/PesajeRC_BLE_Android.ino>), [BLE LED](<../04 Firmware ESP32/PesajeRC_BLE_LED/PesajeRC_BLE_LED.ino>), [Android 1.0](<../05 Aplicación Android/Código fuente/PesajeRCAndroid/src/es/pesajerc/app/MainActivity.java>) y [Android 2.0](<../05 Aplicación Android/Código fuente/PesajeRCAndroidV2/src/es/pesajerc/app/MainActivity.java>).
