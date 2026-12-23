import React from 'react'
import { Icone } from '../../Icone'
import { Botao, LogoMarca } from '../../ui'
import { LIMITE_ESPERA } from '../../../lib/visaoGeral'

/*
 * QUEM ESPERA RESPOSTA (22/12/2026): uma pessoa por linha, com o que ela quer e há quanto tempo espera. A linha
 * inteira abre a mensagem, a candidatura ou a resposta. Quem entra e em que ordem vem de lib/visaoGeral.js
 * (`filaDeEspera`); os botões do pé abrem as listas inteiras (`listas` = os cartões de contagem do mesmo assunto).
 */
export function FilaDeEspera({ itens, listas, lidas, falhou, navegar }) {
  const [tudo, setTudo] = React.useState(false)
  if (!lidas) return <p className="ui-nota">Conferindo quem está esperando…</p>
  if (!itens.length) {
    return falhou
      ? <p className="ui-nota">Não consegui ler todas as mensagens, então pode haver alguém esperando.</p>
      : <p className="ui-resumo__ok"><Icone nome="ok-circulo" tamanho={20} /> Ninguém esperando resposta agora.</p>
  }
  const resto = itens.length - LIMITE_ESPERA
  const lista = tudo ? itens : itens.slice(0, LIMITE_ESPERA)
  return (
    <div className="ui-modulo ui-modulo--largo">
      <ul className="ms-espera">
        {lista.map((i) => (
          <li key={i.chave}>
            <button type="button" className="ms-espera__linha" onClick={() => navegar(i.rota)}>
              {i.participanteId
                ? <LogoMarca participanteId={i.participanteId} nome={i.nome} tamanho={44} decorativa />
                : <span className="ui-modulo__disco ms-espera__disco" data-tipo={i.tipo} aria-hidden="true"><Icone nome={i.icone} tamanho={24} /></span>}
              <span className="ms-espera__quem">
                <b className="ms-espera__nome">{i.nome}</b>
                <span className="ms-espera__assunto">{i.assunto}{i.tempo && <span className="ms-espera__junto"> · {i.tempo}</span>}</span>
                {i.detalhe && <span className="ms-espera__detalhe">{i.detalhe}</span>}
              </span>
              {i.tempo && <span className="ms-espera__tempo">{i.tempo}</span>}
              <span className="ms-espera__ir" aria-hidden="true"><Icone nome="ir" tamanho={20} /></span>
            </button>
          </li>
        ))}
      </ul>
      <div className="ui-modulo__pe ui-acoes">
        {resto > 0 && (
          <Botao variante="secundario" icone={tudo ? 'recolher' : 'mais'} aria-expanded={tudo} onClick={() => setTudo(!tudo)}>
            {tudo ? 'Ver menos' : 'Ver mais ' + resto}
          </Botao>
        )}
        {listas.map((c) => (
          <Botao key={c.chave} variante="secundario" icone={c.icone} onClick={() => navegar(c.rota)}>{c.titulo} ({c.n})</Botao>
        ))}
      </div>
    </div>
  )
}
