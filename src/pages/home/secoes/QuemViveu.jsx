import React from 'react'
import { DEPOIMENTOS } from '../../../data/conteudo/participar'
import { VIVEU as T } from '../../../data/conteudo/home'

/* ============================================================================
   06 Quem viveu conta (site cinza, 12/12). Manual B11 (Regra): o balão de
   fala do §12 com nome e casa embaixo. Duas falas reais, transcritas.
   ========================================================================= */

const QUEM = ['paneer-patisserie', 'mr-cupcake-confeitaria']
const FALAS = QUEM.map((slug) => DEPOIMENTOS.find((d) => d.slug === slug)).filter(Boolean)
const CORES = ['var(--scw-ciano)', 'var(--scw-amarelo)']

export function QuemViveu({ ir }) {
  return (
    <section className="scw-secao scw-secao--bege hm-viveu" aria-labelledby="hm-viveu-titulo">
      <h2 id="hm-viveu-titulo" className="hm-h2">{T.titulo}</h2>
      <div className="hm-viveu__falas">
        {FALAS.map((d, i) => (
          <figure key={d.slug} className={'hm-viveu__fala' + (i % 2 ? ' is-direita' : '')}>
            <blockquote className="hm-balao" style={{ '--balao': CORES[i] }}>
              <p>{d.frase.replace(/^“|”$/g, '')}</p>
            </blockquote>
            <figcaption><b>{d.pessoa}</b>{d.marca}</figcaption>
          </figure>
        ))}
      </div>
      <a className="hm-saiba" href="/participar" onClick={ir('/participar')}>{T.link}</a>
    </section>
  )
}

export default QuemViveu
