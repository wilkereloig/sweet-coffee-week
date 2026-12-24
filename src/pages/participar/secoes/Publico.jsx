import React from 'react'
import { TituloSecao } from '../../../components/TituloSecao'
import { Dado } from '../../../components/blocos/Dado'
import { PUBLICO as T } from '../../../data/conteudo/queroParticipar'

/* O que o festival move, só com os dados, sem foto nem card colorido (Wilker, 24/12):
   o total das edições em cima, grande; embaixo, os três da edição mais recente, com
   o ícone de cada um. Dado de festivalFacts; ícone e animação do bloco Dado. */
export function Publico() {
  return (
    <section className="scw-secao scw-secao--bege qp-publico" data-tela="coluna" aria-labelledby="qp-publico-titulo">
      <TituloSecao id="qp-publico-titulo" desenho="pessoas" det="#F10767">{T.titulo}</TituloSecao>
      <Dado tag="div" className="qp-publico__total" {...T.total} />
      <h3 className="qp-publico__edicao">{T.edicao}</h3>
      <ul className="qp-publico__lista">{T.dados.map((d, i) => <Dado key={d.icone} ordem={i} {...d} />)}</ul>
    </section>
  )
}

export default Publico
