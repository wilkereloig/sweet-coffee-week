import React from 'react'
import { PAGINA } from '../../../data/conteudo/edicoes'
import { EDICOES } from '../acervo'

/*
 * RÉGUA DOS ANOS — a linha do festival, de 2016 à edição mais recente, com um
 * ponto por edição. Fica à mão na linha do tempo e dentro de cada edição.
 * O trecho já percorrido fica na cor da página (`--p`, de 0 a 1, escrito por
 * quem usa a régua). No celular ela desliza e mantém a edição atual à vista.
 */
const reduz = () => matchMedia('(prefers-reduced-motion: reduce)').matches

export const Regua = React.forwardRef(function Regua({ atual, ir, className = '' }, ref) {
  const trilho = React.useRef(null)

  React.useEffect(() => {
    const t = trilho.current
    const b = t && t.querySelector('[aria-current]')
    if (!b || t.scrollWidth <= t.clientWidth) return
    const caixa = t.getBoundingClientRect()
    const item = b.getBoundingClientRect()
    t.scrollTo({ left: t.scrollLeft + item.left - caixa.left - (caixa.width - item.width) / 2, behavior: reduz() ? 'auto' : 'smooth' })
  }, [atual])

  return (
    <nav ref={ref} className={`ed-regua ${className}`.trim()} aria-label={PAGINA.linha.navegar}>
      <div className="ed-regua__trilho" ref={trilho}>
        <ol>
          {EDICOES.map((e, i) => (
            <li key={e.code} data-novo-ano={i === 0 || EDICOES[i - 1].ano !== e.ano ? '' : undefined}>
              <a href={`/edicoes/${e.code}`} aria-current={atual === e.code ? 'step' : undefined} aria-label={`${e.tema}, ${e.ano}`} onClick={ir(e.code, i)}>
                <i aria-hidden="true" />
                <span>{e.ano}</span>
                <b aria-hidden="true">{e.tema}</b>
              </a>
            </li>
          ))}
        </ol>
      </div>
    </nav>
  )
})

export default Regua
