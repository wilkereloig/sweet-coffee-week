# Prancha do sistema "a cidade conversa" (direção aprovada 10/12): balão, etiqueta, bloco,
# selo de sabor, faixa, ícones próprios; foto sempre retangular. Rodar da raiz do repo.
import os
D = os.path.dirname(os.path.abspath(__file__))
L = '../logos/'; F = '../../../public/fonts/nexa-slab/'; I = '../../../public/images/edicoes/'
C = dict(creme='#FEF0DD', bege='#F8E4C1', choco='#3D1308', marrom='#6A2C15', amarelo='#FDBB1A',
         cyan='#01AFCC', roxo='#4D257E', magenta='#F10767', laranja='#FF4810')
def logo(arq, troca=None):
    s = open(os.path.join(D, L + arq), encoding='utf-8').read().replace('#300E07', C['choco'])
    for a, b in (troca or {}).items(): s = s.replace(a, b)
    return s
# ícones: 64x64, chapados, palavra dentro em creme
T = lambda txt, x, y, sz=9: f'<text x="{x}" y="{y}" text-anchor="middle" font-family="NS" font-weight="900" font-size="{sz}" fill="var(--fundo,#FEF0DD)">{txt}</text>'
ICONES = {
 'café': f'<path d="M12 24h34v14a14 14 0 0 1-14 14h-6a14 14 0 0 1-14-14z"/><path d="M46 28h3a7 7 0 0 1 0 14h-4" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round"/><rect x="6" y="55" width="46" height="5" rx="2.5"/><path d="M22 8c-3 4 3 6 0 11M31 8c-3 4 3 6 0 11" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"/>{T("café",29,41,10)}',
 'combo': f'<circle cx="32" cy="12" r="4.5"/><path d="M6 48a26 26 0 0 1 52 0z"/><rect x="2" y="51" width="60" height="7" rx="3.5"/>{T("combo",32,42,10)}',
 'rota': f'<path d="M6 18l16-6 20 6 16-6v38l-16 6-20-6-16 6z"/><circle cx="44" cy="14" r="9" fill="currentColor"/><circle cx="44" cy="14" r="3.5" fill="var(--fundo,#FEF0DD)"/><path d="M38 19l6 12 6-12" />{T("rota",28,42,11)}',
 'carimbo': f'<rect x="25" y="4" width="14" height="14" rx="7"/><rect x="28" y="16" width="8" height="12"/><rect x="10" y="28" width="44" height="12" rx="4"/><rect x="6" y="44" width="52" height="16" rx="3"/>{T("scw",32,56,10)}',
}
def icone(nome, cor, fundo, tam=88):
    return f'<svg viewBox="0 0 64 64" width="{tam}" height="{tam}" style="color:{C[cor]};--fundo:{C[fundo]}" fill="{C[cor]}" role="img" aria-label="{nome}">{ICONES[nome]}</svg>'
def bal(txt, cor, tx='choco', rabo='', it=False, cls=''):
    st = 'font-style:italic;' if it else ''
    return f'<span class="bal {rabo} {cls}" style="background:{C[cor]};color:{C[tx]};{st}">{txt}</span>'
def et(txt, cor, tx='choco', rot=0): return f'<span class="et" style="background:{C[cor]};color:{C[tx]};transform:rotate({rot}deg)">{txt}</span>'
def selo(txt, cor, tx='creme'): return f'<span class="sel" style="background:{C[cor]};color:{C[tx]}">{txt}</span>'
def faixa(cor, tx, palavras, ic=None):
    sep = f' <span class="pt">●</span> '
    return f'<div class="faixa" style="background:{C[cor]};color:{C[tx]}"><span>{sep.join(palavras*3)}</span></div>'
def foto(arq, h, r=0): return f'<img class="ft" src="{I}{arq}" alt="" style="height:{h}px;border-radius:{r}px">'

