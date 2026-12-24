import React from 'react'
import { FotoAcervo } from '../../../components/FotoAcervo'
import { Botao } from '../../../components/Botao'
import { ENTRADA as T, PERGUNTAS } from '../../../data/conteudo/queroParticipar'
import { fotosQueroParticipar } from '../../../data/imageLibrary'

/* A escolha: uma tela só. O título de um lado e duas portas da mesma altura,
   cada uma com a sua cor (a mesma que segue na página dela) e a foto real
   daquela gente. No mouse a porta se abre devagar, como na Home. */
const FOTOS = fotosQueroParticipar('portas')

export function Entrada({ ir }) {
  const jp = PERGUNTAS.jaParticipou
  return (
    <section className="qp-entrada" data-tela="" data-mo-fora aria-labelledby="qp-titulo">
      <div className="qp-entrada__texto">
        <h1 id="qp-titulo" className="scw-h1">{T.titulo.antes}<em>{T.titulo.destaque}</em>{T.titulo.depois}</h1>
        <p className="qp-entrada__lead">{T.lead}</p>
        <p className="qp-entrada__painel">{jp.texto} <a className="scw-saiba" href="/painel/">{jp.painel}</a></p>
      </div>
      <ul className="qp-portas">
        {T.portas.map((p) => (
          <li key={p.id} className={`qp-porta qp-porta--${p.id}`}>
            <div className="qp-porta__foto"><FotoAcervo foto={FOTOS[p.id]} papel="cheia" prioridade /></div>
            <div className="qp-porta__texto">
              <h2>{p.pergunta}</h2>
              <p>{p.texto}</p>
              {/* O clique vale na porta inteira (::after do link). */}
              <Botao desenho={p.icone} claro href={p.rota} onClick={ir(p.rota)}>{p.botao}</Botao>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default Entrada
