import React from 'react'
import { inicialDe } from './inicial'
import { TituloSecao } from '../TituloSecao'
import IconeSCW from '../IconeSCW'
import { ControleFaixa } from '../ControleFaixa'
import { useMidia } from './useMidia'

/* ============================================================================
   B8 · Ranking (manual §15, Ponto de partida; refeito em 22/12/2026). As três
   primeiras posições (com empate, mais de três cards) em cards iguais, com foto e a cor do lugar (ouro, prata,
   cobre), como no Sweet Awards; as demais em lista. Curiosidades.
   `itens` = [{ nome, pos, valor, logo?, foto?, ig? }] já na ordem; `pos` repetida =
   empate, com a mesma cor. `foto` = { src, srcSet, alt } ; `ig` = instagramDaMarca.
   Uma tela. No celular (24/12/2026), as dez posições numa lista só, à vista, sem
   foto: os primeiros lugares em barras na cor do lugar (telas/curiosidades-celular.css).
   ========================================================================= */
const Logo = ({ it }) => (it.logo
  ? <img className="scw-ranking__logo" src={it.logo} alt="" width="160" height="160" loading="lazy" decoding="async" />
  : <span className="scw-ranking__logo scw-inicial" aria-hidden="true">{inicialDe(it.nome)}</span>)

const Ig = ({ ig }) => ig && (
  <a className="scw-ig scw-ig--so" href={ig.href} target="_blank" rel="noopener noreferrer"><IconeSCW nome="instagram" tamanho={18} />{ig.arroba}</a>
)

export function Ranking({ id, ancora, titulo, desenho = 'medalha', det = '#F10767', itens }) {
  const topo = itens.filter((it) => it.pos <= 3)
  const resto = itens.filter((it) => it.pos > 3)
  const lista = React.useRef(null)
  const celular = useMidia('(max-width: 900px)')
  return (
    <section id={ancora} className="scw-secao scw-ranking" data-tela="" aria-labelledby={id}>
      <TituloSecao id={id} desenho={desenho} det={det}>{titulo}</TituloSecao>
      <ol className="scw-ranking__topo" aria-label="Primeiros lugares" style={{ '--n': topo.length }}>
        {topo.map((it) => (
          <li key={it.nome} className={`is-lugar-${it.pos}`}>
            <div className="scw-ranking__foto">
              {it.foto && <img src={it.foto.src} srcSet={it.foto.srcSet} sizes="(min-width: 1001px) 23vw, (min-width: 701px) 46vw, 78vw" width="960" height="768" alt={it.foto.alt} style={it.foto.position ? { objectPosition: it.foto.position } : undefined} loading="lazy" decoding="async" />}
              <Logo it={it} />
            </div>
            <div className="scw-ranking__pe">
              <span className="scw-ranking__num" aria-hidden="true">{it.pos}º</span>
              <div>
                <h3><span className="scw-sr">{it.pos}º lugar: </span>{it.nome}</h3>
                <p>{it.valor}</p>
                <Ig ig={it.ig} />
              </div>
            </div>
          </li>
        ))}
      </ol>
      {resto.length > 0 && (
        <div className="scw-ranking__resto">
          <ol ref={lista} className={`${celular ? '' : 'scw-faixa '}scw-ranking__lista`} start={topo.length + 1} style={{ '--linhas': Math.ceil(resto.length / 2) }}>
            {resto.map((it) => (
              <li key={it.nome}>
                <span className="scw-ranking__pos" aria-hidden="true">{it.pos}º</span>
                <Logo it={it} />
                <div className="scw-ranking__nome">
                  <h3><span className="scw-sr">{it.pos}º lugar: </span>{it.nome}</h3>
                  <Ig ig={it.ig} />
                </div>
                <b className="scw-ranking__valor">{it.valor}</b>
              </li>
            ))}
          </ol>
          {!celular && <ControleFaixa alvo={lista} nome="posições" />}
        </div>
      )}
    </section>
  )
}

export default Ranking
