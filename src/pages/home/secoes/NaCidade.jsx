import React from 'react'
import { festivalFacts as F, partesDoFato } from '../../../data/festivalFacts'
import { NATAL as T } from '../../../data/conteudo/home'
import { useContagem } from '../useHome'

/* ============================================================================
   05 O festival em Natal (site cinza, 12/12). Manual B6: três números do
   festival inteiro (nunca misturados com os de uma edição), cada um dentro
   da forma fluida, com o que mede. Dado de festivalFacts (fonte única).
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
      <h2 id="hm-natal-titulo" className="hm-h2">{T.titulo}</h2>
      <ul className="hm-natal__numeros" ref={faixa}>
        {NUMEROS.map((n, i) => (
          <li key={n.chave}>
            <scw-forma class="hm-natal__forma" cor={CORES[i]}>
              <strong className="hm-natal__valor">{n.partes.antes}{contagens[i].toLocaleString('pt-BR')}<small>{n.partes.depois}</small></strong>
            </scw-forma>
            <p>{n.mede}</p>
          </li>
        ))}
      </ul>
      <p className="hm-natal__frase">{T.frase}</p>
      <p className="hm-natal__nota">{T.nota}</p>
    </section>
  )
}

export default NaCidade
