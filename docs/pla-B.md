# Pla B · si falla alguna cosa el dia de la defensa

**Regla d'or:** la presentació funciona 100 % sense internet. No cal res de la xarxa del centre.

## Abans d'entrar (checklist de 5 minuts)

- [ ] Carpeta `CLAPERS-MAPERS-BERTIX` copiada a **2 llapis USB** i al portàtil.
- [ ] `dist/CANSAT-50.pdf` també al mòbil i al correu (última opció).
- [ ] Portàtil carregat **i** carregador a la bossa. Adaptador HDMI/USB‑C.
- [ ] Al portàtil propi, servir la carpeta en local (`python3 -m http.server 5050` i obrir `http://localhost:5050`): així es carrega la gravació real `data/telemetria_gravada.csv` si l'has desada. Amb doble clic (`file://`) tot funciona, però la reproducció fa servir la gravació simulada.
- [ ] Obrir `index.html` amb **Chrome o Edge** (Web Serial només hi funciona). Tecla **F** = pantalla completa.
- [ ] ESP32 amb el codi carregat, cable USB **de dades** (no només de càrrega).
- [ ] Provar la pantalla 11 un cop: «Connectar satèl·lit» → triar el port → surten dades.
- [ ] Obrir la vista d'orador (tecla **P**) al portàtil i la presentació al projector.

## Si falla…

| Què falla | Què faig (sense aturar-me) | Què dic |
|---|---|---|
| **L'ESP32 no connecta / no surt el port** | Clico **«Reproduir gravació»**. La pantalla mostra l'etiqueta «Gravació simulada» (o «Gravació» si he desat la real a `data/telemetria_gravada.csv`). | «El cable ha decidit no col·laborar; us ensenyo una gravació. Fa exactament el mateix.» |
| **El sensor es desconnecta a mitja demo** | La pantalla mostra l'error del sensor; segueixo amb la gravació. | «Això també és telemetria: el satèl·lit avisa quan un sensor falla.» |
| **El llapis USB no es llegeix** | Segon llapis. Si tampoc: el portàtil propi. | — |
| **No puc fer servir el meu portàtil** (ordinador del centre) | Obro `index.html` des del llapis amb doble clic (funciona amb `file://`). Si el navegador és antic: obro `dist/CANSAT-50.pdf`. La demo, amb `dist/demo-telemetria-SIMULADA.webm`. | — |
| **El projector no funciona** | Presento des del portàtil girat cap al tribunal, o imprimeixo/passo el PDF. La llauna física passa de mà en mà a la pantalla 7. | «Us ho ensenyo de prop.» |
| **No hi ha so / vídeo no s'obre** | No cal: la presentació no té so. El GIF `dist/demo-telemetria-SIMULADA.gif` s'obre amb qualsevol visor. | — |
| **Em quedo en blanc** | Tecla **P**: a la vista d'orador hi ha 3–5 frases per pantalla i el rellotge. | — |
| **Vaig tard** (rellotge en vermell a la vista d'orador) | Salto amb **número + Enter**: 13 → 15 → 16 → 18. Pantalles retallables: 6, 9, 14. | — |

## Si em pregunten per una cosa de l'annex

Tecla **A** (entra/surt de l'annex) i després **número + Enter**: A3 = altitud, A5 = Δv, A7 = codi, A8 = pressupost… La taula completa és a `docs/preguntes-tribunal.md`.
