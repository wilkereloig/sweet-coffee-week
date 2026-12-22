/*
 * 01 Abertura — a escolha do assunto É a página: seis fotos com o nome do
 * assunto, e a busca para quem já sabe a palavra. Escolher leva às respostas e
 * ao formulário, que já vai com o assunto preenchido.
 */
import React from 'react'
import { fotosContato } from '../../../data/imageLibrary'
import { FotoAcervo } from '../../../components/FotoAcervo'
import IconeSCW from '../../../components/IconeSCW'
import { ABERTURA as T, ASSUNTOS } from '../../../data/conteudo/contato'

export function Abertura({ assunto, escolher, busca, mudarBusca, verBusca }) {
  return (
    <section id="ctt-assuntos" className="ctt-abre" aria-labelledby="ctt-titulo" data-mo-fora>
      <div className="ctt-abre__topo">
        <h1 id="ctt-titulo" tabIndex={-1}>{T.titulo[0]}<em>{T.titulo[1]}</em></h1>
        <form role="search" className="ctt-busca" onSubmit={(e) => { e.preventDefault(); verBusca() }}>
          <label htmlFor="ctt-busca">{T.buscaRotulo}</label>
          <div>
            <input
              id="ctt-busca" type="search" value={busca} placeholder={T.buscaExemplo}
              onChange={(e) => mudarBusca(e.target.value)} autoComplete="off" enterKeyHint="search"
            />
            <button type="submit" aria-label={T.buscar}><IconeSCW nome="busca" cor="#3D1308" cor2="#F10767" tamanho={30} /></button>
          </div>
        </form>
      </div>
      <ul className="ctt-assuntos" aria-label={T.escolha}>
        {ASSUNTOS.map((a) => (
          <li key={a.id}>
            <button type="button" aria-pressed={assunto === a.id} onClick={() => escolher(a.id)}>
              <span className="ctt-assuntos__foto"><FotoAcervo foto={fotosContato(a.id)} papel="cartao" alt="" prioridade /></span>
              <span className="ctt-assuntos__nome">
                <IconeSCW nome={a.icone} cor="#3D1308" cor2="#F10767" tamanho={34} />
                <b>{a.rotulo}</b>
              </span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default Abertura
