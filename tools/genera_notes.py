"""Genera docs/notes-orador.md a partir de js/notes.js i comprova el temps: 130 paraules/min, total <= 90 % del temps objectiu."""
import re, json, sys
src = open('js/notes.js', encoding='utf-8').read()
obj = src[src.index('{'):src.rindex('}') + 1]
obj = re.sub(r'(\n\s*)(\d+):', r'\1"\2":', obj); obj = re.sub(r'(\{|,)\s*(gest|t):', r'\1"\2":', obj); obj = re.sub(r',(\s*[\]}])', r'\1', obj)
N = json.loads(obj)
sp = open('speaker.html', encoding='utf-8').read()
T = {int(k): int(v) for k, v in re.findall(r'(\d+):(\d+)', re.search(r'TIME\s*=\s*\{([^}]*)\}', sp).group(1))}
tit = {a: c for a, b, c in re.findall(r'data-n="(\d+)"[^>]*>.*?<h([12]) class="headline[^>]*>(.*?)</h\2>', open('index.html', encoding='utf-8').read(), re.S)}
DD = json.load(open('data/dades.json', encoding='utf-8')); DD = {d['id']: d for d in (DD if isinstance(DD, list) else DD.get('dades', DD.values()))}
def fv(m):
    v = DD[m.group(1)]['valor']; d = m.group(2)
    if isinstance(v, str): return v
    t = f"{v:,.{int(d) if d else (0 if float(v).is_integer() else 2)}f}"
    return t.replace(',', ' ').replace('.', ',').replace(' ', '.')
fill = lambda h: re.sub(r'<span[^>]*data-v="([^"]+)"(?:[^>]*data-d="(\d)")?[^>]*>\s*</span>', fv, h)
clean = lambda h: re.sub(r'\s+', ' ', re.sub(r'<[^>]+>', '', fill(h))).replace('&nbsp;', ' ').strip()
WPM = 130
# pregunta probable del tribunal per pantalla (número de docs/preguntes-tribunal.md)
PQ = {1: 1, 3: 1, 4: 5, 5: 5, 6: 4, 7: 3, 8: 3, 9: 3, 10: 10, 11: 10, 12: 8, 13: 4, 14: 11, 15: 7, 16: 2, 17: 6, 18: 1}
QS = dict(re.findall(r'^\| (\d+) \| \*\*(.+?)\*\*', open('docs/preguntes-tribunal.md', encoding='utf-8').read(), re.M))
rows, tot_w, tot_t, out = [], 0, 0, []
for n in range(1, 19):
    t = N[str(n)]['t']; w = sum(len(x.split()) for x in t); s = w / WPM * 60
    tot_w += w; tot_t += T[n]
    rows.append((n, len(t), w, s, T[n]))
    out.append(f"## {n:02d} · {clean(tit.get(str(n), ''))}\n\n*Gest:* {N[str(n)]['gest']}  \n*Temps objectiu:* {T[n]} s · *parlat:* {w} paraules ≈ {s:.0f} s\n\n" + '\n'.join(f'{i}. {x}' for i, x in enumerate(t, 1))
               + (f"\n\n*Transició →* {clean(tit.get(str(n + 1), ''))}" if n < 18 else "\n\n*Tancament:* torna a la votació de la pantalla 1.")
               + (f"\n*Pregunta probable:* {QS[str(PQ[n])]} (preguntes-tribunal.md #{PQ[n]})" if n in PQ else '') + '\n')
spoken = tot_w / WPM * 60
ok = spoken <= 0.9 * tot_t and all(3 <= r[1] <= 5 for r in rows)
head = f"""# Notes de l'orador · CANSAT-50

Qui parla: Pau Clapera (sol). Generat per `tools/genera_notes.py` des de `js/notes.js` (les mateixes notes que surten a la vista d'orador, tecla P).

| Control | Valor |
|---|---|
| Ritme de referència | {WPM} paraules/min |
| Paraules totals | {tot_w} |
| Temps parlat estimat | {spoken/60:.1f} min ({spoken:.0f} s) |
| Temps objectiu (suma de pantalles) | {tot_t/60:.1f} min ({tot_t} s) |
| Ràtio parlat / objectiu | {spoken/tot_t*100:.0f} % (límit 90 %) |
| 3–5 frases per pantalla | {'sí' if all(3 <= r[1] <= 5 for r in rows) else 'NO'} |
| **Resultat** | **{'OK' if ok else 'CAL RETALLAR'}** |

El 10 % restant és marge per a pauses, la demo en directe (pantalla 11) i la votació.

| # | Frases | Paraules | Parlat (s) | Objectiu (s) |
|---|---|---|---|---|
""" + '\n'.join(f'| {n:02d} | {f} | {w} | {s:.0f} | {t} |' for n, f, w, s, t in rows) + '\n\n'
open('docs/notes-orador.md', 'w', encoding='utf-8').write(head + '\n'.join(out))
print(f'{tot_w} paraules, {spoken:.0f}/{tot_t} s = {spoken/tot_t*100:.0f} % →', 'OK' if ok else 'KO')
for r in rows:
    if r[3] > r[4] or not 3 <= r[1] <= 5: print('  avís pantalla', r)
sys.exit(0 if ok else 1)
