import React from 'react'
import IconeSCW from '../IconeSCW'

/* ============================================================================
   B11 · Depoimento (manual §15, Regra). Conversa: um balão grande com a fala
   de uma casa; embaixo, as logos de quem fala. Tocar numa logo troca a fala, e
   o rabo do balão aponta para ela. Nada troca sozinho.
   `falas` = [{ slug, frase, pessoa, marca, logo, cor: [fundo, tinta], video, capa }].
   Com vídeo (Wilker, 15/12/2026: "a gente tem vídeos do pessoal falando, vamos
   usar"), o depoimento gravado fica ao lado do balão, com capa e play: toca ali
   mesmo, com som e controles. Trocar de fala para o vídeo e volta para a capa.
   ========================================================================= */
export function Conversa({ id = 'scw-conversa-fala', falas, rotulo, verVideo = 'Assistir ao depoimento' }) {
  const [atual, setAtual] = React.useState(0)
  const [tocando, setTocando] = React.useState(false)
  const d = falas[atual]
  const escolher = (i) => { setAtual(i); setTocando(false) }
  const mover = (e) => {
    const n = { ArrowRight: 1, ArrowLeft: -1 }[e.key]
    if (!n) return
    e.preventDefault()
    const i = (atual + n + falas.length) % falas.length
    escolher(i)
    e.currentTarget.querySelectorAll('button')[i]?.focus()
  }
  const temVideo = falas.some((x) => x.video)
  return (
    <figure className={`scw-conversa${temVideo ? ' scw-conversa--video' : ''}`} style={{ '--balao': d.cor[0], '--balao-tinta': d.cor[1], '--rabo': atual }}>
      {temVideo && (
        <div className="scw-conversa__tela" key={d.slug}>
          {d.video && (tocando
            ? <video src={d.video} poster={d.capa} controls autoPlay playsInline aria-label={`${d.pessoa}, ${d.marca}`} />
            : (
              <button type="button" className="scw-conversa__capa" onClick={() => setTocando(true)}>
                {d.capa && <img src={d.capa} alt="" width="640" height="640" loading="lazy" decoding="async" />}
                <span className="scw-conversa__play"><IconeSCW nome="play" cor="currentColor" cor2="#FEF0DD" tamanho={26} />{verVideo}<span className="scw-sr">: {d.pessoa}, {d.marca}</span></span>
              </button>
            ))}
        </div>
      )}
      <div className="scw-conversa__fala">
        <blockquote className="scw-conversa__balao" key={d.slug} id={id} aria-live="polite">
          <p>{d.frase.replace(/^“|”$/g, '')}</p>
        </blockquote>
        <figcaption className="scw-conversa__quem">
          <div className="scw-conversa__logos" role="tablist" aria-label={rotulo} onKeyDown={mover}>
            {falas.map((x, i) => (
              <button
                key={x.slug}
                type="button"
                role="tab"
                aria-selected={i === atual}
                aria-controls={id}
                tabIndex={i === atual ? 0 : -1}
                aria-label={x.marca}
                style={{ '--anel': x.cor[0] }}
                onClick={() => escolher(i)}
              >
                <img src={x.logo} alt="" width="160" height="160" loading="lazy" decoding="async" />
              </button>
            ))}
          </div>
          <span className="scw-conversa__nome"><b>{d.pessoa}</b>{d.marca}</span>
        </figcaption>
      </div>
    </figure>
  )
}

export default Conversa
