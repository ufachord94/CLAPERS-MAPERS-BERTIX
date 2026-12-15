# Incoherències del TR

> **Decisió 15/12/2026: propostes acceptades.** S'apliquen a la presentació tal com diu la columna «Proposta».
> **Encara obertes (falten dades, no decisió):** #2 (repetir la prova de pressió), #13 (codi actual de l'ESP32), #16 (humitat del menjador). Mentre no arribin, surten amb el distintiu `PENDENT`.

Font: PDF del TR (51 pàg.). Pàgina = número imprès = pàgina del PDF.
Recalcul independent: `tools/recalcul.py`. **Totes les xifres físiques quadren** (v = 7.574,16 m/s · h = 572,48 km · finestres 749,7 s i 491,6 s · Δv ideal 8.226,6 m/s · m₀/m_f = 24,05 · 2,37 kg). Els problemes són de coherència interna i de concepte.



## A · Les 12 de la llista adjunta (totes confirmades al PDF)

| # | Problema | On | Proposta |
|---|---|---|---|
| 1 | Cost total: **47,62 €** a l'abstract, **48,46 €** a l'annex A. La suma de l'annex dona 48,462 € | p. 2 vs p. 45 | Usar 48,46 € a tot arreu |
| 2 | Pressió **1.130 hPa** bufant amb una canyeta: el BME280 mesura de 300 a 1.100 hPa (full de dades Bosch). A més, bufar a l'aire lliure no dona +110 hPa | Fig. 28, p. 33 | Repetir la prova i gravar-la; no fer-ne xifra gegant |
| 3 | Finestra: abstract i conclusions diuen «8 a 12 minuts»; el càlcul diu 8 min 12 s (>10°) i 12 min 30 s (horitzó) **màxims**, i 5–8 min de mitjana | p. 2, 41 vs 37 | «Fins a 8–12 min; uns 5–8 de mitjana» |
| 4 | «El CanSat va ser dissenyat per funcionar com a càrrega secundària en missions LEO»: fals, un CanSat es llança amb coets petits a ~1 km | p. 17, motiu 3 | El CanSat és la maqueta; la missió LEO és hipotètica |
| 5 | Altitud «~500 km» (4.1) i després 572,4 km | p. 34 i p. 12 | 500 km = exemple teòric; 572,4 km = missió |
| 6 | Massa de vol 103 g amb pila AA, però el prototip va per USB i no té bateria. **I una AA (1,5 V) no pot alimentar l'ESP32 (3,3 V) sense convertidor** | p. 40 i p. 49 | La pila és un supòsit de vol (i insuficient) |
| 7 | «Passa per cada ciutat a la mateixa hora cada dia» exigeix òrbita heliosíncrona, no calculada. Anomena «inclinació» el desplaçament de 24° | p. 35 | «Traça que es repeteix cada dia» i «desplaçament longitudinal» |
| 8 | G amb signe negatiu (−6,67×10⁻¹¹) | p. 8, 10, 12 | Sempre positiva |
| 9 | Prova de llum: el mètode diu «màxima potència» dues vegades; els resultats diuen màxim / mínim / apagat | p. 32 vs 33 | Màxim / mínim / llums apagats |
| 10 | La càrrega útil teòrica només cita temperatura, pressió i IMU; el prototip té també humitat i llum | p. 21 vs 27 | Els 3 sensors reals |
| 11 | «Els components escollits són els següents:» i no hi ha llista | p. 22 | No afecta la presentació; corregir el document |
| 12 | 2,37 kg és una part proporcional d'un coet d'**una sola etapa**, i m_f inclou tancs i motors, no només el satèl·lit (el TR diu «1 kg correspon a l'estructura seca i el satèl·lit»). Els 1.600 m/s de pèrdues no tenen font. Ni el Δv ni la finestra tenen en compte la rotació de la Terra (~350 m/s d'ajuda a la latitud de Catalunya) | p. 38–40, 37 | Ordre de magnitud i **cota inferior**; dir-ho a limitacions |

## B · Noves que he trobat jo

