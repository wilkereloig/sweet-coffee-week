import React from 'react'
import { inicialDe } from './inicial'
import '../../styles/telas/quadro.css'

/* ============================================================================
   QUADRO DO PÓDIO (Wilker, 25/12/2026: "melhorar essa tela", Edições e Sweet
   Awards no computador). As casas de uma categoria de ponta a ponta da tela, sem
   vão, em espaços do mesmo tamanho; o lugar está no número e na cor da casa dele.
   Foto deitada (acervo): 2 × 2. Com três casas sobra o quarto espaço, e a página põe
   ali o texto e o botão (`.scw-quadro__quarto`, na mesma área do quadro); com
   quatro, os espaços são todos delas; com seis, 3 × 2.
   Foto em pé (Cartoon): três ou quatro colunas.
   itens = [{ pos, marca, foto: { src, srcSet, alt, position }, logo }]; sem `pos`
   é menção honrosa, e a logo ocupa o lugar do número. O pai precisa dar altura.
   ========================================================================= */

/* `Food&Coffee` só quebra depois do &, em espaço estreito. */
export const NomeDaCasa = ({ marca }) => marca.split(/(?<=\S&)(?=\S)/).map((t, n) => <React.Fragment key={t}>{n > 0 && <wbr />}{t}</React.Fragment>)

/** Sobra o quarto espaço? É a página que decide o que vai nele. */
export const sobraUm = (itens, emPe) => !emPe && itens.length === 3

export function Quadro({ itens, emPe = false, ...resto }) {
  return (
    <ol {...resto} className={`scw-quadro is-${itens.length}${emPe ? ' is-em-pe' : ''}${itens[0].pos ? '' : ' is-mencao'}`}>
      {itens.map(({ pos, marca, foto, logo }, n) => (
        <li key={marca} className={pos ? `is-lugar-${pos}` : undefined} style={{ '--n': itens.length - 1 - n }}>
          <div className="scw-quadro__foto">
            {foto && <img src={foto.src} srcSet={foto.srcSet} sizes={emPe ? '26vw' : '32vw'} alt={foto.alt} decoding="async" style={{ objectPosition: foto.position }} />}
            {logo ? <img className="scw-quadro__logo" src={logo} alt="" width="320" height="320" decoding="async" /> : <span className="scw-quadro__logo scw-inicial" aria-hidden="true">{inicialDe(marca)}</span>}
          </div>
          <p>{pos && <b>{pos}º<span className="scw-sr"> lugar: </span></b>}<span><NomeDaCasa marca={marca} /></span></p>
        </li>
      ))}
    </ol>
  )
}

export default Quadro
