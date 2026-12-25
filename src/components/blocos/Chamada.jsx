import React from 'react'
import '../../../docs/manual-marca/scw-forma.js'
import IconeSCW from '../IconeSCW'
import '../../styles/telas/chamada.css'

/* ============================================================================
   B15 · Chamada final (manual §15, Ponto de partida). Fecha a página com uma
   frase e o botão sem ícone, na cor da página. O ícone vai grande e cheio,
   encostado na margem da direita, no meio da altura do texto (no celular, no
   canto de baixo), com a forma fluida centrada nele e cortada pela borda. No
   mouse (no celular, quando o banner chega ao meio da tela) a forma acelera e o
   ícone faz o gesto uma vez. Uma chamada por página. Ocupa a tela (`tela={false}`
   se já estiver dentro de um `data-tela`).
   ========================================================================= */
export function Chamada({ id, className = '', titulo, desenho, cor = 'var(--scw-pagina, #4D257E)', tinta = '#FEF0DD', det = '#F10767', acao, tela = true, children }) {
  const ref = React.useRef(null)
  React.useEffect(() => {
    if (!window.IntersectionObserver) return undefined
    const io = new IntersectionObserver((lista) => ref.current?.classList.toggle('is-vivo', lista.at(-1).isIntersecting), { rootMargin: '-40% 0px -40% 0px' })
    io.observe(ref.current)
    return () => io.disconnect()
  }, [])
  return (
    <section className={`scw-secao scw-chamada ${className}`.trim()} data-tela={tela ? 'coluna' : undefined} aria-labelledby={id}>
      <div ref={ref} className="scw-chamada__banner ic-anima" style={{ '--chamada': cor, '--chamada-tinta': tinta }}>
        <div className="scw-chamada__texto">
          <h2 id={id} className="scw-chamada__tit">{titulo}</h2>
          {acao}
          {children}
        </div>
        <span className="scw-chamada__marca" aria-hidden="true">
          <span className="scw-chamada__forma"><scw-forma cor={tinta === '#FEF0DD' ? 'rgba(255, 240, 219, .14)' : 'rgba(61, 19, 8, .1)'} /></span>
          <IconeSCW nome={desenho} cor={tinta} cor2={det} tamanho="100%" />
        </span>
      </div>
    </section>
  )
}

export default Chamada
