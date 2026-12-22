import React from 'react'
import { Botao } from '../../../components/Botao'
import { FotoAcervo } from '../../../components/FotoAcervo'
import { PAGINA } from '../../../data/conteudo/edicoes'
import { EDICOES, detalhe, identificacao } from '../acervo'
import { Regua } from './Regua'

/*
 * LINHA DO TEMPO — a página inteira é a linha: abertura, as 17 edições da
 * estreia à mais recente, e o fecho (Wilker, 22/12/2026).
 *
 * Computador ("palco"): a tela fica presa e a rolagem comum da página anda o
 * tempo para o lado. Celular, movimento reduzido e janela baixa ("faixa"): a
 * mesma linha é uma faixa nativa, que anda com o dedo.
 *
 * Só anda por escolha de quem lê: nada troca sozinho, nada captura teclado.
 * O foco do teclado numa edição fora da tela leva a linha até ela.
 */
const H = PAGINA.heroi
const T = PAGINA.linha
const F = PAGINA.chamada
const LEITURA = 0.35          // ponto da janela que decide qual edição está aberta
const RITMO = 0.62            // quanto da distância lateral a rolagem gasta
const PALCO = '(min-width: 1001px) and (min-height: 600px) and (prefers-reduced-motion: no-preference)'
const ULTIMA = EDICOES[EDICOES.length - 1]
const CAPITULOS = EDICOES.map((e) => ({ ...e, lead: detalhe(e.code).narrativa.lead }))
const prende = (v, a, b) => Math.min(b, Math.max(a, v))

