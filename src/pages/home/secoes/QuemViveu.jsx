import React from 'react'
import { TituloSecao } from '../TituloSecao'
import { DEPOIMENTOS } from '../../../data/conteudo/participar'
import { logoCartoon } from '../../../data/cartoonParticipantes'
import { VIVEU as T } from '../../../data/conteudo/home'

/* ============================================================================
   06 Quem viveu conta (Wilker 12/12: "melhorar e usar as logos das marcas").
   Conversa: um balão grande com a fala de uma casa; embaixo, as logos das
   cinco casas que gravaram depoimento, como quem fala. Tocar numa logo troca
   a fala, e o rabo do balão aponta para ela. Nada troca sozinho. Falas reais
   e transcritas (participar.js), todas com vídeo na página Quero participar.
   ========================================================================= */

/* Nome do arquivo da logo quando difere do slug do depoimento. */
const ARQUIVO_LOGO = { 'mr-cupcake-confeitaria': 'mr-cupcake' }
const CORES = [
  ['var(--scw-ciano)', '#3D1308'], ['var(--scw-amarelo)', '#3D1308'], ['var(--scw-roxo)', '#FEF0DD'],
  ['var(--scw-magenta)', '#3D1308'], ['var(--scw-laranja)', '#3D1308'],
]
/* Começa pelas duas do site cinza (Paneer e Mr. Cupcake), depois as outras. */
const ORDEM = ['paneer-patisserie', 'mr-cupcake-confeitaria', 'jolie-cafe-patisserie', 'o-maestro-cafe', 'casa-1190']
const FALAS = ORDEM.map((slug) => DEPOIMENTOS.find((d) => d.slug === slug)).filter(Boolean)
  .map((d, i) => ({ ...d, logo: logoCartoon(ARQUIVO_LOGO[d.slug] || d.slug), cor: CORES[i % CORES.length] }))

export function QuemViveu({ ir }) {
  const [atual, setAtual] = React.useState(0)
  const d = FALAS[atual]
  const mover = (e) => {
    const n = { ArrowRight: 1, ArrowLeft: -1 }[e.key]
    if (!n) return
    e.preventDefault()
    const i = (atual + n + FALAS.length) % FALAS.length
    setAtual(i)
    e.currentTarget.querySelectorAll('button')[i]?.focus()
  }
  return (
    <section className="scw-secao scw-secao--bege hm-viveu" aria-labelledby="hm-viveu-titulo">
      <TituloSecao id="hm-viveu-titulo" desenho="depoimento" det={'#01AFCC'}>{T.titulo}</TituloSecao>
      <figure className="hm-conversa" style={{ '--balao': d.cor[0], '--balao-tinta': d.cor[1], '--rabo': atual }}>
        <blockquote className="hm-conversa__balao" key={d.slug} id="hm-conversa-fala" aria-live="polite">
          <p>{d.frase.replace(/^“|”$/g, '')}</p>
        </blockquote>
        <figcaption className="hm-conversa__quem">
          <div className="hm-conversa__logos" role="tablist" aria-label={T.escolher} onKeyDown={mover}>
            {FALAS.map((x, i) => (
              <button
                key={x.slug}
                type="button"
                role="tab"
                aria-selected={i === atual}
                aria-controls="hm-conversa-fala"
                tabIndex={i === atual ? 0 : -1}
                aria-label={x.marca}
                style={{ '--anel': x.cor[0] }}
                onClick={() => setAtual(i)}
              >
                <img src={x.logo} alt="" width="160" height="160" loading="lazy" decoding="async" />
              </button>
            ))}
          </div>
          <span className="hm-conversa__nome"><b>{d.pessoa}</b>{d.marca}</span>
        </figcaption>
      </figure>
      <a className="hm-saiba" href="/participar" onClick={ir('/participar')}>{T.link}</a>
    </section>
  )
}

export default QuemViveu
