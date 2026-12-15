import React from 'react'
import { TituloSecao } from '../TituloSecao'
import { FotoAcervo } from '../FotoAcervo'

/* ============================================================================
   B4 · Foto e texto (manual §15). O título vai sozinho em cima. Embaixo, a foto
   ocupa dois terços da largura e o texto curto fica no terço restante, alinhado
   ao pé da foto. `inverso` troca o lado (de uma seção para a outra, alterna).
   No celular a foto vem primeiro. `children` = o que vem embaixo, na largura toda.
   ========================================================================= */
export function FotoTexto({ id, ancora, className = '', titulo, desenho, det = '#F10767', foto, texto, inverso = false, children }) {
  return (
    <section id={ancora} className={`scw-secao scw-foto-texto ${className}`.trim()} aria-labelledby={id}>
      <TituloSecao id={id} desenho={desenho} det={det}>{titulo}</TituloSecao>
      <div className={`scw-foto-texto__grade${inverso ? ' scw-foto-texto__grade--inverso' : ''}`}>
        <div className="scw-foto-texto__foto"><FotoAcervo foto={foto} papel="cheia" /></div>
        <div className="scw-foto-texto__texto">{texto}</div>
      </div>
      {children}
    </section>
  )
}

export default FotoTexto
