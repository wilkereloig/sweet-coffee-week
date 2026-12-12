import React from 'react'
import IconeUi from './scw-icons/IconeUi'

/*
 * Botão "Topo" — redesign 2026 (patch 29/07/2026). Só o ícone desde 18/09/2026.
 * Aparece depois de uma tela e meia de rolagem: antes disso é ruído sobre o herói.
 * No celular (crítica 12/12) só aparece enquanto a pessoa rola para cima: parado
 * no canto, cobria texto das seções. Rolar para cima é a intenção de voltar.
 */
export function BotaoTopo() {
  const [ver, setVer] = React.useState(false)

  React.useEffect(() => {
    let pedido = 0
    const estreito = window.matchMedia('(max-width: 900px)')
    let antes = window.scrollY
    const medir = () => {
      pedido = 0
      const y = window.scrollY
      const longe = y > window.innerHeight * 1.5
      if (!estreito.matches) setVer(longe)
      else if (Math.abs(y - antes) > 6) setVer(longe && y < antes)
      antes = y
    }
    const aoRolar = () => { if (!pedido) pedido = window.requestAnimationFrame(medir) }
    window.addEventListener('scroll', aoRolar, { passive: true })
    medir()
    return () => { window.removeEventListener('scroll', aoRolar); if (pedido) cancelAnimationFrame(pedido) }
  }, [])

  if (!ver) return null

  const subir = () => {
    const reduz = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: reduz ? 'auto' : 'smooth' })
    // Foco volta ao título: quem navega por teclado não fica preso no rodapé.
    const h1 = document.querySelector('main h1')
    if (h1) { h1.setAttribute('tabindex', '-1'); h1.focus({ preventScroll: true }) }
  }

  return (
    <button
      type="button"
      className="scw-topo scw-icone-rotulo scw-icone-rotulo--esquerda"
      aria-label="Voltar ao topo"
      data-rotulo="Voltar ao topo"
      onClick={subir}
    >
      <IconeUi nome="seta-cima" tamanho={20} />
    </button>
  )
}
