import React from 'react'
import { TituloSecao } from '../TituloSecao'
import { FotoAcervo } from '../FotoAcervo'
import { Botao } from '../Botao'

/* ============================================================================
   Dois lados (Wilker 18/12: o desenho animado nas portas foi reprovado). Dois
   painéis encostados, foto real em cima e cor chapada embaixo. Ao apontar ou
   focar um lado, ele se abre e o outro recua; a altura e a quebra do texto não
   mudam. No celular, um embaixo do outro, sem abrir.
   Cada lado: { id, pergunta, texto, botao, botaoIcone, foto, cor, tinta, href, aoClicar }.
   ========================================================================= */
export function DoisLados({ id, titulo, desenho = 'pessoas', det, lados }) {
  return (
    <section className="scw-secao scw-lados" aria-labelledby={id}>
      <TituloSecao id={id} desenho={desenho} det={det}>{titulo}</TituloSecao>
      <ul className="scw-lados__lista">
        {lados.map((l) => (
          <li key={l.id} className="scw-lados__lado" style={{ '--lado-cor': l.cor, '--lado-tinta': l.tinta }}>
            <div className="scw-lados__foto"><FotoAcervo foto={l.foto} papel="cartao" /></div>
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
