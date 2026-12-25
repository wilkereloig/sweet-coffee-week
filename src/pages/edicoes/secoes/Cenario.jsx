/* O cenário de uma edição: a capa dela inteira, desenhada a partir do tema, com a comida dos combos daquele ano
   (Wilker, 25/12/2026: "para cada edição, uma ilustração, um cenário"). A imagem parada já nasce no lugar e o
   desenho entra por cima, na mesma medida.
   `modo` = lado (computador: de ponta a ponta, texto à esquerda, na parede lisa, e o botão na mesa) · topo (celular: texto em cima, combo embaixo).
   Desenho: docs/manual-marca/motion/edicoes/ · motor: animacoes/cenaGuia.js · imagens: scripts/animacoes/quadros-edicoes.mjs. */
import React from 'react'
import '../../../components/blocos/cenaDesenhada.css'
import IconeSCW from '../../../components/IconeSCW'
import { ligarCena } from '../../../animacoes/cenaGuia'
import { cenarioDaEdicao } from '../../../data/imageLibrary'
import { CORES_EDICAO, RECORTE_EDICAO, enquadraEdicao } from '../../../animacoes/edicoes-quadro.gerado.js'

const LIVRE = -176, LISA = -300 // no desenho: onde começa o que está à direita do título, e até onde a parede é lisa (o texto corrido)
const MESA = 24 // a altura do meio do tampo, onde o botão se apoia
const CHEGOU = 260 // quem só passa pela capa não monta o desenho dela

/* As cores da capa: parede e letra, e o pé, onde a história continua no celular. */
export function coresDaCapa(code) {
  const c = CORES_EDICAO[code]
  return { '--parede': c.parede, '--tinta': `var(--scw-${c.tinta})`, '--pe-cena': c.pe, '--letra-pe': `var(--scw-${c.letra})` }
}

export function Cenario({ code, modo, alt, prioridade }) {
  const caixa = React.useRef(null), motor = React.useRef(null)
  const [aqui, setAqui] = React.useState(false)
  const [toca, setToca] = React.useState(false)
  const [parada, setParada] = React.useState(false)
  const [, , w, h] = RECORTE_EDICAO[modo]

  React.useLayoutEffect(() => {
    const el = caixa.current, [x, y, largo] = RECORTE_EDICAO[modo]
    let medida = '', quadro = 0
    const mede = () => {
      if (!el.clientWidth || !el.clientHeight) return
      const { s, e, t } = enquadraEdicao(el.clientWidth, el.clientHeight, modo)
      const nova = [(x - e) * s, (y - t) * s, largo * s].map((v) => v.toFixed(2))
      if (nova.join() === medida) return
      medida = nova.join()
      /* onde a página põe o título, o texto e o botão da capa */
      if (modo === 'lado') Object.entries({ '--ate': LIVRE - e, '--lisa': LISA - e, '--mesa': MESA - t }).forEach(([nome, v]) => el.closest('.pp-edicoes-capa').style.setProperty(nome, `${Math.round(v * s)}px`))
      nova.forEach((v, i) => el.style.setProperty(['--x', '--y', '--w'][i], `${v}px`))
      motor.current?.refaz()
    }
    mede()
    const ro = new ResizeObserver(() => { cancelAnimationFrame(quadro); quadro = requestAnimationFrame(mede) })
    ro.observe(el)
    let relogio = 0
    const io = new IntersectionObserver((v) => {
      const { isIntersecting: sim } = v.at(-1)
      clearTimeout(relogio)
      relogio = setTimeout(() => setAqui(sim), sim ? CHEGOU : 0)
    }, { threshold: 0.02 })
    io.observe(el)
    return () => { cancelAnimationFrame(quadro); clearTimeout(relogio); ro.disconnect(); io.disconnect() }
  }, [modo])

  React.useEffect(() => {
    if (!aqui) return undefined
    motor.current = ligarCena(caixa.current, {
      importar: () => import('../../../animacoes/edicoes-mundos.gerado.js'),
      criar: (M, svg) => M.mundoEdicao(svg, { id: code, modo }),
      aosPoucos: true, aoTocar: setToca,
    })
    return () => { motor.current?.desliga(); motor.current = null; setToca(false); setParada(false) }
  }, [aqui, code, modo])

  return (
    <div className={`scw-cena pp-edicoes-cenario is-${modo}`}>
      <div ref={caixa} className="scw-cena__quadro" role="img" aria-label={alt}>
        <img src={cenarioDaEdicao(code, modo)} alt="" width={w} height={h} decoding="async" loading={prioridade ? 'eager' : 'lazy'} fetchpriority={prioridade ? 'high' : undefined} />
      </div>
      {toca && (
        <button type="button" className="scw-cena__pausa" aria-label={parada ? 'Continuar a animação' : 'Pausar a animação'} onClick={() => { motor.current?.pausar(!parada); setParada(!parada) }}>
          <IconeSCW nome={parada ? 'play' : 'pausa'} tamanho={20} />
        </button>
      )}
    </div>
  )
}

export default Cenario
