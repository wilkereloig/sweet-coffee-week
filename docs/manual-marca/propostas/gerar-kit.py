# Prancha do kit "a cidade em movimento": formas chapadas + rota + paradas + estampa + borda do selo.
# Rodar da raiz do repo: python docs/manual-marca/propostas/gerar-kit.py
import os, re, math, svgelements as se
D = os.path.dirname(os.path.abspath(__file__))
src = open(os.path.join(D, '../logos/scw-selo.svg'), encoding='utf-8').read()
d_selo = re.search(r'<path[^>]*\sd="([^"]+)"', src).group(1)
b = se.Path(d_selo).bbox(); scx, scy, sr = (b[0]+b[2])/2, (b[1]+b[3])/2, (b[2]-b[0])/2
C = dict(creme='#FEF0DD', bege='#F8E4C1', choco='#3D1308', marrom='#6A2C15', amarelo='#FDBB1A',
         cyan='#01AFCC', roxo='#4D257E', magenta='#F10767', laranja='#FF4810')
def estrela():
    pts = []
    for i in range(10):
        r = 50 if i % 2 == 0 else 27; a = -math.pi/2 + i*math.pi/5
        pts.append(f'{r*math.cos(a):.1f},{r*math.sin(a):.1f}')
    return pts
FORMAS = {  # caixa ~100x100 centrada em 0,0
 'forminha': lambda c: f'<path transform="scale({50/sr:.4f}) translate({-scx:.2f},{-scy:.2f})" d="{d_selo}" fill="{c}"/>',
 'fatia':    lambda c: f'<path d="M-6,-46 Q0,-52 6,-46 L48,34 Q52,44 40,44 L-40,44 Q-52,44 -48,34 Z" fill="{c}"/>'
                        f'<polygon points="{-48*42/80:.1f},-4 {48*42/80:.1f},-4 {48*54/80:.1f},8 {-48*54/80:.1f},8" fill="#FEF0DD"/>',
 'gota':     lambda c: f'<path d="M0,-50 C14,-30 38,-6 38,16 A38,38 0 1 1 -38,16 C-38,-6 -14,-30 0,-50 Z" fill="{c}"/>',
 'coracao':  lambda c: f'<path d="M0,44 C-30,24 -50,6 -50,-14 C-50,-36 -30,-46 -14,-42 C-6,-40 -2,-34 0,-28 C2,-34 6,-40 14,-42 C30,-46 50,-36 50,-14 C50,6 30,24 0,44 Z" fill="{c}"/>',
 'estrela':  lambda c: f'<polygon points="{" ".join(estrela())}" fill="{c}" stroke="{c}" stroke-width="12" stroke-linejoin="round"/>',
 'parada':   lambda c: f'<circle r="50" fill="{c}"/>',
}
def f(nome, x, y, tam, cor, rot=0):
    return f'<g transform="translate({x},{y}) rotate({rot}) scale({tam/100})">{FORMAS[nome](C[cor])}</g>'
def rota(d, cor, w): return f'<path d="{d}" fill="none" stroke="{C[cor]}" stroke-width="{w}" stroke-linecap="round" stroke-linejoin="round"/>'
def svg(w, h, corpo, fundo=None):
    bg = f'<rect width="{w}" height="{h}" fill="{C[fundo]}"/>' if fundo else ''
    return f'<svg viewBox="0 0 {w} {h}" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">{bg}{corpo}</svg>'
# borda do selo (perfil aproximado: senoide; medida 0.142 profundidade/período)
def borda(y, w, cor, per=40, emb=True, lim=2000):
    a = per*0.142/2; pts = ' '.join(f'{x:.1f},{y + a*math.cos(2*math.pi*x/per):.1f}' for x in range(0, w+1, 2))
    return f'<polygon fill="{C[cor]}" points="0,{y+lim if emb else y-lim} {pts} {w},{y+lim if emb else y-lim}"/>'
I = '../../../public/images/edicoes/'; F = '../../../public/fonts/nexa-slab/'
def foto(x, y, w, h, arq): return f'<image href="{I}{arq}" x="{x}" y="{y}" width="{w}" height="{h}" preserveAspectRatio="xMidYMid slice"/>'

# 1 · o kit
nomes = [('forminha','a forminha','vem do selo','magenta'),('fatia','a fatia','o que as casas criam','amarelo'),
         ('gota','a gota','o café da semana','marrom'),('coracao','o coração','os Sweet Lovers','laranja'),
         ('estrela','a estrela','o Forte dos Reis Magos, Natal','cyan'),('parada','a parada','cada casa da rota','roxo')]
