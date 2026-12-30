/* A abertura do Guia (24/12/2026): uma cena só, do título ao balcão, onde ficam o
   texto e os botões. Quem diz onde fica cada coisa é `posturaProva`, a mesma conta do
   desenho: título, imagem parada e animação caem sempre no mesmo lugar.
   Motor: animacoes/provaGuia.js. CSS: styles/scw-guia-breve.css. */
import React from 'react'
import IconeSCW from '../../components/IconeSCW'
import { useMidia } from '../../components/blocos/useMidia'
import { posturaProva, QUADRO_PROVA } from '../../animacoes/guia-postura.gerado.js'
import { ligarProva } from '../../animacoes/provaGuia'
import { cenaGuia } from '../../data/imageLibrary'
import { BREVE as T } from '../../data/conteudo/guia'
import { LogoGuia } from './Logo'

const folga = (largura) => (largura > 600 ? 106 : 66) // no celular e no tablet, respiro do texto no balcão (em cima e embaixo) e a onda da borda

export function Abertura({ children }) {
  const secao = React.useRef(null)
  const cena = React.useRef(null)
  const acao = React.useRef(null)
  const motor = React.useRef(null)
  const [tocando, setTocando] = React.useState(false)
  const [parada, setParada] = React.useState(false)
  const lado = useMidia('(min-width: 901px)') ? 'pc' : 'cel'

  React.useLayoutEffect(() => {
    const alturaAcao = () => acao.current.offsetHeight + folga(cena.current.clientWidth)
    let medida = ''
    const mede = () => {
      if (!cena.current) return
      const P = posturaProva(cena.current.clientWidth, cena.current.clientHeight, alturaAcao())
      const nova = [P.mesa, P.barra, P.g, P.f1, P.cx, P.s].map((v) => v.toFixed(3)).join()
      if (nova === medida) return
      medida = nova
      const s = secao.current.style
      for (const k of ['mesa', 'barra', 'g', 'f1', 'cx']) s.setProperty(`--${k}`, `${P[k]}px`)
      s.setProperty('--s', P.s)
      secao.current.dataset.linhas = P.linhas || 3
      motor.current?.refaz()
    }
    mede()
    let quadro = 0
    const ro = new ResizeObserver(() => { cancelAnimationFrame(quadro); quadro = requestAnimationFrame(mede) })
    ro.observe(cena.current)
    ro.observe(acao.current)
    motor.current = ligarProva(cena.current, { acao: alturaAcao, aoTocar: setTocando })
    return () => { cancelAnimationFrame(quadro); ro.disconnect(); motor.current?.desliga(); motor.current = null; setTocando(false); setParada(false) }
  }, [lado])

  const alternar = () => { motor.current?.pausar(!parada); setParada(!parada) }
  const [x, y, w, h] = QUADRO_PROVA[lado]
  const foto = cenaGuia(lado)
  return (
    <section ref={secao} className="gb-abre" data-tela="" aria-labelledby="gb-titulo" data-mo-fora>
      <div ref={cena} className="gb-cena" role="img" aria-label={T.cena}>
        <i className="gb-cena__balcao" />
        <picture key={lado}>
          <source media="(prefers-reduced-motion: reduce)" srcSet={foto.fim} />
          <img src={foto.src} alt="" width={w} height={h} style={{ '--x': `${x}px`, '--y': `${y}px`, '--w': `${w}px` }} fetchpriority="high" decoding="async" />
        </picture>
      </div>
      <LogoGuia className="gb-logo" />
      <h1 id="gb-titulo" className="scw-h1">{T.titulo.map((linha) => <span key={linha}>{linha} </span>)}</h1>
      <div className="gb-abre__balcao"><div ref={acao} className="gb-abre__acao">{children}</div></div>
      {tocando && <button type="button" className="gb-abre__pausa" aria-label={parada ? T.tocar : T.pausar} onClick={alternar}><IconeSCW nome={parada ? 'play' : 'pausa'} tamanho={20} /></button>}
    </section>
  )
}

export default Abertura
