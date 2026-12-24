import React from 'react'
import { ESTANTE } from '../../data/conteudo/sweetAwards'

/* A escolha da edição: as doze sempre à vista, cada uma com endereço próprio
   (Wilker, 24/12/2026). No computador, num painel à esquerda, na mesma tela do pódio;
   no celular, na abertura, acima do resultado (Lida.jsx). */
export function Estante({ edicoes, code, escolher }) {
  return (
    <nav className="aw-estante" aria-label={ESTANTE.rotulo}>
      <ul>
        {edicoes.map((e) => (
          <li key={e.code}>
            <a href={`/sweet-awards/${e.code}`} aria-current={e.code === code ? 'page' : undefined} onClick={escolher(e.code)}>
              {e.logo && <img src={e.logo} alt="" decoding="async" />}
              <span><b>{e.tema}</b> {e.ano}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export default Estante
