/* Uma cena desenhada no meio da página, sem iframe (Wilker, 25/12/2026). A cor de fundo da cena já está na
   tela; o desenho é montado em partes quando ela chega perto e a história começa com um bom pedaço à vista.
   Fora da tela, para. Com movimento reduzido, economia de dados ou aparelho lento, o desenho entra parado
   no último quadro. Ocupa o elemento que a envolve (que precisa de `position` e altura).

   <CenaDesenhada nome="balcao" titulo="..." params={{ passo: 1 }} onAviso={(d) => ...} />
   nome     balcao · bilhete · bandeja · bolo · painel · orla (rodapé) · encontro (Quero participar)
   titulo   texto para o leitor de tela; sem ele, a cena é enfeite
   params   balcao { passo: 1 a 4 } (um momento só) · bilhete { cor: '01AFCC' | 'FDBB1A' | 'FEF0DD' } · bolo { n: 0 a 10 } · painel { quem: 'organizacao' | 'marca' }
            orla { marco: careca · forte · farol · arena · ponte · jangada · dunas } (um por página, em casca/index.jsx)
            encontro { a, b: 'x,y,larg,alt' } (o lugar de cada pessoa, em px), c: altura livre em cima do balcão
   onPronta o desenho entrou na tela
   onAviso  só no balcao: { passo, passos, legenda, livre, modo }, para a legenda ficar no lugar certo

   Desenho: docs/manual-marca/motion/cenas-site/ (npm run animacoes). Motor: animacoes/cenaGuia.js. */
import React from 'react'
import './cenaDesenhada.css'
import IconeSCW from '../IconeSCW'
import { ligarCena } from '../../animacoes/cenaGuia'

const CENAS = {
  balcao: () => import('../../animacoes/cena-balcao.gerado.js'),
  bilhete: () => import('../../animacoes/cena-bilhete.gerado.js'),
  bandeja: () => import('../../animacoes/cena-bandeja.gerado.js'),
  bolo: () => import('../../animacoes/cena-bolo.gerado.js'),
  painel: () => import('../../animacoes/cena-painel.gerado.js'),
  orla: () => import('../../animacoes/cena-orla.gerado.js'),
  encontro: () => import('../../animacoes/cena-encontro.gerado.js'),
}
const NENHUM = {}

export function CenaDesenhada({ nome, titulo = '', className = '', params = NENHUM, onPronta, onAviso }) {
  const caixa = React.useRef(null), motor = React.useRef(null), avisos = React.useRef({})
  const [perto, setPerto] = React.useState(false)
  const [emPe, setEmPe] = React.useState(null) // o balcão muda de desenho quando a cena fica mais alta que larga
  const [toca, setToca] = React.useState(false)
  const [parada, setParada] = React.useState(false)
  avisos.current = { onPronta, onAviso }
  const chave = JSON.stringify(params)

  React.useEffect(() => {
    const o = new IntersectionObserver((e) => { if (e.some((x) => x.isIntersecting)) { setPerto(true); o.disconnect() } }, { rootMargin: '60% 0px' })
    o.observe(caixa.current)
    return () => o.disconnect()
  }, [])

  React.useLayoutEffect(() => {
    const el = caixa.current
    let w = 0, h = 0
    const mede = () => {
      const [l, a] = [el.clientWidth, el.clientHeight]
      if (!l || !a || (l === w && Math.abs(a - h) < 2)) return
      w = l; h = a
      setEmPe(l / a <= 1.18)
      motor.current?.refaz()
    }
    mede()
    const o = new ResizeObserver(mede)
    o.observe(el)
    return () => o.disconnect()
  }, [])

  React.useEffect(() => {
    if (!perto || emPe === null) return undefined
    const valores = JSON.parse(chave)
    motor.current = ligarCena(caixa.current, {
      importar: CENAS[nome], soDesenho: true, aoTocar: setToca,
      criar: (M, svg) => {
        const cena = M.criar(svg, { get: (k) => (valores[k] == null ? null : String(valores[k])) })
        cena.B.avisa = (d) => avisos.current.onAviso?.(d)
        return { ...cena, pronta: () => avisos.current.onPronta?.() }
      },
    })
    return () => { motor.current?.desliga(); motor.current = null; setToca(false); setParada(false) }
  }, [nome, chave, perto, emPe])

  return (
    <div className={`scw-cena scw-cena--${nome} ${className}`.trim()} style={params.cor ? { '--cena': `#${params.cor}` } : undefined}>
      <div ref={caixa} className="scw-cena__quadro" {...(titulo ? { role: 'img', 'aria-label': titulo } : { 'aria-hidden': true })} />
      {toca && (
        <button type="button" className="scw-cena__pausa" aria-label={parada ? 'Continuar a animação' : 'Pausar a animação'} onClick={() => { motor.current?.pausar(!parada); setParada(!parada) }}>
          <IconeSCW nome={parada ? 'play' : 'pausa'} tamanho={20} />
        </button>
      )}
    </div>
  )
}

export default CenaDesenhada
