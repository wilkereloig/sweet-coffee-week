/* A mesa do jogo: a Tina e o bolo que cresce uma camada por acerto (Wilker, 25/12/2026: "planejar melhor a página inteira").
   A imagem parada já nasce no lugar e o desenho entra por cima, na mesma medida. `--livre` = até onde vai o lado da pergunta.
   Desenho: docs/manual-marca/motion/cenas-site/bolo.js · motor: animacoes/cenaGuia.js · imagens: scripts/animacoes/quadros-curiosidades.mjs. */
import React from 'react'
import '../../components/blocos/cenaDesenhada.css'
import IconeSCW from '../../components/IconeSCW'
import { ligarCena } from '../../animacoes/cenaGuia'
import { POS_BOLO, RECORTE_BOLO, quadroBolo } from '../../animacoes/bolo-quadro.gerado.js'
import { mesaDoBolo } from '../../data/imageLibrary'

export function Mesa({ certas, erradas, fim, alt, celular }) {
  const caixa = React.useRef(null), motor = React.useRef(null), agora = React.useRef(null)
  agora.current = { certas, erradas, fim }
  const [toca, setToca] = React.useState(false)
  const [parada, setParada] = React.useState(false)
  const modo = celular ? 'faixa' : 'lado'
  const [, , w, h] = RECORTE_BOLO[modo]

  React.useLayoutEffect(() => {
    const el = caixa.current, [x, y, largo] = RECORTE_BOLO[modo]
    let medida = '', quadro = 0
    const mede = () => {
      if (!el.clientWidth || !el.clientHeight) return
      const P = quadroBolo(el.clientWidth, el.clientHeight, celular)
      const nova = [P.cx + x * P.s, P.cy + y * P.s, largo * P.s].map((v) => v.toFixed(2))
      if (nova.join() === medida) return
      medida = nova.join()
      nova.forEach((v, i) => el.style.setProperty(['--x', '--y', '--w'][i], `${v}px`))
      el.style.setProperty('--tampo', `${Math.round(el.clientHeight - P.cy - POS_BOLO.atras * P.s)}px`) // a pausa fica acima do balcão, longe da xícara
      el.closest('section').style.setProperty('--livre', `${Math.round(P.livre)}px`)
      motor.current?.refaz()
    }
    mede()
    const o = new ResizeObserver(() => { cancelAnimationFrame(quadro); quadro = requestAnimationFrame(mede) })
    o.observe(el)
    return () => { cancelAnimationFrame(quadro); o.disconnect() }
  }, [modo, celular])

  React.useEffect(() => { motor.current?.valor(agora.current) }, [certas, erradas, fim])

  React.useEffect(() => {
    motor.current = ligarCena(caixa.current, {
      importar: () => import('../../animacoes/cena-bolo.gerado.js'),
      criar: (M, svg) => {
        const c = M.criar(svg, { get: (k) => (k === 'faixa' && celular ? '1' : null) }), pronta = c.pronta
        /* Quem respondeu antes de o desenho chegar já encontra as camadas no lugar. */
        c.pronta = function () { c.valor(agora.current, 0, true); pronta.call(c) }
        return c
      },
      jaNaTela: true, aoTocar: setToca,
    })
    return () => { motor.current?.desliga(); motor.current = null; setToca(false); setParada(false) }
  }, [celular])

  return (
    <div className="scw-cena scw-cena--bolo pp-cur-mesa">
      <div ref={caixa} className="scw-cena__quadro" role="img" aria-label={alt}>
        <img src={mesaDoBolo(modo)} alt="" width={w} height={h} decoding="async" fetchpriority="high" />
      </div>
      {toca && (
        <button type="button" className="scw-cena__pausa" aria-label={parada ? 'Continuar a animação' : 'Pausar a animação'} onClick={() => { motor.current?.pausar(!parada); setParada(!parada) }}>
          <IconeSCW nome={parada ? 'play' : 'pausa'} tamanho={20} />
        </button>
      )}
    </div>
  )
}

export default Mesa
