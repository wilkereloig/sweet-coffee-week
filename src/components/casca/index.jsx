/*
 * CASCA DO SITE (25/12/2026): Cabecalho, Abas, Menu e Rodape. CSS: styles/scw-casca.css.
 * Os itens do menu e os ícones continuam em components/nav.jsx.
 */
import React from 'react'
import { NAV_LINKS, NavPrincipal, AcessoTopo, MARCA_SCW, LETTERING_SCW, corFolha } from '../nav'
import { LINKS_LEGAIS } from '../SiteFooter'
import { INICIO_INSTITUCIONAL } from '../../edicao/config'
import { INSTAGRAM_HANDLE, INSTAGRAM_URL } from '../../config/channels'
import { REALIZADORA } from '../../data/conteudo/realizadora'
import { precarregar } from '../../pages/carregadores'
import { useArrastarFechar } from '../../hooks/useArrastarFechar'
import { irParaTela } from '../../hooks/useTelas'
import { semEncaixe } from '../../hooks/semEncaixe'
import { abrirPreferencias } from '../../lib/consentimento'
import IconeSCW, { IconeDuplo } from '../IconeSCW'
import IconeSite from '../IconeSite'
import { pintarMenu } from './corDoMenu'

const LETTERING_CREME = '/images/scw-lettering-creme.svg'
const [CHOCO, CREME, AMARELO, MAGENTA] = ['#3D1308', '#FEF0DD', '#FDBB1A', '#F10767']
/* Serviço: quem não veio para comer. A imprensa cai no assunto dela, já aberto (Contato lê `?assunto=`). */
const SERVICO = [['/participar/marcas', 'Quero patrocinar', 'apoio', 'Quero patrocinar'], ['/contato?assunto=imprensa', 'Para a imprensa', 'imprensa', 'Imprensa']] // o último é o nome curto, para o celular
const aoIr = (navigate, href, depois) => (e) => {
  const jaEstou = location.pathname === href // o item da página aberta sobe até o começo dela
  e.preventDefault(); navigate(href); depois?.()
  if (jaEstou) semEncaixe()
  scrollTo({ top: 0, behavior: jaEstou && !matchMedia('(prefers-reduced-motion: reduce)').matches ? 'smooth' : 'instant' })
}

/* Página que não existe não é "O festival": nenhum item do menu acende. */
const useAqui = (route) => (route === 'nao-encontrada' ? null : route)

/* ------------------------------------------------------------ cabeçalho ---
   Sem caixa: cada item toma a cor que contrasta com o fundo embaixo dele (corDoMenu.js). Os nomes aparecem ao
   abrir o site, ficam 3,2 s e recolhem todos; depois, só no mouse e no foco (Wilker, 25/12).
   Logo e menu alinhados pelo topo. Sobre creme e bege, o lettering chocolate (regra do manual);
   nos outros fundos, o selo. Com o rodapé na tela, a logo do alto sai: a do rodapé já está ali. */
