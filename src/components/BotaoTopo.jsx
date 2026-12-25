import React from 'react'
import { semEncaixe } from '../hooks/semEncaixe'
import IconeUi from './IconeSite'

/*
 * Botão "Topo" — redesign 2026 (patch 29/07/2026). Só o ícone desde 18/09/2026.
 * Só aparece com o rodapé na tela (Wilker, 24/12/2026): cada seção ocupa a tela
 * inteira, e o botão no canto cobria o conteúdo. O rodapé reserva o lugar dele.
 * Onde o rodapé já mostra o "Voltar ao topo" escrito (computador), este não aparece
 * (Wilker, 25/12/2026: "Tem 2 botões de voltar ao topo").
 */
export function BotaoTopo() {
  const [ver, setVer] = React.useState(false)

  React.useEffect(() => {
    let pedido = 0
    const medir = () => {
      pedido = 0
      const pe = document.querySelector('.scw-footer')
      const escrito = pe?.querySelector('.pp-rodape__subir')?.offsetParent
      setVer(!!pe && !escrito && window.scrollY > window.innerHeight && pe.getBoundingClientRect().top < window.innerHeight * 0.35)
    }
    const aoRolar = () => { if (!pedido) pedido = window.requestAnimationFrame(medir) }
    window.addEventListener('scroll', aoRolar, { passive: true })
    medir()
    return () => { window.removeEventListener('scroll', aoRolar); if (pedido) cancelAnimationFrame(pedido) }
  }, [])

  if (!ver) return null

  const subir = () => {
    const reduz = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    semEncaixe()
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
