# CANSAT-50 · Presentació del TR de Pau Clapera

«És possible dissenyar un satèl·lit amb menys de 50 €?» · Concepte: Control de Missió.

## Obrir-la
```bash
npm run serve:py     # o: python3 -m http.server 5050
```
Obre http://localhost:5050 amb **Chrome o Edge**. Web Serial només funciona amb localhost o https.
Amb doble clic a `index.html` també s'obre (100 % sense internet). Llavors la reproducció fa servir la gravació simulada.

| Fitxer | Què és |
|---|---|
| `index.html` | La presentació (18 pantalles + annex A1–A12) |
| `speaker.html` | Vista d'orador: notes, temps, pantalla següent (tecla **P** des de la presentació) |
| `lectura.html` | Versió per llegir sola (scroll), generada del mateix contingut |
| `dist/CANSAT-50-autocontingut.html` | Tota la presentació en un sol fitxer (`python3 tools/empaqueta.py`) |
| `dist/CANSAT-50.pdf` | PDF, una pàgina per pantalla |
| `dist/demo-telemetria-SIMULADA.webm/.gif` | Vídeo de la demo (pla B), amb dades SIMULADES |

## Tecles
→ / espai / clic: següent · ← anterior · número + Enter: anar a la pantalla · **A**: annex · **P**: vista d'orador · **F**: pantalla completa
Pantalla 1: + / − compten les mans alçades · Pantalla 13: ↑ ↓ canvien l'altitud

## Dades
- `data/dades.json`: totes les xifres, amb la pàgina del TR i l'estat. Es regenera amb `python3 tools/genera_dades.py`. Cap xifra està escrita a mà a l'HTML.
- `data/incoherencies.md`: les contradiccions del TR i les decisions preses.
- `data/telemetria_SIMULAT.csv`: **simulat**. Hi has de posar una gravació real com a `data/telemetria_gravada.csv` (té prioritat).
- `tools/recalcul.py`: recàlcul independent de tota la física.

## Documents de preparació
- `docs/guio-complet.md` (text sencer) · `docs/notes-orador.md` (`python3 tools/genera_notes.py`) · `docs/preguntes-tribunal.md` · `docs/pla-B.md` · `docs/verificacio-final.md` (rúbrica i pendents)

## Regenerar i provar
```bash
python3 tools/genera_lectura.py     # després de canviar index.html o js/notes.js
node tests/captures.js              # captures, consola, xarxa, desbordaments, contrast, simulador
node tests/sync.js                  # presentació ↔ vista d'orador
node tests/export.js                # PDF i vídeo a dist/
```
