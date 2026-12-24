import React from 'react'
import { TituloSecao } from '../TituloSecao'
import { ControleFaixa } from '../ControleFaixa'
import IconeSCW from '../IconeSCW'
import { FotoAcervo } from '../FotoAcervo'

/* ============================================================================
   B10 · Passo a passo (manual §15; Wilker 12/12). Um marcador só: o ícone do
   assunto do passo dentro do círculo. O número vai no título. Círculo de número
   e ícone empilhados foi reprovado. No celular, um passo embaixo do outro, com
   o marcador à esquerda.
   `passos` = [{ desenho, titulo, texto }]; `children` vem depois da lista.
   `foto` (opcional): a foto fica à esquerda, presa, e os passos descem ligados
   por uma linha à direita (Quero participar, 23/12).
   `tela` = valor de data-tela; `faixa` = a lista desliza, com controle (24/12).
   ========================================================================= */
export function Passos({ id, ancora, className = '', titulo, desenho = 'trajeto', det = '#F10767', passos, foto, tela, faixa = false, children }) {
  const lista = React.useRef(null)
  return (
    <section id={ancora} className={`scw-secao scw-passos ${foto ? 'scw-passos--foto ' : ''}${className}`.trim()} data-tela={tela} aria-labelledby={id}>
      <TituloSecao id={id} desenho={desenho} det={det}>{titulo}</TituloSecao>
      {foto && <div className="scw-passos__foto"><FotoAcervo foto={foto} papel="cheia" /></div>}
      <ol className={`scw-passos__lista${faixa ? ' scw-faixa' : ''}`} ref={lista}>
        {passos.map((p, i) => (
          <li key={p.titulo}>
            <span className="scw-passos__marco" aria-hidden="true"><IconeSCW nome={p.desenho} cor="#3D1308" cor2="#FEF0DD" tamanho={36} /></span>
            <h3><span className="scw-passos__n">{i + 1}.</span> {p.titulo}</h3>
            <p>{p.texto}</p>
          </li>
        ))}
      </ol>
      {faixa && <ControleFaixa alvo={lista} nome="passos" />}
      {children}
    </section>
  )
}

export default Passos
