/* Uma cena desenhada do Guia: a imagem parada já nasce no lugar e a animação entra por cima,
   na mesma medida (animacoes/guia-quadro). `pc` e `cel` = enquadramento de cada tamanho de
   tela, em objetos fixos do módulo; quem envolve a cena recebe em `--linha` onde passa a borda
   do balcão; `valor` = quantos docinhos há na caixa. Motor: animacoes/cenaGuia.js. */
import React from 'react'
import IconeSCW from '../../components/IconeSCW'
import { useMidia } from '../../components/blocos/useMidia'
import { ligarCena } from '../../animacoes/cenaGuia'
import { enquadraGuia } from '../../animacoes/guia-quadro.gerado.js'
import { APP } from '../../data/conteudo/guiaApp'
import { RECORTE } from './recortes'

const DESENHO = { carimbo: 'carimboGuia', pedido: 'pedidoGuia', guardar: 'guardarGuia', saiu: 'saiuGuia' }
const PADRAO = {}

export function Cena({ nome, alt, pc = PADRAO, cel = PADRAO, valor = 0 }) {
  const caixa = React.useRef(null)
  const motor = React.useRef(null)
  const quantos = React.useRef(valor)
  const [tocando, setTocando] = React.useState(false)
  const [parada, setParada] = React.useState(false)
  const [desistiu, setDesistiu] = React.useState(false)
  const lado = useMidia('(min-width: 901px)') ? 'pc' : 'cel'
  const opcoes = lado === 'pc' ? pc : cel
  quantos.current = valor

  React.useLayoutEffect(() => {
    const el = caixa.current
    const [x, y, w] = RECORTE[lado]
    let medida = ''
    const mede = () => {
      if (!el.clientWidth || !el.clientHeight) return
      const { s, e, t, linha } = enquadraGuia(nome, el.clientWidth, el.clientHeight, opcoes)
      const nova = [(x - e) * s, (y - t) * s, w * s, linha].map((v) => v.toFixed(2))
      if (nova.join() === medida) return
      medida = nova.join()
      nova.slice(0, 3).forEach((v, i) => el.style.setProperty(['--x', '--y', '--w'][i], `${v}px`))
      el.parentElement.parentElement.style.setProperty('--linha', `${nova[3]}px`)
      motor.current?.refaz()
    }
    mede()
    let quadro = 0
    const ro = new ResizeObserver(() => { cancelAnimationFrame(quadro); quadro = requestAnimationFrame(mede) })
    ro.observe(el)
    motor.current = ligarCena(el, {
      importar: () => import('../../animacoes/guia-cenas.gerado.js'),
      criar: (M, svg) => M[DESENHO[nome]](svg, { ...opcoes, n: quantos.current }),
      aoTocar: (sim) => { setTocando(sim); if (sim) motor.current?.valor(quantos.current) },
      aoDesistir: () => setDesistiu(true),
    })
    return () => { cancelAnimationFrame(quadro); ro.disconnect(); motor.current?.desliga(); motor.current = null; setTocando(false); setParada(false) }
  }, [nome, lado, opcoes])

  React.useEffect(() => { motor.current?.valor(valor) }, [valor])

  const [, , w, h] = RECORTE[lado]
  const foto = `/images/guia/app/${nome}-${lado}`
  const fim = nome === 'guardar' ? foto : `${foto}-fim`
  return (
    <div className="gd-cena">
      <div ref={caixa} className="gd-cena__quadro" role="img" aria-label={alt}>
        <picture key={lado}>
          <source media="(prefers-reduced-motion: reduce)" srcSet={`${fim}.webp`} />
          <img src={`${desistiu ? fim : foto}.webp`} alt="" width={w} height={h} decoding="async" />
        </picture>
      </div>
      {tocando && (
        <button type="button" className="gd-pausa gd-cena__pausa" aria-label={parada ? APP.tocar : APP.pausar} onClick={() => { motor.current?.pausar(!parada); setParada(!parada) }}>
          <IconeSCW nome={parada ? 'play' : 'pausa'} tamanho={20} />
        </button>
      )}
    </div>
  )
}

export default Cena
