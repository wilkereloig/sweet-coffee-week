# Gera docs/manual-marca/index.html (manual da marca, versao basica). Rodar: python docs/manual-marca/gerar-manual.py
import re, os
A = os.path.dirname(os.path.abspath(__file__))
CR, BG, CH, MR, AM, CY, RX, MG, LR = '#FEF0DD','#F8E4C1','#3D1308','#6A2C15','#FDBB1A','#01AFCC','#4D257E','#F10767','#FF4810'
def corpo(f):
    s = open(os.path.join(A,'logos',f), encoding='utf-8').read()
    vb = re.search(r'viewBox="([^"]+)"', s).group(1)
    return vb, s[s.index('>', s.index('<svg'))+1 : s.rindex('</svg>')].replace('#300E07', CH)  # paleta: #3D1308
def logo(f, troca=None):
    vb, b = corpo(f)
    t = troca or {}
    for k, a in enumerate(t): b = b.replace(a, f'@@{k}@@')
    for k, a in enumerate(t): b = b.replace(f'@@{k}@@', t[a])
    return f'<svg viewBox="{vb}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Sweet &amp; Coffee Week">{b}</svg>'
SEL, LET = 'scw-selo.svg', 'scw-lettering.svg'
inv = {CH: CR, '#FEF0DD': CH}
def caixa(svg, bg, rot, nao=False):
    return f'<figure class="cx{" nao" if nao else ""}"><div class="pl" style="background:{bg}">{svg}</div><figcaption>{rot}</figcaption></figure>'
def rgb(h): return ', '.join(str(int(h[i:i+2],16)) for i in (1,3,5))
cores = [('Creme', CR, 'fundo base', 'principal'), ('Chocolate', CH, 'tinta, logo, seções escuras', 'principal'),
         ('Bege', BG, 'alternância de fundo', 'apoio'), ('Marrom', MR, 'texto de apoio, rótulos', 'apoio'),
         ('Amarelo', AM, 'botão, destaque', 'acento'), ('Magenta', MG, 'ênfase em título grande', 'acento'),
         ('Cyan', CY, 'foco, Participar', 'acento'), ('Laranja', LR, 'Edições, superfícies', 'acento'),
         ('Roxo', RX, 'Sweet Awards', 'acento')]
