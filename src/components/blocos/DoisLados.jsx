import React from 'react'
import { TituloSecao } from '../TituloSecao'
import { Botao } from '../Botao'

/* ============================================================================
   Dois lados: dois painéis encostados, o palco animado em cima e a cor chapada
   embaixo, que serve de balcão para a comida (Wilker, 18/12: motion melhor que o
   desenho de bonecos). Palcos em `Palco.jsx`. No celular, um embaixo do outro.
   Cada lado: { id, pergunta, texto, botao, botaoIcone, palco, cor, tinta, href, aoClicar }.
   ========================================================================= */
export function DoisLados({ id, titulo, desenho = 'pessoas', det, lados }) {
  return (
    <section className="scw-secao scw-lados" aria-labelledby={id}>
      <TituloSecao id={id} desenho={desenho} det={det}>{titulo}</TituloSecao>
      <ul className="scw-lados__lista">
        {lados.map((l) => (
          <li key={l.id} className="scw-lados__lado" style={{ '--lado-cor': l.cor, '--lado-tinta': l.tinta }}>
            {l.palco}
            <div className="scw-lados__texto">
              <h3>{l.pergunta}</h3>
              <p>{l.texto}</p>
              <Botao desenho={l.botaoIcone} className="d-participar" href={l.href} onClick={l.aoClicar}>{l.botao}</Botao>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default DoisLados
