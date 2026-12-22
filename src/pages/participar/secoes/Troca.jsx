import React from 'react'
import { Botao } from '../../../components/Botao'

/* Fim de cada página: quem entrou pela porta errada passa para a outra. */
export function Troca({ id, dados, ir }) {
  return (
    <section className="scw-secao qp-troca" aria-labelledby={id}>
      <h2 id={id}>{dados.titulo}</h2>
      <Botao desenho={dados.icone} claro href={dados.rota} onClick={ir(dados.rota)}>{dados.botao}</Botao>
    </section>
  )
}

export default Troca