const CLAROS = ['rgb(254, 240, 221)', 'rgb(248, 228, 193)', 'rgb(255, 255, 255)']
function fundoSobALogo(logo) {
  const r = logo?.getBoundingClientRect()
  if (!r?.width) return false
  for (const el of document.elementsFromPoint(r.x + r.width / 2, r.y + r.height / 2)) {
    if (el.closest('.scw-header')) continue
    if (/^(IMG|VIDEO|IFRAME|CANVAS)$/.test(el.tagName)) return false
    const c = getComputedStyle(el).backgroundColor
    if (c !== 'rgba(0, 0, 0, 0)' && c !== 'transparent') return CLAROS.includes(c)
  }
  return false
}
export function Cabecalho({ route, path, navigate, onOpenAccess, accessOpen }) {
  const [v, setV] = React.useState({ rolado: false, marca: null, menor: false, claro: false, rodape: false, fica: null })
  const logo = React.useRef(null), aqui = useAqui(route)
  React.useEffect(() => { const t = setTimeout(() => document.documentElement.classList.remove('scw-menu-apresenta'), 3200); return () => clearTimeout(t) }, [])
  /* As cores do menu seguem a rolagem, no máximo dez vezes por segundo, e conferem de novo quando tudo assenta. */
  React.useLayoutEffect(() => {
    let vez = 0, fim = 0, ultima = 0
    const pintar = () => { vez = 0; ultima = performance.now(); pintarMenu(logo.current.closest('.scw-header')) }
    const pedir = () => { if (!vez) vez = setTimeout(pintar, Math.max(0, 100 - (performance.now() - ultima))); clearTimeout(fim); fim = setTimeout(pintar, 480) }
    const trocou = (e) => { if (e.propertyName === 'background-color' && e.target.closest?.('main')) pedir() } // o fundo terminou de mudar de cor
    pintar()
    addEventListener('scroll', pedir, { passive: true }); addEventListener('resize', pedir); addEventListener('load', pedir, true); addEventListener('transitionend', trocou, true); addEventListener('scw-fundo', pedir) // scw-fundo: um desenho mudou de cor debaixo do menu
    const troca = new MutationObserver(pedir); troca.observe(document.querySelector('main') || document.body, { childList: true })
    const aberto = new MutationObserver(pedir); aberto.observe(document.documentElement, { attributeFilter: ['class'] })
    const main = document.querySelector('main'); if (main) aberto.observe(main, { subtree: true, attributeFilter: ['aria-selected', 'data-aba', 'hidden'] }) // trocar de aba muda o fundo sem rolar a página
    return () => { clearTimeout(vez); clearTimeout(fim); removeEventListener('scroll', pedir); removeEventListener('resize', pedir); removeEventListener('load', pedir, true); removeEventListener('transitionend', trocou, true); removeEventListener('scw-fundo', pedir); troca.disconnect(); aberto.disconnect() }
  }, [route, path])
  React.useEffect(() => {
    let pedido = 0
    const medir = () => {
      pedido = 0
      const meio = innerHeight / 2
      const dona = [...document.querySelectorAll('main [data-marca]')].find((el) => { const r = el.getBoundingClientRect(); return r.top <= meio && r.bottom > meio })
      const fica = [...document.querySelectorAll('main [data-logo]')].find((el) => { const r = el.getBoundingClientRect(); return r.top <= 128 && r.bottom > (el.dataset.logo === 'menor' ? innerHeight * 0.8 : 128) }) // no celular a logo acompanha só estas seções; na última, sai junto com a tela
      const pe = document.querySelector('.scw-footer')?.getBoundingClientRect().top ?? Infinity
      const novo = { rolado: scrollY > 40, marca: dona?.dataset.marca || null, menor: !!dona?.hasAttribute('data-marca-menor'), claro: fundoSobALogo(logo.current), rodape: scrollY > 40 && pe < innerHeight * 0.7, fica: fica?.dataset.logo || null }
      setV((a) => (Object.keys(novo).every((k) => a[k] === novo[k]) ? a : novo))
    }
    const pedir = () => { if (!pedido) pedido = requestAnimationFrame(medir) }
    medir()
    addEventListener('scroll', pedir, { passive: true }); addEventListener('resize', pedir)
    const olho = new ResizeObserver(pedir); olho.observe(document.body)
    const troca = new MutationObserver(pedir); troca.observe(document.querySelector('main') || document.body, { childList: true }) // a página chega depois da casca
    return () => { removeEventListener('scroll', pedir); removeEventListener('resize', pedir); olho.disconnect(); troca.disconnect(); cancelAnimationFrame(pedido) }
  }, [route, path])
  const go = (href) => aoIr(navigate, href)
  const marca = accessOpen ? null : v.marca // a tela do painel, creme, passa por trás do menu
  return (
    <header className={['scw-header pp-cab', v.rolado && 'is-rolado', marca && 'tem-marca-edicao', marca && v.menor && 'marca-menor', (accessOpen || v.claro) && 'is-claro', v.rodape && !accessOpen && 'is-rodape', v.fica && `logo-${v.fica}`].filter(Boolean).join(' ')}>
      <div className="scw-header__linha">
        <a href={INICIO_INSTITUCIONAL} className="scw-marca" onClick={go(INICIO_INSTITUCIONAL)} ref={logo} tabIndex={v.rodape ? -1 : undefined}>
          <img src={MARCA_SCW} alt="Sweet & Coffee Week, início" /><img src={LETTERING_SCW} alt="" />
        </a>
        {marca && (
          <a href={INICIO_INSTITUCIONAL} className="scw-marca-edicao" onClick={go(INICIO_INSTITUCIONAL)} aria-label="Sweet &amp; Coffee Week, início"><img key={marca} src={marca} alt="" /></a>
        )}
        <NavPrincipal route={aqui} aoNavegar={go} />
        <AcessoTopo onOpenAccess={onOpenAccess} accessOpen={accessOpen} />
      </div>
    </header>
  )
}

