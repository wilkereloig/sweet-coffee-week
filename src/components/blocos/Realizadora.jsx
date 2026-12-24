import React from 'react'
import { REALIZADORA } from '../../data/conteudo/realizadora'
import '../../styles/telas/home-b.css'

/*
 * QUEM REALIZA (15/12/2026, pedido do Wilker) — a seção da F2 Experience, no
 * sistema visual DELA (manual em clientes/f2-experience/_design_system.html):
 * fundo preto, título em caixa alta com a última palavra em itálico magenta,
 * símbolo magenta saindo da borda, botão de canto reto. Logo e símbolo saem
 * dos vetores originais. Tela própria no Contato (com a linha do contato); na Home,
 * `faixa`: divide a tela com as portas e fica só com a primeira frase (24/12).
 */
const T = REALIZADORA

export function Realizadora({ id = 'realizadora', comContato = false, faixa = false }) {
  return (
    <section className={faixa ? 'scw-f2 is-faixa' : 'scw-f2'} data-tela={faixa ? undefined : 'coluna'} aria-labelledby={`${id}-titulo`}>
      {!faixa && <img className="scw-f2__simbolo" src="/images/f2-symbol.svg" alt="" aria-hidden="true" width="412" height="367" loading="lazy" />}
      <div className="scw-f2__texto">
        <img className="scw-f2__logo" src="/images/marcas/f2-experience-branca.svg" alt="F2 Experience" width="694" height="89" loading="lazy" />
        <h2 id={`${id}-titulo`} className="scw-f2__titulo" tabIndex={-1}>
          {T.titulo[0]}<em>{T.titulo[1]}</em>{T.titulo[2]}
        </h2>
        <p className="scw-f2__lead">{faixa ? T.texto.slice(0, T.texto.indexOf('. ') + 1) : T.texto}</p>
        {comContato && <p className="scw-f2__contato">{T.contato}</p>}
        <ul className="scw-f2__numeros">
          {T.numeros.map((n) => <li key={n.rotulo}><b>{n.valor}</b><span>{n.rotulo}</span></li>)}
        </ul>
        <a className="scw-f2__bt" href={T.link.href} target="_blank" rel="noopener noreferrer">{T.link.texto} <span aria-hidden="true">→</span></a>
      </div>
    </section>
  )
}

export default Realizadora
