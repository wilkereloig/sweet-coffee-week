import React from 'react'
import { TituloSecao } from '../../../components/TituloSecao'
import { FotoAcervo } from '../../../components/FotoAcervo'
import { Botao } from '../../../components/Botao'
import { PARTICIPAR as T } from '../../../data/conteudo/home'
import { fotosHome } from '../../../data/imageLibrary'

/* ============================================================================
   Quero participar (refeita em 22/12, pedido do Wilker): três portas do mesmo
   tamanho, cada uma com a sua cor e a foto real daquela gente. No mouse ou no
   foco a porta se abre (alarga) e as vizinhas cedem; no celular, três linhas
   de toque inteiro. Divide a tela com a F2 (24/12). CSS: `.hm-porta*` em scw-home.css.
   ========================================================================= */
const FOTOS = fotosHome('portas')

export function Portas({ ir }) {
  return (
    <section className="scw-secao hm-portas" aria-labelledby="hm-tres-titulo">
      <TituloSecao id="hm-tres-titulo" desenho="pessoas" det="#FEF0DD">{T.titulo}</TituloSecao>
      <ul className="hm-portas__lista">
        {T.portas.map((p) => {
          const fora = p.externo ? { target: '_blank', rel: 'noopener noreferrer' } : { onClick: ir(p.rota) }
          return (
            <li key={p.id} className={`hm-porta hm-porta--${p.id}`}>
              <div className="hm-porta__foto"><FotoAcervo foto={FOTOS[p.id]} papel="cartao" /></div>
              <div className="hm-porta__texto">
                <h3>{p.pergunta}</h3>
                <p>{p.texto}</p>
                <Botao desenho={p.botaoIcone} claro href={p.rota} {...fora}>{p.botao}</Botao>
              </div>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

export default Portas