/* ------------------------------------------------------- abas do celular ---
   Nome embaixo de cada ícone, sempre. A barra segue a cor da página; no Contato vira creme com o traço
   magenta, porque letra de 13 px sobre magenta não chega ao contraste mínimo (3,8:1). */
const ABAS = [
  { id: 'home', nome: 'Festival', href: INICIO_INSTITUCIONAL, ic: 'casa' }, { id: 'edicoes', nome: 'Edições', href: '/edicoes', ic: 'laco' },
  { id: 'historico-awards', nome: 'Awards', href: '/sweet-awards', ic: 'medalha' }, { id: 'participar', nome: 'Participar', href: '/participar', ic: 'loja' },
  { id: 'mais', nome: 'Mais', ic: 'mais' },
]
const DETALHE = { home: MAGENTA, edicoes: CREME, 'historico-awards': AMARELO, participar: CREME, curiosidades: MAGENTA, contato: MAGENTA, guia: MAGENTA }
export function Abas({ route, navigate, onOpenMenu, menuOpen }) {
  const achada = ABAS.findIndex((a) => a.id === route), aqui = useAqui(route)
  const n = menuOpen ? 4 : !aqui ? -1 : achada < 0 ? 4 : achada // Curiosidades, Contato, Guia e documentos moram em "Mais"
  return (
    <nav className="scw-abas scw-casca-base pp-abas" aria-label="Navegação rápida" data-rota={route}>
      <div className="scw-abas__grade">
        {n >= 0 && <span className="scw-abas__indicador" aria-hidden="true" style={{ '--scw-aba-i': n }} />}
        {ABAS.map((a, i) => {
          const dentro = (<>
            <span className="scw-aba__icone"><IconeDuplo nome={a.ic} cor="currentColor" cor2={DETALHE[route] || MAGENTA} tamanho={26} /></span>
            <span className="scw-aba__rotulo">{a.nome}</span>
          </>)
          const classe = `scw-aba${i === n ? ' is-ativa' : ''}`
          return a.href
            ? <a key={a.id} href={a.href} className={classe} aria-current={i === n && !menuOpen ? 'page' : undefined} onTouchStart={() => precarregar(a.id)} onFocus={() => precarregar(a.id)} onClick={aoIr(navigate, a.href)}>{dentro}</a>
            : <button key={a.id} type="button" className={classe} onClick={onOpenMenu} aria-haspopup="dialog" aria-expanded={!!menuOpen}>{dentro}</button>
        })}
      </div>
    </nav>
  )
}

/* --------------------------------------------------------- menu "Mais" ---
   Oito portas em duas colunas, tudo à vista. A folha segue a cor da página (no Contato, creme com o
   detalhe magenta, igual à barra); a porta da página aberta troca de cor inteira. */
