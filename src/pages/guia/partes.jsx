/* Peças do Guia usadas por mais de uma tela: folha, cartão da casa, faixa que desliza,
   selos, situação (aberto/fechado) e o coração do "Quero ir". */
import React from 'react'
import IconeSCW from '../../components/IconeSCW'
import { APP, SELOS, FICHA } from '../../data/conteudo/guia'
import { link, situacao, km } from './nucleo'

export const CHOCO = '#3D1308'
export const DET = '#F10767'
/** Toque num ícone toca o gesto dele (o mesmo do mouse; manual §08). Vai no pai `.ic-anima`. */
export function tocarGesto(e) {
  const el = e.currentTarget
  el.classList.remove('is-toca'); void el.offsetWidth; el.classList.add('is-toca')
  window.clearTimeout(el._gdToca); el._gdToca = window.setTimeout(() => el.classList.remove('is-toca'), 1300)
}

/** Abre a casa levando a foto do cartão até o topo da casa (transição de app). */
function abrirCasa(e, href) {
  e.preventDefault()
  const img = e.currentTarget.querySelector('img')
  if (img && document.startViewTransition) img.style.viewTransitionName = 'gd-foto'
  window.history.pushState(null, '', href)
  window.dispatchEvent(new PopStateEvent('popstate'))
}

const SELO = Object.fromEntries(SELOS.tematicos.map((s) => [s.id, s]))

export function SelosDaCasa({ selos, pequeno = false }) {
  if (!selos?.length) return null
  return (
    <ul className={`gd-selos-casa${pequeno ? ' gd-selos-casa--p' : ''}`}>
      {selos.map((id) => (
        <li key={id}><IconeSCW nome={SELO[id].desenho} cor={CHOCO} cor2={DET} tamanho={pequeno ? 16 : 20} />{SELO[id].nome}</li>
      ))}
    </ul>
  )
}

export function Situacao({ casa }) {
  const s = situacao(casa)
  if (!s) return null
  return <span className={`gd-sit${s.aberto ? ' is-aberto' : ''}`}>{s.texto}</span>
}

export function Coracao({ salva, alternar, nome, claro = false }) {
  const [tocou, setTocou] = React.useState(false)
  return (
    <button
      type="button"
      className={`gd-coracao ic-anima${salva ? ' is-salva' : ''}${tocou ? ' is-agora' : ''}${claro ? ' gd-coracao--claro' : ''}`}
      aria-pressed={salva}
      aria-label={`${salva ? FICHA.salva : FICHA.salvar}: ${nome}`}
      onClick={(e) => { e.preventDefault(); e.stopPropagation(); setTocou(true); alternar() }}
    >
      <IconeSCW key={salva ? 'cheio' : 'contorno'} nome="pin-coracao" cor={CHOCO} cor2={salva ? DET : CHOCO} contorno={!salva} tamanho={24} />
    </button>
  )
}

/** Cartão da casa. `linha`: foto à esquerda (listas); padrão: foto em cima (faixas). */
export function CartaoCasa({ casa, linha = false, salva, alternar, dist, extra }) {
  const href = link('casa', { id: casa.id })
  return (
    <article className={`gd-cartao${linha ? ' gd-cartao--linha' : ''}`}>
      <a href={href} className="gd-cartao__link" onClick={(e) => abrirCasa(e, href)}>
        <span className="gd-cartao__foto"><img src={casa.foto.mini} alt="" loading="lazy" decoding="async" /></span>
        <span className="gd-cartao__txt">
          <span className="gd-cartao__nome">{casa.nome}</span>
          <span className="gd-cartao__meta">{casa.tipo} · {casa.bairro}{dist != null ? ` · ${km(dist)}` : ''}</span>
          <Situacao casa={casa} />
          {extra || (linha && <span className="gd-cartao__pedir">{casa.pedir[0]}</span>)}
        </span>
      </a>
      {alternar && <Coracao salva={salva} alternar={() => alternar(casa.id)} nome={casa.nome} />}
    </article>
  )
}

/** Faixa que desliza com o próximo item aparecendo (manual: celular). */
export function Faixa({ titulo, desenho, verTudo, children, id }) {
  return (
    <section className="gd-faixa" aria-labelledby={id}>
      <div className="gd-faixa__topo">
        <h2 id={id} className="gd-h2">{desenho && <IconeSCW nome={desenho} cor={CHOCO} cor2={DET} tamanho={26} />}{titulo}</h2>
        {verTudo && <a className="gd-vertudo" href={verTudo} onClick={(e) => { e.preventDefault(); window.history.pushState(null, '', verTudo); window.dispatchEvent(new PopStateEvent('popstate')) }}>{APP.verTudo}</a>}
      </div>
      <div className="gd-faixa__trilho">{children}</div>
    </section>
  )
}

/** Folha (manual §13): sobe de baixo no celular; fecha no botão, tocando fora, Esc ou arrastando. */
export function Folha({ titulo, fechar, children, rodape }) {
  const painel = React.useRef(null)
  const volta = React.useRef(null)
  const [arrasto, setArrasto] = React.useState(0)
  const inicio = React.useRef(null)
  React.useEffect(() => {
    volta.current = document.activeElement
    const t = setTimeout(() => painel.current?.querySelector('.gd-folha__fechar')?.focus(), 30)
    const tecla = (e) => {
      if (e.key === 'Escape') fechar()
      if (e.key === 'Tab') {
        const f = [...painel.current.querySelectorAll('a[href], button:not([disabled]), input')]
        if (!f.length) return
        if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus() }
        else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus() }
      }
    }
    document.addEventListener('keydown', tecla)
    const rolagem = document.documentElement.style.overflow
    document.documentElement.style.overflow = 'hidden'
    return () => { clearTimeout(t); document.removeEventListener('keydown', tecla); document.documentElement.style.overflow = rolagem; volta.current?.focus?.() }
  }, [fechar])
  const pegar = (e) => { inicio.current = e.clientY; e.currentTarget.setPointerCapture?.(e.pointerId) }
  const mover = (e) => { if (inicio.current != null) setArrasto(Math.max(0, e.clientY - inicio.current)) }
  const soltar = () => { if (arrasto > 110) fechar(); setArrasto(0); inicio.current = null }
  return (
    <div className="gd-folha" role="presentation" onClick={(e) => { if (e.target === e.currentTarget) fechar() }}>
      <div ref={painel} className="gd-folha__painel" role="dialog" aria-modal="true" aria-label={titulo}
        style={arrasto ? { transform: `translateY(${arrasto}px)`, transition: 'none' } : undefined}>
        <div className="gd-folha__alca" onPointerDown={pegar} onPointerMove={mover} onPointerUp={soltar} onPointerCancel={soltar} aria-hidden="true"><span /></div>
        <div className="gd-folha__topo">
          <h2 className="gd-folha__titulo">{titulo}</h2>
          <button type="button" className="gd-folha__fechar" onClick={fechar} aria-label={FICHA.fechar}><IconeSCW nome="fechar" cor={CHOCO} tamanho={22} /></button>
        </div>
        <div className="gd-folha__corpo">{children}</div>
        {rodape && <div className="gd-folha__rodape">{rodape}</div>}
      </div>
    </div>
  )
}

/** Navegar dentro do Guia sem recarregar (o roteador do site ouve o popstate). */
export function aoClicarLink(href) {
  return (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return
    e.preventDefault()
    window.history.pushState(null, '', href)
    window.dispatchEvent(new PopStateEvent('popstate'))
  }
}
