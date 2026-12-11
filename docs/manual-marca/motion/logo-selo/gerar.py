# Monta index.html da logo animada a partir do vetor oficial (../../logos/scw-selo.svg). Rodar: python gerar.py [quadrado|vertical]
import re, io, sys, os, svgelements as se
D = os.path.dirname(os.path.abspath(__file__))
fmt = sys.argv[1] if len(sys.argv) > 1 else 'quadrado'
W, H = (1080, 1080) if fmt == 'quadrado' else (1080, 1920)
s = open(os.path.join(D, '../../logos/scw-selo.svg'), encoding='utf-8').read()
vb = re.search(r'viewBox="([^"]+)"', s).group(1)
body = s[s.index('>', s.index('<svg')) + 1: s.rindex('</svg>')]
CH, CR, AM = '#3D1308', '#FEF0DD', '#FDBB1A'
body = body.replace('#300E07', CH)
forma = re.search(r'<path[^>]*/>', body).group(0)          # 1o elemento = selo
letras = re.findall(r'<path[^>]*/>', body[body.index(forma) + len(forma):])
def bb(p): return se.SVG.parse(io.StringIO(f'<svg xmlns="http://www.w3.org/2000/svg">{p}</svg>')).bbox()
caixas = [bb(p) for p in letras]
corte = 118  # linha "Sweet" acima, "& Coffee" abaixo (y do centro, unidades do viewBox)
l1 = [p for p, b in zip(letras, caixas) if (b[1] + b[3]) / 2 < corte]
l2 = [p for p, b in zip(letras, caixas) if (b[1] + b[3]) / 2 >= corte]
x0 = min(b[0] for b in caixas) - 4; x1 = max(b[2] for b in caixas) + 4
LADO = 760 if fmt == 'quadrado' else 860
def mask(i):
    return f'<mask id="m{i}" maskUnits="userSpaceOnUse"><rect id="r{i}" x="{x0}" y="-40" width="{x1-x0+60}" height="320" fill="url(#g)"/></mask>'
def grupo(i, ps): return f'<g mask="url(#m{i})">{"".join(ps)}</g>'
html = f'''<!doctype html>
<html lang="pt-BR"><head><meta charset="UTF-8" /><meta name="viewport" content="width={W}, height={H}" />
<script src="https://cdn.jsdelivr.net/npm/gsap@3.15.0/dist/gsap.min.js"></script>
<style>
:root{{--fundo:{AM}}}
*{{margin:0;padding:0;box-sizing:border-box}}
html,body{{width:{W}px;height:{H}px;overflow:hidden;background:var(--fundo)}}
#root{{width:100%;height:100%;display:grid;place-items:center}}
#logo{{width:{LADO}px;height:{LADO}px;overflow:visible}}
</style></head><body>
<div id="root" data-composition-id="main" data-start="0" data-duration="2.5" data-width="{W}" data-height="{H}">
 <div id="palco" class="clip" data-start="0" data-duration="2.5" data-track-index="0">
  <svg id="logo" viewBox="{vb}" xmlns="http://www.w3.org/2000/svg">
   <defs><linearGradient id="g" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#fff"/><stop offset=".86" stop-color="#fff"/><stop offset="1" stop-color="#000"/></linearGradient>
   {mask(1)}{mask(2)}</defs>
   <g id="selo">{forma}</g>
   {grupo(1, l1)}{grupo(2, l2)}
  </svg>
 </div>
</div>
<script>
const tl = gsap.timeline({{ paused: true }});
const larg = {x1-x0+60};
gsap.set("#selo", {{ transformOrigin: "50% 50%", scale: 1.18, rotation: -6, opacity: 0 }});
gsap.set(["#r1", "#r2"], {{ x: -larg }});
// carimbo: desce acelerando, bate, assenta sem quicar
tl.to("#selo", {{ opacity: 1, duration: 0.08, ease: "none" }}, 0)
  .to("#selo", {{ scale: 0.97, rotation: 0, duration: 0.34, ease: "power3.in" }}, 0)
  .to("#selo", {{ scale: 1, duration: 0.22, ease: "power2.out" }}, 0.34)
// lettering se escreve, linha a linha, no sentido da leitura
  .to("#r1", {{ x: 0, duration: 0.85, ease: "power1.inOut" }}, 0.5)
  .to("#r2", {{ x: 0, duration: 0.8, ease: "power1.inOut" }}, 1.18);
window.__timelines["main"] = tl;
tl.seek(0);
</script></body></html>'''
open(os.path.join(D, 'index.html'), 'w', encoding='utf-8').write(html)
print(fmt, len(l1), len(l2), 'paths')