# ícones no estilo "block" (ref. 05): formas geométricas cheias, recorte vazio, sem texto, grade 48
BLOCO = {
 'café':   '<path d="M6 18h28v8a14 14 0 0 1-28 0z"/><path fill-rule="evenodd" d="M36 19a7 7 0 1 1 0 14h-3v-4h3a3 3 0 0 0 0-6h-3v-4z"/><path d="M11 15a7 9 0 0 1 7-11v11zM21 15a7 9 0 0 1 7-11v11z"/><rect x="4" y="43" width="32" height="3" rx="1.5"/>',
 'doce':   '<rect x="6" y="28" width="36" height="14" rx="3"/><rect x="10" y="16" width="28" height="10" rx="3"/><circle cx="24" cy="9" r="4.5"/>',
 'salgado':'<path d="M24 4C30 14 40 22 40 31a16 16 0 0 1-32 0C8 22 18 14 24 4z"/>',
 'rota':   '<path fill-rule="evenodd" d="M10 18a14 14 0 0 1 28 0c0 8-8 16-14 26-6-10-14-18-14-26zm14-5a5 5 0 1 0 0 10 5 5 0 0 0 0-10z"/>',
 'voucher':'<path d="M4 12h40v7a5 5 0 0 0 0 10v7H4v-7a5 5 0 0 0 0-10z"/>',
 'prêmio': '<path d="M12 6h24v10a12 12 0 0 1-24 0z"/><path d="M10 9a5 5 0 0 0 0 10zM38 9a5 5 0 0 1 0 10z"/><rect x="21" y="30" width="6" height="7"/><rect x="13" y="39" width="22" height="6" rx="2"/>',
 'casa':   '<path d="M6 8h36v8H6z"/><path d="M6 18a4.5 4.5 0 0 0 9 0zM15 18a4.5 4.5 0 0 0 9 0zM24 18a4.5 4.5 0 0 0 9 0zM33 18a4.5 4.5 0 0 0 9 0z"/><path fill-rule="evenodd" d="M8 26h32v18H8zm12 6v12h8V32z"/>',
}
def bloco(nome, cor, tam=72): return f'<svg viewBox="0 0 48 48" width="{tam}" height="{tam}" fill="{C[cor]}" role="img" aria-label="{nome}">{BLOCO[nome]}</svg>'
ICOR = [('café','marrom'),('doce','magenta'),('salgado','laranja'),('rota','cyan'),('voucher','amarelo'),('prêmio','roxo'),('casa','choco')]
voc_bloco = ''.join(f'<figure class="ic">{bloco(n,c)}<figcaption>{n}</figcaption></figure>' for n,c in ICOR)
voc_bloco2 = f'<div style="background:{C["choco"]};border-radius:22px;padding:22px;display:flex;gap:22px;flex-wrap:wrap">' + ''.join(bloco(n,c,56) for n,c in [('café','creme'),('doce','magenta'),('salgado','laranja'),('rota','cyan'),('voucher','amarelo'),('prêmio','creme'),('casa','amarelo')]) + '</div>'
# ---------- vocabulário ----------
paleta = ''.join(f'<span class="sw" style="background:{v};color:{C["creme"] if k in ("choco","marrom","roxo","magenta","laranja") else C["choco"]}">{k}</span>' for k, v in C.items())
voc_bal = bal('vai lá','magenta','creme','r') + bal('prova esse','amarelo','choco','r d') + bal('','cyan') + bal('hoje','choco','creme') + bal('de casa em casa','laranja','creme','r',True)
voc_et = et('doce','cyan',rot=-3) + et('salgado','laranja','creme',2) + et('café','roxo','creme',-2) + et('Natal','amarelo',rot=3)
voc_sel = selo('nova casa','laranja') + selo('2026.2','choco','amarelo') + selo('melhor combo','magenta') + selo('volta','cyan','choco')
voc_ic = icone('café','choco','bege',120) + icone('combo','choco','bege',120) + icone('rota','choco','bege',120) + icone('carimbo','choco','bege',120)
voc_ic2 = f'<div class="blk" style="background:{C["amarelo"]};display:flex;gap:14px;padding:18px;border-radius:22px">' + icone('café','choco','amarelo',64) + icone('combo','magenta','amarelo',64) + icone('rota','roxo','amarelo',64) + icone('carimbo','choco','amarelo',64) + '</div>'

# ---------- aplicações ----------
post = f'''<div class="pc p45" style="background:{C['creme']}">
 <div class="linhas">
  <div class="ln" style="margin-left:-60px">{bal('','cyan')}{bal('a cidade','roxo','creme')}</div>
  <div class="ln">{bal('sai','amarelo','choco','r')}{bal('pra','magenta','creme')}{bal('','laranja')}</div>
  <div class="ln" style="margin-left:-30px">{bal('provar','choco','creme','',True)}</div>
 </div>
 <div class="fbase">{foto('2024/combos/bolomania.webp',230)}</div>
 <div class="ass">{logo('scw-selo.svg')}</div></div>'''
