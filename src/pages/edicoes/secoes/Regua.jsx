import React from 'react'
import { Seta } from '../../../components/Seta'
import { PAGINA } from '../../../data/conteudo/edicoes'
import { EDICOES } from '../acervo'
import { SetaVolta } from '../icones'

/*
 * RÉGUA DOS ANOS — a linha do festival, de 2016 à edição mais recente, com um
 * ponto por edição. Fica presa na base da tela a página inteira.
 * O trecho já percorrido fica na cor da página (`--p`, de 0 a 1, escrito por
 * quem usa a régua). No celular mostra anos inteiros, com setas nas pontas, e
 * mantém a edição atual à vista.
 */
const reduz = () => matchMedia('(prefers-reduced-motion: reduce)').matches

export const Regua = React.forwardRef(function Regua({ atual, ir }, ref) {
  const trilho = React.useRef(null)

  const [pontas, setPontas] = React.useState([true, false]) // está no começo? no fim?

  /* Para sempre num ano inteiro: a largura do ponto é a unidade. */
  const passar = React.useCallback((alvo) => {
    const t = trilho.current
    const passo = t.querySelector('li').getBoundingClientRect().width
    t.scrollTo({ left: Math.round(alvo(t, passo) / passo) * passo, behavior: reduz() ? 'auto' : 'smooth' })
  }, [])
  const andar = (lado) => () => passar((t, passo) => t.scrollLeft + lado * (t.clientWidth - passo))

  React.useEffect(() => {
    const t = trilho.current
    const b = t && t.querySelector('[aria-current]')
    if (t.scrollWidth <= t.clientWidth + 2) return
    if (!b) { passar(() => 0); return }
    const caixa = t.getBoundingClientRect()
    const item = b.getBoundingClientRect()
    passar(() => t.scrollLeft + item.left - caixa.left - (caixa.width - item.width) / 2)
  }, [atual, passar])

  React.useEffect(() => {
    const t = trilho.current
    const ler = () => {
      const novo = [t.scrollLeft < 8, t.scrollLeft > t.scrollWidth - t.clientWidth - 8]
      setPontas((v) => (String(v) === String(novo) ? v : novo))
    }
    ler()
    t.addEventListener('scroll', ler, { passive: true })
    return () => t.removeEventListener('scroll', ler)
  }, [])

  return (
    <nav ref={ref} className="ed-regua" aria-label={PAGINA.linha.navegar}>
      <button type="button" className="ed-regua__seta" onClick={andar(-1)} disabled={pontas[0]} aria-label="Anos anteriores"><SetaVolta size={18} /></button>
      <div className="ed-regua__trilho" ref={trilho}>
        <ol>
          {EDICOES.map((e, i) => (
            <li key={e.code} data-novo-ano={i === 0 || EDICOES[i - 1].ano !== e.ano ? '' : undefined}>
              <a href={`/edicoes/${e.code}`} aria-current={atual === e.code ? 'step' : undefined} aria-label={`${e.tema}, ${e.ano}`} onClick={ir(e.code)}>
                <i aria-hidden="true" />
                <span>{e.ano}</span>
                <b aria-hidden="true">{e.tema}</b>
              </a>
            </li>
          ))}
        </ol>
      </div>
      <button type="button" className="ed-regua__seta" onClick={andar(1)} disabled={pontas[1]} aria-label="Anos seguintes"><Seta size={18} /></button>
    </nav>
  )
})

export default Regua