const SAIDA = 260
const DET_PORTA = { home: MAGENTA, edicoes: '#FF4810', curiosidades: AMARELO, 'historico-awards': AMARELO, participar: '#01AFCC', contato: MAGENTA, guia: MAGENTA, painel: AMARELO }
export function Menu({ open, route, navigate, onClose, onOpenAccess }) {
  const folha = React.useRef(null), atual = useAqui(route)
  const puxador = useArrastarFechar(onClose)
  const [montada, setMontada] = React.useState(open)
  const [fechando, setFechando] = React.useState(false)
  const fechar = React.useRef(onClose); fechar.current = onClose
  React.useEffect(() => {
    if (open) { setMontada(true); setFechando(false); return undefined }
    if (!montada) return undefined
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { setMontada(false); return undefined }
    setFechando(true)
    const t = setTimeout(() => { setMontada(false); setFechando(false) }, SAIDA)
    return () => clearTimeout(t)
  }, [open]) // eslint-disable-line react-hooks/exhaustive-deps
  React.useEffect(() => {
    if (!open || !montada) return undefined
    const gatilho = document.activeElement, caixa = folha.current
    caixa.querySelector('.pp-folha__fechar').focus({ preventScroll: true })
    const tecla = (e) => {
      if (e.key === 'Escape') { fechar.current(); return }
      if (e.key !== 'Tab') return
      const itens = [...caixa.querySelectorAll('a[href], button')]
      const [um, ultimo] = [itens[0], itens.at(-1)]
      if (e.shiftKey && document.activeElement === um) { e.preventDefault(); ultimo.focus() } else if (!e.shiftKey && document.activeElement === ultimo) { e.preventDefault(); um.focus() }
    }
    document.addEventListener('keydown', tecla)
    const antes = document.body.style.overflow; document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', tecla); document.body.style.overflow = antes
      const ativo = document.activeElement
      if (!ativo || ativo === document.body || caixa.contains(ativo)) gatilho?.focus?.()
    }
  }, [open, montada])
  if (!montada) return null
  const [cor, tinta] = route === 'contato' ? [CREME, CHOCO] : corFolha(route)
  const escura = tinta === CREME
  const sai = fechando ? ' is-fechando' : ''
  return (<>
    <div className={'scw-folha-veu' + sai} aria-hidden="true" onClick={onClose} />
    <div className={'scw-folha pp-folha' + sai} role="dialog" aria-modal="true" aria-label="Menu" aria-hidden={fechando || undefined} ref={folha} data-tom={escura ? 'escura' : route === 'contato' ? 'creme' : 'viva'} style={{ '--folha-cor': cor, '--folha-tinta': tinta }}>
      <span className="scw-folha__puxador" aria-hidden="true" ref={puxador} />
      <div className="pp-folha__topo">
        <img src={escura ? LETTERING_CREME : LETTERING_SCW} alt="Sweet & Coffee Week" width="56" height="56" />
        <button type="button" className="pp-folha__fechar" onClick={onClose} aria-label="Fechar menu"><IconeSite nome="fechar" tamanho={22} /></button>
      </div>
      <nav aria-label="Páginas do site">
        <ul className="pp-folha__portas">
          {NAV_LINKS.map((l) => {
            const aqui = atual === l.id
            return (
              <li key={l.id}><a href={l.href} aria-current={aqui ? 'page' : undefined} onTouchStart={() => precarregar(l.id)} onClick={aoIr(navigate, l.href, onClose)}>
                <IconeSCW nome={l.ic} cor="currentColor" cor2={aqui && escura ? MAGENTA : DET_PORTA[l.id]} tamanho={30} /><span>{l.label}</span>
              </a></li>
            )
          })}
          <li><button type="button" aria-haspopup="dialog" onClick={() => { onClose(); onOpenAccess?.() }}><IconeSCW nome="usuario" cor="currentColor" cor2={DET_PORTA.painel} tamanho={30} /><span>Painel SCW</span></button></li>
        </ul>
      </nav>
      <ul className="pp-folha__servico">
        {SERVICO.map(([href, , , curto]) => <li key={href}><a href={href} onClick={aoIr(navigate, href, onClose)}>{curto}</a></li>)}
        <li><a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">Instagram<span className="scw-sr"> {INSTAGRAM_HANDLE}, abre em nova aba</span></a></li>
      </ul>
      <ul className="pp-folha__docs">
        {LINKS_LEGAIS.map(([href, nome]) => <li key={href}><a href={href} aria-label={nome} onClick={aoIr(navigate, href, onClose)}>{nome.replace('Política de ', '')}</a></li>)}
        <li><button type="button" aria-haspopup="dialog" onClick={() => { onClose(); abrirPreferencias() }}>Preferências</button></li>
      </ul>
    </div>
  </>)
}

/* --------------------------------------------------------------- rodapé ---
   Metade da tela: a frase da casa, as portas em linha na cor de cada página, a linha de serviço e a assinatura.
   No celular as portas são as páginas que a barra de abas não mostra: as outras já estão logo abaixo. */
const PORTA = {
  home: [CREME, CHOCO, MAGENTA], edicoes: ['#FF4810', CHOCO, CREME], curiosidades: [AMARELO, CHOCO, MAGENTA], 'historico-awards': ['#4D257E', CREME, AMARELO],
  participar: ['#01AFCC', CHOCO, CREME], contato: [MAGENTA, CREME, CHOCO], guia: ['#6A2C15', CREME, MAGENTA],
}
const NA_BARRA = ABAS.map((a) => a.id)
/* Um marco de Natal por página, feito de doce, em cima do chocolate do rodapé (Wilker, 25/12: "cada rodapé em página diferente
   poderia ter um elemento da cidade diferente, para não ficar muita coisa junta"). Vem à parte: só quem chega perto do fim baixa. */
