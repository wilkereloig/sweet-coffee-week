/* ABERTURA LARGA: título no alto, apoio à esquerda, ações à direita, e a forma do selo, gigante, subindo do pé da
   tela com a foto inteira, de ponta a ponta. Quero patrocinar e, desde 25/12/2026, Tenho uma casa (Wilker: "deixa a
   hero do participar/casas nesse estilo também"). O menu e a logo ficam no chocolate, longe das cabeças. A borda
   gira com a rolagem; a foto fica parada. Medidas da foto em CSS: `--foto-a` (altura por 100 de largura), `--sobe`
   (quanto do alto dela fica escondido) e `--zoom`. */
import React from 'react'
import '../../../docs/manual-marca/scw-forma.js' /* <scw-forma>: a forma fluida do selo (manual da marca) */
import '../../styles/paginas/abertura-larga.css'

export function AberturaLarga({ id, partes, apoio, acoes, foto, giro = 0, className = '' }) {
  const forma = React.useRef(null)
  React.useEffect(() => {
    const por = (anda) => { const f = forma.current; if (f?.path) { f.giro = giro - anda * .16; f.desenhar() } }
    por(0)
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    let pedido = 0
    const girar = () => { pedido ||= requestAnimationFrame(() => { pedido = 0; por(scrollY / innerHeight) }) }
    addEventListener('scroll', girar, { passive: true })
    return () => { removeEventListener('scroll', girar); cancelAnimationFrame(pedido) }
  }, [giro])
  return (
    <section data-tela="" data-mo-fora="" className={`scw-larga ${className}`} data-fundo="choco" aria-labelledby={id}>
      <div className="scw-larga__fala">
        <h1 id={id}>{partes.antes}<em>{partes.destaque}</em>{partes.depois}</h1>
        <div className="scw-larga__linha">
          <p>{apoio}</p>
          <div className="pp-acoes">{acoes}</div>
        </div>
      </div>
      <div className="scw-larga__foto" role="img" aria-label={foto.alt}>
        <div className="scw-larga__quadro"><scw-forma ref={forma} foto={foto.src} recorte=".scw-larga__quadro" ondas="40" parada="" /></div>
      </div>
    </section>
  )
}
