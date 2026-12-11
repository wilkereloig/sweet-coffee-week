# Prancha "tudo nasce de duas formas": forma do selo + balão. Botões, menu, ícones e um herói montado.
# Abre pelo servidor do site: http://localhost:3000/docs/manual-marca/propostas/personalidade.html
import os, re, importlib.util
D = os.path.dirname(os.path.abspath(__file__))
s = open(os.path.join(D, '../logos/scw-selo.svg'), encoding='utf-8').read()
VB = re.search(r'viewBox="([^"]+)"', s).group(1); P = re.search(r'<path[^>]*\sd="([^"]+)"', s).group(1)
let = re.sub(r'<\?xml[^>]*>', '', open(os.path.join(D, '../logos/scw-lettering.svg'), encoding='utf-8').read()).replace('#300E07', '#FEF0DD')
spec = importlib.util.spec_from_file_location('pr', os.path.join(D, 'gerar-prancha.py'))
src = open(os.path.join(D, 'gerar-prancha.py'), encoding='utf-8').read()
BLOCO = eval(src[src.index('BLOCO = {') + 8: src.index('}\ndef bloco') + 1])
C = dict(creme='#FEF0DD', bege='#F8E4C1', choco='#3D1308', marrom='#6A2C15', amarelo='#FDBB1A', cyan='#01AFCC', roxo='#4D257E', magenta='#F10767', laranja='#FF4810')
def ic(n, cor, t=56): return f'<svg viewBox="0 0 48 48" width="{t}" height="{t}" fill="{C[cor]}" aria-hidden="true">{BLOCO[n]}</svg>'
def selo(cor, cls=''): return f'<svg class="{cls}" viewBox="{VB}" aria-hidden="true"><path d="{P}" fill="{C[cor]}"/></svg>'
def foto_selo(src, cls=''):
    return (f'<svg class="{cls}" viewBox="{VB}" aria-hidden="true"><defs><clipPath id="c{abs(hash(src+cls))%9999}"><path d="{P}"/></clipPath></defs>'
            f'<image href="{src}" x="-10" y="-10" width="242" height="242" preserveAspectRatio="xMidYMid slice" clip-path="url(#c{abs(hash(src+cls))%9999})"/></svg>')
def menu(ativo, cor, tinta='choco'):
    itens = ['o festival', 'edições', 'sweet awards', 'participar', 'apoiar', 'contato']
    out = ''
    for i in itens:
        if i == ativo: out += f'<a class="mn-i on" style="--c:{C[cor]};--t:{C[tinta]}">{selo(cor,"mn-selo")}<span>{i}</span></a>'
        else: out += f'<a class="mn-i"><span>{i}</span></a>'
    return f'<nav class="mn">{out}</nav>'