story = f'''<div class="pc p916" style="background:{C['choco']}">
 {foto('2025/combos/aroma-cafe.webp',215)}
 <div style="padding:22px 20px 0">
  <div class="ets">{et('doce','cyan',rot=-4)}{et('salgado','laranja','creme',3)}{et('café','amarelo',rot=-2)}</div>
  <div style="margin-top:18px">{bal('esse combo','magenta','creme','r')}</div>
  <div style="margin-top:10px">{bal('vale a fila','creme','choco','r d')}</div>
 </div></div>'''
casa = f'''<div class="pc pcasa" style="background:{C['cyan']}">
 {foto('2024/combos/casa-moscou.webp',220,14)}
 <div style="margin-top:14px">{bal('Nome da Casa','choco','creme')}</div>
 <div class="ets" style="margin-top:12px">{et('doce','amarelo',rot=-2)}{et('salgado','creme',rot=2)}{et('bebida','magenta','creme',-1)}</div>
 <div style="display:flex;gap:12px;margin-top:14px">{bloco('doce','choco',40)}{bloco('salgado','choco',40)}{bloco('café','choco',40)}{bloco('rota','choco',40)}</div></div>'''
site = f'''<div class="pc site" style="background:{C['creme']}">
 <div style="padding:34px 40px 0;display:flex;flex-wrap:wrap;gap:12px;align-items:center">
  {bal('o festival','choco','creme','','',"g")}{bal('que põe','amarelo','choco','r','',"g")}{bal('Natal','magenta','creme','','',"g")}{bal('à mesa','cyan','choco','r d',True,"g")}
 </div>
 <div class="cards">
  <div class="card" style="background:{C['roxo']};color:{C['creme']}"><b>edições</b>{foto('2024/combos/bella-douces.webp',150,12)}</div>
  <div class="card" style="background:{C['amarelo']}"><b>marcas</b>{foto('2025/combos/caramel-healthy-food.webp',150,12)}</div>
  <div class="card" style="background:{C['magenta']};color:{C['creme']}"><b>Sweet Awards</b>{foto('2024/combos/dedo-de-moca.webp',150,12)}</div>
 </div></div>'''
ed = post.replace(C['roxo'], '#1F6B4F').replace(C['cyan'], '#F6A9C9').replace(C['magenta'], '#1F6B4F')

