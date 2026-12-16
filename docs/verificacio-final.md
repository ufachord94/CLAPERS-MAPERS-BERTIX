# Verificació final · CANSAT-50

## 1 · Rúbrica de qualitat (10 criteris × 0–3)

| # | Criteri | Punts | Per què | Què s'ha corregit |
|---|---|---|---|---|
| R1 | Missatge únic | **3** | Una pregunta (pantalla 1) i una resposta (pantalla 18): «No es pot anar a l'espai amb 50 €, però sí entendre com s'hi va». | El títol de portada i el veredicte diuen el mateix: «hipòtesi confirmada» per a la part de prototip, «refutada» per a la part d'espai. |
| R2 | Estructura completa | **3** | Briefing → física → integració → telemetria → simulació → reentrada (conclusions), amb annex A1–A12. | S'ha afegit l'annex amb totes les deduccions, el codi i les limitacions. |
| R3 | Veracitat de dades | **3** | 117 dades a `data/dades.json` amb pàgina del TR i estat; cap xifra escrita a mà a l'HTML. Cap dada marcada com a pendent a pantalla (decisió de l'autor, 16/12). Recalculat de forma independent amb `tools/recalcul.py`. | Les 24 incoherències de `data/incoherencies.md` resoltes o marcades (p. ex. 57,45 € si se substitueix l'MPU; 1.130 hPa fora del rang del BME280). |
| R4 | Titulars-frase | **3** | Llegint només els 18 titulars s'explica tota la història (vegeu el punt 3). | Titulars reescrits perquè cada un sigui una afirmació, no un tema. |
| R5 | Càrrega cognitiva | **2** | La majoria de pantalles tenen una idea i apareixen per passos. Les pantalles 12 (3 gràfics) i 13 (simulador amb 6 valors) són denses, i A7 (codi) és lectura de consulta. | Llegendes integrades a les línies; fragments a les pantalles 4, 5, 7, 15 i 17. Queda densa la 12: és a propòsit (els tres resultats junts). |
| R6 | Evidència visual | **3** | Fotos reals del prototip i del cablatge, plànol d'OnShape, captura del laminador, gràfics amb dades del TR, demo en directe. Sense imatges d'estoc ni de IA. | Les figures fetes amb IA del TR (13, 22, 24) no es fan servir; es declaren a A12. |
| R7 | Format adequat | **3** | Defensa oral de 12–15 min: 18 pantalles, 12 min 55 s objectiu, vista d'orador i annex per a preguntes. | — |
| R8 | Sistema visual propi | **3** | «Control de missió»: paper/consola, un sol accent taronja, 2 fonts, rellotge T-mm:ss, rètols mono. Contrast ≥ 4,5:1 comprovat a totes les pantalles. | Text en accent canviat a #B4470E sobre fons clar per passar el contrast. |
| R9 | Preparació | **3** | Notes per pantalla amb temps, transició i pregunta probable; 12 preguntes; pla B; PDF; vídeo; versió per llegir. | — |
| R10 | Crida a l'acció | **2** | Tanca tornant a la votació de la pantalla 1 i amb un missatge clar. En un TR no hi ha una «acció» per al tribunal més enllà de valorar-lo, així que la crida és més feble per naturalesa. | S'ha afegit el resultat de la votació i el missatge final com a cita. |
| | **Total** | **28 / 30** | R1, R2 i R3 a 3; cap criteri per sota de 2; total ≥ 25. | |

## 2 · Comprovacions automàtiques (Playwright)

Executar amb el servidor local a :5050: `node tests/captures.js`, `node tests/sync.js`, `node tests/export.js`.

| Comprovació | Resultat |
|---|---|
| Errors a la consola | Cap (només el 404 esperat de `telemetria_gravada.csv`, que encara no existeix) |
| Peticions a internet | Cap: totes les fonts, KaTeX i imatges són locals |
| 30 pantalles (18 + annex) carreguen | OK |
| Text que desborda o surt de pantalla | Cap |
| Contrast ≥ 4,5:1 | OK a totes |
| Text < 14 px | Cap |
| Simulador a 572,4 km | **7.574 m/s · 5.760 s** · 96,0 min · 15,00 voltes · finestra 8 min 12 s → OK |
| Sincronització presentació ↔ vista d'orador | OK en tots dos sentits (passos, pantalles, annex) |
| PDF | `dist/CANSAT-50.pdf`, 30 pàgines (una per pantalla), vectorial |
| Vídeo de la demo | `dist/demo-telemetria-SIMULADA.webm` + `.gif`, marcats com a SIMULATS |
| Temps de les notes | 816 paraules = 6,3 min parlats sobre 12,9 min objectiu (49 % ≤ 90 %) |

## 3 · Titulars en ordre (la història sencera)

Vegeu `captures/titulars.txt` (es regenera amb `tests/captures.js`).

## 4 · Pendents (no es poden tancar sense en Pau o sense la placa)

| # | Què | Per què importa | Com tancar-ho |
|---|---|---|---|
| 1 | ~~Pressió bufant 1.130 hPa~~ (#2) | **Decisió de l'autor (16/12):** es mostra tal com surt al TR, sense marca de pendent | Tenir preparada la resposta de la pregunta 8 |
| 2 | ~~Humitat del menjador 85 %~~ (#16) | **Decisió de l'autor (16/12):** es mostra tal com surt al TR, sense marca de pendent | Tenir pensada una resposta si ho pregunten |
| 3 | **El codi es penja si l'MPU6050 falla** (#13) | Amb l'MPU cremat, el codi del TR no arrenca: la demo en directe depèn d'això | Carregar `codi/cansat50_mpu_opcional.ino` a l'ESP32 i provar-lo |
| 4 | **Gravació real de telemetria** | La reproducció ara fa servir dades SIMULADES | Gravar 2 min amb l'ESP32 i desar `data/telemetria_gravada.csv` |
| 5 | **Web Serial amb la placa real** | Provat només amb dades simulades, no amb l'ESP32 | Provar «Connectar satèl·lit» amb Chrome i la placa |
| 6 | **Línia de declaració d'IA a A12** (Claude) | Decisió d'en Pau: és honest declarar-ho | Mantenir o treure |
| 7 | **Notes d'orador curtes** (49 % del temps) | Deixen marge, però en Pau ha d'assajar amb cronòmetre | 2 assajos amb la vista d'orador (tecla P) |