I = '/images/edicoes/'
html = f'''<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Personalidade · Sweet &amp; Coffee Week</title>
<link rel="stylesheet" href="/src/styles/fonts-nexa-slab.css"><link rel="stylesheet" href="/src/styles/scw-2026.css">
<script>(function(d){{var c={{kitId:'ngx4uek',scriptTimeout:3000,async:true}},h=d.documentElement,t=setTimeout(function(){{h.className=h.className.replace(/\\bwf-loading\\b/g,"")+" wf-inactive";}},c.scriptTimeout),tk=d.createElement("script"),f=false,s=d.getElementsByTagName("script")[0],a;h.className+=" wf-loading";tk.src='https://use.typekit.net/'+c.kitId+'.js';tk.async=true;tk.onload=tk.onreadystatechange=function(){{a=this.readyState;if(f||a&&a!="complete"&&a!="loaded")return;f=true;clearTimeout(t);try{{Typekit.load(c)}}catch(e){{}}}};s.parentNode.insertBefore(tk,s)}})(document);</script>
<style>
body{{margin:0}} .pg{{padding:56px var(--scw-trilho) 110px}} .sec{{margin-top:80px}} .sec>p.scw-corpo{{margin-top:10px}}
.lin{{display:flex;flex-wrap:wrap;gap:22px 18px;align-items:center;margin-top:26px}}
.esc{{background:var(--scw-choco);border-radius:26px;padding:34px 30px 40px;margin-top:22px}}
/* botão-balão */
.bb{{--f:var(--scw-amarelo);--t:var(--scw-choco);position:relative;display:inline-flex;align-items:center;min-height:54px;padding:0 28px;border-radius:999px;background:var(--f);color:var(--t)!important;
 font:700 15px/1 nexa,sans-serif;text-decoration:none;transition:background-color 180ms var(--mo-ease,ease),color 180ms var(--mo-ease,ease)}}
.bb::after{{content:"";position:absolute;left:24px;bottom:-11px;width:22px;height:15px;background:var(--f);clip-path:polygon(0 0,100% 0,0 100%);transition:transform 220ms var(--mo-mola,cubic-bezier(.34,1.56,.64,1)),background-color 180ms}}
.bb.vai::after{{left:auto;right:24px;clip-path:polygon(0 0,100% 0,100% 100%)}}
.bb:hover{{--f:var(--scw-choco);--t:var(--scw-creme)}} .bb:hover::after{{transform:translateX(8px)}} .bb:active{{transform:translateY(1px)}}
.esc .bb:hover{{--f:var(--scw-creme);--t:var(--scw-choco)}}
.bb--claro{{--f:var(--scw-creme)}} .bb--pg{{--f:var(--scw-cyan)}} .bb--mg{{--f:var(--scw-magenta);--t:var(--scw-creme)}}
.bb:focus-visible{{outline:3px solid var(--scw-cyan);outline-offset:4px}}
/* menu */
.mn{{display:flex;flex-wrap:wrap;gap:4px;align-items:center;font:700 14px/1 nexa,sans-serif}}
.mn-i{{position:relative;display:grid;place-items:center;padding:14px 14px;color:inherit;text-decoration:none;cursor:pointer;border-radius:999px;transition:background-color 180ms}}
.mn-i:not(.on):hover{{background:rgba(254,240,221,.12)}}
.mn-i span{{position:relative;z-index:1}} .mn-i.on{{color:var(--t);font-style:italic;padding:14px 20px}}
.mn-selo{{position:absolute;z-index:0;width:calc(100% + 18px);aspect-ratio:1;left:50%;top:50%;transform:translate(-50%,-50%) rotate(0deg);transition:transform 600ms var(--mo-mola,ease)}}
.mn-i.on:hover .mn-selo{{transform:translate(-50%,-50%) rotate(40deg)}}
.topo{{display:flex;justify-content:space-between;align-items:center;gap:20px;color:var(--scw-creme)}} .topo .lg{{width:132px;flex:0 0 auto}} .topo .lg svg{{display:block;width:100%}}
/* ícones */
.ics{{display:flex;flex-wrap:wrap;gap:26px;margin-top:24px}} .ics figure{{margin:0;display:grid;justify-items:center;gap:8px}} .ics figcaption{{font:700 14px nexa,sans-serif}}
.ic-selo{{position:relative;width:104px;height:104px;display:grid;place-items:center}} .ic-selo>svg:first-child{{position:absolute;inset:0;width:100%;height:100%}} .ic-selo>svg:last-child{{position:relative}}
/* card destaque */
.cards{{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:28px;margin-top:26px}}
.cd{{display:grid;gap:16px;justify-items:start}} .cd .fs{{width:100%;max-width:300px;display:block}}
/* herói montado */
.heroi{{position:relative;overflow:hidden;background:var(--scw-choco);border-radius:26px;min-height:640px;margin-top:26px;padding:26px 34px}}
.heroi .fz{{position:absolute;width:1300px;aspect-ratio:1;left:46%;top:50%;transform:translateY(-50%)}}
.heroi .tx{{position:relative;z-index:2;max-width:520px;margin-top:110px;color:var(--scw-creme)}} .heroi .topo{{position:relative;z-index:3}}
.heroi .scw-h1{{color:var(--scw-creme)}} .heroi .scw-lead{{color:var(--scw-creme);margin-top:18px}}
@media (prefers-reduced-motion:reduce){{.bb,.bb::after,.mn-selo{{transition:none}}}}
@media (max-width:760px){{.heroi .fz{{width:900px;left:30%;top:auto;bottom:-560px;transform:none}} .heroi{{padding-bottom:300px}} .heroi .mn{{display:none}}}}
</style></head><body><div class="scw-raiz pg">
<p class="scw-rotulo">Manual da marca · proposta · personalidade</p>
<h1 class="scw-h1" style="margin-top:14px">Tudo nasce de <span style="font-style:italic;color:var(--scw-magenta)">duas formas</span>.</h1>
<p class="scw-lead" style="margin-top:18px">A forma do selo é o doce e a assinatura. O balão é a cidade falando. Botão, menu, ícone e foto saem de uma delas.</p>
<div class="lin" style="gap:40px;margin-top:34px"><div style="width:150px">{selo('choco')}</div><span class="bb" style="font-size:28px;min-height:84px;padding:0 40px">a cidade fala</span></div>

<section class="sec"><p class="scw-rotulo">01 · Botão</p><h2 class="scw-h2" style="margin-top:8px">O botão é <span style="font-style:italic;color:var(--scw-magenta)">um balão</span>.</h2>
<p class="scw-corpo">Pílula com rabinho de fala. Rabinho à esquerda: chama ("quero participar"). Rabinho à direita: leva adiante ("ver edições"). Ao passar o mouse, a cor inverte e o rabinho dá um passo.</p>
<div class="lin"><a class="bb" href="#">Quero participar</a><a class="bb vai" href="#">Explorar as edições</a><a class="bb bb--pg" href="#">Cor da página</a><a class="bb bb--mg vai" href="#">Ver o Sweet Awards</a></div>
<div class="esc lin"><a class="bb" href="#">Quero participar</a><a class="bb bb--claro vai" href="#">Como funciona</a></div></section>

<section class="sec"><p class="scw-rotulo">02 · Menu</p><h2 class="scw-h2" style="margin-top:8px">A página atual <span style="font-style:italic;color:var(--scw-magenta)">ganha o selo</span>.</h2>
<p class="scw-corpo">Sem cápsula escura. Os itens soltos sobre o fundo; a página atual recebe a forma do selo, na cor dela, atrás da palavra. Passar o mouse no item atual gira o selo.</p>
<div class="esc">{'</div><div class="esc">'.join('<div class="topo"><div class="lg">'+let+'</div>'+menu(a,c,t)+'</div>' for a,c,t in [('o festival','amarelo','choco'),('edições','laranja','choco'),('sweet awards','roxo','creme'),('participar','cyan','choco')])}</div></section>

<section class="sec"><p class="scw-rotulo">03 · Ícones</p><h2 class="scw-h2" style="margin-top:8px">Cheios, <span style="font-style:italic;color:var(--scw-magenta)">uma cor cada</span>.</h2>
<p class="scw-corpo">Estilo block. Soltos no uso comum; dentro da forma do selo quando são destaque (categoria do combo, número grande).</p>
<div class="ics">{''.join(f'<figure>{ic(n,c,64)}<figcaption>{n}</figcaption></figure>' for n,c in [('café','marrom'),('doce','magenta'),('salgado','laranja'),('rota','cyan'),('voucher','amarelo'),('prêmio','roxo'),('casa','choco')])}</div>
<div class="ics">{''.join(f'<figure><div class="ic-selo">{selo(c)}{ic(n,t,52)}</div><figcaption>{n}</figcaption></figure>' for n,c,t in [('doce','magenta','creme'),('salgado','amarelo','choco'),('café','cyan','choco')])}</div></section>

<section class="sec"><p class="scw-rotulo">04 · Destaque</p><h2 class="scw-h2" style="margin-top:8px">Foto no selo, <span style="font-style:italic;color:var(--scw-magenta)">título no balão</span>.</h2>
<p class="scw-corpo">Só em destaque (uma vez por seção, no máximo). O resto das fotos segue retangular.</p>
<div class="cards">
<div class="cd">{foto_selo(I+'2024/combos/bolomania.webp','fs')}<span class="bb">edições</span></div>
<div class="cd">{foto_selo(I+'2025/combos/caramel-healthy-food.webp','fs')}<span class="bb bb--pg vai">marcas</span></div>
<div class="cd">{foto_selo(I+'2024/combos/dedo-de-moca.webp','fs')}<span class="bb bb--mg">Sweet Awards</span></div></div></section>

<section class="sec"><p class="scw-rotulo">05 · Tudo junto</p><h2 class="scw-h2" style="margin-top:8px">O herói <span style="font-style:italic;color:var(--scw-magenta)">com as duas formas</span>.</h2>
<div class="heroi"><div class="fz">{foto_selo('/images/lovers-publico/08.jpg')}</div>
<div class="topo"><div class="lg">{let}</div>{menu('o festival','amarelo')}</div>
<div class="tx"><h2 class="scw-h1">O festival que põe <span style="font-style:italic;color:var(--scw-magenta)">Natal à mesa</span>.</h2>
<p class="scw-lead">Desde 2016, as casas da cidade criam um combo para o tema de cada edição.</p>
<div class="lin"><a class="bb vai" href="#">Explorar as edições</a><a class="bb bb--claro" href="#">Como funciona</a></div></div></div></section>
</div></body></html>'''
open(os.path.join(D, 'personalidade.html'), 'w', encoding='utf-8').write(html); print('ok')
