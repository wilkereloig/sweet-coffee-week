/* O alto de uma tela que acontece num lugar: um cenário desenhado (o número `so` da lista `cena`, em CENAS), o título na parede dele
   e, embaixo, o balcão com o que vier em `children`. É a mesma construção da abertura; a cor e o tom do título vêm do cenário. */
import React from 'react'
import { CENAS } from '../../data/conteudo/guiaApp'
import { Cena } from './Cena'

const tom = (cor) => (cor[0] === '#' ? cor : `var(--scw-${cor})`)
const PC = { lado: 0.76, vaga: 0.5 }
const CEL = {}

export function Lugar({ cena = 'lugar', so, titulo, titulo2: H = 'h1', id, topo = false, pc = PC, cel = CEL, className = '', children }) {
  const { cor, claro, alt } = CENAS[cena][so]
  return (
    <div className={`gd-lugar ${className}`.trim()} data-claro={claro ? '' : undefined} style={{ '--parede': tom(cor) }}>
      <div className="gd-lugar__cena"><Cena key={cena + so} nome={cena} so={so} cor={tom(cor)} alt={alt} pc={pc} cel={cel} topo={topo} /></div>
      <H id={id}>{titulo}</H>
      {children && <div className="gd-lugar__balcao">{children}</div>}
    </div>
  )
}

export default Lugar
