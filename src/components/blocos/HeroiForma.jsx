import React from 'react'
import '../../../docs/manual-marca/scw-forma.js' /* <scw-forma>: fonte única da forma fluida (manual da marca) */
import { fotoAte } from '../../data/imageLibrary'

/* ============================================================================
   B2 · Herói com a forma (manual §15, Regra). Texto à esquerda; à direita, a
   forma fluida do selo gigante com foto real, cortada pela borda. As fotos
   trocam a cada 6 s; a forma gira devagar com a rolagem e a foto fica parada.
   Nasceu na abertura da Home; subiu para o sistema em 14/12/2026.
   `titulo` e `acoes` chegam prontos (nós); `ficha` = [[rótulo, valor]].
   ========================================================================= */
export function HeroiForma({ id, fotos = [], titulo, lead, acoes, ficha = [] }) {
  const lista = React.useMemo(() => fotos.filter(Boolean), [fotos])
  const [i, setI] = React.useState(0)
  React.useEffect(() => {
    if (lista.length < 2 || matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    const t = setInterval(() => setI((n) => (n + 1) % lista.length), 6000)
    return () => clearInterval(t)
  }, [lista])
  const foto = lista[i]
  const forma = React.useRef(null)
  React.useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    const girar = () => { if (forma.current) forma.current.giro = (window.scrollY / window.innerHeight) * 0.6 }
    window.addEventListener('scroll', girar, { passive: true })
    girar()
    return () => window.removeEventListener('scroll', girar)
  }, [])
  return (
    <section className="scw-abre scw-heroi-forma" data-mo-fora aria-labelledby={id}>
      {foto && (
        <div className="scw-abre__forma" role="img" aria-label={foto.alt}>
          <scw-forma ref={forma} foto={fotoAte(foto.src, 1600)} recorte=".scw-heroi-forma" />
        </div>
      )}
      <div className="scw-abre__texto">
        <h1 id={id} className="scw-h1 scw-abre__titulo">{titulo}</h1>
        {lead && <p className="scw-abre__lead">{lead}</p>}
        {acoes && <div className="scw-acoes">{acoes}</div>}
        {ficha.length > 0 && (
          <dl className="scw-abre__ficha">
            {ficha.map(([rotulo, valor]) => (
              <div key={rotulo}>
                <dt>{rotulo}</dt>
                <dd>{valor}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </section>
  )
}

export default HeroiForma
