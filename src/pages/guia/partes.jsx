/* Peças do Guia usadas por mais de uma tela: link interno, botão, coração, cartão da casa, caminho do roteiro e folha. */
import React from 'react'
import { useAvaliacoes } from './notas'
import { Nota } from './Rosquinhas'
import IconeSCW from '../../components/IconeSCW'
import { Botao } from '../../components/Botao'
import { APP } from '../../data/conteudo/guiaApp'
import { link, irAte, km, distancia, semMovimento } from './nucleo'

export const CHOCO = '#3D1308'
export const DET = '#F10767'

/** Tinta do ícone sobre a cor de um tipo de casa: [corpo, detalhe]. */
const CLARAS = new Set(['amarelo', 'ciano', 'laranja'])
export const tintaSobre = (cor) => (CLARAS.has(cor) ? [CHOCO, '#FEF0DD'] : ['#FEF0DD', '#FDBB1A'])

/** Toque num ícone toca o gesto dele (o mesmo do mouse; manual §08). Vai no pai `.ic-anima`. */
export function tocarGesto(e) {
  const el = e.currentTarget
  el.classList.remove('is-toca'); void el.offsetWidth; el.classList.add('is-toca')
  window.clearTimeout(el._gdToca); el._gdToca = window.setTimeout(() => el.classList.remove('is-toca'), 1300)
}

/** Navega dentro do Guia sem recarregar. `levarFoto` leva a foto do cartão até o topo da casa. */
function aoIrPara(href, { levarFoto, aoIr } = {}) {
  return (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return
    e.preventDefault()
    const img = levarFoto && !semMovimento() && e.currentTarget.querySelector('img')
    if (img) img.style.viewTransitionName = 'gd-foto'
    aoIr?.()
    irAte(href)
  }
}

export function Ir({ tela, id, params, levarFoto, aoIr, children, ...resto }) {
  const href = link(tela, { id, ...params })
  return <a href={href} onClick={aoIrPara(href, { levarFoto, aoIr })} {...resto}>{children}</a>
}

/** O botão do site. `tipo`: cheio (chocolate, a ação da tela), fio (contorno) ou o amarelo do site. */
export function Acao({ tela, id, params, tipo = 'cheio', className = '', ...resto }) {
  const href = tela && link(tela, { id, ...params })
  return <Botao className={`gd-bt gd-bt--${tipo} ${className}`.trim()} {...(href ? { href, onClick: aoIrPara(href) } : {})} {...resto} />
}
/** O mesmo desenho num <button>, para o que acontece na própria tela. */
export function AcaoBt({ desenho, tipo = 'cheio', className = '', children, ...resto }) {
  return (
    <button type="button" className={`scw-bt gd-bt gd-bt--${tipo} ic-anima ${className}`.trim()} {...resto}>
      {desenho && <IconeSCW nome={desenho} cor="currentColor" cor2="var(--bt-ic2)" tamanho={26} />}
      <span className="scw-bt__texto">{children}</span>
    </button>
  )
}

export function Coracao({ casa, salva, alternar }) {
  const [tocou, setTocou] = React.useState(false)
  return (
    <button type="button" className={`gd-coracao${salva ? ' is-salva' : ''}${tocou ? ' is-agora' : ''}`} aria-pressed={salva} aria-label={`${APP.guardar}: ${casa.nome}`}
      onClick={() => { setTocou(true); alternar(casa.id) }}>
      <IconeSCW nome="coracao" cor={CHOCO} cor2={salva ? '#FEF0DD' : DET} tamanho={28} />
    </button>
  )
}

