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
   `texto` = [[segundo, 'palavra'], …]: a fala inteira, transcrita do vídeo. O balão
   mostra tudo; na primeira vez que o vídeo toca, a palavra dita ganha destaque e a
   que ainda vai ser dita fica clara, acompanhando a voz (Wilker, 15/12). Depois
   dessa vez, ou com movimento reduzido, o texto fica inteiro, sem acompanhar.
   ========================================================================= */

/* Índice da palavra que está sendo dita, lido do vídeo a cada quadro. */
function useFalaAoVivo(videoRef, texto, ativo) {
  const [dita, setDita] = React.useState(-1)
  React.useEffect(() => {
    const v = videoRef.current
    if (!ativo || !v || !texto) return undefined
    let raf = 0
    const passo = () => {
      const t = v.currentTime
      let i = -1
      while (i + 1 < texto.length && texto[i + 1][0] <= t + 0.05) i += 1
      setDita(i)
      raf = requestAnimationFrame(passo)
    }
    raf = requestAnimationFrame(passo)
    return () => cancelAnimationFrame(raf)
  }, [videoRef, texto, ativo])
  return dita
}
/* `rostos` (Wilker 22/12, Home): em vez das logos, as capas dos cinco vídeos lado a
   lado; a escolhida abre e vira o player, e o balão embaixo aponta para ela. */
export function Conversa({ id = 'scw-conversa-fala', falas, rotulo, verVideo = 'Assistir ao depoimento', rostos = false }) {
  const [atual, setAtual] = React.useState(0)
  const [tocando, setTocando] = React.useState(false)
  const [acompanhando, setAcompanhando] = React.useState(false)
  const [lidas, setLidas] = React.useState(() => new Set())
  const videoRef = React.useRef(null)
  const d = falas[atual]
  const reduzido = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  const escolher = (i) => { setAtual(i); setTocando(false); setAcompanhando(false) }
  const tocar = () => { setTocando(true); setAcompanhando(Boolean(d.texto) && !reduzido && !lidas.has(d.slug)) }
  const terminou = () => { setAcompanhando(false); setLidas((l) => new Set(l).add(d.slug)); if (rostos) setTocando(false) }
  const dita = useFalaAoVivo(videoRef, d.texto, tocando && acompanhando)
  const mover = (e) => {
    const n = { ArrowRight: 1, ArrowLeft: -1 }[e.key]
    if (!n) return
    e.preventDefault()
    const i = (atual + n + falas.length) % falas.length
    escolher(i)
    e.currentTarget.querySelectorAll('button')[i]?.focus()
  }
  const temVideo = falas.some((x) => x.video)
  const balao = (
    <blockquote className={`scw-conversa__balao${d.texto ? ' is-fala' : ''}${acompanhando ? ' is-ao-vivo' : ''}`} key={d.slug} id={id} aria-live={acompanhando ? 'off' : 'polite'}>
      {d.texto
        ? <p>{d.texto.map(([, w], i) => <React.Fragment key={i}><span className={i === dita ? 'is-agora' : i < dita ? 'is-dita' : undefined}>{w}</span>{' '}</React.Fragment>)}</p>
        : <p>{d.frase.replace(/^“|”$/g, '')}</p>}
    </blockquote>
  )
  if (rostos) {
    return (
      <figure className="scw-rostos" style={{ '--balao': d.cor[0], '--balao-tinta': d.cor[1], '--rabo': atual, '--n': falas.length }}>
        <ul className="scw-rostos__lista" aria-label={rotulo}>
          {falas.map((x, i) => (
            <li key={x.slug} data-aberto={i === atual || undefined}>
              {i === atual && tocando
                ? <video ref={videoRef} src={x.video} poster={x.capa} controls autoPlay playsInline onEnded={terminou} aria-label={`${x.pessoa}, ${x.marca}`} />
                : (
                  <button type="button" aria-label={i === atual ? `${verVideo}: ${x.pessoa}, ${x.marca}` : `${x.pessoa}, ${x.marca}`} aria-controls={id} onClick={() => (i === atual ? tocar() : escolher(i))}>
                    <img className="scw-rostos__capa" src={x.capa} style={x.foco ? { objectPosition: x.foco } : undefined} alt="" width="640" height="640" loading="lazy" decoding="async" />
                    {i === atual
                      ? <span className="scw-conversa__play"><IconeSCW nome="play" cor="currentColor" cor2="#FEF0DD" tamanho={26} />{verVideo}</span>
                      : <img className="scw-rostos__logo" src={x.logo} alt="" width="160" height="160" loading="lazy" decoding="async" />}
                  </button>
                )}
            </li>
          ))}
        </ul>
        {balao}
        <figcaption className="scw-rostos__quem"><img src={d.logo} alt="" width="160" height="160" /><span><b>{d.pessoa}</b>{d.marca}</span></figcaption>
      </figure>
    )
  }
  return (
    <figure className={`scw-conversa${temVideo ? ' scw-conversa--video' : ''}`} style={{ '--balao': d.cor[0], '--balao-tinta': d.cor[1], '--rabo': atual }}>
      {temVideo && (
        <div className="scw-conversa__tela" key={d.slug}>
          {d.video && (tocando
            ? <video ref={videoRef} src={d.video} poster={d.capa} controls autoPlay playsInline onEnded={terminou} aria-label={`${d.pessoa}, ${d.marca}`} />
            : (
              <button type="button" className="scw-conversa__capa" onClick={tocar}>
                {d.capa && <img src={d.capa} alt="" width="640" height="640" loading="lazy" decoding="async" />}
                <span className="scw-conversa__play"><IconeSCW nome="play" cor="currentColor" cor2="#FEF0DD" tamanho={26} />{verVideo}<span className="scw-sr">: {d.pessoa}, {d.marca}</span></span>
              </button>
            ))}
        </div>
      )}
      <div className="scw-conversa__fala">
        {balao}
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
