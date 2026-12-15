"""CSV de telemetria SIMULAT per al pla B, fins que hi hagi una gravació real.
Mateixa capçalera que l'annex B. Les columnes de l'MPU6050 van a 0 (sensor cremat)."""
import math, random, json
random.seed(50)
H="Temps_ms,Temp_C,Pressio_hPa,Altitud_m,Humitat_%,AccX_ms2,AccY_ms2,AccZ_ms2,GiroX_rads,GiroY_rads,GiroZ_rads,Llum_lux"
rows=[H]; p0=1012.80; t0=1180; blow=0.0; warm=0.0
for i in range(240):            # 120 s a 2 Hz
    s=i*0.5
    lux=318+random.gauss(0,2.5)
    if 20<=s<30: lux=4+random.gauss(0,.6)          # l'orador tapa el sensor
    if 70<=s<80: lux=750+random.gauss(0,6)         # llanterna del mòbil
    if 45<=s<50: blow=min(blow+0.6,1.9)            # bufa amb la canyeta
    else: blow*=0.55
    if 45<=s<50: warm=min(warm+0.12,0.7)
    else: warm*=0.97
    p=p0+blow+random.gauss(0,.04)
    T=22.4+warm+0.003*s+random.gauss(0,.03)
    hum=48.0+warm*9+random.gauss(0,.15)
    alt=44330*(1-(p/p0)**0.1903)
    rows.append(f"{t0+i*500},{T:.2f},{p:.2f},{alt:.2f},{hum:.2f},0.00,0.00,0.00,0.00,0.00,0.00,{max(lux,0):.1f}")
csv="\n".join(rows)+"\n"
open("data/telemetria_SIMULAT.csv","w").write(csv)
open("data/telemetria_SIMULAT.js","w").write("/* SIMULAT: substituir per data/telemetria_gravada.csv real */\nwindow.TELEMETRIA_SIMULAT="+json.dumps(csv)+";\n")
print(len(rows)-1,"files")
