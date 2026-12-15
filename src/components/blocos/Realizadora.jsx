import React from 'react'
import { REALIZADORA } from '../../data/conteudo/realizadora'

/*
 * QUEM REALIZA (15/12/2026, pedido do Wilker) — a seção da F2 Experience, no
 * sistema visual DELA (manual em clientes/f2-experience/_design_system.html):
 * fundo preto, título em caixa alta com a última palavra em itálico magenta,
 * símbolo magenta saindo da borda, botão de canto reto. Logo e símbolo saem
 * dos vetores originais. Usada no Contato (com a linha do contato) e na Home.
 */
const T = REALIZADORA

export function Realizadora({ id = 'realizadora', comContato = false }) {
  return (
    <section className="scw-f2" aria-labelledby={`${id}-titulo`}>
      <img className="scw-f2__simbolo" src="/images/f2-symbol.svg" alt="" aria-hidden="true" width="412" height="367" loading="lazy" />
      <div className="scw-f2__texto">
        <img className="scw-f2__logo" src="/images/marcas/f2-experience-branca.svg" alt="F2 Experience" width="694" height="89" loading="lazy" />
        <h2 id={`${id}-titulo`} className="scw-f2__titulo" tabIndex={-1}>
          {T.titulo[0]}<em>{T.titulo[1]}</em>{T.titulo[2]}
        </h2>
        <p className="scw-f2__lead">{T.texto}</p>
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
