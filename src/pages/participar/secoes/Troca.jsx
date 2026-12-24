import React from 'react'
import { Botao } from '../../../components/Botao'

/* Faixa no pé de uma tela: quem entrou pela porta errada passa para a outra.
   Discreta, junto do registro (casas) e da proposta (marcas). */
export function Troca({ id, dados, ir }) {
  return (
    <section className="scw-secao qp-troca" data-mo-fora aria-labelledby={id}>
      <h2 id={id}>{dados.titulo}</h2>
      <Botao desenho={dados.icone} claro href={dados.rota} onClick={ir(dados.rota)}>{dados.botao}</Botao>
    </section>
  )
}

export default Troca