const MARCO = {
  home: ['careca', 'O Morro do Careca, em Ponta Negra, com a faixa de areia de creme'],
  edicoes: ['forte', 'O Forte dos Reis Magos em forma de torta, com a passarela de waffle'],
  curiosidades: ['farol', 'O Farol de Mãe Luíza em forma de bolo de andares, aceso'],
  'historico-awards': ['arena', 'A Arena das Dunas em forma de doce na forminha'],
  participar: ['ponte', 'A Ponte Newton Navarro de canudinhos e fios de açúcar, com um buggy passando'],
  contato: ['jangada', 'Uma jangada de Ponta Negra com vela de biscoito, diante do sol'],
  guia: ['dunas', 'As dunas de Genipabu feitas de creme, com um buggy passando'],
}
const Cena = React.lazy(() => import('../blocos/CenaDesenhada'))
export function Rodape({ navigate, route }) {
  const aqui = useAqui(route), [marco, cidade] = MARCO[aqui] || MARCO.home
  const subir = () => { const um = document.querySelector('main [data-tela]'); um ? irParaTela(um) : scrollTo({ top: 0, behavior: 'smooth' }) }
  return (
    <footer className="scw-footer pp-rodape" data-tela="coluna">
      <div className="pp-rodape__alto">
        <p className="pp-rodape__frase"><span>Quando tem <span className="pp-junto">Sweet &amp; Coffee Week,</span></span> <em>Natal vira a cidade mais doce do{'\u00a0'}Brasil.</em></p>
        <a href={INICIO_INSTITUCIONAL} className="pp-rodape__marca" onClick={aoIr(navigate, INICIO_INSTITUCIONAL)}><img src={LETTERING_CREME} alt="Sweet & Coffee Week, início" width="222" height="221" /></a>
      </div>
      <div className="pp-rodape__cidade"><React.Suspense fallback={null}><Cena nome="orla" titulo={cidade} params={{ marco }} /></React.Suspense></div>
      <nav aria-label="Páginas do site">
        <ul className="pp-rodape__portas">
          {NAV_LINKS.map((l) => {
            const [porta, tinta, det] = PORTA[l.id]
            return (
              <li key={l.id} data-na-barra={NA_BARRA.includes(l.id) ? '' : undefined}>
                <a href={l.href} aria-current={aqui === l.id ? 'page' : undefined} style={{ '--porta': porta, '--tinta': tinta }} data-porta={l.id} onClick={aoIr(navigate, l.href)}>
                  <IconeSCW nome={l.ic} cor={tinta} cor2={det} tamanho={28} /><span>{l.label}</span>
                </a>
              </li>
            )
          })}
        </ul>
      </nav>
      <div className="pp-rodape__pe">
        <ul className="pp-rodape__servico" aria-label="Atalhos">
          {SERVICO.map(([href, nome, ic, curto]) => <li key={href}><a href={href} onClick={aoIr(navigate, href)}><IconeSCW nome={ic} cor="currentColor" cor2={AMARELO} tamanho={24} /><span className="pp-longo">{nome}</span><span className="pp-curto">{curto}</span></a></li>)}
          <li><a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer"><IconeSCW nome="instagram" cor="currentColor" cor2={AMARELO} tamanho={24} />Instagram<span className="scw-sr"> {INSTAGRAM_HANDLE}, abre em nova aba</span></a></li>
        </ul>
        <p className="pp-rodape__f2"><span className="pp-longo">Desde 2016, em Natal. </span>Realização: <a href={REALIZADORA.link.href} target="_blank" rel="noopener noreferrer">F2 Experience<span className="scw-sr">, abre em nova aba</span></a></p>
        <ul className="pp-rodape__docs" aria-label="Privacidade e termos">
          {LINKS_LEGAIS.map(([href, nome]) => <li key={href}><a href={href} aria-label={nome} onClick={aoIr(navigate, href)}>{nome.replace('Política de ', '')}</a></li>)}
          <li><button type="button" aria-haspopup="dialog" onClick={abrirPreferencias}>Preferências de cookies</button></li>
        </ul>
        <button type="button" className="pp-rodape__subir" onClick={subir}><IconeSite nome="seta-cima" tamanho={20} />Voltar ao topo</button>
      </div>
    </footer>
  )
}
