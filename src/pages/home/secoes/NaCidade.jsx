import React from 'react'
import { TituloSecao } from '../TituloSecao'
import { festivalFacts as F, partesDoFato } from '../../../data/festivalFacts'
import { NATAL as T } from '../../../data/conteudo/home'
import { useContagem } from '../useHome'

/* ============================================================================
   05 O festival em Natal. Os três números do festival inteiro em tipografia
   grande, um por linha, na faixa chocolate (Wilker 12/12: número dentro da
   forma fluida reprovado). A unidade leva a cor; o que mede fica ao lado.
   Dado de festivalFacts (fonte única); nunca misturado com os de uma edição.
   ========================================================================= */

const NUMEROS = T.numeros
  .map(([chave, mede]) => ({ chave, mede, partes: partesDoFato(F[chave] || null, { longo: true }) }))
  .filter((n) => n.partes)
const ALVOS = NUMEROS.map((n) => n.partes.valor)
const CORES = ['var(--scw-amarelo)', 'var(--scw-ciano)', 'var(--scw-magenta)']

export function NaCidade() {
  const faixa = React.useRef(null)
  const contagens = useContagem(ALVOS, faixa)
  return (
    <section className="scw-secao hm-natal" aria-labelledby="hm-natal-titulo">
      <TituloSecao id="hm-natal-titulo" desenho="pin" cor={'#FEF0DD'} det={'#FDBB1A'}>{T.titulo}</TituloSecao>
      <ul className="hm-natal__linhas" ref={faixa}>
        {NUMEROS.map((n, i) => (
          <li key={n.chave} style={{ '--n': CORES[i] }}>
            <strong className="hm-natal__valor">
              {n.partes.antes}{contagens[i].toLocaleString('pt-BR')}
              {n.partes.depois && <small>{n.partes.depois.trim()}</small>}
            </strong>
            <span className="hm-natal__mede">{n.mede}</span>
          </li>
        ))}
      </ul>
      <p className="hm-natal__frase">{T.frase}</p>
      <p className="hm-natal__nota">{T.nota}</p>
    </section>
  )
}

export default NaCidade
