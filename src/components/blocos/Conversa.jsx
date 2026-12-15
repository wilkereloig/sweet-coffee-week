import React from 'react'

/* ============================================================================
   B11 · Depoimento (manual §15, Regra). Conversa: um balão grande com a fala
   de uma casa; embaixo, as logos de quem fala. Tocar numa logo troca a fala, e
   o rabo do balão aponta para ela. Nada troca sozinho.
   `falas` = [{ slug, frase, pessoa, marca, logo, cor: [fundo, tinta], video }].
   Com `video`, a fala ganha o botão que abre o depoimento gravado numa folha
   (manual §13): fecha no botão, tocando fora ou com Esc.
   ========================================================================= */
export function Conversa({ id = 'scw-conversa-fala', falas, rotulo, verVideo, fechar = 'Fechar' }) {
  const [atual, setAtual] = React.useState(0)
  const folha = React.useRef(null)
  const d = falas[atual]
  const mover = (e) => {
    const n = { ArrowRight: 1, ArrowLeft: -1 }[e.key]
    if (!n) return
    e.preventDefault()
    const i = (atual + n + falas.length) % falas.length
    setAtual(i)
    e.currentTarget.querySelectorAll('button')[i]?.focus()
  }
  const abrir = () => folha.current?.showModal()
  const fecharFolha = () => {
    folha.current?.querySelector('video')?.pause()
    folha.current?.close()
  }
  return (
    <figure className="scw-conversa" style={{ '--balao': d.cor[0], '--balao-tinta': d.cor[1], '--rabo': atual }}>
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
              onClick={() => setAtual(i)}
            >
              <img src={x.logo} alt="" width="160" height="160" loading="lazy" decoding="async" />
            </button>
          ))}
        </div>
        <span className="scw-conversa__nome"><b>{d.pessoa}</b>{d.marca}</span>
      </figcaption>
      {verVideo && d.video && (
        <>
          <button type="button" className="scw-saiba scw-conversa__video" onClick={abrir}>{verVideo}</button>
          {/* eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions */}
          <dialog ref={folha} className="scw-folha-video" aria-label={`${d.pessoa}, ${d.marca}`}
            onClick={(e) => { if (e.target === folha.current) fecharFolha() }} onClose={() => folha.current?.querySelector('video')?.pause()}>
            <div className="scw-folha-video__dentro">
              <video key={d.slug} src={d.video} controls playsInline preload="none" />
              <button type="button" className="scw-bt scw-bt--claro" onClick={fecharFolha}>{fechar}</button>
            </div>
          </dialog>
        </>
      )}
    </figure>
  )
}

export default Conversa
