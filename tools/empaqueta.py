"""Empaqueta la presentació en un sol fitxer HTML autocontingut (dist/CANSAT-50-autocontingut.html):
CSS, JS, dades, fonts i imatges incrustats. Serveix per obrir-la en qualsevol visor sense la carpeta."""
import re, base64, io, os
from PIL import Image
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
rd = lambda p: open(os.path.join(R, p), encoding='utf-8').read()
def b64(p, mime): return f'data:{mime};base64,' + base64.b64encode(open(os.path.join(R, p), 'rb').read()).decode()
def img(p):
    im = Image.open(os.path.join(R, p)); im.thumbnail((1600, 1600))
    if p.endswith('.png') and im.mode in ('RGBA', 'LA', 'P'):
        bg = Image.new('RGB', im.size, (255, 255, 255)); im = im.convert('RGBA'); bg.paste(im, mask=im.split()[3]); im = bg
    buf = io.BytesIO(); im.convert('RGB').save(buf, 'JPEG', quality=82, optimize=True)
    return 'data:image/jpeg;base64,' + base64.b64encode(buf.getvalue()).decode()
h = rd('index.html')
css = re.sub(r'url\(\.\./(assets/fonts/[^)]+)\)', lambda m: f'url({b64(m.group(1), "font/woff2")})', rd('css/deck.css'))
kx = rd('assets/vendor/katex/katex.min.css')
kx = re.sub(r'url\((fonts/[^)]+\.woff2)\)', lambda m: f'url({b64("assets/vendor/katex/" + m.group(1), "font/woff2")})', kx)
kx = re.sub(r',url\(fonts/[^)]+\.(woff|ttf)\) format\("[a-z]+"\)', '', kx)
h = re.sub(r'<link rel="preload"[^>]*>\n?', '', h)
h = h.replace('<link rel="stylesheet" href="assets/vendor/katex/katex.min.css">', f'<style>{kx}</style>')
sp = re.sub(r'url\(\.\./(assets/img/[^)]+)\)', lambda m: f'url({b64(m.group(1), "image/jpeg")})', rd('css/space.css'))
sp = re.sub(r'url\(\.\./(assets/fonts/[^)]+)\)', lambda m: f'url({b64(m.group(1), "font/woff2")})', sp)  # sora
h = h.replace('<link rel="stylesheet" href="css/deck.css">', f'<style>{css}</style>')
h = h.replace('<link rel="stylesheet" href="css/space.css">', f'<style>{sp}</style>')
cache = {}
def keep(p):  # textures i PNG amb transparència: tal qual
    return f'data:image/{"png" if p.endswith(".png") else "jpeg"};base64,' + base64.b64encode(open(os.path.join(R, p), 'rb').read()).decode()
def pick(p): return keep(p) if ('earth_' in p) else img(p)
h = re.sub(r'(src|href)="(assets/(?:img|tr|nasa)/[^"]+)"', lambda m: f'{m.group(1)}="{cache.setdefault(m.group(2), pick(m.group(2)))}"', h)
h = re.sub(r'<script src="([^"]+)"></script>', lambda m: '<script>' + rd(m.group(1)).replace('</script', '<\\/script') + '</script>', h)
os.makedirs(os.path.join(R, 'dist'), exist_ok=True)
out = os.path.join(R, 'dist', 'CANSAT-50-autocontingut.html')
open(out, 'w', encoding='utf-8').write(h)
print(out, os.path.getsize(out) // 1024, 'KB')
