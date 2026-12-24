import React from 'react'
import IconeSCW from './IconeSCW'

/*
 * CONTROLE DE GALERIA (Wilker, 24/12/2026: "se tiver uma galeria com rolagem,
 * fica claro que é uma galeria"; "nada cortado"). Vai logo abaixo de uma lista
 * `.scw-faixa`: setas de 44 px, "2 de 4" e a barra que anda. Some sozinho quando
 * tudo já cabe na tela.
 *
 *   const lista = React.useRef(null)
 *   <ul ref={lista} className="scw-faixa" style={{ '--cabem': 1 }}>…</ul>
 *   <ControleFaixa alvo={lista} nome="combos" />
 *
 * A lista mostra sempre itens INTEIROS: `--cabem` = quantos por vez (scw-telas.css).
 * `nome` = o que a galeria mostra, no plural (entra no rótulo das setas).
 * A posição se conta por colunas, então serve também para grade de várias filas.
 */
const colunasDe = (el) => [...new Set([...el.children].filter((f) => f.offsetWidth).map((f) => Math.round(f.offsetLeft)))].sort((a, b) => a - b)

function medir(el) {
  const cols = colunasDe(el)
  if (cols.length < 2 || el.scrollWidth <= el.clientWidth + 4) return { paginas: 1, pagina: 0, paradas: [0] }
  const passo = cols[1] - cols[0]
  const cabem = Math.max(1, Math.round(el.clientWidth / passo))
  const max = el.scrollWidth - el.clientWidth
  const paradas = []
  for (let i = 0; i < cols.length; i += cabem) paradas.push(Math.min(max, cols[i] - cols[0]))
  const unicas = [...new Set(paradas)]
  let pagina = 0
  unicas.forEach((p, i) => { if (Math.abs(p - el.scrollLeft) < Math.abs(unicas[pagina] - el.scrollLeft)) pagina = i })
  return { paginas: unicas.length, pagina, paradas: unicas }
}

export function ControleFaixa({ alvo, nome = 'itens', className = '' }) {
  const [m, setM] = React.useState({ paginas: 1, pagina: 0, paradas: [0] })

  React.useEffect(() => {
    const el = alvo.current
    if (!el) return undefined
    let quadro = 0
    const ler = () => {
      quadro = 0
      const novo = medir(el)
      setM((v) => (v.paginas === novo.paginas && v.pagina === novo.pagina && String(v.paradas) === String(novo.paradas) ? v : novo))
    }
    const pedir = () => { if (!quadro) quadro = requestAnimationFrame(ler) }
    el.addEventListener('scroll', pedir, { passive: true })
    const tamanho = new ResizeObserver(pedir)
    tamanho.observe(el)
    const filhos = new MutationObserver(pedir)
    filhos.observe(el, { childList: true })
    ler()
    return () => { cancelAnimationFrame(quadro); el.removeEventListener('scroll', pedir); tamanho.disconnect(); filhos.disconnect() }
  }, [alvo])

  if (m.paginas < 2) return null
  const ir = (n) => () => alvo.current?.scrollTo({ left: m.paradas[n], behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })

  return (
    <div className={`scw-faixa-controle ${className}`.trim()} role="group" aria-label={`Ver mais ${nome}`} data-faixa-controle="" style={{ '--parte': 1 / m.paginas, '--onde': m.pagina }}>
      <button type="button" onClick={ir(m.pagina - 1)} disabled={m.pagina === 0} aria-label={`Voltar em ${nome}`}><IconeSCW nome="seta-direita" tamanho={22} /></button>
      <span className="scw-faixa-controle__conta" aria-live="polite">{m.pagina + 1} de {m.paginas}</span>
      <span className="scw-faixa-controle__trilho" aria-hidden="true"><i /></span>
      <button type="button" onClick={ir(m.pagina + 1)} disabled={m.pagina === m.paginas - 1} aria-label={`Avançar em ${nome}`}><IconeSCW nome="seta-direita" tamanho={22} /></button>
    </div>
  )
}

export default ControleFaixa