html = f'''<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Prancha · a cidade conversa · Sweet &amp; Coffee Week</title><style>
@font-face{{font-family:NS;src:url({F}NexaSlabBlack.woff2);font-weight:900}}
@font-face{{font-family:NS;src:url({F}NexaSlabBlackItalic.woff2);font-weight:900;font-style:italic}}
@font-face{{font-family:NS;src:url({F}NexaSlab-Regular.woff2);font-weight:400}}
*{{margin:0;box-sizing:border-box}} body{{background:{C['bege']};color:{C['choco']};font:400 17px/1.5 NS,Georgia,serif;padding:56px clamp(20px,5vw,72px) 96px}}
h1,h2{{font-weight:900;letter-spacing:-.02em;line-height:1.02}} h1{{font-size:clamp(40px,7vw,86px)}} h2{{font-size:30px;margin:76px 0 14px}} p{{max-width:62ch}}
.rot{{font-size:15px}} .row{{display:flex;flex-wrap:wrap;gap:12px;align-items:center;margin-top:16px}}
.bal{{position:relative;display:inline-block;font-weight:900;font-size:30px;line-height:1;padding:12px 26px 16px;border-radius:999px;min-width:84px;min-height:58px;letter-spacing:-.01em;white-space:nowrap}}
.bal.r::after{{content:"";position:absolute;left:26px;bottom:-13px;width:24px;height:18px;background:inherit;clip-path:polygon(0 0,100% 0,0 100%)}}
.bal.r.d::after{{left:auto;right:26px;clip-path:polygon(0 0,100% 0,100% 100%)}}
.bal.g{{font-size:44px;padding:14px 30px 20px}}
.et{{display:inline-block;font-weight:900;font-size:22px;line-height:1;padding:8px 14px 11px;border-radius:10px;margin-right:-6px}}
.sel{{display:inline-grid;place-items:center;font-weight:900;font-size:15px;line-height:1.05;text-align:center;width:96px;height:64px;border-radius:50%;padding:6px}}
.faixa{{overflow:hidden;white-space:nowrap;font-weight:900;font-size:19px;padding:11px 0}} .faixa .pt{{font-size:11px;vertical-align:3px;margin:0 10px}}
.sw{{display:inline-grid;place-items:end start;font-size:15px;font-weight:900;width:110px;height:72px;border-radius:999px;padding:0 0 12px 16px}}
.pc{{position:relative;overflow:hidden;border-radius:8px}} .ft{{display:block;width:100%;object-fit:cover}}
.p45{{width:420px;max-width:100%;aspect-ratio:4/5}} .p916{{width:300px;max-width:100%;aspect-ratio:9/16}} .p916 .bal{{font-size:24px;padding:10px 20px 13px;min-height:48px}} .p916 .et{{font-size:19px}} .pcasa{{width:320px;max-width:100%;padding:16px 16px 20px;border-radius:24px}}
.linhas{{padding-top:34px;display:grid;gap:14px}} .ln{{display:flex;gap:12px;white-space:nowrap}}
.fbase{{position:absolute;left:0;right:0;bottom:0}} .ass{{position:absolute;right:18px;bottom:246px;width:86px}} .p45 .bal{{font-size:40px;padding:14px 28px 20px}} .p45 .ln{{gap:10px}}
.ets{{display:flex;flex-wrap:wrap;gap:2px}}
.site{{width:100%;max-width:1100px;padding-bottom:40px}} .cards{{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:16px;padding:30px 40px 0}}
.card{{border-radius:24px;padding:18px 18px 16px;display:grid;gap:14px}} .card b{{font-size:30px;letter-spacing:-.02em;line-height:1}}
.apl figure{{flex:0 0 auto;max-width:100%}} .apl{{display:flex;flex-wrap:wrap;gap:28px;align-items:flex-start;margin-top:18px}} figcaption{{font-size:15px;margin-top:8px}}
.ic{{display:grid;justify-items:center;gap:6px}} .ic figcaption{{font-size:15px}} .topo{{display:flex;flex-wrap:wrap;gap:40px;align-items:center;margin-top:26px}} .topo svg{{display:block}}
</style></head><body>
<p class="rot">Manual da marca · prancha do sistema · direção "a cidade conversa" (aprovada 10/12)</p>
<h1>A cidade <em style="color:{C['magenta']}">conversa</em></h1>
<div class="topo"><div style="width:150px">{logo('scw-selo.svg')}</div><div style="width:200px">{logo('scw-lettering.svg')}</div>
<div style="background:{C['laranja']};border-radius:28px;padding:22px 26px"><div style="width:150px">{logo('scw-selo.svg')}</div></div></div>

<h2>Cor</h2><p>As nove juntas. Numa peça entram quatro ou cinco; o chocolate dá o peso.</p><div class="row">{paleta}</div>
<h2>O balão</h2><p>A palavra mora dentro. Com rabinho, é fala; sem rabinho, é ritmo; vazio, é pausa.</p><div class="row">{voc_bal}</div>
<h2>A etiqueta</h2><p>Categorias e lugares, em cores diferentes e levemente tortas, encavaladas como conversa ao mesmo tempo.</p><div class="row" style="padding-left:6px">{voc_et}</div>
<h2>Os ícones</h2><p>Formas geométricas cheias, uma cor por ícone, o recorte é espaço vazio. Sem texto, sem contorno (referência 05).</p><div class="row" style="gap:26px">{voc_bloco}</div><div class="row">{voc_bloco2}</div>

<h2>Aplicações</h2>
<div class="apl"><figure>{post}<figcaption>Feed 4:5 · balões compõem a frase; a foto entra inteira por baixo</figcaption></figure>
<figure>{story}<figcaption>Story 9:16 · foto em cima, conversa embaixo</figcaption></figure>
<figure>{casa}<figcaption>Card da casa participante</figcaption></figure></div>
<figure style="margin-top:28px">{site}<figcaption>Topo do site · título em balões, blocos de cardápio</figcaption></figure>
<h2>O tema veste</h2><p>Mesmo post, cores de uma edição imaginária. O sistema fica; a cor e as palavras trocam.</p><div class="apl"><figure>{ed}</figure></div>
</body></html>'''
open(os.path.join(D, 'prancha.html'), 'w', encoding='utf-8').write(html); print('ok')
