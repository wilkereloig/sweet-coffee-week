/* A barra de progresso da linha do tempo: um trecho por ano, do tamanho de quantas edições ele teve. Enche até `--p`,
   que ../index.jsx escreve na régua a cada rolagem (0 = antes da estreia, 17 = todas). `ponta` = o marcador de onde se
   está, no computador. Só enfeite: quem diz a edição é o texto ao lado. CSS: styles/scw-edicoes-linha.css. */
import React from 'react'
import { ANOS, EDICOES } from '../acervo'

export const BarraDosAnos = ({ as: Tag = 'div', ponta = false, anos = ANOS, edicoes: todas = EDICOES }) => (
  <Tag className="ed-barra" aria-hidden="true" style={{ '--total': todas.length }}>
    {anos.map(({ ano, edicoes }) => <i key={ano} style={{ '--n': edicoes.length, '--de': todas.indexOf(edicoes[0]) }} />)}
    {ponta && <u />}
  </Tag>
)

export default BarraDosAnos
