import React from 'react'
import { TituloSecao } from '../TituloSecao'
import { PARTICIPAR as T } from '../../../data/conteudo/home'
import { fotosHome } from '../../../data/imageLibrary'
import { FotoAcervo } from '../../../components/FotoAcervo'
import { Botao } from '../../../components/Botao'

/* ============================================================================
   07 Quero participar (site cinza, 12/12; crítica 12/12). Cada porta é gente
   de verdade: a foto real do público dela no lugar do ícone, e a casa (quem
   converte) maior, à esquerda; empresa e Sweet Lover empilhados ao lado.
   Os três botões com o ícone do destino à esquerda (regra do botão).
   ========================================================================= */
const FOTOS = fotosHome('portas')

export function Portas({ ir }) {
  return (
    <section className="scw-secao hm-tres" aria-labelledby="hm-tres-titulo">
      <TituloSecao id="hm-tres-titulo" desenho="pessoas" det={'#FEF0DD'}>{T.titulo}</TituloSecao>
      <ul className="hm-tres__lista">
        {T.portas.map((p) => (
          <li key={p.id} className={`hm-tres__porta hm-tres--${p.id}`}>
            <div className="hm-tres__foto"><FotoAcervo foto={FOTOS[p.id]} papel="cartao" /></div>
            <div className="hm-tres__texto">
              <h3>{p.pergunta}</h3>
              <p>{p.texto}</p>
              {p.externo
                ? <Botao desenho={p.botaoIcone} className={p.cor} href={p.rota} target="_blank" rel="noopener noreferrer">{p.botao}</Botao>
                : <Botao desenho={p.botaoIcone} className={p.cor} href={p.rota} onClick={ir(p.rota)}>{p.botao}</Botao>}
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default Portas
