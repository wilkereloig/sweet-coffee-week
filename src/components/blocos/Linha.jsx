import React from 'react'
import { TituloSecao } from '../TituloSecao'
import IconeSCW from '../IconeSCW'

/* ============================================================================
   Linha (bloco que nasceu na Quero participar, 14/12/2026; Ponto de partida até
   o Wilker aprovar). Uma sequência no tempo com muitos momentos: todos na mesma
   linha, de ponta redonda, cada um com o ícone do assunto no círculo, o nome e
   uma frase. A linha desliza para o lado, com o próximo momento aparecendo; no
   computador, duas setas passam de um em um. Nada passa sozinho.
   `momentos` = [{ desenho, titulo, texto }].
   ========================================================================= */
export function Linha({ id, ancora, className = '', titulo, desenho = 'megafone', det = '#F10767', apoio, momentos, anterior, proximo }) {
  const trilho = React.useRef(null)
  const [ponta, setPonta] = React.useState({ inicio: true, fim: false })
  const medir = React.useCallback(() => {
    const el = trilho.current
    if (!el) return
    setPonta({ inicio: el.scrollLeft < 8, fim: el.scrollLeft + el.clientWidth > el.scrollWidth - 8 })
  }, [])
  React.useEffect(() => {
    medir()
    addEventListener('resize', medir)
    return () => removeEventListener('resize', medir)
  }, [medir])
  const andar = (sentido) => () => {
    const el = trilho.current
    const passo = el.querySelector('li')?.getBoundingClientRect().width || 280
    const suave = !matchMedia('(prefers-reduced-motion: reduce)').matches
    el.scrollBy({ left: sentido * passo * 2, behavior: suave ? 'smooth' : 'auto' })
  }
  return (
    <section id={ancora} className={`scw-secao scw-linha ${className}`.trim()} aria-labelledby={id}>
      <div className="scw-linha__cabeca">
        <TituloSecao id={id} desenho={desenho} det={det}>{titulo}</TituloSecao>
        <div className="scw-linha__setas">
          <button type="button" onClick={andar(-1)} disabled={ponta.inicio} aria-label={anterior}><IconeSCW nome="seta-esquerda" cor="currentColor" tamanho={22} /></button>
          <button type="button" onClick={andar(1)} disabled={ponta.fim} aria-label={proximo}><IconeSCW nome="seta-direita" cor="currentColor" tamanho={22} /></button>
        </div>
      </div>
      {apoio && <p className="scw-linha__apoio">{apoio}</p>}
      <ol className="scw-linha__trilho" ref={trilho} onScroll={medir} tabIndex={0} aria-label={titulo}>
        {momentos.map((m) => (
          <li key={m.titulo}>
            <span className="scw-linha__marco" aria-hidden="true"><IconeSCW nome={m.desenho} cor="#3D1308" cor2="#FEF0DD" tamanho={28} /></span>
            <h3>{m.titulo}</h3>
            <p>{m.texto}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}

export default Linha