export function LinhaDoTempo({ abrir, ir, voltarPara }) {
  const [palco, setPalco] = React.useState(() => matchMedia(PALCO).matches)
  const [atual, setAtual] = React.useState(null)
  const [perto, setPerto] = React.useState(voltarPara ? EDICOES.findIndex((e) => e.code === voltarPara) : 0)
  const secao = React.useRef(null)
  const janela = React.useRef(null)
  const fita = React.useRef(null)
  const regua = React.useRef(null)

  React.useEffect(() => {
    const m = matchMedia(PALCO)
    const troca = () => setPalco(m.matches)
    m.addEventListener('change', troca)
    return () => m.removeEventListener('change', troca)
  }, [])

  const passos = () => [...fita.current.querySelectorAll('[data-edicao]')]
  const sobra = () => fita.current.scrollWidth - janela.current.clientWidth

  /* Leva a linha até a edição `i` (-1 = abertura). */
  const levar = React.useCallback((i, suave = true) => {
    const alvo = i < 0 ? 0 : passos()[i].offsetLeft
    const x = prende(alvo, 0, sobra())
    const behavior = suave && !matchMedia('(prefers-reduced-motion: reduce)').matches ? 'smooth' : 'instant'
    if (palco) window.scrollTo({ top: secao.current.offsetTop + x * RITMO, behavior })
    else janela.current.scrollTo({ left: x, behavior })
  }, [palco])

  React.useLayoutEffect(() => {
    let quadro = 0
    const s = secao.current
    const j = janela.current
    const f = fita.current
    const medir = () => {
      s.style.height = palco ? `${j.offsetHeight + sobra() * RITMO + regua.current.offsetHeight}px` : ''
      if (!palco) f.style.translate = ''
      andar()
    }
    const andar = () => {
      quadro = 0
      const total = sobra()
      const x = palco ? prende((window.scrollY - s.offsetTop) / RITMO, 0, total) : j.scrollLeft
      if (palco) f.style.translate = `${-x}px 0`
      const itens = passos()
      const larg = itens[0].offsetWidth
      const folga = (j.clientWidth * LEITURA) / larg
      const lugar = (x - itens[0].offsetLeft) / larg + folga
      const n = prende(Math.floor(lugar), -1, itens.length - 1)
      /* A foto corre um pouco mais devagar que a linha. */
      if (palco) itens.forEach((el, k) => { if (Math.abs(lugar - folga - k) < 1.6) el.style.setProperty('--desvio', prende(lugar - folga - k, -1, 1).toFixed(3)) })
      regua.current.style.setProperty('--p', prende((lugar - folga) / (itens.length - 1), 0, 1).toFixed(4))
      setAtual(n < 0 ? null : EDICOES[n].code)
      setPerto(Math.max(0, n))
    }
    const pedir = () => { if (!quadro) quadro = requestAnimationFrame(andar) }
    const obs = new ResizeObserver(medir)
    obs.observe(j)
    obs.observe(f)
    medir()
    const fonte = palco ? window : j
    fonte.addEventListener('scroll', pedir, { passive: true })
    return () => { obs.disconnect(); fonte.removeEventListener('scroll', pedir); cancelAnimationFrame(quadro) }
  }, [palco])

  /* Voltando de uma edição: a linha reabre nela, com o foco no nome. Duas
     voltas de quadro, porque o roteador ainda rola a página ao topo. */
  React.useEffect(() => {
    if (!voltarPara) return undefined
    const i = EDICOES.findIndex((e) => e.code === voltarPara)
    let vivo = true
    requestAnimationFrame(() => requestAnimationFrame(() => {
      if (!vivo || i < 0) return
      levar(i, false)
      document.querySelector(`#ed-${CSS.escape(voltarPara)} h2`)?.focus({ preventScroll: true })
    }))
    return () => { vivo = false }
  }, [])

  const irPara = (code, i) => (e) => {
    e.preventDefault()
    levar(i)
    document.querySelector(`#ed-${CSS.escape(code)} h2`)?.focus({ preventScroll: true })
  }
  const aoFocar = (e) => {
    if (!palco || !e.target.matches(':focus-visible') || e.target.tagName === 'H2') return
    const el = e.target.closest('[data-edicao]')
    if (el) levar(passos().indexOf(el))
    else if (e.target.closest('.ed-abre')) levar(-1)
    else if (e.target.closest('.ed-fecho')) levar(EDICOES.length - 1)
  }

  return (
    <section ref={secao} className="ed-linha" data-modo={palco ? 'palco' : 'faixa'} aria-labelledby="ed-titulo">
      <div className="ed-linha__preso">
        <div className="ed-linha__janela" ref={janela}>
          <div className="ed-linha__fita" ref={fita} onFocus={aoFocar}>
            <header className="ed-abre">
              <h1 id="ed-titulo" className="scw-h1">{H.titulo[0]}<em>{H.titulo[1]}</em>{H.titulo[2]}</h1>
              <p>{H.lead}</p>
              <div className="ed-abre__acoes">
                <Botao desenho="edicao" className="d-edicoes" href={`/edicoes/${EDICOES[0].code}`} onClick={irPara(EDICOES[0].code, 0)}>{H.comecar}</Botao>
                <Botao desenho="seta-direita" claro href={`/edicoes/${ULTIMA.code}`} onClick={irPara(ULTIMA.code, EDICOES.length - 1)}>{H.ultima(ULTIMA.tema)}</Botao>
              </div>
            </header>
            <ol className="ed-passos">
              {CAPITULOS.map((c, i) => (
                <li key={c.code} id={`ed-${c.code}`} data-edicao={c.code} className="ed-passo">
                  <a className="ed-passo__foto" href={`/edicoes/${c.code}`} onClick={abrir(c.code)} tabIndex={-1} aria-hidden="true">
                    {Math.abs(i - perto) <= 2 && <FotoAcervo foto={c.capa} papel="cheia" prioridade alt="" />}
                  </a>
                  <div className="ed-passo__texto">
                    <p className="ed-passo__ano"><b>{c.ano}</b><span>{identificacao(c)}</span></p>
                    <div className="ed-passo__nome">
                      {c.marca.logo && <img src={c.marca.logo} alt="" loading="lazy" decoding="async" />}
                      <h2 tabIndex={-1}>{c.tema}</h2>
                    </div>
                    <p className="ed-passo__lead">{c.lead}</p>
                    <p className="ed-passo__ficha">{c.periodo}{c.n != null ? ` · ${T.marcas(c.n)}` : ''}</p>
                    <Botao desenho="edicao" className="d-edicoes" href={`/edicoes/${c.code}`} onClick={abrir(c.code)} aria-label={T.ver(c.tema)}>{T.entrar}</Botao>
                  </div>
                </li>
              ))}
            </ol>
            <div className="ed-fecho">
              <h2 className="scw-h1">{F.titulo}</h2>
              <Botao desenho="loja" claro href="/participar" onClick={ir('/participar')}>{F.acao}</Botao>
            </div>
          </div>
        </div>
        <Regua ref={regua} atual={atual} ir={irPara} />
      </div>
    </section>
  )
}

export default LinhaDoTempo
