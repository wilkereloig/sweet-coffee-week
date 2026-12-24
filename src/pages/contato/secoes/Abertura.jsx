/*
 * 01 O alto da central, no computador: a busca e os seis assuntos, abas (setas, Home
 * e End) ligadas ao painel das respostas, logo abaixo. Escolher troca as respostas
 * ali mesmo, sem rolar a página (Wilker, 24/12/2026). No celular, Lida.jsx.
 */
import React from 'react'
import { fotosContato } from '../../../data/imageLibrary'
import { FotoAcervo } from '../../../components/FotoAcervo'
import IconeSCW from '../../../components/IconeSCW'
import { ABERTURA as T, ASSUNTOS } from '../../../data/conteudo/contato'

function Abas({ assunto, escolher }) {
  const atual = ASSUNTOS.findIndex((a) => a.id === assunto)
  const tecla = (e) => {
    const i = [...e.currentTarget.children].indexOf(document.activeElement)
    const n = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: ASSUNTOS.length - 1 }[e.key]
    if (n === undefined) return
    e.preventDefault()
    const k = (n + ASSUNTOS.length) % ASSUNTOS.length
    escolher(ASSUNTOS[k].id)
    e.currentTarget.children[k].focus()
  }
  return (
    <div className="ctt-assuntos" role="tablist" aria-label={T.escolha} onKeyDown={tecla}>
      {ASSUNTOS.map((a, i) => (
        <button key={a.id} type="button" role="tab" id={`ctt-aba-${a.id}`} aria-controls="ctt-respostas" aria-selected={i === atual} tabIndex={i === Math.max(atual, 0) ? 0 : -1} onClick={() => escolher(a.id)}>
          <span className="ctt-assuntos__foto"><FotoAcervo foto={fotosContato(a.id)} papel="miniatura" alt="" prioridade /></span>
          <b>{a.rotulo}</b>
        </button>
      ))}
    </div>
  )
}

export function Abertura({ assunto, escolher, busca, mudarBusca, verBusca }) {
  return (
    <div className="ctt-abre">
      <h1 id="ctt-titulo" tabIndex={-1}>{T.titulo[0]}<em>{T.titulo[1]}</em></h1>
      <form role="search" className="ctt-busca" onSubmit={(e) => { e.preventDefault(); verBusca() }}>
        <label className="scw-sr" htmlFor="ctt-busca">{T.buscaRotulo}</label>
        <input id="ctt-busca" type="search" value={busca} placeholder={T.buscaExemplo} onChange={(e) => mudarBusca(e.target.value)} autoComplete="off" enterKeyHint="search" />
        <button type="submit" className="ctt-lupa" aria-label={T.buscar}><IconeSCW nome="busca" cor="#3D1308" cor2="#F10767" tamanho={30} /></button>
      </form>
      <Abas assunto={assunto} escolher={escolher} />
    </div>
  )
}

export default Abertura
