# 12 preguntes dures del tribunal

Cada resposta té 2–3 frases i diu quina pantalla d'annex la recolza (tecla **A** a la presentació, després **número + Enter** dins l'annex o fletxes). Les xifres són les de `data/dades.json`.

| # | Pregunta | Resposta (2–3 frases) | Suport |
|---|---|---|---|
| 1 | **«Si no ha anat a l'espai, per què dius que la hipòtesi es confirma?»** | La hipòtesi té dues parts: construir un prototip funcional per menys de 50 € i que pugui sobreviure a l'espai. La primera es confirma (48,46 €, mesura i transmet); la segona es refuta, i ho dic a la pantalla 18. | Pantalla 18 · A11 |
| 2 | **«L'MPU6050 es va cremar. Llavors el pressupost real no supera els 50 €?»** | Sí: si el substitueixo, el total passa a 57,45 €. Per això dic que el prototip que funciona (3 sensors, 2 d'ells mesurant) costa 48,46 €, i que amb IMU nova no compliria el límit. | Pantalla 16 · A8 |
| 3 | **«Dins dels 48,46 € hi ha l'eina, el soldador, l'ordinador?»** | No. Només compto el material que queda dins el satèl·lit; impressora, soldador, cable USB i portàtil eren prestats o ja els tenia. Un pressupost complet els hauria d'amortitzar, i ho declaro com a limitació. | A8 · A11 |
| 4 | **«D'on surt l'altitud de 572,4 km?»** | Imposo 15 voltes al dia, per tant T = 86.400 / 15 = 5.760 s. Amb la tercera llei de Kepler surt r = 6.943 km, i restant el radi de la Terra, h ≈ 572,4 km. | A3 · A2 |
| 5 | **«Per què la velocitat no depèn de la massa del satèl·lit?»** | Perquè la massa apareix als dos costats d'igualar gravetat i força centrípeta i es simplifica: v = √(GM/r). Una llauna de 80 g i l'ISS a la mateixa altura van igual de ràpid. | A1 |
| 6 | **«Els 1.600 m/s de pèrdues d'on els treus?»** | És un supòsit, no un càlcul meu: és l'ordre de magnitud habitual de pèrdues per gravetat i fregament que es fa servir en llançadors. A la presentació està marcat com a «supòsit». | A5 |
| 7 | **«2,37 kg de combustible: això és un coet de veritat?»** | No. És el càlcul ideal d'una sola etapa amb Isp 315 s per posar 103 g en òrbita; un coet real necessita estructura, motors i etapes, i multiplicaria la massa. Serveix per mostrar la proporció: de cada 24 kg a la rampa, només 1 arriba. | A6 · A5 |
| 8 | **«La pressió de 1.130 hPa supera el rang del BME280. Com pot ser?»** | El full de dades de Bosch garanteix la precisió fins a 1.100 hPa; per sobre, el sensor encara dona lectura però fora de l'abast calibrat. El que demostra la prova és que el sensor detecta la pujada de pressió (de 1.020 a 1.130 hPa); el valor exacte s'hauria de confirmar amb una altra mesura. | Pantalla 12 · A11 |
| 9 | **«La humitat del menjador al 85 %? Sembla molt alta.»** | Ho és: és poc habitual a l'interior. No tinc el registre original per comprovar-ho, així que està marcada com a pendent i no la faig servir per treure conclusions. | Pantalla 12 · A11 |
| 10 | **«Si l'MPU falla, el teu codi es penja. Com és que la demo funciona?»** | El codi del TR fa un bucle infinit si no troba l'MPU6050. Per a la demo hi ha una versió que avisa i continua sense l'IMU, però està marcada com a proposta i encara s'ha de provar a la placa. | A7 |
| 11 | **«Quant temps podries parlar amb el satèl·lit des de Catalunya?»** | Com a màxim 12,5 min en una passada ideal; amb 10° d'elevació mínima, 8 min 12 s. Comptant 4–6 passades al dia, són 25–35 min diaris, una estimació que no té en compte la rotació de la Terra. | A4 · Pantalla 14 |
| 12 | **«Quina part ha fet la IA?»** | Tres figures del TR (13, 22 i 24) es van fer amb Gemini, i ho indico a cada figura. El disseny del xassís, els càlculs i les proves són meus, i aquesta presentació s'ha muntat amb ajuda de Claude, també declarat. | A12 |

## Si el tribunal pregunta una cosa que no saps

1. Repeteix la pregunta en veu alta (guanyes 3 segons).
2. Digues què saps segur i on acaba: «Això el TR no ho mesura; el que sí que tinc és…».
3. Mai inventis una xifra: totes les xifres de la presentació surten de `data/dades.json`, amb la pàgina del TR.
