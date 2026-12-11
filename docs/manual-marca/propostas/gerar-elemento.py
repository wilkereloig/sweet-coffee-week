# Proposta: a borda do selo como elemento da marca sem a logo. Perfil da onda medido do vetor oficial.
# Rodar da raiz do repo: python docs/manual-marca/propostas/gerar-elemento.py
import math, os, svgelements as se
D = os.path.dirname(os.path.abspath(__file__))
s = se.SVG.parse(os.path.join(D, '../logos/scw-selo.svg'))
p = [e for e in s.elements() if isinstance(e, se.Path)][0]
bb = p.bbox(); cx, cy = (bb[0]+bb[2])/2, (bb[1]+bb[3])/2
N, ONDAS, AM = 4000, 40, 64
rs = [math.hypot(q.x-cx, q.y-cy) for q in (p.point(i/N) for i in range(N))]
ang = [math.atan2(q.y-cy, q.x-cx) % (2*math.pi) for q in (p.point(i/N) for i in range(N))]
# perfil médio de uma onda: raio em função da fase dentro do período
caixas = [[] for _ in range(AM)]
for a, r in zip(ang, rs): caixas[int((a/(2*math.pi)*ONDAS % 1)*AM) % AM].append(r)
perf = [sum(c)/len(c) for c in caixas]
i0 = perf.index(max(perf)); perf = perf[i0:] + perf[:i0]          # começa no pico
lo, hi = min(perf), max(perf); perf = [(v-lo)/(hi-lo) for v in perf]  # 1 = pico, 0 = vale
R = sum(rs)/len(rs); per = 2*math.pi*R/ONDAS; prof = (hi-lo)/per     # profundidade / período
def tile(cor, P=32):
    H = prof*P
    pts = ' '.join(f'{i/AM*P:.2f},{(1-v)*H:.2f}' for i, v in enumerate(perf + perf[:1]))
    svg = f"<svg xmlns='http://www.w3.org/2000/svg' width='{P}' height='{H+1:.2f}' viewBox='0 0 {P} {H+1:.2f}'><polygon fill='{cor}' points='0,{H+1:.2f} {pts} {P},{H+1:.2f}'/></svg>"
    return "url(\"data:image/svg+xml," + svg.replace('#', '%23').replace('<', '%3C').replace('>', '%3E') + "\")", H
C = dict(creme='#FEF0DD', bege='#F8E4C1', choco='#3D1308', amarelo='#FDBB1A', cyan='#01AFCC', roxo='#4D257E', magenta='#F10767', laranja='#FF4810')
css_b = ''
for n, c in C.items():
    t, H = tile(c); css_b += f".b-{n}{{background:{c}}} .b-{n}::before{{background:{t} repeat-x 0 0/32px {H+1:.2f}px;height:{H+1:.2f}px;top:-{H:.2f}px}}\n"