kit = ''.join(f'<figure class="k">{svg(200,200,f(n,100,100,150,c))}<figcaption><b>{t}</b><br>{s}</figcaption></figure>' for n,t,s,c in nomes)
rota_demo = svg(1000, 220, rota('M30,170 C160,170 180,50 320,60 S520,190 640,150 S820,40 970,70','choco',26)
  + ''.join(f(*p) for p in [('parada',320,60,46,'magenta'),('parada',640,150,46,'amarelo'),('parada',970,70,46,'cyan')]))

# 2 · estampa (deterministica)
est = ''; seq = ['forminha','fatia','gota','coracao','estrela','parada']; cores = ['magenta','amarelo','creme','cyan']
for j, y in enumerate(range(60, 680, 190)):
    for i, x in enumerate(range(40 + (j % 2)*110, 1300, 220)):
        k = i + j*2; est += f(seq[k % 6], x, y, 130 + (k*29 % 30), cores[k % 4], (k*41) % 50 - 25)
estampa = svg(1200, 600, est, 'choco')
est2 = est
for a, b2 in (("#FDBB1A", "#FF4810"),): est2 = est2.replace(a, b2)
estampa_am = svg(1200, 600, est2, 'amarelo')

# 3 · post 4:5 (1080x1350)
post = svg(1080, 1350, foto(0, 560, 1080, 790, '2024/combos/bolomania.webp') + borda(560, 1080, 'amarelo', 60, emb=False)
  + rota('M-40,470 C200,470 300,400 520,420 S820,500 1120,430', 'choco', 30)
  + f('forminha', 1000, 120, 380, 'magenta', 10) + f('parada', 520, 420, 60, 'creme') + f('parada', 860, 470, 60, 'cyan')
  + f('estrela', 980, 520, 140, 'laranja', 12)
  + '<text x="80" y="230" font-family="NS" font-weight="900" font-size="92" fill="#3D1308" letter-spacing="-2">a cidade sai</text>'
  + '<text x="80" y="330" font-family="NS" font-weight="900" font-style="italic" font-size="92" fill="#3D1308" letter-spacing="-2">para provar</text>', 'amarelo')

# 4 · story 9:16 (1080x1920)
story = svg(1080, 1920, foto(0, 0, 1080, 760, '2025/combos/aroma-cafe.webp') + foto(0, 1180, 1080, 740, '2024/combos/casa-moscou.webp')
  + borda(760, 1080, 'choco', 60, lim=230) + borda(1180, 1080, 'choco', 60, emb=False, lim=230)
  + rota('M120,770 C120,930 640,860 700,1180', 'amarelo', 30)
  + f('parada', 520, 900, 64, 'magenta') + f('gota', 940, 900, 160, 'cyan', -20) + f('fatia', 960, 1080, 130, 'laranja', -12)
  + '<text x="90" y="1060" font-family="NS" font-weight="900" font-size="72" fill="#FEF0DD">de casa</text><text x="90" y="1140" font-family="NS" font-weight="900" font-size="72" fill="#FEF0DD">em <tspan font-style="italic" fill="#FDBB1A">casa</tspan></text>')

# 5 · capa do site (1440x640)
capa = svg(1440, 640, rota('M-40,520 C300,520 420,470 660,500 S980,600 1160,470 S1380,200 1500,220', 'amarelo', 30)
  + f('forminha', 1250, 200, 420, 'magenta', -8) + f('coracao', 930, 560, 200, 'laranja', 14) + f('estrela', 1420, 560, 260, 'cyan', 20)
  + f('fatia', 760, 110, 150, 'roxo', -16) + f('parada', 660, 500, 56, 'choco') + f('parada', 1160, 470, 56, 'choco')
  + '<text x="90" y="250" font-family="NS" font-weight="900" font-size="104" fill="#3D1308" letter-spacing="-3">o festival que</text>'
  + '<text x="90" y="370" font-family="NS" font-weight="900" font-size="104" fill="#3D1308" letter-spacing="-3">põe Natal à <tspan font-style="italic" fill="#F10767">mesa</tspan></text>', 'creme')

# 6 · sacola: estampa + selo
selo_svg = open(os.path.join(D, '../logos/scw-selo.svg'), encoding='utf-8').read().replace('#300E07', '#3D1308')
sacola = f'<div class="sacola"><div class="alca"></div><div class="corpo">{estampa_am}<div class="selo">{selo_svg}</div></div></div>'