fichas = ''.join(f'<div class="cor"><span style="background:{h};{"box-shadow:inset 0 0 0 1px rgba(61,19,8,.14)" if h in (CR,BG) else ""}"></span><b>{n}</b><code>{h}</code><code>RGB {rgb(h)}</code><small>{p} · {u}</small></div>' for n,h,u,p in cores)
H = f'''<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Sweet &amp; Coffee Week · manual da marca</title>
<script>(function(d){{var c={{kitId:'ngx4uek',scriptTimeout:3000,async:true}},s=d.createElement('script');s.src='https://use.typekit.net/'+c.kitId+'.js';s.async=1;s.onload=function(){{try{{Typekit.load(c)}}catch(e){{}}}};d.head.appendChild(s)}})(document);</script>
<style>
@font-face{{font-family:'Nexa Slab';src:url('../../public/fonts/nexa-slab/NexaSlabBlack.woff2') format('woff2');font-weight:900}}
@font-face{{font-family:'Nexa Slab';src:url('../../public/fonts/nexa-slab/NexaSlabBlackItalic.woff2') format('woff2');font-weight:900;font-style:italic}}
@font-face{{font-family:'Nexa Slab';src:url('../../public/fonts/nexa-slab/NexaSlab-xBold.woff2') format('woff2');font-weight:800}}
:root{{--cr:{CR};--bg:{BG};--ch:{CH};--mr:{MR};--am:{AM};--mg:{MG};--fi:rgba(61,19,8,.14)}}
*{{box-sizing:border-box;margin:0}}
html{{scroll-behavior:smooth}}
body{{background:var(--cr);color:var(--ch);font:400 17px/1.6 'nexa-text','nexa',system-ui,sans-serif}}
.t{{font-family:'Nexa Slab',Georgia,serif;font-weight:900;letter-spacing:-.035em;line-height:.95}}
em{{font-style:italic;color:var(--mg)}}
.rot{{font:700 12px/1 'nexa',system-ui,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:var(--mr)}}
.trilho{{max-width:1240px;margin:0 auto;padding:0 clamp(20px,5vw,64px)}}
nav{{position:sticky;top:0;z-index:5;background:var(--cr);border-bottom:1px solid var(--fi)}}
nav .trilho{{display:flex;gap:24px;align-items:center;height:64px;overflow-x:auto}}
nav svg{{height:40px;width:auto;flex:none}}
nav a{{padding:15px 0;font:700 15px/1 'nexa',system-ui;color:var(--ch);text-decoration:none;white-space:nowrap}}
nav a:hover{{font-style:italic}}
.capa{{background:var(--ch);color:var(--cr)}}
.capa .trilho{{min-height:88vh;display:grid;grid-template-columns:1.1fr 1fr;align-items:center;gap:48px;padding-top:64px;padding-bottom:64px}}
.capa .rot{{margin-bottom:20px;line-height:1.4}} .capa h1{{font-size:clamp(44px,6.4vw,104px)}}
.capa p{{margin-top:24px;max-width:40ch;color:var(--bg)}}
.capa .pl svg{{width:min(100%,520px);height:auto;display:block;margin-left:auto}}
section{{padding:96px 0;border-top:1px solid var(--fi)}}
section:nth-of-type(even){{background:var(--bg)}}
h2{{font-size:clamp(36px,4.2vw,64px);max-width:18ch;margin:12px 0 32px}}
h3{{font-size:22px;margin:40px 0 12px}}
p{{max-width:62ch}}
.tag{{display:inline-block;font:700 11px/1 'nexa',system-ui;letter-spacing:.12em;text-transform:uppercase;padding:6px 10px;border-radius:999px;margin-right:8px;vertical-align:middle}}
.r{{background:var(--ch);color:var(--cr)}} .pp{{background:var(--am);color:var(--ch)}} .ab{{background:transparent;color:var(--mr);box-shadow:inset 0 0 0 1px var(--mr)}}
.g2{{display:grid;grid-template-columns:repeat(2,1fr);gap:16px}}
.g3{{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}}
.cx .pl{{overflow:hidden;aspect-ratio:4/3;border-radius:8px;display:grid;place-items:center;padding:14%}}
.cx svg{{width:100%;height:100%}}
.cx figcaption{{margin-top:10px;font-size:15px}}
.nao .pl{{position:relative}} .nao .pl::after{{content:'';position:absolute;inset:0;border-radius:8px;box-shadow:inset 0 0 0 3px var(--mg)}}
.nao figcaption::before{{content:'Não: ';font-weight:700;color:var(--mg)}}
ul.lista{{padding-left:20px;max-width:62ch}} ul.lista li{{margin:6px 0}}
.cores{{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:20px}}
.cor span{{display:block;aspect-ratio:3/2;border-radius:8px;margin-bottom:12px}}
.cor b{{display:block}} .cor code{{display:block;font:400 14px/1.5 ui-monospace,monospace}} .cor small{{color:var(--mr)}}
.tipo{{border-top:1px solid var(--fi);padding:28px 0;display:grid;grid-template-columns:220px 1fr;gap:32px;align-items:baseline}}
.amostra-slab{{font-family:'Nexa Slab',Georgia,serif;font-weight:900;font-size:clamp(40px,5vw,72px);letter-spacing:-.045em;line-height:.9}}
.amostra-ui{{font:700 18px/1.3 'nexa',system-ui}} .amostra-txt{{font:400 17px/1.6 'nexa-text','nexa',system-ui}}
table{{border-collapse:collapse;width:100%;max-width:880px}} td,th{{text-align:left;padding:12px 8px;border-bottom:1px solid var(--fi);vertical-align:top}}
th{{font:700 11px/1 'nexa',system-ui;letter-spacing:.12em;text-transform:uppercase;color:var(--mr)}}
.aberto{{background:var(--cr);border-radius:8px;padding:24px 28px;max-width:72ch;margin-top:32px;box-shadow:inset 0 0 0 1px var(--fi)}}
footer{{background:var(--ch);color:var(--bg);padding:48px 0;font-size:14px}}
@media(max-width:820px){{.capa .trilho,.g3,.g2,.tipo{{grid-template-columns:1fr}} .capa .pl svg{{margin:0}}}}
</style></head><body>
<nav aria-label="Seções"><div class="trilho">{logo(LET)}<a href="#marca">A marca</a><a href="#logo">Logo</a><a href="#cor">Cor</a><a href="#tipo">Tipografia</a><a href="#foto">Foto</a><a href="#voz">Voz</a><a href="#familia">Família</a><a href="#aberto">Em aberto</a></div></nav>
<header class="capa"><div class="trilho"><div><p class="rot" style="color:var(--am)">Manual da marca · versão básica · 10/12/2026</p><h1 class="t">Sweet &amp; Coffee Week, <em>do jeito certo</em></h1><p>A base para toda peça do festival: site, redes, impressos e o Guia da Doçura. O que é <span class="tag r">Regra</span> não muda. O que é <span class="tag pp">Ponto de partida</span> pode ser superado por uma peça melhor.</p></div><div class="pl">{logo(LET, {CH: CR})}</div></div></header>

<section id="marca"><div class="trilho"><p class="rot">01 · A marca</p><h2 class="t">Um festival gastronômico de Natal, <em>desde 2016</em></h2>
<p>O Sweet &amp; Coffee Week reúne cafeterias, docerias e confeitarias de Natal (RN) em edições temáticas. Cada edição nasce de um tema, as casas criam combos a partir dele, o público circula pela cidade e avalia, e o Sweet Awards reconhece os destaques. Idealizado em 2016 pela jornalista Eline Eulália para aproximar o público das docerias autorais da cidade; realização da F2 Experience desde a primeira edição.</p>
<h3><span class="tag r">Regra</span>O acervo é o produto</h3><p>Dez anos de edições e milhares de fotos de combo: a foto é o conteúdo, o texto é o apoio.</p>
<h3><span class="tag r">Regra</span>Ideia central</h3>
<p class="t" style="font-size:clamp(28px,3.2vw,44px);max-width:22ch;margin:8px 0 16px">A cada tema, as casas de Natal criam e a cidade <em>sai para provar</em>.</p>
<p>Frase de trabalho, não slogan: serve para decidir peça, texto e visual. A assinatura pública continua a da Home aprovada em 18/11: <b>"O festival que põe Natal à mesa."</b></p>
<div class="g3" style="margin-top:28px">
<div><h3 style="margin-top:0">Anfitrião</h3><p>Fala como alguém de Natal que conhece as casas pelo nome. Direto, caloroso, sem pose de agência.</p></div>
<div><h3 style="margin-top:0">Festa da cidade</h3><p>"Um carnaval das docerias de Natal", nas palavras de uma casa. Cor, ritmo e movimento, nunca infantil.</p></div>
<div><h3 style="margin-top:0">Memória</h3><p>Dez anos de edições e fotos reais. O acervo prova o que o texto diz.</p></div></div>
<h3><span class="tag r">Regra</span>O selo fica, o tema veste</h3>
<p>Em 15 das 17 edições a logo foi o mesmo selo, com o tema em volta: orelhas de coelho na Páscoa, castelo em Contos de Fadas, pin de mapa em Trip, olhinhos na Cartoon. As duas que largaram o selo (Séries e Movies) foram as exceções, e ele voltou em Trip para não sair mais. Essa é a regra entre marca-mãe e edição: a forma não muda, o tema troca a roupa.</p>
<h3>O que não é</h3><p>Não é feira, promoção de combo nem concurso entre edições. O sabor é das casas: o festival dá o tema, a vitrine e o público.</p></div></section>

<section id="logo"><div class="trilho"><p class="rot">02 · Logo</p><h2 class="t">Dois formatos, <em>sem "Week"</em></h2>
<p><span class="tag r">Regra</span>A marca tem dois formatos: o <b>selo</b> (caixa redonda serrilhada) e o <b>lettering solto</b>. Nenhum dos dois leva "Week": a logo diz "Sweet &amp; Coffee" porque é assim que Natal chama o festival. Em texto, o nome é sempre o completo: <b>Sweet &amp; Coffee Week</b>. O arquivo sai sempre do vetor original, nunca redesenhado.</p>
<div class="g2" style="margin-top:32px">{caixa(logo(SEL), AM, '<b>Selo</b> · <code>logos/scw-selo.svg</code> · assinatura principal, perfil, selo de peça')}{caixa(logo(LET), CR, '<b>Lettering</b> · <code>logos/scw-lettering.svg</code> · topo de site, peça horizontal, quando o selo pesa')}</div>
<h3><span class="tag r">Regra</span>Versões de cor</h3><p style="margin-bottom:20px">O fundo nunca tem a cor do lettering: parte das letras sai da caixa e sumiria. O selo é sempre forma chocolate com letra creme, nunca invertido. Letra chocolate só no lettering usado sozinho (sobre claro); sobre escuro, o lettering vai creme.</p>
<div class="g3">{caixa(logo(SEL), AM, 'Selo sobre amarelo')}{caixa(logo(SEL), LR, 'Selo chocolate sobre laranja')}{caixa(logo(SEL), CY, 'Selo chocolate sobre cyan')}
{caixa(logo(LET), CR, 'Lettering chocolate sobre claro')}{caixa(logo(LET, {CH: CR}), CH, 'Lettering creme sobre escuro')}{caixa(logo(LET, {CH: CR}), MR, 'Lettering creme sobre marrom')}</div>
<h3><span class="tag pp">Ponto de partida</span>Respiro e tamanho mínimo</h3>
<ul class="lista"><li>Área livre em volta da logo: no mínimo a altura do "C" de Coffee.</li><li>Lettering a partir de 96 px de largura na tela (24 mm no impresso).</li><li>Selo a partir de 48 px (12 mm). Abaixo disso, ícone do app/favicon com o selo simplificado, a desenhar.</li></ul>
<h3><span class="tag r">Regra</span>Não faça</h3>
<div class="g3">{caixa(logo(SEL), CR, 'selo de letra creme sobre fundo creme: as letras que saem da caixa somem', True)}{caixa(logo(SEL, inv), AM, 'selo invertido (forma creme, letra chocolate), em qualquer fundo', True)}{caixa(logo(SEL), '#ffffff', 'logo dentro de caixinha branca sobre foto ou cor', True)}{caixa(logo(LET), MG, 'logo sobre cor de acento sem contraste', True)}{caixa('<div style="transform:scaleX(1.35);width:100%;height:100%">'+logo(LET)+'</div>', CR, 'esticar, girar, contornar ou pôr sombra', True)}</div>
<p style="margin-top:16px">Também não: escrever "Week" junto do desenho, recolorir fora da paleta, gerar ou "refinar" a logo por IA, centralizar a logo como enfeite de seção.</p></div></section>

<section id="cor"><div class="trilho"><p class="rot">03 · Cor</p><h2 class="t">Creme e chocolate na base, <em>acento com função</em></h2>
<p><span class="tag r">Regra</span>Nove cores, nenhuma fora delas. Creme e chocolate fazem a marca; bege e marrom apoiam; os acentos marcam função (botão, página, premiação), nunca enfeite. Acento não é cor de texto pequeno.</p>
<div class="cores" style="margin-top:32px">{fichas}</div>
<div class="aberto"><span class="tag ab">Em aberto</span>CMYK e Pantone para impresso ainda não definidos: tirar da prova de gráfica, não de conversão automática. A logo usa o chocolate da paleta, <code>#3D1308</code>; o <code>#300E07</code> do vetor antigo não se usa.</div></div></section>

<section id="tipo"><div class="trilho"><p class="rot">04 · Tipografia</p><h2 class="t">Uma família, <em>duas vozes</em></h2>
<div class="tipo"><div><b>Nexa Slab Black</b><br><small>voz · título, número, ênfase</small></div><div class="amostra-slab">dez anos de <em>doce</em> em Natal</div></div>
<div class="tipo"><div><b>Nexa Bold</b><br><small>interface · botão, rótulo, menu, dado</small></div><div class="amostra-ui">Quero participar da próxima edição</div></div>
<div class="tipo"><div><b>Nexa Text</b><br><small>leitura · parágrafo, legenda</small></div><div class="amostra-txt">Cada edição nasce de um tema. As casas criam combos a partir dele e o público sai pela cidade para provar e avaliar.</div></div>
<h3><span class="tag r">Regra</span>Como usar</h3><ul class="lista"><li>Título em caixa baixa, Slab Black, entrelinha apertada.</li><li>Uma palavra em itálico magenta por título, no máximo.</li><li>Slab no título, Nexa no resto do mesmo bloco. Caixa alta só em rótulo pequeno.</li><li>Não trocar a Nexa por outra sem serifa "parecida".</li></ul>
<p><span class="tag pp">Ponto de partida</span>Edição temática pode ter tipografia própria (a Cartoon usou Grandstander); a camada institucional volta sempre à Nexa.</p></div></section>

<section id="foto"><div class="trilho"><p class="rot">05 · Fotografia</p><h2 class="t">A foto vende, <em>inteira</em></h2>
<ul class="lista"><li><span class="tag r">Regra</span>Foto real das casas e dos combos, em tela cheia: nada de moldura, mockup ou grafismo que encolha a foto.</li><li><span class="tag r">Regra</span>Texto em fundo sólido, nunca sobre foto com véu, nunca sobre o rosto de alguém.</li><li><span class="tag r">Regra</span>Comida em peça = itens reais do combo aprovado da casa.</li><li><span class="tag r">Regra</span>Sweet Lovers são a comunidade: amigos, famílias, gente sozinha. Nunca casal romântico como sentido de "lovers".</li><li><span class="tag pp">Ponto de partida</span>Luz natural, mesa de verdade, corte próximo do produto.</li></ul></div></section>

<section id="voz"><div class="trilho"><p class="rot">06 · Voz</p><h2 class="t">Claro, afetivo, <em>institucional na medida</em></h2>
<table><thead><tr><th>Escreva</th><th>Não escreva</th></tr></thead><tbody>
<tr><td>Sweet &amp; Coffee Week, sempre completo · SCW (depois do nome completo). "Sweet &amp; Coffee" só no desenho da logo</td><td>"o Sweet", "Sweet Coffee Week", SWC, S&amp;C</td></tr>
<tr><td>Sweet Awards · Sweet Lovers · F2 Experience</td><td>"Sweet Coffee Awards", "Fábrica 2", "Experience"</td></tr>
<tr><td>o público <b>avalia</b></td><td>"votação" como termo principal</td></tr>
<tr><td>+120 marcas · dez anos</td><td>+100 marcas · número sem fonte</td></tr>
<tr><td>interesse, próximas edições</td><td>promessa de vaga ou patrocínio</td></tr>
<tr><td>edição pelo tema: Books, Movies, Lovers</td><td>comparar edições, ranking entre edições</td></tr></tbody></table>
<p style="margin-top:20px">Frases curtas, com ritmo; Natal, gastronomia e casas locais no centro. Detalhe completo: <code>CLAUDE.md</code> §8.</p></div></section>

<section id="familia"><div class="trilho"><p class="rot">07 · Família de marcas</p><h2 class="t">Uma mãe, <em>várias assinaturas</em></h2>
<table><thead><tr><th>Marca</th><th>Papel</th><th>Cor</th></tr></thead><tbody>
<tr><td><b>Sweet &amp; Coffee Week</b></td><td>a marca-mãe, institucional o ano inteiro</td><td>creme e chocolate</td></tr>
<tr><td><b>Edições</b></td><td>cada uma com tema, logo e KV próprios, temporários</td><td>da edição</td></tr>
<tr><td><b>Sweet Awards</b></td><td>a premiação, pela avaliação do público</td><td>roxo</td></tr>
<tr><td><b>Sweet Lovers</b></td><td>a comunidade do festival</td><td>da marca-mãe</td></tr>
<tr><td><b>Guia da Doçura</b></td><td>serviço de anúncio de docerias, doces e bolos (a planejar)</td><td>a definir</td></tr>
<tr><td><b>Rota da Doçura</b></td><td>a rota do mapa</td><td>a definir</td></tr>
<tr><td><b>F2 Experience</b></td><td>realizadora; assina, não protagoniza</td><td>a própria</td></tr></tbody></table>
<p style="margin-top:20px"><span class="tag r">Regra</span>A edição troca cor, tipografia e adereço em volta do selo; o selo e o lettering ficam (seção 01).</p></div></section>

<section id="aberto"><div class="trilho"><p class="rot">08 · Em aberto</p><h2 class="t">O que falta <em>decidir</em></h2>
<ol class="lista"><li>CMYK e Pantone das cores.</li><li>Elemento que identifica o festival sem a logo (grafismo, corte de foto, ritmo de tipo).</li><li>Selo simplificado para favicon e tamanhos pequenos.</li><li>Aplicações: post, story, impresso, crachá, sacola, adesivo de vitrine da casa participante.</li><li>Submarca do Guia da Doçura.</li></ol></div></section>
<footer><div class="trilho">Sweet &amp; Coffee Week · manual da marca, versão básica · gerado por <code>docs/manual-marca/gerar-manual.py</code></div></footer>
</body></html>'''
open(os.path.join(A,'index.html'),'w',encoding='utf-8').write(H)
print('ok', len(H)//1024, 'KB')
