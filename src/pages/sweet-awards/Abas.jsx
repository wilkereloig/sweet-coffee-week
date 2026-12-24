import React from 'react'
import IconeSCW from '../../components/IconeSCW'

/* Abas do Sweet Awards (júri e categoria): setas, Home e End trocam a opção.
   `opcoes` = [{ id, rotulo, icone? }]; a aba `id-aba` controla o painel `painel(id)`. */
const PASSO = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }

export function Abas({ rotulo, className, opcoes, vista, escolher, painel }) {
  const lista = React.useRef(null)
  const teclar = (e) => {
    const n = opcoes.findIndex((o) => o.id === vista)
    const para = PASSO[e.key] ? (n + PASSO[e.key] + opcoes.length) % opcoes.length : e.key === 'Home' ? 0 : e.key === 'End' ? opcoes.length - 1 : null
    if (para == null) return
    e.preventDefault()
    escolher(opcoes[para].id)
    lista.current.children[para].focus({ preventScroll: true })
  }
  return (
    <div ref={lista} role="tablist" aria-label={rotulo} className={className} data-quantas={opcoes.length} onKeyDown={teclar}>
      {opcoes.map((o) => (
        <button key={o.id} type="button" role="tab" id={`${o.id}-aba`} aria-controls={painel(o.id)} aria-selected={o.id === vista} tabIndex={o.id === vista ? 0 : -1} onClick={() => escolher(o.id)}>
          {o.icone && <IconeSCW nome={o.icone} cor="currentColor" cor2="var(--aw-det)" tamanho={24} />}
          {o.rotulo}
        </button>
      ))}
    </div>
  )
}

export default Abas
