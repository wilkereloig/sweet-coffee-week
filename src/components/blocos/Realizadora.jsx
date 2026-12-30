import React from 'react'
import { REALIZADORA } from '../../data/conteudo/realizadora'
import { F2_LETRAS } from './f2Letras'
import '../../styles/blocos/f2.css'

/*
 * QUEM REALIZA — a F2 Experience no sistema visual novo DELA (Wilker, 29/12/2026;
 * manual em clientes/f2-experience/_design_system.html): as duas faixas cortadas em
 * diagonal com a frase da marca, título largo, e os números em verde sobre violeta.
 */
const T = REALIZADORA

const Letra = ({ nome }) => (
  <svg viewBox={F2_LETRAS[nome][0]} fill="currentColor" aria-hidden="true" focusable="false"><path d={F2_LETRAS[nome][1]} /></svg>
)

export function Realizadora({ id = 'realizadora', comContato = false }) {
  return (
    <section className="scw-f2" data-tela="coluna" aria-labelledby={`${id}-titulo`}>
      <div className="scw-f2__texto">
        <img className="scw-f2__logo" src="/images/marcas/f2-experience-branca.svg" alt="F2 Experience" width="694" height="89" loading="lazy" />
        <p className="scw-f2__faixas">
          <span className="scw-sr">{T.frase.join(' ')}</span>
          <span className="scw-f2__faixa"><Letra nome="sonha" /></span>
          <span className="scw-f2__faixa is-branca"><Letra nome="realiza" /></span>
        </p>
        <h2 id={`${id}-titulo`} className="scw-f2__titulo" tabIndex={-1}>
          {T.titulo[0]}<em>{T.titulo[1]}</em>{T.titulo[2]}
        </h2>
        <p className="scw-f2__lead">{T.texto}</p>
        {comContato && <p className="scw-f2__contato">{T.contato}</p>}
      </div>
      <ul className="scw-f2__numeros">
        {T.numeros.map((n) => <li key={n.rotulo}><b><span className="scw-sr">{n.valor}</span><Letra nome={`n${n.valor}`} /></b><span>{n.rotulo}</span></li>)}
      </ul>
      <a className="scw-f2__bt" href={T.link.href} target="_blank" rel="noopener noreferrer">{T.link.texto} <span aria-hidden="true">→</span></a>
    </section>
  )
}

export default Realizadora
