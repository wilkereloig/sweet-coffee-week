import React from 'react'
import { TituloSecao } from '../TituloSecao'
import { ControleFaixa } from '../ControleFaixa'
import { FotoAcervo } from '../FotoAcervo'

/* ============================================================================
   Abertas (Wilker, 18/12: o percurso de nove tópicos era longo e só texto).
   Poucos momentos, todos na mesma tela, cada um com foto real. O momento
   apontado, focado ou tocado se abre e mostra o texto; os outros recuam. Nada
   troca sozinho. No celular, galeria de um momento por vez, com tudo já aberto.
   `momentos` = [{ titulo, texto, foto }]. `tela={null}` = dentro de uma TelaDupla.
   ========================================================================= */
export function Abertas({ id, ancora, className = '', titulo, desenho = 'megafone', det = '#F10767', apoio, momentos, tela = 'coluna' }) {
  const [aberta, setAberta] = React.useState(0)
  const lista = React.useRef(null)
  return (
    <section id={ancora} className={`scw-secao scw-abertas ${className}`.trim()} data-tela={tela} aria-labelledby={id}>
      <TituloSecao id={id} desenho={desenho} det={det}>{titulo}</TituloSecao>
      {apoio && <p className="scw-abertas__apoio">{apoio}</p>}
      <ol className="scw-abertas__lista scw-faixa" ref={lista}>
        {momentos.map((m, i) => (
          <li key={m.titulo} className={i === aberta ? 'is-aberta' : undefined} onClick={() => setAberta(i)} onPointerEnter={(e) => { if (e.pointerType === 'mouse') setAberta(i) }}>
            <div className="scw-abertas__foto"><FotoAcervo foto={m.foto} papel="cartao" /></div>
            <h3><button type="button" aria-expanded={i === aberta} aria-controls={`${id}-${i}`} onFocus={() => setAberta(i)}>{m.titulo}</button></h3>
            <p id={`${id}-${i}`}>{m.texto}</p>
          </li>
        ))}
      </ol>
      <ControleFaixa alvo={lista} nome="momentos" />
    </section>
  )
}

export default Abertas
