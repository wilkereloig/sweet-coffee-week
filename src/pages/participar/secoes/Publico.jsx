import React from 'react'
import { TituloSecao } from '../../../components/TituloSecao'
import { Dado } from '../../../components/blocos/Dado'

/* O que o festival move, só com os dados, sem foto nem card colorido (Wilker, 24/12):
   o número maior em cima; embaixo, os outros, sob o recorte deles (`edicao`), cada um
   com o seu ícone. Usado nas duas páginas. Dado de festivalFacts; animação do bloco Dado.
   `dados` = { titulo, total, edicao, dados }: PUBLICO ou ALCANCE. */
export function Publico({ dados: T, id, desenho, det, className = 'scw-secao--bege' }) {
  return (
    <section className={`scw-secao qp-publico ${className}`} data-tela="coluna" aria-labelledby={id}>
      <TituloSecao id={id} desenho={desenho} det={det}>{T.titulo}</TituloSecao>
      <Dado tag="div" className="qp-publico__total" {...T.total} />
      <h3 className="qp-publico__edicao">{T.edicao}</h3>
      <ul className="qp-publico__lista">{T.dados.map((d, i) => <Dado key={d.icone} ordem={i} {...d} />)}</ul>
    </section>
  )
}

export default Publico
