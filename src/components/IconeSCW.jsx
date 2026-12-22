import React from 'react'
import BASE from './icones-scw/gerado/base'
import './icones-scw/gerado/base.css'
import './icones-scw/icones.css'

/* Ícones do festival (Wilker, 22/12): duas cores, um desenho e um gesto por ícone.
   Fonte: icones/scw/ → `npm run icones:scw`. `cor` = a parte forte do objeto
   (chocolate no claro, creme no escuro); `cor2` = o corpo, na cor viva.
   `contorno` = em repouso: a cor viva dá lugar a um tom do próprio ícone
   (--ic-repouso, definida pela superfície em icones-scw/icones.css). */
const DESENHOS = { ...BASE }
/** O Guia da Doçura soma o conjunto dele quando a página abre. */
export function somarIcones(mais) { Object.assign(DESENHOS, mais) }

const DISCO = '<circle class="c" cx="24" cy="24" r="20.6"/>'
const CREMES = ['#fef0dd', '#ffffff', '#f8e4c1']
/* Uma cor só: o corpo vira um tom dela, senão as peças se fundem. */
function tom(cor) {
  if (!cor || cor === 'currentColor') return 'var(--ic-repouso, color-mix(in srgb, currentColor 45%, var(--scw-creme)))'
  return `color-mix(in srgb, ${cor} 48%, ${CREMES.includes(cor.toLowerCase()) ? '#3D1308' : '#FEF0DD'})`
}

const mouse = typeof window !== 'undefined' && window.matchMedia('(hover: hover)').matches
const ALVO = 'a, button, [role="tab"], .ic-anima, .scw-mosaico__ct, .scw-tit, li, article'
const fim = new WeakMap()
/** Toca o gesto uma vez; durante o gesto, novo pedido não recomeça. */
export function tocarIcone(el) {
  if (!el || el.classList.contains('vai')) return
  el.classList.add('vai')
  fim.set(el, setTimeout(() => el.classList.remove('vai'), 1700))
}
const tocarEm = (alvo) => {
  const ics = alvo.querySelectorAll('.ic[data-ic]')
  if (ics.length <= 4) ics.forEach(tocarIcone)
}
let olho = null
if (typeof document !== 'undefined' && !window.__scwIcones) {
  window.__scwIcones = true
  document.addEventListener(mouse ? 'pointerover' : 'pointerdown', (e) => {
    const alvo = e.target.closest?.(ALVO)
    if (alvo && !(e.relatedTarget && alvo.contains(e.relatedTarget))) tocarEm(alvo)
  }, { passive: true })
  document.addEventListener('focusin', (e) => { if (e.target.matches?.(':focus-visible')) tocarEm(e.target) })
}
/* Ao rolar: no toque, o ícone que chega ao meio da tela; no mouse, o do título, uma vez. */
const observar = (el) => {
  olho ||= new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return
    tocarIcone(e.target)
    if (mouse) olho.unobserve(e.target)
  }), { rootMargin: mouse ? '-15% 0px -25% 0px' : '-40% 0px -40% 0px' })
  olho.observe(el)
  return () => olho.unobserve(el)
}

export default function IconeSCW({ nome, cor = 'currentColor', cor2, tamanho = 24, contorno = false, titulo, className = '' }) {
  const ref = React.useRef(null)
  const id = React.useId().replace(/\W/g, '')
  const svg = DESENHOS[nome]
  if (!svg && import.meta.env.DEV) console.error('[icone] sem desenho: ' + nome)
  React.useEffect(() => {
    const el = ref.current
    if (!el || (mouse && !el.closest('.scw-tit'))) return undefined
    return observar(el)
  }, [])
  /* Controle numa cor só (seta, pausa, mais): sai o disco, fica o sinal, grande. O botão já é o disco. */
  const so = !cor2 && svg?.includes(DISCO)
  const viva = cor2 && cor2 !== cor ? cor2 : tom(cor)
  return (
    <i
      ref={ref}
      className={`ic ${className}`.trim()}
      data-ic={nome}
      data-repouso={contorno ? '' : undefined}
      style={{ width: tamanho, height: tamanho, '--e': cor, '--viva': viva, '--tom': tom(cor) }}
      {...(titulo ? { role: 'img', 'aria-label': titulo } : { 'aria-hidden': true })}
    >
      <svg className={`scw-ico i-${nome}`} viewBox={so ? '7 7 34 34' : '0 0 48 48'} focusable="false" dangerouslySetInnerHTML={{ __html: (so ? svg.replace(DISCO, '') : svg || '').replace(/ID/g, id) }} />
    </i>
  )
}

/* O desenho sem gesto e sem observador, no tamanho da caixa: para repetir muitos lado a lado. */
export function IconeParado({ nome, cor, cor2 }) {
  return (
    <i className="ic" aria-hidden="true" style={{ width: '100%', height: '100%', '--e': cor, '--c': cor2, '--tom': tom(cor) }}>
      <svg className="scw-ico" viewBox="0 0 48 48" focusable="false" dangerouslySetInnerHTML={{ __html: DESENHOS[nome] }} />
    </i>
  )
}

/* Item que tem estado: em repouso fica em dois tons; aberto, no mouse ou no foco ganha
   a cor (icones-scw/icones.css). No botão a cor fica sempre. */
export function IconeDuplo(props) {
  return <span className="ic-duplo" aria-hidden="true"><IconeSCW {...props} contorno /></span>
}
