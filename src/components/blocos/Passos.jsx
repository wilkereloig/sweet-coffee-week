import React from 'react'
import { TituloSecao } from '../TituloSecao'
import IconeSCW from '../IconeSCW'

/* ============================================================================
   B10 · Passo a passo (manual §15; Wilker 12/12). Um marcador só: o ícone do
   assunto do passo dentro do círculo. O número vai no título. Círculo de número
   e ícone empilhados foi reprovado. No celular, um passo embaixo do outro, com
   o marcador à esquerda.
   `passos` = [{ desenho, titulo, texto }]; `children` vem depois da lista.
   ========================================================================= */
export function Passos({ id, ancora, className = '', titulo, desenho = 'trajeto', det = '#F10767', passos, children }) {
  return (
    <section id={ancora} className={`scw-secao scw-passos ${className}`.trim()} aria-labelledby={id}>
      <TituloSecao id={id} desenho={desenho} det={det}>{titulo}</TituloSecao>
      <ol className="scw-passos__lista">
        {passos.map((p, i) => (
          <li key={p.titulo}>
            <span className="scw-passos__marco" aria-hidden="true"><IconeSCW nome={p.desenho} cor="#3D1308" cor2="#FEF0DD" tamanho={36} /></span>
            <h3><span className="scw-passos__n">{i + 1}.</span> {p.titulo}</h3>
            <p>{p.texto}</p>
          </li>
        ))}
      </ol>
      {children}
    </section>
  )
}

export default Passos
