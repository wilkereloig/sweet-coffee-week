import React from 'react'
import { TituloSecao } from '../../../components/TituloSecao'
import { Botao } from '../../../components/Botao'
import { pedirDuvida } from '../../../data/duvidaPedida'
import { PERGUNTE as T } from '../../../data/conteudo/home'

/* ============================================================================
   Prévia de Contato (Wilker 22/12): as dúvidas do público em balão (balão só
   onde alguém fala). Cada balão abre a página Contato já na resposta. As
   perguntas são as da central (faqCentral.js); aqui só o id e o texto, para a
   Home não carregar as 85 respostas: tests/home-previas.test.mjs confere.
   CSS: `.hm-perg*` em scw-home.css.
   ========================================================================= */
export function Pergunte({ ir }) {
  const abrir = (id) => (e) => { pedirDuvida(id); ir('/contato')(e) }
  return (
    <section className="scw-secao hm-perg" aria-labelledby="hm-perg-titulo">
      <TituloSecao id="hm-perg-titulo" desenho="duvidas" det="#FEF0DD">{T.titulo}</TituloSecao>
      <ul className="hm-perg__lista">
        {T.perguntas.map(([id, texto]) => (
          <li key={id}><a href="/contato" onClick={abrir(id)}>{texto}</a></li>
        ))}
      </ul>
      <div className="scw-acoes"><Botao desenho="envelope" claro href="/contato" onClick={ir('/contato')}>{T.botao}</Botao></div>
    </section>
  )
}

export default Pergunte
