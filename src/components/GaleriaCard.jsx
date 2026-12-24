import React from 'react'
import { FotoAcervo } from './FotoAcervo'

/*
 * CARD COM VÁRIAS FOTOS (Wilker, 24/12/2026: "os cards com fotos podem ser como
 * galerias, mostrando a barrinha embaixo, passando como um carrossel").
 * Cada card é um carrossel de fotos inteiras, com um traço por foto embaixo:
 * arrasta no dedo, clica no traço ou passa sozinho. Foto nova = mais um item em
 * `fotos` (src/data/imageLibrary.js). Uma foto só: card comum, sem barrinha.
 *
 * `vez` = contador que o dono da grade aumenta quando é a hora deste card andar
 * (um de cada vez, nunca todos juntos). Quem mexe no card o tira do automático.
 * `desenhar(item)` troca a foto por outro conteúdo; `rotulo` no item dá nome ao traço.
 */
const reduz = () => matchMedia('(prefers-reduced-motion: reduce)').matches

export function GaleriaCard({ fotos = [], vez = 0, nome = 'fotos', papel = 'cartao', desenhar, aoMexer }) {
  const lista = fotos.filter(Boolean)
  const trilho = React.useRef(null)
  const [atual, setAtual] = React.useState(0)
  const mexeu = React.useRef(false)
  const total = lista.length
  const mexer = () => { mexeu.current = true; aoMexer?.() }

  const ir = React.useCallback((n) => {
    const t = trilho.current
    if (t) t.scrollTo({ left: n * t.clientWidth, behavior: reduz() ? 'instant' : 'smooth' })
  }, [])

  React.useEffect(() => {
    const t = trilho.current
    if (!vez || !t || (mexeu.current && !aoMexer) || total < 2) return
    ir((Math.round(t.scrollLeft / Math.max(1, t.clientWidth)) + 1) % total)
  }, [vez, total, ir])

  if (!total) return null
  return (
    <div className="scw-gcard" role="group" aria-roledescription="carrossel" aria-label={nome}>
      <div className="scw-gcard__trilho" ref={trilho}
        onPointerDown={mexer}
        onScroll={(e) => setAtual(Math.round(e.currentTarget.scrollLeft / Math.max(1, e.currentTarget.clientWidth)))}>
        {lista.map((foto, n) => (
          <div key={foto.src} className="scw-gcard__foto" aria-hidden={n === atual ? undefined : 'true'}>
            {desenhar ? desenhar(foto) : <FotoAcervo foto={foto} papel={papel} alt={n === atual ? foto.alt : ''} />}
          </div>
        ))}
      </div>
      {total > 1 && (
        <div className="scw-gcard__barra" data-faixa-controle="">
          {lista.map((foto, n) => (
            <button key={foto.src} type="button" aria-label={foto.rotulo || `Foto ${n + 1} de ${total}`} aria-current={n === atual ? 'true' : undefined} onClick={() => { mexer(); ir(n) }}><i /></button>
          ))}
        </div>
      )}
    </div>
  )
}

/* O relógio da grade: anda um card por vez, em rodízio. Devolve `vezes[n]`. */
export function useRodizio(quantos, { parado = false, intervalo = 2400 } = {}) {
  const [passo, setPasso] = React.useState(0)
  React.useEffect(() => {
    if (parado || quantos < 1) return undefined
    const t = setInterval(() => { if (document.visibilityState !== 'hidden') setPasso((p) => p + 1) }, intervalo)
    return () => clearInterval(t)
  }, [parado, quantos, intervalo])
  return Array.from({ length: quantos }, (_, n) => Math.floor((passo + quantos - 1 - n) / quantos))
}

export default GaleriaCard
