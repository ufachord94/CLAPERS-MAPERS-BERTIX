# Preguntes de física quàntica · CANSAT-50

El TR no tracta física quàntica, però el tribunal pot connectar-hi el projecte a partir del temari de 2n de Batxillerat. Totes les preguntes surten d'alguna cosa que hi ha a la presentació (sensor de llum, plaques solars, radiació, ESP32, òrbita).

**Si et pregunten una cosa que no saps:** «Al TR no ho vaig treballar, però el que sé és…» i dius el principi bàsic. No t'inventis xifres.

Constants: h = 6,626·10⁻³⁴ J·s · ħ = 1,055·10⁻³⁴ J·s · hc ≈ 1.240 eV·nm.

---

## Molt probables

### 1. «Com funciona el sensor de llum BH1750?» (pantalles 10–12)
Porta un **fotodíode de silici**. Quan hi arriba un fotó amb prou energia, arrenca un electró i genera un corrent: és l'**efecte fotoelèctric** (intern). Cada fotó porta una energia **E = h·f**. El xip converteix aquest corrent en lux.
*Dada:* Einstein va explicar l'efecte fotoelèctric el 1905 i per això va rebre el Nobel de 1921.

### 2. «Si poso més llum, els electrons surten amb més energia?»
**No.** Més intensitat vol dir **més fotons**, i per tant més electrons i més corrent: per això el sensor marca 750 lux amb la llanterna al màxim i 45 al mínim. L'energia de cada electró depèn de la **freqüència** de la llum, no de la intensitat. És la idea clau que la física clàssica no podia explicar.

### 3. «Les plaques solars que li falten al satèl·lit, com funcionen?» (pantalla 17)
Amb el **mateix principi**: l'efecte fotovoltaic. Els fotons del Sol alliberen electrons al silici i la unió del panell els empeny en un sentit, i això dona corrent. El sensor de llum i una placa solar són, en el fons, el mateix fenomen; el sensor mesura el corrent i la placa l'aprofita.

### 4. «Per què l'electrònica normal no aguanta la radiació de l'espai?» (pantalla 17)
A l'òrbita hi ha **partícules d'alta energia** (protons i ions dels raigs còsmics i dels cinturons de radiació). Quan una travessa el xip, ionitza el silici i deixa una càrrega que pot **canviar un bit** de 0 a 1 o, a la llarga, danyar el transistor. Per això els satèl·lits fan servir xips protegits i blindatge. L'ESP32 del prototip no en té.

---

## Probables

### 5. «Té sentit parlar de la longitud d'ona del teu satèl·lit?»
Segons De Broglie, tot objecte té una longitud d'ona **λ = h / (m·v)**. Per als meus 0,103 kg a 7.574 m/s:
λ = 6,626·10⁻³⁴ / (0,103 · 7.574) ≈ **8,5·10⁻³⁷ m**, uns 10²¹ vegades més petita que un protó. Per això el satèl·lit es comporta com un objecte clàssic i el puc calcular amb Newton i Kepler.

### 6. «El principi d'incertesa no impedeix saber on és exactament el satèl·lit?»
Heisenberg diu **Δx·Δp ≥ ħ/2**. Si volgués saber la posició amb un error d'1 nanòmetre, la incertesa mínima de la velocitat seria Δv ≥ ħ / (2·m·Δx) ≈ **5·10⁻²⁵ m/s**. És tan petita que, a la pràctica, no afecta. Els límits reals vénen de l'atmosfera, el GPS o el sensor, no de la quàntica.

### 7. «Quin color de llum detecta millor el sensor?»
El fotodíode porta un filtre perquè respongui **com l'ull humà**, que és més sensible al verd (uns 555 nm). Un fotó d'aquesta llum porta E = 1.240 / 555 ≈ **2,2 eV**. El silici necessita com a mínim uns **1,12 eV** (la seva banda prohibida) per alliberar un electró, i per això no detecta llum de més d'uns 1.100 nm.

---

## Possibles (per lluir-te)

### 8. «Els satèl·lits GPS fan servir física quàntica?»
Sí: porten **rellotges atòmics**. El segon es defineix com 9.192.631.770 oscil·lacions de la radiació que emet l'àtom de **cesi-133** quan salta entre dos nivells d'energia. Que l'energia de l'àtom estigui **quantitzada** és el que fa que aquesta freqüència sigui exacta.

### 9. «Es pot fer comunicació quàntica amb satèl·lits?»
Sí. El satèl·lit xinès **Micius** (2016) va enviar parelles de fotons **entrellaçats** a dues estacions separades **1.203 km**, i l'entrellaçament es va mantenir (Science, 2017). Serveix per a comunicacions que no es poden espiar. Amb 50 € és impossible: calen làsers, telescopis i detectors d'un sol fotó.

### 10. «Com saben els satèl·lits de què està feta l'atmosfera?»
Per **espectroscòpia**. Cada molècula només absorbeix fotons de freqüències concretes, perquè els seus nivells d'energia estan quantitzats (com en el model de Bohr). Mesurant quines freqüències falten en la llum, se sap quins gasos hi ha (ozó, CO₂, vapor d'aigua).

---

## Fonts
- Nobel de Física 1921, Einstein (efecte fotoelèctric): https://www.nobelprize.org/prizes/physics/1921/summary/
- Definició del segon (cesi-133): BIPM, https://www.bipm.org/en/si-base-units/second
- Micius, entrellaçament a 1.203 km: Yin et al., *Science* 356, 1140 (2017), https://www.science.org/doi/10.1126/science.aan3211
- BH1750 (fotodíode amb resposta propera a l'ull humà): full de dades de ROHM.
