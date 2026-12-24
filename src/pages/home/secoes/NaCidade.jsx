import React from 'react'
import { festivalFacts as F, partesDoFato } from '../../../data/festivalFacts'
import { NATAL as T } from '../../../data/conteudo/home'
import { fotosHome } from '../../../data/imageLibrary'
import { TituloSecao } from '../../../components/TituloSecao'
import { FotoAcervo } from '../../../components/FotoAcervo'
import { Botao } from '../../../components/Botao'
import { ControleFaixa } from '../../../components/ControleFaixa'
import { useCelular } from '../useHome'

/* ============================================================================
   Os números do festival (Wilker 22/12: "mostre os dados de maneira que dê
   impacto ao número"). O número vai por extenso, com todos os zeros, e os
   algarismos giram até parar ao entrar na tela. Uma faixa por número, com a
   cena real ao lado. A volta das marcas (66%) saiu: não interessa ao público.
   Dado de festivalFacts (fonte única). CSS: `.hm-gr*` em scw-home.css.
   ========================================================================= */
const FOTOS = fotosHome('cidade')
const MIL = { mil: 1e3, milhões: 1e6 }
const ITENS = T.numeros
  .map((n) => ({ ...n, fato: F[n.chave], partes: partesDoFato(F[n.chave] || null), foto: FOTOS[n.chave] }))
  .filter((n) => n.partes)
  .map((n) => ({ ...n, antes: n.partes.antes.trim(), inteiro: (n.fato.value * (MIL[n.fato.unit] || 1)).toLocaleString('pt-BR') }))

/* Cada algarismo é uma coluna que dá uma volta inteira e para no seu valor. */
function Algarismos({ texto }) {
  let k = 0
  return [...texto].map((c, i) => {
    if (!/\d/.test(c)) return <span key={i}>{c}</span>
    const fim = 10 + Number(c)
    return (
      <span key={i} className="hm-gr__roda" style={{ '--fim': fim, '--k': k++ }}>
        <span>{Array.from({ length: fim + 1 }, (_, n) => <i key={n}>{n % 10}</i>)}</span>
      </span>
    )
  })
}

function Faixa({ n }) {
  const ref = React.useRef(null)
  const [estado, setEstado] = React.useState('pronto') // pronto | espera | visto
  React.useEffect(() => {
    if (typeof IntersectionObserver === 'undefined' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    setEstado('espera')
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setEstado('visto'); io.disconnect() } }, { threshold: 0.35 })
    io.observe(ref.current)
    return () => io.disconnect()
  }, [])
  return (
    <li ref={ref} className={`hm-gr__faixa hm-gr__faixa--${n.chave}`} data-estado={estado}>
      <div className="hm-gr__texto">
        <p className="hm-gr__numero">
          <span className="scw-sr">{n.antes}{n.inteiro}</span>
          <span aria-hidden="true">{n.antes && <small>{n.antes}</small>}<Algarismos texto={n.inteiro} /></span>
        </p>
        <p className="hm-gr__mede">{n.mede}</p>
        {n.escala && <p className="hm-gr__escala">{n.escala}</p>}
      </div>
      {Array.isArray(n.foto)
        ? <div className="hm-gr__combos">{n.foto.map((f) => <span key={f.src}><FotoAcervo foto={f} papel="miniatura" /></span>)}</div>
        : <div className="hm-gr__foto"><FotoAcervo foto={n.foto} papel="cartao" /></div>}
    </li>
  )
}

export function NaCidade({ ir }) {
  const celular = useCelular()
  const lista = React.useRef(null)
  return (
    <section className="scw-secao hm-gr" data-tela={celular ? 'coluna' : undefined} aria-labelledby="hm-natal-titulo">
      <TituloSecao id="hm-natal-titulo" desenho="combo" cor="#FEF0DD" det="#FDBB1A">{T.titulo}</TituloSecao>
      <ul ref={lista} className="hm-gr__lista scw-faixa">{ITENS.map((n) => <Faixa key={n.chave} n={n} />)}</ul>
      <ControleFaixa alvo={lista} nome="números" />
      <div className="hm-gr__fim">
        <p>{T.nota}</p>
        <Botao desenho="estrela" className="d-curiosidades" href="/curiosidades" onClick={ir('/curiosidades')}>{T.botao}</Botao>
      </div>
    </section>
  )
}

export default NaCidade