/** Cartão da casa. Padrão: foto grande e o texto embaixo. `linha`: miniatura à esquerda. */
export function CartaoCasa({ casa, linha = false, titulo: H = 'h3', salva, alternar, dist, extra, sizes = '(min-width: 901px) 32vw, 92vw' }) {
  const [foto] = casa.fotos
  const { nota, pessoas } = useAvaliacoes().de(casa)
  return (
    <article className={`gd-casa-c${linha ? ' gd-casa-c--linha' : ''}`}>
      <Ir tela="casa" id={casa.id} levarFoto>
        <figure><img src={foto.mini} srcSet={linha ? undefined : `${foto.mini} 600w, ${foto.src} 1200w`} sizes={linha ? undefined : sizes} alt={linha ? '' : foto.alt} loading="lazy" decoding="async" /></figure>
        <div>
          <H>{casa.nome}</H>
          <p className="gd-meta">{casa.tipo} · {casa.bairro}{dist != null ? ` · ${km(dist)}` : ''}</p>
          {extra || <p className="gd-peca">{APP.peca} <b>{casa.pedir[0][0]}</b></p>}
          <Nota nota={nota} n={pessoas} />
        </div>
      </Ir>
      {alternar && <Coracao casa={casa} salva={salva} alternar={alternar} />}
    </article>
  )
}

/** Quanto se anda num roteiro, de parada em parada. */
export const percurso = (casas) => casas.slice(1).reduce((soma, c, i) => soma + distancia(casas[i], c), 0)
/** O caminho do roteiro: as paradas numeradas, o bairro de cada uma e quanto falta até a próxima. */
export function Caminho({ casas }) {
  return (
    <ol className="gd-caminho">{casas.map((c, i) => (
      <li key={c.id}><b>{i + 1}</b><span>{c.bairro}</span>{casas[i + 1] && <small>{km(distancia(c, casas[i + 1]))}</small>}</li>
    ))}</ol>
  )
}

/** Folha (manual §13): sobe de baixo no celular; fecha no botão, tocando fora, no Esc ou arrastando. */
export function Folha({ titulo, fechar, children, rodape }) {
  const painel = React.useRef(null)
  const inicio = React.useRef(null)
  const [arrasto, setArrasto] = React.useState(0)
  React.useEffect(() => {
    const volta = document.activeElement
    const raiz = document.documentElement
    const rolagem = raiz.style.overflow
    raiz.style.overflow = 'hidden'
    painel.current.querySelector('.gd-folha__fechar').focus({ preventScroll: true })
    const tecla = (e) => {
      if (e.key === 'Escape') fechar()
      if (e.key !== 'Tab') return
      const f = [...painel.current.querySelectorAll('a[href], button:not([disabled]), input, select')]
      const ponta = e.shiftKey ? f[0] : f.at(-1)
      if (document.activeElement === ponta || !painel.current.contains(document.activeElement)) { e.preventDefault(); (e.shiftKey ? f.at(-1) : f[0]).focus() }
    }
    document.addEventListener('keydown', tecla)
    return () => { document.removeEventListener('keydown', tecla); raiz.style.overflow = rolagem; if (volta?.isConnected) volta.focus({ preventScroll: true }) }
  }, [fechar])
  const pegar = (e) => { inicio.current = e.clientY; e.currentTarget.setPointerCapture(e.pointerId) }
  const mover = (e) => { if (inicio.current != null) setArrasto(Math.max(0, e.clientY - inicio.current)) }
  const soltar = () => { if (arrasto > 110) fechar(); setArrasto(0); inicio.current = null }
  return (
    <div className="gd-folha" role="presentation" onClick={(e) => { if (e.target === e.currentTarget) fechar() }}>
      <div ref={painel} className="gd-folha__painel" role="dialog" aria-modal="true" aria-label={titulo} style={arrasto ? { transform: `translateY(${arrasto}px)`, transition: 'none' } : undefined}>
        <div className="gd-folha__alca" onPointerDown={pegar} onPointerMove={mover} onPointerUp={soltar} onPointerCancel={soltar} aria-hidden="true" />
        <div className="gd-folha__topo">
          <h2>{titulo}</h2>
          <button type="button" className="gd-folha__fechar" onClick={fechar} aria-label={APP.fechar}><IconeSCW nome="fechar" cor={CHOCO} tamanho={24} /></button>
        </div>
        <div className="gd-folha__corpo">{children}</div>
        {rodape && <div className="gd-folha__rodape">{rodape}</div>}
      </div>
    </div>
  )
}
