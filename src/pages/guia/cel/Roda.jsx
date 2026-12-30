/* A roda do celular: uma rosquinha que funciona como bússola. A agulha fica parada, apontando para cima, e quem gira é a
   rosquinha, com o dedo ou sozinha, no passo dos cenários. Tocar num desenho traz ele para a agulha; o botão do meio abre a lista.
   Por dentro são botões de rádio: as setas do teclado e o leitor de tela funcionam. Deslizar de lado gira; para cima e
   para baixo, a página rola (touch-action: pan-y). */
import React from 'react'
import IconeSCW from '../../../components/IconeSCW'
import { CHOCO, DET } from '../partes'

const CREME = '#FEF0DD', AMARELO = '#FDBB1A'
const ASSADA = 'color-mix(in srgb, var(--scw-amarelo) 74%, var(--scw-laranja))', SOMBRA = 'color-mix(in srgb, var(--scw-amarelo) 34%, var(--scw-laranja))'
/** Contorno de cobertura: um círculo com beira irregular, igual em toda visita. */
function beira(raio, altura) {
  const P = Array.from({ length: 60 }, (_, i) => {
    const t = (i / 60) * 2 * Math.PI, r = raio + altura * (0.6 * Math.sin(9 * t + 0.7) + 0.4 * Math.sin(5 * t + 2.1))
    return [r * Math.cos(t), r * Math.sin(t)]
  })
  const meio = (a, b) => `${((a[0] + b[0]) / 2).toFixed(1)} ${((a[1] + b[1]) / 2).toFixed(1)}`
  return `M${meio(P.at(-1), P[0])}${P.map((p, i) => `Q${p[0].toFixed(1)} ${p[1].toFixed(1)} ${meio(p, P[(i + 1) % 60])}`).join('')}Z`
}
const anel = (r) => `M${-r} 0A${r} ${r} 0 0 1 ${r} 0A${r} ${r} 0 0 1 ${-r} 0Z`
const MASSA = anel(100) + anel(40)
const GLACE = beira(93.4, 2.4) + beira(47.4, 1.9)
const CORES = ['magenta', 'laranja', 'ciano', 'magenta', 'roxo', 'laranja']

export function Roda({ itens, frente, aoEscolher, aoAbrir, nome, children }) {
  const n = itens.length, passo = 360 / n
  const caixa = React.useRef(null)
  const a = React.useRef(-frente * passo)
  const dedo = React.useRef(null)
  const [naMao, setNaMao] = React.useState(null) // o item na agulha enquanto o dedo gira e até o cenário chegar
  const grupo = React.useId()
  const atual = naMao ?? frente

  const gira = (g) => { a.current = g; caixa.current.style.setProperty('--a', g.toFixed(2)) }
  const giraAte = React.useCallback((i) => { const alvo = -i * passo; gira(alvo + Math.round((a.current - alvo) / 360) * 360) }, [passo])
  React.useLayoutEffect(() => { if (!dedo.current) { giraAte(frente); setNaMao(null) } }, [frente, giraAte])
  const naAgulha = (g) => ((Math.round(-g / passo) % n) + n) % n
  const angulo = (e) => { const r = caixa.current.getBoundingClientRect(); return (Math.atan2(e.clientY - r.top - r.height / 2, e.clientX - r.left - r.width / 2) * 180) / Math.PI }
  const escolher = (i) => { giraAte(i); setNaMao(i); aoEscolher(i) }

  const pegar = (e) => { if (e.isPrimary) dedo.current = { antes: angulo(e), x: e.clientX, y: e.clientY, t: e.timeStamp, v: 0, i: atual, girou: false } }
  const mover = (e) => {
    const d = dedo.current
    if (!d) return
    if (!d.girou) {
      if (Math.hypot(e.clientX - d.x, e.clientY - d.y) < 8) return
      d.girou = true
      d.antes = angulo(e)
      caixa.current.setPointerCapture(e.pointerId)
      caixa.current.dataset.arrasta = ''
    }
    const agora = angulo(e), passou = ((agora - d.antes + 540) % 360) - 180, tempo = Math.max(1, e.timeStamp - d.t)
    d.v = 0.6 * d.v + 0.4 * (passou / tempo)
    d.antes = agora; d.t = e.timeStamp
    gira(a.current + passou)
    const i = naAgulha(a.current)
    if (i !== d.i) { d.i = i; setNaMao(i); navigator.vibrate?.(6) }
  }
  const soltar = () => {
    const d = dedo.current
    dedo.current = null
    if (!d?.girou) return
    delete caixa.current.dataset.arrasta
    caixa.current.dataset.girou = '' // o toque que termina o giro não conta como escolha
    setTimeout(() => { if (caixa.current) delete caixa.current.dataset.girou }, 60)
    escolher(naAgulha(a.current + Math.max(-1.2, Math.min(1.2, d.v)) * 140))
  }

  return (
    <div ref={caixa} className="gc-roda" role="radiogroup" aria-label={nome} onPointerDown={pegar} onPointerMove={mover} onPointerUp={soltar} onPointerCancel={soltar}
      onClickCapture={(e) => { if ('girou' in caixa.current.dataset) { e.preventDefault(); e.stopPropagation() } }}>
      <svg viewBox="-100 -100 200 200" aria-hidden="true"><path style={{ fill: ASSADA }} fillRule="evenodd" d={MASSA} /><path style={{ fill: SOMBRA }} d="M-99 14A100 100 0 0 0 99 14A101 94 0 0 1 -99 14ZM-39 -8A40 40 0 0 1 39 -8A40 46 0 0 0 -39 -8Z" /></svg>
      <svg className="gc-roda__gira" viewBox="-100 -100 200 200" aria-hidden="true">
        <path fill={CREME} fillRule="evenodd" d={GLACE} />
        {itens.map((t, i) => (
          <g key={t.id} transform={`rotate(${(i + 0.5) * passo})`} strokeWidth="3.6" strokeLinecap="round">
            <path stroke={`var(--scw-${CORES[i % 6]})`} d={i % 2 ? 'M-3 -86.5L3 -84.5' : 'M-2.4 -84L1.6 -88'} />
            <path stroke={`var(--scw-${CORES[(i + 2) % 6]})`} d={i % 2 ? 'M-2 -56L2 -59.4' : 'M-2.6 -58L2.6 -56.4'} />
          </g>
        ))}
      </svg>
      <i className="gc-roda__lente" aria-hidden="true" />
      <div key={nome} className="gc-roda__itens">
        {itens.map((t, i) => (
          <label key={t.id} style={{ '--p': i * passo }} data-frente={i === atual ? '' : undefined} onClick={(e) => { if (i === atual && e.detail) { e.preventDefault(); aoAbrir(i) } }}>
            <input type="radio" name={grupo} checked={i === atual} onChange={() => escolher(i)} />
            <span><IconeSCW nome={t.desenho} cor={i === atual ? CREME : CHOCO} cor2={i === atual ? AMARELO : DET} tamanho={32} />{t.id}</span>
          </label>
        ))}
      </div>
      <svg className="gc-roda__agulha" viewBox="-100 -100 200 200" aria-hidden="true"><path fill={AMARELO} d="M0 -51L15 -28.6A32 32 0 1 1 -15 -28.6Z" stroke={AMARELO} strokeWidth="5" strokeLinejoin="round" /></svg>
      {children(atual)}
    </div>
  )
}
