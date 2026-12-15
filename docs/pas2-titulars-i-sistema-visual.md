# Pas 2 · Titulars-frase definitius i sistema visual

## Titulars (18 pantalles · 12:55)

Canvis respecte al guió original: s'hi han aplicat les incoherències acceptades (#3, #12, #14, #24), tots els titulars tenen com a màxim 14 paraules i s'ha corregit el «55 g» de la pantalla 1. El prototip sencer pesa 80 g; 55,20 g és només el xassís.

| # | Fase | Titular-frase | Evidència | Temps |
|---|---|---|---|---|
| 1 | Briefing T-10 | Es pot fer un satèl·lit amb menys de 50 €? Aquesta llauna ho intenta | Foto real de la llauna + «80 g · 48,46 €» + votació a mà alçada | 0:40 |
| 2 | Briefing | Des de 1999, els CubeSats porten l'espai de les agències a les universitats | Línia de temps: 1999 Cal Poly + Stanford → cub de 10 cm, 1,33 kg | 0:35 |
| 3 | Briefing | La meva hipòtesi: podré construir el prototip, però no un que sobrevisqui a l'espai | Dues caselles buides: «prototip» / «apte per a l'espai» | 0:25 |
| 4 | Física T-08 | Un satèl·lit no flota: cau sense parar, però tan ràpid que mai toca terra | Bala de canó de Newton animada (4 trajectòries) | 0:50 |
| 5 | Física | La gravetat fa de força centrípeta: la velocitat només depèn de l'altura | F_g = F_c → v = √(GM/r), la *m* es ratlla | 0:50 |
| 6 | Física | Com més amunt, més lent: de 96 minuts per volta a un dia sencer | **Xifra gegant**: 96 min (572 km) vs 23 h 56 min (35.786 km) + Kepler III | 0:40 |
| 7 | Integració T-06 | Un satèl·lit és una plataforma que manté viva una càrrega útil | Subsistemes: estructura, OBC i payload en verd; EPS i TT&C en gris | 0:40 |
| 8 | Integració | Un cub de 6 peces era massa complex: el vaig redissenyar com una llauna de 2 | Abans/després: CubeSat 1U → pla d'OnShape 66 × 115 mm | 0:40 |
| 9 | Integració | 14 h 48 min d'impressió per a un xassís de només 55,20 g | Xifra gegant + captura del laminador + 38,09 g de suports | 0:35 |
| 10 | Integració | Tres sensors i un cervell es parlen per un sol parell de cables | Bus I2C animat (SDA 21 / SCL 22 · 0x76, 0x68, 0x23) | 0:45 |
| 11 | Telemetria T-03 | En directe: el satèl·lit mesura aquesta sala dues vegades per segon | Demo Web Serial · pla B: gravació | 1:20 |
| 12 | Telemetria | Els sensors ambiental i de llum responen; la IMU es va cremar en soldar-la | 3 mini-gràfics (temp./humitat, pressió, lux) + MPU6050 en vermell | 0:45 |
| 13 | Simulació T-01 | A 572,4 km faria 15 voltes al dia a 7,57 km/s | Simulador orbital amb slider | 0:55 |
| 14 | Simulació | Des de Catalunya l'escoltaríem 5–8 minuts per passada, 12 com a màxim | Triangle Terra–estació–satèl·lit + 4–6 passades/dia | 0:40 |
| 15 | Simulació | Per pujar-hi 103 g calen, com a mínim, 2,37 kg de combustible | 24 blocs (23 combustible + 1) → llauna vs 2,37 kg a escala | 0:40 |
| 16 | Reentrada T-00 | Tot el prototip ha costat 48,46 €: 1,54 € per sota del límit | Barra de pressupost per components + segment discontinu «MPU nou → 57,45 €» | 0:35 |
| 17 | Reentrada | Li falten energia, ràdio, blindatge i un material que aguanti més de 45 °C | Llauna amb les 4 peces que falten assenyalades | 0:45 |
| 18 | Reentrada | No es pot anar a l'espai amb 50 €, però sí entendre com s'hi va | Caselles de la pantalla 3 (prototip ✓ / espai ✗) + missatge únic + votació | 0:35 |

**Prova dels titulars seguits:** expliquen la pregunta, la física, la construcció, els resultats, la missió hipotètica i el veredicte, sense necessitat de veure cap diapositiva.

**Ritme de composicions:** foto · línia de temps · caselles · diagrama · diagrama · **xifra** · diagrama · foto · xifra · diagrama · consola · gràfics · consola · consola · xifra/diagrama · barra · foto · tancament. Cap composició es repeteix més de 2 vegades seguides. La pantalla 14 és la tercera consola consecutiva, però canvia de composició: és un diagrama geomètric.

## Sistema visual

### Color: contrast WCAG calculat

**Mode clar (relat)**: fons `#F6F5F1`

| Rol | Hex | Contrast | Ús |
|---|---|---|---|
| Text | `#14161A` | 16,6:1 | Tot |
| Text secundari | `#5C6068` | 5,8:1 | Peus, unitats, fonts |
| Accent (fons/traç) | `#FF6A13` | **2,6:1 ✗ com a text** | Només blocs de color, traces, barres. **Mai text**, tampoc xifres grans (no arriba ni al 3:1) |
| Accent text | `#B4470E` | 5,0:1 | Xifra clau sobre clar |
| Funciona | `#157A43` | 4,9:1 | Text verd (el `#1F9D55` original fa 3,2:1 i no passa) |
| Falla | `#B73636` | 5,4:1 | Text vermell (el `#D64545` original fa 4,0:1 i no passa) |

**Mode consola (pantalles 11, 13, 14, 15)**: fons `#0B0E14`

| Rol | Hex | Contrast |
|---|---|---|
| Text | `#E8E6E1` | 15,5:1 |
| Secundari | `#A6AEBB` | 8,6:1 |
| Accent | `#FF6A13` | 6,7:1, lliure |
| Funciona | `#3DD68C` | 10,3:1 |
| Falla | `#FF7A7A` | 7,7:1 |

El color semàntic sempre va acompanyat de text o icona (✓ / ✗ / «CREMAT»), mai el color sol.

### Tipografia (2 famílies, woff2 local via `@fontsource`)
- **Space Grotesk**: titulars de 56 px (màxim 2 línies) i cos de 30 px.
- **JetBrains Mono** (`tabular-nums`): xifres gegants de 160–220 px, telemetria, rellotge de missió i codi.
- Mínims a 1920×1080: cos ≥ 28 px; etiquetes de gràfic ≥ 24 px.

### Motiu i retícula
- **Traça orbital**: una el·lipse d'1,5 px, que reapareix com a fil conductor entre pantalles. El rellotge de missió (T-10:00 → T+00:00) va a dalt a la dreta.
- **Quadrícula de telemetria**: línies de 1 px al 6 % d'opacitat, en mòdul de 40 px, només a les pantalles consola.
- Marge de 96 px i 12 columnes.

### Moviment
0,4–1,2 s, `cubic-bezier(.2,.7,.2,1)` (ease-out). Només en 5 llocs: bala de canó, vector velocitat, paquets I2C, barra de pressupost i òrbita del simulador. Amb `prefers-reduced-motion`, es mostra l'estat final directament.

### Stack
HTML, CSS i JS natius, sense build. KaTeX local (npm). Fonts de `@fontsource` copiades a `/assets/fonts`. Servidor amb `npx serve`, necessari per a Web Serial.