# 7 · edição veste: mesmo kit, cores do tema (exemplo neutro)
ed = svg(1080, 540, rota('M-40,420 C260,420 300,160 560,190 S900,420 1120,300', 'creme', 28)
  + f('forminha', 900, 140, 300, 'amarelo', 6) + f('gota', 160, 140, 170, 'magenta', 20) + f('estrela', 560, 450, 160, 'cyan', 8)
  + f('parada', 560, 190, 54, 'amarelo'), 'roxo')

html = f'''<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Kit · a cidade em movimento · Sweet &amp; Coffee Week</title><style>
@font-face{{font-family:NS;src:url({F}NexaSlabBlack.woff2);font-weight:900}}
@font-face{{font-family:NS;src:url({F}NexaSlabBlackItalic.woff2);font-weight:900;font-style:italic}}
@font-face{{font-family:NS;src:url({F}NexaSlab-Regular.woff2);font-weight:400}}
*{{margin:0;box-sizing:border-box}} body{{background:#F8E4C1;color:#3D1308;font:400 17px/1.5 NS,Georgia,serif;padding:56px clamp(20px,5vw,72px) 96px}}
h1,h2{{font-weight:900;letter-spacing:-.02em;line-height:1}} h1{{font-size:clamp(40px,7vw,88px)}} h2{{font-size:30px;margin:80px 0 10px}}
em{{color:#F10767}} p{{max-width:62ch}} svg{{display:block;width:100%;height:auto}}
.kit{{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:28px;margin-top:24px}} .k figcaption{{font-size:15px;margin-top:6px}}
.linha{{display:flex;flex-wrap:wrap;gap:28px;align-items:flex-start;margin-top:24px}}
.p45{{width:min(420px,100%)}} .p916{{width:min(300px,100%)}} .cap{{width:100%;margin-top:24px}} .est{{margin-top:24px}}
.sacola{{width:min(360px,100%);margin-top:24px}} .alca{{width:46%;height:70px;margin:0 auto -8px;border:14px solid #3D1308;border-bottom:0;border-radius:90px 90px 0 0}}
.corpo{{position:relative;aspect-ratio:4/5;overflow:hidden;border-radius:6px}} .corpo>svg{{height:100%}}
.selo{{position:absolute;left:50%;top:50%;width:62%;transform:translate(-50%,-50%)}}
.cap svg,.p45 svg,.p916 svg,.ed{{border-radius:4px}}
</style></head><body>
<p style="font-size:15px">Manual da marca · proposta</p>
<h1>A cidade em <em>movimento</em></h1>
<p style="margin-top:18px">O público sai pela cidade e as casas viram paradas. O kit desenha esse caminho: uma rota que atravessa a peça, paradas que marcam as casas e formas que vêm do que o festival serve. O selo fica fixo; o resto se move e se recombina a cada peça.</p>
<h2>O kit</h2><div class="kit">{kit}</div>
<h2>A rota</h2><p>Fita grossa, ponta redonda, sempre em curva. Liga as formas e as fotos; as paradas pousam nela.</p><div class="est">{rota_demo}</div>
<h2>A estampa</h2><p>As formas juntas, em festa. Para capa, sacola, fundo de tela e embalagem; nunca atrás de texto longo.</p><div class="est">{estampa}</div>
<h2>Aplicações</h2>
<div class="linha"><figure class="p45">{post}<figcaption>Feed 4:5</figcaption></figure><figure class="p916">{story}<figcaption>Story 9:16</figcaption></figure>
<figure>{sacola}<figcaption>Sacola</figcaption></figure></div>
<figure class="cap">{capa}<figcaption>Capa do site</figcaption></figure>
<h2>O tema veste</h2><p>Na edição, o kit fica e as cores trocam pelas do tema.</p><figure class="cap ed">{ed}</figure>
<h2>Regra</h2><ul style="padding-left:20px;max-width:62ch">
<li>Formas chapadas: sem contorno, sem sombra, sem degradê.</li><li>Poucas por peça e grandes, cortadas pela borda.</li>
<li>Forma e rota nunca cobrem a foto: vivem no campo de cor; a foto encontra a cor pela borda do selo.</li>
<li>A rota sempre em curva, ponta redonda; as paradas pousam sobre ela.</li><li>A forminha é o contorno do selo: não se redesenha.</li></ul>
</body></html>'''
open(os.path.join(D, 'kit.html'), 'w', encoding='utf-8').write(html); print('ok')
