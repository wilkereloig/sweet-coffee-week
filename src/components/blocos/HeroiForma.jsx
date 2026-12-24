import React from 'react'
import '../../../docs/manual-marca/scw-forma.js' /* <scw-forma>: fonte única da forma fluida (manual da marca) */
import { fotoAte } from '../../data/imageLibrary'
import { useCiclo } from '../../hooks/useCiclo'
import { PausaFotos } from '../HeroFotos'

/* ============================================================================
   B2 · Herói com a forma (manual §15, Regra). Texto à esquerda; à direita, a
   forma fluida do selo gigante com foto real, cortada pela borda. As fotos
   trocam a cada 4,5 s, com pausa; a forma gira devagar com a rolagem e a foto fica parada.
   Nasceu na abertura da Home; subiu para o sistema em 14/12/2026.
   `titulo` e `acoes` chegam prontos (nós); `ficha` = [[rótulo, valor]].
   ========================================================================= */
export function HeroiForma({ id, fotos = [], titulo, lead, acoes, ficha = [] }) {
  const lista = React.useMemo(() => fotos.filter(Boolean), [fotos])
  /* Cada visita começa numa foto: com vinte combos, quem volta vê outro. */
  const [comeco] = React.useState(() => Math.floor(Math.random() * Math.max(1, lista.length)))
  const { ref, passo, pausado, reduzido, alternar } = useCiclo(lista.length, 4500)
  const foto = lista[(comeco + passo) % Math.max(1, lista.length)]
  /* A próxima já fica baixada, para a troca não esperar a rede. */
  const seguinte = lista[(comeco + passo + 1) % Math.max(1, lista.length)]
  React.useEffect(() => {
    if (reduzido || !seguinte || lista.length < 2) return undefined
    const t = setTimeout(() => { new Image().src = fotoAte(seguinte.src, 1600) }, 1200)
    return () => clearTimeout(t)
  }, [seguinte, reduzido, lista])
  const forma = React.useRef(null)
  React.useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    const girar = () => { if (forma.current) forma.current.giro = (window.scrollY / window.innerHeight) * 0.6 }
    window.addEventListener('scroll', girar, { passive: true })
    girar()
    return () => window.removeEventListener('scroll', girar)
  }, [])
  return (
    <section ref={ref} className="scw-abre scw-heroi-forma" data-mo-fora aria-labelledby={id}>
      {foto && (
        <div className="scw-abre__forma" role="img" aria-label={foto.alt}>
          <scw-forma ref={forma} foto={fotoAte(foto.src, 1600)} recorte=".scw-heroi-forma" />
        </div>
      )}
      {lista.length > 1 && !reduzido && <PausaFotos pausado={pausado} alternar={alternar} />}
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
