"""Genera lectura.html (versió per llegir sola, scrollytelling) a partir de les mateixes pantalles d'index.html
i de les notes de l'orador (js/notes.js). Executar després de canviar index.html o notes.js."""
import re, json, html
src = open('index.html', encoding='utf-8').read()
notes_js = open('js/notes.js', encoding='utf-8').read()
# js/notes.js → dict (és un objecte JS literal senzill: claus numèriques, cadenes amb cometes dobles)
obj = notes_js[notes_js.index('{'):notes_js.rindex('}') + 1]
obj = re.sub(r'(\n\s*)(\d+):', r'\1"\2":', obj)
obj = re.sub(r'(\{|,)\s*(gest|t):', r'\1"\2":', obj)
obj = re.sub(r',(\s*[\]}])', r'\1', obj)
NOTES = json.loads(obj)
sections = re.findall(r'(<!-- =+ (\d+) · [^>]*-->\s*<section class="slide[^"]*" data-n="\d+".*?</section>)', src, re.S)
head = src[:src.index('<body>')]
head = head.replace('<title>CANSAT-50 · Es pot fer un satèl·lit amb menys de 50 €?</title>', '<title>CANSAT-50 · Versió per llegir</title>')
head = head.replace('<html lang="ca">', '<html lang="ca" data-mode="lectura">')
scripts = src[src.index('<script src="data/dades.js">'):src.index('</body>')]
chapters = []
for block, n in sections:
    N = NOTES.get(str(int(n)), {"t": []})
    prose = ' '.join(html.escape(x) for x in N["t"])
    chapters.append(f'''<article class="chap" id="p{int(n)}">
  <div class="read-frame"><div class="read-stage">{block}</div></div>
  <p class="prose"><span class="pnum">{int(n):02d}</span>{prose}</p>
</article>''')
out = f'''{head}<body class="lectura">
<header class="read-head">
  <p class="kicker">Treball de recerca · Pau Clapera Ruiz · 2n Batxillerat A · EMT</p>
  <h1>Es pot fer un satèl·lit amb menys de 50&nbsp;€?</h1>
  <p class="read-sub">Versió per llegir de la presentació. Fes scroll: la llauna puja cap a l'òrbita.</p>
</header>
<aside class="rail" aria-hidden="true"><div class="rail-track"><i class="rail-can"></i></div><span class="rail-alt" id="rail-alt">0 km</span></aside>
<div class="img-store" hidden><img id="img-earth" src="assets/nasa/GSFC_20171208_Archive_e002131.jpg" alt=""></div>
<main class="read">
{chr(10).join(chapters)}
</main>
<footer class="read-foot">Generat del mateix contingut que la presentació (index.html) · dades: data/dades.json · annex amb deduccions i codi: tecla A a la presentació</footer>
{scripts}
<script>
(function(){{
  const H = window.CANSAT.val('altitud'), can = document.querySelector('.rail-can'), alt = document.getElementById('rail-alt');
  function upd(){{ const p = Math.min(1, scrollY / (document.documentElement.scrollHeight - innerHeight));
    can.style.setProperty('--p', p); alt.textContent = window.CANSAT.fmt(p * H, 0) + ' km'; }}
  addEventListener('scroll', upd, {{passive:true}}); upd();
}})();
</script>
</body>
</html>
'''
# ids duplicats no n'hi ha: cada pantalla hi és una sola vegada
open('lectura.html', 'w', encoding='utf-8').write(out)
print(len(chapters), 'capítols')
