/*
 * 01 Abertura — Herói com a forma (B2, 15/12/2026). A busca É a ação
 * principal: escreve no MESMO estado da central, e "Buscar" leva direto à
 * lista já filtrada, com o foco no título do resultado. Escrever para a
 * organização fica como segunda ação.
 */
import React from 'react'
import { heroPhotos } from '../../../data/imageLibrary'
import { HeroiForma } from '../../../components/blocos/HeroiForma'
import IconeSCW from '../../../components/IconeSCW'
import { Botao } from '../../../components/Botao'
import { ABERTURA } from '../../../data/conteudo/contato'
import { TOTAL } from '../useCentralDuvidas'
import { ancora, rolarPara } from '../rolar'

const HERO_FOTOS = heroPhotos('contato')

export function Abertura({ central }) {
  const buscar = (e) => {
    e.preventDefault()
    rolarPara('ctt-resultados', 'ctt-resultados-titulo')
  }

  return (
    <HeroiForma
      id="ctt-titulo"
      fotos={HERO_FOTOS}
      titulo={<>{ABERTURA.titulo[0]}<em className="scw-abre__enfase">{ABERTURA.titulo[1]}</em>{ABERTURA.titulo[2]}</>}
      lead={ABERTURA.lead.replace('{total}', TOTAL)}
      acoes={<div className="scw-ct-abre">
        <form role="search" className="scw-ct-busca" onSubmit={buscar}>
          <label htmlFor="ctt-busca-heroi">{ABERTURA.buscaRotulo}</label>
          <div>
            <input
              id="ctt-busca-heroi"
              type="search"
              value={central.busca}
              onChange={(e) => central.mudarBusca(e.target.value)}
              placeholder={ABERTURA.buscaExemplo}
              autoComplete="off"
              enterKeyHint="search"
            />
            <button type="submit" className="scw-ct-lupa" aria-label={ABERTURA.buscar}><IconeSCW nome="busca" cor="#3D1308" cor2="#FEF0DD" tamanho={30} /></button>
          </div>
        </form>
        <Botao desenho="envelope" claro href="#mensagem" onClick={ancora('mensagem')}>{ABERTURA.escrever}</Botao>
      </div>}
    />
  )
}

export default Abertura
