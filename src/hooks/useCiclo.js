import React from 'react'
import { useMovimentoReduzido } from './useCrossfade'

/**
 * O que passa sozinho num bloco (manual §13): anda só com a peça na tela, para
 * no mouse, no foco, com a aba escondida e no botão de pausa. Com movimento
 * reduzido não anda. `total` > 1 também conta os passos (0 … total-1); sem ele,
 * serve só para ligar e desligar um laço de CSS (`parado`).
 */
export function useCiclo(total = 0, intervalo = 4200) {
  const ref = React.useRef(null)
  const reduzido = useMovimentoReduzido()
  const [pausado, setPausado] = React.useState(false)
  const [naTela, setNaTela] = React.useState(false)
  const [segura, setSegura] = React.useState(false)
  const [passo, setPasso] = React.useState(0)
  React.useEffect(() => {
    const el = ref.current
    if (!el || typeof IntersectionObserver === 'undefined') return undefined
    const io = new IntersectionObserver((lista) => setNaTela(lista.at(-1).isIntersecting), { threshold: 0.2 })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  const parado = reduzido || pausado || segura || !naTela
  React.useEffect(() => {
    if (parado || total < 2) return undefined
    const t = setInterval(() => { if (!document.hidden) setPasso((p) => (p + 1) % total) }, intervalo)
    return () => clearInterval(t)
  }, [parado, total, intervalo])
  return {
    ref, passo, parado, pausado, reduzido, naTela,
    alternar: () => setPausado((p) => !p),
    segurar: {
      onPointerEnter: (e) => { if (e.pointerType === 'mouse') setSegura(true) },
      onPointerLeave: () => setSegura(false),
    },
  }
}

export default useCiclo
