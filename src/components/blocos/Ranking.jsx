import React from 'react'
import { inicialDe } from './inicial'
import { TituloSecao } from '../TituloSecao'
import IconeSCW from '../IconeSCW'

/* ============================================================================
   B8 · Ranking (manual §15, Ponto de partida). A posição num círculo cheio, sem
   contorno, com o número no centro e o mesmo desenho em toda a lista; a logo,
   quando há, fica solta, sem caixa. Curiosidades e Sweet Awards.
   `itens` = [{ nome, logo?, ig?, valor, detalhe?, pos? }] já na ordem; `pos` repetida = empate (`ig` =
   instagramDaMarca: o @ da marca embaixo do nome, como em Curiosidades); `apoio` = uma linha
   embaixo do título; `children` = o que vem depois da lista (link, nota).
   ========================================================================= */
export function Ranking({ id, ancora, className = '', titulo, desenho = 'medalha', det = '#F10767', apoio, itens, children }) {
  return (
    <section id={ancora} className={`scw-secao scw-ranking ${className}`.trim()} aria-labelledby={id}>
      <TituloSecao id={id} desenho={desenho} det={det}>{titulo}</TituloSecao>
      {apoio && <p className="scw-ranking__apoio">{apoio}</p>}
      <ol className="scw-ranking__lista">
        {itens.map((it, n) => (
          <li key={it.nome} className={(it.pos ?? n + 1) === 1 ? 'is-primeiro' : undefined} style={{ '--n': n }}>
            <span className="scw-ranking__pos" aria-hidden="true">{it.pos ?? n + 1}</span>
            <span className="scw-ranking__logo">{it.logo ? <img src={it.logo} alt="" width="160" height="160" loading="lazy" decoding="async" /> : <span className="scw-inicial" aria-hidden="true">{inicialDe(it.nome)}</span>}</span>
            <span className="scw-ranking__nome"><span className="scw-sr">{it.pos ?? n + 1}º lugar: </span>{it.nome}
              {it.ig && <a className="scw-ig scw-ig--so" href={it.ig.href} target="_blank" rel="noopener noreferrer"><IconeSCW nome="instagram" tamanho={18} />{it.ig.arroba}</a>}
            </span>
            <span className="scw-ranking__valor"><b>{it.valor}</b>{it.detalhe && <small>{it.detalhe}</small>}</span>
          </li>
        ))}
      </ol>
      {children}
    </section>
  )
}

export default Ranking
