/* A abertura desenhada, usada na Home e em Quero participar (Wilker, 25/12/2026):
   uma cena só, de ponta a ponta. A mesa cruza a tela, o título fica no céu e os botões, na toalha.
   Quem diz onde fica cada coisa é `postura`, a mesma conta do desenho: o texto da página e a
   cena caem sempre no mesmo lugar. Motor: animacoes/aberturas.js. CSS: .scw-cenario, em scw-blocos.css.

   const { quadro, P, medidas, cena, pausa, olhar } = useAbertura('servida', 'texto para o leitor de tela', historia)
   historia  a rolagem conduz: o quadro fica preso numa seção mais alta e as frases são [data-frase] (animacoes/historia.js).
             O bolo cai em imagem assim que a página abre; o desenho, que demora a montar, continua dele
   quadro  ref do elemento que tem o tamanho da cena
   P       as medidas em px, ou null antes da primeira conta; `medidas` = as mesmas em variáveis de CSS
   cena    o desenho, para pôr dentro do quadro; `pausa` = o botão, ou null quando não há o que pausar */
import React from 'react'
import IconeSCW from '../IconeSCW'
import { postura } from '../../animacoes/hero-postura.gerado.js'
import { abrirNoSelo, ligarAbertura } from '../../animacoes/aberturas'
import { BOLO_ABERTURA, cenaAbertura } from '../../data/imageLibrary'

const VERSAO = { servida: 'a', historia: 'h', sentados: 'b' }

/* A barra da toalha, na onda do selo (passo 76 e fundo 11, na escala e na origem da cena), e o fio creme. */
function Barra({ P }) {
  const n = (v) => v.toFixed(2), passo = 76 * P.s, fundo = 11 * P.s, ini = (P.cx % passo) - passo
  const onda = (y) => {
    let d = `M${n(ini)} ${n(y)}`
    for (let x = ini; x < P.w; x += passo) d += `C${n(x + 0.1825 * passo)} ${n(y)} ${n(x + 0.3175 * passo)} ${n(y + fundo)} ${n(x + passo / 2)} ${n(y + fundo)}S${n(x + 0.8175 * passo)} ${n(y)} ${n(x + passo)} ${n(y)}`
    return d
  }
  return (
    <svg className="scw-cenario__barra" aria-hidden="true">
      <path className="scw-cenario__fio" d={onda(P.barra - 26 * P.s)} strokeWidth={5 * P.s} />
      <path d={`${onda(P.barra)}V${n(P.h + 80)}H${n(ini)}Z`} />
    </svg>
  )
}

export function useAbertura(nome, rotulo, historia = false) {
  const versao = VERSAO[historia ? 'historia' : nome]
  const quadro = React.useRef(null), caixa = React.useRef(null), motor = React.useRef(null), selo = React.useRef(null)
  const [P, setP] = React.useState(null)
  const [toca, setToca] = React.useState(false)
  const [parada, setParada] = React.useState(false)
  const [fixa, setFixa] = React.useState(false)
  const [veio, setVeio] = React.useState(false)
  const [caiu] = React.useState(() => { let pronto; const p = new Promise((r) => { pronto = r }); return { p, pronto } })

  React.useLayoutEffect(() => {
    const el = quadro.current
    const mede = () => {
      const w = el.clientWidth, h = el.clientHeight
      if (w && h) setP((a) => (a && a.w === w && a.h === h ? a : { ...postura(versao, w, h), w, h }))
    }
    mede()
    const { cx, chao, s } = postura(versao, el.clientWidth, el.clientHeight)
    const abrindo = abrirNoSelo(el, cx, chao - 140 * s)
    if (abrindo) { selo.current = abrindo; el.dataset.selo = '' }
    const o = new ResizeObserver(mede)
    o.observe(el)
    return () => o.disconnect()
  }, [versao])

  React.useEffect(() => {
    const tarde = setTimeout(caiu.pronto, 5000) // a imagem não veio: o desenho entra assim mesmo
    motor.current = ligarAbertura(caixa.current, nome, { aoTocar: setToca, aoDesistir: () => setFixa(true) }, historia ? caiu.p : selo.current, historia ? quadro.current : undefined)
    return () => { clearTimeout(tarde); motor.current.desliga(); motor.current = null; setToca(false); setParada(false) }
  }, [nome, historia, caiu])
  React.useEffect(() => { motor.current?.refaz() }, [P])

  const medidas = P ? { '--s': P.s, ...Object.fromEntries(['g', 'f', 'mesa', 'base', 'acao', 'barra', 'cx', 'chao', 'cad'].filter((k) => P[k]).map((k) => [`--${k}`, `${P[k]}px`])) } : undefined
  const foto = fixa && P && cenaAbertura(nome, P.pc ? 'pc' : 'cel'), lugar = (f) => ({ left: P.cx + f.x * P.s, top: P.chao + f.y * P.s, width: f.w * P.s })
  return {
    quadro, P, medidas,
    olhar: (v) => motor.current?.olhar(v),
    cena: (
      <div ref={caixa} className={`scw-cenario scw-cenario--${nome}`} role="img" aria-label={rotulo} data-parada={fixa || undefined}>
        {P && <Barra P={P} />}
        {historia && P && (
          <span className="scw-cenario__bolo" data-veio={veio || undefined}>
            {!foto && <i />}
            <img src={BOLO_ABERTURA.src} alt="" fetchpriority="high" onLoad={() => setVeio(true)} onError={caiu.pronto} onAnimationEnd={caiu.pronto} style={lugar(BOLO_ABERTURA)} />
          </span>
        )}
        {foto && <img src={foto.src} alt="" style={lugar(foto)} />}
      </div>
    ),
    pausa: toca ? (
      <button type="button" className="scw-cenario__pausa" aria-label={parada ? 'Continuar a animação' : 'Pausar a animação'} onClick={() => { motor.current?.pausar(!parada); setParada(!parada) }}>
        <IconeSCW nome={parada ? 'play' : 'pausa'} tamanho={20} />
      </button>
    ) : null,
  }
}
