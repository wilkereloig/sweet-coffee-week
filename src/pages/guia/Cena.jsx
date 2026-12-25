/* Uma cena desenhada do Guia: a imagem parada já nasce no lugar e a animação entra por cima,
   na mesma medida (animacoes/guia-quadro). `pc` e `cel` = enquadramento de cada tamanho de
   tela, em objetos fixos do módulo; quem envolve a cena recebe em `--linha` onde passa a borda
   do balcão; `valor` = quantos docinhos há na caixa. A cena da entrada (hoje) troca de cenário e conversa com a
   tela: `aoPassar(i, claro)` diz qual está à vista, `comando.current(v)` manda nela e `passar` = { rotulo, ao } põe um
   botão sobre o desenho: tocar passa ao próximo, arrastar vai e volta. Motor: animacoes/cenaGuia.js. */
import React from 'react'
import IconeSCW from '../../components/IconeSCW'
import { useMidia } from '../../components/blocos/useMidia'
import { ligarCena } from '../../animacoes/cenaGuia'
import { enquadraGuia } from '../../animacoes/guia-quadro.gerado.js'
import { APP } from '../../data/conteudo/guiaApp'
import { RECORTE } from './recortes'
import { semMovimento } from './nucleo'

const DESENHO = { hoje: 'hojeGuia', carimbo: 'carimboGuia', pedido: 'pedidoGuia', guardar: 'guardarGuia', saiu: 'saiuGuia' }
const PADRAO = {}

export function Cena({ nome, alt, pc = PADRAO, cel = PADRAO, valor, aoPassar, comando, passar }) {
  const caixa = React.useRef(null)
  const motor = React.useRef(null)
  const quantos = React.useRef(valor)
  const [tocando, setTocando] = React.useState(false)
  const [parada, setParada] = React.useState(false)
  const [desistiu, setDesistiu] = React.useState(false)
  const [viva, setViva] = React.useState(false)
  const passa = React.useRef(aoPassar)
  const dedo = React.useRef(null)
  const lado = useMidia('(min-width: 901px)') ? 'pc' : 'cel'
  const opcoes = lado === 'pc' ? pc : cel
  quantos.current = valor
  passa.current = aoPassar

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
      criar: (M, svg) => M[DESENHO[nome]](svg, { ...opcoes, n: quantos.current, calmo: semMovimento(), avisa: (i, claro) => passa.current?.(i, claro) }),
      aoTocar: (sim) => { setTocando(sim); if (sim) { setViva(true); if (quantos.current !== undefined) motor.current?.valor(quantos.current) } },
      aoDesistir: () => setDesistiu(true),
    })
    return () => { cancelAnimationFrame(quadro); ro.disconnect(); motor.current?.desliga(); motor.current = null; setTocando(false); setParada(false); setViva(false) }
  }, [nome, lado, opcoes])

  React.useEffect(() => { if (valor !== undefined) motor.current?.valor(valor) }, [valor])
  React.useEffect(() => {
    if (!comando) return undefined
    comando.current = (v) => motor.current?.valor(v)
    return () => { comando.current = null }
  }, [comando])

  const pausa = (sim) => { motor.current?.pausar(sim); setParada(sim) }
  const anda = (passo) => { if (parada) pausa(false); passar.ao(); motor.current?.valor({ passo }) }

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
      {passar && viva && (
        <button type="button" className="gd-cena__passa" aria-label={passar.rotulo}
          onPointerDown={(e) => { dedo.current = e.clientX }}
          onPointerUp={(e) => { const d = e.clientX - (dedo.current ?? e.clientX); dedo.current = null; anda(d > 20 ? -1 : 1) }}
          onPointerCancel={() => { dedo.current = null }}
          onClick={(e) => { if (e.detail === 0) anda(1) }} />
      )}
      {tocando && (
        <button type="button" className="gd-pausa gd-cena__pausa" aria-label={parada ? APP.tocar : APP.pausar} onClick={() => pausa(!parada)}>
          <IconeSCW nome={parada ? 'play' : 'pausa'} tamanho={20} />
        </button>
      )}
    </div>
  )
}

export default Cena
