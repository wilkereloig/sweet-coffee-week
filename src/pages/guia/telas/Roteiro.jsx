/* Roteiro: o caminho desenhado (as paradas, o bairro e quanto falta até a próxima), as casas na ordem de visitar
   e a rota pronta no Google Maps. */
import React from 'react'
import IconeSCW from '../../../components/IconeSCW'
import { ROTEIRO as T } from '../../../data/conteudo/guiaApp'
import { distancia, km, rotaNoMapa } from '../nucleo'
import { Acao, AcaoBt, CartaoCasa, Caminho, Ir, percurso, CHOCO, DET } from '../partes'
import Fora from './Fora'

export default function Roteiro({ dados, id, lista, alternar }) {
  const r = dados.roteiros.find((x) => x.id === id)
  if (!r) return <Fora />
  const casas = r.casas.map((c) => dados.casas.find((x) => x.id === c))
  const faltam = casas.filter((c) => !lista.includes(c.id))
  return (
    <div className="gd-roteiro">
      <div className="gd-roteiro__cab">
        <h1>{r.nome}</h1>
        <p>{r.resumo} <b>{T.resumo(casas.length, km(percurso(casas)))}.</b></p>
        <Caminho casas={casas} />
        <div>
          <Acao desenho="trajeto" href={rotaNoMapa(casas)} target="_blank" rel="noopener noreferrer">{T.rota}</Acao>
          <AcaoBt tipo="fio" desenho="pin-coracao" disabled={!faltam.length} onClick={() => faltam.forEach((c) => alternar(c.id))}>{faltam.length ? T.guardar : T.guardadas}</AcaoBt>
        </div>
      </div>
      <ol className="gd-paradas">{casas.map((c, i) => (
        <li key={c.id}>
          <b className="gd-paradas__n">{i + 1}</b>
          <CartaoCasa casa={c} titulo="h2" salva={lista.includes(c.id)} alternar={alternar} sizes="(min-width: 901px) 30vw, 92vw" />
          {casas[i + 1] && <p className="gd-paradas__ate">{T.ate(km(distancia(c, casas[i + 1])))}</p>}
        </li>
      ))}</ol>
      <section className="gd-roteiro__outros">
        <h2>{T.outros}</h2>
        <ul>{dados.roteiros.filter((x) => x.id !== id).map((x) => <li key={x.id}><Ir tela="roteiro" id={x.id}>{x.nome}<IconeSCW nome="seta-direita" cor={CHOCO} cor2={DET} tamanho={24} /></Ir></li>)}</ul>
      </section>
    </div>
  )
}
