#include <Arduino.h>
#include <Preferences.h>
#include <U8g2lib.h>

#define OLED_SH1106 0

constexpr char VERSION_FIRMWARE[] = "V09";
constexpr int PIN_GALGA = 0;
constexpr int PIN_CAL = 3;
constexpr int PIN_GIRO = 4;
constexpr int PIN_SDA = 6;
constexpr int PIN_SCL = 7;

#if OLED_SH1106
U8G2_SH1106_128X64_NONAME_F_HW_I2C oled(U8G2_R0, U8X8_PIN_NONE, PIN_SCL, PIN_SDA);
#else
U8G2_SSD1306_128X64_NONAME_F_HW_I2C oled(U8G2_R0, U8X8_PIN_NONE, PIN_SCL, PIN_SDA);
#endif

struct Curva {
  int32_t mv[4];
};

struct Pulsador {
  const int pin;
  bool lectura = HIGH;
  bool estable = HIGH;
  uint32_t ultimoCambio = 0;

  explicit Pulsador(int gpio) : pin(gpio) {}

  bool actualizar(uint32_t ahora) {
    const bool nivel = digitalRead(pin);
    if (nivel != lectura) {
      lectura = nivel;
      ultimoCambio = ahora;
    }
    if (nivel == estable || ahora - ultimoCambio < 30) {
      return false;
    }
    estable = nivel;
    return true;
  }
};

constexpr uint32_t PULSACION_LARGA_MS = 3000;
constexpr int SEPARACION_MIN_MV = 5;
constexpr float MM_BAJO = 2.50f;
constexpr float ALTURAS_MM[] = {MM_BAJO, 10.0f, 20.0f, 30.0f};
constexpr int PUNTOS = 4;
constexpr float MM_REFERENCIA_SUPERIOR = 48.30f;
constexpr char CLAVE_CURVA[] = "curva_v4";
constexpr char CLAVE_ANTERIOR[] = "curva_v3";

Preferences memoria;
Pulsador cal(PIN_CAL);
Pulsador giro(PIN_GIRO);
Curva curvaGuardada{};
Curva pendiente{};
bool memoriaDisponible = false;
int puntosGuardados = 0;
bool pantallaInvertida = false;
int etapa = -1;
uint32_t inicioCal = 0;
bool esperaCalLarga = false;
uint32_t avisoDesde = 0;
const char *aviso = nullptr;
bool filtroIniciado = false;
float mmFiltrados = 0.0f;
float mmPantalla = 0.0f;

int leerMv() {
  constexpr unsigned muestras = 32;
  uint32_t total = 0;
  for (unsigned i = 0; i < muestras; ++i) {
    total += analogReadMilliVolts(PIN_GALGA);
    delay(1);
  }
  return (total + muestras / 2) / muestras;
}

bool curvaValida(const Curva &curva, int puntos) {
  const bool creciente = curva.mv[1] > curva.mv[0];
  for (int i = 0; i < puntos; ++i) {
    const int mv = curva.mv[i];
    if (mv < 0 || mv > 2500) {
      return false;
    }
    if (i > 0) {
      const int salto = mv - curva.mv[i - 1];
      if ((creciente ? salto : -salto) < SEPARACION_MIN_MV) {
        return false;
      }
    }
  }
  return true;
}

float interpolar(int mv, int mvA, int mvB, float mmA, float mmB) {
  return mmA + (mv - mvA) * (mmB - mmA) / (mvB - mvA);
}

float calcularAltura(int mv) {
  float mm;
  if (puntosGuardados == 0) {
    mm = mv <= 2048
        ? interpolar(mv, 1931, 2048, MM_BAJO, 20.0f)
        : interpolar(mv, 2048, 2189, 20.0f, MM_REFERENCIA_SUPERIOR);
  } else {
    const auto &p = curvaGuardada.mv;
    const bool creciente = p[1] > p[0];
    int tramo = 0;
    while (tramo < puntosGuardados - 2 &&
           (creciente ? mv > p[tramo + 1] : mv < p[tramo + 1])) {
      ++tramo;
    }
    mm = interpolar(mv, p[tramo], p[tramo + 1],
                    ALTURAS_MM[tramo], ALTURAS_MM[tramo + 1]);
  }
  return mm < MM_BAJO ? MM_BAJO : mm;
}

float estabilizarPantalla(float mm) {
  constexpr float BANDA_MM = 0.20f;
  if (!filtroIniciado) {
    mmFiltrados = mm;
    mmPantalla = roundf(mm * 10.0f) / 10.0f;
    filtroIniciado = true;
    return mmPantalla;
  }
  const float diferencia = mm - mmFiltrados;
  mmFiltrados += (fabsf(diferencia) > 0.6f ? 0.55f : 0.18f) * diferencia;
  if (fabsf(mmFiltrados - mmPantalla) >= BANDA_MM) {
    mmPantalla = roundf(mmFiltrados * 10.0f) / 10.0f;
  }
  return mmPantalla;
}

void mostrarAviso(const char *mensaje) {
  aviso = mensaje;
  avisoDesde = millis();
}

