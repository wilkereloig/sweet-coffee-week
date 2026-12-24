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
   `recorte` = quem enquadra a foto (a Home usa o quadro da própria forma).
   Foto com `foco` [x, y] (0 a 1, o centro do combo) fica com ele à vista: no
   computador no meio do quadro; no celular mais à direita e abaixo da logo.
   ========================================================================= */
const medidas = new Map()
function medirFoto(src) {
  if (!medidas.has(src)) {
    const img = new Image()
    medidas.set(src, new Promise((ok) => { img.onload = () => { const m = [img.naturalWidth, img.naturalHeight]; medidas.set(src, m); ok(m) }; img.onerror = () => ok(null) }))
    img.src = src
  }
  return medidas.get(src)
}

/* A <scw-forma> centra a foto no quadro. Aqui a foto com `foco` ganha o próprio
   retângulo: cobre o mesmo quadro, com o combo no ponto que a tela mostra. */
function useFoco(forma, lista) {
  React.useEffect(() => {
    const el = forma.current
    if (!el?.svg || !lista.some((f) => f.foco)) return undefined
    const focos = new Map(lista.map((f) => [fotoAte(f.src, 1600), f.foco]))
    const por = (img) => {
      const foco = focos.get(img.getAttribute('href'))
      const m = foco && medirFoto(img.getAttribute('href'))
      if (!m) return
      if (!Array.isArray(m)) { m.then((r) => { if (r && img.isConnected) el.enquadrar() }); return }
      const [x, y, w, h] = ['x', 'y', 'width', 'height'].map((a) => +img.getAttribute(a))
      const alvo = matchMedia('(max-width: 999px)').matches ? [0.57, 0.62] : [0.5, 0.55]
      const escala = Math.max(w / m[0], h / m[1])
      const lado = [m[0] * escala, m[1] * escala]
      const dentro = (ini, vao, tam, f, a) => Math.min(ini, Math.max(ini + vao - tam, ini + vao * a - tam * f))
      img.setAttribute('x', dentro(x, w, lado[0], foco[0], alvo[0]))
      img.setAttribute('y', dentro(y, h, lado[1], foco[1], alvo[1]))
      img.setAttribute('width', lado[0])
      img.setAttribute('height', lado[1])
    }
    const original = el.enquadrar
    el.enquadrar = () => { original.call(el); el.svg.querySelectorAll('image').forEach(por) }
    el.enquadrar()
    /* Troca de foto: a nova nasce com o retângulo da antiga. */
    const troca = new MutationObserver((ms) => { if (ms.some((m) => m.addedNodes.length)) el.enquadrar() })
    troca.observe(el.svg, { childList: true })
    return () => { troca.disconnect(); delete el.enquadrar }
  }, [forma, lista])
}

export function HeroiForma({ id, fotos = [], titulo, lead, acoes, ficha = [], recorte = '.scw-heroi-forma' }) {
  const lista = React.useMemo(() => fotos.filter(Boolean), [fotos])
  /* Cada visita começa numa foto: com vinte combos, quem volta vê outro. */
  const [comeco] = React.useState(() => Math.floor(Math.random() * Math.max(1, lista.length)))
  const { ref, passo, pausado, reduzido, alternar } = useCiclo(lista.length, 4500)
  const foto = lista[(comeco + passo) % Math.max(1, lista.length)]
  /* A próxima já fica baixada, para a troca não esperar a rede. */
  const seguinte = lista[(comeco + passo + 1) % Math.max(1, lista.length)]
  React.useEffect(() => {
    if (reduzido || !seguinte || lista.length < 2) return undefined
    const t = setTimeout(() => { medirFoto(fotoAte(seguinte.src, 1600)) }, 1200)
    return () => clearTimeout(t)
  }, [seguinte, reduzido, lista])
  const forma = React.useRef(null)
  useFoco(forma, lista)
  React.useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    const girar = () => { if (forma.current) forma.current.giro = (window.scrollY / window.innerHeight) * 0.6 }
    window.addEventListener('scroll', girar, { passive: true })
    girar()
    return () => window.removeEventListener('scroll', girar)
  }, [])
  return (
    <section ref={ref} className="scw-abre scw-heroi-forma" data-tela data-mo-fora aria-labelledby={id}>
      {foto && (
        <div className="scw-abre__forma" role="img" aria-label={foto.alt}>
          <scw-forma ref={forma} foto={fotoAte(foto.src, 1600)} recorte={recorte} />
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
