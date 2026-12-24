import React from 'react'
import { TituloSecao } from '../../components/TituloSecao'
import { FotoAcervo } from '../../components/FotoAcervo'
import IconeSCW from '../../components/IconeSCW'
import { inicialDe } from '../../components/blocos/inicial'
import { CURIOSIDADES } from '../../data/conteudo/curiosidades'
import { instagramDaMarca, logoDaMarca } from '../../data/imageLibrary'
import { EDICOES } from '../edicoes/acervo'
import { buscar, historiaDaMarca } from './consulta'

/* ACHE A SUA CASA (23/12/2026) — no lugar da lista de A a Z: escolher uma
   marca mostra o combo dela em cada edição de que participou. Edição sem foto
   ligada à marca mostra a logo do tema. CSS: `.cu-casa*` em scw-curiosidades.css. */
const T = CURIOSIDADES.casas
const TEMA = Object.fromEntries(EDICOES.map((e) => [e.code, e]))

const Logo = ({ nome }) => {
  const logo = logoDaMarca(nome)
  return logo
    ? <img className="cu-casa__logo" src={logo} alt="" width="160" height="160" loading="lazy" decoding="async" />
    : <span className="cu-casa__logo scw-inicial" aria-hidden="true">{inicialDe(nome)}</span>
}

function Historia({ marca, ir }) {
  const faixa = React.useRef(null)
  const [pontas, setPontas] = React.useState([true, true])
  const itens = React.useMemo(() => historiaDaMarca(marca), [marca])
  const ig = instagramDaMarca(marca.nome)
  const medir = React.useCallback(() => {
    const el = faixa.current
    if (el) setPontas([el.scrollLeft < 8, el.scrollLeft + el.clientWidth > el.scrollWidth - 8])
  }, [])
  React.useEffect(() => {
    const ro = new ResizeObserver(medir)
    ro.observe(faixa.current)
    for (const li of faixa.current.children) ro.observe(li)
    return () => ro.disconnect()
  }, [medir])
  const andar = (d) => faixa.current.scrollBy({ left: d * faixa.current.clientWidth * 0.8, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
  return (
    <div className="cu-casa__historia">
      <div className="cu-casa__cabeca">
        <Logo nome={marca.nome} />
        <div>
          <h3>{marca.nome}</h3>
          <p>{T.edicoes(marca.n)}{ig && <a className="scw-ig" href={ig.href} target="_blank" rel="noopener noreferrer"><IconeSCW nome="instagram" tamanho={18} />{ig.arroba}</a>}</p>
        </div>
        {!(pontas[0] && pontas[1]) && (
          <div className="cu-casa__setas">
            <button type="button" aria-label={T.antes} disabled={pontas[0]} onClick={() => andar(-1)}><IconeSCW nome="seta-esquerda" tamanho={26} /></button>
            <button type="button" aria-label={T.depois} disabled={pontas[1]} onClick={() => andar(1)}><IconeSCW nome="seta-direita" tamanho={26} /></button>
          </div>
        )}
      </div>
      <ul ref={faixa} className="cu-casa__faixa" onScroll={medir}>
        {itens.map((x) => (
          <li key={x.code}>
            <a href={`/edicoes/${x.code}`} onClick={ir(`/edicoes/${x.code}`)}>
              <span className="cu-casa__foto" data-tema={!x.foto || undefined}>
                {x.foto ? <FotoAcervo foto={x.foto} papel="palco" /> : <img src={TEMA[x.code].marca.logo} alt="" loading="lazy" decoding="async" />}
              </span>
              <b>{TEMA[x.code].tema}</b>
              <small>{TEMA[x.code].ano}{x.foto && TEMA[x.code].ilustrativa ? T.ilustrativa : ''}</small>
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function AcheACasa({ marcas, inicial, ir }) {
  const [termo, setTermo] = React.useState('')
  const [nome, setNome] = React.useState(inicial)
  const achadas = React.useMemo(() => buscar(marcas, termo), [marcas, termo])
  const marca = marcas.find((m) => m.nome === nome) || marcas[0]
  return (
    <section id="marcas" className="scw-secao scw-secao--bege cu-casa" aria-labelledby="cu-casa-titulo">
      <TituloSecao id="cu-casa-titulo" desenho="loja">{T.titulo}</TituloSecao>
      <div className="cu-casa__corpo" data-mo-fora>
        <div className="cu-casa__escolha">
          <label htmlFor="cu-busca">{T.rotuloBusca}</label>
          <input id="cu-busca" type="search" value={termo} placeholder={T.dica} autoComplete="off" onChange={(e) => setTermo(e.target.value)} />
          <p className="scw-sr" aria-live="polite">{termo && T.contagem(achadas.length)}</p>
          {achadas.length === 0 && <p className="cu-casa__vazio">{T.vazio(termo)}</p>}
          <ul className="cu-casa__lista" key={termo}>
            {achadas.map((m) => (
              <li key={m.nome}>
                <button type="button" aria-pressed={m.nome === marca.nome} onClick={() => setNome(m.nome)}><Logo nome={m.nome} /><span>{m.nome}</span></button>
              </li>
            ))}
          </ul>
        </div>
        <Historia key={marca.nome} marca={marca} ir={ir} />
      </div>
    </section>
  )
}

export default AcheACasa
