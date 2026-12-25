import React from 'react'
import { useMovimentoReduzido } from '../../hooks/useCrossfade'

/*
 * Comportamentos próprios da Home (12/10/2026: saíram do corpo do antigo
 * Home.jsx sem mudar o que fazem).
 */

export { useContagem } from '../../hooks/useContagem'

/* Celular e tablet em pé (até 900 px): só onde a divisão em telas muda, e CSS não alcança. */
const CELULAR = '(max-width: 900px)'
const ouvir = (avisar) => { const m = matchMedia(CELULAR); m.addEventListener('change', avisar); return () => m.removeEventListener('change', avisar) }
/* Como funciona no celular: a rolagem conduz as animações. Tablet, tela deitada e movimento reduzido ficam com a lista. */
const TRILHO = '(max-width: 700px) and (min-height: 480px) and (prefers-reduced-motion: no-preference)'
const ouvirTrilho = (avisar) => { const m = matchMedia(TRILHO); m.addEventListener('change', avisar); return () => m.removeEventListener('change', avisar) }
export const useTrilho = () => React.useSyncExternalStore(ouvirTrilho, () => matchMedia(TRILHO).matches, () => false)
/* Abertura contada pela rolagem: só onde a tela tem altura para prender a cena. Celular deitado e movimento reduzido ficam com a cena parada e a frase inteira. */
const HISTORIA = '(min-height: 480px) and (prefers-reduced-motion: no-preference)'
const ouvirHistoria = (avisar) => { const m = matchMedia(HISTORIA); m.addEventListener('change', avisar); return () => m.removeEventListener('change', avisar) }
export const useHistoria = () => React.useSyncExternalStore(ouvirHistoria, () => matchMedia(HISTORIA).matches, () => false)
export const useCelular = () => React.useSyncExternalStore(ouvir, () => matchMedia(CELULAR).matches, () => false)

/**
 * Palavra destacada dos títulos (`[data-destaque]`): vira itálico colorido ao
 * entrar na tela (scwDestaque, de scw-2026.css). Sem movimento, já nasce no
 * estado final.
 */
export function useDestaqueTitulos(raizRef) {
  const reduzido = useMovimentoReduzido()
  React.useEffect(() => {
    const alvos = raizRef.current?.querySelectorAll('[data-destaque]')
    if (!alvos || !alvos.length) return undefined
    if (reduzido || typeof IntersectionObserver === 'undefined') {
      alvos.forEach((el) => { el.style.animation = 'none'; el.style.color = 'var(--dest)'; el.style.fontStyle = 'italic' })
      return undefined
    }
    const io = new IntersectionObserver((entradas) => {
      entradas.forEach((e) => {
        if (!e.isIntersecting) return
        e.target.style.animation = 'scwDestaque var(--mo-longo) var(--mo-mola) 600ms both'
        io.unobserve(e.target)
      })
    }, { rootMargin: '0px 0px -18% 0px', threshold: 0.6 })
    alvos.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [raizRef, reduzido])
}
