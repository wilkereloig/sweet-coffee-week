import React from 'react'
import { FotoAcervo } from './FotoAcervo'
import { Pausa } from './pecas'
import { useCiclo } from '../hooks/useCiclo'

/*
 * CARD COM VÁRIAS FOTOS (Wilker, 24/12/2026: "os cards com fotos podem ser como
 * galerias, mostrando a barrinha embaixo, passando como um carrossel").
 * Cada card é um carrossel de fotos inteiras, com um traço por foto embaixo:
 * arrasta no dedo, clica no traço ou passa sozinho. Foto nova = mais um item em
 * `fotos` (src/data/imageLibrary.js). Uma foto só: card comum, sem barrinha.
 *
 * `vez` = contador que o dono da grade aumenta quando é a hora deste card andar
 * (um de cada vez, nunca todos juntos). Quem mexe no card o tira do automático.
 *
 * `pe` = a barrinha fica embaixo da foto, na largura dela, na cor do texto do card (Wilker, 25/12/2026: "a gente
 * coloca embaixo ali da foto uma barrazinha para mostrar que tem mais fotos para passar"). É o jeito de todo card
 * com texto; sem `pe`, por cima da foto (mosaico). Em cada foto: `peca` = outro conteúdo no lugar dela (o reel);
 * `inteira` = mostra a imagem toda, com `fundo` atrás (tela de celular).
 */
const reduz = () => matchMedia('(prefers-reduced-motion: reduce)').matches

export function GaleriaCard({ fotos = [], vez = 0, nome = 'fotos', papel = 'cartao', pe = false, prioridade = false, className = '' }) {
  const lista = fotos.filter(Boolean)
  const trilho = React.useRef(null)
  const [atual, setAtual] = React.useState(0)
  const mexeu = React.useRef(false)
  const total = lista.length

  const ir = React.useCallback((n) => {
    const t = trilho.current
    if (t) t.scrollTo({ left: n * t.clientWidth, behavior: reduz() ? 'instant' : 'smooth' })
  }, [])

  React.useEffect(() => {
    const t = trilho.current
    if (!vez || !t || mexeu.current || total < 2) return
    ir((Math.round(t.scrollLeft / Math.max(1, t.clientWidth)) + 1) % total)
  }, [vez, total, ir])

  if (!total) return null
  return (
    <div className={`scw-gcard${pe ? ' is-pe' : ''}${total < 2 ? ' is-uma' : ''} ${className}`.trim()} role="group" aria-roledescription="carrossel" aria-label={nome}>
      <div className="scw-gcard__trilho" ref={trilho}
        onPointerDown={() => { mexeu.current = true }}
        onScroll={(e) => setAtual(Math.round(e.currentTarget.scrollLeft / Math.max(1, e.currentTarget.clientWidth)))}>
        {lista.map((foto, n) => (
          <div key={foto.src} className={`scw-gcard__foto${foto.inteira ? ' is-inteira' : ''}`} inert={n === atual ? undefined : ''} style={foto.fundo && { background: foto.fundo }}>
            {foto.peca || <FotoAcervo foto={foto} papel={papel} alt={n === atual ? foto.alt : ''} prioridade={prioridade && n === 0} />}
          </div>
        ))}
      </div>
      {total > 1 && (
        <div className="scw-gcard__barra" data-faixa-controle="">
          {lista.map((foto, n) => (
            <button key={foto.src} type="button" aria-label={`Foto ${n + 1} de ${total}`} aria-current={n === atual ? 'true' : undefined} onClick={() => { mexeu.current = true; ir(n) }}><i /></button>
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

/* Uma grade de cards com galeria: um card anda por vez; para no mouse, no foco, fora da tela e na pausa (44 px, uma por
   grade, no último card). Uso: const g = useGalerias(n) · <ul {...g.grade}> · vez={g.vez[i]} · {g.pausa} */
export function useGalerias(quantos, intervalo = 1800) {
  const { ref, pausado, reduzido, alternar, parado, segurar } = useCiclo(0)
  const [foco, setFoco] = React.useState(false)
  return {
    vez: useRodizio(quantos, { parado: parado || foco, intervalo }),
    grade: { ref, ...segurar, onFocus: (e) => setFoco(e.target.matches(':focus-visible') && !e.target.closest('.pp-controle')), onBlur: () => setFoco(false) },
    pausa: !reduzido && <Pausa className="scw-gcard__pausa" pausado={pausado} aoTrocar={alternar} />,
  }
}

export default GaleriaCard