void confirmarPunto() {
  pendiente.mv[etapa] = leerMv();
  if (pendiente.mv[etapa] < 0 || pendiente.mv[etapa] > 2500 ||
      (etapa > 0 && !curvaValida(pendiente, etapa + 1))) {
    mostrarAviso("Revise altura");
    return;
  }
  if (etapa < PUNTOS - 1) {
    ++etapa;
    aviso = nullptr;
    return;
  }
  if (!memoriaDisponible ||
      memoria.putBytes(CLAVE_CURVA, &pendiente, sizeof(pendiente)) != sizeof(pendiente)) {
    mostrarAviso("Error memoria");
    return;
  }
  curvaGuardada = pendiente;
  puntosGuardados = PUNTOS;
  filtroIniciado = false;
  etapa = -1;
  mostrarAviso("CAL GUARDADA");
  Serial.printf("CAL GUARDADA: %ld / %ld / %ld / %ld mV\n",
                static_cast<long>(curvaGuardada.mv[0]),
                static_cast<long>(curvaGuardada.mv[1]),
                static_cast<long>(curvaGuardada.mv[2]),
                static_cast<long>(curvaGuardada.mv[3]));
}

void dibujar(uint32_t ahora) {
  oled.clearBuffer();
  oled.setFont(u8g2_font_6x12_tf);
  const bool mostrarMensaje = aviso && ahora - avisoDesde < 1800;
  if (etapa >= 0) {
    const char *pasos[] = {"Tope inferior", "Ponga a 10 mm", "Ponga a 20 mm", "Ponga a 30 mm"};
    oled.setCursor(4, 13);
    oled.print("CALIBRACION ");
    oled.print(etapa + 1);
    oled.print("/4");
    oled.drawStr(4, 34, pasos[etapa]);
    oled.drawStr(4, 55, mostrarMensaje ? aviso : "Pulse CAL");
  } else {
    const float mm = estabilizarPantalla(calcularAltura(leerMv()));
    oled.drawStr(2, 11, mostrarMensaje ? aviso : "JACRC");
    oled.drawStr(126 - oled.getStrWidth(VERSION_FIRMWARE), 11, VERSION_FIRMWARE);
    oled.drawStr(108, 60, "mm");
    if (mm > (puntosGuardados ? ALTURAS_MM[puntosGuardados - 1] : MM_REFERENCIA_SUPERIOR)) {
      oled.drawStr(2, 60, "ESTIMADO");
    }
    char medida[12];
    snprintf(medida, sizeof(medida), "%.1f", mm);
    oled.setFont(u8g2_font_logisoso32_tf);
    // On a two-tone OLED, the yellow band occupies the bottom after rotation.
    const int baseNumero = pantallaInvertida ? 45 : 49;
    oled.drawStr((128 - oled.getStrWidth(medida)) / 2, baseNumero, medida);
  }
  oled.sendBuffer();
}

void setup() {
  Serial.begin(115200);
  pinMode(PIN_CAL, INPUT_PULLUP);
  pinMode(PIN_GIRO, INPUT_PULLUP);
  analogReadResolution(12);
  analogSetPinAttenuation(PIN_GALGA, ADC_11db);
  memoriaDisponible = memoria.begin("jacrc", false);
  if (memoriaDisponible) {
    constexpr size_t bytesAnteriores = 3 * sizeof(int32_t);
    if (memoria.getBytesLength(CLAVE_CURVA) == sizeof(curvaGuardada) &&
        memoria.getBytes(CLAVE_CURVA, &curvaGuardada, sizeof(curvaGuardada)) ==
            sizeof(curvaGuardada) &&
        curvaValida(curvaGuardada, PUNTOS)) {
      puntosGuardados = PUNTOS;
    } else if (memoria.getBytesLength(CLAVE_ANTERIOR) == bytesAnteriores &&
               memoria.getBytes(CLAVE_ANTERIOR, curvaGuardada.mv, bytesAnteriores) ==
                   bytesAnteriores &&
               curvaValida(curvaGuardada, 3)) {
      puntosGuardados = 3;
    }
  }
  oled.setI2CAddress(0x3C << 1);
  oled.begin();
  Serial.printf("JACRC %s | Mantenga CAL mas de 3 s para calibrar.\n", VERSION_FIRMWARE);
}

void loop() {
  static uint32_t ultimoDibujo = 0;
  const uint32_t ahora = millis();
  if (cal.actualizar(ahora) && cal.estable == LOW) {
    if (etapa < 0) {
      inicioCal = ahora;
      esperaCalLarga = true;
    } else {
      confirmarPunto();
    }
  }
  if (etapa < 0 && esperaCalLarga && cal.estable == LOW && cal.lectura == LOW &&
      ahora - inicioCal > PULSACION_LARGA_MS) {
    esperaCalLarga = false;
    pendiente = {};
    etapa = 0;
    aviso = nullptr;
  }
  if (giro.actualizar(ahora) && giro.estable == LOW) {
    pantallaInvertida = !pantallaInvertida;
    oled.setDisplayRotation(pantallaInvertida ? U8G2_R2 : U8G2_R0);
  }
  if (ahora - ultimoDibujo >= 100) {
    ultimoDibujo = ahora;
    dibujar(millis());
  }
  while (Serial.available()) {
    const int comando = Serial.read();
    if (comando == 'm' || comando == 'M') {
      const int mv = leerMv();
      Serial.printf("%d mV | directa %.2f mm | OLED %.1f mm | %s\n", mv, calcularAltura(mv), mmPantalla,
                    puntosGuardados == 4 ? "calibracion 4 puntos" :
                    puntosGuardados == 3 ? "calibracion 3 puntos" : "curva inicial");
    }
  }
  delay(5);
}

