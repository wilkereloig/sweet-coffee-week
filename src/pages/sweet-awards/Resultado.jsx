import React from 'react'
import { inicialDe } from '../../components/blocos/inicial'
import { fotoDoPodio, logoDaMarca } from '../../data/imageLibrary'
import { LOVERS, PODIOS } from '../../data/conteudo/sweetAwards'

/*
 * O que aparece no palco: o pódio de uma categoria, a menção honrosa ou os Super
 * Sweet Lovers. CSS: telas/awards.css e scw-awards-resultados.css.
 *
 * Cards do mesmo tamanho; o lugar aparece no número e na cor da base: 1º
 * ouro, 2º prata, 3º cobre (`--scw-lugar-*`). Empate divide o mesmo lugar (Wilker 22/12).
 * A foto aparece inteira; a logo da casa fica na base, sem tapar o combo.
 */

/* `Food&Coffee` só quebra depois do &, em card estreito. */
const Nome = ({ marca }) => marca.split(/(?<=\S&)(?=\S)/).map((t, n) => <React.Fragment key={t}>{n > 0 && <wbr />}{t}</React.Fragment>)

export function Podio({ edicao: { code, tema }, cat }) {
  const itens = cat.pod.flatMap((p) => p.nomes.map((marca) => ({ pos: p.pos, marca })))
  return (
    <ol className={`aw-podio is-${itens.length}${code === '2026.2' ? ' is-em-pe' : ''}`} aria-label={`${cat.nome}, ${tema}`}>
      {itens.map(({ pos, marca }) => {
        const foto = fotoDoPodio(code, cat.nome, marca)
        const logo = logoDaMarca(marca)
        const selo = logo ? <img className="aw-card__logo" src={logo} alt="" width="320" height="320" loading="lazy" decoding="async" />
          : <span className="aw-card__logo scw-inicial" aria-hidden="true">{inicialDe(marca)}</span>
        return (
          <li key={marca} className={`aw-card is-lugar-${pos}`}>
            <div className={foto ? 'aw-card__foto' : 'aw-card__foto is-sem-foto'}>
              {foto ? <img src={foto.src} srcSet={foto.srcSet} sizes="(min-width: 901px) 24vw, 50vw" width="960" height="768" alt={foto.alt} loading="lazy" decoding="async" /> : selo}
            </div>
            <p><b>{pos}º<span className="scw-sr"> lugar: </span></b>{foto && selo}<span className="aw-card__nome"><Nome marca={marca} /></span></p>
          </li>
        )
      })}
    </ol>
  )
}

export function Mencao({ categoria, nomes }) {
  return (
    <>
    {categoria && <p className="aw-palco__texto">{PODIOS.mencaoTitulo(categoria)}</p>}
    <ul className="aw-mencao">
      {nomes.map((marca) => {
        const logo = logoDaMarca(marca)
        return <li key={marca}>{logo ? <img src={logo} alt="" width="320" height="320" loading="lazy" decoding="async" /> : <span className="scw-inicial" aria-hidden="true">{inicialDe(marca)}</span>}<span>{marca}</span></li>
      })}
    </ul>
    </>
  )
}

export function Lovers({ pessoas }) {
  return (
    <>
      <p className="aw-palco__texto">{LOVERS.texto}</p>
      <ul className="aw-lovers" aria-label={LOVERS.titulo}>
        {pessoas.map((p) => (
          <li key={p.nome}>
            <img src={p.src} srcSet={p.srcSet} sizes="(min-width: 901px) 24vw, 32vw" width="960" height="960" loading="lazy" decoding="async" alt={p.alt} />
            <strong>{p.nome}</strong>
          </li>
        ))}
      </ul>
    </>
  )
}