F = '../../../public/fonts/nexa-slab/'; I = '../../../public/images/edicoes/'
html = f'''<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Elemento sem logo · Sweet &amp; Coffee Week</title><style>
@font-face{{font-family:NS;src:url({F}NexaSlabBlack.woff2);font-weight:900}}
@font-face{{font-family:NS;src:url({F}NexaSlabBlackItalic.woff2);font-weight:900;font-style:italic}}
@font-face{{font-family:NS;src:url({F}NexaSlab-Regular.woff2);font-weight:400}}
*{{margin:0;box-sizing:border-box}} body{{background:#F8E4C1;color:#3D1308;font:400 17px/1.5 NS,Georgia,serif;padding:56px clamp(20px,5vw,72px) 96px}}
h1,h2,.t{{font-weight:900;letter-spacing:-.02em;line-height:1}} h1{{font-size:clamp(38px,6vw,72px);max-width:14ch}} h2{{font-size:28px;margin:72px 0 8px}}
em{{font-style:italic;color:#F10767}} .lead{{max-width:60ch;margin:18px 0 0}} .regra{{max-width:62ch;margin:0 0 28px}}
.grade{{display:flex;flex-wrap:wrap;gap:28px;align-items:flex-start}} figure figcaption{{font-size:15px;margin-top:10px;opacity:.75}}
.peca{{position:relative;overflow:hidden;background:#3D1308}} .peca img{{display:block;width:100%;height:100%;object-fit:cover}}
.bl{{position:absolute;left:0;right:0;bottom:0;padding:22px 26px 26px}} .bl::before{{content:"";position:absolute;left:0;right:0}}
.t{{font-size:34px}} .t em{{color:inherit}} .s{{font-size:15px;margin-top:10px}}
.grade figure{{max-width:100%}} .feed{{width:360px;max-width:100%;aspect-ratio:4/5}} .story{{width:270px;max-width:100%;aspect-ratio:9/16}} .story .bl{{padding:26px 22px 40px}}
.faixa{{position:relative;height:200px;width:min(100%,760px)}} .faixa .bl{{top:96px;display:flex;align-items:center}}
{css_b}</style></head><body>
<p style="font-size:15px;letter-spacing:.04em">Manual da marca · proposta</p>
<h1>A borda do <em>selo</em></h1>
<p class="lead">O festival se reconhece sem a logo pela borda serrilhada do selo, a mesma de quinze das dezessete edições. Ela vira a linha que separa a cor da foto: a foto fica inteira, a borda acontece no encontro.</p>

<h2>Post e story</h2>
<p class="regra">A foto é o conteúdo e ocupa a peça. O bloco de cor sobe de baixo com a borda do selo; o texto fica no bloco, nunca na foto.</p>
<div class="grade">
<figure><div class="peca feed"><img src="{I}2024/combos/bolomania.webp" alt=""><div class="bl b-creme"><div class="t">a cidade sai<br>para <em style="color:#F10767">provar</em></div><div class="s">Sweet &amp; Coffee Week · Natal</div></div></div><figcaption>Feed 4:5 · bloco creme</figcaption></figure>
<figure><div class="peca story"><img src="{I}2025/combos/aroma-cafe.webp" alt=""><div class="bl b-amarelo"><div class="t">o festival que põe Natal à mesa</div><div class="s">Sweet &amp; Coffee Week</div></div></div><figcaption>Story 9:16 · bloco amarelo</figcaption></figure>
<figure><div class="peca feed"><img src="{I}2024/combos/casa-moscou.webp" alt=""><div class="bl b-choco" style="color:#FEF0DD"><div class="t">dez anos<br>à <em style="color:#FDBB1A">mesa</em></div><div class="s">Sweet &amp; Coffee Week</div></div></div><figcaption>Feed 4:5 · bloco chocolate</figcaption></figure>
</div>

<h2>O tema veste</h2>
<p class="regra">Na edição, a borda fica e a cor muda para a do tema. É o mesmo gesto da regra do selo.</p>
<div class="grade">
<figure><div class="peca feed"><img src="{I}2024/combos/bella-douces.webp" alt=""><div class="bl b-roxo" style="color:#FEF0DD"><div class="t">a próxima edição<br>vem aí</div><div class="s">Sweet &amp; Coffee Week</div></div></div><figcaption>Cor de uma edição</figcaption></figure>
<figure><div class="peca feed"><img src="{I}2025/combos/caramel-healthy-food.webp" alt=""><div class="bl b-cyan" style="color:#3D1308"><div class="t">as casas<br>criam</div><div class="s">Sweet &amp; Coffee Week</div></div></div><figcaption>Outra cor de edição</figcaption></figure>
</div>

<h2>No site</h2>
<p class="regra">A mesma borda separa seções: foto acima, cor abaixo. Uma por tela, no máximo.</p>
<div class="peca faixa"><img src="{I}2024/combos/dedo-de-moca.webp" alt=""><div class="bl b-creme" style="top:120px"><div class="t" style="font-size:26px">edições</div></div></div>

<h2>Regra</h2>
<ul class="regra" style="padding-left:20px">
<li>O desenho da onda é medido do vetor do selo (40 ondas por volta): não se redesenha nem se exagera.</li>
<li>Só em linha reta horizontal, entre um bloco de cor e uma foto ou outra cor. Nunca em volta de foto, nunca como moldura, nunca em contorno.</li>
<li>Uma borda por peça.</li>
<li>Ponto de partida: período da onda = 1/12 da largura da peça.</li>
</ul>
</body></html>'''
open(os.path.join(D, 'elemento-borda.html'), 'w', encoding='utf-8').write(html)
print('ok', f'prof/periodo={prof:.3f}')
