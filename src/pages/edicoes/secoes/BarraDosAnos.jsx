/* A barra de progresso da linha do tempo: um trecho por ano, do tamanho de quantas edições ele teve. Enche até `--p`,
   que ../index.jsx escreve na régua a cada rolagem (0 = antes da estreia, 17 = todas). `ponta` = o marcador de onde se
   está, no computador. Só enfeite: quem diz a edição é o texto ao lado. CSS: styles/scw-edicoes-linha.css. */
import React from 'react'
import { ANOS, EDICOES } from '../acervo'

const TRECHOS = ANOS.map(({ ano, edicoes }) => ({ ano, n: edicoes.length, de: EDICOES.indexOf(edicoes[0]) }))

export const BarraDosAnos = ({ as: Tag = 'div', ponta = false }) => (
  <Tag className="ed-barra" aria-hidden="true" style={{ '--total': EDICOES.length }}>
    {TRECHOS.map((t) => <i key={t.ano} style={{ '--n': t.n, '--de': t.de }} />)}
    {ponta && <u />}
  </Tag>
)

export default BarraDosAnos
