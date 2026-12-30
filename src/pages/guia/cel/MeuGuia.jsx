/* Meu Guia no celular: a rosquinha que se cobre a cada visita, o que falta avaliar, as suas avaliações e a parede das casas. */
import React from 'react'
import { AVAL, CARIMBOS as T } from '../../../data/conteudo/guiaApp'
import { AcaoBt } from '../partes'
import { MinhasAvaliacoes } from '../Avaliacoes'
import { Parede, RosquinhaDeVisitas, useVisitas } from '../Carimbar'

export default function MeuGuia({ dados, aoCarimbar, aoAvaliar }) {
  const v = useVisitas(dados)
  return (
    <div className="gc-meu">
      <div className="gc-meu__alto">
        <RosquinhaDeVisitas n={v.visitadas.length} total={dados.casas.length} />
        <h1>{T.titulo(v.visitadas.length)}</h1>
        <p>{T.texto} {T.faltam(v.faltam.length)}</p>
        <AcaoBt desenho="carimbo" onClick={() => aoCarimbar()}>{T.simular.abrir}</AcaoBt>
      </div>
      <MinhasAvaliacoes visitadas={v.visitadas} aoAvaliar={aoAvaliar} />
      <section><h2>{T.parede}</h2><Parede v={v} /></section>
      <p className="gd-meta">{AVAL.regra}</p>
    </div>
  )
}