| # | Problema | On | Per què importa | Proposta |
|---|---|---|---|---|
| 13 | **Amb el codi de l'annex B, el prototip no envia res si l'MPU6050 no respon**: `if (!mpu.begin(0x68)) { ... while (1); }` atura el programa. L'MPU està cremat | p. 46–47 vs p. 32 | **Crític per a la demo en directe.** O el xip encara respon per I2C, o el codi es va modificar per a les proves | Dir-me quin codi hi ha carregat a l'ESP32 avui. Si cal, versió amb l'MPU opcional (columnes a 0) |
| 14 | **Substituir l'MPU6050 (8,99 €) porta el total a 57,45 €: per sobre dels 50 €.** El guió de preguntes proposa respondre «falta substituir-lo» | p. 45 | Un membre del tribunal ho pot sumar en directe | Assumir-ho: «el prototip complet funcionant costaria 57,45 €; amb 50 € justos, o un sensor o l'altre» |
| 15 | El cost no inclou eines ni impressió (màquina de l'empresa d'Isaac González, soldador, cable USB, portàtil) | Annex A | Pregunta probable sobre costos ocults | Dir «cost de materials» |
| 16 | Humitat del **85 % al menjador a 22 °C**: un interior sol estar al 40–60 %. Cal comprovar-la | Fig. 25, p. 32 | Sembla error de lectura o de sensor | Repetir la prova o explicar-la |
| 17 | La «Figura 23: Esquema elèctric complet» és una foto del cablatge, no un esquema | p. 28 | No hi ha esquema per extreure | Dibuixo l'esquema vectorial a partir de la taula de la fig. 22 |
| 18 | La fig. 15 (Wikipedia) diu LEO 320–1.100 km, MEO 8.000–12.000 km, GEO 35.838 km; el text diu 160–2.000, 2.000–35.786 i 35.786 km | p. 17 vs 16–17 | Xifres contradictòries a la mateixa pàgina | A la presentació, els rangs del text i el diagrama propi |
| 19 | La fig. 13 (Kepler II, generada amb Gemini) és en castellà i mostra un planeta al voltant del Sol, no un satèl·lit | p. 14 | Imatge d'IA: el prompt prohibeix fer-la servir | Diagrama propi |
| 20 | El GEO no fa «exactament 24 h»: fa un dia sideri (23 h 56 min). Amb les constants del TR surt 23,94 h | p. 17 | Detall que un professor de física pot remarcar | «Un dia (sideri)» o «~24 h» |
| 21 | Calibratge «durant el primer segon»: el codi fa `delay(500)` i una sola lectura | p. 31 vs 47 | Menor | «Mig segon» |
| 22 | h = 572,476 km: arrodonit és 572,5 km; el TR trunca a 572,4 | p. 34 | Menor | Mantenir 572,4 per coherència amb el TR |
| 23 | L'índex té les pàgines desplaçades (Abstract a la p. 3 quan és a la 2) i dos annexos numerats «9» | p. 3–4 | Menor | Corregir el document |
| 24 | El marc teòric presenta la força centrípeta com una força diferent de la gravetat («mentre que la gravetat atrau... la centrípeta desvia») i després diu que és la mateixa | p. 6 vs 9 | Pregunta conceptual probable | La gravetat **és** la força centrípeta |

## Dades que no puc verificar i necessito
- **Telemetria real gravada** (`data/telemetria_gravada.csv`). Encara no n'hi ha cap; a la construcció en crearé un marcat com a SIMULAT.
- Codi actual carregat a l'ESP32 (punt 13).
- Fotos pròpies addicionals: OnShape, procés de soldadura, el prototip obert. Ara tinc: 2 fotos amb portàtil, la llauna sola, el pla d'OnShape, la captura del laminador i la foto del cablatge.
- Referències del simulador: l'ISS (~400 km) no surt al TR amb xifra; el GPS surt com «uns 20.000 km». Proposo usar les del TR (20.000 km) i treure l'ISS, o afegir-la marcada com a dada externa.
