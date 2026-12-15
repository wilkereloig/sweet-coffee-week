import React from 'react'
import IconeSCW from '../../components/IconeSCW'
import { Botao } from '../../components/Botao'
import { inicialDe } from '../../components/blocos/inicial'

/* ============================================================================
   Todos os pódios em galeria (Wilker, 15/12/2026: "o botão de escolher a edição
   nem parece botão; quero conhecer os vencedores de um jeito fácil, talvez com
   galerias"). Em cima, as edições premiadas como botões de verdade, todos à
   vista (no celular, faixa que desliza). Embaixo, um card por categoria: a foto
   do 1º lugar, a logo, o nome, e o 2º e o 3º em linha. Edição com muitas
   categorias mostra as oito primeiras e um botão para o resto.
   ========================================================================= */
const VISIVEIS = 8

/* No celular os cards deslizam em faixa: todos entram, sem o botão. */
function useCelular() {
  const q = '(max-width: 700px)'
  const [sim, setSim] = React.useState(() => typeof matchMedia !== 'undefined' && matchMedia(q).matches)
  React.useEffect(() => {
    if (typeof matchMedia === 'undefined') return undefined
    const m = matchMedia(q)
    const mudou = () => setSim(m.matches)
    m.addEventListener('change', mudou)
    return () => m.removeEventListener('change', mudou)
  }, [])
  return sim
}

function Marca({ marca, logoDe }) {
  const logo = logoDe(marca)
  return logo
    ? <img className="scw-sv__logo" src={logo} alt="" width="320" height="320" loading="lazy" decoding="async" />
    : <span className="scw-sv__logo scw-inicial" aria-hidden="true">{inicialDe(marca)}</span>
}

export function Vencedores({ edicoes, atual, escolher, categorias, trilhas, fotoDe, logoDe, textos }) {
  const [abertas, setTodas] = React.useState(false)
  const celular = useCelular()
  const todas = abertas || celular
  const ed = edicoes.find((e) => e.code === atual)
  const faixa = React.useRef(null)
  React.useEffect(() => { setTodas(false) }, [atual])
  /* A edição escolhida fica à vista na faixa do celular. */
  React.useEffect(() => {
    const b = faixa.current?.querySelector('[aria-pressed="true"]')
    b?.scrollIntoView?.({ block: 'nearest', inline: 'center', behavior: 'smooth' })
  }, [atual])

  const cats = todas ? ed.cats : ed.cats.slice(0, VISIVEIS)
  const sobra = ed.cats.length - VISIVEIS

  return (
    <div className="scw-sv">
      <div className="scw-sv__edicoes" ref={faixa} role="group" aria-label={textos.escolher}>
        {edicoes.map((e) => (
          <button key={e.code} type="button" className="scw-sv__edicao" aria-pressed={e.code === atual} onClick={() => escolher(e.code)}>
            <b>{e.tema}</b><span>{e.code}</span>
          </button>
        ))}
      </div>

      <ul key={atual} className="scw-sv__cards" aria-live="polite">
        {cats.map((cat, n) => {
          const [curto, icone] = categorias[cat.nome] || [cat.nome.replace(/^Melhor\s+/, ''), 'medalha']
          const trilha = trilhas[cat.trilha]
          const ouro = cat.pod.find((p) => p.pos === 1)?.nomes || []
          const demais = cat.pod.filter((p) => p.pos !== 1).flatMap((p) => (p.nomes || []).map((marca) => ({ pos: p.pos, marca })))
          const foto = ouro[0] ? fotoDe(cat, ouro[0]) : null
          return (
            <li key={`${cat.nome}-${cat.trilha || ''}`} className="scw-sv__card" style={{ '--n': n }}>
              <div className={foto ? 'scw-sv__foto' : 'scw-sv__foto is-sem-foto'}>
                {foto && <img src={foto.src} srcSet={foto.srcSet} sizes="(min-width: 1000px) 24vw, 80vw" width="960" height="960" alt={foto.alt} loading="lazy" decoding="async" />}
                {ouro[0] && <Marca marca={ouro[0]} logoDe={logoDe} />}
              </div>
              <div className="scw-sv__texto">
                <p className="scw-sv__cat">
                  <IconeSCW nome={icone} cor="currentColor" cor2="var(--scw-magenta)" tamanho={24} />
                  <span>{curto}{trilha && <small> · {trilha}</small>}</span>
                </p>
                <h3><span className="scw-sv__lugar is-1">1<span className="scw-sr">º lugar</span></span>{ouro.join(' e ')}</h3>
                {demais.length > 0 && (
                  <ol className="scw-sv__demais">
                    {demais.map(({ pos, marca }) => (
                      <li key={marca}><span className={`scw-sv__lugar is-${pos}`}>{pos}<span className="scw-sr">º lugar</span></span>{marca}</li>
                    ))}
                  </ol>
                )}
              </div>
            </li>
          )
        })}
      </ul>
      {!todas && sobra > 0 && (
        <Botao desenho="medalha" claro className="scw-sv__mais" href="#podios" role="button"
          onClick={(e) => { e.preventDefault(); setTodas(true) }}>{textos.verTodas(ed.cats.length)}</Botao>
      )}
    </div>
  )
}

export default Vencedores
