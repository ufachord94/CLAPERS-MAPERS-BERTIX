// PROPOSTA, no és el codi del TR: igual que l'annex B però sense aturar-se si l'MPU6050 no respon.
// Diferències marcades amb 'PROPOSTA #13'. Cal provar-lo amb la placa abans de la defensa.
#include <Wire.h>
#include <Adafruit_Sensor.h>
#include <Adafruit_BME280.h>
#include <Adafruit_MPU6050.h>
#include <BH1750.h>

// Creació dels objectes per als tres sensors I2C
Adafruit_BME280 bme;
Adafruit_MPU6050 mpu;
BH1750 lightMeter;

float pressioBase = 1013.25; // Pressió inicial de referència (hPa)
bool mpuOK = false;          // PROPOSTA #13

void setup() {
    // Iniciem la comunicació per cable USB amb l'ordinador
    Serial.begin(115200);
    while (!Serial) {
        delay(10);
    }

    // Iniciem el bus I2C als pins per defecte de l'ESP32 (SDA = 21, SCL = 22)
    Wire.begin(21, 22);

    // Comprovem que tots els sensors estiguin ben connectats
    if (!bme.begin(0x76)) {
        Serial.println("ERROR: No es detecta el sensor GY-BME280 (0x76).");
        while (1);
    }

    // PROPOSTA (incoherència #13): l'MPU6050 és opcional. Si no respon, seguim i enviem 0.
    mpuOK = mpu.begin(0x68);
    if (!mpuOK) {
        Serial.println("AVIS: MPU6050 (0x68) no respon; columnes d'acceleracio i gir a 0.");
    }

    if (!lightMeter.begin(BH1750::CONTINUOUS_HIGH_RES_MODE, 0x23)) {
        Serial.println("ERROR: No es detecta el sensor BH1750 (0x23).");
        while (1);
    }

    // Calibratge inicial: prenem la pressió actual com a punt 0 metres
    delay(500);
    pressioBase = bme.readPressure() / 100.0F;

    // Enviem la capçalera de les columnes en format CSV
    Serial.println("Temps_ms,Temp_C,Pressio_hPa,Altitud_m,Humitat_%,AccX_ms2,AccY_ms2,AccZ_ms2,GiroX_rads,GiroY_rads,GiroZ_rads,Llum_lux");
}

void loop() {
    // Temps transcorregut des de l'encesa (ms)
    unsigned long temps = millis();

    // Lectura del sensor ambiental GY-BME280
    float temperatura = bme.readTemperature();
    float pressio = bme.readPressure() / 100.0F;
    float altitud = bme.readAltitude(pressioBase);
    float humitat = bme.readHumidity();

    // Lectura de l'acceleròmetre i giroscopi MPU6050
    sensors_event_t a = {}, g = {}, tempMPU = {};
    if (mpuOK) mpu.getEvent(&a, &g, &tempMPU);

    // Lectura del sensor d'intensitat lumínica BH1750
    float llum = lightMeter.readLightLevel();

    // Ajuntem totes les dades en una sola línia separada per comes (CSV)
    String tramaCSV = String(temps) + "," +
                String(temperatura, 2) + "," +
                String(pressio, 2) + "," +
                String(altitud, 2) + "," +
                String(humitat, 2) + "," +
                String(a.acceleration.x, 2) + "," +
                String(a.acceleration.y, 2) + "," +
                String(a.acceleration.z, 2) + "," +
                String(g.gyro.x, 2) + "," +
                String(g.gyro.y, 2) + "," +
                String(g.gyro.z, 2) + "," +
                String(llum, 1);

    // Enviem la línia en directe a l'aplicació d'Arduino
    Serial.println(tramaCSV);

    // Esperem mig segon (500 ms) abans de la següent lectura
    delay(500);
}
