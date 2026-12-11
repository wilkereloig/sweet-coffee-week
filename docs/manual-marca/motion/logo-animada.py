# Gera a logo animada como SVG autossuficiente (CSS dentro do SVG): serve em site (<img> ou inline),
# navegador e apresentação em HTML. Movimento: o selo carimba, o lettering se escreve. Roda uma vez.
# Rodar: python logo-animada.py  ->  scw-selo-animado.svg + demo.html
import re, io, os, svgelements as se
D = os.path.dirname(os.path.abspath(__file__))
s = open(os.path.join(D, '../logos/scw-selo.svg'), encoding='utf-8').read()
vb = re.search(r'viewBox="([^"]+)"', s).group(1)
body = s[s.index('>', s.index('<svg')) + 1: s.rindex('</svg>')].replace('#300E07', '#3D1308')
forma = re.search(r'<path[^>]*/>', body).group(0)
letras = re.findall(r'<path[^>]*/>', body[body.index(forma) + len(forma):])
def bb(p): return se.SVG.parse(io.StringIO(f'<svg xmlns="http://www.w3.org/2000/svg">{p}</svg>')).bbox()
cx = [bb(p) for p in letras]
l1 = [p for p, b in zip(letras, cx) if (b[1] + b[3]) / 2 < 118]   # "Sweet"
l2 = [p for p, b in zip(letras, cx) if (b[1] + b[3]) / 2 >= 118]  # "& Coffee"
x0 = min(b[0] for b in cx) - 4; L = max(b[2] for b in cx) - x0 + 64
svg = f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vb}" overflow="visible" role="img" aria-label="Sweet &amp; Coffee Week">
<style>
/* tempos: selo 0–0,72 s · "Sweet" 0,5–1,35 s · "&amp; Coffee" 1,18–1,98 s */
#selo{{transform-box:fill-box;transform-origin:center;animation:carimbo .72s both}}
@keyframes carimbo{{0%{{opacity:0;transform:scale(1.18) rotate(-6deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}}
 10%{{opacity:1}} 70%{{transform:scale(.97) rotate(0);animation-timing-function:cubic-bezier(0,.55,.45,1)}} 100%{{opacity:1;transform:scale(1) rotate(0)}}}}
.r{{animation:escreve .85s cubic-bezier(.45,0,.55,1) .5s both}} #r2{{animation-duration:.8s;animation-delay:1.18s}}
@keyframes escreve{{from{{transform:translateX(-{L:.0f}px)}}to{{transform:none}}}}
@media (prefers-reduced-motion:reduce){{#selo,.r{{animation:none}}}}
</style>
<defs><linearGradient id="g"><stop offset="0" stop-color="#fff"/><stop offset=".86" stop-color="#fff"/><stop offset="1" stop-color="#000"/></linearGradient>
<mask id="m1" maskUnits="userSpaceOnUse"><rect id="r1" class="r" x="{x0:.1f}" y="-40" width="{L:.0f}" height="320" fill="url(#g)"/></mask>
<mask id="m2" maskUnits="userSpaceOnUse"><rect id="r2" class="r" x="{x0:.1f}" y="-40" width="{L:.0f}" height="320" fill="url(#g)"/></mask></defs>
<g id="selo">{forma}</g>
<g mask="url(#m1)">{"".join(l1)}</g><g mask="url(#m2)">{"".join(l2)}</g>
</svg>
'''
open(os.path.join(D, 'scw-selo-animado.svg'), 'w', encoding='utf-8').write(svg)
demo = '''<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Logo animada · Sweet &amp; Coffee Week</title>
<style>body{margin:0;min-height:100vh;display:grid;place-items:center;gap:24px;background:#FDBB1A;font:700 15px/1 system-ui,sans-serif;color:#3D1308}
img{width:min(70vmin,560px);overflow:visible} button{font:inherit;padding:14px 22px;min-height:44px;border:0;border-radius:999px;background:#3D1308;color:#FEF0DD;cursor:pointer}</style></head>
<body><img id="logo" src="scw-selo-animado.svg" alt="Sweet &amp; Coffee Week"><button onclick="var i=document.getElementById('logo');i.src='scw-selo-animado.svg?'+Date.now()">Ver de novo</button></body></html>'''
open(os.path.join(D, 'demo.html'), 'w', encoding='utf-8').write(demo)
print('ok', len(svg) // 1024, 'KB')
