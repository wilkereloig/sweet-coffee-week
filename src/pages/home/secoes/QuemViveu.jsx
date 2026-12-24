import React from 'react'
import { TituloSecao } from '../../../components/TituloSecao'
import { Botao } from '../../../components/Botao'
import { FALAS } from '../../../data/conteudo/participar'
import { VIVEU as T } from '../../../data/conteudo/home'
import { Conversa } from '../../../components/blocos/Conversa'

/* ============================================================================
   Quem viveu conta (refeita em 22/12, pedido do Wilker): os cinco rostos à
   vista. Tocar num rosto abre o vídeo dele e o balão passa a ser a fala dele.
   Bloco B11 com `rostos` (components/blocos/Conversa.jsx); falas reais,
   transcritas dos vídeos (participar.js). Leva a Quero participar.
   ========================================================================= */
export function QuemViveu({ ir }) {
  return (
    <section className="scw-secao scw-secao--bege hm-viveu" data-tela="coluna" aria-labelledby="hm-viveu-titulo">
      <TituloSecao id="hm-viveu-titulo" desenho="depoimento" det={'#01AFCC'}>{T.titulo}</TituloSecao>
      <Conversa id="hm-conversa-fala" falas={FALAS} rotulo={T.escolher} rostos />
      <div className="scw-acoes hm-viveu__acao"><Botao desenho="loja" className="d-participar" href="/participar/casas" onClick={ir('/participar/casas')}>{T.botao}</Botao></div>
    </section>
  )
}

export default QuemViveu
