import React from 'react'
import { FotoAcervo } from '../../components/FotoAcervo'
import { fotosCuriosidades } from '../../data/imageLibrary'
import { TESTE, CONVITE as T } from '../../data/conteudo/curiosidades'

/* O espaço do teste dentro de Curiosidades (Wilker, 23/12/2026): a primeira
   pergunta já está aqui. Responder abre o teste com ela contada.
   CSS: `.cu-convite*` em scw-curiosidades.css. */
export function Convite({ pergunta, responder }) {
  return (
    <section className="scw-secao cu-convite" aria-labelledby="cu-convite-titulo">
      <div className="cu-convite__caixa">
        <div className="cu-convite__foto"><FotoAcervo foto={fotosCuriosidades('convite')} papel="palco" /></div>
        <div className="cu-convite__texto">
          <h2 id="cu-convite-titulo">{T.titulo}</h2>
          <p>{T.lead}</p>
          <h3>{TESTE.perguntas[pergunta.id].texto()}</h3>
          <ul>{pergunta.opcoes.map((o) => <li key={o.nome}><button type="button" onClick={() => responder(o)}>{o.nome}</button></li>)}</ul>
        </div>
      </div>
    </section>
  )
}

export default Convite
