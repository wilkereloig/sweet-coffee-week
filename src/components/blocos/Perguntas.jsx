import React from 'react'
import { TituloSecao } from '../TituloSecao'

/* ============================================================================
   B12 · Perguntas (manual §15). Cada pergunta é um título 3, e o "+" vira "−"
   ao abrir. A resposta já começa respondendo e abre em 300 ms. As perguntas
   ficam separadas por uma linha fina, sem caixa. Uma aberta por vez.
   `perguntas` = [{ id, pergunta, resposta: [parágrafos] }]. `children` = fecho.
   ========================================================================= */
export function Perguntas({ id, ancora, className = '', titulo, desenho = 'duvidas', det = '#F10767', perguntas, children }) {
  const [aberta, setAberta] = React.useState(null)
  return (
    <section id={ancora} className={`scw-secao scw-perguntas ${className}`.trim()} aria-labelledby={id}>
      <TituloSecao id={id} desenho={desenho} det={det}>{titulo}</TituloSecao>
      <ul className="scw-perguntas__lista">
        {perguntas.map((p) => {
          const on = aberta === p.id
          return (
            <li key={p.id} className={on ? 'is-aberta' : undefined}>
              <h3>
                <button type="button" aria-expanded={on} aria-controls={`${id}-${p.id}`} onClick={() => setAberta(on ? null : p.id)}>
                  <span>{p.pergunta}</span>
                  <i className="scw-perguntas__sinal" aria-hidden="true" />
                </button>
              </h3>
              <div className="scw-perguntas__resposta" id={`${id}-${p.id}`} role="region" aria-label={p.pergunta} {...(on ? {} : { inert: '' })}>
                <div>{p.resposta.map((r) => <p key={r}>{r}</p>)}</div>
              </div>
            </li>
          )
        })}
      </ul>
      {children}
    </section>
  )
}

export default Perguntas
