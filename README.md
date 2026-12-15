# CANSAT-50 · Presentació del TR de Pau Clapera

«És possible dissenyar un satèl·lit amb menys de 50 €?»

## Obrir-la
```bash
npm run serve        # o: python3 -m http.server 5050
```
Obre http://localhost:5050 amb **Chrome o Edge**. Web Serial només funciona amb localhost o https.
Amb doble clic a `index.html` també s'obre, però sense la connexió en directe.

## Tecles
→ / espai / clic: següent · ← anterior · número + Enter: anar a la pantalla · F: pantalla completa
Pantalla 1: + / − compten les mans alçades · Pantalla 13: ↑ ↓ canvien l'altitud

## Dades
- `data/dades.json`: totes les xifres, amb la pàgina del TR i l'estat. Es regenera amb `python3 tools/genera_dades.py`.
- `data/incoherencies.md`: les contradiccions del TR i les decisions preses.
- `data/telemetria_SIMULAT.csv`: **simulat**. Hi has de posar una gravació real com a `data/telemetria_gravada.csv` (té prioritat).

## Proves
`node tests/captures.js` fa les captures a 1920×1080, bloqueja la xarxa externa, revisa la consola i els desbordaments, i comprova el simulador.
